"""Synthetic fixtures verify export privacy, repeatability and approval protection."""
import json,tempfile,unittest,hashlib
from pathlib import Path
from unittest.mock import patch
from pipeline import prepare_public_candidate as export

class PublicCandidateTests(unittest.TestCase):
    def test_exclusion_idempotency_and_approved_bundle_protection(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp)
            def put(name,value):
                p=root/name;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(json.dumps(value),encoding='utf-8')
            marker='PRIVATE SOURCE TEXT MUST NOT LEAK'
            row={'id':'TEST-ONLY','name':'SYNTHETIC FIXTURE','disciplines':[],'original':{'description':marker},'new_unrecognised_field':marker,'phone':marker}
            put('data/research/zona9/master.json',{'version':'zona9-1.0','generated_at':'2026-11-29','territory':'zona9','selectionVersion':'final41','records':[row],'proposalsOriginal':[],'originalSheets':[marker]})
            put('data/research/zona9/final-integration.json',{'selected':1,'excluded':0,'institutions':[{'id':'TEST-ONLY','name':'SYNTHETIC FIXTURE','source_urls':[]}],'proposals':[],'discarded_qids':[]})
            put('data/research/zona9/word-research.json',{'facts':[{'institutionId':'TEST-ONLY','field':'description','language':'es','value':marker}]})
            put('data/research/ec.app.json',{'proposals':[]})
            put('data/research/jokabel/integration.json',{'countries':{}})
            for name in ['territories','consolidation']:put('data/research/zona9/'+name+'.json',{})
            source=(root/'data/research/zona9/master.json').read_bytes()
            with patch.object(export,'ROOT',root):
                export.run();files=list((root/'release/research').rglob('*.json'))
                before={p.relative_to(root):hashlib.sha256(p.read_bytes()).hexdigest() for p in files}
                self.assertFalse(any(marker in p.read_text(encoding='utf-8') for p in files))
                export.run();self.assertEqual(before,{p.relative_to(root):hashlib.sha256(p.read_bytes()).hexdigest() for p in files})
                self.assertEqual(source,(root/'data/research/zona9/master.json').read_bytes())
                manifest=root/'release/research/manifest.json';d=json.loads(manifest.read_text());d['distribution_approved']=True;manifest.write_text(json.dumps(d))
                with self.assertRaisesRegex(ValueError,'aprobado'):export.run()

if __name__=='__main__':unittest.main()
