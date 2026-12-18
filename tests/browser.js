// Run in a fresh preview's browser console. No network or clipboard access.
(()=>{
    if(el('modal').open) throw Error('Close the dialog before testing');
    const start=location.href, offset=scrollY;
    const errors=[];
    let assertions=0;
    function check(value,msg) {
        assertions++;
        if (!value) errors.push(msg);
    }
    function count(predicate,msg) {
        check(parseInt(el('count').textContent,10)===papers.filter(predicate).length,msg);
    }
    function set(k,v) {
        el(k)[isCheck(k)?'checked':'value']=v;
        showPapers();
    }
    try {
        history.replaceState(null,'','#papers');
        restore();
        count(()=>true,'all');
        for(const k of ['area','method','task','system','evidence']) {
            for (const {value} of [...el(k).options].slice(1)) {
                set(k,value);
                count(p=>k==='area'?p.categories.includes(+value):k==='evidence' && value==='Context'?
                    ['Survey','Perspective','Infrastructure'].includes(p.evidence):k==='method'?p.methods.includes(value):p[k]===value,k+value);
            }
            set(k,'');
        }
        for (let mask=0;mask<16;mask++) {
            ['open','real','featured','guarantee'].forEach((k,i)=>el(k).checked=!!(mask&(1<<i)));
            showPapers();
            count(p=>['license','hardware','reading','conditions'].every((k,i)=>!(mask&(1<<i))||p[k]),'mask'+mask);
        }
        restore();
        for(const basis of ['published','posted']) {
            el('basis').value=basis;
            updateYears('');
            for(const {value} of [...el('year').options]) {
                set('year',value);
                count(p=>basis==='published'?p.publication&&String(p.publication.year).startsWith(value):p.posted.startsWith(value),'year '+value);
            }
            set('year','');
        }
        for(const b of document.querySelectorAll('[data-view]')) {
            b.click();
            for (const a of document.querySelectorAll('[data-area]')) {
                if (+a.querySelector('b').textContent===0) {
                    check(!a.hasAttribute('href') && a.getAttribute('aria-disabled')==='true','empty area');
                    continue;
                }
                history.replaceState(null,'',a.hash);
                restore();
                check(+a.querySelector('b').textContent===parseInt(el('count').textContent,10),'map '+a.hash);
            }
        }
        document.querySelector('[data-view]').click();
        for (const a of document.querySelectorAll('[data-path]')) {
            history.replaceState(null,'',a.hash);
            restore(true);
            check(parseInt(el('count').textContent,10)>0 && !!el('pair'),'path '+a.hash);
            const pair=el('pair').dataset.pair.split(',');
            while (!el('more').hidden) el('more').click();
            check(pair.every(id=>document.querySelector('[data-pick="'+id+'"]')),'pair in results '+a.hash);
            comparison(pair);
            check(el('batch').textContent===pair.map(i=>byId.get(i).bib).join('\n\n'),'batch '+a.hash);
            check(el('modal').scrollWidth<=el('modal').clientWidth+1,'comparison width '+a.hash);
            el('modal').close();
        }
        history.replaceState(null,'','#papers');
        restore();
        for(const [a,b] of [['HRI','人机交互'],['HRC','人机协作'],['MPC','模型预测控制'],['CBF','控制屏障函数']]) {
            set('query',a);
            const n=parseInt(el('count').textContent,10);
            set('query',b);
            check(n>0&&n===parseInt(el('count').textContent,10),a);
        }
        set('query','HRI');
        check(!document.querySelector('#results [data-id="2410.04640"]'),'HRI in Christopher');
        set('query','no_result_987654');
        check(el('again') && el('more').hidden,'empty');
        set('query','');
        set('code',true);
        set('real',true);
        count(p=>p.hardware&&p.assets.code,'code and hardware');
        set('real',false);
        set('code',false);
        set('action',true);
        count(p=>['Action filtering','Controller takeover'].includes(p.stage),'action filtering');
        set('action',false);
        while (!el('more').hidden && el('results').childElementCount<papers.length) el('more').click();
        const buttons=document.querySelectorAll('.entry h3 button');
        check(buttons.length===papers.length,'pagination');
        check(document.documentElement.scrollWidth<=innerWidth,'width');
        for (const button of buttons) {
            const p=papers.find(paper=>paper.id===button.dataset.id);
            for (const value of [p.id,p.title,p.publication?.doi,p.authors[0]].filter(Boolean)) {
                check(searchTerms(value).every(test=>test(searchable.get(p.id))),'search '+value);
            }
            showDetail(p);
            check(el('modal').open && el('modal-title').textContent===p.title,p.id+' title');
            check(el('bib').textContent===p.bib && (el('published-bib')?.textContent||null)===p.publishedBib,p.id+' BibTeX');
            check(document.querySelector('#detail a').href===p.paper && el('detail').textContent.includes(p.locator),p.id+' source');
            check(el('modal').scrollWidth<=el('modal').clientWidth+1,p.id+' width');
            check(el('anchor').textContent===(location.protocol==='file:'?'':location.href.split('#')[0])+'#papers?paper='+p.id,p.id+' share');
            el('modal').close();
        }
        for(const {value} of [...el('kind').options]) {
            el('kind').value=value;
            showResources();
            check(el('tools').children.length===resources.filter(r=>!value||r.kind===value).length,'resources '+value);
        }
        el('zh').click();
        check(el('modal-title').textContent==='中文导读','zh');
        el('close').click();
    } finally {
        history.replaceState(null,'',start);
        restore(true);
        scrollTo(0,offset);
    }
    if(errors.length) throw Error(errors.join(', '));
    return [location.protocol,innerWidth,papers.length,assertions,'passed'].join(' ');
})()
