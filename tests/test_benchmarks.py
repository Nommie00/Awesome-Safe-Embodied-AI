"""Offline regression checks for the published benchmark excerpts."""
import json
from pathlib import Path
import unittest

from tools.benchmarks import directory, validate_benchmarks
from tools.build import url


class BenchmarkTests(unittest.TestCase):
    def setUp(self):
        path = Path(__file__).resolve().parents[1] / 'data/catalog.json'
        self.data = json.loads(path.read_text(encoding='utf8'))
        self.entries = self.data['benchmarks']
        self.rows = self.entries[0]['tables'][0]['rows']

    def test_release(self):
        validate_benchmarks(self.data, url)
        self.assertEqual(len(self.entries), 12)
        self.assertEqual(sum(b['kind']=='Leaderboard' for b in self.entries), 4)
        tables = [t for b in self.entries for t in b['tables']]
        self.assertEqual((len(tables),sum(len(t['rows']) for t in tables)), (7,24))
        for zh in (True, False):
            page = directory(self.data, zh)
            for b in self.entries:
                for value in (b['source'], b['name'], b['metric'][zh], b['caveat'][zh]):
                    self.assertIn(value, page)

    def test_scope(self):
        for key, value in [('kind','Rating'),('source','http://invalid'),
                           ('key',self.entries[1]['key']),('metric',['one']),
                           ('paper','missing'),('checked','2026-02-30')]:
            with self.subTest(key=key):
                original = self.entries[0][key]
                self.entries[0][key] = value
                with self.assertRaises(ValueError):
                    validate_benchmarks(self.data, url)
                self.entries[0][key] = original

    def test_invalid_snapshot(self):
        self.entries[0]['tables'][0]['date'] = '2999-01-01'
        with self.assertRaisesRegex(ValueError, 'snapshot date'):
            validate_benchmarks(self.data, url)

    def test_invalid_results(self):
        for row in [['test', 0], ['test',90,80,80], ['test',101,99,100],
                    ['test',False,100,50], self.rows[0]]:
            with self.subTest(row=row):
                self.rows.append(row)
                with self.assertRaises(ValueError):
                    validate_benchmarks(self.data, url)
                self.rows.pop()

    def test_exclusive_outcomes(self):
        self.entries[1]['tables'][0]['rows'][0][1:] = [50,51]
        with self.assertRaisesRegex(ValueError, 'incompatible outcomes'):
            validate_benchmarks(self.data, url)
