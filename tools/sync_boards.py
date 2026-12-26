"""Fetch four leaderboard snapshots, independent of the editorial review date."""
from concurrent.futures import ThreadPoolExecutor
from copy import deepcopy
from datetime import datetime, timezone, timedelta, date
from html.parser import HTMLParser
import json
import os
import re
import sys
from urllib.request import HTTPRedirectHandler, Request, build_opener

if __package__:
    from . import dojo
    from .build import ROOT, outputs
else:
    import dojo
    from build import ROOT, outputs

BASE = 'https://robotwin-platform.github.io/data/'
FEEDS = {
    'robotwin': [BASE+'robotwin_leaderboard.json'],
    'safevla': ['https://safevla.org/leaderboard.html'],
    'robocasa': ['https://robocasa.ai/leaderboard'],
    'dojo': [dojo.URL]
}
MIRRORS = [BASE+'robodojo_leaderboard.json', BASE+'robodojo_real_leaderboard.json']
PAGES = ('docs/dojo.json', 'README.md', 'docs/index.html', 'guide/benchmarks.md', 'guide/benchmarks-zh.md')


def check(ok):
    if not ok:
        raise ValueError('invalid source or protocol')


class FixedURL(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


def fetch(url):
    req = Request(url, headers={'User-Agent':'Awesome-Safe-Embodied-AI/1.1 leaderboard check'})
    with build_opener(FixedURL()).open(req, timeout=20) as response:
        raw = response.read(2500001)
        check(response.status == 200 and len(raw) <= 2500000)
        return raw.decode('utf-8-sig')


def score(value):
    check(type(value) in (int, float) and 0 <= value <= 100)
    return value


def parse_json(raw, key, i):
    doc = json.loads(raw)
    b = doc['board']
    check(doc['schema_version']=='1.0')
    if key=='robotwin':
        check(b['id']=='robotwin2' and len(doc['tasks'])==50 and b['robot']=='Aloha-AgileX'
              and b['eval_protocol']=='100 trials/task under demo_clean and demo_randomized')
        rows = []
        for entry in doc['entries']:
            if entry['setting']=='cotrain':
                a, c = score(entry['easy_mean']), score(entry['hard_mean'])
                rows.append([entry['name'],a,c,int((a+c)*50+0.5000001)/100])
        col = 3
    else:
        check(b['id']==('robodojo-sim','robodojo-real')[i] and b['default_dimension']=='average'
              and [m['id'] for m in b['metrics']]==['score','sr'] and b['metrics'][1]['unit']=='%')
        rows = [[e['model'], *map(score,e['average'])] for e in doc['entries']]
        col = 1
    return b['updated'], sorted(rows,key=lambda r:-r[col])[:5]


class BoardHTML(HTMLParser):
    """Read table cells as plain text and discard scripts, markup and SR rank badges."""
    def __init__(self,track=None):
        self.track=track
        self.in_casa=False
        self.names=None
        self.name_tag=None
        self.variant=None
        super().__init__()
        self.tables, self.marks = [], []
        self.mark, self.row, self.cell, self.table = None, None, None, None
        self.skip = None
        self.text = []

    def handle_starttag(self, tag, attrs):
        if self.skip:
            return
        attr=dict(attrs)
        classes = (attr.get('class') or '').split()
        if tag=='table':
            self.in_casa=self.track and 'rc-lb-table' in classes
        if self.in_casa:
            if tag=='tr':
                self.row_type=attr.get('data-type')
                self.names=[]
            if 'data-show-for' in attr:
                check(attr['data-show-for'] in ('standard','agentic'))
                self.variant=(tag,attr['data-show-for'])
            if 'rc-lb-policy-name' in classes and self.row is not None and len(self.row)==1:
                self.name_tag=tag
                self.names.append([])
        if tag in ('script','style') or 'sr-rank' in classes:
            self.skip=tag
        elif tag in ('h3','dt','dd') or 'rc-lb-updated' in classes:
            self.mark=(tag,[])
        elif tag=='table':
            self.table=[]
            self.tables.append((self.marks[-1] if self.marks else None, classes, self.table))
        elif tag=='tr':
            self.row=[]
        elif tag in ('th','td'):
            self.cell=[]

    def handle_data(self, data):
        if not self.skip:
            self.text.append(data)
            if self.mark:
                self.mark[1].append(data)
            if self.cell is not None:
                if not self.variant or self.variant[1]==self.track:
                    self.cell.append(data)
                if self.name_tag:
                    self.names[-1].append(data)

    def handle_endtag(self, tag):
        if self.skip:
            if self.skip==tag:
                self.skip=None
            return
        if self.variant and self.variant[0]==tag:
            self.variant=None
        if self.name_tag==tag:
            self.name_tag=None
        if tag=='table':
            self.in_casa=False
        if self.mark and self.mark[0]==tag:
            self.marks.append(' '.join(''.join(self.mark[1]).split()))
            self.mark=None
        if tag in ('th','td') and self.cell is not None and self.row is not None:
            self.row.append(' '.join(''.join(self.cell).split()))
            self.cell=None
        if tag=='tr' and self.table is not None:
            if self.in_casa and self.table:
                check(self.row_type in ('standard','agentic') and len(self.row)==9)
                [name]=self.names
                self.row[1]=' '.join(''.join(name).split())
                if self.row_type==self.track:
                    self.table.append(self.row)
            else:
                self.table.append(self.row)
            self.row=None
        if tag=='table':
            self.table=None


def parse_html(raw, key, track=None):
    p=BoardHTML(track)
    p.feed(raw)
    p.close()
    safe=key=='safevla'
    if safe:
        [table]=[t for h,_,t in p.tables if h and re.search('LIBERO.*mean over four suites',h,re.I)]
        [stamp]=[a for a,b in zip(p.marks,p.marks[1:]) if b.lower()=='last updated']
        header='#|Model|Train|Safety ↑|SR ↑|SBU ↓|VSI ↓'
    else:
        check('50-task multi-task' in ' '.join(p.text))
        [table]=[t for _,classes,t in p.tables if 'rc-lb-table' in classes]
        [updated]=[m for m in p.marks if m.startswith('Updated ')]
        stamp=datetime.strptime(updated,'Updated %m/%d/%Y').date().isoformat()
        header='Rank|Model|Type|Submitter|Overall|Atomic-Seen|Composite-Seen|Composite-Unseen|Open Source'
    if track=='agentic':
        header=header.replace('Type|Submitter','Agent|Type')
    check(table[0]==header.split('|'))
    rows=[]
    for cells in table[1:6]:
        check(len(cells)==len(table[0]))
        row=[cells[1]]
        for j,v in enumerate(cells[3:6] if safe else cells[4:8]):
            check(re.fullmatch(r'\d+(?:\.\d+)?'+('%' if safe or j else ''),v))
            row.append(score(float(v.rstrip('%'))))
        rows.append(row)
    return stamp, rows


def apply_board(board, bodies, today):
    key=board['key']
    check(board['kind']=='Leaderboard' and len(bodies)==len(FEEDS[key]))
    if key=='robocasa':
        tracks=[parse_html(bodies[0],key,track) for track in ('standard','agentic')]
    elif key=='dojo':
        tracks=dojo.parse(bodies[0])
    elif key=='robotwin':
        tracks=[parse_json(bodies[0],key,0)]
    else:
        tracks=[parse_html(bodies[0],key)]
    check(len(tracks)==len(board['tables']))
    edited=deepcopy(board)
    for table,(stamp,rows) in zip(edited['tables'],tracks):
        check(date.fromisoformat(table['date'])<=date.fromisoformat(stamp)<=today)
        check(date.fromisoformat(stamp).isoformat()==stamp and len(rows)==5)
        check(len({r[0] for r in rows})==5)
        col=3 if key=='robotwin' else 1
        for n,r in enumerate(rows):
            check(len(r)==len(table['cols'])+1 and (not n or rows[n-1][col]>=r[col]))
            check(re.fullmatch(r'[\w .+αβΔ()/-]{1,120}',r[0]) and r[0].strip()==r[0] and r[0].strip())
            for value in r[1:]:
                score(value)
        if table['date']!=stamp or table['rows']!=rows:
            table.update(date=stamp,rows=rows)
    if edited!=board:
        edited['synced']=today.isoformat()
    return edited


def sync(data,today,download=fetch,attempt=None):
    def load(url):
        return dojo.capture() if url==dojo.URL and download is fetch else download(url)
    report={}
    with ThreadPoolExecutor(max_workers=5) as pool:
        tasks={key:[pool.submit(load,url) for url in urls] for key,urls in FEEDS.items()}
        for key,jobs in tasks.items():
            board=next(b for b in data['benchmarks'] if b['key']==key)
            if attempt:
                board['health']=dict(attempt=attempt,success=board.get('health',{}).get('success'),failed=True)
            try:
                candidate=apply_board(board,[task.result() for task in jobs],today)
            except Exception as error:
                if key=='dojo' and attempt:
                    try:
                        dates=[]
                        for i,url in enumerate(MIRRORS):
                            stamp,rows=parse_json(download(url),'dojo',i)
                            check(date.fromisoformat(stamp)<=today and len(rows)==5)
                            dates.append(stamp)
                        board['health']['mirror']=dates
                    except Exception:
                        pass  # A mirror never overwrites the last official ranking.
                # Do not copy upstream-controlled messages into Actions logs.
                report[key]='FAILED · retained snapshot ('+type(error).__name__+')'
                continue
            report[key]=('updated' if candidate!=board else 'unchanged')+' · '+', '.join(
                t['date'] for t in candidate['tables'])
            board.update(candidate)
            if attempt:
                board['health']=dict(attempt=attempt,success=attempt,failed=False)
    return report


def main():
    catalog=ROOT/'data/catalog.json'
    data=json.loads(catalog.read_text(encoding='utf8'))
    today=datetime.now(timezone(timedelta(hours=8))).date()
    report=sync(data,today,attempt=datetime.now(timezone.utc).isoformat(timespec='seconds'))
    failed=any(v.startswith('FAILED') for v in report.values())
    summary='## Leaderboards · '+today.isoformat()+'\n\n'+'\n'.join(
        f'- {k} · {v}' for k,v in report.items())+'\n'
    print(summary)
    if os.getenv('GITHUB_STEP_SUMMARY'):
        with open(os.environ['GITHUB_STEP_SUMMARY'],'a',encoding='utf8') as file:
            file.write(summary)
    generated=dict(outputs(data))
    files={ROOT/name:generated[name].strip()+'\n' for name in PAGES}
    files[catalog]=json.dumps(data,ensure_ascii=False,indent=2)+'\n'
    if '--apply' in sys.argv:
        for path,body in files.items():
            if path.read_text(encoding='utf8')!=body:
                path.write_text(body,encoding='utf8',newline='\n')
    if '--actions' in sys.argv:
        with open(os.environ['GITHUB_OUTPUT'],'a',encoding='utf8') as file:
            file.write('failed='+str(failed).lower()+'\n')
        return 0
    return 2 if failed else 0


if __name__=='__main__':
    sys.exit(main())
