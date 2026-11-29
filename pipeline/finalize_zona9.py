"""Apply explicitly authorized, non-conflicting final research, keeping originals.

No Wikidata edits and no automatic verification. Generated research stays private.
"""
import argparse,copy,csv,json,re,hashlib
from pathlib import Path
from datetime import datetime,timezone
from collections import Counter
from pipeline.word_import import preview,apply_preview,digest,fold
from pipeline.zona9 import contains
ROOT=Path(__file__).resolve().parents[1]
REMOVED={'EC150','EC165','EC169','EC174'}

def load(path,default=None):return json.loads(path.read_text(encoding='utf-8')) if path.exists() else default
def claims(entity,prop):return [s['mainsnak']['datavalue']['value'] for s in entity.get('claims',{}).get(prop,[]) if s.get('rank')!='deprecated' and s.get('mainsnak',{}).get('snaktype')=='value']
def key(value):
    normalized=re.sub(r'\W+','',fold(value))
    return {'sanantoniodepichincha':'sanantonio'}.get(normalized,normalized)
def normalized_entity(qid,entity,entities):
    def refs(prop):return [{'qid':v['id'],'label':entities.get(v['id'],{}).get('labels',{}).get('es',{}).get('value') or entities.get(v['id'],{}).get('labels',{}).get('en',{}).get('value') or v['id']} for v in claims(entity,prop) if isinstance(v,dict) and 'id' in v]
    return {'qid':qid,'labels':{lang:entity.get('labels',{}).get(lang,{}).get('value') for lang in ('es','en')},'descriptions':{lang:entity.get('descriptions',{}).get(lang,{}).get('value') for lang in ('es','en')},'aliases':{'es':[],'en':[]},'scope_roots':[],'types':refs('P31'),'countries':refs('P17'),'territories':refs('P131'),'operators':refs('P137'),'subjects':refs('P921'),'addresses':[{'text':v['text'],'language':v['language']} for v in claims(entity,'P6375') if isinstance(v,dict) and 'text' in v],'websites':claims(entity,'P856'),'images':claims(entity,'P18'),'inception':claims(entity,'P571'),'coordinates':[v for v in claims(entity,'P625') if isinstance(v,dict) and 'latitude' in v],'claim_states':{},'revision_id':entity.get('lastrevid'),'modified':entity.get('modified'),'review_status':'unreviewed','country_membership':'search-unconfirmed','selection_country_qid':'Q736'}
def write_versioned(path,data):
    if path.exists():
        old=path.read_bytes()
        if json.loads(old)==data:return
        versions=path.parent/'versions';versions.mkdir(exist_ok=True);(versions/(hashlib.sha256(old).hexdigest()+'-'+path.name)).write_bytes(old)
    temporary=path.with_suffix('.tmp');temporary.write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8');temporary.replace(path)

