'use strict';
const el = id => document.getElementById(id);
const {papers, categories, resources, aliases} = JSON.parse(el('catalog').textContent);
const cat = n => categories[n-1];
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link = (url, label) => `<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(label)} ↗</a>`;
const trigger = (p, label) => `<button data-id="${p.id}">${esc(label)}</button>`;
const names = p => p.authors.length > 3 ? p.authors.slice(0,3).join(', ') + ' et al.' : p.authors.join(', ');
const meta = p => `<div class="meta">arXiv ${p.posted.slice(0,4)}${p.publication ? ` · Published ${p.publication.year}` : ''} · ${esc(cat(p.categories[0]).short)}
    <span>${[p.evidence,p.hardware && 'Hardware',p.license && 'Open source'].filter(Boolean).join(' · ')}</span></div>`;

const flags = {featured:'reading',real:'hardware',open:'license',guarantee:'conditions'};
const controls = ['query','area','basis','year','method','task','system','evidence',...Object.keys(flags),'primary','order','kind'];
const defaults = Object.fromEntries(controls.map(k=>[k,el(k).value]));
const isCheck = k => el(k).type==='checkbox';
const published = () => el('basis').value==='published';
const dateKey = p => published() ? String(p.publication?.year || '') : p.posted;
const fmt = s => s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const synonyms = aliases.map(group=>group.map(fmt));
const searchable = new Map(papers.map(p=>{
    const values = [p.id,p.title,...p.authors,...p.tags,p.summary,p.venue,p.platform,p.task,p.system,
        ...p.methods,p.evidence,p.publication?.title,...(p.publication?.authors || []),p.publication?.doi,
        p.hardware && 'hardware',p.simulation && 'simulation',p.license && 'open source',p.assets.code && 'code'];
    const fields = values.filter(Boolean).map(value=>' '+fmt(value)+' ');
    const words = new Set(fields.join(' ').split(/\s+/));
    const groups = synonyms.filter(group=>group.some(term=>fields.some(s=>s.includes(' '+term+' '))));
    return [p.id,{words,groups}];
}));
function searchTerms(raw) {
    const query=fmt(raw.replace(/^https?:\/\/(?:doi\.org\/|arxiv\.org\/abs\/)|^(?:doi|arxiv):/i,''));
    // Match complete aliases first so "HRI" cannot match an author's name.
    const terms=[];
    let rest=' '+query+' ';
    const phrases=synonyms.flatMap(group=>group.map(term=>({group,term})))
        .sort((a,b)=>b.term.length-a.term.length);
    for (const {group,term} of phrases) {
        const phrase=' '+term+' ';
        if (rest.includes(phrase)) {
            terms.push(index=>index.groups.includes(group));
            rest=rest.replaceAll(phrase,' ');
        }
    }
    for (const term of rest.trim().split(/\s+/).filter(Boolean)) {
        terms.push(index=>index.words.has(term) || (term.length>=4 && [...index.words].some(w=>w.startsWith(term))));
    }
    return terms;
}
let limit = 8;
function updateYears(value) {
    const years=[...new Set(papers.map(p=>dateKey(p).slice(0,4)).filter(Boolean))].sort().reverse();
    el('year').replaceChildren(new Option('All years',''), ...years.map(y=>new Option(y,y)));
    if (years.includes(value)) el('year').value=value;
}
function showPapers() {
    const terms=searchTerms(el('query').value.trim());
    const area=Number(el('area').value);
    el('primary').disabled=!area;
    if (!area) el('primary').checked=false;
    const matches=papers.filter(p=>
        (!area || (el('primary').checked ? p.categories[0]===area : p.categories.includes(area))) &&
        dateKey(p) && dateKey(p).startsWith(el('year').value) &&
        (!el('method').value || p.methods.includes(el('method').value)) &&
        ['task','system','evidence'].every(k=>!el(k).value || p[k]===el(k).value) &&
        Object.entries(flags).every(([id,key])=>!el(id).checked || p[key]) &&
        terms.every(test=>test(searchable.get(p.id))));
    const order = el('order').value;
    matches.sort((a,b)=>order==='az' ? a.title.localeCompare(b.title,'en') :
        dateKey(a).localeCompare(dateKey(b))*(order==='old' ? 1 : -1));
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

function citation(id,heading,value) {
    return `<section><h3>${heading}</h3><pre id="${id}">${esc(value)}</pre>
        <button class="outline" data-copy="${id}">Copy BibTeX</button> <span role="status"></span></section>`;
}
async function copyText(button,id) {
    const source=el(id), status=button.nextElementSibling;
    try {
        await navigator.clipboard.writeText(source.textContent);
        status.textContent='Copied';
    } catch {
        source.hidden=false;
        const range=document.createRange();
        range.selectNodeContents(source);
        const sel=window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        status.textContent='Selected for manual copy';
    }
}
function showDetail(p) {
    const d=p.reading, pub=p.publication;
    const missing=['code','dataset','model','demo'].filter(k=>!p.assets[k]);
    const fields = [
        ['Paper',p.paper],['Venue record',p.record],...Object.entries(p.assets).map(([key,url])=>[key[0].toUpperCase()+key.slice(1),url])
    ];
    const tests=[p.hardware && 'Hardware',p.simulation && 'Simulation'].filter(Boolean);
    const local=!/^https?:$/.test(location.protocol);
    const anchor='#papers?paper='+p.id;
    openDialog(`${meta(p)}<h2 id="modal-title">${esc(p.title)}</h2><p class="author">${esc(p.authors.join(', '))}</p>
        <p>arXiv · ${p.posted} &nbsp; / &nbsp; ${esc(p.venue || 'Venue unverified')}</p>
        <div class="links">${fields.filter(([,u])=>u).map(([k,u])=>link(u,k)).join('')}</div>
        <button class="textlink" data-copy="anchor">${local?'Copy offline anchor':'Copy paper link'}</button> <span role="status"></span>
        <code hidden id="anchor">${esc(local?anchor:new URL(anchor,location.href).href)}</code>
        <p>${esc(p.summary)}</p>
        ${d ? `<section><h3>${esc(d.question)}</h3>${[['Problem',d.problem],['Method',d.method],['Findings',d.results],['Limits',d.limits]].map(([key,value])=>`<p><strong>${key}.</strong> ${esc(value)}</p>`).join('')}</section>` : ''}
        ${p.conditions ? `<p class="condition"><strong>${p.evidence} guarantee.</strong> ${esc(p.conditions)}</p>` : ''}
        <section><h3>Evidence record</h3>
        <p>${link(p.paper,'Source')} · ${esc(p.locator)}</p>
        <p>${esc(p.categories.map(i=>cat(i).name).join(' / '))}</p>
        <p>${esc([p.task,...p.methods,...p.tags].join(' · '))}</p>
        <p>${esc([...tests,p.platform].filter(Boolean).join(' · ') || 'Platform unverified')}</p>
        ${p.license ? `<p>Implementation license · ${esc(p.license)}</p>` : ''}
        <small>Unverified · ${[...missing,!p.license && 'license',!p.hardware && 'hardware',!p.simulation && 'simulation',!p.conditions && 'guarantee'].filter(Boolean).join(', ') || '—'}</small></section>
        ${pub ? citation('published-bib','Published citation · '+pub.year,p.publishedBib):''}
        ${citation('bib','arXiv citation · '+p.posted.slice(0,4),p.bib)}`);
}
el('highlights').innerHTML=papers.filter(p=>p.reading).map(p=>`<button data-id="${p.id}">
    ${meta(p)}<strong>${esc(p.reading.question)} ↗</strong>
    <small>${esc(p.authors[0])} et al. · ${esc(p.tags[0])}</small></button>`).join('');

function showMap(view) {
    const totals=categories.map(c=>papers.filter(p=>p.categories[0]===c.id && (!view || p[flags[view]])).length);
    el('map-total').textContent=totals.reduce((a,b)=>a+b,0)+' papers';
    document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
    document.querySelectorAll('[data-area]').forEach(a=>{
        const n=totals[Number(a.dataset.area)-1];
        a.querySelector('b').textContent=n;
        a.querySelector('i').style.width=(100*n/Math.max(1,...totals))+'%';
        a.href='#papers?area='+a.dataset.area+'&primary=1'+(view?'&'+view+'=1':'');
    });
}
const parts=()=>location.hash.slice(1).split('?');
function save(section, paper='', push=false) {
    const params=new URLSearchParams();
    for (const k of controls) {
        if (isCheck(k)) {
            if (el(k).checked) params.set(k,'1');
        } else if (el(k).value!==defaults[k]) params.set(k,el(k).value);
    }
    if (limit>8) params.set('limit',limit);
    if (paper) params.set('paper',paper);
    const hash='#'+section+(params.size?'?'+params:'');
    history[push?'pushState':'replaceState']({modal:!!paper},'',hash);
}
function restore(initial=false) {
    const [section,query]=parts();
    const params=new URLSearchParams(query);
    const p=papers.find(item=>item.id===params.get('paper'));
    const wasOpen=el('modal').open;
    if (wasOpen) el('modal').close();
    // Returning from a modal preserves the triggering button and scroll position.
    if (!wasOpen || initial) {
        for (const k of controls) {
            if (k==='year') updateYears('');
            const field=el(k);
            if (isCheck(k)) field.checked=params.get(k)==='1';
            else {
                field.value=params.get(k) || defaults[k];
                if (field.selectedIndex===-1) field.selectedIndex=0;
            }
        }
        limit=Math.min(8*Math.ceil(papers.length/8),Math.max(8,parseInt(params.get('limit'),10)||8));
        showPapers();
        showResources();
    }
    if (initial && query) el(section)?.scrollIntoView();
    if (p) showDetail(p);
}
function closeDialog() {
    if (history.state?.modal) history.back();
    else {
        el('modal').close();
        if (parts()[1]) save(parts()[0]);
    }
}
function filter() {
    limit=8;
    showPapers();
    save('papers');
}
el('modal').oncancel=e=>{e.preventDefault();closeDialog()};
el('close').onclick=closeDialog;
el('zh').onclick=()=>openDialog(el('intro').innerHTML);
el('filters').onsubmit=e=>e.preventDefault();
el('filters').oninput=e=>{
    if (e.target.id==='basis') updateYears(el('year').value);
    filter();
};
el('filters').onreset=()=>queueMicrotask(()=>{
    el('order').selectedIndex=0;
    updateYears('');
    filter();
});
el('order').onchange=filter;
el('more').onclick=()=>{
    const n=limit;
    limit+=8;
    showPapers();
    save('papers');
    el('results').children[n]?.querySelector('button').focus();
};
el('kind').onchange=()=>{showResources();save('resources')};
document.addEventListener('click',event=>{
    const target=event.target;
    const button=target.closest('[data-id]');
    if (button) {
        const section=button.closest('section').id;
        save(section,button.dataset.id,true);
        showDetail(papers.find(p=>p.id===button.dataset.id));
    }
    if (target.dataset.copy) copyText(target,target.dataset.copy);
    if (target.hasAttribute('data-view')) showMap(target.dataset.view);
    if (target.id==='again') {el('filters').reset();el('query').focus()}
    const a=target.closest('a[href^="#"]');
    if (a && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
        event.preventDefault();
        const section=a.hash.slice(1).split('?')[0];
        if (a.hasAttribute('data-area')) {
            history.pushState(null,'',a.hash);
            restore();
            el('area').focus({preventScroll:true});
        } else {
            save(section,'',true);
            if (section==='papers') el('query').focus({preventScroll:true});
        }
        el(section).scrollIntoView();
    }
});
window.addEventListener('popstate',()=>restore());
showMap('');
restore(true);
