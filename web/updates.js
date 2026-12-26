// Only these public, read-only endpoints are contacted. No URL is read from a response.
const updates=(()=>{
    const base='https://robotwin-platform.github.io/data/';
    const feeds={
        robotwin:[base+'robotwin_leaderboard.json'],
        dojo:['https://nommie00.github.io/Awesome-Safe-Embodied-AI/dojo.json'],
        safevla:['https://safevla.org/leaderboard.html'],
        robocasa:['https://robocasa.ai/leaderboard']
    };
    const day=86400000, prefix='aseai.scores.v2.', pref='aseai.autocheck';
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
        if(key==='dojo'){
            check(packet.health&&typeof packet.health.failed==='boolean'&&
                Date.parse(packet.health.attempt)>=Date.parse(previous?.health?.attempt||source.health.attempt));
            check(Date.parse(packet.health.success)<=Date.parse(packet.health.attempt)&&Date.parse(packet.health.attempt)<=Date.now()+60000);
            if(packet.health.mirror){
                check(Array.isArray(packet.health.mirror)&&packet.health.mirror.length===2);
                packet.health.mirror.forEach(validDate);
            }
        }
        packet.tables.forEach(({date,rows},i)=>{
            const ref=source.tables[i];
            check(validDate(date)>=(previous?.tables[i].date||ref.date));
            check(Array.isArray(rows)&&rows.length===5);
            const seen=new Set();
            let prior=Infinity;
            for(const row of rows){
                check(Array.isArray(row)&&row.length===ref.cols.length+1);
                const name=row[0];
                check(typeof name==='string'&&name.trim()===name&&/^[\p{L}\p{N}_ .+()\/-]{1,120}$/u.test(name)&&!seen.has(name));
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
    function parseJSON(raw,key){
        const doc=JSON.parse(raw);
        if(key==='dojo'){
            check(doc.protocol==='robodojo-ranked-average-v1'&&doc.tracks.join('|')==='sim|real');
            check(typeof doc.health.failed==='boolean'&&Number.isFinite(Date.parse(doc.health.attempt)));
            return {tables:doc.tables,health:doc.health};
        }
        const {schema_version,board,entries,tasks}=doc;
        check(schema_version==='1.0'&&board.id==='robotwin2'&&tasks.length===50&&board.robot==='Aloha-AgileX'&&
            board.eval_protocol==='100 trials/task under demo_clean and demo_randomized');
        const rows=entries.filter(e=>e.setting==='cotrain').map(e=>{
            const a=score(e.easy_mean),b=score(e.hard_mean);
            return [e.name,a,b,Math.round((a+b)*50+1e-7)/100];
        });
        return {tables:[{date:board.updated,rows:rows.sort((a,b)=>b[3]-a[3]).slice(0,5)}]};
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
            check(doc.querySelectorAll('table.rc-lb-table').length===1&&doc.querySelectorAll('.rc-lb-updated').length===1);
            table=doc.querySelector('table.rc-lb-table');
            const [,m,d,y]=str(doc.querySelector('.rc-lb-updated')).match(/^Updated (\d{1,2})\/(\d{1,2})\/(\d{4})$/);
            date=y+'-'+m.padStart(2,'0')+'-'+d.padStart(2,'0');
        }
        function track(kind){
            const headings=table.tHead.rows[0].cloneNode(true);
            if(!safe)headings.querySelectorAll('[data-show-for]').forEach(node=>{
                check(['standard','agentic'].includes(node.dataset.showFor));
                if(node.dataset.showFor!==kind)node.remove();
            });
            const header=Array.from(headings.cells,str).join('|');
            const fields=kind==='agentic'?'Agent|Type':'Type|Submitter';
            check(header===(safe?'#|Model|Train|Safety ↑|SR ↑|SBU ↓|VSI ↓':
                'Rank|Model|'+fields+'|Overall|Atomic-Seen|Composite-Seen|Composite-Unseen|Open Source'));
            const rows=Array.from(table.tBodies[0].rows).filter(tr=>{
                if(safe)return true;
                check(['standard','agentic'].includes(tr.dataset.type)&&tr.cells.length===9&&
                    tr.cells[1].querySelectorAll('.rc-lb-policy-name').length===1);
                return tr.dataset.type===kind;
            }).slice(0,5).map(tr=>{
                tr.querySelectorAll('.sr-rank').forEach(n=>n.remove());
                const c=Array.from(tr.cells,str);
                check(c.length===(safe?7:9));
                const name=safe?c[1]:str(tr.cells[1].querySelector('.rc-lb-policy-name'));
                return [name,...c.slice(safe?3:4,safe?6:8).map((s,j)=>{
                    const percent=safe||j>0;
                    check((percent?/^\d+(\.\d+)?%$/:/^\d+(\.\d+)?$/).test(s));
                    return score(parseFloat(s));
                })];
            });
            return {date,rows};
        }
        return {tables:safe?[track()]:[track('standard'),track('agentic')]};
    }
    async function get(url,key,signal){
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
        return url.endsWith('.json')?parseJSON(text,key):parseHTML(text,key);
    }
    for(const key of Object.keys(feeds)){
        const state={packet:null,failed:false,busy:false,saved:true,retry:0};
        try{state.packet=validate(key,JSON.parse(read(prefix+key)));}catch{/* Use the embedded snapshot. */}
        try{
            const checkTime=Number(read(prefix+key+'.attempt'));
            if(checkTime>0&&checkTime<=Date.now()+60000){
                state.attempt=checkTime;
                state.failed=read(prefix+key+'.failed')==='yes';
            }
        }catch{/* Keep the embedded check status. */}
        states.set(key,state);
    }
    async function refresh(key,force=false){
        const s=states.get(key);
        if(s.busy||(!force&&(Date.now()<s.retry||Date.now()-(s.packet?.at||0)<day)))return;
        const controller=new AbortController();
        s.attempt=Date.now();s.busy=true;s.controller=controller;paint(key);
        const timeout=setTimeout(()=>controller.abort(),12000);
        try{
            const result=await get(feeds[key][0],key,controller.signal);
            check(!controller.signal.aborted);
            s.packet=validate(key,{...result,at:Date.now()},s.packet);
            s.saved=write(prefix+key,JSON.stringify(s.packet));
            s.failed=false;s.retry=0;
        }catch{
            controller.abort();
            s.failed=true;s.retry=Date.now()+300000;
        }finally{
            write(prefix+key+'.attempt',String(s.attempt));
            write(prefix+key+'.failed',s.failed?'yes':'no');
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
