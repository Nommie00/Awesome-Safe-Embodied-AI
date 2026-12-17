"""Offline smoke and negative tests for the research catalog."""
import json
import re
import unittest
from xml.etree import ElementTree

from tools.build import ROOT, outputs, validate


class CatalogTest(unittest.TestCase):
    def setUp(self):
        self.data = json.loads((ROOT / 'data/catalog.json').read_text(encoding='utf-8'))
        self.rows = self.data['papers']

    def test_reject_duplicate_identifier(self):
        self.rows.append(self.rows[0])
        with self.assertRaisesRegex(ValueError, 'identifier'):
            validate(self.data)

    def test_reject_duplicate_title(self):
        self.rows[1]['title'] = self.rows[0]['title'].upper() + '!'
        with self.assertRaisesRegex(ValueError, 'title'):
            validate(self.data)

    def test_reject_duplicate_doi(self):
        self.rows[1]['record'] = self.rows[0]['record']
        with self.assertRaisesRegex(ValueError, 'DOI'):
            validate(self.data)

    def test_reject_bad_fields(self):
        for key, value in [('categories', [9]), ('authors', []), ('paper', 'x'),
                           ('simulation', 'yes'), ('assets', {'code':'javascript:void(0)'}),
                           ('posted','2050-01-01'), ('license','MIT'), ('evidence','Formal')]:
            with self.subTest(key=key):
                old = self.rows[0][key]
                self.rows[0][key] = value
                with self.assertRaises(ValueError):
                    validate(self.data)
                self.rows[0][key] = old

    def test_outputs_and_counts(self):
        files = dict(outputs(self.data))
        self.assertEqual(files, dict(outputs(self.data)))
        self.assertEqual(files['guide/papers.bib'].count('@misc{'),len(self.rows))
        ElementTree.fromstring(files['guide/map.svg'])
        for c in self.data['categories']:
            guide = files[f'guide/{c["id"]:02}.md']
            self.assertEqual(guide.count('### ['),
                             sum(c['id'] in p['categories'] for p in self.rows))
        self.assertGreaterEqual(sum(bool(p['reading']) for p in self.rows),5)
        for p in self.rows:
            self.assertIn(p['paper'],files['guide/papers.bib'])
            self.assertTrue(p['venue'] is None or p['record'] or 'reported by authors' in p['venue'])

    def test_standalone(self):
        page = dict(outputs(self.data))['docs/index.html']
        embedded = json.loads(page.split('type="application/json">')[1].split('</script>')[0])
        self.assertEqual(len(embedded['papers']),len(self.rows))
        self.assertEqual(embedded['resources'],self.data['resources'])
        self.assertNotRegex(page,r'<script[^>]*src=|<link rel="stylesheet"|@import|fetch\(')
        anchors = set(re.findall(r'href="#([\w-]+)"',page))
        self.assertLessEqual(anchors,set(re.findall(r'id="([\w-]+)"',page)))
        for p in embedded['papers']:
            self.assertIn(p['id'],p['bib'])
            self.assertTrue(all(name in p['bib'] for name in p['authors']))

    def test_html_escaping(self):
        self.rows[0]['summary'] = '</script><script>alert(123)</script>'
        self.assertNotIn(self.rows[0]['summary'],dict(outputs(self.data))['docs/index.html'])
