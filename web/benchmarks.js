// Navigation stores the selected benchmark, language and filters. Planner text never enters a link.
const boards=(()=>{
    const root=el('benchmarks');
    let zh=false, active=benchmarks[0], filters={term:'',area:'',setting:'',kind:''};
    const t=(en,cn)=>zh?cn:en;
    const text=pair=>esc(pair[Number(zh)]);
    const translate={Capability:'能力',Safety:'安全',Simulation:'仿真','Sim + real':'仿真与真机',
        Offline:'离线判断',Leaderboard:'官方榜单','Study results':'研究结果',Archive:'历史榜单'};
    const label=x=>t(x,translate[x]);
    const summaries={
        robotwin:['Co-training · top 5 by mean (%)','联合训练 · 按平均成功率取前五（%）'],
        safevla:['LIBERO · top 5 by safety (%)','LIBERO · 按安全率取前五（%）'],
        robocasa:['Multi-task · top 5 by overall score','多任务 · 按总分取前五']
    };
    const notes={
        robotwin:['Mean of standard and randomized success. Check individual submissions for extra inputs and training data.',
            '均值取标准与随机场景成功率的算术平均。请核对各方法的额外输入与训练数据。'],
        safevla:['Ordered by safety over four suites. Read SR and SBU alongside safety.',
            '按四个子集的综合安全率排序，同时核对任务完成率和成功但违规的比例。']
    };
    function groups(b){
        const packet=updates.state(b.key)?.packet;
        if(!packet)return b.tables;
        return b.tables.map((g,i)=>({...g,...packet.tables[i],title:summaries[b.key]||
            [g.title[0]+' · top 5 by score',g.title[1]+' · 按得分取前五'],notes:notes[b.key]||g.notes}));
    }
    function table(group,i){
        const headings=group.cols.map(c=>'<th scope="col">'+text(c)+'</th>').join('');
        const rows=group.rows.map(([name,...values])=>'<tr><th scope="row">'+esc(name)+'</th>'+
            values.map((v,i)=>'<td><span>'+text(group.cols[i])+'</span>'+v.toFixed(2)+'</td>').join('')+'</tr>').join('');
        const stamp=group.date?(active.key==='dojo'?t('Mirror date ','镜像更新 '):t('Source date ','来源更新 '))+group.date:t('Checked ','核查于 ')+active.checked;
        return '<table><caption>'+text(group.title)+' <small> · '+stamp+
            (group.date&&updates.stale(group.date)?t(' · Over 30 days old',' · 已超 30 天'):'')+
            (updates.urls(active.key)?' · '+link(updates.urls(active.key)[i],t('Data','数据源')):'')+'</small></caption><thead><tr><th scope="col">'+
            t('Method','方法')+'</th>'+headings+'</tr></thead><tbody>'+rows+'</tbody></table><small>'+text(group.notes)+'</small>';
    }
    function scores(){
        if(!active)return;
        const state=updates.state(active.key),box=el('bench-sync');
        if(state){
            const refreshed=state.packet?.at;
            const timestamp=refreshed?new Date(refreshed).toLocaleString(t('en-GB','zh-CN'),{hour12:false}):'';
            const status=state.busy?t('Checking…','检查中…'):state.failed?t('Update failed. Retained previous data.','更新失败，保留上次数据。'):'';
            box.querySelector('span').textContent=[
                status,refreshed?t('Last successful check ','上次成功核对 ')+timestamp:t('Built-in snapshot','内置快照'),
                !state.saved?t('Session only','仅本次浏览有效'):''
            ].filter(Boolean).join(' · ');
            el('bench-refresh').disabled=state.busy;
        }
        el('bench-scores').innerHTML=groups(active).map(table).join('');
    }
    function show(b){
        const pane=el('bench-detail');
        if(!b){pane.innerHTML='<p>'+t('No match. Clear a filter or try another name.','没有匹配的基准。请清除筛选或换个名称。')+'</p>';return;}
        pane.innerHTML='<div class="label">'+[b.area,b.setting,b.kind].map(label).join(' · ')+'</div><h3>'+esc(b.name)+'</h3>'+
            '<p>'+text(b.protocol)+'</p><p><b>'+t('Measures','指标')+'</b> · '+text(b.metric)+'</p>'+
            '<div class="bench-links">'+link(b.source,t('Open '+b.kind.toLowerCase(),'查看'+label(b.kind)))+
            link(b.home,b.key==='dojo'?t('Track preview','赛道预览'):t('Project','项目入口'))+
            (b.paper?trigger(byId.get(b.paper),t('Paper details','论文详情')):'')+
            '<button id="bench-plan">'+t('Use in my plan →','用于我的研究计划 →')+'</button></div>'+
            (updates.state(b.key)?'<div id="bench-sync"><span role="status"></span><button class="textlink" id="bench-refresh">'+
                t('Refresh now','立即更新')+'</button></div>':'')+
            '<div id="bench-scores"></div><p class="bench-note">'+text(b.caveat)+'</p>'+
            '<small>'+t('Guide reviewed ','导读核查于 ')+b.checked+' · '+t('Check source details before citing.','引用前请核对来源。')+'</small>';
        scores();
    }
    function draw(){
        const q=fmt(filters.term).replaceAll(' ','');
        const list=benchmarks.filter(b=>
            (!filters.area||b.area===filters.area)&&(!filters.kind||b.kind===filters.kind)&&
            (!filters.setting||filters.setting===b.setting||b.setting==='Sim + real'&&filters.setting==='Simulation')&&
            fmt([b.name,b.area,b.setting,translate[b.area],translate[b.setting],...b.protocol,...b.metric,
                ...groups(b).flatMap(g=>[...g.title,...g.cols.flat(),...g.rows.map(r=>r[0])])]
                .join(' ')).replaceAll(' ','').includes(q));
        if(!list.includes(active)) active=list[0]||null;
        el('bench-count').textContent=list.length+' / '+benchmarks.length+t(' benchmarks',' 个基准');
        el('bench-list').innerHTML=list.map(b=>'<button data-bench="'+b.key+'" aria-pressed="'+(active===b)+'">'+esc(b.name)+
            '<small>'+label(b.area)+' · '+label(b.kind)+'</small></button>').join('');
        const box=el('bench-list'), selected=box.querySelector('[aria-pressed=true]');
        if(selected){
            const delta=selected.getBoundingClientRect().top-box.getBoundingClientRect().top;
            if(delta<0||delta+selected.offsetHeight>box.clientHeight) box.scrollTop+=delta;
        }
        show(active);
    }
    function mount(){
        root.lang=t('en','zh-CN');
        function options(key,caption,values){
            return '<select id="bench-'+key+'" aria-label="'+caption+'"><option value="">'+caption+'</option>'+
                values.map(x=>'<option value="'+x+'"'+(filters[key]===x?' selected':'')+'>'+
                (x==='Sim + real'?t('Includes hardware','含真机'):label(x))+'</option>').join('')+'</select>';
        }
        root.innerHTML='<div class="research-head"><div class="label">04 &nbsp; / &nbsp; '+t('Evaluation guide','评测导航')+'</div>'+
            '<button class="zh" id="bench-lang">'+t('中文','English')+'</button></div>'+
            '<h2>'+t('Benchmarks &amp; leaderboards','评测基准与榜单')+'</h2>'+
            '<p>'+t('Compare scores only within a shared protocol. Study results and archives remain fixed.',
                '仅在同一评测协议下比较。研究结果与历史榜单保留原始记录。')+'</p>'+
            '<div class="bench-auto"><label><input id="bench-auto" type="checkbox" '+(updates.enabled?'checked':'')+'>'+
            t('Auto-update','自动更新')+'</label><small>'+t('Check four boards when viewed, once per 24 h. Offline fallback included.',
                '浏览时联网核对 4 个榜单，成功后 24 小时内复用结果。离线可读。')+'</small></div>'+
            '<div class="bench-fields"><input id="bench-term" type="search" value="'+esc(filters.term)+'" aria-label="'+
            t('Search benchmarks','搜索评测基准')+'" placeholder="'+t('Benchmark, model or metric','基准、模型或指标')+'">'+
            options('area',t('All goals','全部目标'),['Safety','Capability'])+
            options('setting',t('All settings','全部环境'),['Simulation','Sim + real','Offline'])+
            options('kind',t('All sources','全部来源'),['Leaderboard','Study results','Archive'])+
            '<button class="textlink" id="bench-clear">'+t('Reset','重置')+'</button></div>'+
            '<div class="bench-grid"><div><small id="bench-count" role="status"></small><div id="bench-list"></div></div>'+
            '<article id="bench-detail" aria-live="polite"></article></div>';
        draw();
    }
    function change(e){
        if(e.target.id==='bench-auto'){updates.toggle(e.target.checked);return;}
        const key=e.target.id.slice(6);
        if(!Object.hasOwn(filters,key))return;
        filters[key]=e.target.value;
        draw();
        save('benchmarks');
    }
    root.addEventListener('input',change);
    root.addEventListener('click',e=>{
        if(e.target.id==='bench-refresh'){updates.refresh(active.key,true);return;}
        const b=e.target.closest('[data-bench]');
        if(b){
            active=benchmarks.find(item=>item.key===b.dataset.bench);
            root.querySelectorAll('[data-bench]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
            show(active);
            updates.visit();
            if(innerWidth<=760)el('bench-detail').scrollIntoView({block:'start'});
        }else if(e.target.id==='bench-clear'){
            filters={term:'',area:'',setting:'',kind:''};active=benchmarks[0];mount();el('bench-term').focus();
        }else if(e.target.id==='bench-lang'){
            zh=!zh;mount();el('bench-lang').focus({preventScroll:true});
        }else if(e.target.id==='bench-plan'){
            planner.useBenchmark(active.name,zh);
            return;
        }else return;
        save('benchmarks');
    });
    mount();
    updates.watch(root,key=>{
        if(filters.term&&!updates.state(key).busy)draw();
        else if(active?.key===key)scores();
    });
    return {
        params(p){
            if(active)p.set('bench',active.key);
            if(zh)p.set('lang','zh');
            for(const [key,value] of Object.entries(filters))if(value)p.set('b_'+key,value);
        },
        restore(p){
            const next={term:p.get('b_term')||''};
            for(const k of ['area','kind','setting'])next[k]=benchmarks.some(b=>b[k]===p.get('b_'+k))?p.get('b_'+k):'';
            const current=benchmarks.find(b=>b.key===p.get('bench'))||benchmarks[0];
            const cn=p.get('lang')==='zh';
            if(cn===zh&&current===active&&Object.keys(next).every(k=>next[k]===filters[k]))return;
            zh=cn;active=current;filters=next;mount();
        }
    };
})();
