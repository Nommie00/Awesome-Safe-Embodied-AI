"""Build the Markdown guides and the self-contained Pages site. Python 3.10+."""
from collections import Counter
from datetime import date
from html import escape
import json
from pathlib import Path
import re
import sys
import unicodedata
from urllib.parse import urlsplit, unquote

if __package__:
    from . import discovery, topics as topic_pages
    from .benchmarks import validate_benchmarks, directory as benchmark_directory, summary as board_summary
    from .synthesis import guide, matrix, validate_synthesis
else:
    import discovery, topics as topic_pages
    from benchmarks import validate_benchmarks, directory as benchmark_directory, summary as board_summary
    from synthesis import guide, matrix, validate_synthesis

ROOT = Path(__file__).resolve().parents[1]
TITLE = "Awesome Safe Embodied AI"
SUB = "From Foundation Models to Safe Physical Interaction"
TOPICS = {
    "featured": ("Reading notes", "reading"),
    "hardware": ("Hardware trials", "hardware"),
    "open-source": ("Open source", "license"),
    "guarantees": ("Conditional guarantees", "conditions"),
}


def require(test, message):
    if not test:
        raise ValueError(message)


def norm(value):
    return ''.join(c for c in unicodedata.normalize('NFKD', value.casefold()) if c.isalnum())


def url(value):
    parsed = urlsplit(value)
    require(parsed.scheme == 'https' and parsed.hostname and not re.search(r'[\s<>()"]', value),
            f'Invalid link {value}')


def unique(items, field):
    items = list(items)
    require(len(items) == len(set(items)), f'Duplicate {field}')


def strings(items):
    return all(isinstance(s, str) and s.strip() for s in items)


def canonical_doi(value):
    if not value:
        return None
    s = value.strip().casefold()
    if s.startswith('https://'):
        parts = urlsplit(s)
        if parts.hostname in ('doi.org', 'dx.doi.org'):
            s = parts.path[1:]
        elif parts.hostname == 'api.crossref.org' and parts.path.startswith('/works/'):
            s = parts.path[len('/works/'):]
        else:
            return None
    s = unquote(s)
    require(re.fullmatch(r'10\.\d{4,9}/[^\s]+', s), 'Invalid DOI')
    return s


