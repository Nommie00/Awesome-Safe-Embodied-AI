"""Optional end-to-end checks. Run with Python Playwright and its Chromium installed."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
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

    for suite in ('browser','comparison','synthesis'):
        page.goto(url+'?suite='+suite)
        result=page.evaluate((ROOT/'tests'/f'{suite}.js').read_text(encoding='utf8'))
        assert 'passed' in result,result
        print(result,flush=True)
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
