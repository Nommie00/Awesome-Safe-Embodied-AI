"""Offline fixtures for the scheduled updater. No external packages or credentials."""
import json
from copy import deepcopy
from datetime import date, timedelta
from pathlib import Path
import unittest

from tools.build import outputs
from tools.sync_boards import FEEDS, apply_board, sync


def sample(url, stamp):
    if url in FEEDS['robotwin']:
        board=dict(updated=stamp, id='robotwin2', robot='Aloha-AgileX',
                   eval_protocol='100 trials/task under demo_clean and demo_randomized')
        entries=[dict(name='Candidate '+str(i),setting='cotrain',easy_mean=80+i,hard_mean=70+i)
                 for i in range(6)]
        entries.append(dict(name='Excluded',setting='sft',easy_mean=100,hard_mean=100))
        return json.dumps(dict(schema_version='1.0',board=board,entries=entries,tasks=list(range(50))))
    if url in FEEDS['dojo']:
        track='real' if 'real' in url else 'sim'
        board=dict(updated=stamp,id='robodojo-'+track,default_dimension='average',
                   metrics=[dict(id='score'),dict(id='sr',unit='%')])
        entries=[dict(model=track+str(i),average=[i+8,i+2]) for i in range(6)]
        return json.dumps(dict(schema_version='1.0',board=board,entries=entries))
    if url in FEEDS['safevla']:
        title=f'<dl><dt>{stamp}</dt><dd>last updated</dd></dl><h3>LIBERO · mean over four suites</h3>'
        head='#|Model|Train|Safety ↑|SR ↑|SBU ↓|VSI ↓'
        cells='1|Method {}|SFT|80%|90%<span class="sr-rank">#2 by SR</span>|15%|0.01'
    else:
        updated=date.fromisoformat(stamp).strftime('%m/%d/%Y')
        title=f'<div class="rc-lb-updated">Updated {updated}</div>50-task multi-task'
        head='Rank|Model|Type|Submitter|Overall|Atomic-Seen|Composite-Seen|Composite-Unseen|Open Source'
        cells='1|System {}|VLA|Team|76|91%|80%|51%|✓'
    return (title+'<table class="rc-lb-table"><thead><tr><th>'+head.replace('|','</th><th>')+
            '</th></tr></thead><tbody>'+''.join('<tr><td>'+cells.format(i).replace('|','</td><td>')+
            '</td></tr>' for i in range(5))+'</tbody></table>')


class SyncTests(unittest.TestCase):
    def setUp(self):
        path=Path(__file__).resolve().parents[1]/'data/catalog.json'
        self.data=json.loads(path.read_text(encoding='utf8'))
        self.boards={b['key']:b for b in self.data['benchmarks']}
        self.day=max(date.fromisoformat(b.get('synced',b['checked'])) for b in self.boards.values())+timedelta(days=1)
        self.get=lambda url:sample(url,self.day.isoformat())

    def test_updates_only_boards_and_is_idempotent(self):
        original=deepcopy(self.data)
        report=sync(self.data,self.day,self.get)
        self.assertTrue(all(v.startswith('updated') for v in report.values()))
        for b in original['benchmarks']:
            if b['key'] not in FEEDS:
                self.assertEqual(b,self.boards[b['key']])
        self.assertEqual(original['reviewed'],self.data['reviewed'])
        self.assertEqual(self.boards['robotwin']['tables'][0]['rows'][0],['Candidate 5',85,75,80])
        self.assertEqual(self.boards['safevla']['tables'][0]['rows'][0],['Method 0',80,90,15])
        pages=dict(outputs(self.data))
        for f in ['README.md','docs/index.html','guide/benchmarks.md','guide/benchmarks-zh.md']:
            self.assertIn('Candidate 5',pages[f])
        previous=json.dumps(self.data)
        sync(self.data,self.day+timedelta(days=1),self.get)
        self.assertEqual(json.dumps(self.data),previous)

    def test_independent_failure_and_atomic_tracks(self):
        before=deepcopy(self.boards)
        def partial(url):
            if url==FEEDS['dojo'][1]:
                raise TimeoutError()
            return self.get(url).replace('Safety ↑','Other ↑')
        report=sync(self.data,self.day,partial)
        for key in ('dojo','safevla'):
            self.assertTrue(report[key].startswith('FAILED'))
            self.assertEqual(before[key],self.boards[key])
        for key in ('robotwin','robocasa'):
            self.assertNotEqual(before[key],self.boards[key])

    def test_rejects_invalid_source(self):
        board=self.boards['robotwin']
        raw=self.get(FEEDS['robotwin'][0])
        for change in [('Candidate 5','Candidate 4'),('Candidate 5','[x](bad)'),
                       ('"easy_mean": 85','"easy_mean": 102'),('Aloha-AgileX','Other'),
                       (self.day.isoformat(),'1999-01-01'),(self.day.isoformat(),'2999-01-01')]:
            with self.subTest(change=change), self.assertRaises(ValueError):
                apply_board(board,[raw.replace(*change)],self.day)
