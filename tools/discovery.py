"""Daily arXiv RSS discovery. Match recent preprints by topic using descriptive metadata."""
from argparse import ArgumentParser
from datetime import date, datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
import json
import os
from pathlib import Path
import re
from copy import deepcopy
from http.client import HTTPException
import unicodedata
if __package__:
    from . import recovery
else:
    import recovery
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
    if 'health' in feed:
        h=feed['health']
        if type(h['failed']) is not bool or (h['success'] and datetime.fromisoformat(h['success'])>datetime.fromisoformat(h['attempt'])):
            raise ValueError('Invalid check times')
        for issue in h['issues']:
            date.fromisoformat(issue['date'])
            if issue['reason'] not in ('missing','volume','unavailable'):
                raise ValueError('Unknown issue')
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


def suspect(batch):
    # Broad five-category RSS. A batch at the round ceiling merits a second source.
    n=batch['scanned']
    return not batch.get('verified') and (n>=2000 or 0<n<100 or (n and not batch['eligible']))


def supplement(result,catalog,day,count,records):
    stamp=day.isoformat()
    days=result['days']
    batch=next((b for b in days if b['date']==stamp),None)
    prior=catalog['papers']+[p for b in days for p in b['papers']]
    ids={p['id'] for p in prior}
    titles={title_key(p['title']) for p in prior}
    if batch:
        # Never reduce RSS counts or remove papers on an incomplete reconstruction.
        if count<batch['eligible'] or not {p['id'] for p in batch['papers']} <= {p['id'] for p in records}:
            raise ValueError('Archive does not confirm existing matches')
    else:
        batch=dict(date=stamp,scanned=count,eligible=len(records),papers=[],recovered=True)
    additions=[]
    for record in records:
        key=title_key(record['title'])
        hit=classify(record['title'],record['abstract'])
        if hit and key not in titles and record['id'] not in ids:
            additions.append(dict(record,**hit))
            ids.add(record['id'])
            titles.add(key)
    batch['archiveIds']=count
    batch['archiveV1']=len(records)
    if additions and not batch.get('recovered'):
        batch.update(recovered=True,scanned=max(batch['scanned'],count),eligible=max(batch['eligible'],len(records)))
    batch['papers'].extend(additions)
    batch['papers'].sort(key=lambda p:(not p['inTitle'],p['id']))
    batch['verified']=True
    if batch not in days:
        days.append(batch)
        days.sort(key=lambda b:b['date'],reverse=True)


def refresh(old,catalog,today,attempt,client):
    validate(old)
    previous=old.get('health',{})
    failed=False
    try:
        raw=client.get(SOURCE,tries=3)
        result=merge(old,catalog,raw,today)
        current=result['days'][0]
        if old['days'] and current=={k:v for k,v in old['days'][0].items() if k not in ('verified','archiveIds','archiveV1')}:
            if old['days'][0].get('verified'):
                current.update({k:v for k,v in old['days'][0].items() if k in ('verified','archiveIds','archiveV1')})
        # Respect dated empty editions. An undated network failure is never a zero.
        if current['date']<today.isoformat() and today.weekday()<5:
            failed=True
    except (OSError,HTTPException,ValueError,TypeError,ET.ParseError,AttributeError,OverflowError):
        result=dict(source=SOURCE,days=without_curated(old,catalog))
        failed=True
    days=result['days']
    if not days:
        raise ValueError('No validated announcement history')
    latest=date.fromisoformat(days[0]['date'])
    by_date={date.fromisoformat(b['date']):b for b in days}
    start=date.fromisoformat(old['days'][-1]['date']) if old['days'] else latest
    unresolved=[date.fromisoformat(i['date']) for i in previous.get('issues',[])]
    first=max(today-timedelta(days=DAYS-1),min([start,*unresolved]))
    issues={d:'volume' for d,b in by_date.items() if suspect(b)}
    for n in range((today-first).days+1):
        day=first+timedelta(days=n)
        if day not in by_date and day.weekday()<5:
            issues[day]='missing' if day<latest else 'unavailable'
    archive=recovery.Archive(client,CATEGORIES)
    # Limit requests and keep unresolved dates visible. Never infer a date from submission time.
    targets=sorted((day for day in issues if day<=latest),reverse=True)
    for day in targets[:2]:
        try:
            count,records=archive.recover(day)
            if not count and issues[day]=='volume':
                raise ValueError('Unconfirmed volume')
            candidate=deepcopy(result)
            supplement(candidate,catalog,day,count,records)
            validate(candidate)
        except (OSError,HTTPException,ValueError,TypeError,ET.ParseError,AttributeError,OverflowError):
            continue
        result=candidate
        del issues[day]
    result['health']=dict(attempt=attempt,success=previous.get('success') if failed else attempt,
                          failed=failed,issues=[dict(date=d.isoformat(),reason=r) for d,r in sorted(issues.items())])
    validate(result)
    return result


def main():
    parser=ArgumentParser(description=__doc__)
    parser.add_argument('--apply',action='store_true',help='Write data and check status, then rebuild.')
    parser.add_argument('--actions',action='store_true')
    args=parser.parse_args()
    old=json.loads(FILE.read_text(encoding='utf8'))
    catalog=json.loads((ROOT/'data/catalog.json').read_text(encoding='utf8'))
    now=datetime.now(timezone.utc)
    today=(now-timedelta(hours=5)).date()
    result=refresh(old,catalog,today,now.isoformat(timespec='seconds'),recovery.Client())
    b=result['days'][0]
    health=result['health']
    report=(f"arXiv {b['date']} · {b['scanned']} announcements · {b['eligible']} new or cross-listed v1"
            f" · {len(b['papers'])} matching papers · "+('failed, retained history' if health['failed'] else 'checked'))
    for issue in health['issues']:
        report+='\n- '+issue['date']+' · '+issue['reason']
    print(report)
    if os.getenv('GITHUB_STEP_SUMMARY'):
        with open(os.environ['GITHUB_STEP_SUMMARY'],'a',encoding='utf8') as stream:
            stream.write(report+'\n')
    if args.apply and old!=result:
        tmp=FILE.with_suffix('.json.tmp')
        tmp.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n',encoding='utf8',newline='\n')
        tmp.replace(FILE)
    if args.actions:
        with open(os.environ['GITHUB_OUTPUT'],'a',encoding='utf8') as f:
            f.write('failed='+str(health['failed']).lower()+'\n')
    elif health['failed']:
        raise SystemExit(2)


if __name__=='__main__':
    main()
