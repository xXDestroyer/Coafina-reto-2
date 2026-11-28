import unittest
from pipeline.audit_wdqs import retry_delay
class AuditLimits(unittest.TestCase):
    def test_retry_after_numeric_and_date(self):
        self.assertEqual(retry_delay('120',0,1),120)
        self.assertEqual(retry_delay('Thu, 01 Jan 1970 00:02:00 GMT',0,60),60)
    def test_exponential_backoff_and_invalid_header(self):
        self.assertEqual([retry_delay(None,i) for i in range(3)],[3,6,12])
        self.assertEqual(retry_delay('invalid',1),6)
