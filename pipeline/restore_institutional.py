"""Restore individually reviewed institutional facts, never original documents."""
import copy,csv,hashlib,html,json,re,shutil
from pathlib import Path
from datetime import datetime,timezone
ROOT=Path(__file__).resolve().parents[1]
FACTUAL={'name','institutionType','territory','founder','foundationYear','inauguration','address','coordinates','locationLink','hours','prices','website','social','accessibility','languages','operatingStatus'}
def read(p):return json.loads(p.read_text(encoding='utf-8'))
def digits(v):return re.sub(r'\D','',v)
def contact_match(value,field,page):
 page=re.sub(r'<(script|style)\b[^>]*>.*?</\1>', ' ', page, flags=re.S|re.I)
 text=html.unescape(re.sub('<[^>]+>',' ',page))
 if field=='email':return value.lower() in text.lower()
 base=re.split(r'(?i)ext[. ]*',value)[0].split('/')[0]
 numbers=re.findall(r'(?<![0-9])\+?\(?[0-9][0-9 ()+.-]{5,28}[0-9]',text)
 target=digits(base)[-7:]
 return len(target)==7 and bool(re.search(r'(?<![0-9])'+r'[\s().+–-]*'.join(target)+r'(?![0-9])',text))
def safe_url(value):
 from urllib.parse import urlsplit
 try:
  u=urlsplit(value);return u.scheme in ['http','https'] and bool(u.hostname) and not u.username and not u.password
 except ValueError:return False

