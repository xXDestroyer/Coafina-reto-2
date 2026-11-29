"""Minimise research for a concrete distribution review; never grant permission.

No original is modified. Output is ignored by Git until explicitly approved.
"""
import copy,hashlib,json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def read(p):return json.loads((ROOT/p).read_text(encoding='utf-8'))
def minimal_proposal(p):
    p=copy.deepcopy(p)
    p['evidence']='Dato sugerido para '+p['property']+': '+json.dumps(p['proposed_value'],ensure_ascii=False)+'. Las URL son referencias pendientes de comprobar; este resumen no acredita su contenido.'
    p['justification']='Comparar la propiedad con fuentes independientes y confirmar la identidad antes de proponer una edición manual.'
    p['contributions']=[{k:c.get(k) for k in ['contributor','original_id','commit']}|{'original':None} for c in p.get('contributions',[])]
    for key in ['photographs','provenance','raw_proposed_value','proposed_description','expected_impact','match_id']:p.pop(key,None)
    # Narrative proposed values can contain copied source wording. Keep actual
    # entity/coordinate values; withhold all proposed descriptions for review.
    if p['property'].startswith(('description:','label:')):p['proposed_value']=None;p['missing_evidence']=[*p.get('missing_evidence',[]),'Redactar y aprobar un texto original para publicación.']
    if isinstance(p.get('current_value'),str) and p['property'].startswith('description:'):p['current_value']=None
    return p
