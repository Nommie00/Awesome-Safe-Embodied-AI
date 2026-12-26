'use strict';
const el = id => document.getElementById(id);
const {papers, categories, resources, aliases, paths, synthesis, matrix, benchmarks, discovery, questions:topicIdeas} = JSON.parse(el('catalog').textContent);
const focusKey = new Map();
for (const group of synthesis.groups) {
    el('focus').add(new Option(group.name[0],group.key));
    for (const stage of group.stages) focusKey.set(stage,group.key);
}
const byId = new Map(papers.map(p=>[p.id,p]));
const offline = !/^https?:$/.test(location.protocol);
const share = hash => offline ? hash : new URL(hash,location.href).href;
const statusOf = p => p.publication ? 'Published '+p.publication.year :
    p.versionCheck ? 'Preprint · venue unverified' : 'Publication unverified';
let picks = [];
const cat = n => categories[n-1];
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link = (url, label) => `<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(label)} ↗</a>`;
const trigger = (p, label) => `<button data-id="${p.id}">${esc(label)}</button>`;
const names = p => p.authors.length > 3 ? p.authors.slice(0,3).join(', ') + ' et al.' : p.authors.join(', ');
const meta = p => `<div class="meta">arXiv ${p.posted.slice(0,4)}${p.publication ? ` · Published ${p.publication.year}` : ''} · ${esc(cat(p.categories[0]).short)}
    <span>${[p.evidence,p.hardware && 'Hardware',p.simulation && 'Simulation',p.license ? 'Open source' : p.assets.code && 'Code'].filter(Boolean).join(' · ')}</span></div>`;

