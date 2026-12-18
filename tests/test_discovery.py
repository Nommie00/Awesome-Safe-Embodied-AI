"""Small deterministic arXiv fixtures. All tests run offline."""
from datetime import date,timedelta
from email.utils import formatdate
from unittest import TestCase
from xml.sax.saxutils import escape
import json
from unittest.mock import patch
from tools import build
from tools.discovery import SOURCE, CATEGORIES, classify, merge, validate, without_curated


TODAY=date(2026,12,18)
EMPTY={'source':SOURCE,'days':[]}
LIB={'papers':[]}


def item(num='2612.12345',kind='new',title='Failure detection for robot arms',version=1):
    return f"""<item><title>{escape(title)}</title><link>https://arxiv.org/abs/{num}</link>
      <description>arXiv:{num}v{version} Announce Type: {kind}
      Abstract: A study of physical motion.</description>
      <guid>oai:arXiv.org:{num}v{version}</guid><category>cs.RO</category>
      <x:announce_type>{kind}</x:announce_type><dc:creator>A. Example</dc:creator></item>"""


def rss(*items,day=TODAY):
    stamp=formatdate((day-date(1970,1,1)).days*86400,usegmt=True)
    return (f'<rss xmlns:x="urn:x" xmlns:dc="urn:dc"><channel><title>{", ".join(CATEGORIES)}</title>'
            f'<pubDate>{stamp}</pubDate>'+''.join(items)+'</channel></rss>').encode()


class DiscoveryTests(TestCase):
    def test_rules(self):
        self.assertIsNone(classify('Safe password management',''))
        self.assertIsNone(classify('Robot manipulation','Motion planning in a kitchen.'))
        self.assertIsNone(classify('Robot perception','One collision in the background.'))
        for title,topic in [('Safe control of manipulators','control'),('Robot failure detection','monitoring'),
                            ('Collision avoidance for UAVs','navigation'),('VLA adversarial attacks','attacks'),
                            ('Safe interaction for robots','interaction'),('Safe reinforcement learning for robots','learning')]:
            self.assertEqual(classify(title,'')['topic'],topic)

    def test_revisions_cross_listing_and_dedup(self):
        body=rss(item(),item(kind='cross'),item('2612.10002',title='Failure Detection for ROBOT arms!'),
                 item('2612.12500','replace',version=2),item('2612.12501','replace-cross',version=3),
                 item('2612.12502','cross','Safe control of drones'))
        feed=merge(EMPTY,LIB,body,TODAY)
        batch=feed['days'][0]
        self.assertEqual((batch['scanned'],batch['eligible'],len(batch['papers'])),(6,4,2))
        self.assertEqual(feed,merge(feed,LIB,body,TODAY))
        promoted={'papers':[dict(id='2612.12502',title='Other'),dict(id='2001.12345',title='Failure Detection for robot arms')]}
        self.assertEqual([],without_curated(feed,promoted)[0]['papers'])
        self.assertEqual([],merge(EMPTY,promoted,body,TODAY)['days'][0]['papers'])

    def test_window_and_empty_batch(self):
        feed=merge(EMPTY,LIB,rss(item()),TODAY)
        nxt=TODAY+timedelta(days=1)
        feed=merge(feed,LIB,rss(item(kind='cross'),day=nxt),nxt)
        self.assertFalse(feed['days'][0]['papers'])
        self.assertEqual(len(feed['days'][1]['papers']),1)
        later=TODAY+timedelta(days=30)
        feed=merge(feed,LIB,rss(day=later),later)
        self.assertEqual(len(feed['days']),2)
        self.assertFalse(any(b['papers'] for b in feed['days']))

    def test_embed_safely_without_changing_catalog(self):
        feed=merge(EMPTY,LIB,rss(item(title='Robot failure detection </script><script>')),TODAY)
        data=json.loads((build.ROOT/'data/catalog.json').read_text(encoding='utf8'))
        with patch('tools.discovery.FILE') as file:
            file.read_text.return_value=json.dumps(feed)
            page=dict(build.outputs(data))['docs/index.html']
        self.assertNotIn('Robot failure detection </script><script>',page)
        embedded=json.loads(page.split('type="application/json">')[1].split('</script>')[0])
        self.assertEqual(len(embedded['papers']),len(data['papers']))
        self.assertEqual(embedded['discovery'],feed)

    def test_public_search_and_fork_links(self):
        data=json.loads((build.ROOT/'data/catalog.json').read_text(encoding='utf8'))
        files=dict(build.outputs(data))
        page=files['docs/index.html']
        self.assertIn('id="quick-daily"',page)
        self.assertIn('Latest arXiv',page)
        self.assertIn('FORKING.md',page)
        self.assertIn('[Fork this project]('+build.REPO+'/fork)',files['README.md'])
        for label in ('Awaiting review','待人工复核','await review','篇候选'):
            self.assertNotIn(label,files['README.md'])
            self.assertNotIn(label,(build.ROOT/'web/daily.js').read_text(encoding='utf8'))

    def test_damaged_and_older_feed(self):
        first=merge(EMPTY,LIB,rss(item()),TODAY)
        for raw in [b'<!DOCTYPE rss><rss/>',b'<html/>',rss(),rss(day=TODAY-timedelta(days=1)),
                    rss(day=TODAY+timedelta(days=1)),rss(item(kind='unrecognized')),
                    rss(item(num='bad')),rss(item().replace('Abstract:',''))]:
            with self.subTest(raw=raw[:30]), self.assertRaises(ValueError):
                merge(first,LIB,raw,TODAY)
        validate(first)
        self.assertEqual(first['days'][0]['papers'][0]['id'],'2612.12345')
