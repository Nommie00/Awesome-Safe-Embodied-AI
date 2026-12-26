"""Read public RoboDojo tables in a clean browser. Return only validated text and numbers."""
import re

ORIGIN = 'https://robodojo-benchmark.com/'
URL = ORIGIN+'leaderboard'
TRACKS = {'robodojo':'Sim Leaderboard (w/o Agent)', 'realworld':'RealWorld Leaderboard'}


def capture():
    from playwright.sync_api import sync_playwright
    with sync_playwright() as driver:
        browser = driver.chromium.launch()
        try:
            page = browser.new_page(service_workers='block', accept_downloads=False)
            def restrict(route):
                r = route.request
                if (r.method == 'GET' and r.url.startswith(ORIGIN)
                        and r.resource_type in ('document','script','stylesheet')):
                    route.continue_()
                else:
                    route.abort()
            page.route('**/*', restrict)
            res = page.goto(URL, wait_until='domcontentloaded', timeout=45000)
            if res.status != 200 or page.url.split('#')[0] != URL:
                raise ValueError('Unexpected board URL')
            result = {}
            for key in TRACKS:
                root = page.locator('section#'+key)
                root.locator('tbody tr[data-rank="5"]').wait_for(state='attached',timeout=15000)
                result[key] = root.evaluate("""s => {
                    const t=s.querySelector('table');
                    return {date:s.querySelector('time.leaderboard-table__stamp').dateTime,
                        title:s.querySelector('h2').textContent,
                        header:[...t.tHead.rows[0].cells].slice(0,5).map(c=>c.textContent.trim()),
                        rows:[...t.tBodies[0].rows].map(r=>[
                            r.dataset.rank, r.cells[0].textContent.trim(),
                            r.cells[1].querySelector('.leaderboard-table__model-name')?.textContent.trim(),
                            r.cells[2].textContent.trim(), r.cells[4].textContent.trim()])};
                }""")
            return result
        finally:
            browser.close()


def parse(doc):
    result = []
    for key,label in TRACKS.items():
        t = doc[key]
        if (not t['title'].startswith('RoboDojo '+label+'Sorted by Average (Score)')
                or t['header'] != ['Rank','Model','Type','Contributor','Average↓']):
            raise ValueError('Unexpected RoboDojo protocol')
        rows = []
        for rank,badge,name,kind,values in t['rows']:
            if rank is None and badge == '—':
                continue
            if rank != str(len(rows)+1) or badge not in (rank,'🥇','🥈','🥉') or kind.lower() == 'agent':
                raise ValueError('Unexpected rank')
            m = re.fullmatch(r'(\d+(?:\.\d+)?)/(\d+(?:\.\d+)?)%',values)
            if not m or not name:
                raise ValueError('Unexpected average')
            rows.append([name,float(m[1]),float(m[2])])
            if len(rows)==5:
                break
        result.append((t['date'],rows))
    return result
