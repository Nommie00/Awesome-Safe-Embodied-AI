// Run in a fresh preview. Restore its initial state on completion.
(()=>{
    const start=location.href, y=scrollY;
    let n=0;
    const check=(ok,msg)=>{n++; if(!ok) throw Error(msg+' '+location.hash)};
    const deep=hash=>{history.replaceState(null,'',hash);restore(true)};
    const click=q=>document.querySelector(q).click();
    const fit=()=>check(document.documentElement.scrollWidth<=innerWidth,'width');
    try {
        deep('#research?topic=unknown');
        check(topic===synthesis.cases[0].key,'bad topic');
        for(const lang of [0,1]) {
            if (lang!==language) el('language').click();
            for (const c of synthesis.cases) {
                click('[data-topic='+c.key+']');
                check(el('essay').innerText.includes(c.title[lang]),'translation');
                fit();
                const url=location.hash;
                deep('#research?topic=trials');
                deep(url);
                check(language===lang && topic===c.key,'restore');
                click('#essay [data-pair]');
                check(el('modal').open && picks.join()===c.steps.map(s=>s[0]).join(),'trio');
                check(el('modal').scrollWidth<=el('modal').clientWidth+1,'compare width');
                deep(url);
                click('#essay [data-id]');
                check(el('modal-title').textContent===byId.get(c.steps[0][0]).title,'source');
                deep(url);
            }
            click('[data-topic=trials]');
            fit();
            const cards=document.querySelectorAll('.trial');
            check(cards.length===papers.filter(p=>p.hardware&&p.conditions).length,'audits');
            for (const article of cards) {
                const p=byId.get(article.querySelector('button').dataset.id);
                check(article.innerText.includes(p.audit[lang]),'question');
            }
            click('[data-topic=matrix]');
            fit();
            deep('#research?topic=matrix&lang='+(lang?'zh':'en'));
            const rows=document.querySelectorAll('#essay tbody tr');
            check(rows.length===synthesis.groups.length+1,'matrix rows');
            rows.forEach((row,i)=>{
                const group=synthesis.groups[i];
                row.querySelectorAll('td').forEach((td,j)=>{
                    const col=synthesis.columns[j][0];
                    const ids=papers.filter(p=>(!group || group.stages.includes(p.stage)) &&
                        (col==='Total' || (col==='Hardware'?p.hardware:col==='Context'?
                            ['Infrastructure','Survey','Perspective'].includes(p.evidence):p.evidence===col)))
                        .map(p=>p.id).sort();
                    const a=td.querySelector('a');
                    check(!!ids.length===!!a,'link or zero');
                    if (!a) return;
                    check(+a.textContent===ids.length,'count');
                    // Avoid browser throttling from hundreds of synchronous History API calls.
                    const params=new URLSearchParams(a.hash.split('?')[1]);
                    el('focus').value=params.get('focus')||'';
                    el('real').checked=params.has('real');
                    el('evidence').value=params.get('evidence')||'';
                    limit=papers.length;
                    showPapers();
                    const shown=[...document.querySelectorAll('#results h3 button')].map(b=>b.dataset.id).sort();
                    check(ids.join()===shown.join(),'paper set');
                });
            });
            click('#essay td a');
            check(parts()[0]==='papers' && !!el('focus').value,'matrix action');
            deep('#research?topic=trials');
            click('#essay [data-cell]');
            check(parseInt(el('count').textContent,10)===audited.length,'trials filter');
        }
        el('zh').click();
        el('open-research').click();
        check(language===1 && !el('modal').open && parts()[0]==='research','Chinese shortcut');
        fit();
        return [location.protocol,innerWidth,n,'synthesis checks passed'].join(' ');
    } finally {
        deep(start);
        scrollTo(0,y);
    }
})()
