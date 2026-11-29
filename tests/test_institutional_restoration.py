import json,unittest,shutil,tempfile
from pathlib import Path
from pipeline.restore_institutional import contact_match,safe_url
from pipeline.release_review import inspect
ROOT=Path(__file__).resolve().parents[1]
class InstitutionalRestorationTests(unittest.TestCase):
    def test_contact_matching_excludes_scripts_and_does_not_infer_public_purpose(self):
        self.assertFalse(contact_match('0991234567','phone','<script>0991234567</script>'))
        self.assertTrue(contact_match('(02) 381-3340','phone','Contacto: (02) 381 3340 ext. 5006'))
        self.assertTrue(contact_match('reservas@example.org','email','<p>Reservas@example.org</p>'))
        self.assertFalse(safe_url('javascript:alert(1)'));self.assertFalse(safe_url('https://user:secret@example.org'))
    def test_operational_information_and_bilingual_original_summaries_remain(self):
        w=json.loads((ROOT/'release/research/zona9/word-research.json').read_text(encoding='utf-8'))
        fs=w['facts'];ids={f['institutionId'] for f in fs};self.assertEqual(len(ids),41)
        for id in ids:
            for lang in ['es','en']:
                self.assertTrue(any(f['institutionId']==id and f['language']==lang for f in fs))
            self.assertTrue(any(f['institutionId']==id and f['field']=='hours' for f in fs))
        self.assertTrue(all(f['update_state']=='contradictory' for f in fs if f['institutionId'] in ['EC159','EC161'] and f['field'] in ['phone','email','website']))
        self.assertTrue(any(f['field']=='email' and '@gmail.com' in f['value'] for f in fs))
        self.assertTrue(any(f['field']=='phone' for f in fs))
        self.assertTrue(all(f.get('update_state') for f in fs))
        disputed=[f for f in fs if f['institutionId']=='EC162' and f['field']=='foundationYear']
        self.assertGreaterEqual(len(disputed),1)
        self.assertTrue(all(f['update_state']=='contradictory' and f['verification']!='verified' for f in disputed))
    def test_unattributed_contact_cannot_pass_release_review(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp);shutil.copytree(ROOT/'release/research',root/'release/research');(root/'config').mkdir();shutil.copy(ROOT/'config/publication-policy.json',root/'config/publication-policy.json')
            path=root/'release/research/zona9/word-research.json';w=json.loads(path.read_text(encoding='utf-8'));f=next(f for f in w['facts'] if f['field']=='phone');f['publication_review']['contact_evidence']=None;path.write_text(json.dumps(w),encoding='utf-8')
            self.assertIn('Unattributed institutional contact',inspect(root)['errors'])
    def test_every_nonempty_definitive_word_value_is_preserved_without_substitution(self):
        from pipeline.word_final import final_preview
        source=ROOT/'data/research/contact-review/definitive-word-preview.json'
        if not source.exists():self.skipTest('Private definitive document preview unavailable')
        preview=json.loads(source.read_text(encoding='utf-8'))
        public=json.loads((ROOT/'release/research/zona9/word-research.json').read_text(encoding='utf-8'))
        current={f['id']:f for f in public['facts']}
        expected=[f for i in preview['institutions'] for f in i['facts'] if f['value'] is not None]
        self.assertEqual(len(current),len(expected))
        for f in expected:
            self.assertEqual(current[f['id']]['value'],f['value'],(f['institutionId'],f['field'],f['language']))
            self.assertEqual(current[f['id']].get('qid_values'),f.get('qid_values'))
            self.assertTrue(set(f.get('source_context_urls',[])).issubset(set(current[f['id']]['source_urls'])))
