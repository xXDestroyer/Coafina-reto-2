"""Validate collaborator files before installing a local version. Keeps version history."""
import argparse
import hashlib
import json
from pathlib import Path
from datetime import datetime

ROOT=Path(__file__).resolve().parents[1]


def install(path,kind):
    d=json.loads(path.read_text(encoding='utf-8-sig'))
    if d.get('version')!='1.0': raise ValueError('Expected version 1.0')
    if kind=='languages':
        master=json.loads((ROOT/'data/research/zona9/master.json').read_text(encoding='utf-8'))
        ids={r['id'] for r in master['records']}
        if not isinstance(d.get('services'),list) or not isinstance(d.get('territorialLanguages'),list): raise ValueError('Missing arrays')
        for s in d['services']:
            if s.get('institutionId') not in ids: raise ValueError('Institution ID outside master')
            if s.get('service') not in ['attention','guided-visits','educational-material','signage','activities']: raise ValueError('Invalid language service')
            if s.get('status') not in ['pending','confirmed']: raise ValueError('Invalid status')
            if s['status']=='confirmed':
                if not s.get('reviewer','').strip() or not s.get('source','').startswith(('https://','http://')): raise ValueError('Missing evidence or reviewer')
                datetime.fromisoformat(s['consultedAt'].replace('Z','+00:00'))
    elif kind=='protocol':
        if d.get('realCallsEnabled') is not False or d.get('recordingEnabled') is not False: raise ValueError('Real calls and recording must remain disabled')
        if not d.get('questions') or len({q['field'] for q in d['questions']})!=len(d['questions']): raise ValueError('Missing/duplicate questions')
    folder=ROOT/'data/research/zona9'; target=folder/(kind+'.json'); history=folder/'versions';history.mkdir(parents=True,exist_ok=True)
    if target.exists(): (history/(hashlib.sha256(target.read_bytes()).hexdigest()+f'-{kind}.json')).write_bytes(target.read_bytes())
    target.write_text(json.dumps(d,ensure_ascii=False,indent=2),encoding='utf-8')
    print(f'Validated local {kind}; previous version preserved. Reload the application.')


if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('kind',choices=['languages','protocol']);p.add_argument('file',type=Path);a=p.parse_args();install(a.file,a.kind)