def run():
    output=ROOT/'release/research';output.mkdir(parents=True,exist_ok=True)
    manifest=output/'manifest.json'
    if manifest.exists() and json.loads(manifest.read_text(encoding='utf-8')).get('distribution_approved'):raise ValueError('No se sobrescribe un paquete aprobado. Preparar una nueva revisión manual.')
    master=read('data/research/zona9/master.json');final=read('data/research/zona9/final-integration.json');word=read('data/research/zona9/word-research.json')
    master={k:master[k] for k in ['version','generated_at','territory','selectionVersion','records','proposalsOriginal']}
    master['public_profile']='factual-minimum-v1'
    master['report']={'historical':len(master['records']),'included':final['selected'],'excluded':final['excluded'],'selectionVersion':'final41'}
    record_keys={'id','name','normalizedName','inclusion','originalInclusion','qidCandidate','identityConfirmed','disciplines','primaryDiscipline','province','canton','city','parish','address','classification','phone','phones','contactVerified','website','hours','source','additionalSource','sourceDate','capturedAt','historical','reviewState','officialCandidate','coordinatesCandidate','provenance','selectionFinal','selectionVersion','reconciliation','parishCandidate','educationalDecision','wordEducationalCodes'}
    master['records']=[{k:v for k,v in r.items() if k in record_keys} for r in master['records']]
    if (ROOT/'data/research/zona9/closing.json').exists():final['closing_research']=read('data/research/zona9/closing.json')
    by_id={i['id']:i for i in final['institutions']};facts=[]
    editorial_config=read('config/public-editorial.json')['institutions'] if (ROOT/'config/public-editorial.json').exists() else {}
    for row in master['records']:
        row['original']={};row['wordBaseline']={};row['researchSources']=[]
        row['address']=None;row['phone']=None;row['phones']=[];row['hours']=None;row['website']=None;row['contactVerified']=False
        row['classification']=' · '.join(row.get('disciplines',[])) or None
        row.pop('exclusionReason',None);row.pop('documentInstitutionType',None)
        if row.get('educationalDecision'):
            row['educationalDecision']['evidence']='Clasificación educativa preliminar del equipo; no equivale a un tipo oficial de Wikidata.'
            row['educationalDecision']['historicalNote']='Pendiente de validación institucional.'
        i=by_id.get(row['id'])
        if not i:
            row.update(name='Registro histórico excluido · '+row['id'],normalizedName=row['id'],disciplines=[],primaryDiscipline=None,classification=None,qidCandidate=None,parish=None,province='',canton='',city='',coordinatesCandidate=[],educationalDecision=None)
            continue
        context=i['source_urls'];row['researchSources']=[{'text':'Referencias documentales de la ficha; respaldo de cada campo pendiente de revisión.','urls':context}];valid=[f for f in word['facts'] if f['institutionId']==row['id'] and not f.get('withheld') and not f.get('supersededBy')]
        original_coordinate=next((f for f in valid if f['field']=='coordinates' and f['language']=='es' and not f.get('validation_note')),None)
        for lang in ['es','en']:
            editorial=('Institución incluida en la selección educativa de Mapa Vivo. Consulta sus fuentes para comprobar actividades y condiciones de visita.' if lang=='es' else 'Institution included in Mapa Vivo’s educational selection. Consult the sources to check activities and visitor information.')
            editorial_item=editorial_config.get(i['id'],{});editorial=editorial_item.get(lang,editorial)
            for field,value in [('name',i['name']),('description',editorial)]:
                facts.append({'id':'PUBLIC-'+i['id']+'-'+field+'-'+lang,'institutionId':i['id'],'field':field,'language':lang,'value':value,'raw_value':'','source_urls':editorial_item.get('sources',[]) if field=='description' else [],'source_context_urls':context if field=='name' else [],'source_scope':'institution' if field=='name' else 'original-editorial','reference_numbers':[],'semantic_key':i['id']+':public:'+field+':'+lang,'status':'distribution-review-pending','verification':'documented-not-verified','review':{'reviewer':'Preparación técnica automática; no revisión humana','justification':'Candidato reducido para revisión de derechos; no acredita identidad ni vigencia.'},'provenance':{'file':'pipeline/prepare_public_candidate.py','sha256':hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),'block':0,'table_row':0}})
        if original_coordinate:
            fact_keys={'id','institutionId','field','language','value','source_urls','source_context_urls','source_scope','reference_numbers','unresolved_references','semantic_key','consultedAt','historical','validation_note'}
            f={k:copy.deepcopy(v) for k,v in original_coordinate.items() if k in fact_keys}
            f['provenance']={k:v for k,v in original_coordinate['provenance'].items() if k in {'file','sha256','block','table_row'}}
            f['status']='distribution-review-pending';f['verification']='documented-not-verified';f['raw_value']='';f['review']={'reviewer':'Preparación técnica automática; no revisión humana','justification':'Coordenada factual conservada; distribución y exactitud pendientes de revisión.'};facts.append(f)
    for p in master['proposalsOriginal']:
        for key in ['Evidencia resumida','Justificación']:p[key]='Comparación de investigación; evidencia independiente pendiente.'
        if str(p.get('Propiedad','')).lower().startswith('descrip'):p['Valor propuesto']=None
    master['license']='Factual metadata with source references; new editorial texts CC BY 4.0; no blanket data license'
    final['public_profile']='factual-minimum-v1'
    final['license']='Wikidata structured fields CC0; new editorial texts CC BY 4.0; factual research metadata separately attributed';final['proposals']=[minimal_proposal(p) for p in final['proposals']]
    for key in ['annex','mapping_notes']:final.pop(key,None)
    for d in final['discarded_qids']:d['reason']='Identificador no adoptado como ficha institucional; revisar su relación con el museo.'
    ec=read('data/research/ec.app.json');ec['records']=[];ec['matches']=[];ec['findings']=[];ec['unmatched']=[];ec['reports']=[];ec['proposals']=[minimal_proposal(p) for p in ec['proposals']]
    integration=read('data/research/jokabel/integration.json')
    integration['countries']={k:v for k,v in integration['countries'].items() if k=='ec'}
    for part in integration['countries'].values():
        part['queryAudit']=[]
        part['matrix']=[{'id':'public:'+i['id'],'qid':i['reconciliation']['qid'],'name':i['name'],'country':'ec','original':{'ID fuente externa':i['id']},'state':'pending-review','needs':['Identidad y vigencia pendientes'],'provenance':{'source':'Factual public reconciliation; original Jokabel documents remain internal','reference':'https://github.com/xXDestroyer/Coafina-reto-2/commit/f44ecc2'}} for i in final['institutions']]
        part['omissions']=[]
        for r in part['omissions']:r['identity_note']='Posible correspondencia; no confirma inexistencia de ficha.'
        w=part['workspace'];w['records']=[];w['matches']=[];w['findings']=[];w['reports']=[];w['unmatched']=[];w['proposals']=[minimal_proposal(p) for p in w['proposals']]
    payloads={'zona9/master.json':master,'zona9/word-research.json':{'version':'1.0','facts':facts,'history':[],'publication_note':'Textos de presentación originales preparados para revisión; no son traducciones de Cynthia ni descripciones propuestas para Wikidata.'},'zona9/final-integration.json':final,'zona9/territories.json':read('data/research/zona9/territories.json'),'zona9/consolidation.json':read('data/research/zona9/consolidation.json'),'ec.json':ec,'integration.json':integration}
    entries={}
    for name,data in payloads.items():
        path=output/name;path.parent.mkdir(parents=True,exist_ok=True);raw=(json.dumps(data,ensure_ascii=False,indent=2)+'\n').encode();path.write_bytes(raw)
        entries[name]={'sha256':hashlib.sha256(raw).hexdigest(),'license':None,'rights_evidence':None,'privacy_reviewed':False,'pending':'Confirmar publicación de hechos/selección y aportes del equipo; no hereda CC0 para todo el archivo.'}
    manifest.write_text(json.dumps({'version':1,'reviewer':None,'reviewed_at':None,'distribution_approved':False,'files':entries},ensure_ascii=False,indent=2),encoding='utf-8')
    summary={'files':len(payloads),'selected':len(by_id),'localized_editorial_facts':sum(f['field']=='description' for f in facts),'coordinate_facts':sum(f['field']=='coordinates' for f in facts),'bytes':sum((output/n).stat().st_size for n in payloads),'distribution_approved':False,'removed':['Narrative Word descriptions and exhibitions','Hours, prices and contact details','Raw table cells and original review history','Original source documents and photographs']}
    report_dir=ROOT/'data/research/consolidation';report_dir.mkdir(parents=True,exist_ok=True)
    (report_dir/'public-candidate-report.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2),encoding='utf-8');print(json.dumps(summary));return summary
if __name__=='__main__':run()
