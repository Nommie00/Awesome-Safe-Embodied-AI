"""Regression checks for the editorial layers of the research index."""
import json
import unittest

from tools.build import ROOT, outputs
from tools.synthesis import matrix, validate_synthesis


class SynthesisTest(unittest.TestCase):
    def setUp(self):
        self.data = json.loads((ROOT / 'data/catalog.json').read_text(encoding='utf8'))
        self.s = self.data['synthesis']

    def test_matrix_matches_paper_sets(self):
        rows = matrix(self.data)
        for group, row in zip(self.s['groups'] + [None], rows, strict=True):
            papers = [p for p in self.data['papers'] if not group or p['stage'] in group['stages']]
            counts = row['cells']
            self.assertEqual(sum(counts[:5]), len(papers))
            self.assertEqual(counts[-1], len(papers))
            self.assertEqual(counts[-2], sum(bool(p['hardware']) for p in papers))
            for i, (name, _) in enumerate(self.s['columns'][:4]):
                self.assertEqual(counts[i], sum(p['evidence'] == name for p in papers))
        self.assertEqual(list(map(sum, zip(*(r['cells'] for r in rows[:-1])))), rows[-1]['cells'])

    def test_reject_overlap(self):
        self.s['groups'][0]['stages'].extend(self.s['groups'][1]['stages'])
        with self.assertRaisesRegex(ValueError, 'partition'):
            validate_synthesis(self.data)

    def test_reject_unknown_or_repeated_paper(self):
        steps = self.s['cases'][0]['steps']
        for bad in ['unknown', steps[1][0]]:
            steps[0][0] = bad
            with self.assertRaisesRegex(ValueError, 'distinct papers'):
                validate_synthesis(self.data)

    def test_reject_reverse_dates(self):
        self.s['cases'][0]['steps'].reverse()
        with self.assertRaisesRegex(ValueError, 'dates'):
            validate_synthesis(self.data)

    def test_require_trial_question(self):
        next(p for p in self.data['papers'] if p.get('audit')).pop('audit')
        with self.assertRaisesRegex(ValueError, 'audit'):
            validate_synthesis(self.data)

    def test_bilingual_output(self):
        files = dict(outputs(self.data))
        for lang, path in enumerate(('guide/synthesis.md', 'guide/synthesis-zh.md')):
            guide = files[path]
            for case in self.s['cases']:
                for field in ('title', 'test', 'metric', 'example'):
                    self.assertIn(case[field][lang], guide)
                for step in case['steps']:
                    self.assertIn(step[1+lang], guide)
            for p in self.data['papers']:
                if p.get('audit'):
                    self.assertIn(p['audit'][lang], guide)
        self.s['cases'][0]['test'][1] = ''
        with self.assertRaisesRegex(ValueError, 'bilingual'):
            validate_synthesis(self.data)
