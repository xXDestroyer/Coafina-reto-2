"""Review the factual public profile without licensing third-party documents.

The recorded user grant applies only to new texts. This technical review is not
a human verification of museum facts or proposals, nor permission to deploy.
"""
import argparse,hashlib,json,re
from pathlib import Path
from datetime import datetime,timezone
from urllib.parse import urlsplit
ROOT=Path(__file__).resolve().parents[1]
NAMES=['zona9/master.json','zona9/word-research.json','zona9/final-integration.json','zona9/territories.json','zona9/consolidation.json','ec.json','integration.json']
def load(p):return json.loads(p.read_text(encoding='utf-8'))
def inspect(root=ROOT):
    policy=load(root/'config/publication-policy.json');folder=root/'release/research';errors=[]
    if policy.get('original_text_license')!='CC-BY-4.0' or policy.get('authorization',{}).get('statement')!='CC BY 4.0, con atribución a Mapa Vivo — Eternal Horizon':errors.append('No recorded user grant for new texts')
    payload={n:load(folder/n) for n in NAMES}
    master=payload['zona9/master.json'];word=payload['zona9/word-research.json'];final=payload['zona9/final-integration.json']
    if master.get('public_profile') not in ['factual-minimum-v1','institutional-documented-v2'] or len([r for r in master['records'] if r.get('selectionFinal')])!=41 or final['selected']!=41:errors.append('Public profile or selection mismatch')
    if 'originalSheets' in master or any(r.get('original') for r in master['records']):errors.append('Original directory content or contacts remain')
    if word.get('history') or any(f.get('raw_value') or f.get('verification')=='verified' for f in word['facts']):errors.append('Imported narrative or unreviewed verification remains')
    if master.get('public_profile')=='institutional-documented-v2':
        if policy.get('original_word_narratives_authorization',{}).get('statement')!='Son originales del equipo y autorizamos CC BY 4.0':errors.append('Word narrative permission missing')
        for f in word['facts']:
            review=f.get('publication_review',{})
            if review.get('decision')!='publish' or not review.get('basis'):errors.append('Missing per-field publication review')
            if not f.get('source_urls'):errors.append('Restored fact missing references')
            if f['field'] not in {'name','institutionType','territory','founder','foundationYear','inauguration','address','coordinates','locationLink','hours','prices','website','social','accessibility','languages','operatingStatus','phone','email','description','exhibitions'}:errors.append('Unknown public field requires review')
            if f['field'] in ['phone','email'] and not review.get('contact_evidence',{}):errors.append('Unattributed institutional contact')
            if f['field'] in ['phone','email'] and f['institutionId'] in ['EC159','EC161'] and f.get('update_state')!='contradictory':errors.append('Contact discrepancy must remain visible')
    if any(f['field'] in ['description','exhibitions'] and f.get('source_scope')!='original-editorial' for f in word['facts']):errors.append('Non-original narrative in public descriptions')
    if payload['ec.json']['records'] or any(p['workspace']['records'] or p['workspace']['matches'] or p['workspace']['reports'] for p in payload['integration.json']['countries'].values()):errors.append('Full external research corpus remains')
    if any(p.get('photographs') or any(c.get('original') for c in p.get('contributions',[])) for p in [*payload['ec.json']['proposals'],*final['proposals'],*(x for c in payload['integration.json']['countries'].values() for x in c['workspace']['proposals'])]):errors.append('Private proposal originals or photos remain')
    def scan(value):
        if isinstance(value,dict):
            for k,v in value.items():
                if k.lower() in ['password','access_token','api_key','private_key'] and v:errors.append('Secret-like key '+k)
                scan(v)
        elif isinstance(value,list):
            for v in value:scan(v)
        elif isinstance(value,str):
            if re.search(r'[A-Z]:[\\/]',value):errors.append('Absolute machine path in payload')
            if value.startswith(('http://','https://')) and urlsplit(value).username:errors.append('Credentials in URL')
    scan(payload)
    files={}
    for name in NAMES:
        raw=(folder/name).read_bytes();files[name]={'sha256':hashlib.sha256(raw).hexdigest(),'license':'CC0-1.0 for Wikidata fields; CC-BY-4.0 for new editorial texts; individual factual metadata and references without blanket relicensing','rights_evidence':'config/publication-policy.json; docs/public-release-rights.md; team-reviewed definitive Word institutional facts and verbatim original narratives explicitly authorised by user under CC BY 4.0; source documents and third-party images remain internal','privacy_reviewed':not errors,'components':{'wikidata':'CC0-1.0','new_texts':'CC-BY-4.0, Mapa Vivo — Eternal Horizon','external_facts':'Individually referenced factual assertions in a new schema; no licence to the original document or compilation is asserted'}}
    return {'version':1,'profile':master.get('public_profile'),'errors':sorted(set(errors)),'files':files,'authorization':policy['authorization'],'remote_publication_authorized':False,'reviewer':'Codex · technical content and privacy review under Ariel’s recorded institutional-restoration instruction','reviewed_at':datetime.now(timezone.utc).isoformat()}
def run(record=False):
    report=inspect();out=ROOT/'data/research/closing';out.mkdir(parents=True,exist_ok=True);(out/'rights-review.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
    if record:
        if report['errors']:raise ValueError('Release content review failed: '+str(report['errors']))
        manifest={k:report[k] for k in ['version','reviewer','reviewed_at','files']};manifest['distribution_approved']=True;manifest['approval_scope']='Content eligibility for the documented institutional profile only; not deployment authorisation, not third-party author permission, not museum verification'
        (ROOT/'release/research/manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf-8')
    print(json.dumps({'errors':report['errors'],'files':len(report['files']),'recorded_content_review':record,'remote_publication_authorized':False}));return report
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--record-review',action='store_true');run(p.parse_args().record_review)
