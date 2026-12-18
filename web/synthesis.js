// The editorial text is shared with both Markdown guides.
let topic = synthesis.cases[0].key, language = 0;
const tr = (en,zh) => language ? zh : en;
const local = pair => esc(pair[language]);
const audited = papers.filter(p=>p.audit).sort((a,b)=>a.posted.localeCompare(b.posted));

function auditList() {
    return `<p>${local(synthesis.auditNote)}</p>
        <a class="textlink" data-cell href="#papers?real=1&amp;guarantee=1">${tr('Explore all matching trials','筛选这些真机论文')} (${audited.length}) ↘</a>
        ${audited.map(p=>`<article class="trial"><div>${trigger(p,p.tags[0])}<small>${esc(p.platform)}</small></div>
        <div><b>${local(p.audit)}</b><p lang="en">${esc(p.conditions)}</p><small>${esc(p.locator)}</small></div></article>`).join('')}`;
}

function essay(c) {
    const steps = c.steps.map(([id,en,zh])=>{
        const p = byId.get(id);
        return `<li><time>${p.posted}</time>${trigger(p,p.tags[0])}<p>${esc(tr(en,zh))}</p>
            <small lang="en">${esc(p.locator)}</small></li>`;
    }).join('');
    return `<h3>${local(c.title)}</h3><p class="gap">${local(c.gap)}</p>
        <ol>${steps}</ol>
        <button class="textlink" data-pair="${c.steps.map(s=>s[0]).join(',')}" ${picks.length?'disabled':''}>${tr('Compare the three papers','对比这三篇论文')} →</button>
        <span class="already">${tr('Clear your selection to load this trio.','请先清空已选论文，再载入本组。')}</span>
        <div class="design"><div><h4>${tr('Proposed test','实验设想')}</h4><p>${local(c.test)}</p></div>
        <div><h4>${tr('What would change the interpretation?','如何判断？')}</h4><p>${local(c.metric)}</p></div></div>
        <p class="example">${local(c.example)}</p><small>${local(synthesis.scope)}</small>`;
}

function showResearch(key,lang) {
    if (!['matrix','trials'].includes(key) && !synthesis.cases.some(c=>c.key===key))
        key = synthesis.cases[0].key;
    topic = key;
    language = lang;
    comparisonLang = lang;
    el('research').lang=tr('en','zh-CN');
    el('language').lang=tr('zh-CN','en');
    el('language').textContent=tr('中文研究导读','English');
    el('research-label').textContent=tr('Research synthesis','研究导读');
    el('research-title').textContent=tr('From a safety claim to a physical test','从安全主张到真机验证');
    if (key==='matrix') el('research-title').textContent=tr('Safety evidence matrix','安全证据矩阵');
    el('research-intro').textContent=key==='matrix'?tr(
        'Which guarantees reach hardware trials? Trace a count to the original papers and compare what each study tested.',
        '哪些带有条件保证的研究做了真机实验？从统计数字进入原文，核对每项研究实际验证了什么。'):synthesis.intro[lang];
    const topics = [...synthesis.cases, {key:'matrix',label:['Evidence matrix','安全证据矩阵']},
        {key:'trials',label:['Hardware checks','真机核查']}];
    el('topics').innerHTML=topics.map(t=>
        `<button aria-controls="essay" data-topic="${t.key}" aria-pressed="${key===t.key}">${local(t.label)}</button>`).join('');
    el('essay').innerHTML=key==='matrix'?evidenceView.render():key==='trials'?auditList():
        essay(synthesis.cases.find(c=>c.key===key));
}
el('topics').onclick=e=>{
    if (!e.target.dataset.topic) return;
    showResearch(e.target.dataset.topic,language);
    save('research');
    el('topics').querySelector('[aria-pressed=true]').focus({preventScroll:true});
};
el('language').onclick=()=>{
    showResearch(topic,1-language);
    save('research');
};
showResearch(topic,language);
restore(true);
