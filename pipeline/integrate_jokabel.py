"""Adapt research locally. Never publish uncleared directory extracts."""
from pathlib import Path
import json, re, hashlib, shutil, argparse
from datetime import datetime, timezone
from openpyxl import load_workbook

ROOT=Path(__file__).resolve().parents[1]
def build(source):
    target=ROOT/'data/research/jokabel';target.mkdir(parents=True,exist_ok=True)
    matrix=source/'deliverables/matriz/Matriz_comparativa_Mapa_Vivo.xlsx'
    shutil.copy2(matrix,target/matrix.name)
    data=json.loads((source/'public/data/classification.json').read_text(encoding='utf-8'))
    (target/'classification.original.json').write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
    wb=load_workbook(matrix,read_only=True,data_only=True);rows=list(wb['Matriz'].values)
    now=datetime.now(timezone.utc).isoformat();sha=hashlib.sha256(matrix.read_bytes()).hexdigest()
    countries={'Ecuador':('ec','Q736'),'Perú':('pe','Q419'),'Venezuela':('ve','Q717')}
    result={'version':'1.0','generated_at':now,'contributor':'Jokabel Rojas','commit':'78f53ab58e90a471de9d0f9c87d7f2ba66705751','license':'redistribution-unverified','countries':{}}
    for country,(code,qid) in countries.items():
        records=[];matches=[];proposals=[];matrix_rows=[]
        for number,row in enumerate(rows[1:],2):
            if row[0]!=country:continue
            original=dict(zip(rows[0],row));rawqid=str(row[2] or '');institution_qid=rawqid if re.fullmatch(r'Q[1-9]\d*',rawqid) else None
            external=str(row[3] or '')
            id='jokabel:'+code+':'+(institution_qid or external or str(number))
            provenance={'file':matrix.name,'sha256':sha,'sheet':'Matriz','row':number,'page':None}
            records.append({'id':id,'external_id':external,'source_id':'jokabel-matrix','source_family':'jokabel-review','kind':'derived-analysis','country_qid':qid,'name':row[1],'aliases':[],'source_date':None,'obtained_at':now,'license':'unverified','normalized':{'original':original,'classification':row[5],'wikidata_classification':row[6],'evidence':row[23],'theme':'','review_original':row[22]},'source_urls':[],'coordinates':[],'provenance':provenance,'review_status':'pending-investigation'})
            matrix_rows.append({'id':id,'qid':institution_qid,'name':row[1],'country':code,'original':original,'provenance':provenance,'state':'pending-investigation','needs':['Confirmar identidad y vigencia','Revisar evidencia y permiso de redistribución']})
            if institution_qid:matches.append({'id':id+':match','external_id':id,'qid':institution_qid,'score':0,'name_score':0,'rank':1,'signals':[{'field':'curated-QID','meaning':'Correspondencia aportada por Jokabel; no confirmada por el sistema'}],'contradictions':[],'status':'needs-evidence','identity_confirmed':False})
        for p in data['proposals']:
            if p['country']!=code:continue
            properties=list(dict.fromkeys(re.findall(r'P\d+',p['prop'])))
            for prop in properties:
                value=None
                if prop=='P31':
                    found=re.search(r'Q\d+',p['proposed']);value=found.group() if found else None
                proposals.append({'id':'JR-'+p['id']+'-'+prop,'qid':p['qid'],'institution_name':p['name'],'external_id':None,'property':prop,'current_value':p['current'],'proposed_value':value,'proposed_class_qid':value if prop=='P31' else None,'source_urls':[p['url']] if p['url'] else [],'evidence':p['source'],'justification':p['why']+' · Texto original: '+p['proposed'],'status':'needs-evidence','reviewer':'','reviewed_at':None,'review_history':[],'identity_confirmed':False,'independent_source_confirmed':False,'source_content_checked':False,'source_date':p['consulted_on'],'source_family':'Jokabel Rojas / 78f53ab / '+p['id'],'contributions':[{'contributor':'Jokabel Rojas','original_id':p['id'],'commit':result['commit'],'original':p}],'missing_evidence':['Revisión humana documentada','Confirmar el valor individual de '+prop]+([] if p['url'] else ['URL/documento y página verificables de la fuente independiente'])})
        result['countries'][code]={'matrix':matrix_rows,'omissions':[o for o in data['omissions'] if o['country']==code],'outside':data['outside_records'].get(code,[]),'overrides':data['overrides'],'workspace':{'schema_version':'2.0','generated_at':now,'country_qid':qid,'privacy':'local-research-only','records':records,'matches':matches,'unmatched':[r['id'] for r in matrix_rows if not r['qid']],'proposals':proposals,'findings':[],'reports':[{'source_id':'jokabel-matrix','file':matrix.name,'records':len(records),'available':True}]}}
    audit_state=ROOT/'data/research/wdqs-audit/state.json'
    audit=json.loads(audit_state.read_text(encoding='utf-8')) if audit_state.exists() else {'queries':{}}
    queries=[{'file':f.name,'text':f.read_text(encoding='utf-8'),**audit['queries'].get(f.name,{'status':'pending-validation'})} for f in sorted((ROOT/'queries/audit').glob('*.rq'))]
    for part in result['countries'].values():part['queryAudit']=queries
    (target/'integration.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
    print({c:{'rows':len(v['matrix']),'omissions':len(v['omissions']),'property_drafts':len(v['workspace']['proposals'])} for c,v in result['countries'].items()})
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--source',type=Path,default=ROOT/'.integration-local/jokabel');build(p.parse_args().source)
