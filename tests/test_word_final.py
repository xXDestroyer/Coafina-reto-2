"""Integration tests against the supplied real DOCX, never fabricated museum data."""
import json,unittest,copy
from pathlib import Path
from pipeline.word_import import preview
from pipeline.finalize_zona9 import run
DOC=Path(r'C:\Users\Ariel Ramos\Downloads\DATOS_MUSEOS_ZONA9_QID_CORREGIDOS.docx')
MASTER=Path('data/research/zona9/master.json')

@unittest.skipUnless(DOC.exists() and MASTER.exists(),'Supplied private research is required')
class FinalWordTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):cls.data=preview(DOC,MASTER)
    def test_real_41_institutions_82_sections_and_no_annex_entities(self):
        d=self.data;self.assertEqual(d['report']['institutions'],41);self.assertEqual(d['report']['sections'],82);self.assertEqual(d['report']['spanishSections'],41);self.assertEqual(d['report']['englishSections'],41);self.assertEqual(d['report']['bilingual'],41);self.assertEqual(d['report']['duplicateSections'],0)
        ids={i['id'] for i in d['institutions']};self.assertIn('EC154',ids);self.assertFalse(ids&{'EC150','EC165','EC169','EC174'});self.assertTrue(d['annex']);self.assertEqual(len(ids),41)
    def test_qid_roles_and_document_reconciliation(self):
        from collections import Counter
        self.assertEqual(Counter(i['reconciliation']['status'] for i in self.data['institutions']),{'not-located':21,'identity-pending':4,'document-retained':16})
        i=next(i for i in self.data['institutions'] if i['id']=='EC162');self.assertIsNone(i['reconciliation']['qid']);self.assertEqual(i['classification_qids'],['Q148319']);self.assertIsNotNone(i['parish']['qid'])
    def test_sources_belong_to_institution_and_merged_rows_keep_prices(self):
        i=next(i for i in self.data['institutions'] if i['id']=='EC114');self.assertTrue(i['source_urls']);self.assertEqual(i['identity_state'],'internal-name-mapped')
        prices=[f['value'] for f in i['facts'] if f['field']=='prices' and f['language']=='es'];self.assertEqual(len(prices),3);self.assertTrue(any('Adultos' in value and '$2.00' in value for value in prices));self.assertTrue(all(f['source_urls']==[] and f['source_context_urls'] for f in i['facts']))
    def test_all_coordinates_are_explicit_and_document_is_idempotent(self):
        coords=[f['value'] for i in self.data['institutions'] for f in i['facts'] if f['field']=='coordinates' and f['language']=='es'];self.assertEqual(len(coords),41);self.assertTrue(all(-90<=c['latitude']<=90 and -180<=c['longitude']<=180 for c in coords));self.assertEqual(self.data,preview(DOC,MASTER))
    def test_second_application_preserves_state_and_no_verified_promotion(self):
        files=[Path('data/research/zona9')/name for name in ['master.json','word-research.json','final-integration.json']];before={p.name:p.read_bytes() for p in files};run(DOC,True);self.assertEqual(before,{p.name:p.read_bytes() for p in files})
        research=json.loads(files[1].read_text(encoding='utf-8'));self.assertEqual(len(research['facts']),len({f['id'] for f in research['facts']}));self.assertTrue(all(f['verification']=='documented-not-verified' for f in research['facts']))
        from jsonschema import validate
        validate(json.loads(files[2].read_text(encoding='utf-8')),json.loads(Path('schemas/final-integration.schema.json').read_text(encoding='utf-8')))
        # A conflicting Spanish foundation date cannot reappear through English fallback.
        active=[f for f in research['facts'] if not f.get('supersededBy') and not f.get('withheld')]
        self.assertFalse(any(f['institutionId']=='EC154' and f['field']=='foundationYear' for f in active))
