// Exercise the paper filters behind every cell, including zero cells and overlaps.
(()=>{
    let n=0;
    const check=(ok,label)=>{n++;if(!ok)throw Error(label+' '+location.hash)};
    const open=hash=>{history.replaceState(null,'',hash);restore(true)};
    const set=(id,v)=>{
        const field=el('ev-'+id);
        if (typeof v==='boolean') field.checked=v;
        else field.value=v;
        field.dispatchEvent(new Event('change',{bubbles:true}));
    };
    const ids=items=>items.map(p=>p.id).sort().join();
    const assertCells=()=>{
        const axis=el('ev-axis').value;
        const rows=[...document.querySelectorAll('#ev-view tbody tr')];
        const keys=axis==='focus'?synthesis.groups.map(g=>g.key):axis==='area'?categories.map(c=>c.id):
            [...new Set(papers.map(p=>p.task))].sort().filter(x=>!el('ev-task').value||el('ev-task').value===x);
        check(rows.length===keys.length+1,'group count');
        const scope=papers.filter(p=>(!el('ev-system').value||p.system===el('ev-system').value) &&
            (!el('ev-task').value||p.task===el('ev-task').value) && (!el('ev-open').checked||p.license) &&
            (!el('ev-code').checked||p.assets.code) && (!el('ev-real').checked||p.hardware) &&
            (!el('ev-guarantee').checked||p.conditions));
        rows.forEach((row,i)=>{
            const subset=scope.filter(p=>!keys[i]||(axis==='area'?p.categories[0]:axis==='task'?p.task:focusKey.get(p.stage))===keys[i]);
            row.querySelectorAll('td').forEach((td,j)=>{
                const k=synthesis.columns[j][0];
                const expected=subset.filter(p=>k==='Total'||(k==='Hardware'?p.hardware:k==='Context'?
                    ['Survey','Perspective','Infrastructure'].includes(p.evidence):p.evidence===k));
                const a=td.querySelector('a');
                check(!!a===!!expected.length,'drilldown availability');
                const pct=td.querySelector('.ev-pct');
                if (k!=='Total' && subset.length)
                    check(pct.textContent===Math.round(expected.length*100/subset.length)+'%','row percent');
                if (!a) return;
                check(+a.textContent===expected.length,'cell counts');
                const params=new URLSearchParams(a.hash.split('?')[1]);
                for (const key of controls) {
                    if (isCheck(key)) el(key).checked=params.get(key)==='1';
                    else el(key).value=params.get(key)||defaults[key];
                }
                limit=papers.length;
                showPapers();
                const result=[...document.querySelectorAll('#results h3 button')].map(b=>b.dataset.id).sort();
                check(result.join()===ids(expected),'drilldown paper ids');
            });
        });
        check(document.documentElement.scrollWidth<=innerWidth,'matrix width');
    };
    open('#research?topic=matrix&axis=unknown&require=constructor&lang=zh');
    check(el('ev-axis').value==='focus','fallback');
    for (const axis of ['area','task']) {
        set('axis',axis);
        assertCells();
    }
    set('real',true);
    set('guarantee',true);
    set('open',true);
    set('code',true);
    const triple=papers.filter(p=>p.hardware&&p.conditions&&p.license&&p.assets.code);
    check(+document.querySelector('.ev-chain a').textContent===triple.length,'intersection');
    assertCells();
    set('system',triple[0].system);
    set('task',triple[0].task);
    const link=el('matrixLink').textContent.split('#')[1];
    open('#'+link);
    check(el('ev-system').value===triple[0].system && el('ev-task').value===triple[0].task &&
        el('ev-real').checked && el('ev-open').checked && el('ev-code').checked && el('ev-guarantee').checked,'shared state');
    assertCells();
    set('system','Data or video');
    check(!!document.querySelector('.ev-empty')&&!el('ev-records'),'empty state');
    el('ev-reset').click();
    check(+document.querySelector('.ev-chain a').textContent===papers.length,'reset');
    document.querySelector('.ev-chain div:last-child a').click();
    check(parseInt(el('count').textContent,10)===triple.length,'three-way drilldown');
    open('#papers?compare=2503.03480,2605.12386,2104.14030&lang=zh');
    check(!!el('ev-lang') && !!el('ev-report'),'analysis available');
    check(document.querySelector('.ev-section').querySelectorAll('li').length===3,'all three pairs');
    check(el('detail').textContent.includes('SafeVLA × SafeManip · 违规变少'),'specific pair scope');
    el('ev-lang').click();
    check(el('detail').textContent.includes('violations per trigger')&&!el('pairLink').textContent.includes('lang=zh'),'language');
    open('#papers?compare=2104.14030,2403.08185&lang=zh');
    check(el('detail').textContent.includes('统计保证的覆盖假设') &&
        picks.every(id=>el('detail').textContent.includes(byId.get(id).audit[1])),'assumption questions');
    check(el('modal').scrollWidth<=el('modal').clientWidth+1,'analysis width');
    return innerWidth+' '+n+' evidence checks passed';
})()
