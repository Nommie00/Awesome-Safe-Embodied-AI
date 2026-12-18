"""Daily arXiv RSS discovery. Match recent preprints by topic using descriptive metadata."""
from argparse import ArgumentParser
from datetime import date, datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
import json
import os
from pathlib import Path
import re
import time
import unicodedata
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
FILE = ROOT/'data/discovery.json'
CATEGORIES = ('cs.RO', 'cs.AI', 'eess.SY', 'cs.CV', 'cs.LG')
SOURCE = 'https://rss.arxiv.org/rss/' + '+'.join(CATEGORIES)
DAYS = 30
ID = re.compile(r'\d{4}\.\d{4,5}')
MAX_BYTES = 16_000_000
CONTEXT = re.compile(
    r'\b(?:robots?|robotic[s]?|manipulators?|bimanual|dual.arm manipulation|human.robot|'
    r'embodied (?:ai|agents?|intelligence|systems?|planning)|vlas?|vision.language.action|'
    r'humanoids?|quadrupeds?|quadrotors?|drones?|uavs?|autonomous (?:driving|vehicles?|racing|navigation)|'
    r'self.driving|mobile navigation|legged locomotion|control barrier functions?|'
    r'multi.agent path finding|physical human.robot interaction)\b', re.I)
GROUPS = {
    'control': r'control barrier functions?|safety filters?|safety certificates?|safety guarantees?|'
               r'safety.critical control|reach.avoid|safe control|safety constraints?|safety verification',
    'interaction': r'collision (?:severity|force|detection|mitigation)|impact evaluation|injury risks?|'
                   r'contact safety|force limits?|safe (?:contact|interaction|collaboration)|guarded execution',
    'monitoring': r'failure (?:detection|prediction|recovery|monitoring)|detect(?:ing)? failures?|'
                  r'runtime (?:safety|assurance|monitoring)|anomaly detection|out.of.distribution detection|'
                  r'safety monitor(?:ing|s)?|early warning|fault.tolerant',
    'attacks': r'adversarial (?:attacks?|patches|inputs?|perturbations?)|backdoor attacks?|'
               r'jailbreak(?:s|ing)?|malicious instructions?|prompt injection|unsafe instructions?',
    'navigation': r'collision avoidance|collision.free|obstacle avoidance|hazard (?:anticipation|detection)|'
                  r'risk.aware|crash (?:avoidance|risk)|collision risks?|safe navigation|safe planning',
    'learning': r'safe reinforcement learning|constrained reinforcement learning|safety alignment|'
                r'safety evaluation|safety benchmark[s]?|safe (?:exploration|learning|policies)|'
                r'safety.critical|safety|unsafe|safer|safe|hazards?|collisions?|constraint violations?'
}
PATTERNS = {k:re.compile(r'\b(?:'+v+r')\b',re.I) for k,v in GROUPS.items()}


def clean(value):
    return ' '.join((value or '').split())


def title_key(title):
    return re.sub(r'[\W_]+','',unicodedata.normalize('NFKC',title).casefold())


def classify(title,abstract):
    """Require an embodied context and a specific signal or repeated safety evidence."""
    text=title+' '+abstract
    context=CONTEXT.search(text)
    if not context:
        return None
    hits=[(key,match) for key,rx in PATTERNS.items() for match in rx.finditer(text)]
    if not hits:
        return None
    headings=[h for h in hits if h[1].start()<len(title)]
    specific=[h for h in hits if h[0]!='learning' or len(h[1][0].split())>1]
    if not headings and not specific and len(hits)<2:
        return None
    if not CONTEXT.search(title) and not headings and not specific and len(hits)<3:
        return None
    topic,match=(headings or specific or hits)[0]
    return dict(topic=topic,context=context[0],signal=match[0],inTitle=bool(headings))


def read_feed(raw,today):
    if not raw or len(raw)>MAX_BYTES or b'<!DOCTYPE' in raw.upper() or b'<!ENTITY' in raw.upper():
        raise ValueError('Unexpected RSS payload')
    root=ET.fromstring(raw)
    channel=root.find('channel')
    if root.tag!='rss' or channel is None or not all(c in channel.findtext('title','') for c in CATEGORIES):
        raise ValueError('Unexpected RSS categories')
    day=parsedate_to_datetime(channel.findtext('pubDate')).date()
    if not today-timedelta(days=4)<=day<=today:
        raise ValueError('Stale or future feed date')
    items=channel.findall('item')
    records=[]
    for item in items:
        kind=item.findtext('{*}announce_type')
        if kind in ('replace','replace-cross'):
            continue
        if kind not in ('new','cross'):
            raise ValueError('Unexpected announcement type')
        guid=re.fullmatch(r'oai:arXiv.org:(\d{4}\.\d{4,5})v(\d+)',item.findtext('guid',''))
        if not guid or item.findtext('link')!='https://arxiv.org/abs/'+guid[1]:
            raise ValueError('Invalid arXiv record')
        if guid[2]!='1':
            continue
        title=clean(item.findtext('title'))
        authors=clean(item.findtext('{*}creator'))
        _,sep,body=item.findtext('description','').partition('Abstract:')
        abstract=clean(body)
        cats=[clean(x.text) for x in item.findall('category')]
        if not title or not authors or not sep or not abstract or not set(cats).intersection(CATEGORIES):
            raise ValueError('Incomplete record')
        records.append(dict(id=guid[1],title=title,authors=authors,abstract=abstract,categories=cats,kind=kind))
    return day,len(items),records


