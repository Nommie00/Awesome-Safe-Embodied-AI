"""Render the project artwork and capture a real matrix view. Requires Playwright Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def main():
    web, docs = ROOT/'web', ROOT/'docs'
    html = (web/'index.html').read_text(encoding='utf8')
    mark = '<svg'+html.split('class="brand"',1)[1].split('<svg',1)[1].split('</svg>',1)[0]+'</svg>'
    template = (web/'social.html').read_text(encoding='utf8')
    with sync_playwright() as pw:
        browser=pw.chromium.launch()
        page=browser.new_page(viewport={'width':1280,'height':640})
        page.set_content(template.replace('__ARM__',(web/'arm.svg').read_text(encoding='utf8')).replace('__MARK__',mark))
        page.screenshot(path=docs/'social-preview.png')
        page.add_init_script("localStorage.setItem('aseai.autocheck','off')")
        page.set_viewport_size({'width':1160,'height':1320})
        page.goto((docs/'index.html').as_uri()+'#research?topic=matrix')
        top=page.locator('.ev-chain').bounding_box()
        bottom=page.locator('#ev-view table').bounding_box()
        page.screenshot(path=docs/'evidence-matrix.png',clip={
            'x':top['x']-12,'y':top['y']-12,'width':top['width']+24,
            'height':bottom['y']+bottom['height']-top['y']+24})
        browser.close()


if __name__=='__main__':
    main()