def validate(data):
    cats, papers = data['categories'], data['papers']
    require(strings(data[k] for k in ('version', 'owner', 'handle')), 'Missing credit')
    reviewed = date.fromisoformat(data['reviewed'])
    require([c['id'] for c in cats] == list(range(1, 9)), 'Expected eight ordered areas')
    for c in cats:
        require(strings([c['name'], c['short'], c['question']]), 'Category details')
    unique((norm(c['name']) for c in cats), 'area')
    ids = [p['id'] for p in papers]
    unique(ids, 'identifier')
    unique((norm(p['title']) for p in papers), 'title')
    unique(filter(None,(canonical_doi(p['record']) for p in papers)), 'DOI')
    unique(filter(None,(canonical_doi((p['publication'] or {}).get('doi')) for p in papers)), 'publication DOI')
    for group in data['aliases']:
        require(isinstance(group, list) and len(group)>1 and strings(group), 'Invalid alias group')
    unique((s.casefold() for group in data['aliases'] for s in group), 'alias')
    for p in papers:
        i = p['id']
        require(re.fullmatch(r'\d{4}\.\d{4,5}', i) and p['paper'] == 'https://arxiv.org/abs/' + i, i)
        require(date.fromisoformat(p['posted']) <= date.fromisoformat(p['added']) <= reviewed, i)
        require(strings([p['title'], p['summary'], p['locator'], p['task'], p['stage']]), i)
        if audit := p.get('versionCheck'):
            rev = p['revision']
            require(re.fullmatch(r'v[1-9]\d*', rev['version']) and strings([audit['note']]), i)
            require(date.fromisoformat(p['posted']) <= date.fromisoformat(rev['date'])
                    <= date.fromisoformat(audit['checked']) <= reviewed, i)
            require(p['assets']['full text'].endswith(i + rev['version']), i)
            if audit.get('forum'):
                url(audit['forum'])
        for k in ('tags', 'authors', 'methods'):
            require(isinstance(p[k], list) and p[k] and strings(p[k]), i)
        for k in ('tags','methods'):
            unique(map(str.casefold,p[k]), i)
        for k in ('venue', 'platform', 'conditions', 'system'):
            require(p[k] is None or strings([p[k]]), i)
        areas = p['categories']
        require(areas and all(type(n) is int and 1 <= n <= 8 for n in areas), i)
        unique(areas, i)
        require(p['evidence'] in ('Formal','Statistical','Analysis','Empirical','Survey','Infrastructure','Perspective'), i)
        require(bool(p['conditions']) == (p['evidence'] in ('Formal','Statistical')), i)
        require(all(p[k] is None or p[k] is True for k in ('simulation','hardware')), i)
        require(not (p['simulation'] or p['hardware']) or p['platform'], i)
        require(set(p['assets']) <= {'dataset','model','demo','project','code','full text','proceedings','author page'}, i)
        for u in p['assets'].values():
            url(u)
        if p['record']:
            url(p['record'])
            require(p['venue'], i)
        pub = p['publication']
        if pub is not None:
            require(p['record'] and pub['type'] in ('article','inproceedings'), i)
            require(strings([pub['title'], pub['container']]) and isinstance(pub['authors'], list)
                    and pub['authors'] and strings(pub['authors']), i)
            require(type(pub['year']) is int and 1900 <= pub['year'] <= reviewed.year, i)
            require(canonical_doi(pub.get('doi')) == canonical_doi(p['record']), 'Inconsistent DOI ' + i)
        require(p['license'] is None or ('code' in p['assets'] and p['license'] in ('MIT','Apache-2.0','BSD-3-Clause','GPL-3.0')), i)
        if p['reading'] is not None:
            require(strings(p['reading'][key] for key in ('question','problem','method','results','limits')), i)
    validate_synthesis(data)
    validate_benchmarks(data,url)
    for path in data['paths']:
        require(strings(path[k] for k in ('question','filters','hint','label','zh')), 'Reading path')
        require(2 <= len(path['examples']) <= 3 and set(path['examples']) <= set(ids), 'Reading pair')
        unique(path['examples'], 'pair')
    unique((path['filters'] for path in data['paths']), 'reading path')
    require(set(p['categories'][0] for p in papers) == set(range(1,9)), 'Empty area')
    unique((r['url'] for r in data['resources']), 'resource URL')
    for r in data['resources']:
        url(r['url'])
        require(strings([r['name'],r['kind'],r['summary']]) and (r['paper'] is None or r['paper'] in ids), r)


def bib(p):
    rev = p.get('revision', {})
    version = rev.get('version','')
    note = ('  note = {First posted ' + p['posted'] + ', version ' + version +
            ' dated ' + rev['date'] + '},\n') if rev else ''
    return ('@misc{arxiv' + p['id'].replace('.','') + ',\n'
            '  title = {{' + p['title'].replace('&',r'\&') + '}},\n'
            '  author = {' + ' and '.join(p['authors']) + '},\n'
            '  year = {' + p['posted'][:4] + '},\n'
            '  eprint = {' + p['id'] + version + '},\n' + note +
            '  archivePrefix = {arXiv},\n'
            '  url = {' + p['paper'] + version + '}\n}')


def published_bib(p):
    pub = p['publication']
    if not pub:
        return None
    outlet = 'journal' if pub['type'] == 'article' else 'booktitle'
    fields = {'title':'{' + pub['title'] + '}', 'author':' and '.join(pub['authors']),
              outlet:pub['container'], 'year':str(pub['year'])}
    for key in ('series','volume','number','pages','doi'):
        if pub.get(key):
            value = str(pub[key])
            fields[key] = re.sub(r'(?<=\d)[–-](?=\d)', '--', value) if key == 'pages' else value
    fields['url'] = p['record']
    def tex(k, v):
        return v if k in ('doi','url') else re.sub(r'([&%_#])', r'\\\1', v)
    entries = ',\n'.join('  ' + k + ' = {' + tex(k,v) + '}' for k,v in fields.items())
    return '@' + pub['type'] + '{pub' + p['id'].replace('.','') + ',\n' + entries + '\n}'


REPO = "https://github.com/Nommie00/Awesome-Safe-Embodied-AI"
SITE = "https://nommie00.github.io/Awesome-Safe-Embodied-AI/"