def run(document=None):
 folder=ROOT/'release/research';manifest=read(folder/'manifest.json')
 # Refuse altered input, preserve approved bundle, then prepare a new unapproved revision.
 for name,entry in manifest['files'].items():
  if hashlib.sha256((folder/name).read_bytes()).hexdigest()!=entry['sha256']:raise ValueError('Input changed without review: '+name)
 stamp=datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%SZ');backup=ROOT/'.integration-local'/('institutional-before-'+stamp);shutil.copytree(folder,backup)
 if document:
  from pipeline.word_final import final_preview
  preview=final_preview(Path(document),ROOT/'data/research/zona9/master.json')
  (ROOT/'data/research/contact-review/definitive-word-preview.json').write_text(json.dumps(preview,ensure_ascii=False,indent=2),encoding='utf-8')
 else:preview=read(ROOT/'data/research/contact-review/definitive-word-preview.json')
 word={'facts':[f for i in preview['institutions'] for f in i['facts']]};public=read(folder/'zona9/word-research.json');master=read(folder/'zona9/master.json');policy=read(ROOT/'config/publication-policy.json')
 if policy.get('original_word_narratives_authorization',{}).get('statement')!='Son originales del equipo y autorizamos CC BY 4.0':raise ValueError('Original Word narrative permission is required')
 selected={r['id'] for r in master['records'] if r.get('selectionFinal')};baselines=sorted((ROOT/'.integration-local').glob('institutional-before-*/zona9/word-research.json'));before=read(baselines[0])['facts'] if baselines else public['facts'];facts=[];report=[]
 receipts={}
 active=[f for f in word['facts'] if f['institutionId'] in selected and not f.get('supersededBy')]
 for f in active:
  field=f['field'];id=f['institutionId'];value=f['value'];sources=list(dict.fromkeys(u for other in active if other['institutionId']==id for u in other.get('source_urls',[])+other.get('source_context_urls',[])));reason='Factual institutional field with documented source bibliography; currency not established';decision='restored';receipt=None
  if field in ['description','exhibitions'] and value is not None:
   reason='Verbatim definitive Word text, original authorship and CC BY 4.0 publication confirmed by user on 2026-11-29'
  elif field in ['phone','email']:
   reason='Institutional contact transcribed from the definitive Word; user confirms team research and manual review. Additional web match is not required and does not replace the Word.'
   receipt={'url':sources[0] if sources else '', 'at':None,'method':'Definitive Word institutional contact field; manual research and review confirmed by user on 2026-11-29','purpose':'Institutional public contact as documented by the team; not consent for automated calls','basis':'team-reviewed-definitive-word'}
  elif field not in FACTUAL:decision='excluded';reason='Additional field requires individual publication review'

  if value is None:decision='pending-empty';reason='Empty or pending field in the definitive Word; do not invent a value'
  if decision=='restored' and not sources:decision='excluded';reason='No documentary source reference available'
  report.append({'institution':id,'field':field,'language':f['language'],'fact_id':f['id'],'previously_removed':not any(b['institutionId']==id and b['field']==field and b['language']==f['language'] for b in before),'decision':decision,'reason':reason,'sources':sources,'original_value':f['value'],'public_value':value if decision=='restored' else None})
  if decision!='restored':continue
  item={k:copy.deepcopy(v) for k,v in f.items() if k in {'id','institutionId','field','language','semantic_key','qid_values','qid_text','reference_numbers','unresolved_references','historical','consultedAt','validation_note','conflict','conflictResolved'}}
  item.update(value=value,raw_value='',source_urls=list(dict.fromkeys(u for u in sources if safe_url(u))),source_context_urls=f.get('source_context_urls',[]),source_scope='original-editorial' if field in ['description','exhibitions'] else 'institution',status='research-unverified',verification='documented-not-verified',review={'reviewer':'Codex technical publication review under user institutional-restoration instruction','at':datetime.now(timezone.utc).isoformat(),'justification':reason},provenance={k:v for k,v in f['provenance'].items() if k in {'file','sha256','block','table_row'}})
  item['publication_review']={'decision':'publish','basis':reason,'contact_evidence':receipt}
  conflict=any(c['institutionId']==id and c['field']==field for c in preview['conflicts']) or (id in ['EC159','EC161'] and field in ['phone','email','website'])
  item['conflict']=bool(conflict or f.get('conflict'));item['conflictResolved']=False if conflict else f.get('conflictResolved',False)
  item['update_state']='contradictory' if conflict or (f.get('conflict') and not f.get('conflictResolved')) else 'historical' if f.get('historical') else 'pending-current-confirmation'
  if field in ['description','exhibitions'] and value is not None:item['source_scope']='original-editorial'
  if receipt:receipts[item['id']]=receipt
  facts.append(item)
 for row in master['records']:
  if row['id'] not in selected:continue
  origin=next(i for i in preview['institutions'] if i['id']==row['id'])
  row['wordClassificationQids']=origin.get('classification_qids',[])
  row['researchSources']=[{'text':s['text'],'urls':s.get('urls',[])} for s in origin.get('sources',[])]
  fs=[f for f in facts if f['institutionId']==row['id'] and f['language']=='es']
  for target,field in [('address','address'),('phone','phone'),('website','website'),('hours','hours')]:row[target]='; '.join(str(f['value']) for f in fs if f['field']==field) or None
  row['phones']=[row['phone']] if row['phone'] else [];row['contactVerified']=False
 master['public_profile']='institutional-documented-v2';public.update(excluded_fields=[{k:r[k] for k in ['institution','field','language','reason','fact_id']} for r in report if r['decision']=='excluded'],facts=facts,publication_note='Definitive Word is primary; team-reviewed institutional facts and original ES/EN texts, narrative publication authorized CC BY 4.0. Contacts retain documented institutional purpose; external discrepancies do not replace Word values. Current validity remains pending; original documents and raw cells stay internal.')
 final=read(folder/'zona9/final-integration.json');final['public_profile']='institutional-documented-v2'
 for name,data in [('zona9/master.json',master),('zona9/word-research.json',public),('zona9/final-integration.json',final)]: (folder/name).write_bytes((json.dumps(data,ensure_ascii=False,indent=2)+'\n').encode())
 for name,entry in manifest['files'].items():entry.update(sha256=hashlib.sha256((folder/name).read_bytes()).hexdigest(),privacy_reviewed=False)
 manifest.update(distribution_approved=False,reviewer=None,reviewed_at=None);(folder/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf-8')
 out=ROOT/'data/research/contact-review';(out/'restoration-comparison.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
 stats={'institutions':len(selected),'facts_before':len(before),'facts_after':len(facts),'restored_by_field':{},'pending_empty_by_field':{},'affected_institutions':len({r['institution'] for r in report if r['previously_removed']})}
 for r in report:
  key='restored_by_field' if r['decision']=='restored' else 'pending_empty_by_field';stats[key].setdefault(r['field'],set()).add(r['institution'])
 for k in ['restored_by_field','pending_empty_by_field']:stats[k]={f:len(ids) for f,ids in stats[k].items()}
 (out/'restoration-summary.json').write_text(json.dumps(stats,indent=2),encoding='utf-8')
 with (ROOT/'docs/institutional-field-comparison.csv').open('w',encoding='utf-8-sig',newline='') as stream:
  keys=['institution','field','language','fact_id','previously_removed','decision','reason','sources'];writer=csv.DictWriter(stream,fieldnames=keys,extrasaction='ignore');writer.writeheader();writer.writerows(report)
 print(json.dumps(stats));print('Backup:',backup)
if __name__=='__main__':
 import argparse
 parser=argparse.ArgumentParser();parser.add_argument('--word',type=Path);run(parser.parse_args().word)
