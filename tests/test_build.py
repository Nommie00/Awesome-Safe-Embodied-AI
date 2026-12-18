"""Offline smoke and negative tests for the research catalog."""
import json
import re
import unittest
from xml.etree import ElementTree

from tools.build import ROOT, canonical_doi, outputs, validate, validate_questions


class CatalogTest(unittest.TestCase):
    def setUp(self):
        self.data = json.loads((ROOT / 'data/catalog.json').read_text(encoding='utf-8'))
        self.rows = self.data['papers']

    def test_topic_integrity(self):
        topics = json.loads((ROOT/'data/questions.json').read_text(encoding='utf8'))
        validate_questions(topics,self.data)
        for patch in [dict(ids=['bad']*3), dict(task='unknown'), dict(mode='unknown'),
                      dict(risk=['incomplete']), dict(benchmark='unknown'), dict(idea=topics[0]['baseline'])]:
            with self.subTest(fields=patch), self.assertRaises(ValueError):
                validate_questions([{**topics[0], **patch}],self.data)
        with self.assertRaises(ValueError):
            validate_questions(topics+topics[:1],self.data)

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

    def test_doi_across_hosts(self):
        doi = self.rows[0]['publication']['doi']
        crossref = 'https://api.crossref.org/works/' + doi.upper().replace('/', '%2F')
        self.assertEqual(canonical_doi(crossref), canonical_doi('https://doi.org/'+doi+'?ref=test'))
        self.rows[1]['record'] = crossref
        with self.assertRaisesRegex(ValueError, 'Duplicate DOI'):
            validate(self.data)

    def test_publication(self):
        pub = self.rows[0]['publication']
        for key, value in [('year', 3026), ('authors',[]), ('type','preprint'),
                           ('container',''), ('doi','10.5555/other')]:
            with self.subTest(key=key):
                old = pub[key]
                pub[key] = value
                with self.assertRaises(ValueError):
                    validate(self.data)
                pub[key] = old

    def test_aliases(self):
        self.data['aliases'].append(['hri','another term'])
        with self.assertRaisesRegex(ValueError, 'alias'):
            validate(self.data)

    def test_reject_bad_fields(self):
        for key, value in [('categories', [9]), ('authors', []), ('paper', 'x'),
                           ('methods', []), ('task',''), ('locator',' '), ('system',True),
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
        self.assertEqual(files['guide/intersection.md'].count('### ['),
                         sum(bool(p['conditions'] and p['license'] and p['hardware']) for p in self.rows))
        self.assertEqual(files['guide/published.bib'].count('@'),sum(bool(p['publication']) for p in self.rows))
        ElementTree.fromstring(files['guide/map.svg'])
        for c in self.data['categories']:
            guide = files[f'guide/{c["id"]:02}.md']
            self.assertEqual(guide.count('### ['),
                             sum(c['id'] in p['categories'] for p in self.rows))
        self.assertGreaterEqual(sum(bool(p['reading']) for p in self.rows),5)
        for p in self.rows:
            self.assertIn(p['paper'],files['guide/papers.bib'])
            self.assertTrue(p['venue'] is None or p['record'] or 'reported by authors' in p['venue'])

    def test_project_citation(self):
        files=dict(outputs(self.data))
        page=files['docs/index.html']
        bib=files['docs/citation.bib']
        self.assertIn('author = {Duan, Yue}',bib)
        self.assertIn('version: "'+self.data['version']+'"',files['CITATION.cff'])
        for target in (files['README.md'],page):
            self.assertIn(bib,target)
            self.assertIn('/tree/v'+self.data['version'],target)
        self.assertIn('id="citation"',page)
        self.assertIn('data-copy="index-bib"',page)

    def test_discovery_pages(self):
        files = dict(outputs(self.data))
        base = 'https://nommie00.github.io/Awesome-Safe-Embodied-AI/'
        urls = ElementTree.fromstring(files['docs/sitemap.xml']).findall('.//{*}loc')
        self.assertEqual(len({u.text for u in urls}), 4)
        for url in urls:
            self.assertTrue(url.text.startswith(base))
            name = url.text[len(base):]
            page = files['docs/'+name+'index.html']
            self.assertIn(f'<link rel="canonical" href="{url.text}">',page)
            self.assertIn(f'property="og:image" content="{base}social-preview.png"',page)
            self.assertIn('name="twitter:card" content="summary_large_image"',page)
            schema = json.loads(page.split('type="application/ld+json">')[1].split('</script>')[0])
            self.assertEqual(schema['url'],url.text)
            self.assertEqual(schema['author']['name'],self.data['owner'])
            if name:
                self.assertIn(url.text,files['docs/index.html'])
                self.assertIn(url.text,files['README.md'])
                self.assertIn('&amp;lang=zh',page)
        cover = (ROOT/'docs/social-preview.png').read_bytes()
        self.assertLess(len(cover),1000000)
        self.assertEqual(cover[16:24],(1280).to_bytes(4,'big')+(640).to_bytes(4,'big'))

    def test_standalone(self):
        page = dict(outputs(self.data))['docs/index.html']
        embedded = json.loads(page.split('type="application/json">')[1].split('</script>')[0])
        self.assertEqual(len(embedded['papers']),len(self.rows))
        self.assertEqual(embedded['resources'],self.data['resources'])
        self.assertNotRegex(page,r'<script[^>]*src=|<link rel="stylesheet"|@import')
        # Benchmark sync and user-triggered Crossref queries are the only network clients.
        self.assertEqual(page.count('fetch('), 2)
        self.assertEqual(page.count("credentials:'omit'"), 2)
        self.assertEqual(page.count("referrerPolicy:'no-referrer'"), 2)
        self.assertIn("case 'nv-crossref':webSearch()", page)
        anchors = set(re.findall(r'href="#([\w-]+)"',page))
        self.assertLessEqual(anchors,set(re.findall(r'id="([\w-]+)"',page)))
        for p in embedded['papers']:
            self.assertIn(p['id'],p['bib'])
            self.assertTrue(all(name in p['bib'] for name in p['authors']))
            pub = p['publication']
            if pub:
                self.assertIn('year = {'+str(pub['year'])+'}',p['publishedBib'])
                self.assertIn('author = {'+' and '.join(pub['authors'])+'}',p['publishedBib'])
                self.assertIn(p['record'],p['publishedBib'])
            else:
                self.assertIsNone(p['publishedBib'])

    def test_html_escaping(self):
        self.rows[0]['summary'] = '</script><script>alert(123)</script>'
        self.assertNotIn(self.rows[0]['summary'],dict(outputs(self.data))['docs/index.html'])

    def test_versioned_preprints(self):
        files = dict(outputs(self.data))
        for p in self.rows:
            if p.get('versionCheck'):
                version = p['id']+p['revision']['version']
                self.assertIn('eprint = {'+version+'}',files['guide/papers.bib'])
                self.assertIn(p['versionCheck']['note'],files['guide/versions.md'])
                if p['publication'] is None:
                    self.assertNotIn('pub'+p['id'].replace('.',''),files['guide/published.bib'])

    def test_reading_path_requires_distinct_papers(self):
        pair = self.data['paths'][0]['examples']
        pair[0] = pair[1]
        with self.assertRaisesRegex(ValueError,'pair'):
            validate(self.data)

    def test_revision_before_review(self):
        p = next(p for p in self.rows if p.get('versionCheck'))
        p['revision']['date'] = '2099-01-01'
        with self.assertRaises(ValueError):
            validate(self.data)