def index_citations(data):
    first, last = data['owner'].rsplit(' ',1)
    version, released = data['version'],data['released']
    archive = REPO+'/tree/v'+version
    citation = f'{last}, {first} ({released[:4]}). {TITLE} (Version {version}). GitHub. {archive}'
    cff = f"""cff-version: 1.2.0
message: "Please cite this research index using the metadata below. Cite individual papers for their findings."
type: software
title: "{TITLE}"
authors:
  - family-names: "{last}"
    given-names: "{first}"
repository-code: "{REPO}"
url: "{SITE}"
version: "{version}"
date-released: "{released}"
keywords:
  - embodied AI
  - robotics
  - safety
  - benchmarks"""
    bibtex = f"""@misc{{duan{released[:4]}safeembodiedai,
  author = {{{last}, {first}}},
  title = {{Awesome Safe Embodied {{AI}}}},
  year = {{{released[:4]}}},
  version = {{{version}}},
  howpublished = {{GitHub research index}},
  url = {{{archive}}}
}}"""
    return citation,cff,bibtex


def validate_questions(items, data):
    papers = {p['id']: p for p in data['papers']}
    boards = {b['name'] for b in data['benchmarks']}
    fields = 'question scene risk delta variable baseline idea metric guard shift reject pilot'.split()
    seen = set()
    if not items:
        raise ValueError('Missing questions')
    for q in items:
        key, refs = q['key'], q['ids']
        if not re.fullmatch('[a-z]+', key) or key in seen:
            raise ValueError('Invalid question key')
        seen.add(key)
        if len(refs) != 3 or len(set(refs)) != 3 or not all(r in papers for r in refs):
            raise ValueError('Invalid question references')
        if q['task'] != papers[refs[0]]['task'] or q['mode'] not in ('logs','simulation','hardware','theory'):
            raise ValueError('Invalid question scope')
        if q['benchmark'] and q['benchmark'] not in boards:
            raise ValueError('Unknown question benchmark')
        if len(set(q['search'].split())) < 2:
            raise ValueError('Missing search terms')
        for k in fields:
            pair = q.get(k)
            if not isinstance(pair,list) or len(pair)!=2 or not all(isinstance(v,str) and 0<len(v.strip())<=2000 for v in pair):
                raise ValueError('Missing question translation for '+k)
        if any(a==b for a,b in zip(q['baseline'],q['idea'])):
            raise ValueError('Indistinguishable alternatives')


