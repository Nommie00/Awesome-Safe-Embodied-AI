"""Exercise the review workflow offline, including simulated Crossref responses."""
import json
from pathlib import Path
from urllib.parse import parse_qs, urlsplit
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]


def run(browser, width):
    page = browser.new_page(viewport={'width': width, 'height': 900}, accept_downloads=True)
    page.set_default_timeout(4000)
    page.add_init_script("localStorage.setItem('aseai.autocheck','off')")
    requests, errors = [], []
    page.on('pageerror', lambda e: errors.append(str(e)))

    def handle(route):
        req = route.request
        requests.append(req)
        if len(requests) == 2:
            route.fulfill(status=429, headers={'Access-Control-Allow-Origin':'*'})
            return
        row = {'title':['<b>Detection</b>'],'DOI':'10.1234/ABC','published':{'date-parts':[[2023]]}}
        items = [row, dict(row, DOI='10.1234/abc'), dict(row, DOI='javascript:alert(0)')]
        route.fulfill(json={'message':{'items':items}},headers={'Access-Control-Allow-Origin':'*'})

    def download(selector):
        with page.expect_download() as event:
            page.click(selector)
        return event.value.path().read_text(encoding='utf8')

    def upload(obj):
        page.set_input_files('#nv-file',{'name':'review.json','mimeType':'application/json',
                                         'buffer':json.dumps(obj).encode()})

    def fit():
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')

    page.route('https://**/*',handle)
    page.goto((ROOT/'docs/index.html').as_uri()+'#gaps?lang=zh&idea=warning')
    page.click('#gap-novelty')
    fit()
    assert 'idea=warning' in page.url
    assert page.locator('#nv-seeds .nv-hit').count()==3
    page.fill('#nv-query','CBF')
    results = page.locator('#nv-hits').inner_text()
    page.fill('#nv-query','屏障函数')
    assert page.locator('#nv-hits .nv-hit').count() and page.locator('#nv-hits').inner_text().replace('屏障函数','cbf')==results
    page.fill('#nv-query','arXiv:2503.03480v2')
    assert page.locator('#nv-hits .nv-hit').count()==1
    page.click('#nv-hits [data-nv-url]')
    page.click('#nv-add summary')
    page.fill('#nv-title','duplicate')
    page.fill('#nv-url','https://arxiv.org/pdf/2503.03480v1.pdf')
    page.click('#nv-manual button')
    assert page.locator('.nv-review').count()==1
    for i in range(3):
        page.select_option(f'[data-axis="{i}"]','1')
    assert '不完整' in page.inner_text('#nv-verdict-0')
    page.fill('[data-note=locator]','Table 2')
    page.fill('[data-note=finding]','private <img src=x>')
    assert '三项均重合' in page.inner_text('#nv-verdict-0')
    page.fill('#nv-question','A private project')
    assert '重新核对' in page.inner_text('#nv-verdict-0')
    page.click('[data-confirm-claim]')
    page.select_option('[data-axis="1"]','2')
    assert '已记录差异' in page.inner_text('#nv-verdict-0')
    fit()
    assert not requests
    page.fill('#nv-query','robot latency')
    page.click('#nv-crossref')
    expect(page.locator('#nv-web-results article')).to_have_count(1)
    assert not page.locator('#nv-web-results b').count()
    assert len(requests)==1 and 'referer' not in requests[0].headers
    query=parse_qs(urlsplit(requests[0].url).query)
    assert query['query.bibliographic']==['robot latency'] and 'private' not in requests[0].url
    page.click('#nv-web-results button')
    second=page.locator('.nv-review').nth(1)
    for i,v in enumerate(['2','1','1']):
        second.locator(f'[data-axis="{i}"]').select_option(v)
    second.locator('[data-note=locator]').fill('Fig 4')
    second.locator('[data-note=finding]').fill('different task')
    assert '分别覆盖' in page.inner_text('#nv-summary')
    page.click('#nv-crossref')
    expect(page.locator('#nv-status')).to_contain_text('暂不可用')
    assert page.locator('#nv-log p').count()==3
    page.fill('#nv-query','"no such exact phrase 193853"')
    assert not page.locator('#nv-hits article').count()
    assert 'private' not in page.url
    obj=json.loads(download('#nv-json'))
    assert len(obj['data']['notes'])==2
    report=download('#nv-markdown')
    assert 'Table 2' in report and 'Crossref' in report and '<img' not in report
    page.reload()
    upload(obj)
    expect(page.locator('#nv-status')).to_contain_text('独立记录')
    assert page.locator('[data-note=finding]').first.input_value()=='private <img src=x>'
    assert not page.locator('#nv-body img').count()
    obj['data']['notes'][0]['url']='javascript:alert(1)'
    upload(obj)
    expect(page.locator('#nv-status')).to_contain_text('无效')
    assert page.locator('.nv-review').count()==2
    page.click('#nv-lang')
    expect(page.locator('#nv-verdict-0')).to_have_text('Difference documented')
    fit()
    page.click('#nv-attach')
    assert 'Table 2' in page.locator('[data-field=outside]').input_value()
    page.click('[data-do=undo]')
    page.click('[data-step="0"]')
    page.fill('[data-field=scene]','Private scene')
    page.click('[data-do=novelty]')
    assert page.input_value('#nv-prop-0')=='Private scene' and 'Private' not in page.url
    assert len(requests)==2 and not errors,errors
    print('Novelty review passed',width,flush=True)
    base=(ROOT/'docs/index.html').as_uri()
    page.goto(base+'#papers?compare=2503.03480,2605.12386')
    page.wait_for_selector('#modal[open]')
    page.goto(base+'#novelty?idea=warning&lang=zh&query=PRIVATE&note=SECRET')
    page.wait_for_function("location.hash.includes('pick=')")
    assert 'idea=warning' in page.url and 'lang=zh' in page.url and 'pick=' in page.url,page.url
    assert 'PRIVATE' not in page.url and 'SECRET' not in page.url
    page.reload()
    assert '故障预警' in page.input_value('#nv-question')
    page.fill('#nv-query','SENSITIVE')
    page.click('#nv-lang')
    assert 'lang=zh' not in page.url and 'idea=warning' in page.url and 'SENSITIVE' not in page.url
    page.close()


if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch()
        for width in (1360,390,320,768):
            run(b,width)
        b.close()
