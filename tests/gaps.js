(()=>{
    let n=0;
    const test=(pass,message)=>{n++;if(!pass)throw Error(message+' '+location.hash)};
    const deep=hash=>{history.replaceState(null,'',hash);restore(true)};
    const select=(key,v)=>{
        const e=el('gap-'+key);
        e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}));
    };
    const choices=()=>[...document.querySelectorAll('.gap-list [data-idea]')];
    const active=()=>document.querySelector('.gap-list [aria-pressed=true]')?.dataset.idea;
    const scope=papers.filter(p=>!['Survey','Perspective','Infrastructure'].includes(p.evidence));
    const fit=()=>test(document.documentElement.scrollWidth<=innerWidth,'page overflow');
    deep('#gaps?lang=zh&idea=bad&source=constructor&from=unknown&resource=bogus');
    test(active()===topicIdeas[0].key,'fallback');
    fit();
    const pairs=choices().map(b=>b.dataset.idea).filter(k=>k.startsWith('pair-'));
    test(pairs.length>0,'paired recommendation');
    const numbers=[...document.querySelectorAll('.gap-signals strong')].map(e=>e.textContent);
    for(const [i,[base,key]] of [['simulation','hardware'],['conditions','hardware'],['hardware','license']].entries()){
        const rows=scope.filter(p=>p[base]);
        test(numbers[i]===rows.filter(p=>!p[key]).length+' / '+rows.length,'coverage count');
        const box=document.querySelectorAll('.gap-signals details')[i];
        test(box.querySelectorAll('.gap-source').length===rows.length,'coverage sources');
        box.open=true;fit();box.open=false;
    }
    for(const k of pairs){
        const [,x,y]=k.split('-'),a=byId.get(x),b=byId.get(y);
        test(!a.hardware&&b.hardware&&a.task===b.task&&a.methods.some(m=>b.methods.includes(m)),'case alignment');
        test(a.simulation||a.conditions&&b.conditions,'evidence basis');
    }
    select('kind','paired');
    test(choices().length===pairs.length,'source filter');
    document.querySelector('.gap-signals [data-idea]').click();
    test(document.querySelectorAll('.gap-ref').length===2,'open signal');
    const hash=el('gap-link').textContent.split('#')[1],key=active();
    deep('#'+hash);
    test(active()===key,'pair link');
    el('gap-lang').click();
    test(active()===key&&el('gaps').lang==='en','language');
    el('gap-reset').click();
    select('task','Manipulation');
    select('mode','logs');
    test(active()==='warning'&&choices().length===1,'task + mode');
    select('method','Contact control');
    test(!!document.querySelector('.gap-empty')&&!el('gap-use'),'empty result');
    el('gap-reset').click();
    for(const q of topicIdeas){
        deep('#gaps?lang=zh&idea='+q.key);
        test(el('gap-detail').innerText.includes(q.question[1]),'topic');
        test(q.ids.join()===Array.from(document.querySelectorAll('.gap-ref [data-id]'),b=>b.dataset.id).join(),'refs');
        test(el('gap-detail').innerText.includes(q.reject[1]),'counter evidence');
        fit();
    }
    deep('#research?topic=matrix&mTask=Manipulation&lang=zh');
    el('ev-gaps').click();
    test(el('gap-task').value==='Manipulation'&&el('gaps').lang==='zh-CN','matrix integration');
    deep('#papers?compare=2503.03480,2605.12386&lang=zh');
    el('ev-ideas').click();
    test(!el('modal').open&&active()==='exposure','comparison priority');
    test(el('gap-link').textContent.includes('from=2503.03480%2C2605.12386'),'source link');
    return innerWidth+' '+n+' gap checks passed';
})()