def website(data, counts, citation, index_bib, feed):
    questions = json.loads((ROOT/'data/questions.json').read_text(encoding='utf8'))
    validate_questions(questions, data)
    cats, papers = data['categories'], data['papers']
    def read(name):
        return (ROOT / 'web' / name).read_text(encoding='utf-8')
    def options(items):
        return ''.join(f'<option value="{escape(str(k))}">{escape(v)}</option>' for k,v in items)
    chart = []
    for c in cats:
        i = c['id']
        width = counts[i] / max(counts.values()) * 100
        chart.append(f'<a href="#papers" data-area="{i}"><small>{i:02}</small>'
                     f'{escape(c["name"])}<span class="track"><i style="width:{width:.2f}%"></i></span>'
                     f'<b>{counts[i]}</b></a>')
    stats = [(len(papers),'papers'), (len(cats),'areas'), (len(data['resources']),'resources')]
    payload = dict(data, questions=questions, discovery=feed, matrix=matrix(data), papers=[dict(p,bib=bib(p),publishedBib=published_bib(p)) for p in papers])
    def facets(key):
        values = {v for p in papers for v in (p[key] if key=='methods' else [p[key]]) if v}
        return options((v,v) for v in sorted(values))
    fields = dict(SEO=topic_pages.metadata(data,SITE,TITLE+' | Robot Safety Papers and Benchmarks',topic_pages.DESCRIPTION),
                  STYLE=read('style.css') + '\n' + read('planner.css') + '\n' + read('benchmarks.css') + '\n' + read('daily.css') + '\n' + read('evidence.css') + '\n' + read('gaps.css') + '\n' + read('novelty.css'),
                  SCRIPT='\n'.join(read(f) for f in ('app.js','daily.js','planner.js','updates.js','benchmarks.js','evidence.js','gaps.js','novelty.js','synthesis.js')), ARM=read('arm.svg'),
                  VERSION=escape(data['version']), OWNER=escape(data['owner']), HANDLE=escape(data['handle']),
                  DATE=data['reviewed'], CITE=escape(citation), INDEXBIB=escape(index_bib), REPO=REPO, SITE=SITE, RELEASE=data['released'], CHART=''.join(chart),
                  COUNTS=''.join(f'<span><b>{n}</b> {label}</span>' for n,label in stats),
                  CATEGORIES=options((c['id'],c['short']) for c in cats),
                  METHODS=facets('methods'), TASKS=facets('task'), SYSTEMS=facets('system'), EVIDENCE=facets('evidence'),
                  YEARS=options((y,y) for y in sorted({p['posted'][:4] for p in papers},reverse=True)),
                  KINDS=options((k,k) for k in sorted({r['kind'] for r in data['resources']})),
                  DATA=json.dumps(payload,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c'))
    return re.sub(r'__([A-Z]+)__', lambda m: fields[m[1]], read('index.html'))


def taxonomy(cats, counts):
    rows = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 430">',
            '<rect width="1040" height="430" rx="10" fill="#f5fafa"/>',
            '<g font-family="Arial,sans-serif" fill="#102c49">',
            '<text x="34" y="44" font-weight="bold" font-size="22">Research areas by primary paper count</text>']
    for c in cats:
        i = c['id']
        x, y = 34 + 504*((i-1)//4), 100 + 87*((i-1)%4)
        w = 450*counts[i]/max(counts.values())
        rows.extend([f'<text x="{x}" y="{y}" font-size="18">{i:02}   {escape(c["name"])}</text>',
                     f'<text x="{x+450}" y="{y}" text-anchor="end" font-weight="bold" font-size="18">{counts[i]}</text>',
                     f'<rect x="{x}" y="{y+16}" width="450" height="8" fill="#ddeaeb"/>',
                     f'<rect x="{x}" y="{y+16}" width="{w:.2f}" height="8" fill="#008579"/>'])
    return '\n'.join(rows+['</g></svg>'])


def source(p):
    return f'[{p["title"]}]({p["paper"]})'


def entry(p, cats, detailed=False):
    venue = p['venue'] or 'Venue unverified'
    if p['record']:
        venue = f'[{venue}]({p["record"]})'
    links = [f'[{k.title()}]({v})' for k,v in p['assets'].items()]
    info = [p['stage'],p['evidence']]
    if p['hardware']:
        info.append('Hardware')
    if p['simulation']:
        info.append('Simulation')
    info.extend(filter(None,[p['platform'],p['license']]))
    areas = [f'[{cats[i-1]["short"]}]({i:02}.md)' for i in p['categories']]
    heading = f'### arXiv {p["id"]}\n\n**{source(p)}**' if detailed else '### '+source(p)
    parts = [heading, ', '.join(p['authors']),
             f'arXiv {p["posted"]} · {venue}', p['summary'],
             ' · '.join(areas+p['tags']), ' · '.join([p['task']]+p['methods']+info+links),
             '**Evidence** — '+p['locator']]
    if pub := p['publication']:
        parts.append(f'Published {pub["year"]} · [{pub["container"]}]({p["record"]})')
    if p['conditions']:
        parts.append('**Conditions** — '+p['conditions'])
    if p.get('limit'):
        parts.append('**Evidence limits** — '+p['limit'])
    if p.get('versionCheck'):
        parts.append('[Version review](versions.md#arxiv-'+p['id'].replace('.','')+')')
    if p['reading']:
        d=p['reading']
        if detailed:
            parts.extend(['**'+d['question']+'**',d['problem'],d['method'],d['results'],
                          '**Evidence limits** — '+d['limits']])
        else:
            parts.append(f'[Reading notes](featured.md#arxiv-{p["id"].replace(".","")}) — {d["question"]}')
    return '\n\n'.join(parts)


def outputs(data):
    validate(data)
    cats=data['categories']
    papers=sorted(data['papers'],key=lambda p:p['posted'],reverse=True)
    counts=Counter(p['categories'][0] for p in papers)
    citation,cff,index_bib=index_citations(data)
    yield 'CITATION.cff',cff
    yield 'docs/citation.bib',index_bib
    feed=json.loads(discovery.FILE.read_text(encoding='utf8'))
    discovery.validate(feed)
    feed['days']=discovery.without_curated(feed,data)
    latest=feed['days'][0]
    dojo=next(b for b in data['benchmarks'] if b['key']=='dojo')
    snapshot=dict(protocol='robodojo-ranked-average-v1',tracks=['sim','real'],health=dojo['health'],
                  tables=[dict(date=t['date'],rows=t['rows']) for t in dojo['tables']])
    yield 'docs/dojo.json', json.dumps(snapshot,ensure_ascii=False,indent=2)
    yield 'docs/index.html', website(data,counts,citation,index_bib,feed)
    yield 'docs/.nojekyll',''
    yield from topic_pages.guides(data,SITE)
    yield 'guide/benchmarks.md', benchmark_directory(data)
    yield 'guide/benchmarks-zh.md', benchmark_directory(data, True)
    yield 'guide/synthesis.md', guide(data, 0)
    yield 'guide/synthesis-zh.md', guide(data, 1)
    yield 'guide/map.svg', taxonomy(cats,counts)
    yield 'guide/papers.bib','\n\n'.join(map(bib,papers))
    published=[p for p in papers if p['publication']]
    yield 'guide/published.bib','\n\n'.join(map(published_bib,published))
    heading = ('[Index](../README.md) · [Resources](resources.md) · [Review policy](../CONTRIBUTING.md) · [arXiv BibTeX](papers.bib) · [Published BibTeX](published.bib)\n\n'
               'Title links lead to the original arXiv record. Dates refer to first posting. Omitted attributes remain unverified.')
    h=feed.get('health',{})
    pending=', '.join(i['date']+' ('+i['reason']+')' for i in h.get('issues',[]))
    status='Check failed' if h.get('failed') else 'Last successful check'
    last_match=next((b for b in feed['days'] if b['papers']),None)
    prior=(f' Last matching batch **{last_match["date"]}** · {len(last_match["papers"])} papers.'
           if last_match and last_match!=latest else '')
    readme = [f'# {TITLE}',
              f'**[Explore the website]({SITE})** · [中文导读](guide/zh.md) · [Daily papers]({SITE}#daily) · [Cite this project](#citation) · [Watch demo]({REPO}/releases/download/v1.0/evidence-demo.webm) · [Release]({REPO}/releases/latest)',
              f'Which robot safety claims have been tested on hardware? Explore **{len(papers)} unique papers** across **{len(cats)} areas** and **{len(data["benchmarks"])} benchmarks**. Compare the assumptions behind each claim with the experiments the authors report.',
              f'[![Safety evidence matrix showing evidence types, hardware experiments and conditional guarantees](docs/evidence-matrix.png)]({SITE}#research?topic=matrix)',
              f'**Try it** · [Trace a guarantee to a robot experiment]({SITE}#research?topic=matrix&require=guarantee%2Creal) · [Compare SafeVLA and SafeManip]({SITE}#papers?compare=2503.03480,2605.12386) · [Check a research idea]({SITE}#novelty?idea=warning)',
              f'Curated by [Yue Duan](https://github.com/{data["handle"]}) · HUST · v{data["version"]} · Literature reviewed {data["reviewed"]}',
              '[v1.1 changes · 更新说明](guide/v1.1.md) · [Update health](guide/updates.md) · [Previous release](https://github.com/Nommie00/Awesome-Safe-Embodied-AI/releases/tag/v1.0)',
              '## Three ways to explore the evidence',
              f'| Research question | Reading guide | Interactive example |\n| --- | --- | --- |\n'
              f'| Do fewer violations mean a safer policy? | [VLA safety metrics]({SITE}vla-safety/) | [Compare measurement units]({SITE}#research?topic=exposure) |\n'
              f'| Which benchmark measures harm? | [Robot safety benchmarks]({SITE}robot-safety-benchmarks/) | [Inspect RoboRisk]({SITE}#benchmarks?bench=roborisk) |\n'
              f'| Do the assumptions hold on a real robot? | [Hardware evidence]({SITE}robot-safety-evidence/) | [Check the assumptions]({SITE}#research?topic=trials) |',
              f'[Offline HTML](docs/index.html) · [{len(data["resources"])} resources](guide/resources.md) · [arXiv BibTeX](guide/papers.bib) · [Published BibTeX](guide/published.bib) · [Contributing](CONTRIBUTING.md)',
              'For offline use, download the HTML file and open it in your browser. Select **+ Compare** on two or three papers to inspect assumptions and experiments side by side. External sources require a connection.',
              '## Daily arXiv discovery',
              f'**[Search recent papers]({SITE}#daily)** · [每日论文]({SITE}#daily?lang=zh) · [How it works](guide/discovery.md)',
              f'Latest announcement **{latest["date"]}** · {latest["scanned"]:,} items · {latest["eligible"]:,} new or cross-listed first versions · **{len(latest["papers"])} matching papers**.{prior} Search across the last 30 days of saved announcements. This feed updates automatically and is counted separately from the curated library.',
              f'{status} · {h.get("attempt","—")}'+(' · Coverage to verify · '+pending if pending else ''),
              f'[Fork this project]({REPO}/fork) · [Developer guide · Fork 开发指南](FORKING.md) · [Feed JSON](data/discovery.json)',
              'The upstream feed uses local matching rules without a language model or API key. You can build your own integrations in a fork.',
              '## Benchmarks and leaderboards',
              '[Evaluation guide](guide/benchmarks.md) · [评测基准与榜单](guide/benchmarks-zh.md)',
              f'Explore {len(data["benchmarks"])} benchmarks. Start with RoboTwin 2.0 for bimanual task success, RoboRisk for hazardous outcomes or SafeVLA-Bench for safety evaluation. Filter by goal, setting and source in the offline website. Select a benchmark to include its protocol and limitations in your plan.',
              'Each row shows the first entry for one protocol. See the linked boards for ties and submission conditions. RoboDojo uses ranked rows from the [official site](https://robodojo-benchmark.com/leaderboard). Check dates separately from successful fetches.',
              board_summary(data),
              '[Update policy · 榜单更新说明](guide/updates.md) · [Sync workflow](.github/workflows/sync-leaderboards.yml). GitHub Actions checks the snapshots daily when enabled. The browser can also check for newer results.',
              '## Safety evidence matrix and cross-paper analysis',
              f'[Open matrix]({SITE}#research?topic=matrix) · [安全证据矩阵]({SITE}#research?topic=matrix&lang=zh) · [SafeVLA × SafeManip]({SITE}#papers?compare=2503.03480,2605.12386) · [跨论文分析示例]({SITE}#papers?compare=2104.14030,2403.08185&lang=zh)',
              'Group the curated papers by intervention, primary area or task. Filter by system, hardware, guarantee or code availability. Each count links to its papers. Download the counts and source records as CSV.',
              'Select two or three papers with **+ Compare**. Check assumptions, trial settings and missing evidence, then export a Markdown report with source locations. Comparisons use catalog fields and authored notes. Daily arXiv results stay separate.',
              '## Research gaps and topic ideas',
              f'[Explore research questions]({SITE}#gaps) · [研究空白与选题]({SITE}#gaps?lang=zh) · [Example for logs]({SITE}#gaps?idea=warning&lang=zh)',
              'Filter by task, method and available resources. Inspect which records support each observation and which qualify it. Each proposed question has two or three reading leads, a pilot, a measurable outcome and a result that would weaken the hypothesis. Open it in the planner to adapt and export it.',
              'Coverage counts describe the curated sample. They cannot establish novelty. Check recent title and abstract matches and search outside this index. Dynamic pairs match a paper without confirmed hardware evidence to one with hardware evidence in the same task and at least one shared method. Preference goes to shared guarantees, the same system category, the same intervention, then more shared methods. Ties use arXiv identifiers. Recommendations use [editable bilingual questions](data/questions.json) and local matching rules.',
              '## Novelty search and verification',
              f'[Search for prior work]({SITE}#novelty) · [新颖性检索与验证]({SITE}#novelty?lang=zh) · [Example · 故障预警]({SITE}#novelty?idea=warning&lang=zh)',
              'Search the curated library and recent arXiv feed locally. Expand the search with an explicit Crossref request or add sources manually. Inspect the original papers and record how the task, method and evaluation compare. Save the search log and evidence as Markdown or reopen the JSON file later.',
              'Only the query is sent when you choose Crossref. External search links also carry the query. Private notes stay in browser memory until you export them. Search coverage is limited. Neither keyword overlap nor an empty result establishes novelty.',
              '## Design your own research path',
              'Open the offline site and choose **Build my path**. Start with a failure you can measure, '
              'identify the closest work and a competing explanation, then design a first comparison and a transfer test. '
              'Rewrite any question and export your plan as Markdown. Save the JSON draft before closing to resume later.',
              '[Research worksheet · English and 中文](guide/planner.md)',
              '## From a safety claim to a physical test',
              '[Read the synthesis](guide/synthesis.md) · [中文研究导读](guide/synthesis-zh.md)',
              data['synthesis']['intro'][0]]
    for case in data['synthesis']['cases']:
        readme.append('**' + case['title'][0] + '**\n\n' + case['gap'][0])
    n = sum(bool(p['conditions']) for p in papers)
    m = sum('audit' in p for p in papers)
    readme.extend([f'Of the {n} papers indexed with conditional guarantees, {m} also report hardware trials. '
                   'The guide pairs each of these trials with a question about an assumption behind the claim.',
                   '## Start with a research question'])
    by_id = {p['id']:p for p in papers}
    paths = ['| Focus | Read together | What to check |','| --- | --- | --- |']
    chinese = []
    for path in data['paths']:
        pair = [by_id[i] for i in path['examples']]
        links = ' · '.join(f'[{p["tags"][0]}](featured.md#arxiv-{p["id"].replace(".","")})'
                           if p['reading'] else f'[{p["tags"][0]}]({p["paper"]})' for p in pair)
        paths.append(f'| **{path["label"]}** | {links.replace("(featured.md","(guide/featured.md")} | {path["hint"]} |')
        chinese.append(f'- {path["zh"]} {links}')
    readme.extend(['\n'.join(paths), '## Reading paths'])
    review = ['# Publication checks',heading,
              'Title searches covered Crossref, OpenReview and relevant proceedings. A submission, talk or CoRR entry alone cannot establish acceptance. A missing match leaves publication unresolved. The arXiv bibliography keeps the first posting year and identifies the version read.']
    for p in papers:
        if audit := p.get('versionCheck'):
            rev = p['revision']
            urls = dict(p['assets'])
            if audit.get('forum'):
                urls['OpenReview'] = audit['forum']
            review.extend(['## arXiv '+p['id'],source(p),
                           f'First posted {p["posted"]} · {rev["version"]} dated {rev["date"]} · Checked {audit["checked"]}',
                           (p['venue'] or 'Preprint confirmed, publication pending verification') + '. ' + audit['note'],
                           ' · '.join(f'[{k.title() if k!="OpenReview" else k}]({v})' for k,v in urls.items())])
    yield 'guide/versions.md','\n\n'.join(review)
    topics=[]
    for slug,(label,key) in TOPICS.items():
        rows=[p for p in papers if p[key]]
        topics.append(f'[{label} ({len(rows)})](guide/{slug}.md)')
        text=[f'# {label}',heading,f'{len(rows)} unique papers.']
        if key=='conditions':
            text.append('Formal statements depend on modeled dynamics, specifications or abstractions. Statistical claims depend on sampling and calibration. Check each scope before comparing methods.')
        yield f'guide/{slug}.md','\n\n'.join(text+[entry(p,cats,key=='reading') for p in rows])
    both=[p for p in papers if p['hardware'] and p['conditions'] and p['license']]
    topics.append(f'[Hardware + open source + guarantees ({len(both)})](guide/intersection.md)')
    yield 'guide/intersection.md','\n\n'.join(['# Hardware, open source and conditional guarantees',heading,
        'Read the claim separately from the physical experiment. A theorem may cover only a modeled subsystem.']+[entry(p,cats) for p in both])
    selected = sorted((p for p in papers if p['reading']), key=lambda p:p['categories'][0])
    readme.extend([' · '.join(topics), '[Publication checks](guide/versions.md) · Code availability and licensing are tracked separately. Check the cited version before reusing a result.', '## Featured questions',
                   '\n'.join(f'- [{p["reading"]["question"]}](guide/featured.md#arxiv-{p["id"].replace(".","")}) · {p["tags"][0]}' for p in selected[::max(1,len(selected)//5)][:6]),
                   '## Research map','![Eight research areas by primary paper count](guide/map.svg)',
                   'Primary counts sum to the size of the index. Area guides also include related papers filed in other primary areas.'])
    table=['| Area | Primary | Including related |','| --- | ---: | ---: |']
    for c in cats:
        i=c['id']
        rows=[p for p in papers if i in p['categories']]
        table.append(f'| [{i:02} · {c["name"]}](guide/{i:02}.md) | {counts[i]} | {len(rows)} |')
        text=[f'# {i:02} · {c["name"]}',heading,c['question'],
              f'{counts[i]} primary papers · {len(rows)} including related work. The first area on each record is its primary category.']
        yield f'guide/{i:02}.md','\n\n'.join(text+[entry(p,cats) for p in rows])
    latest=sorted(papers,key=lambda p:p['added'],reverse=True)[:5]
    readme.extend(['\n'.join(table),'## Recent additions','Ordered by inclusion date, then first arXiv posting.',
                   '\n'.join(f'- {p["added"]} · {source(p)}' for p in latest),
                   '## Evidence and scope',
                   'Paper links are primary evidence for titles, authors and claims. Venue records are separate. '
                   'Hardware indicates reported physical trials. Open source requires identified implementation licensing. '
                   'Unlisted fields are unverified. Results reflect the authors’ evaluation and do not constitute deployment approval.',
                   '## Rebuild and check','Python 3.10+ with the standard library suffices.',
                   '```sh\npython tools/build.py\npython tools/build.py --check\npython tools/check_links.py\npython -m unittest discover -s tests\n```',
                   'Use `python tools/check_links.py --external` for an optional network audit. Edit [the catalog](data/catalog.json) or `web/` templates and rebuild. The site embeds its assets and supports the `/Awesome-Safe-Embodied-AI/` base path.',
                   '## Citation', 'If this index helped you plan a study or find relevant work, please cite the version you used. Cite the original papers for their findings and record the source date for leaderboard results.',
                   citation, '[Citation metadata](CITATION.cff) · [Download BibTeX]('+SITE+'citation.bib)',
                   '```bibtex\n'+index_bib+'\n```',
                   f'Cite the version you consulted. The published bibliography has {len(published)} verified records. Its dates and bylines may differ from the {len(papers)} arXiv entries. Third-party material remains subject to its original terms.'])
    yield 'README.md','\n\n'.join(readme)
    items=['# Resource index','[Index](../README.md) · [Benchmarks](benchmarks.md) · [评测基准与榜单](benchmarks-zh.md) · [Review policy](../CONTRIBUTING.md)',
           'Official project links. Check upstream terms and current versions before use.']
    for kind in sorted({r['kind'] for r in data['resources']}):
        items.append('## '+kind)
        for r in data['resources']:
            if r['kind']==kind:
                extra=f' [Paper](https://arxiv.org/abs/{r["paper"]})' if r['paper'] else ''
                items.append(f'- [{r["name"]}]({r["url"]}) — {r["summary"]}{extra}')
    yield 'guide/resources.md','\n\n'.join(items)
    intro=(ROOT/'web/index.html').read_text(encoding='utf8').split('<template id="intro">')[1].split('</template>')[0]
    intro=intro.replace('<button class="textlink" id="open-daily">每日论文</button>', '[每日论文]('+SITE+'#daily?lang=zh)')
    intro=intro.replace('<button class="textlink" id="open-citation">引用本项目</button>', '[引用本项目](../README.md#citation)')
    intro=intro.replace('<button class="textlink" id="open-boards">评测基准与榜单</button>', '[评测基准与榜单](benchmarks-zh.md)')
    intro=intro.replace('<button class="textlink" id="open-plan">设计我的研究主线</button>', '[设计我的研究主线](planner.md)')
    intro=intro.replace('<button class="textlink" id="open-novelty">新颖性检索与验证</button>', f'[新颖性检索与验证]({SITE}#novelty?lang=zh)')
    intro=intro.replace('<button class="textlink" id="open-gaps">研究空白与选题</button>', f'[研究空白与选题]({SITE}#gaps?lang=zh)')
    intro=intro.replace('<button class="textlink" id="open-matrix">安全证据矩阵</button>', f'[安全证据矩阵]({SITE}#research?topic=matrix&lang=zh)')
    intro=intro.replace('<button class="textlink" id="open-research">阅读中文研究导读</button>', '[阅读中文研究导读](synthesis-zh.md)')
    intro=intro.replace('<div id="zh-paths"></div>','\n'.join(chinese)+'\n\n[发表状态核验](versions.md)\n\n')
    yield 'guide/zh.md', '[返回首页](../README.md) · [精选解读](featured.md) · [资源](resources.md)\n\n'+re.sub('<[^>]+>','',intro.replace('<h2 id="modal-title">','# ').replace('<h3>','## ').replace('</h3>','\n\n').replace('</h2>','\n\n').replace('</p>','\n\n'))


def main():
    data=json.loads((ROOT/'data/catalog.json').read_text(encoding='utf8'))
    check='--check' in sys.argv
    for path,text in outputs(data):
        f=ROOT/path
        content=text.strip()+'\n' if text else ''
        if check:
            require(f.is_file() and f.read_text(encoding='utf8')==content, f'Stale {path}')
        else:
            f.parent.mkdir(exist_ok=True)
            f.write_text(content,encoding='utf8',newline='\n')
    print('Checked' if check else 'Built',len(data['papers']),'papers and',len(data['resources']),'resources')


if __name__ == '__main__':
    main()
