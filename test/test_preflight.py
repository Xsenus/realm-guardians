import unittest
from scripts.preflight import read, verify


class PreflightTest(unittest.TestCase):
    def test_review_scope(self):
        self.assertEqual([sum(c.values()) for c in verify(read('preflight.tsv'))], [239, 64, 160, 17])

    def test_missing_duplicate_and_inconsistent(self):
        rows = read('preflight.tsv')
        for invalid in (rows[1:], rows + [rows[0]], [{**rows[0], 'Применимость': 'нет'}, *rows[1:]]):
            with self.assertRaises(ValueError):
                verify(invalid)
