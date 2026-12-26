"""Recovery fixtures for combined RSS, all-category recent lists and Atom."""
from copy import deepcopy
from datetime import date,timedelta
from unittest import TestCase
from unittest.mock import Mock,patch
from urllib.error import URLError
from tools import discovery as d, recovery as r
from test_discovery import EMPTY,LIB,TODAY,item,rss

MON=TODAY+timedelta(days=3)
TUE=MON+timedelta(days=1)
STAMP='2026-12-22T14:00:00+00:00'
ATOM=b"""<feed xmlns="http://www.w3.org/2005/Atom" xmlns:x="urn:x"><entry>
<id>https://arxiv.org/abs/2612.45678v1</id><title>Safe control of drones</title>
<summary>Faster recovery.</summary><author><name>A. Author</name></author>
<category term="cs.RO"/><x:primary_category term="cs.RO"/></entry></feed>"""
FULL=b"""<h3>Tue, 22 Dec 2026 (showing 0 of 0 entries )</h3>
<h3>Mon, 21 Dec 2026 (showing 1 of 1 entries )</h3><a href ="/abs/2612.45678">
<h3>Fri, 18 Dec 2026 (showing 0 of 0 entries )</h3>"""


class RecoveryTests(TestCase):
    def setUp(self):
        self.old=d.merge(EMPTY,LIB,rss(),TODAY)

    def run_update(self,listing=FULL,atom=ATOM,cat=LIB,day=TUE,raw=None,old=None):
        def fetch(url,tries=2):
            if url==d.SOURCE:
                return raw or rss(day=day)
            return atom if url.startswith(r.ATOM) else listing
        return d.refresh(old or self.old,cat,day,STAMP,Mock(get=fetch))

    def test_fill_and_exclude_duplicates(self):
        v=self.run_update()
        self.assertEqual(v['health']['issues'],[])
        b=v['days'][1]
        self.assertEqual((b['date'],b['scanned'],len(b['papers'])),(MON.isoformat(),1,1))
        self.assertTrue(b['recovered'])
        self.assertEqual(v,self.run_update(old=v))
        for p in [dict(id='2612.45678',title='Other'),dict(id='2612.34567',title='Safe control of drones!')]:
            self.assertEqual([],self.run_update(cat={'papers':[p]})['days'][1]['papers'])

    def test_partial_unavailable_or_wrong_id(self):
        for changes in [dict(listing=FULL.replace(b'1 of 1',b'1 of 2')),dict(atom=b'<feed/>'),
                        dict(atom=ATOM.replace(b'45678',b'90000')),dict(listing=b'bad')]:
            v=self.run_update(**changes)
            self.assertEqual(v['health']['issues'],[dict(date=MON.isoformat(),reason='missing')])
            self.assertEqual(v['days'][1],self.old['days'][0])

    def test_closed_days(self):
        self.assertEqual(self.run_update(day=MON)['health']['issues'],[])
        closed=FULL.splitlines()[0]+FULL.splitlines()[-1]
        b=self.run_update(listing=closed)
        self.assertEqual(b['health']['issues'],[])
        self.assertEqual(b['days'][1]['scanned'],0)

    def test_volume_and_failed_refresh(self):
        raw=rss(item(),day=MON)
        v=self.run_update(raw=raw,day=MON,listing=b'bad')
        self.assertEqual(v['health']['issues'][0]['reason'],'volume')
        before=deepcopy(v)
        bad=d.refresh(v,LIB,TUE,'2026-12-23T00:00:00+00:00',Mock(get=Mock(side_effect=TimeoutError())))
        self.assertTrue(bad['health']['failed'])
        self.assertEqual(bad['health']['success'],STAMP)
        self.assertEqual(bad['days'],before['days'])
        self.assertEqual(before,v)
        self.assertTrue(d.suspect(dict(scanned=2000,eligible=1000)))
        self.assertFalse(d.suspect(dict(scanned=0,eligible=0)))

    def test_retry_limit(self):
        with patch('tools.recovery.time.sleep'),patch('tools.recovery.urlopen',side_effect=URLError('test')) as request:
            with self.assertRaises(URLError):
                r.Client().get(d.SOURCE,tries=3)
            self.assertEqual(request.call_count,3)
