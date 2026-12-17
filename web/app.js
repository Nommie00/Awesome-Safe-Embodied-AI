'use strict';
const el = id => document.getElementById(id);
const {papers, categories, resources} = JSON.parse(el('catalog').textContent);
const cat = n => categories[n-1];
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link = (url, label) => `<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(label)} ↗</a>`;
const trigger = (p, label) => `<button data-id="${p.id}">${esc(label)}</button>`;
const names = p => p.authors.length > 3 ? p.authors.slice(0,3).join(', ') + ' et al.' : p.authors.join(', ');
const meta = p => `<div class="meta">${p.posted.slice(0,4)} · ${esc(cat(p.categories[0]).short)}
    <span>${[p.evidence,p.hardware && 'Hardware',p.license && 'Open source'].filter(Boolean).join(' · ')}</span></div>`;
const fmt = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[–‑-]/g,' ');
const searchable = new Map(papers.map(p=>[p.id,fmt([p.id,p.title,...p.authors,...p.tags,p.summary,p.venue,p.platform].join(' '))]));
let limit = 8;

function showPapers(reset=true) {
    if (reset) limit = 8;
    const terms = fmt(el('query').value.trim()).split(/\s+/);
    const area = Number(el('area').value);
    const matches = papers.filter(p =>
        (!area || p.categories.includes(area)) && p.posted.startsWith(el('year').value) &&
        (!el('real').checked || p.hardware) && (!el('open').checked || p.license) &&
        (!el('guarantee').checked || p.conditions) && (!el('featured').checked || p.reading) &&
        terms.every(term=>searchable.get(p.id).includes(term)));
    const order = el('order').value;
    matches.sort((a,b)=>order==='az' ? a.title.localeCompare(b.title,'en') :
        a.posted.localeCompare(b.posted)*(order==='old' ? 1 : -1));
    el('scope').innerHTML = area ? `<h3>${esc(cat(area).name)}</h3><p>${esc(cat(area).question)}</p>` : '';
    el('count').textContent = `${matches.length} of ${papers.length} papers`;
    el('results').innerHTML = matches.slice(0,limit).map(p => `<article class="entry">
        <div>${meta(p)}<h3>${trigger(p,p.title)}</h3>
        <p class="author">${esc(names(p))} · ${esc(p.venue || 'arXiv')}</p>
        <p>${esc(p.summary)}</p></div>
        <aside>${link(p.paper,'Paper')}${p.assets.code ? link(p.assets.code,'Code') : ''}
        ${trigger(p,p.reading ? 'Read note →' : 'Details →')}</aside></article>`).join('') ||
        '<div id="empty">No matching papers. Try a shorter query or <button class="textlink" id="again">clear all filters</button>.</div>';
    el('more').hidden = matches.length<=limit;
    el('more').textContent = `Show ${Math.min(8,Math.max(0,matches.length-limit))} more papers ↓`;
}
function showResources() {
    const items = resources.filter(r=>!el('kind').value || r.kind===el('kind').value);
    el('resourceCount').textContent = `${items.length} of ${resources.length} resources`;
    el('tools').innerHTML = items.map(r=>`<article><span class="tag">${esc(r.kind)}</span>
        ${link(r.url,r.name)}<p>${esc(r.summary)}</p>${r.paper ? trigger({id:r.paper},'Related paper →') : ''}</article>`).join('');
}
function openDialog(html) {
    el('detail').innerHTML = html;
    el('modal').showModal();
    el('modal').scrollTop=0;
}
function showDetail(p) {
    const d=p.reading;
    const missing=['code','dataset','model','demo'].filter(k=>!p.assets[k]);
    const fields = [
        ['Paper',p.paper],['Venue record',p.record],...Object.entries(p.assets).map(([key,url])=>[key[0].toUpperCase()+key.slice(1),url])
    ];
    const tests=[p.hardware && 'Hardware',p.simulation && 'Simulation'].filter(Boolean);
    openDialog(`${meta(p)}<h2 id="modal-title">${esc(p.title)}</h2><p class="author">${esc(p.authors.join(', '))}</p>
        <p>arXiv · ${p.posted} &nbsp; / &nbsp; ${esc(p.venue || 'Venue unverified')}</p>
        <div class="links">${fields.filter(([,u])=>u).map(([k,u])=>link(u,k)).join('')}</div>
        <p>${esc(p.summary)}</p>
        ${d ? `<section><h3>${esc(d.question)}</h3>${[['Problem',d.problem],['Method',d.method],['Findings',d.results],['Limits',d.limits]].map(([key,value])=>`<p><strong>${key}.</strong> ${esc(value)}</p>`).join('')}<small>Evidence · ${esc(d.locator)}</small></section>` : ''}
        ${p.conditions ? `<p class="condition"><strong>${p.evidence} guarantee.</strong> ${esc(p.conditions)}</p>` : ''}
        <section><h3>Evidence record</h3>
        <p>${esc(p.tags.join(' · '))}</p>
        <p>${esc(p.categories.map(i=>cat(i).name).join(' / '))}</p>
        <p>${esc([...tests,p.platform].filter(Boolean).join(' · ') || 'Platform unverified')}</p>
        ${p.license ? `<p>Implementation license · ${esc(p.license)}</p>` : ''}
        <small>Unverified · ${[...missing,!p.license && 'license',!p.hardware && 'hardware',!p.simulation && 'simulation',!p.conditions && 'guarantee'].filter(Boolean).join(', ') || '—'}</small></section>
        <section><h3>arXiv citation</h3><pre id="bib">${esc(p.bib)}</pre><button class="outline" id="copy">Copy BibTeX</button> <span role="status" id="feedback"></span></section>`);
    el('copy').onclick = async () => {
        try {
            await navigator.clipboard.writeText(p.bib);
            el('feedback').textContent='Copied';
        } catch {
            const range=document.createRange();
            range.selectNodeContents(el('bib'));
            const sel=window.getSelection();
            sel.removeAllRanges();
            sel.addRange(range);
            el('feedback').textContent='Selected for manual copy';
        }
    };
}
el('close').onclick=()=>el('modal').close();
el('zh').onclick=()=>openDialog(el('intro').innerHTML);
el('filters').onsubmit=e=>e.preventDefault();
el('filters').oninput=()=>showPapers();
el('filters').onreset=()=>queueMicrotask(()=>{el('order').selectedIndex=0;showPapers()});
el('order').onchange=()=>showPapers();
el('more').onclick=()=>{
    const n=limit;
    limit+=8;
    showPapers(false);
    el('results').children[n]?.querySelector('button').focus();
};
el('kind').onchange=showResources;
document.addEventListener('click',event=>{
    const button=event.target.closest('[data-id]');
    if (button) showDetail(papers.find(p=>p.id===button.dataset.id));
    if (event.target.id==='again') {el('filters').reset();el('query').focus()}
    const mapLink=event.target.closest('[data-area]');
    if (mapLink) {
        el('filters').reset();
        el('area').value=mapLink.dataset.area;
        el('area').focus({preventScroll:true});
    }
});
el('highlights').innerHTML=papers.filter(p=>p.reading).map(p=>`<button data-id="${p.id}">
    ${meta(p)}<strong>${esc(p.reading.question)} ↗</strong>
    <small>${esc(p.authors[0])} et al. · ${esc(p.tags[0])}</small></button>`).join('');
showPapers();
showResources();