def validate(feed):
    if feed.get('source')!=SOURCE or not isinstance(feed['days'],list):
        raise ValueError('Unexpected feed')
    seen,titles=set(),set()
    last=None
    for batch in feed['days']:
        day=date.fromisoformat(batch['date'])
        if last and (day>=last or (date.fromisoformat(feed['days'][0]['date'])-day).days>=DAYS):
            raise ValueError('Invalid date sequence')
        last=day
        if not 0<=len(batch['papers'])<=batch['eligible']<=batch['scanned']:
            raise ValueError('Invalid discovery counts')
        for p in batch['papers']:
            key=title_key(p['title'])
            if not ID.fullmatch(p['id']) or p['id'] in seen or not key or key in titles:
                raise ValueError('Duplicate or invalid paper')
            if (p['kind'] not in ('new','cross') or p['topic'] not in GROUPS or
                    not set(p['categories']).intersection(CATEGORIES) or
                    not all(isinstance(p[k],str) and p[k] for k in ('title','authors','abstract','context','signal')) or
                    not all(p[k] in p['title']+' '+p['abstract'] for k in ('context','signal'))):
                raise ValueError('Invalid discovery metadata')
            seen.add(p['id'])
            titles.add(key)


def without_curated(feed,catalog):
    """Exclude entries promoted into the curated collection, including renamed versions."""
    ids={p['id'] for p in catalog['papers']}
    titles={title_key(p['title']) for p in catalog['papers']}
    return [dict(batch,papers=[p for p in batch['papers']
                if p['id'] not in ids and title_key(p['title']) not in titles]) for batch in feed['days']]


def merge(feed,catalog,raw,today):
    validate(feed)
    day,count,records=read_feed(raw,today)
    stamp=day.isoformat()
    if feed['days'] and stamp<feed['days'][0]['date']:
        raise ValueError('Refusing to move the feed backwards')
    existing=[b for b in without_curated(feed,catalog) if (day-date.fromisoformat(b['date'])).days<DAYS]
    batch=existing.pop(0) if existing and existing[0]['date']==stamp else None
    if batch and count<batch['scanned']:
        raise ValueError('Refusing a truncated same-day response')
    prior=catalog['papers']+[p for b in existing for p in b['papers']]
    ids={p['id'] for p in prior}
    titles={title_key(p['title']) for p in prior}
    papers=[]
    for paper in records:
        key=title_key(paper['title'])
        if paper['id'] in ids or key in titles:
            continue
        match=classify(paper['title'],paper['abstract'])
        if match:
            papers.append(dict(paper,**match))
            ids.add(paper['id'])
            titles.add(key)
    papers.sort(key=lambda p:(not p['inTitle'],p['id']))
    if batch and not {p['id'] for p in batch['papers']}.issubset(p['id'] for p in papers):
        raise ValueError('Same-day response removed previously matched papers')
    current=dict(date=stamp,scanned=count,eligible=len(records),papers=papers)
    result=dict(source=SOURCE,days=[current]+existing)
    validate(result)
    return result


def download():
    request=Request(SOURCE,headers={'User-Agent':'Awesome-Safe-Embodied-AI/0.8 (https://github.com/Nommie00/Awesome-Safe-Embodied-AI)'})
    for attempt in range(3):
        try:
            with urlopen(request,timeout=40) as response:
                if response.status!=200:
                    raise ValueError('Invalid response')
                return response.read(MAX_BYTES+1)
        except (URLError,TimeoutError) as exc:
            if attempt==2 or (isinstance(exc,HTTPError) and exc.code not in (429,500,502,503,504)):
                raise
            wait=20*(attempt+1)
            if isinstance(exc,HTTPError):
                retry=exc.headers.get('Retry-After')
                if retry and (not retry.isdigit() or int(retry)>120):
                    raise
                wait=max(wait,int(retry or 0))
            time.sleep(wait)


def main():
    parser=ArgumentParser(description=__doc__)
    parser.add_argument('--apply',action='store_true',help='Write validated data. Rebuild with tools/build.py.')
    args=parser.parse_args()
    old=json.loads(FILE.read_text(encoding='utf8'))
    catalog=json.loads((ROOT/'data/catalog.json').read_text(encoding='utf8'))
    result=merge(old,catalog,download(),datetime.now(timezone.utc).date())
    b=result['days'][0]
    report=(f"arXiv {b['date']} · {b['scanned']} announcements · {b['eligible']} new or cross-listed v1"
            f" · {len(b['papers'])} matching papers · "+('unchanged' if result==old else 'updated'))
    print(report)
    if os.getenv('GITHUB_STEP_SUMMARY'):
        with open(os.environ['GITHUB_STEP_SUMMARY'],'a',encoding='utf8') as stream:
            stream.write(report+'\n')
    if args.apply and old!=result:
        tmp=FILE.with_suffix('.json.tmp')
        tmp.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n',encoding='utf8',newline='\n')
        tmp.replace(FILE)


if __name__=='__main__':
    main()
