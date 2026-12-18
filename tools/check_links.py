"""Read-only link check. Run after building. Network required for external checks."""
import argparse
import concurrent.futures
from html import unescape
import json
import re
import time
import urllib.request
from pathlib import Path
from urllib.parse import urlsplit, urlencode

ROOT = Path(__file__).resolve().parents[1]


def check_arxiv(body, paper):
    def meta(key):
        values = re.findall(r'<meta name="citation_' + key + r'" content="([^"]*)"', body)
        return [unescape(s).strip() for s in values]
    authors = [' '.join(reversed(a.split(', ', 1))) for a in meta('author')]
    def initials(names):
        # arXiv can render 'L.N.' in a byline and 'L. N.' in citation metadata.
        return [re.sub(r'(?<=\b[A-Z]\.)\s+(?=[A-Z]\.)', '', s) for s in names]
    if initials(authors) != initials(paper['authors']):
        raise ValueError('Check author list against arXiv')
    if meta('date') != [paper['posted'].replace('-', '/')]:
        raise ValueError('Check arXiv date')
    if meta('title') != [paper['title']]:
        raise ValueError('Check arXiv title')


def external(url, papers):
    for delay in (0, 4):
        time.sleep(delay)
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (compatible; research-index-link-check/0.2)'})
            with urllib.request.urlopen(req, timeout=18) as response:
                body = response.read(700000).decode('utf-8', 'ignore')
                if response.status != 200 or not body:
                    raise ValueError('Empty or non-200 response')
                if url in papers:
                    check_arxiv(body, papers[url])
                if 'api.crossref.org' in url:
                    record = json.loads(body)['message']
                    if record['DOI'].casefold() != url.split('/works/')[1].casefold():
                        raise ValueError('Crossref DOI mismatch')
                    title = ' '.join(record['title'][0].split())
                else:
                    match = re.search(r'<title[^>]*>(.*?)</title>', body, re.I | re.S)
                    title = ' '.join(match[1].split()) if match else ''
                    if not title or re.search(r'verifying your browser|just a moment|access denied|not found|'
                                              r'redirecting|robot check|not a bot|discover world-class research', title, re.I):
                        raise ValueError('Unexpected page title ' + title)
                return url, 'OK', title[:160]
        except Exception as exc:
            reason = str(exc)
    if url.startswith('https://openreview.net/forum?id='):
        match = next((p for p in papers.values() if p.get('versionCheck',{}).get('forum') == url),None)
        if match:
            params = urlencode({'term': match['title'], 'source':'all', 'limit':5})
            try:
                with urllib.request.urlopen('https://api2.openreview.net/notes/search?'+params,timeout=18) as response:
                    for note in json.load(response)['notes']:
                        c = note['content']
                        if note['id']==url.split('id=')[1] and c.get('title',{}).get('value')==match['title']:
                            return url, 'METADATA', reason+' | '+c['venueid']['value']
            except Exception as exc:
                reason += ' | OpenReview: '+str(exc)
    if url.startswith('https://doi.org/'):
        _, status, note = external(url.replace('doi.org/', 'api.crossref.org/works/'), {})
        if status == 'OK':
            return url, 'METADATA', reason + ' | ' + note
        reason += ' | Crossref: ' + note
    return url, 'UNVERIFIED', reason


def check():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--external', action='store_true')
    args = parser.parse_args()
    catalog = json.loads((ROOT / 'data/catalog.json').read_text(encoding='utf-8'))
    urls = set(re.findall(r'https://[^"]+', json.dumps(catalog, ensure_ascii=False)))
    total = 0
    for bib in ROOT.glob('guide/*.bib'):
        urls.update(re.findall(r'url = \{(https://[^}]+)\}', bib.read_text(encoding='utf-8')))
    for file in [*ROOT.glob('*.md'), *ROOT.glob('guide/*.md')]:
        for link in re.findall(r'\]\(([^)]+)\)', file.read_text(encoding='utf-8')):
            if link.startswith('https://'):
                urls.add(link)
                continue
            target = file if link.startswith('#') else (file.parent / urlsplit(link).path).resolve()
            if not target.is_relative_to(ROOT) or not target.is_file():
                raise ValueError(f'Broken link in {file.name} to {link}')
            if urlsplit(link).fragment and target.suffix=='.md':
                headings = re.findall('^#+ (.+)$',target.read_text(encoding='utf-8'),re.M)
                if urlsplit(link).fragment not in {h.lower().replace(' ','-').replace('.','') for h in headings}:
                    raise ValueError(f'Broken anchor in {file.name} to {link}')
            total += 1
    print(f'{total} local links valid, {len(urls)} distinct external URLs')
    if args.external:
        papers = {p['paper']:p for p in catalog['papers']}
        with concurrent.futures.ThreadPoolExecutor(4) as pool:
            results = list(pool.map(lambda u: external(u, papers), sorted(urls)))
        for row in results:
            print(*row, sep='\t')
        for label in ('OK','METADATA','UNVERIFIED'):
            print(label, sum(status == label for _, status, _ in results))
        raise SystemExit(int(any(status != 'OK' for _, status, _ in results)))


if __name__ == '__main__':
    check()