def run(file,apply=False):
    folder=ROOT/'data/research/zona9';master_path=folder/'master.json';master=load(master_path)
    if not master:raise ValueError('Import the historical DMQ workbook with pipeline.zona9 before applying the final Word; no historical records are reconstructed')
    doc=preview(file,master_path)
    ids={i['id'] for i in doc['institutions']};previous={r['id'] for r in master['records'] if 'included' in r['inclusion']}
    if doc['report']['institutions']!=41 or doc['report']['sections']!=82 or doc['report']['bilingual']!=41 or doc['report']['duplicateSections']:raise ValueError('Expected 41 unique institutions and 82 bilingual sheets; no application performed')
    if not ids<=set(r['id'] for r in master['records']) or not REMOVED.isdisjoint(ids) or 'EC154' not in ids:raise ValueError('Selection differs from authorized inventory; no application performed')
    if len(previous)==45 and previous-ids!=REMOVED:raise ValueError('Unexpected selection difference; inspect before applying')
    entities=load(folder/'entity-validation.json',{'entities':{},'errors':[]});wiki=entities['entities'];now=datetime.now(timezone.utc).isoformat()
    with (ROOT/'deliverables/zona9/conciliacion-qid-dmq.csv').open(encoding='utf-8-sig') as handle:recon_rows=list(csv.DictReader(handle))
    recon={r['id']:r for r in recon_rows};discrepancies=[];discarded=[];institutions=[]
    updated=copy.deepcopy(master);by_id={r['id']:r for r in updated['records']}
    for row in updated['records']:
        row['selectionFinal']=row['id'] in ids
        if row['id'] in REMOVED:
            row['inclusion']='provisional-excluded';row['exclusionReason']='Retirado de la selección educativa por decisión del equipo y ausencia en el Word final; registro histórico conservado.'
        if row['id'] not in ids:continue
        item=next(i for i in doc['institutions'] if i['id']==row['id']);r=copy.deepcopy(item['reconciliation']);q=r['qid'];old=row.get('initialQidCandidate',row.get('qidCandidate'));jr=recon.get(row['id'],{})
        if 'initialQidCandidate' not in row:row['initialQidCandidate']=old
        if 'wordBaseline' not in row:row['wordBaseline']={field:row.get(field) for field in set(f['field'] for f in item['facts'])}
        entity=wiki.get(q,{}) if q else {};r.update(api_exists=bool(entity) and 'missing' not in entity,api_revision=entity.get('lastrevid'),checked_at=entities.get('captures',[])[0]['at'] if entities.get('captures') else None,identity_verified=False)
        if q in {'Q2581892','Q126546688'}:r['identity_note']='Entidad compartida con observatorio/palacio; no se afirma una ficha museística independiente.'
        if old and old!=q:discarded.append({'id':row['id'],'qid':old,'reason':'No conservado como identificador institucional en el Word final; valor original preservado','source':doc['document']})
        if jr.get('qid_conciliado') and jr['qid_conciliado']!=q:discrepancies.append({'id':row['id'],'field':'institutionalQid','word':q,'word_status':r['status'],'jokabel':jr['qid_conciliado'],'jokabel_status':jr.get('estado'),'note':jr.get('nota'),'decision':'Retain Word active state; investigate identity rather than overriding with a related entity'})
        if row['id']=='EC129':discrepancies.append({'id':row['id'],'field':'institutionalIdentity','word_name':item['name'],'historical_name':row['wordBaseline'].get('name'),'jokabel_note':jr.get('nota'),'decision':'Do not link MECN Q23072880 automatically: research on the Instituto Nacional Mejía and MECN may refer to different institutions'})
        row.update(name=item['name'],inclusion='provisional-included',qidCandidate=q,reconciliation=r,wordDocument=doc['document'],parish=item.get('parish',{}).get('name'),parishCandidate=item.get('parish'),researchSources=item['sources'])
        codes=[c for c in item.get('educational_codes',[]) if re.fullmatch(r'(?:CN|CS|CA|CF)\d{2}',c)]
        row['wordEducationalCodes']=item.get('educational_codes',[])
        if codes:row['disciplines']=codes;row['primaryDiscipline']=codes[0] if len(codes)==1 else row.get('primaryDiscipline') if row.get('primaryDiscipline') in codes else None
        row['documentInstitutionType']=next((f['value'] for f in item['facts'] if f['field']=='institutionType' and f['language']=='es'),None)
        row['wordClassificationQids']=item.get('classification_qids',[])
        coordinates=next((f['value'] for f in item['facts'] if f['field']=='coordinates' and f['language']=='es' and not f.get('validation_note')),None)
        entry={'id':row['id'],'name':item['name'],'reconciliation':r,'parish':item.get('parish'),'coordinates':coordinates,'source_urls':item['source_urls'],'qid_types':item.get('classification_qids',[]),'jokabel':jr}
        institutions.append(entry)
    # Institutional evidence is explicit context, never a claim that each variable was checked.
    accepted=[f for i in doc['institutions'] for f in i['facts'] if f['value'] is not None and not f.get('validation_note') and not f.get('conflict') and f.get('source_context_urls')]
    decisions={'previewId':doc['previewId'],'reviewer':'Equipo Eternal Horizon · importación no conflictiva autorizada por Ariel','accept':[{'factId':f['id'],'justification':'Incorporación de investigación autorizada; fuente a nivel de ficha, vigencia y verificación por campo pendientes','historical':False,'evidenceChecked':False} for f in accepted]}
    research=apply_preview(doc,decisions,master,load(folder/'word-research.json'))
    conflicted={f['semantic_key'] for item in doc['institutions'] for f in item['facts'] if f.get('conflict')}
    for fact in research['facts']:
        if fact['semantic_key'] in conflicted and fact['provenance']['sha256']==doc['document']['sha256'] and fact.get('verification')!='verified':
            fact['withheld']=True;fact['withheldReason']='Documentary conflict retained for review; not displayed as accepted current information'
    # Analyze real coordinates with municipal geometry, preserving written parish and discrepancies.
    boundary=load(folder/'boundary.geojson');parishes=load(folder/'parishes.geojson');catalog=[]
    for feature in (parishes or {}).get('features',[]):
        p=feature['properties'];matching=[i for i in institutions if key(re.sub(r'\s*\(.*','',i['parish']['name']))==key(p['name'])]
        candidates=sorted({i['parish']['qid'] for i in matching if i['parish']['qid']})
        pending_candidate={'RUMIPAMBA':'Q113368616','BELISARIO QUEVEDO':'Q113368748'}.get(p['name'])
        if not candidates and pending_candidate:candidates=[pending_candidate]
        q=candidates[0] if len(candidates)==1 else None;e=wiki.get(q,{}) if q else {}
        catalog.append({'code':p.get('code'),'name':p['name'],'kind':p['kind'],'aliases':[i['parish']['name'] for i in matching],'qid':q,'qid_candidates':candidates,'geometry_code':p.get('code'),'geometry_file':'parishes.geojson','source':(load(folder/'parishes-provenance.json') or {}).get('source'),'state':'document-and-api-signals' if e and 'missing' not in e else 'pending','api_types':[v.get('id') for v in claims(e,'P31') if isinstance(v,dict)],'identity_verified':False})
    for i in institutions:
        c=i['coordinates'];i['inside_dmq']=None if not c or not boundary else any(contains([c['longitude'],c['latitude']],f['geometry']) for f in boundary['features'])
        found=next((f for f in (parishes or {}).get('features',[]) if c and contains([c['longitude'],c['latitude']],f['geometry'])),None)
        i['coordinate_parish']=found['properties']['name'] if found else None
        written=key(re.sub(r'\s*\(.*','',i['parish']['name']));actual=key(i['coordinate_parish'] or '')
        if i['inside_dmq'] is False or actual and written!=actual:discrepancies.append({'id':i['id'],'field':'territory','written':i['parish']['name'],'coordinate_parish':i['coordinate_parish'],'inside_dmq':i['inside_dmq'],'decision':'Pending review; written value and source coordinates retained'})
    by_ordinal={i['ordinal']:i for i in doc['institutions']}
    for note in doc['annex']:
        ordinal=re.match(r'^(\d{1,2})\s*·',note.get('text',''))
        item=by_ordinal.get(int(ordinal[1])) if ordinal else None
        if not item:continue
        territorial=bool(re.search(r'territorial|parroquia|circunscripci|cartograf',note['text'],re.I))
        for q in re.findall(r'\bQ[1-9]\d*\b',note['text']):
            if q==item['reconciliation']['qid'] or territorial:continue
            if not any(d['id']==item['id'] and d['qid']==q for d in discarded):discarded.append({'id':item['id'],'qid':q,'reason':note['text'],'source':'Final Word reconciliation annex','role':'previous-institutional-candidate-or-related-entity','decision':'Not used as institutional identifier; related role requires separate evidence'})
    proposals=[]
    for original in load(ROOT/'deliverables/zona9/propuestas-zona9.json',[]):
        p=copy.deepcopy(original);p['id']='JOKABEL-FINAL-'+p['id'];p['contributions']=[{'contributor':'Jokabel Rojas','original_id':original['id'],'commit':'f44ecc2','original':original}]
        p['proposal_kind']='creation' if not p['qid'] else 'existing-item';p['identity_confirmed']=False;p['source_content_checked']=False;p['independent_source_confirmed']=False;p['status']='pending-review';p['review_history']=[];p['reviewer']='';p['reviewed_at']=None
        options=re.findall(r'\bQ[1-9]\d*\b',str(p['proposed_value']));p['raw_proposed_value']=p['proposed_value']
        p['proposed_description']=str(p['proposed_value'])
        if p['property'] in ('P31','P131') and len(set(options))==1 and p['qid']:p['proposed_value']=options[0]
        else:p['proposed_value']=None;p['status']='needs-evidence';p['missing_evidence']=['Resolver alternativa/modelado o creación antes de preparar edición']
        if p.get('external_id')=='zona9:EC150':p['missing_evidence']=['EC150 excluido; MECN y organismo INABIO no son automáticamente la misma institución'];p['status']='uncertain'
        proposals.append(p)
    captured_ids={i['reconciliation']['qid'] for i in institutions if i['reconciliation']['qid']}|{p['qid'] for p in proposals if p['qid']}
    normalized=[normalized_entity(q,wiki[q],wiki) for q in sorted(captured_ids) if q in wiki and 'missing' not in wiki[q]]
    report={'version':'final-zona9-1.0','document':doc['document'],'previewId':doc['previewId'],'word_report':doc['report'],'document_reconciliation':dict(Counter(i['reconciliation']['status'] for i in institutions)),'institutions':institutions,'historical':len(master['records']),'selected':len(ids),'excluded':len(master['records'])-len(ids),'removed':sorted(REMOVED),'coordinates':sum(bool(i['coordinates']) for i in institutions),'without_coordinates':sum(not i['coordinates'] for i in institutions),'outside_dmq':sum(i['inside_dmq'] is False for i in institutions),'discrepancies':discrepancies,'discarded_qids':discarded,'annex':doc['annex'],'conflicts':doc['conflicts'],'mapping_notes':doc['mapping_notes'],'incorporated_facts':len(accepted),'proposals':proposals,'manual_edits_verified':0,'wiki':normalized,'entity_validation':{'requested':entities.get('requested'),'retrieved':entities.get('retrieved'),'errors':entities['errors'],'captures':entities.get('captures',[])},'wdqs_links':load(ROOT/'deliverables/zona9/wdqs-links.json'),'source_commit':'f44ecc2','license':'local-research-only'}
    updated['report'].update(included=len(ids),excluded=len(master['records'])-len(ids),selectionSource=doc['document'],selectionVersion='final41');updated['selectionVersion']='final41'
    write_versioned(folder/'final-preview.json',report)
    if apply:
        write_versioned(folder/'master.json',updated);write_versioned(folder/'word-research.json',research);write_versioned(folder/'territories.json',{'version':'1.0','parishes':catalog});write_versioned(folder/'final-integration.json',report)
        features=[{'type':'Feature','id':i['id'],'geometry':{'type':'Point','coordinates':[i['coordinates']['longitude'],i['coordinates']['latitude']]},'properties':{'id':i['id'],'name':i['name'],'qid_documented':i['reconciliation']['qid'],'identity_state':i['reconciliation']['status'],'coordinate_source':doc['document']['file'],'verification':'research-unverified'}} for i in institutions if i['coordinates']]
        write_versioned(folder/'selected.geojson',{'type':'FeatureCollection','license':'local-research-only','features':features})
    print(json.dumps({k:report[k] for k in ['historical','selected','excluded','coordinates','without_coordinates','outside_dmq','incorporated_facts','document_reconciliation']},ensure_ascii=False));return report

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('file',type=Path);parser.add_argument('--apply',action='store_true');args=parser.parse_args();run(args.file,args.apply)
