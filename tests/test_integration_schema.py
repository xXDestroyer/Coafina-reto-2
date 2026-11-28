import json,unittest
from pathlib import Path
try:
    import jsonschema
except ImportError:
    jsonschema=None
ROOT=Path(__file__).resolve().parents[1]
@unittest.skipUnless(jsonschema and (ROOT/'data/research/jokabel/integration.json').exists(),'Local research or optional jsonschema unavailable')
class IntegrationSchema(unittest.TestCase):
    def test_contracts(self):
        data=json.loads((ROOT/'data/research/jokabel/integration.json').read_text(encoding='utf-8'))
        jsonschema.validate(data,json.loads((ROOT/'schemas/integration.schema.json').read_text(encoding='utf-8')))
        schema=json.loads((ROOT/'schemas/proposal.schema.json').read_text(encoding='utf-8'))
        for country in data['countries'].values():
            for p in country['workspace']['proposals']:jsonschema.validate(p,schema)
