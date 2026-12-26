"""Run directly with Playwright Chromium. Every public request is intercepted."""
from pathlib import Path
import json
from datetime import date
from playwright.sync_api import sync_playwright, expect

HOME = (Path(__file__).resolve().parents[1]/'docs/index.html').as_uri()
PREFIX = 'aseai.scores.v2.'
URL = HOME + '#benchmarks?lang=zh'


def fixture(url, case):
    if 'robotwin_leaderboard' in url:
        board = dict(id='robotwin2', updated='2026-12-02', robot='Aloha-AgileX',
                     eval_protocol='100 trials/task under demo_clean and demo_randomized')
        entries = [dict(setting='cotrain', name=f'Entry {i}', easy_mean=90-i, hard_mean=70-i)
                   for i in range(6)]
        entries.append(dict(setting='sft', name='Wrong track', easy_mean=99, hard_mean=99))
        if case=='rollback':
            board['updated']='2026-12-01'
        if case=='broken':
            entries[0]['easy_mean']=101
        if case=='change':
            entries[0]['name']='New leader'
        if case=='invalid':
            entries[0]['name']='<img src=x>'
        return json.dumps(dict(schema_version='1.0', board=board, entries=entries, tasks=list(range(50))))
    if 'dojo.json' in url:
        packet=json.loads((Path(__file__).resolve().parents[1]/'docs/dojo.json').read_text(encoding='utf8'))
        if case=='partial':
            packet['tables'].pop()
        return json.dumps(packet,ensure_ascii=False)
    if 'safevla.org' in url:
        title = '<dl><dt>2026-12-17</dt><dd>last updated</dd></dl><h3>LIBERO mean over four suites</h3><div>'
        head = '#|Model|Train|Safety ↑|SR ↑|SBU ↓|VSI ↓'
        cells = '1|Test {}|SFT|90%|95%<span class="sr-rank">#2</span>|5%|0.01'
    else:
        assert 'robocasa.ai' in url
        title = '<span class="rc-lb-updated">Updated 12/17/2026</span>50-task multi-task'
        head=('Rank|Model|<span data-show-for="standard">Type</span><span data-show-for="agentic" hidden>Agent</span>|'
              '<span data-show-for="standard">Submitter</span><span data-show-for="agentic" hidden>Type</span>|'
              'Overall|Atomic-Seen|Composite-Seen|Composite-Unseen|Open Source')
        rows=''
        for i in range(6):
            for track,label in [('agentic','Agent'),('standard','Test')]:
                cells=(f'1|<a class="rc-lb-policy-name">{label} {i}</a><span class="rc-lb-policy-meta">Team</span>'
                       '|VLA|Team|75|90%|75%|60%|✓')
                rows+=f'<tr data-type="{track}"><td>'+cells.replace('|','</td><td>')+'</td></tr>'
        if case=='changed columns':
            head=head.replace('Overall','Other')
        if case=='unknown track':
            rows=rows.replace('agentic','mystery')
        return (title+'<table class="rc-lb-table"><thead><tr><th>'+head.replace('|','</th><th>')+
                '</th></tr></thead><tbody>'+rows+'</tbody></table>')
    if case=='changed columns':
        head=head.replace('Safety','Other').replace('Overall','Other')
    return (title+'<table class="rc-lb-table"><thead><tr><th>'+head.replace('|','</th><th>')+
            '</th></tr></thead><tbody>'+''.join('<tr><td>'+cells.format(i).replace('|','</td><td>')+
            '</td></tr>' for i in range(5))+'</tbody></table></div>'+
            '<img src="https://invalid.example/"><script>window.injection=true</script>')


