"""Sequential, explicit WDQS audits with persistent cooldown and immutable captures."""
import argparse, json, time, hashlib, os
from pathlib import Path
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from urllib.request import Request, urlopen
from urllib.parse import urlencode
from urllib.error import HTTPError, URLError
ROOT=Path(__file__).resolve().parents[1]
def retry_delay(value,attempt,now=None):
    delay=min(60,3*2**attempt)
    if value:
        try:delay=max(delay,float(value))
        except ValueError:
            try:delay=max(delay,parsedate_to_datetime(value).timestamp()-(now or time.time()))
            except (ValueError,TypeError,OverflowError):pass
    return max(0,delay)
def run(refresh=False,limit=1,query_dir=None,query_name='*.rq'):
    folder=ROOT/'data/research/wdqs-audit';folder.mkdir(parents=True,exist_ok=True)
    statefile=folder/'state.json';state=json.loads(statefile.read_text()) if statefile.exists() else {'next_allowed':0,'queries':{}}
    if time.time()<state['next_allowed']:print('Cooldown active; no request sent.');return state
    lock=folder/'running.lock'
    try:fd=os.open(lock,os.O_CREAT|os.O_EXCL|os.O_WRONLY);os.close(fd)
    except FileExistsError:raise RuntimeError('Another audit is active. Check the owner before removing a stale lock.')
    try:
        sent=0
        for queryfile in sorted((query_dir or ROOT/'queries/audit').glob(query_name)):
            query=queryfile.read_text(encoding='utf-8');digest=hashlib.sha256(query.encode()).hexdigest();key=queryfile.name
            previous=state['queries'].get(key,{})
            if not refresh and previous.get('status')=='reproduced' and previous.get('query_sha256')==digest:continue
            if sent>=limit:break
            for attempt in range(3):
                sent+=1;stamp=datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%S%fZ');capture=folder/stamp;capture.mkdir()
                (capture/'query.rq').write_text(query,encoding='utf-8');entry={'status':'pending','query_sha256':digest,'at':datetime.now(timezone.utc).isoformat(),'capture':str(capture.relative_to(ROOT))}
                try:
                    url='https://query.wikidata.org/sparql?'+urlencode({'query':query,'format':'json'})
                    with urlopen(Request(url,headers={'User-Agent':'MapaVivo educational audit','Accept':'application/sparql-results+json'}),timeout=60) as response:raw=response.read()
                    data=json.loads(raw)
                    if not isinstance(data.get('results',{}).get('bindings'),list):raise ValueError('Invalid response, not zero institutions')
                    (capture/'response.json').write_bytes(raw);entry.update(status='reproduced',rows=len(data['results']['bindings']),sha256=hashlib.sha256(raw).hexdigest());state['queries'][key]=entry;state['next_allowed']=time.time()+60;break
                except HTTPError as error:
                    delay=retry_delay(error.headers.get('Retry-After'),attempt);entry.update(status='pending-validation',error=str(error),retry_after=delay);state['queries'][key]=entry;state['next_allowed']=time.time()+max(60,delay)
                    (capture/'error.json').write_text(json.dumps(entry,indent=2),encoding='utf-8')
                    # Global 429 stops the batch. Never retry another query around a service limit.
                    if error.code==429 or delay>60 or attempt==2 or sent>=limit:return state
                    time.sleep(delay)
                except (URLError,TimeoutError,ValueError) as error:
                    entry.update(status='pending-validation',error=str(error));state['queries'][key]=entry;(capture/'error.json').write_text(json.dumps(entry,indent=2),encoding='utf-8');state['next_allowed']=time.time()+60;return state
            if sent<limit:time.sleep(max(0,state['next_allowed']-time.time()))
        return state
    finally:
        statefile.write_text(json.dumps(state,indent=2),encoding='utf-8');lock.unlink()
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--refresh',action='store_true');p.add_argument('--limit',type=int,default=1);p.add_argument('--query-dir',type=Path);p.add_argument('--query-name',default='*.rq');args=p.parse_args();print(json.dumps(run(args.refresh,max(1,args.limit),args.query_dir,args.query_name),indent=2))
