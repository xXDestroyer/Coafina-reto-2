import json,shutil,tempfile,unittest
from pathlib import Path
from pipeline.release_review import inspect
ROOT=Path(__file__).resolve().parents[1]
@unittest.skipUnless((ROOT/'release/research/manifest.json').exists(),'Public package not prepared')
class ReleaseReviewTests(unittest.TestCase):
    def test_public_contracts_do_not_require_private_national_corpus(self):
        from jsonschema import validate
        for data,schema in [('zona9/master.json','zona9.schema.json'),('zona9/final-integration.json','final-integration.schema.json'),('integration.json','public-integration.schema.json')]:
            validate(json.loads((ROOT/'release/research'/data).read_text(encoding='utf-8')),json.loads((ROOT/'schemas'/schema).read_text(encoding='utf-8')))
        schema=json.loads((ROOT/'schemas/proposal.schema.json').read_text(encoding='utf-8'))
        data=json.loads((ROOT/'release/research/zona9/final-integration.json').read_text(encoding='utf-8'))
        for proposal in data['proposals']+data['closing_research']['proposals']:validate(proposal,schema)
    def test_recorded_scope_does_not_grant_deployment_or_third_party_permission(self):
        result=inspect(ROOT)
        self.assertEqual(result['errors'],[])
        self.assertFalse(result['remote_publication_authorized'])
        parts=result['files']['zona9/final-integration.json']['components']
        self.assertEqual(parts['wikidata'],'CC0-1.0')
        self.assertEqual(parts['new_texts'],'CC-BY-4.0, Mapa Vivo — Eternal Horizon')
    def test_missing_user_license_and_original_content_fail_review(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp);shutil.copytree(ROOT/'release/research',root/'release/research');(root/'config').mkdir()
            policy=json.loads((ROOT/'config/publication-policy.json').read_text(encoding='utf-8'));policy['original_text_license']=None
            (root/'config/publication-policy.json').write_text(json.dumps(policy),encoding='utf-8')
            master=root/'release/research/zona9/master.json';d=json.loads(master.read_text(encoding='utf-8'));d['originalSheets']=['SYNTHETIC PRIVATE TEST ONLY'];master.write_text(json.dumps(d),encoding='utf-8')
            errors=inspect(root)['errors'];self.assertTrue(any('grant' in e for e in errors));self.assertTrue(any('Original directory' in e for e in errors))
