"""Read-only, cached Wikidata entity checks. Existence never confirms identity."""
import argparse,json,re,hashlib,time
from pathlib import Path
from datetime import datetime,timezone
from urllib.request import Request,urlopen
from urllib.parse import urlencode
ROOT=Path(__file__).resolve().parents[1]

def collect_ids():
    preview=json.loads((ROOT/'data/research/zona9/word-preview.json').read_text(encoding='utf-8'))
    qids=set(re.findall(r'\bQ[1-9]\d*\b',json.dumps(preview,ensure_ascii=False)))
    qids.update({'Q124433624','Q6003394','Q2822134','Q116753992','Q113368616','Q113368748'})
    for file in [ROOT/'deliverables/zona9/propuestas-zona9.json',ROOT/'pipeline/zona9_jokabel/wdqs-captura-2026-11-28.json']:
        qids.update(re.findall(r'\bQ[1-9]\d*\b',file.read_text(encoding='utf-8')))
    return sorted(qids)

def run(fetch=False,refresh=False):
    folder=ROOT/'data/research/zona9/entity-checks';folder.mkdir(parents=True,exist_ok=True)
    ids=collect_ids();entities={};errors=[];captures=[]
    for offset in range(0,len(ids),40):
        batch=ids[offset:offset+40];key=hashlib.sha256('|'.join(batch).encode()).hexdigest()
        cached=list(folder.glob(key+'*.json'));cache=max(cached,key=lambda p:json.loads(p.read_text(encoding='utf-8'))['at']) if cached else folder/(key+'.json')
        if cache.exists() and not refresh:payload=json.loads(cache.read_text(encoding='utf-8'))
        elif fetch or refresh:
            query=urlencode({'action':'wbgetentities','ids':'|'.join(batch),'props':'info|labels|descriptions|claims|sitelinks','languages':'es|en','redirects':'yes','format':'json'})
            url='https://www.wikidata.org/w/api.php?'+query
            try:
                with urlopen(Request(url,headers={'User-Agent':'MapaVivo/educational-research read-only','Accept':'application/json'}),timeout=40) as response:raw=response.read()
                data=json.loads(raw)
                if 'entities' not in data:raise ValueError('No entities response: '+str(data.get('error')))
                stamp=datetime.now(timezone.utc);payload={'at':stamp.isoformat(),'url':url,'raw_sha256':hashlib.sha256(raw).hexdigest(),'response':data}
                if cache.exists():cache=folder/(key+'-'+stamp.strftime('%Y%m%dT%H%M%S%fZ')+'.json')
                cache.write_text(json.dumps(payload,ensure_ascii=False),encoding='utf-8')
            except Exception as error:
                errors.append({'ids':batch,'error':str(error),'at':datetime.now(timezone.utc).isoformat()});break
            if offset+40<len(ids):time.sleep(1)
        else:errors.append({'ids':batch,'error':'Not fetched'});continue
        captures.append({'file':cache.name,'at':payload['at']});entities.update(payload['response']['entities'])
    report={'version':'1.0','requested':len(ids),'retrieved':len(entities),'entities':entities,'captures':captures,'errors':errors,'identity_policy':'QID existence, labels and statements are signals, not automatic identity verification'}
    (ROOT/'data/research/zona9/entity-validation.json').write_text(json.dumps(report,ensure_ascii=False),encoding='utf-8')
    print(json.dumps({'requested':len(ids),'retrieved':len(entities),'errors':errors},ensure_ascii=False));return report

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--fetch',action='store_true');p.add_argument('--refresh',action='store_true');args=p.parse_args();run(args.fetch,args.refresh)
