"""Source import and territorial selection tests. Fixtures are test-only."""
import json
import tempfile
import unittest
from unittest.mock import patch
from urllib.error import HTTPError
from email.message import Message
from pathlib import Path
from pipeline.zona9 import import_master, contains, phone_candidates


class Zona9Tests(unittest.TestCase):
    def test_actual_master_counts_and_originals(self):
        p=Path('data/research/zona9/master.json')
        if not p.exists(): self.skipTest('Private research not imported')
        d=json.loads(p.read_text(encoding='utf-8'))
        self.assertEqual(d['report']['rows'],61)
        self.assertEqual(d['report']['included'],41 if d.get('selectionVersion')=='final41' else 45)
        self.assertEqual(d['report']['excluded'],20 if d.get('selectionVersion')=='final41' else 16)
        self.assertEqual(d['report']['nationalRows'],175)
        self.assertEqual(len({r['id'] for r in d['records']}),61)
        self.assertTrue(all(r['original'] and not r['identityConfirmed'] and not r['contactVerified'] for r in d['records']))
        from jsonschema import validate
        validate(d,json.loads(Path('schemas/zona9.schema.json').read_text(encoding='utf-8')))
        institutions=json.loads(Path('public/data/zona9.json').read_text(encoding='utf-8'))['records']
        schema=json.loads(Path('schemas/institution.schema.json').read_text(encoding='utf-8'))
        for r in institutions: validate(r,schema)

    def test_duplicate_ids_fail_without_losing_rows(self):
        with tempfile.TemporaryDirectory() as temp:
            p=Path(temp)/'test.json'
            row={'ID':'TEST ONLY','Museo':'DEMO ONLY','Alcance educativo DMQ':'Incluido','Cantón':'Quito'}
            p.write_text(json.dumps({'Inventario DMQ':[row,row]}),encoding='utf-8')
            with self.assertRaises(ValueError): import_master(p)

    def test_polygon_holes_and_no_bounding_box_guess(self):
        g={'type':'Polygon','coordinates':[[[0,0],[4,0],[4,4],[0,4],[0,0]],[[1,1],[2,1],[2,2],[1,2],[1,1]]]}
        self.assertTrue(contains([3,3],g)); self.assertFalse(contains([1.5,1.5],g)); self.assertFalse(contains([8,8],g))

    def test_historical_phone_syntax_not_verification(self):
        self.assertEqual(phone_candidates('(02) 297 9900 Ext. 27754'),['022979900'])
        self.assertEqual(phone_candidates(None),[])

    def test_http429_stops_batch_and_persists_retry_after(self):
        from pipeline import audit_wdqs
        with tempfile.TemporaryDirectory() as temp:
            root=Path(temp); queries=root/'queries';queries.mkdir()
            (queries/'a.rq').write_text('SELECT * WHERE {}',encoding='utf-8')
            (queries/'b.rq').write_text('SELECT * WHERE {}',encoding='utf-8')
            headers=Message();headers['Retry-After']='180'
            error=HTTPError('https://query.wikidata.org/sparql',429,'limited',headers,None)
            with patch.object(audit_wdqs,'ROOT',root), patch.object(audit_wdqs,'urlopen',side_effect=error) as request, patch.object(audit_wdqs.time,'time',return_value=1000):
                result=audit_wdqs.run(limit=8,query_dir=queries)
                self.assertEqual(request.call_count,1)
                self.assertEqual(result['next_allowed'],1180)
                self.assertEqual(result['queries']['a.rq']['status'],'pending-validation')
                audit_wdqs.run(limit=8,query_dir=queries)
                self.assertEqual(request.call_count,1)
