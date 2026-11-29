"""Synthetic API transport fixtures only; no network or institutional assertions."""
import io,json,tempfile,unittest
from pathlib import Path
from unittest.mock import patch
from pipeline import validate_final_qids

class EntityCacheTests(unittest.TestCase):
    def test_refresh_preserves_original_capture_and_repeated_reads_do_not_request(self):
        body=json.dumps({'entities':{'Q999999999':{'id':'Q999999999','labels':{'es':{'value':'SYNTHETIC TEST ONLY'}}}}}).encode()
        with tempfile.TemporaryDirectory() as tmp:
            with patch.object(validate_final_qids,'ROOT',Path(tmp)),patch.object(validate_final_qids,'collect_ids',return_value=['Q999999999']),patch.object(validate_final_qids,'urlopen',side_effect=lambda *a,**k:io.BytesIO(body)) as request:
                first=validate_final_qids.run(True);folder=Path(tmp)/'data/research/zona9/entity-checks';original=next(folder.glob('*.json'));raw=original.read_bytes()
                validate_final_qids.run();self.assertEqual(request.call_count,1)
                validate_final_qids.run(refresh=True);self.assertEqual(request.call_count,2);self.assertEqual(original.read_bytes(),raw);self.assertEqual(len(list(folder.glob('*.json'))),2);self.assertFalse(first['errors'])
