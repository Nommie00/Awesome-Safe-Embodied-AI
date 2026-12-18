// Only these public, read-only endpoints are contacted. No URL is read from a response.
const updates=(()=>{
    const base='https://robotwin-platform.github.io/data/';
    const feeds={
        robotwin:[base+'robotwin_leaderboard.json'],
        dojo:[base+'robodojo_leaderboard.json',base+'robodojo_real_leaderboard.json'],
        safevla:['https://safevla.org/leaderboard.html'],
        robocasa:['https://robocasa.ai/leaderboard']
    };
    const day=86400000, prefix='aseai.scores.v1.', pref='aseai.autocheck';
    const states=new Map();
    const read=k=>{try{return localStorage.getItem(k);}catch{return null;}};
    function write(k,v){try{localStorage.setItem(k,v);return true;}catch{return false;}}
    let enabled=read(pref)!=='off', visible=false, paint=()=>{};
    function check(ok){if(!ok)throw Error('Unexpected leaderboard format');}
    function validDate(s){
        check(typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&
            new Date(s).toISOString().slice(0,10)===s&&Date.parse(s)<Date.now()+day);
        return s;
    }
    function score(n){
        check(Number.isFinite(n)&&n>=0&&n<=100);
        return n;
    }
    function validate(key,packet,previous){
        const source=benchmarks.find(b=>b.key===key);
        check(Number.isFinite(packet.at)&&packet.at>0&&packet.at<=Date.now()+60000);
        check(Array.isArray(packet.tables)&&packet.tables.length===source.tables.length);
        packet.tables.forEach(({date,rows},i)=>{
            const ref=source.tables[i];
            check(validDate(date)>=(previous?.tables[i].date||ref.date));
            check(Array.isArray(rows)&&rows.length===5);
            const seen=new Set();
            let prior=Infinity;
            for(const row of rows){
                check(Array.isArray(row)&&row.length===ref.cols.length+1);
                const name=row[0];
                check(typeof name==='string'&&name.trim()&&name.length<=120&&!/[\x00-\x1f<>]/.test(name)&&!seen.has(name));
                seen.add(name);
                row.slice(1).forEach(score);
                if(key==='robotwin')check(Math.abs(row[3]-(row[1]+row[2])/2)<0.0051);
                const rank=key==='robotwin'?row[3]:row[1];
                check(rank<=prior);
                prior=rank;
            }
        });
        return packet;
    }
    function parseJSON(raw,key,i){
        const {schema_version,board,entries,tasks}=JSON.parse(raw);
        const twin=key==='robotwin';
        check(schema_version==='1.0'&&board.id===(twin?'robotwin2':['robodojo-sim','robodojo-real'][i]));
        check(Array.isArray(entries)&&entries.length>=5);
        let rows;
        if(twin){
            check(tasks.length===50&&board.robot==='Aloha-AgileX'&&
                board.eval_protocol==='100 trials/task under demo_clean and demo_randomized');
            rows=entries.filter(e=>e.setting==='cotrain').map(e=>{
                const a=score(e.easy_mean),b=score(e.hard_mean);
                return [e.name,a,b,Math.round((a+b)*50+1e-7)/100];
            });
        }else{
            check(board.default_dimension==='average'&&board.metrics[0].id==='score'&&
                board.metrics[1].id==='sr'&&board.metrics[1].unit==='%');
            rows=entries.map(e=>[e.model,...e.average.map(score)]);
        }
        const col=twin?3:1;
        return {date:board.updated,rows:rows.sort((a,b)=>b[col]-a[col]).slice(0,5)};
    }
    function parseHTML(raw,key){
        // Template content stays inert. Only text and numeric cells leave this function.
        const fragment=document.createElement('template');
        fragment.innerHTML=raw;
        const doc=fragment.content;
        const str=node=>node.textContent.replace(/\s+/g,' ').trim();
        const safe=key==='safevla';
        let date,table;
        if(safe){
            const heading=Array.from(doc.querySelectorAll('h3')).find(h=>/LIBERO.*mean over four suites/i.test(str(h)));
            check(heading);
            table=heading.nextElementSibling.querySelector('table');
            const dd=Array.from(doc.querySelectorAll('dd')).find(x=>str(x).toLowerCase()==='last updated');
            date=str(dd.previousElementSibling);
        }else{
            check(str(doc).includes('50-task multi-task'));
            table=doc.querySelector('table.rc-lb-table');
            const [,m,d,y]=str(doc.querySelector('.rc-lb-updated')).match(/^Updated (\d{1,2})\/(\d{1,2})\/(\d{4})$/);
            date=y+'-'+m.padStart(2,'0')+'-'+d.padStart(2,'0');
        }
        const header=Array.from(table.tHead.rows[0].cells,str).join('|');
        check(header===(safe?'#|Model|Train|Safety ↑|SR ↑|SBU ↓|VSI ↓':
            'Rank|Model|Type|Submitter|Overall|Atomic-Seen|Composite-Seen|Composite-Unseen|Open Source'));
        const rows=Array.from(table.tBodies[0].rows).slice(0,5).map(tr=>{
            tr.querySelectorAll('.sr-rank').forEach(n=>n.remove());
            const c=Array.from(tr.cells,str);
            check(c.length===(safe?7:9));
            return [c[1],...c.slice(safe?3:4,safe?6:8).map((s,j)=>{
                const percent=safe||j>0;
                check((percent?/^\d+(\.\d+)?%$/:/^\d+(\.\d+)?$/).test(s));
                return score(parseFloat(s));
            })];
        });
        return {date,rows};
    }
    async function get(url,key,i,signal){
        const r=await fetch(url,{signal,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store'});
        check(r.status===200);
        const reader=r.body.getReader(),decoder=new TextDecoder('utf-8',{fatal:true});
        let bytes=0,text='';
        while(true){
            const {done,value}=await reader.read();
            if(done)break;
            bytes+=value.byteLength;
            check(bytes<=2500000);
            text+=decoder.decode(value,{stream:true});
        }
        text+=decoder.decode();
        return url.endsWith('.json')?parseJSON(text,key,i):parseHTML(text,key);
    }
    for(const key of Object.keys(feeds)){
        const state={packet:null,failed:false,busy:false,saved:true,retry:0};
        try{state.packet=validate(key,JSON.parse(read(prefix+key)));}catch{/* Use the embedded snapshot. */}
        states.set(key,state);
    }
    async function refresh(key,force=false){
        const s=states.get(key);
        if(s.busy||(!force&&(Date.now()<s.retry||Date.now()-(s.packet?.at||0)<day)))return;
        const controller=new AbortController();
        s.busy=true;s.controller=controller;paint(key);
        const timeout=setTimeout(()=>controller.abort(),12000);
        try{
            const tables=await Promise.all(feeds[key].map((u,i)=>get(u,key,i,controller.signal)));
            check(!controller.signal.aborted);
            s.packet=validate(key,{tables,at:Date.now()},s.packet);
            s.saved=write(prefix+key,JSON.stringify(s.packet));
            s.failed=false;s.retry=0;
        }catch{
            controller.abort();
            s.failed=true;s.retry=Date.now()+300000;
        }finally{
            clearTimeout(timeout);
            s.busy=false;s.controller=null;paint(key);
        }
    }
    function visit(){
        if(visible&&enabled&&!document.hidden)for(const key of states.keys())refresh(key);
    }
    function watch(root,fn){
        paint=fn;
        new IntersectionObserver(entries=>{
            visible=entries[entries.length-1].isIntersecting;
            visit();
        }).observe(root);
        document.addEventListener('visibilitychange',visit);
        window.addEventListener('focus',visit);
        window.addEventListener('online',()=>{
            for(const s of states.values())s.retry=0;
            visit();
        });
    }
    function toggle(value){
        enabled=value;write(pref,value?'on':'off');
        if(!enabled)for(const s of states.values())s.controller?.abort();
        visit();
    }
    return {watch,toggle,refresh,visit,get enabled(){return enabled;},state:key=>states.get(key),
        urls:key=>feeds[key],stale:date=>Date.now()-Date.parse(date)>30*day};
})();
