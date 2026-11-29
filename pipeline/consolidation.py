"""Reproducible comparison of historical PR claims, final Word and captured API.

Never approves identity, licenses or Wikidata edits. Inputs stay unchanged.
"""
import csv,hashlib,json,re
from collections import Counter
from pathlib import Path
from zipfile import ZipFile
from xml.etree import ElementTree as ET
from urllib.parse import urlsplit,unquote
ROOT=Path(__file__).resolve().parents[1]

def read(path):return json.loads((ROOT/path).read_text(encoding='utf-8'))
def run():
    rows=list(csv.DictReader((ROOT/'deliverables/zona9/conciliacion-qid-dmq.csv').open(encoding='utf-8-sig')))
    final=read('data/research/zona9/final-integration.json');selected={i['id']:i for i in final['institutions']}
    capture=read('data/research/consolidation/jokabel-eleven-entities.json');entities=capture['response']['entities']
    decisions={
        'EC117':('retained-related-entity','Palacio y museo: conservar la cautela sobre una ficha museística independiente.'),
        'EC132':('related-not-adopted','La API identifica una biblioteca; no prueba una ficha separada del museo.'),
        'EC139':('retained-related-entity','Observatorio: ya conservado con advertencia; no confirma una entidad museística separada.'),
        'EC147':('outside-selection-related','Catedral: preservar en inventario histórico; fuera de las 41 instituciones.'),
        'EC148':('outside-selection-related','Iglesia: no convertir automáticamente en museo; fuera de la selección actual.'),
        'EC150':('outside-selection-related','Organismo INABIO: no equiparar al Museo Ecuatoriano de Ciencias Naturales.'),
        'EC154':('already-retained','Centro cultural ya conservado; no pertenece automáticamente al núcleo científico.'),
        'EC156':('outside-selection-related','Monasterio: no prueba una ficha museística independiente; fuera de la selección.'),
        'EC160':('already-retained','La entidad se describe como museo; el QID ya estaba conservado en el Word, sin nueva aprobación humana.'),
        'EC164':('retained-related-entity','P31 edificio de museo: mantener pendiente la distinción entre sede e institución.'),
        'EC170':('related-not-adopted','Sitio arqueológico: no adoptar como identidad del museo de sitio sin evidencia adicional.'),
    }
    comparison=[]
    for r in rows:
        q=r['qid_conciliado']
        if not q or q==r['qid_libro']:continue
        e=entities.get(q,{})
        i=selected.get(r['id']);rec=i['reconciliation'] if i else None
        types=[c.get('mainsnak',{}).get('datavalue',{}).get('value',{}).get('id') for c in e.get('claims',{}).get('P31',[]) if isinstance(c.get('mainsnak',{}).get('datavalue',{}).get('value'),dict)]
        state,note=decisions[r['id']]
        comparison.append({'id':r['id'],'museum':r['museo'],'word_qid':rec.get('qid') if rec else None,'word_state':rec.get('raw') if rec else 'Fuera de las 41 fichas','jokabel_qid':q,'entity_label':e.get('labels',{}).get('es',{}).get('value'),'entity_types':types,'api_exists':bool(e) and 'missing' not in e,'api_revision':e.get('lastrevid'),'evidence_url':'https://www.wikidata.org/wiki/'+q,'checked_at':capture['at'],'decision':state,'justification':note,'identity_verified':False})
    complete=list(csv.DictReader((ROOT/'deliverables/zona9/completitud-fichas-dmq.csv').open(encoding='utf-8-sig')))
    fields=[int(r['campos_7']) for r in complete]
    matrix=ROOT/'deliverables/zona9/Matriz_Auditoria_Zona9_DMQ.xlsx'
    ns={'m':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
    with ZipFile(matrix) as z:
        sheets=[s.attrib['name'] for s in ET.fromstring(z.read('xl/workbook.xml')).findall('m:sheets/m:sheet',ns)]
        sheet_rows={name:len(ET.fromstring(z.read(name)).findall('m:sheetData/m:row',ns)) for name in z.namelist() if re.match(r'xl/worksheets/sheet\d+.xml$',name)}
    wdqs=read('data/research/wdqs-audit/state.json')
    queries=[]
    links=read('deliverables/zona9/wdqs-links.json')['queries']
    for p in sorted((ROOT/'queries/zona9').glob('dmq-0*.rq')):
        text=p.read_text(encoding='utf-8');digest=hashlib.sha256(text.encode()).hexdigest();state=wdqs['queries'].get(p.name,{})
        link=next((v for k,v in links.items() if p.stem in k or v.get('file')==p.name or v.get('file','').endswith(p.name)),None)
        matching_link=bool(link and urlsplit(link['wdqs']).netloc=='query.wikidata.org' and unquote(urlsplit(link['wdqs']).fragment).strip()==text.strip())
        queries.append({'file':p.name,'sha256':digest,'status':state.get('status','historical-not-reproduced'),'error':state.get('error'),'at':state.get('at'),'historical_at':'2026-11-28','current_reproduced':state.get('status')=='reproduced' and state.get('query_sha256')==digest,'share_link_matches_file':matching_link,'table_preserves_unlocated':p.name.startswith('dmq-02') and bool(re.search(r'OPTIONAL\s*\{\s*\?item\s+wdt:P625',text)),'note':'Territorio por P131 o rectángulo: preselección, no recorte administrativo exacto.','link':link})
    report={'version':1,'source_commit':'f44ecc2','api_capture_at':capture['at'],'historical_claims':{'records':len(rows),'with_qid':sum(bool(r['qid_conciliado']) for r in rows),'new_vs_book':len(comparison),'identity_states':dict(Counter(r['estado'] for r in rows)),'audited':len(complete),'mean_fields_7':sum(fields)/len(fields),'complete_7':sum(v==7 for v in fields),'matrix_sheets':sheets,'matrix_physical_rows':sheet_rows},'current':{'historical':final['historical'],'selected':len(selected),'reconciliation':dict(Counter(i['reconciliation']['status'] for i in selected.values())),'api_existing_new_ids':sum(r['api_exists'] for r in comparison),'newly_resolved_institutions':0,'already_retained_in_selected':sum(r['word_qid']==r['jokabel_qid'] for r in comparison)},'qid_comparison':comparison,'queries':queries,'proposal_summary':{k:v for k,v in read('data/research/consolidation/proposals.json').items() if k!='proposals'}}
    folder=ROOT/'data/research/zona9';(folder/'consolidation.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
    docs=ROOT/'docs';columns=['museum','id','word_qid','word_state','jokabel_qid','entity_label','entity_types','evidence_url','decision','justification']
    with (docs/'qid-consolidation.csv').open('w',encoding='utf-8-sig',newline='') as f:
        writer=csv.DictWriter(f,fieldnames=columns,extrasaction='ignore');writer.writeheader();writer.writerows(comparison)
    print(json.dumps({k:report[k] for k in ['historical_claims','current','proposal_summary']},ensure_ascii=False))
    return report
if __name__=='__main__':run()
