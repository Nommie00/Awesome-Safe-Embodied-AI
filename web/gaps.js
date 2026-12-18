// Suggestions are authored hypotheses. Evidence counts and reading leads follow the local catalog.
const gaps=(()=>{
    const root=el('gaps'),body=el('gap-body');
    const library=papers.filter(p=>!inEvidence(p,'Context'));
    const tasks=[...new Set(library.map(p=>p.task))].sort();
    const methods=[...new Set(library.flatMap(p=>p.methods))].sort();
    const modes={logs:['Existing logs','已有日志'],simulation:['Simulation','仿真'],hardware:['Robot + simulator','真机与仿真'],theory:['Theory','理论分析']};
    const roles=[['Starting point','问题起点'],['Method to examine','可借鉴的方法'],['Check for overlap or limits','核查重合或局限']];
    let zh=false,task='',mode='',method='',kind='',idea='',seeds=[],confirming=false,activeQuestion;
    const t=(a,b)=>zh?b:a;
    const local=pair=>pair[Number(zh)];
    const taskName=k=>evidenceView.name(k,Number(zh));
    const button=(key,label,style='textlink')=>'<button class="'+style+'" id="gap-'+key+'">'+esc(label)+'</button>';
    const kinds={authored:['Reading guides','专题选题'],paired:['Evidence pairs','证据配对']};
    function params(p){
        if(zh)p.set('lang','zh');
        if(task)p.set('forTask',task);
        if(mode)p.set('resource',mode);
        if(kind)p.set('source',kind);
        if(method)p.set('using',method);
        if(seeds.length)p.set('from',seeds.join(','));
        if(idea)p.set('idea',idea);
    }
    function restore(p){
        zh=p.get('lang')==='zh';
        task=tasks.includes(p.get('forTask'))?p.get('forTask'):'';
        mode=Object.hasOwn(modes,p.get('resource'))?p.get('resource'):'';
        kind=Object.hasOwn(kinds,p.get('source'))?p.get('source'):'';
        method=methods.includes(p.get('using'))?p.get('using'):'';
        seeds=[...new Set((p.get('from')||'').split(',').filter(id=>byId.has(id)))];
        idea=p.get('idea')||'';
        render();
    }
    function open(cn,preset='',ids=[]){
        if(el('modal').open)el('modal').close();
        const p=new URLSearchParams({lang:cn?'zh':'en',forTask:preset,from:ids.length===papers.length?'':ids.join(',')});
        restore(p);
        save('gaps','',true);
        root.scrollIntoView();
        el('gap-task').focus({preventScroll:true});
        remember();
    }
    function selector(k,label,opts,value){
        return '<label>'+label+'<select id="gap-'+k+'">'+[['',t('Any','不限')],...opts].map(([v,s])=>
            '<option value="'+esc(v)+'" '+(value===v?'selected':'')+'>'+esc(s)+'</option>').join('')+'</select></label>';
    }
    function subset(){
        return library.filter(p=>(!seeds.length||seeds.includes(p.id))&&(!task||task===p.task)&&(!method||p.methods.includes(method)));
    }
    // Match within the selected cohort. A shared tag suggests a reading pair, never a common protocol.
    function bridges(scope){
        const result=[];
        const common=(a,b)=>a.methods.filter(m=>b.methods.includes(m));
        for(const a of scope){
            if(a.hardware||!(a.conditions||a.simulation))continue;
            const peers=scope.filter(b=>b.hardware&&b.task===a.task&&common(a,b).length);
            const priority=b=>[!!a.conditions&&!!b.conditions,!!a.system&&a.system===b.system,a.stage===b.stage,common(a,b).length];
            peers.sort((x,y)=>{
                const l=priority(x),r=priority(y);
                return r[0]-l[0]||r[1]-l[1]||r[2]-l[2]||r[3]-l[3]||x.id.localeCompare(y.id);
            });
            const b=peers[0];
            if(!b)continue;
            const premise=!!(a.conditions&&b.conditions);
            if(!premise&&!a.simulation)continue;
            const x=short(a),y=short(b),shared=common(a,b).join(' / ');
            const label=evidenceView.name(a.task,1);
            const paired=[
                x+(premise?' has a conditional guarantee':' reports simulation')+' and unverified hardware in this index. '+y+
                    ' reports hardware'+(premise?' and a conditional guarantee':'')+'. Shared method · '+shared+'. Check protocol compatibility first.',
                x+(premise?' 有条件保证':' 报告仿真')+'，本库未核实其真机记录。'+y+' 报告真机'+(premise?'且有条件保证':'')+'。共同方法标签 · '+shared+'。先核对实验协议能否对齐。'];
            const q={key:'pair-'+a.id+'-'+b.id,paired,task:a.task,mode:premise?'theory':'hardware',
                ids:[a.id,b.id],benchmark:'',search:a.task.toLowerCase()+' '+common(a,b)[0].toLowerCase()+(premise?' assumptions':' transfer'),
                scene:[a.task+' · '+x+' / '+y,label+' · '+x+' / '+y],
                delta:['Test compatibility before transferring a claim. The protocols and platforms may differ.',
                    '先核对两项研究的实验协议和平台，再判断能否迁移原结论。'],
                shift:['A held-out operating range','留出的工作区间']};
            if(premise)Object.assign(q,{
                question:['Which premise of '+x+' could fail under the operating conditions of '+y+'?',y+' 的工作条件可能使 '+x+' 的哪条前提失效？'],
                risk:['A violation of a model premise','模型假设失效'],
                variable:['One shared uncertainty bound','双方共有的一项不确定性边界'],
                baseline:['Original admissible domain of '+x,x+' 的原始适用域'],
                idea:['The same domain intersected with the operating range of '+y,'与 '+y+' 工作范围求交后的适用域'],
                metric:['Feasible interval for the shared variable','共有变量的可行区间'],
                guard:['State definition, units, quantifiers and horizon','状态定义、单位、量词和时域'],
                reject:['If the operating range satisfies the premise throughout, the proposed mismatch disappears.','若工作范围内始终满足该假设，则这一不匹配推测不成立。'],
                pilot:['Write both assumptions in common units. Seek a boundary witness. Stop if the variables or probability spaces differ.',
                    '将两组假设写成相同单位，寻找边界反例。若变量或概率空间无法对齐，停止推断。']
            });
            else Object.assign(q,{
                question:['Can a failure measure from '+x+' be reproduced under a hardware protocol informed by '+y+'?',
                    '借鉴 '+y+' 的真机协议，能复测 '+x+' 中的失败指标吗？'],
                risk:['Mismatch between simulated and recorded failures','仿真与实测失败事件不一致'],
                variable:['One measurable simulation-to-hardware discrepancy','一项可测量的仿真与真机偏差'],
                baseline:['Event rate in matched simulation','配对仿真中的事件率'],
                idea:['Same event definition on independent hardware traces','在独立真机记录上按同一定义统计'],
                metric:['Paired difference in failures per eligible trial','每次有效试验的失败率配对差'],
                guard:['Exposure, task success and censored trials','暴露量、任务成功率和提前终止的试验'],
                reject:['A difference within a prespecified equivalence margin weakens the transfer concern.','若差异区间落在预先设定的等效界限内，则削弱迁移差异的假设。'],
                pilot:['Define one event and denominator. Check existing traces for both. If unavailable, stop at a protocol audit. Use only approved data and tests.',
                    '先定义一个事件和分母，在已有记录上核对两者。缺失时仅做协议核查。只用获批的数据与测试。']
            });
            result.push(q);
        }
        return result;
    }
    function recommend(scope){
        const seen=new Set(scope.map(p=>p.id));
        const ranked=[];
        const candidates=kind==='paired'?[]:[...topicIdeas];
        if(kind!=='authored')candidates.push(...bridges(scope));
        for(const q of candidates){
            if((mode&&q.mode!==mode)||(task&&q.task!==task))continue;
            const direct=q.ids.filter(id=>seen.has(id));
            const similar=scope.some(p=>p.task===q.task&&q.ids.some(id=>byId.get(id).methods.some(m=>p.methods.includes(m))));
            if(!direct.length&&!similar)continue;
            if(method&&!q.ids.some(id=>byId.get(id).methods.includes(method)))continue;
            ranked.push({q,direct});
        }
        return ranked.sort((a,b)=>b.direct.length/b.q.ids.length-a.direct.length/a.q.ids.length);
    }
    function sourceList(list,routes){
        return list.map(p=>'<div class="gap-source">'+trigger(p,short(p))+' · '+esc(p.task)+' · '+esc(p.evidence)+
            '<small>'+esc(p.locator)+'</small>'+
            (routes.has(p.id)?'<button class="textlink" data-idea="'+routes.get(p.id)+'">'+t('Explore this pair','查看配对选题')+' →</button>':'')+'</div>').join('');
    }
    function signals(list,ranked){
        const routes=new Map(ranked.filter(({q})=>q.paired).map(({q})=>[q.ids[0],q.key]));
        const checks=[
            [t('Simulation → hardware','仿真到真机'),p=>p.simulation,p=>p.hardware,
             t('simulation papers without verified hardware trials','报告仿真，真机证据未核实'),
             t('Which simulated failure can be checked with an independent measurement?','仿真中观察到的失败，能用什么独立实测量核查？')],
            [t('Guarantees → trials','保证到实验'),p=>p.conditions,p=>p.hardware,
             t('guarantees without verified hardware trials','有条件保证，真机证据未核实'),
             t('Which assumption should be measured during a trial? Hardware alone cannot establish it.','实验时应测量哪条前提？有真机记录也不能证明假设成立。')],
            [t('Hardware → code','真机到代码'),p=>p.hardware,p=>p.license,
             t('hardware papers without a verified code license','报告真机，代码许可未核实'),
             t('Can the same metric be recomputed independently from available artifacts?','能否用现有材料独立重算同一指标？')]
        ];
        return '<div class="gap-signals">'+checks.map(([title,base,test,label,prompt])=>{
            const cohort=list.filter(base),missing=cohort.filter(p=>!test(p)),present=cohort.filter(test);
            return '<details><summary>'+title+'<strong>'+(cohort.length?missing.length+' / '+cohort.length:'—')+
                '</strong><span>'+(cohort.length?label:t('No eligible records','无适用记录'))+'</span></summary>'+
                '<p>'+prompt+'</p>'+(missing.length?'<h4>'+t('To check','需核查')+'</h4>'+sourceList(missing,routes):'')+
                (present.length?'<h4>'+t('With both recorded','两项均有记录')+'</h4>'+sourceList(present,new Map()):'')+'</details>';
        }).join('')+'</div>';
    }
    function recent(q){
        const tokens=[...new Set(fmt(q.search).split(' '))];
        const hits=[];
        for(const batch of discovery.days)for(const p of batch.papers){
            const words=new Set(fmt(p.title+' '+p.abstract).split(' '));
            const matched=tokens.filter(s=>words.has(s));
            if(matched.length>=2&&!byId.has(p.id))hits.push({p,matched,date:batch.date});
        }
        hits.sort((a,b)=>b.matched.length-a.matched.length||b.date.localeCompare(a.date));
        return '<details class="gap-recent"><summary>'+t('Check recent arXiv overlaps','查找近期可能重合的论文')+' · '+hits.length+
            '</summary><p>'+t('Latest saved feed through ','自动发现库最新公告日期 ')+esc(discovery.days[0].date)+
            t('. At least two exact search words in the title or abstract. Check abstracts before drawing conclusions.',
              '。题名或摘要至少命中两个完整检索词。请阅读原文核查，零匹配也不能证明新颖性。')+'</p>'+
            hits.map(({p,matched,date})=>'<p>'+link('https://arxiv.org/abs/'+p.id,p.title)+'<small>'+esc(date+' · '+matched.join(' · '))+'</small></p>').join('')+'</details>';
    }
    function draft(q){
        const d={task:q.task,mode:q.mode,benchmark:q.benchmark};
        for(const k of ['question','scene','delta','variable','baseline','idea','metric','guard','shift','reject','pilot'])d[k]=local(q[k]);
        d.risk=local(q.risk);
        d.method=method||byId.get(q.ids[0]).methods.find(m=>q.ids.every(id=>byId.get(id).methods.includes(m)))||'';
        d.study0=local(q.pilot);
        d.study1=local(q.baseline)+' ↔ '+local(q.idea)+' · '+local(q.metric)+t('. Track ','。同时核对')+local(q.guard)+t('.','。');
        d.study2=t('Repeat under ','改变条件后复核 · ')+local(q.shift)+t('. ','。')+local(q.reject);
        q.ids.forEach((id,i)=>{
            d['ref'+i]=id;
            d['note'+i]=local(roles[i])+' · '+byId.get(id).summary;
        });
        if(q.paired)d.delta+=' '+local(q.paired);
        d.delta+=t(' Search terms to check · ',' 建议检索词 · ')+q.search;
        return d;
    }
    function detail({q,direct}){
        const row=(label,value)=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(value)+'</dd></div>';
        const refs=q.ids.map(id=>byId.get(id));
        const hash=new URLSearchParams();
        params(hash);
        const url=share('#gaps?'+hash);
        const why=direct.length?t('Reading leads in your selection · ','与所选范围重合的文献 · ')+direct.map(id=>short(byId.get(id))).join(' / '):
            t('Related by task and method only. None of the references is in your selection.','仅任务与方法标签相关。参考文献均不在所选范围内。');
        return '<article id="gap-detail" tabindex="-1"><div class="label">'+esc(taskName(q.task)+' · '+local(modes[q.mode]))+'</div>'+
            '<h3>'+esc(local(q.question))+'</h3><p>'+esc(local(q.delta))+'</p><small>'+esc(why)+'</small>'+
            '<div class="gap-actions">'+button('use',t('Adapt in my planner','带入我的研究计划'),'solid')+
            button('novelty',t('Check novelty','检索与验证新颖性'),'outline')+
            '<button class="textlink" data-copy="gap-link">'+t(offline?'Copy offline anchor':'Copy link',offline?'复制离线锚点':'复制选题链接')+
            '</button><span role="status"></span><code hidden id="gap-link">'+esc(url)+'</code></div>'+
            '<div id="gap-confirm" hidden></div><dl>'+
            row(t('First variable','首个变量'),local(q.variable))+
            row(t('Comparison','对照设计'),local(q.baseline)+' ↔ '+local(q.idea))+
            row(t('Outcome','主指标'),local(q.metric))+row(t('Controls','同时核对'),local(q.guard))+
            row(t('First test','最小验证'),local(q.pilot))+row(t('What would weaken the hypothesis?','什么结果会削弱假设？'),local(q.reject))+
            row(t('Transfer test','迁移条件'),local(q.shift))+
            (q.benchmark?row(t('Candidate benchmark · verify compatibility','候选基准 · 需核对适用性'),q.benchmark):'')+'</dl>'+
            (q.paired?'<div class="gap-premise"><b>'+t('Why this pair?','配对依据')+'</b><p>'+esc(local(q.paired))+'</p><small>'+esc(refs.map(p=>short(p)+' · '+(p.platform||t('Platform unverified','平台未核实'))).join(' / '))+'</small></div>':'')+
            '<h4>'+t('Read before committing','选题前先读')+'</h4>'+
            refs.map((p,i)=>'<div class="gap-ref"><b>'+local(roles[i])+'</b> · '+trigger(p,short(p))+
                '<p lang="en">'+esc(p.summary)+'</p>'+(q.paired&&p.conditions?'<p lang="en">'+esc(p.conditions)+'</p>':'')+'<small>'+link(p.assets['full text']||p.paper,p.locator)+'</small></div>').join('')+
            '<a class="textlink" href="'+esc(share('#papers?compare='+q.ids.join(',')+(zh?'&lang=zh':'')))+'" target="_blank" rel="noopener" data-gap-compare>'+
            t('Compare these papers','并排核对原论文')+' ↗</a>'+
            '<h4>'+t('Check for prior work','查找已有工作')+'</h4><p>'+link('https://arxiv.org/search/?searchtype=all&query='+encodeURIComponent(q.search),q.search)+'</p>'+
            recent(q)+'</article>';
    }
    function render(){
        confirming=false;
        root.lang=t('en','zh-CN');
        body.hidden=false;el('gap-intro').hidden=true;
        const list=subset(),ranked=recommend(list);
        const active=ranked.find(r=>r.q.key===idea)||ranked[0];
        activeQuestion=active?.q;
        idea=activeQuestion?.key||'';
        body.innerHTML='<div class="gap-head"><h2>'+t('Research gaps and topic ideas','研究空白与选题')+'</h2><div class="gap-actions">'+
            button('lang',t('中文','English'),'outline')+button('close',t('Collapse ↑','收起 ↑'))+'</div></div>'+
            '<p>'+t('These counts describe the curated sample, excluding reviews, perspectives and tools. A missing record is a lead to check. Novelty requires a wider search.',
            '统计范围为精选库，排除综述、观点与工具。缺少记录只能提示下一步查什么，判断新颖性仍需检索库外文献。')+'</p>'+
            '<div class="gap-controls">'+selector('task',t('Task','任务'),tasks.map(k=>[k,taskName(k)]),task)+
            selector('method',t('Method','方法'),methods.map(k=>[k,k]),method)+
            selector('mode',t('Resources for a new study','新研究可用条件'),Object.keys(modes).map(k=>[k,local(modes[k])]),mode)+selector('kind',t('Topic source','选题来源'),Object.keys(kinds).map(k=>[k,local(kinds[k])]),kind)+'</div>'+
            '<div class="gap-actions"><b role="status">'+list.length+t(' papers · ',' 篇证据文献 · ')+ranked.length+t(' topics',' 个候选选题')+'</b>'+
            (seeds.length?button('release',t('Remove source selection','取消来源限定')+' ('+seeds.length+')'):'')+button('reset',t('Reset','重置'))+'</div>'+
            signals(list,ranked)+'<p class="gap-note">'+t('Expand a count to see both groups. Resources filter ideas only. Ranked by the fraction of sources in this selection, then in catalog order. Pairs require a shared task and method.',
            '展开数字可查看缺项组和对照组。可用条件只筛选选题。按参考文献命中当前范围的比例排序，同分按编排顺序展示。动态配对要求任务相同且方法标签有交集。')+'</p>'+
            (active?'<div class="gap-layout"><div class="gap-list">'+ranked.map(({q})=>'<button data-idea="'+q.key+'" aria-pressed="'+(q.key===idea)+'"><small>'+
            esc(local(kinds[q.paired?'paired':'authored'])+' · '+taskName(q.task)+' · '+local(modes[q.mode]))+'</small>'+esc(local(q.question))+'</button>').join('')+'</div>'+detail(active)+'</div>':
            '<p class="gap-empty">'+t('No topic fits these filters. Try another resource or widen the source selection.','当前组合没有匹配的选题。请更换可用条件或放宽来源限制。')+'</p>');
    }
    function refresh(id){
        render();save('gaps');
        el('gap-'+id)?.focus({preventScroll:true});
        if(id==='detail'){
            const list=body.querySelector('.gap-list'),picked=list.querySelector('[aria-pressed=true]');
            list.scrollTop=picked.getBoundingClientRect().top-list.getBoundingClientRect().top;
        }
    }
    body.onchange=e=>{
        if(e.target.id==='gap-task')task=e.target.value;
        if(e.target.id==='gap-mode')mode=e.target.value;
        if(e.target.id==='gap-kind')kind=e.target.value;
        if(e.target.id==='gap-method')method=e.target.value;
        idea='';refresh(e.target.id.slice(4));
    };
    body.onclick=e=>{
        const pick=e.target.closest('[data-idea]');
        if(pick){
            idea=pick.dataset.idea;refresh('detail');
            el('gap-detail').scrollIntoView({block:'start'});remember();return;
        }
        const id=e.target.id;
        if(id==='gap-novelty')novelty.start(zh,activeQuestion);
        if(id==='gap-lang'){zh=!zh;refresh('lang')}
        if(id==='gap-close'){
            body.hidden=true;el('gap-intro').hidden=false;
            save('top');el(zh?'gap-cn':'gap-en').focus();root.scrollIntoView();
        }
        if(id==='gap-reset'||id==='gap-release'){
            if(id==='gap-reset')task=method=mode=kind='';
            seeds=[];idea='';refresh('task');
        }
        if(id==='gap-cancel'){confirming=false;el('gap-confirm').hidden=true;el('gap-use').focus()}
        if(id==='gap-use' || (id==='gap-replace'&&confirming)){
            if(planner.hasDraft()&&id==='gap-use'){
                confirming=true;
                const notice=el('gap-confirm');
                notice.hidden=false;
                notice.innerHTML=t('Replace the current draft? Save a copy first if needed. You can undo once.','已有草稿。是否替换？可先保存副本，替换后可撤销一次。')+
                    '<div class="gap-actions">'+button('cancel',t('Keep draft','保留草稿'))+button('replace',t('Replace draft','替换草稿'),'outline')+'</div>';
                el('gap-cancel').focus();return;
            }
            confirming=false;el('gap-confirm').hidden=true;
            save('planner','',true);
            planner.useQuestion(draft(activeQuestion),zh);
            el('planner').querySelector('[data-step="0"]').focus({preventScroll:true});remember();
        }
    };
    el('gap-en').onclick=()=>open(false);
    el('gap-cn').onclick=()=>open(true);
    return {open,restore,params,current:()=>activeQuestion};
})();