def run(browser):
    p=browser.new_page(viewport={'width':320,'height':840})
    p.set_default_timeout(5000)
    requests,errors=[],[]
    p.on('pageerror',lambda error:errors.append(str(error)))
    case='normal'

    def respond(route):
        req=route.request
        requests.append(req.url)
        assert req.method=='GET' and '?' not in req.url
        assert 'referer' not in req.headers and 'cookie' not in req.headers
        if case=='offline':
            route.abort()
            return
        body=fixture(req.url,case)
        today=date.today()
        for stamp in ['2026-12-02','2026-12-17','2026-10-09']:
            body=body.replace(stamp,today.isoformat())
        body=body.replace('12/17/2026',today.strftime('%m/%d/%Y'))
        route.fulfill(status=200,headers={'Access-Control-Allow-Origin':'*'},body=body)

    def packet(key):
        return p.evaluate('(k)=>updates.state(k).packet',key)

    def refresh(key):
        p.evaluate('(k)=>updates.refresh(k,true)',key)

    p.route('https://**/*',respond)
    p.goto(HOME)
    p.wait_for_timeout(200)
    assert not requests
    p.goto(URL)
    p.wait_for_function("['robotwin','safevla','robocasa','dojo'].every(k=>updates.state(k).packet)")
    assert len(requests)==4 and not p.evaluate('Boolean(window.injection)')
    expect(p.locator('#bench-scores tbody tr')).to_have_count(5)
    assert packet('robotwin')['tables'][0]['rows'][0]==['Entry 0',90,70,80]
    assert packet('safevla')['tables'][0]['rows'][0]==['Test 0',90,95,5]
    assert packet('robocasa')['tables'][0]['rows'][0]==['Test 0',75,90,75,60]
    assert len(packet('dojo')['tables'])==2
    assert packet('robocasa')['tables'][1]['rows'][0]==['Agent 0',75,90,75,60]
    case='unknown track'
    previous=packet('robocasa')
    refresh('robocasa')
    assert packet('robocasa')==previous and p.evaluate("updates.state('robocasa').failed")
    case='normal'
    p.reload()
    p.wait_for_function("updates.state('robotwin').packet!==null")
    p.wait_for_timeout(200)
    assert len(requests)==5  # four initial reads plus one simulated schema change
    case='change'
    p.click('#bench-refresh')
    expect(p.locator('#bench-scores')).to_contain_text('New leader')
    previous=packet('robotwin')
    for case in ['broken','rollback','invalid','offline']:
        refresh('robotwin')
        assert packet('robotwin')==previous and p.evaluate("updates.state('robotwin').failed")
        expect(p.locator('#bench-sync')).to_contain_text('更新失败')
    case='partial'
    before=packet('dojo')
    refresh('dojo')
    assert packet('dojo')==before
    case='changed columns'
    for key in ('safevla','robocasa'):
        before=packet(key)
        refresh(key)
        assert packet(key)==before and p.evaluate('(k)=>updates.state(k).failed',key)
    p.uncheck('#bench-auto')
    count=len(requests)
    p.evaluate("""key=>{const d=JSON.parse(localStorage.getItem(key));d.at-=86401000;
        localStorage.setItem(key,JSON.stringify(d))}""",PREFIX+'robotwin')
    p.reload()
    expect(p.locator('#bench-auto')).not_to_be_checked()
    expect(p.locator('#bench-scores')).to_contain_text('New leader')
    assert len(requests)==count
    case='normal'
    p.check('#bench-auto')
    expect(p.locator('#bench-scores')).to_contain_text('Entry 0')
    assert len(requests)==count+1
    for key in ['robotwin','safevla','robocasa','dojo','roborisk']:
        p.click('[data-bench='+key+']')
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert not p.locator('#bench-refresh').count()
    p.evaluate('localStorage.clear()')
    case='offline'
    p.reload()
    p.click('[data-bench=robotwin]')
    expect(p.locator('#bench-sync')).to_contain_text('内置快照')
    expect(p.locator('#bench-scores tbody tr')).to_have_count(5)
    assert not errors,errors
    p.close()
    print('Update checks passed: live change, cache, expiry, opt-out, offline, validation, paired tracks and privacy.')


if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(headless=True)
        run(browser)
        browser.close()
