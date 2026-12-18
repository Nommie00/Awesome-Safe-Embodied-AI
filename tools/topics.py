"""Public reading guides with stable URLs. No dependency on live scores or daily feed dates."""
from html import escape
import json

DESCRIPTION = ('Compare embodied AI safety papers, robot benchmarks and hardware evidence. '
               'Explore VLA safety, test a research question and check prior work with bilingual tools.')


def metadata(data, site, title, description, slug=''):
    url = site + slug
    cover = site + 'social-preview.png'
    schema = {'@context': 'https://schema.org', '@type': 'Article' if slug else 'WebSite',
              'url': url, 'name': title, 'description': description, 'inLanguage': 'en' if slug else ['en','zh-CN'],
              'author': {'@type':'Person','name':data['owner'],'url':'https://github.com/'+data['handle']},
              'image': cover}
    if slug:
        schema.update(headline=title, isPartOf={'@type':'WebSite','name':'Awesome Safe Embodied AI','url':site})
    tags = [('name','description',description),('property','og:type','article' if slug else 'website'),
            ('property','og:site_name','Awesome Safe Embodied AI'),('property','og:url',url),
            ('property','og:title',title),('property','og:description',description),
            ('property','og:image',cover),('property','og:image:width','1280'),('property','og:image:height','640'),
            ('name','twitter:card','summary_large_image'),('name','twitter:title',title),
            ('name','twitter:description',description),('name','twitter:image',cover)]
    alt = 'Awesome Safe Embodied AI by Yue Duan. A robot arm reaches for an object inside a safety boundary.'
    tags.extend([('property','og:image:alt',alt),('name','twitter:image:alt',alt)])
    return '\n'.join([f'<title>{escape(title)}</title>',f'<link rel="canonical" href="{url}">']+
        [f'<meta {attr}="{k}" content="{escape(v)}">' for attr,k,v in tags]+
        ['<script type="application/ld+json">'+json.dumps(schema,ensure_ascii=False).replace('<',r'\u003c')+'</script>'])


def guides(data, site):
    papers = {p['id']:p for p in data['papers']}
    cases = {c['key']:c for c in data['synthesis']['cases']}
    boards = {b['key']:b for b in data['benchmarks']}

    def anchor(url,label):
        return f'<a href="{escape(url)}">{escape(label)}</a>'

    def study(key):
        case = cases[key]
        parts = ['<h2>'+escape(case['title'][0])+'</h2>']
        for id_,en,_ in case['steps']:
            p = papers[id_]
            parts.append('<p>'+anchor(p['paper'],p['tags'][0])+' · '+escape(en)+'</p>')
        return ''.join(parts)+'<h2>A test to run</h2><p>'+escape(case['test'][0])+'</p><p>'+escape(case['metric'][0])+'</p>'

    def bench(key):
        b=boards[key]
        return ('<h2>'+anchor(b['source'],b['name'])+'</h2><p>'+escape(b['metric'][0])+
                '</p><p>'+escape(b['caveat'][0])+'</p>'+anchor('../#benchmarks?bench='+key,'Inspect the protocol →'))

    def audit(id_):
        p=papers[id_]
        return ('<h2>'+anchor(p['paper'],p['tags'][0])+'</h2><p>'+escape(p['conditions'])+
                '</p><p><strong>Hardware check</strong> · '+escape(p['audit'][0])+'</p><small>'+escape(p['locator'])+'</small>')

    pages = [
        ('vla-safety','VLA safety metrics',
         'A robot can finish a task and still violate a safety rule. Compare SafeVLA and SafeManip by separating exposure to hazards from the response after a trigger.',
         study('exposure')+'<aside>'+escape(cases['exposure']['example'][0])+'</aside>',
         'papers?compare=2503.03480,2605.12386','Compare SafeVLA and SafeManip'),
        ('robot-safety-benchmarks','Robot safety benchmarks',
         'Choosing between RoboTwin, RoboRisk and SafeVLA-Bench? Check what counts as a success, what counts as harm and how incomplete tasks affect each metric.',
         ''.join(bench(k) for k in ('robotwin','roborisk','safevla')),
         'benchmarks?bench=roborisk','Browse benchmark protocols'),
        ('robot-safety-evidence','Robot safety guarantees on hardware',
         'What must hold for a safety guarantee to apply on a real robot? Inspect three examples spanning perception, navigation and motion planning.',
         ''.join(audit(k) for k in ('2104.14030','2403.08185','2002.01591'))+
         '<aside>Hardware trials and a mathematical guarantee can refer to different operating conditions. Check the original paper before transferring its claims.</aside>',
         'research?topic=matrix','Explore the evidence matrix')]
    urls=[site]
    for slug,title,description,content,dest,cta in pages:
        urls.append(site+slug+'/')
        head=metadata(data,site,title+' | Awesome Safe Embodied AI',description,slug+'/')
        related=' · '.join(anchor('../'+s+'/',label) for s,label,*_ in pages if s!=slug)
        yield f'docs/{slug}/index.html',f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
{head}
<style>
body{{max-width:760px;padding:32px 6% 60px;margin:auto;color:#203b54;font:17px/1.65 'Segoe UI',Arial,sans-serif}}
a{{color:#006f67;text-underline-offset:4px}}header,footer{{font-size:15px;color:#526a7b}}
h1,h2{{font:500 clamp(36px,5vw,56px)/1.12 Georgia,serif;color:#102c49;letter-spacing:-.025em}}
h2{{font-size:29px;margin:36px 0 12px}}h2 a{{color:#102c49}}p{{margin:10px 0}}
header{{border-bottom:1px solid #d8e4e8;padding-bottom:20px}}header a{{font-weight:600}}
aside{{margin:28px 0;background:#f4f9f9;padding:20px;border-left:3px solid #00786e}}
footer{{margin-top:35px;padding-top:20px;border-top:1px solid #d8e4e8}}
nav a{{display:inline-block;padding:12px 18px;background:#102c49;color:white;text-decoration:none;margin:22px 10px 0 0;border-radius:6px}}
</style></head><body>
<header><a href="../">Awesome Safe Embodied AI</a> &nbsp; / &nbsp; {escape(data['owner'])} · HUST</header>
<main><h1>{escape(title)}</h1><p>{escape(description)}</p>{content}
<nav>{anchor('../#'+dest,cta+' →')}{anchor('../#'+dest+'&lang=zh','中文交互版')}</nav></main>
<footer>{related}<p>Curated by {anchor('https://github.com/'+data['handle'],data['owner'])} · {anchor('../#citation','Cite this index')}</p></footer>
</body></html>"""
    yield 'docs/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(
        f'  <url><loc>{escape(url)}</loc></url>\n' for url in urls)+'</urlset>'