const flags = {featured:'reading',real:'hardware',open:'license',guarantee:'conditions'};
const controls = ['query','area','basis','year','focus','method','task','system','evidence',...Object.keys(flags),'code','action','primary','order','kind'];
const defaults = Object.fromEntries(controls.map(k=>[k,el(k).value]));
const isCheck = k => el(k).type==='checkbox';
const published = () => el('basis').value==='published';
const dateKey = p => published() ? String(p.publication?.year || '') : p.posted;
const fmt = s => s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const synonyms = aliases.map(group=>group.map(fmt));
const searchable = new Map(papers.map(p=>{
    const values = [p.id,p.title,...p.authors,...p.tags,p.summary,p.venue,p.platform,p.task,p.system,
        ...p.methods,p.stage,p.conditions,p.evidence,p.publication?.title,...(p.publication?.authors || []),p.publication?.doi,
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
        (!el('focus').value || focusKey.get(p.stage)===el('focus').value) &&
        (!el('evidence').value || inEvidence(p,el('evidence').value)) &&
        ['task','system'].every(k=>!el(k).value || p[k]===el(k).value) &&
        Object.entries(flags).every(([id,key])=>!el(id).checked || p[key]) &&
        (!el('code').checked || p.assets.code) &&
        (!el('action').checked || ['Action filtering','Controller takeover'].includes(p.stage)) &&
        terms.every(test=>test(searchable.get(p.id))));
    const order = el('order').value;
    matches.sort((a,b)=>order==='az' ? a.title.localeCompare(b.title,'en') :
        dateKey(a).localeCompare(dateKey(b))*(order==='old' ? 1 : -1));
    el('scope').innerHTML = area ? `<h3>${esc(cat(area).name)}</h3><p>${esc(cat(area).question)}</p>` : '';
    const params=filterParams();
    const path=paths.find(d=>d.filters===String(params));
    if (path) el('scope').innerHTML=`<h3>${esc(path.question)}</h3><p>${esc(path.hint)}</p>
        <button id="pair" class="textlink" data-pair="${path.examples.join(',')}">Compare ${path.examples.map(i=>esc(byId.get(i).tags[0])).join(' &amp; ')} →</button>`;
    el('active').innerHTML=[...params.keys()].map(k=>{
        const f=el(k);
        const label=isCheck(k)?f.parentNode.textContent.trim():f.selectedOptions?.[0].textContent || f.value;
        return `<button class="outline" data-drop="${k}" aria-label="Remove ${esc(label)}">${esc(label)} ×</button>`;
    }).join('');
    el('filtersLink').textContent=share('#papers'+(params.size?'?'+params:''));
    el('filtersLink').hidden=true;
    el('copyFilters').nextElementSibling.textContent='';
    el('count').textContent = `${matches.length} of ${papers.length} papers`;
    el('results').innerHTML = matches.slice(0,limit).map(p => `<article class="entry">
        <div>${meta(p)}<h3>${trigger(p,p.title)}</h3>
        <p class="author">${esc(names(p))} · ${esc(p.venue || statusOf(p))}</p>
        <p><b>${esc(p.stage)}</b> · ${esc(p.summary)}</p></div>
        <aside>${link(p.paper,'Paper')}${p.assets.code ? link(p.assets.code,'Code') : ''}
        ${trigger(p,p.reading ? 'Read note →' : 'Details →')}${pickButton(p)}</aside></article>`).join('') ||
        '<div id="empty"><strong>No matching papers.</strong> Remove one filter above or <button class="textlink" id="again">reset the search</button>. Selected papers stay in your comparison.</div>';
    syncPicks();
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
    el('modal').classList.remove('wide');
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
    const anchor='#papers?paper='+p.id;
    openDialog(`${meta(p)}<h2 id="modal-title">${esc(p.title)}</h2><p class="author">${esc(p.authors.join(', '))}</p>
        <p>arXiv · ${p.posted} &nbsp; / &nbsp; ${esc(p.venue || statusOf(p))}</p>
        <div class="links">${fields.filter(([,u])=>u).map(([k,u])=>link(u,k)).join('')}</div>
        <button class="textlink" data-copy="anchor">${offline?'Copy offline anchor':'Copy paper link'}</button> <span role="status"></span>
        <code hidden id="anchor">${esc(share(anchor))}</code>
        ${pickButton(p)}
        <p><strong>${esc(p.stage)}</strong> · ${esc(p.summary)}</p>
        ${p.limit?`<p><strong>Limits.</strong> ${esc(p.limit)}</p>`:''}
        ${p.versionCheck?`<p class="condition"><strong>Preprint ${p.revision.version} · checked ${p.versionCheck.checked}</strong><br>${esc(p.versionCheck.note)} ${p.versionCheck.forum?link(p.versionCheck.forum,'OpenReview'):''}</p>`:''}
        ${d ? `<section><h3>${esc(d.question)}</h3>${[['Problem',d.problem],['Method',d.method],['Findings',d.results],['Limits',d.limits]].map(([key,value])=>`<p><strong>${key}.</strong> ${esc(value)}</p>`).join('')}</section>` : ''}
        ${p.conditions ? `<p class="condition"><strong>${p.evidence} guarantee.</strong> ${esc(p.conditions)}</p>` : ''}
        ${p.audit ? `<p><strong>Question for the hardware trial</strong><br>${esc(p.audit[0])}<br><span lang="zh-CN">${esc(p.audit[1])}</span></p>` : ''}
        <section><h3>Evidence record</h3>
        <p>${link(p.assets['full text']||p.paper,'Source')} · ${esc(p.locator)}</p>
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
        if (n) a.href='#papers?area='+a.dataset.area+'&primary=1'+(view?'&'+view+'=1':'');
        else a.removeAttribute('href');
        a.setAttribute('aria-disabled',String(!n));
    });
}
const parts=()=>location.hash.slice(1).split('?');
const pickButton=p=>`<button class="outline pick" data-pick="${p.id}" aria-label="Compare ${esc(p.title)}">+ Compare</button>`;
const short=p=>p.tags[0].length<22?p.tags[0]:p.authors[0].split(' ').at(-1)+' '+p.posted.slice(0,4);
function syncPicks() {
    const n=picks.length;
    el('basket').hidden=!n;
    el('compare').disabled=n<2;
    el('pickedCount').textContent=n===1?'Pick one more':n+' of 3';
    el('picks').innerHTML=picks.map(id=>`<button title="${esc(byId.get(id).title)}"
        aria-label="Remove ${esc(byId.get(id).title)}" data-remove="${id}">${esc(short(byId.get(id)))} ×</button>`).join('');
    document.querySelectorAll('[data-pick]').forEach(b=>{
        const on=picks.includes(b.dataset.pick);
        b.disabled=!on && n===3;
        b.setAttribute('aria-pressed',String(on));
        b.textContent=on?'✓ Selected':b.disabled?'3 selected':'+ Compare';
    });
    if (el('pair')) el('pair').hidden=!!n;
    document.querySelectorAll('#essay [data-pair]').forEach(b=>b.disabled=!!n);
}
function comparison(ids) {
    const list=ids.map(id=>byId.get(id));
    const t=(en,zh)=>comparisonLang?zh:en;
    const unknown=t('Unverified','未核实');
    const rows=[
        [t('Task','任务'),p=>esc(p.task)],
        [t('Intervention / focus','干预环节'),p=>esc(p.stage)],
        [t('Platform','实验平台'),p=>esc(p.platform||unknown)],
        [t('Simulation','仿真'),p=>p.simulation?t('Reported','已报告'):unknown],
        [t('Hardware','真机'),p=>p.hardware?t('Reported','已报告'):unknown],
        [t('Safety evidence','安全证据'),p=>`<b>${p.evidence}</b> · ${esc(p.summary)}`],
        [t('Guarantee & assumptions','保证与前提'),p=>esc(p.conditions||t('Guarantee unverified','保证未核实'))],
        [t('Limits','局限'),p=>esc(p.reading?.limits||p.limit||unknown)],
        [t('Code & license','代码与许可'),p=>p.assets.code?link(p.assets.code,'Code')+' · '+esc(p.license||t('License unverified','许可未核实')):unknown],
        [t('Source','原文定位'),p=>link(p.assets['full text']||p.paper,t('Paper','论文'))+' · '+esc(p.locator)],
        [t('Publication','发表情况'),p=>p.publication?link(p.record,p.venue)+' · '+statusOf(p):esc(p.venue||statusOf(p))]
    ];
    const anchor=share('#papers?compare='+ids.join(',')+(comparisonLang?'&lang=zh':''));
    openDialog(`<div class="compare-head"><div><div class="label">Evidence review &nbsp; / &nbsp; ${list.length} papers</div>
        <h2 id="modal-title">${t('Paper comparison','论文对比')}</h2></div>
        <div><button class="textlink" data-copy="pairLink">${offline?t('Copy offline anchor','复制离线锚点'):t('Copy comparison link','复制对比链接')}</button>
        <span role="status"></span></div></div><code hidden id="pairLink">${esc(anchor)}</code>
        ${evidenceView.panel(list,comparisonLang)}
        <p>${t('Trials and guarantees can cover different systems. Unverified fields indicate gaps in this index.','实验和保证可能针对不同系统。未核实仅表示本库记录不完整。')}</p>
        <div class="matrix" role="table" aria-label="Evidence comparison" style="--n:${list.length}">
        <div role="row" class="titles"><div role="columnheader">${t('Paper','论文')}</div>${list.map((p,i)=>`<div role="columnheader">
        <span class="label">${i+1} &nbsp; ${esc(short(p))} · arXiv ${p.posted.slice(0,4)}</span><strong>${esc(p.title)}</strong>
        <button class="textlink" aria-label="Remove ${esc(p.title)}" data-remove="${p.id}">${t('Remove','移除')} ×</button></div>`).join('')}</div>
        ${rows.map(([name,format])=>`<div role="row"><div role="rowheader">${name}</div>${list.map((p,i)=>`<div role="cell"><span class="mobileKey" aria-hidden="true">${i+1} · ${esc(short(p))}</span>${format(p)}</div>`).join('')}</div>`).join('')}</div>
        <details><summary>Export all ${list.length} arXiv citations</summary>${citation('batch','arXiv BibTeX',list.map(p=>p.bib).join('\n\n'))}</details>`);
    el('modal').classList.add('wide');
    el('ev-ideas').onclick=()=>gaps.open(!!comparisonLang,'',ids);
    el('ev-report').onclick=()=>evidenceView.exportReport(list,comparisonLang,anchor);
    el('ev-lang').onclick=()=>{
        comparisonLang=1-comparisonLang;
        comparison(ids);
        save(parts()[0],'',false,true);
        el('ev-lang').focus({preventScroll:true});
    };
}
function filterParams() {
    const params=new URLSearchParams();
    for (const k of controls) {
        if (k==='kind') continue;
        if (isCheck(k)) {
            if (el(k).checked) params.set(k,'1');
        } else if (el(k).value!==defaults[k]) params.set(k,el(k).value);
    }
    return params;
}
function remember() {
    history.replaceState({...history.state,y:scrollY},'');
}
function save(section, paper='', push=false, compare=false) {
    if (push) remember();
    const params=section==='novelty'?new URLSearchParams():filterParams();
    if (section==='novelty') novelty.params(params);
    if (section==='gaps') gaps.params(params);
    if (section==='daily') daily.params(params);
    if (section==='benchmarks') boards.params(params);
    if (section==='research') {
        params.set('topic',topic);
        if (topic==='matrix') evidenceView.store(params);
        if (language) params.set('lang','zh');
    }
    if (section==='papers' && comparisonLang) params.set('lang','zh');
    if (compare && section!=='papers') params.set('analysis',comparisonLang?'zh':'en');
    if (section!=='novelty' && el('kind').value) params.set('kind',el('kind').value);
    if (section!=='novelty' && limit>8) params.set('limit',limit);
    if (picks.length) params.set(compare?'compare':'pick',picks.join(','));
    if (paper) params.set('paper',paper);
    const hash='#'+(section||'top')+(params.size?'?'+params:'');
    const modal=(compare||!!paper) && (push||history.state?.modal);
    history[push?'pushState':'replaceState']({modal,y:scrollY},'',hash);
}
function restore(initial=false, keepSelection=false) {
    const [section,query]=parts();
    const params=new URLSearchParams(query);
    if (section==='gaps') gaps.restore(params);
    if (section==='novelty') novelty.restore(params);
    if (section==='daily') daily.restore(params);
    if (section==='benchmarks') boards.restore(params);
    const p=byId.get(params.get('paper'));
    if (section==='research') {
        const key=params.get('topic') || synthesis.cases[0].key;
        const lang=Number(params.get('lang')==='zh');
        if (key==='matrix') evidenceView.read(params);
        if (key==='matrix' || topic!==key || language!==lang) showResearch(key,lang);
        comparisonLang=lang;
    }
    if (section==='papers') comparisonLang=Number(params.get('lang')==='zh');
    if (params.has('compare') && params.has('analysis')) comparisonLang=Number(params.get('analysis')==='zh');
    const wasOpen=el('modal').open;
    if (wasOpen) el('modal').close();
    const comparing=params.has('compare');
    if (comparing || (initial && !keepSelection)) {
        picks=[...new Set((params.get(comparing?'compare':'pick')||'').split(',').filter(id=>byId.has(id)))].slice(0,3);
    }
    // Keep the invoking element in place on the return from a dialog.
    if (!wasOpen || initial || comparing || p) {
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
    if (history.state?.y!=null) scrollTo(0,history.state.y);
    else if (section) el(section)?.scrollIntoView();
    if (p) showDetail(p);
    else if (comparing && picks.length>=2) comparison(picks);
    else if (section==='novelty' || (!initial && !keepSelection && (picks.length || params.has('pick')))) save(section);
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
function startSearch(hash) {
    if (el('modal').open) el('modal').close();
    remember();
    history.pushState(null,'',hash);
    restore(true,true);
    save('papers');
    el('query').focus({preventScroll:true});
    el('papers').scrollIntoView();
    remember();
}
function compare() {
    save(parts()[0]||'papers','',true,true);
    comparison(picks);
}
function togglePick(id,button) {
    if (picks.includes(id)) picks=picks.filter(i=>i!==id);
    else if (picks.length<3) picks.push(id);
    syncPicks();
    if (el('modal').open && el('modal').classList.contains('wide')) {
        if (picks.length<2) return closeDialog();
        comparison(picks);
        el('close').focus();
        save(parts()[0],'',false,true);
    } else {
        save(parts()[0],new URLSearchParams(parts()[1]).get('paper'));
        if (button.dataset.remove) {
            const next=el('picks').firstElementChild || document.querySelector(`[data-pick="${id}"]`) || el('query');
            next.focus({preventScroll:true});
        }
    }
}
el('paths').innerHTML=paths.map(d=>`<a href="#papers?${esc(d.filters)}" data-path>
    <span class="label">${esc(d.label)} ↘</span>${esc(d.question)}</a>`).join('');
el('quick').onsubmit=e=>{
    e.preventDefault();
    const query=el('term').value.trim();
    if(el('quick-daily').checked){
        daily.restore(new URLSearchParams(),query);
        save('daily','',true);
        el('daily').scrollIntoView();
        el('daily-search').focus({preventScroll:true});
        remember();
        return;
    }
    startSearch('#papers?'+new URLSearchParams({query}));
};
el('compare').onclick=compare;
el('expand').onclick=()=>{
    const on=el('expand').getAttribute('aria-expanded')!=='true';
    el('expand').setAttribute('aria-expanded',String(on));
    el('expand').textContent=on?'Fewer filters ↑':'More filters ↓';
};
el('clearPicks').onclick=()=>{
    picks=[];
    syncPicks();
    save(parts()[0]);
    el('query').focus({preventScroll:true});
};
el('modal').oncancel=e=>{e.preventDefault();closeDialog()};
el('close').onclick=closeDialog;
el('zh').onclick=()=>{
    openDialog(el('intro').innerHTML);
    el('open-daily').onclick=()=>{
        el('modal').close();
        daily.restore(new URLSearchParams('lang=zh'));
        save('daily','',true);
        el('daily').scrollIntoView();
        el('daily-search').focus({preventScroll:true});
        remember();
    };
    el('open-citation').onclick=()=>{
        el('modal').close();
        save('citation','',true);
        el('citation').scrollIntoView();
        el('citation').querySelector('button').focus({preventScroll:true});
        remember();
    };
    el('open-boards').onclick=()=>{
        el('modal').close();
        boards.restore(new URLSearchParams('lang=zh'));
        save('benchmarks','',true);
        el('benchmarks').scrollIntoView();
        el('bench-term').focus({preventScroll:true});
        remember();
    };
    el('open-plan').onclick=()=>{
        el('modal').close();
        planner.open(true);
        el('planner').querySelector('[aria-pressed=true]').focus({preventScroll:true});
    };
    el('open-novelty').onclick=()=>novelty.start(true);
    el('open-gaps').onclick=()=>gaps.open(true);
    el('open-matrix').onclick=()=>{
        showResearch('matrix',1);
        el('open-research').click();
    };
    el('open-research').onclick=()=>{
        el('modal').close();
        remember();
        showResearch(topic,1);
        save('research','',true);
        el('language').focus({preventScroll:true});
        el('research').scrollIntoView();
        remember();
    };
    el('zh-paths').innerHTML=paths.map(d=>`<p><a class="textlink" data-path href="#papers?${esc(d.filters)}">${esc(d.zh)} ↘</a></p>`).join('');
};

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
    const id=target.dataset.pick || target.dataset.remove;
    if (id) return togglePick(id,target);
    if (target.dataset.pair) {
        picks=target.dataset.pair.split(',');
        syncPicks();
        el('compare').focus({preventScroll:true});
        return compare();
    }
    const drop=target.dataset.drop;
    if (drop) {
        if (isCheck(drop)) el(drop).checked=false;
        else el(drop).value=defaults[drop];
        if (drop==='basis') updateYears('');
        filter();
        (el(drop).offsetWidth ? el(drop) : el('expand')).focus();
        return;
    }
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
    if (a && !a.hasAttribute('data-gap-compare') && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
        event.preventDefault();
        const section=a.hash.slice(1).split('?')[0];
        if (a.hasAttribute('data-matrix')) showResearch('matrix',0);
        if (a.hasAttribute('data-area') || a.hasAttribute('data-path') || a.hasAttribute('data-cell')) {
            startSearch(a.hash);
            if (a.hasAttribute('data-area') && el('area').offsetWidth) el('area').focus({preventScroll:true});
        } else {
            save(section,'',true);
            if (section==='papers') el('query').focus({preventScroll:true});
        }
        el(section).scrollIntoView();
        remember();
    }
});
history.scrollRestoration='manual';
window.addEventListener('popstate',()=>restore());
window.addEventListener('pagehide',remember);
showMap('');
