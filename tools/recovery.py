"""Bounded reconstruction of announcement days from arXiv recent lists and Atom."""
from datetime import datetime
import re
import time
from http.client import HTTPException
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen
import xml.etree.ElementTree as ET

AGENT='Awesome-Safe-Embodied-AI/1.1 (https://github.com/Nommie00/Awesome-Safe-Embodied-AI)'
LIST='https://arxiv.org/list/{}/recent?show=2000'
ATOM='https://export.arxiv.org/api/query?id_list='
LIMIT=16_000_000


class Client:
    """One serial connection at a time, including retries and category requests."""
    def __init__(self):
        self.next=0
        self.deadline=time.monotonic()+360

    def get(self,url,tries=2):
        for attempt in range(tries):
            if max(self.next,time.monotonic())+30>self.deadline:
                raise TimeoutError('Recovery budget exhausted')
            time.sleep(max(0,self.next-time.monotonic()))
            delay=3.2
            try:
                with urlopen(Request(url,headers={'User-Agent':AGENT}),timeout=30) as response:
                    raw=response.read(LIMIT+1)
                    if response.status!=200 or response.url!=url or not raw or len(raw)>LIMIT:
                        raise ValueError('Unexpected arXiv response')
                    return raw
            except (URLError,TimeoutError,HTTPException) as exc:
                delay=10*(attempt+1)
                if isinstance(exc,HTTPError):
                    retry=exc.headers.get('Retry-After','0')
                    if exc.code not in (429,500,502,503,504) or not retry.isdigit() or int(retry)>120:
                        self.deadline=0
                        raise
                    delay=max(delay,int(retry))
                if attempt==tries-1:
                    raise
            finally:
                self.next=time.monotonic()+delay


def listing(raw):
    days={}
    for block in raw.decode('utf8').split('<h3>')[1:]:
        heading,_,body=block.partition('</h3>')
        m=re.fullmatch(r'\w+, (\d{1,2} \w+ \d{4}) \(showing (\d+) of (\d+) entr(?:y|ies) ?\)',heading)
        if not m or m[2]!=m[3]:
            raise ValueError('Incomplete recent list')
        day=datetime.strptime(m[1],'%d %b %Y').date()
        ids=set(re.findall(r'href\s*=\s*["\']/abs/(\d{4}\.\d{4,5})["\']',body))
        if len(ids)!=int(m[2]) or day in days:
            raise ValueError('Unexpected announcement count')
        days[day]=ids
    if not days:
        raise ValueError('No recent dates')
    return days


def records(raw,ids,categories):
    if b'<!DOCTYPE' in raw.upper() or b'<!ENTITY' in raw.upper():
        raise ValueError('Unexpected XML')
    root=ET.fromstring(raw)
    result=[]
    pending=set(ids)
    def text(node,key):
        return ' '.join((node.findtext('{*}'+key) or '').split())
    for entry in root.findall('{*}entry'):
        m=re.fullmatch(r'https?://arxiv.org/abs/(\d{4}\.\d{4,5})v(\d+)',text(entry,'id'))
        if not m or m[1] not in pending:
            raise ValueError('Unexpected Atom record')
        pending.remove(m[1])
        # A later revision cannot establish the content at announcement time.
        if m[2]!='1':
            continue
        cats=[x.get('term') for x in entry.findall('{*}category')]
        primary=entry.find('{*}primary_category')
        title,abstract=text(entry,'title'),text(entry,'summary')
        names=[text(a,'name') for a in entry.findall('{*}author')]
        if (not title or not abstract or not names or not all(names) or not all(cats)
                or primary is None or primary.get('term') not in cats or not set(cats).intersection(categories)):
            raise ValueError('Incomplete v1 metadata')
        result.append(dict(id=m[1],title=title,authors=', '.join(names),abstract=abstract,
                           categories=cats,kind='new' if primary.get('term') in categories else 'cross'))
    if pending:
        raise ValueError('Partial Atom response')
    return result


class Archive:
    def __init__(self,client,categories):
        self.fetch=client.get
        self.categories=categories
        self.lists=None

    def recover(self,day):
        if self.lists is None:
            self.lists=[listing(self.fetch(LIST.format(c))) for c in self.categories]
        # A bracketed non-announcement day (including holidays) has no entries.
        if any(not min(d)<=day<=max(d) for d in self.lists):
            raise ValueError('Date outside complete recent listings')
        ids=sorted(set().union(*(d.get(day,set()) for d in self.lists)))
        if len(ids)>2500:
            raise ValueError('Unexpected daily volume')
        papers=[]
        for start in range(0,len(ids),100):
            part=ids[start:start+100]
            raw=self.fetch(ATOM+','.join(part)+'&max_results='+str(len(part)))
            papers.extend(records(raw,part,self.categories))
        return len(ids),papers
