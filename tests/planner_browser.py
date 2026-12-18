"""Optional end-to-end checks. Run with Python Playwright and its Chromium installed."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import csv
import io
import json
from pathlib import Path
import sys
from threading import Thread
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]


class Local(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_GET(self):
        if self.path.split('?')[0] != '/Awesome-Safe-Embodied-AI/':
            self.send_error(404)
            return
        self.path = '/index.html'
        super().do_GET()


def run(browser, url, width, out):
    context = browser.new_context(viewport={'width': width, 'height': 1040 if width>900 else 900},
                                  is_mobile=width<600, has_touch=width<600, accept_downloads=True)
    # Run the original offline suite with foreground checks disabled.
    context.add_init_script("localStorage.setItem('aseai.autocheck','off')")
    errors, network = [], []
    page = context.new_page()
    page.set_default_timeout(4000)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda r: network.append(r.url) if r.url.startswith('https:') else None)
    def fit():
        assert page.evaluate('innerWidth') == width
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    def click(selector):
        page.locator(selector).first.click()
    def act(key):
        click('[data-do='+key+']')
    def step(i):
        click(f'[data-step="{i}"]')
        fit()
    def fill(k, text):
        page.locator('[data-field='+k+']').fill(text)
    def pick(k, val):
        page.locator('[data-field='+k+']').select_option(val)
    def capture(name):
        if out and width in (1360,390):
            page.evaluate("document.getElementById('planner').scrollIntoView()")
            page.screenshot(path=out/f'{name}-{width}.png')
    def download(kind):
        with page.expect_download() as event:
            act(kind)
        return event.value.path().read_text(encoding='utf8')
    def load(raw):
        page.locator('#plan-file').set_input_files(
            {'name':'draft.json','mimeType':'application/json','buffer':raw.encode()})
    def text(selector):
        return page.locator(selector).inner_text()

    for suite in ('browser','comparison','synthesis','evidence','gaps'):
        page.goto(url+'?suite='+suite)
        result=page.evaluate((ROOT/'tests'/f'{suite}.js').read_text(encoding='utf8'))
        assert 'passed' in result,result
        print(result,flush=True)
    def evidence_download(selector):
        with page.expect_download() as event:
            click(selector)
        return event.value.path().read_text(encoding='utf-8-sig')

    page.goto(url+'?suite=export#research?topic=matrix&lang=zh')
    page.select_option('#ev-axis','area')
    click('#ev-real')
    click('#ev-guarantee')
    counts=list(csv.reader(io.StringIO(evidence_download('#ev-table'))))
    records=list(csv.DictReader(io.StringIO(evidence_download('#ev-records'))))
    assert int(counts[-1][-2]) == len(records) == page.evaluate('papers.filter(p=>p.hardware&&p.conditions).length')
    assert all(r['Hardware']=='reported' and r['Locator'] and r['Source'].startswith('https://') for r in records)
    assert all('axis=area' in r['View'] and 'file:' not in r['View'] for r in records)
    click('#ev-reset')
    click('#ev-view [data-pair="2503.03480,2605.12386"]')
    report=evidence_download('#ev-report')
    assert '每次触发的违规率' in report and 'file:' not in report
    for locator in page.evaluate('picks.map(id=>byId.get(id).locator)'):
        assert locator in report
    page.goto(url+'?suite=topics#gaps?lang=zh&idea=warning')
    click('#gap-use')
    first=json.loads(download('json'))
    assert first['data']['ref0']=='2506.09937' and first['data']['mode']=='logs'
    fill('asset','private draft')
    page.select_option('#gap-kind','paired')
    click('#gap-use')
    click('#gap-cancel')
    assert json.loads(download('json'))['data']['asset']=='private draft'
    click('#gap-use')
    click('#gap-replace')
    second=json.loads(download('json'))
    assert second['data']['ref0'] and second['data']['ref1'] and not second['data']['ref2']
    assert 'private' not in page.url and 'private' not in page.locator('#gap-link').text_content()
    step(3)
    report=download('md')
    assert second['data']['ref0'] in report and second['data']['reject'] in report
    act('undo')
    assert json.loads(download('json'))['data']['asset']=='private draft'
    page.goto(url+'#planner')
    click('#plan-cn')
    fit()
    pick('task','Manipulation')
    pick('method','Contact control')
    fill('scene','我的场景 <b>test</b>')
    fill('risk','滑落')
    fill('asset','离线记录')
    fill('variable','采样频率')
    for key, tag in [('theory','反例'),('hardware','真机'),('simulation','仿真'),('logs','轨迹')]:
        pick('mode',key)
        assert tag in text('#plan-tip'), text('#plan-tip')
    assert '<b>test</b>' not in page.locator('#plan-preview').inner_html()
    step(1)
    assert page.locator('#plan-candidates article').count()==4
    page.fill('#plan-search','no_match_qzqzqz')
    assert '没有匹配项' in text('#plan-candidates')
    page.fill('#plan-search','')
    click('#plan-candidates [data-id]')
    expect(page.locator('#modal')).to_be_visible()
    click('#close')
    expect(page.locator('#modal')).not_to_be_visible()
    for i in range(3):
        click(f'button[data-assign="{i}"]:enabled')
        fill('note'+str(i),'阅读笔记'+str(i))
    assert page.locator('.plan-reference').count()==3
    act('remove1')
    act('undo')
    expect(page.locator('[data-field=note1]')).to_have_value('阅读笔记1')
    fill('delta','控制提起速度')
    fill('outside','外部材料 <script>1</script>')
    step(2)
    for k,v in dict(baseline='视觉',idea='视觉',metric='滑落比例',guard='接触力',shift='未见材料',
                    reject='效果消失',pilot='配对图').items():
        fill(k,v)
    assert '两个不同' in text('#plan-preview')
    fill('idea','触觉')
    step(3)
    assert '冻结判定规则' in text('#plan-output')
    fill('question','自定义总问题')
    fill('study1','自定义子问题')
    act('lang')
    expect(page.locator('[data-field=study1]')).to_have_value('自定义子问题')
    act('lang')
    raw=download('json')
    md=download('md')
    assert md.count('https://arxiv.org/abs/')==3 and '自定义子问题' in md
    assert '阅读笔记1' in md and '<script>' not in md and '自定义总问题' in md
    assert 'question' not in page.url and 'scene' not in page.url
    act('new')
    act('undo')
    assert download('json')==raw
    page.reload()
    click('#plan-en')
    load(raw)
    expect(page.locator('#plan-status')).to_have_text('已导入草稿。')
    assert download('json')==raw
    step(3)
    assert download('md')==md
    broken=json.loads(raw)
    broken['data']['ref0']='bad'
    for data in (json.dumps(broken),'{invalid'):
        load(data)
        expect(page.locator('#plan-status')).to_contain_text('无法导入')
        assert download('json')==raw
    act('example')
    fit()
    capture('planner')
    step(1)
    assert 'tactile sensing' in text('#plan-shelf').lower()
    expect(page.locator('[data-field=note0]')).to_have_value('核查如何判定滑落与损伤，以及测试物体的范围。')
    step(3)
    if out and width==1360:
        (out/'example.md').write_text(download('md'),encoding='utf8',newline='\n')
        (out/'example.json').write_text(download('json'),encoding='utf8',newline='\n')
    act('new')
    act('collapse')
    click('#zh')
    click('#open-plan')
    expect(page.locator('#plan-title')).to_have_text('设计我的研究主线')
    click('#results [data-pick]')
    step(1)
    act('picks')
    assert page.locator('.plan-reference').count()==1
    click('#clearPicks')
    legacy=json.loads(raw)
    legacy['data'].pop('benchmark')
    load(json.dumps(legacy))
    expect(page.locator('#plan-status')).to_have_text('已导入草稿。')
    assert json.loads(download('json'))==json.loads(raw)
    click('nav a[href="#benchmarks"]')
    entries=page.evaluate("benchmarks.map(b=>[b.key,b.name,b.tables.length])")
    assert len(entries)==12
    for key,title,count in entries:
        click('[data-bench='+key+']')
        assert text('#bench-detail h3')==title
        assert page.locator('#bench-detail table').count()==count
        fit()
    page.select_option('#bench-kind','Leaderboard')
    assert page.locator('[data-bench]').count()==4
    page.select_option('#bench-setting','Sim + real')
    assert page.locator('[data-bench]').count()==1
    page.fill('#bench-term','RoboRisk')
    assert 'No match' in text('#bench-detail')
    click('#bench-clear')
    page.fill('#bench-term',page.evaluate("benchmarks.find(b=>b.key==='robotwin').tables[0].rows[0][0]"))
    assert text('#bench-detail h3')=='RoboTwin 2.0'
    click('#bench-clear')
    click('#zh')
    click('#open-boards')
    expect(page.locator('#bench-lang')).to_have_text('English')
    for key in ('robotwin','safevla','roborisk'):
        click('[data-bench='+key+']')
        if key=='safevla':
            click('#bench-detail [data-id]')
            expect(page.locator('#modal')).to_be_visible()
            click('#close')
        if out and width in (1360,390):
            page.evaluate("document.getElementById('benchmarks').scrollIntoView()")
            page.screenshot(path=out/f'{key}-{width}.png')
            if width==390:
                page.locator('#bench-detail').screenshot(path=out/f'{key}-results-{width}.png')
        fit()
    page.select_option('#bench-area','Safety')
    page.fill('#bench-term','伤害率')
    assert 'bench=roborisk' in page.url and 'lang=zh' in page.url
    click('#bench-plan')
    expect(page.locator('[data-field=benchmark]')).to_have_value('RoboRisk · LEASH')
    expect(page.locator('[data-field=metric]')).to_have_value('滑落比例')
    fit()
    plan=download('json')
    assert json.loads(plan)['data']==dict(legacy['data'],benchmark='RoboRisk · LEASH')
    step(3)
    assert 'LEASH/#results' in download('md')
    act('undo')
    assert json.loads(download('json'))==json.loads(raw)
    load(plan)
    expect(page.locator('#plan-status')).to_have_text('已导入草稿。')
    assert download('json')==plan
    step(2)
    pick('benchmark','RoboTwin 2.0')
    step(3)
    assert 'robotwin-platform' in download('md')
    page.reload()
    expect(page.locator('#bench-lang')).to_have_text('English')
    assert page.locator('#bench-detail table').count()==2
    expect(page.locator('#bench-term')).to_have_value('伤害率')
    expect(page.locator('#bench-area')).to_have_value('Safety')
    click('#bench-lang')
    assert 'study results' in text('#bench-detail').lower()
    click('#plan-en')
    load(plan)
    expect(page.locator('#plan-status')).to_have_text('已导入草稿。')
    click('#bench-plan')
    assert json.loads(download('json'))['zh']
    fit()
    print('benchmarks passed',width,flush=True)
    assert not network and not errors,(network,errors)
    print('planner passed',width,flush=True)
    context.close()


if __name__=='__main__':
    target=Path(sys.argv[1]) if len(sys.argv)>1 else None
    if target:
        target.mkdir(exist_ok=True,parents=True)
    handler=partial(Local,directory=str(ROOT/'docs'))
    with ThreadingHTTPServer(('127.0.0.1',0),handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever,daemon=True).start()
        try:
            browser=pw.chromium.launch(headless=True)
            for width in [1360,390,320,768]:
                url=(ROOT/'docs/index.html').as_uri() if width in (1360,320) else (
                    f'http://127.0.0.1:{server.server_port}/Awesome-Safe-Embodied-AI/')
                run(browser,url,width,target)
            browser.close()
        finally:
            server.shutdown()
