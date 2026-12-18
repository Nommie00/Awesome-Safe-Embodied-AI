// Research planner. The browser keeps the working draft in memory, outside the URL.
const planner=(()=>{
    const root=el('planner');
    let zh=false,step=0,query='',strict=true,undo=null;
    const t=(en,cn)=>zh?cn:en;
    const steps=[['Problem','界定问题'],['Papers','定位文献'],['Study design','设计验证'],['My plan','我的计划']];
    const roles=[['Closest work','最接近的工作'],['Method to borrow','可借用的方法'],['Boundary or counterexample','边界或反例']];
    const stages=[['Diagnose','定位机制'],['Compare','对照验证'],['Transfer','验证边界']];
    const mode={
        logs:['Existing data or logs','已有数据或日志',
            'Hold out entire trajectories. Check label coverage and limit claims to predictions on recorded data.',
            '按轨迹留出测试集，检查标签覆盖率。离线预测表现不能代替新控制器的闭环结果。'],
        simulation:['Simulation','仿真环境',
            'Pair initial states and seeds. Reserve unseen scenes and limit conclusions to the simulator.',
            '用相同初始状态与随机种子配对，留出未见场景。结论限定在仿真范围内。'],
        hardware:['Robot and simulator','真机与仿真',
            'Start in simulation. Name an independent physical measurement, the approved test range and stopping criteria.',
            '先做仿真。注明真机需独立测量的量、获批测试范围和停止条件。'],
        theory:['Model or proof','建模或理论分析',
            'Specify the domain and assumptions. Seek a counterexample at the boundary. Separate proof from numerical checks.',
            '写明适用域与前提，寻找边界反例。区分数学证明与数值检查。']
    };
    const tasks=[...new Set(papers.map(p=>p.task))].sort();
    const methods=[...new Set(papers.flatMap(p=>p.methods))].sort();
    const choices={task:tasks,method:methods,mode:Object.keys(mode),benchmark:benchmarks.map(b=>b.name)};
    const fields={
        task:['Task filter','任务筛选'],method:['Method filter','方法筛选'],mode:['Available evidence','可用验证条件'],
        scene:['Research setting','具体研究场景','Lifting fragile objects','机械臂提起易碎物品'],
        risk:['What goes wrong?','想解释的失败现象','Objects slip during lifting','提起时物体滑落'],
        asset:['Your resources or experience','你能利用的资源或经验','Synchronized tactile and visual traces','同步触觉与视觉记录'],
        variable:['Which condition will you vary first?','首先改变哪个条件？','Tactile sampling rate','触觉采样频率'],
        outside:['Other sources and search notes','库外论文与检索记录','Title, DOI, keywords, date and findings','题名、DOI、关键词、日期与发现'],
        delta:['How does your idea differ from the closest work?','与最接近的工作相比，改变了什么？','Isolate sampling rate at matched lift speeds','配平提起速度，单独研究采样频率'],
        benchmark:['Evaluation benchmark','评测基准'],
        baseline:['Baseline or original assumption','基线或原假设','Vision only','仅使用视觉'],
        idea:['Your alternative','你的方案或新假设','Vision with tactile history','视觉与触觉历史融合'],
        metric:['Outcome and unit of analysis','主指标与统计单位','Slips per 100 lifts','每百次提起中的滑落次数'],
        guard:['What else should you control or report?','还需控制或报告什么？','Completion rate, peak force and lift speed','完成率、峰值力与提起速度'],
        shift:['Where might the effect disappear?','换到什么条件下，效果可能消失？','Unseen surface materials','未见过的表面材料'],
        reject:['What outcome would change your mind?','什么结果会让你改变判断？','The difference vanishes at matched speeds','配平提起速度后差异消失'],
        pilot:['First deliverable and next decision','首个成果与后续决策','Plot paired differences. Check synchronization if timing varies.','画配对差异图。若时间戳错位，优先解决同步问题。'],
        question:['Your central question, in your words','用自己的话改写总问题','Leave blank for the live suggestion','留空时使用自动更新的问题'],
        study0:['Study 1 · Diagnose','研究一 · 定位机制'],study1:['Study 2 · Compare','研究二 · 对照验证'],study2:['Study 3 · Transfer','研究三 · 验证边界']
    };
    roles.forEach((r,i)=>fields['note'+i]=[...r,'What can you use? What needs checking?','能借用什么？还要核查什么？']);
    const blank=()=>Object.fromEntries([...Object.keys(fields),'ref0','ref1','ref2'].map(k=>[k,'']));
    let d=blank();
    const name=a=>a[Number(zh)];
    const label=k=>name(fields[k]);
    const v=k=>d[k].trim()||'['+label(k)+']';
    const selected=()=>roles.map((_,i)=>d['ref'+i]).filter(Boolean);
    const guidance=()=>d.mode?mode[d.mode][2+Number(zh)]:t('Select available evidence for a test strategy.','选择可用验证条件，查看实验建议。');
    const caution=()=>t('A working proposal. Verify sources, feasibility and novelty independently.','以下是研究构想。文献依据、可行性与新颖性仍需独立核查。');
    function sample(){
        return {...blank(),task:'Manipulation',method:'Contact control',mode:'simulation',
            scene:t('Lifting fragile objects','机械臂提起易碎物品'),risk:t('Slips during lifting','提起时滑落'),
            asset:t('Simulator with adjustable contact parameters','接触参数可调的仿真器'),
            variable:t('Surface friction','表面摩擦系数'),ref0:'2610.12790',ref1:'2503.06736',ref2:'2504.14755',
            note0:t('Check how the study defines slip and damage and which objects were tested.','核查如何判定滑落与损伤，以及测试物体的范围。'),
            note1:t('Check whether lifting speed can be held constant.','核查能否保持固定提起速度。'),
            note2:t('Which material assumptions would invalidate the force limit on a different surface?','换用另一种表面后，哪些材料假设可能使原有力上限不再适用？'),
            delta:t('Isolate surface friction at matched speeds. Check overlap with earlier studies.','拟固定提起速度，单独改变表面摩擦系数。仍需核对与既有工作的重合度。'),
            baseline:t('Vision only','纯视觉策略'),idea:t('Vision with tactile history','视触觉融合策略'),
            metric:t('Slips per 100 lift attempts','每百次提起尝试的滑落次数'),
            guard:t('Completion and peak force at matched lift speed','配平提起速度，报告完成率与峰值力'),
            shift:t('A held-out payload range','未参与调参的负载范围'),
            reject:t('The reduction disappears at matched speeds.','配平提起速度后，滑落次数的差异消失。'),
            pilot:t('Plot paired differences by friction. If the baseline never slips, review the test range.','按摩擦系数画配对差异图。若基线从不滑落，重新评估测试范围。')};
    }
    function suggestions(){
        const scene=v('scene'),risk=v('risk'),x=v('variable'),a=v('baseline'),b=v('idea'),m=v('metric'),s=v('shift');
        if(d.mode==='logs') return [
            t('For '+scene+', can '+b+' distinguish '+risk+' better than '+a+' as '+x+' changes?',
              '在「'+scene+'」的历史记录中，随「'+x+'」改变，「'+b+'」能否比「'+a+'」更好地识别「'+risk+'」？'),
            t('Audit labels for '+risk+' by '+x+'. Which groups lack independent trajectories?',
              '按「'+x+'」核查「'+risk+'」的标签。哪些组缺少独立轨迹？'),
            t('Compare '+a+' and '+b+' on held-out trajectories using '+m+'. Check '+v('guard')+'.',
              '在留出轨迹上用「'+m+'」比较「'+a+'」和「'+b+'」，同时检查「'+v('guard')+'」。'),
            t('Freeze the decision rule and re-evaluate on '+s+'. Which errors increase?',
              '冻结判定规则，在「'+s+'」下复测。哪类错误增多？')];
        if(d.mode==='theory') return [
            t('Under what assumptions on '+x+' does '+b+' change the bound on '+m+' relative to '+a+' in '+scene+'?',
              '在「'+scene+'」中，「'+x+'」满足哪些前提时，「'+b+'」会改变「'+a+'」对「'+m+'」给出的界？'),
            t('Construct a minimal case of '+risk+' as '+x+' varies. Which premise fails first?',
              '随「'+x+'」变化构造「'+risk+'」的最小反例。哪个前提最先失效？'),
            t('Compare the bounds from '+a+' and '+b+' on the same domain. Check '+v('guard')+'.',
              '在同一适用域比较「'+a+'」和「'+b+'」的界，检查「'+v('guard')+'」。'),
            t('Under '+s+', can a counterexample break the proposed bound?',
              '在「'+s+'」下能否构造使新界失效的反例？')];
        return [
            t('In '+scene+', how does '+x+' affect the difference in '+m+' between '+b+' and '+a+'?',
              '研究场景为'+scene+'。改变'+x+'后，'+b+'和'+a+'的'+m+'相差多少？'),
            t('Measure '+risk+' across levels of '+x+' in '+scene+'. Where is the baseline most vulnerable?',
              '按'+x+'分组，记录各组发生「'+risk+'」的情况。基线在哪组最容易失败？'),
            t('In those conditions, compare '+b+' with '+a+' on '+m+'. Track '+v('guard')+'.',
              '在这些条件下，对比'+b+'和'+a+'的'+m+'。同时检查以下条件或指标。'+v('guard')+'。'),
            d.mode==='hardware'?t('Check the simulation assumptions against independent measurements under '+s+'. Which changes explain discrepancies?', '在「'+s+'」下，用独立实测量检查仿真假设。哪些差异能够解释结果变化？'):t('Repeat the comparison under '+s+'. Does the difference persist, shrink or reverse?',
              '将测试条件换为'+s+'，重做同一对照。差异保持、缩小，还是反转？')];
    }
    const questions=()=>suggestions().map((q,i)=>d[i?'study'+(i-1):'question'].trim()||q);
    function checks(){
        const list=[], missing=keys=>keys.split(' ').some(k=>!d[k].trim());
        if(missing('scene risk variable')) list.push(t('Specify the setting, failure and first variable.','补全场景、失败现象与首个变量。'));
        if(missing('mode asset')) list.push(t('Identify the resources and evidence you can access.','说明可获得的资源与证据。'));
        if(!d.ref0&&!d.outside.trim()) list.push(t('Find the nearest prior work in or beyond the index.','从库内或库外确定最接近的工作。'));
        if(roles.some((_,i)=>d['ref'+i]&&!d['note'+i].trim())) list.push(t('Explain your use of each source.','为已选论文补写使用理由。'));
        if(missing('delta')) list.push(t('Name a difference from earlier work.','写下可核查的研究差异。'));
        if(missing('baseline idea')||fmt(d.idea)===fmt(d.baseline)) list.push(t('Choose distinct alternatives.','给出两个不同的对照方案。'));
        if(missing('metric guard')) list.push(t('Specify the measure, denominator and competing outcome.','明确主指标、统计单位与需要兼顾的结果。'));
        if(missing('shift reject pilot')) list.push(t('Add a transfer test, disconfirming result and first deliverable.','补充迁移测试、反例判据与首个成果。'));
        if(missing('outside')) list.push(t('Search beyond this collection before claiming novelty.','补做库外检索，再判断新颖性。'));
        return list;
    }
    function markdown(){
        const clean=s=>s.replace(/[\\<>&\x60*_{}\[\]()#|!~$]/g,ch=>'&#'+ch.charCodeAt(0)+';').replace(/[\r\n]+/g,' ').trim();
        const qs=questions(),items=['# '+t('My research path','我的研究主线'),clean(qs[0]),caution()];
        const row=k=>items.push('**'+label(k)+'** · '+(d[k].trim()?clean(d[k]):t('To investigate','待补充')));
        items.push('## '+name(steps[0]));
        ['scene','risk','variable','asset'].forEach(row);
        items.push([d.task,d.method,d.mode&&name(mode[d.mode])].filter(Boolean).join(' · '),guidance(),'## '+name(steps[1]));
        roles.forEach((r,i)=>{
            const p=byId.get(d['ref'+i]);
            if(p) items.push('**'+name(r)+'** · ['+clean(p.title)+']('+p.paper+')',
                p.locator+' · '+p.evidence,clean(d['note'+i])||t('Add your assessment.','待补充个人判断。'));
        });
        row('outside');row('delta');
        const benchmark=benchmarks.find(b=>b.name===d.benchmark);
        if(benchmark) items.push('## '+label('benchmark'),'['+benchmark.name+']('+benchmark.source+')',
            name(benchmark.protocol),name(benchmark.metric),name(benchmark.caveat));
        items.push('## '+t('Linked studies','连续研究问题'));
        stages.forEach((s,i)=>items.push('### '+(i+1)+' · '+name(s),clean(qs[i+1])));
        ['baseline','idea','metric','guard','shift','reject','pilot'].forEach(row);
        if(checks().length) items.push('## '+t('To investigate','待核查'),checks().map(s=>'- [ ] '+s).join('\n'));
        return items.filter(Boolean).join('\n\n')+'\n';
    }

    function field(k,large=false,hint=fields[k][2+Number(zh)]){
        const a=' data-field="'+k+'" maxlength="2000" placeholder="'+esc(hint)+'"';
        const input=choices[k]?'<select data-field="'+k+'"><option value="">'+t('Any / other','不限或其他')+'</option>'+
            choices[k].map(x=>'<option value="'+esc(x)+'"'+(d[k]===x?' selected':'')+'>'+esc(k==='mode'?name(mode[x]):x)+'</option>').join('')+'</select>':
            large?'<textarea rows="2"'+a+'>'+esc(d[k])+'</textarea>':'<input type="text"'+a+' value="'+esc(d[k])+'">';
        return '<label class="'+(large?'full':'')+'">'+label(k)+input+'</label>';
    }
    const btn=(key,text,style='textlink')=>'<button class="'+style+'" data-do="'+key+'">'+text+'</button>';
    function matches(){
        const terms=searchTerms(query);
        const list=papers.filter(p=>(!strict||((!d.task||p.task===d.task)&&(!d.method||p.methods.includes(d.method)))) &&
            terms.every(test=>test(searchable.get(p.id))));
        function score(p){
            const fit={simulation:p.simulation,hardware:p.hardware,theory:p.conditions,logs:p.assets.dataset};
            return Number(p.task===d.task)+Number(p.methods.includes(d.method))+Number(!!fit[d.mode]);
        }
        return list.sort((a,b)=>score(b)-score(a)||b.posted.localeCompare(a.posted));
    }
    function results(){
        const list=matches();
        el('plan-count').textContent=list.length+t(' matches',' 篇匹配');
        el('plan-candidates').innerHTML=list.map(p=>{
            const chips=[p.task,...p.methods,p.evidence,p.simulation&&'Simulation',p.hardware&&'Hardware',p.assets.dataset&&'Dataset'];
            return '<article>'+trigger(p,p.title)+'<small>'+esc(chips.filter(Boolean).join(' · '))+'</small>'+
                '<p>'+esc(p.summary)+'</p><div class="plan-actions">'+roles.map((r,i)=>
                '<button class="outline" data-assign="'+i+'" data-paper="'+p.id+'"'+(selected().includes(p.id)||d['ref'+i]?' disabled':'')+'>'+
                (d['ref'+i]===p.id?'✓ ':'+ ')+name(r)+'</button>').join('')+'</div></article>';
        }).join('')||'<p>'+t('No matches. Clear the keywords, relax filters or record another source below.','没有匹配项。请清空关键词、取消筛选，或在下方记录库外论文。')+'</p>';
    }
    function shelf(){
        return roles.map((r,i)=>{
            const p=byId.get(d['ref'+i]);
            return p?'<div class="plan-reference">'+trigger(p,p.tags[0])+' · '+btn('remove'+i,t('Remove','移除'))+
                '<p>'+esc(p.audit?name(p.audit):p.reading?.limits||p.limit||p.conditions||p.summary)+
                '</p><small>'+esc(p.locator)+'</small>'+field('note'+i,true)+'</div>':'';
        }).join('');
    }
    function panel(){
        if(step===0) return '<div class="plan-fields">'+['task','method','scene','risk','mode','asset'].map(k=>field(k)).join('')+
            field('variable',true)+'</div><p class="plan-hint" id="plan-tip"></p>';
        if(step===1) return '<p>'+t('Choose one paper per role. Open the title to inspect its evidence. Remove a paper before replacing it.',
            '每种用途可选一篇。点击题名查看证据，更换时先移除原条目。')+'</p><div id="plan-shelf">'+shelf()+'</div>'+
            '<div class="plan-actions">'+btn('picks',t('Use comparison picks','导入对比栏已选论文'),'outline')+
            '<span id="plan-count" role="status"></span></div><label>'+t('Search the collection','库内查找')+
            '<input type="search" id="plan-search" value="'+esc(query)+'" placeholder="CBF, VLA, arXiv ID"></label>'+
            '<label class="plan-check"><input id="plan-strict" type="checkbox" '+(strict?'checked':'')+'>'+
            t('Apply task and method filters','使用任务与方法筛选')+' · '+esc([d.task,d.method].filter(Boolean).join(' / ')||t('All','全部'))+'</label>'+
            '<small>'+t('Sorted by matching task, method and evidence tags, then first posting date. Check relevance yourself.',
            '按任务、方法与验证条件的标签重合数排序，同分按首发时间从新到旧。相关性需自行判断。')+'</small>'+
            '<div id="plan-candidates" tabindex="0"></div>'+field('outside',true)+field('delta',true);
        if(step===2) return '<div class="plan-fields">'+field('benchmark')+'<div id="plan-bench"></div>'+field('baseline')+field('idea')+
            ['metric','guard','shift','reject','pilot'].map(k=>field(k,true)).join('')+'</div>';
        return '<p>'+t('Edit any question to replace the suggestion. Clear the field to restore it.',
            '可独立改写任意问题。清空相应输入框即可恢复自动建议。')+'</p>'+
            ['question','study0','study1','study2'].map((k,i)=>field(k,true,suggestions()[i])).join('')+
            '<div class="plan-actions">'+btn('md',t('Export Markdown','导出 Markdown'),'solid')+
            btn('json',t('Save editable JSON','保存可编辑 JSON'),'outline')+'</div><pre id="plan-output" tabindex="0"></pre>';
    }
    function preview(){
        const qs=questions(),missing=checks();
        if(step===2){
            const b=benchmarks.find(entry=>entry.name===d.benchmark);
            el('plan-bench').innerHTML=b?'<small>'+esc(name(b.metric))+' '+link(b.source,t('Source','官方来源'))+'</small>':
                '<small>'+t('Optional. Choose a benchmark for context or specify your own metrics below.','可选。选择评测基准作参考，也可以直接填写自己的指标。')+'</small>';
        }
        if(step===0) el('plan-tip').textContent=guidance();
        if(step===3) el('plan-output').textContent=markdown();
        const ready=d.scene.trim()&&d.risk.trim()&&d.variable.trim();
        const complete=ready&&d.idea.trim()&&d.baseline.trim()&&d.metric.trim();
        const lead=d.question.trim()||(complete?qs[0]:t('Which failure matters to you, and what can you measure that a standard test misses?',
            '你最关心哪种失败？常规评测漏掉了什么，而你恰好能测量它？'));
        el('plan-preview').innerHTML='<div class="label">'+t('Working question','研究问题草稿')+'</div><h4>'+esc(lead)+'</h4><ol>'+
            stages.map((s,i)=>'<li><b>'+name(s)+'</b><p>'+esc(d['study'+i].trim()||([ready,complete&&d.guard.trim(),d.shift.trim()][i]?qs[i+1]:[
                t('Name the task, failure and variable.','写下场景、失败现象与变量。'),t('Compare two alternatives on the same measure.','选定两种方案、主指标和控制条件。'),
                t('Change one condition and look for a reversal.','只改变一个条件，观察结论会不会反转。')][i]))+'</p></li>').join('')+'</ol>'+
            '<div class="plan-sub">'+t('Reading list','已选文献')+' · '+selected().length+' / 3</div>'+
            selected().map(id=>'<p>'+trigger(byId.get(id),byId.get(id).tags[0])+'</p>').join('')+
            (missing.length?'<div class="plan-sub">'+t('Next checks','待核查')+'</div><ul>'+missing.slice(0,step===3?missing.length:2).map(s=>'<li>'+s+'</li>').join('')+'</ul>':'')+
            '<small>'+caution()+'</small>';
    }
    function render(){
        root.lang=t('en','zh-CN');
        el('plan-body').hidden=false;
        el('plan-open').hidden=true;
        el('plan-body').innerHTML='<div class="research-head"><h2 id="plan-title">'+t('Design your research path','设计我的研究主线')+'</h2>'+
            '<div class="plan-actions">'+btn('lang',t('中文','English'),'zh')+btn('collapse',t('Collapse ↑','收起 ↑'))+'</div></div>'+
            '<p class="plan-hint">'+t('Works offline. Save a JSON file before closing or reloading to continue later.',
                '全程离线。关闭或刷新前请保存 JSON 草稿，下次导入即可继续。')+'</p>'+
            '<div class="plan-actions">'+btn('novelty',t('Check novelty','检索与验证新颖性'))+btn('example',t('Try a grasping example','载入抓取示例'))+btn('new',t('Start over','新建'))+
            btn('json',t('Save draft','保存草稿'))+btn('import',t('Open draft','导入草稿'))+(undo?btn('undo',t('Undo replacement','撤销替换')):'')+
            '<input type="file" hidden id="plan-file" accept=".json,application/json"></div><div id="plan-status" role="status"></div>'+
            '<div class="plan-steps">'+steps.map((s,i)=>'<button data-step="'+i+'" aria-pressed="'+(i===step)+'">0'+(i+1)+' · '+name(s)+'</button>').join('')+
            '</div><div class="plan-layout"><div class="plan-editor">'+panel()+'<div class="plan-actions">'+
            (step?btn('back',t('← Previous','← 上一步'),'outline'):'')+(step<3?btn('next',name(steps[step+1])+' →','solid'):'')+
            '</div></div><aside id="plan-preview"></aside></div>';
        if(step===1) results();
        preview();
    }

    const status=s=>el('plan-status').textContent=s;
    function open(chinese=zh){
        zh=chinese;
        render();
        root.scrollIntoView();
    }
    function replace(next,cn=zh,at=0){
        undo={data:d,zh,step};
        d=next;zh=cn;step=at;query='';strict=true;
        open();
    }
    function decode(text){
        const file=JSON.parse(text), data=file.data, keys=Object.keys(blank());
        // Drafts from v0.4 predate the optional benchmark field.
        if(file.format==='research-path-v1'&&data&&typeof data==='object'&&!Object.hasOwn(data,'benchmark')) data.benchmark='';
        if(file.format!=='research-path-v1'||typeof file.zh!=='boolean'||!data||
            Object.keys(data).length!==keys.length||
            keys.some(k=>typeof data[k]!=='string'||data[k].length>2000)||
            Object.entries(choices).some(([k,opts])=>data[k]&&!opts.includes(data[k]))) throw Error('format');
        const ids=roles.map((_,i)=>data['ref'+i]).filter(Boolean);
        if(ids.some(i=>!byId.has(i))||new Set(ids).size!==ids.length) throw Error('papers');
        return file;
    }
    function download(type){
        const json=type==='json';
        const body=json?JSON.stringify({format:'research-path-v1',zh,data:d},null,2):markdown();
        const url=URL.createObjectURL(new Blob([body],{type:json?'application/json':'text/markdown;charset=utf-8'}));
        const a=document.createElement('a');
        a.href=url;
        a.download='research-path-'+Date.now()+'.'+type;
        document.body.append(a);
        a.click();
        a.remove();
        setTimeout(()=>URL.revokeObjectURL(url),30000);
    }
    root.addEventListener('change',async e=>{
        if(e.target.id!=='plan-file'||!e.target.files.length)return;
        const file=e.target.files[0];
        try{
            if(file.size>400000)throw Error('size');
            const next=decode(await file.text());
            replace(next.data,next.zh);
            status(t('Draft loaded.','已导入草稿。'));
        }catch{
            status(t('Cannot read this draft. Check the JSON version and paper IDs. Your current plan is unchanged.',
                '无法导入，请检查 JSON 版本和论文编号。原草稿保持不变。'));
        }finally{e.target.value='';}
    });
    root.addEventListener('input',e=>{
        const k=e.target.dataset.field;
        if(k){d[k]=e.target.value;preview();}
        if(e.target.id==='plan-search'){query=e.target.value;results();}
        if(e.target.id==='plan-strict'){strict=e.target.checked;results();}
    });
    function updatePapers(){
        const top=el('plan-candidates').scrollTop;
        el('plan-shelf').innerHTML=shelf();
        results();preview();
        el('plan-candidates').scrollTop=top;
        el('plan-shelf').scrollIntoView({block:'nearest'});
    }
    root.addEventListener('click',e=>{
        const b=e.target.closest('button');
        if(!b||b.disabled)return;
        const {do:action,step:tab,assign,paper}=b.dataset;
        if(tab!=null||action==='next'||action==='back'){
            step=tab!=null?Number(tab):step+(action==='next'?1:-1);
            render();
            const current=root.querySelector('[aria-pressed=true]');
            current.focus({preventScroll:true});
            current.parentNode.scrollIntoView();
        }else if(assign!=null){
            if(selected().includes(paper)||d['ref'+assign])return;
            d['ref'+assign]=paper;
            updatePapers();
            root.querySelector('[data-field=note'+assign+']').focus();
        }else if(action?.startsWith('remove')){
            const i=action.at(-1);
            undo={data:d,zh,step};
            d={...d,['ref'+i]:'',['note'+i]:''};
            render();
            status(t('Paper and note removed. Use Undo replacement to recover them.','已移除论文与笔记，点击撤销替换可恢复。'));
        }else if(action==='picks'){
            const incoming=picks.filter(id=>!selected().includes(id));
            const n=selected().length;
            for(let i=0;i<3&&incoming.length;i++)if(!d['ref'+i])d['ref'+i]=incoming.shift();
            updatePapers();
            status(selected().length===n?t('No new picks or no free roles.','没有新增论文或没有空位。'):
                t('Added in selection order. Check the assigned roles.','按选择顺序填入空位，请核对用途。'));
        }else if(action==='lang')open(!zh);
        else if(action==='novelty')novelty.fromPlan(zh,d,questions()[0],selected());
        else if(action==='example'){replace(sample());status(t('Illustrative draft. Check each source before using it.','这是演示草稿，使用前请逐篇核查。'));}
        else if(action==='new')replace(blank());
        else if(action==='undo'&&undo){d=undo.data;step=undo.step;zh=undo.zh;undo=null;open();}
        else if(action==='import')el('plan-file').click();
        else if(action==='md'||action==='json')download(action);
        else if(action==='collapse'){
            el('plan-body').hidden=true;el('plan-open').hidden=false;
            el('plan-en').focus({preventScroll:true});root.scrollIntoView();
        }
    });
    el('plan-en').onclick=()=>open(false);
    el('plan-cn').onclick=()=>open(true);
    return {open,hasDraft:()=>Object.values(d).some(v=>v.trim()),useQuestion(data,cn){
        const draft={...blank(),...data};
        decode(JSON.stringify({format:'research-path-v1',zh:cn,data:draft}));
        replace(draft,cn);
        status(t('Question loaded. Verify source roles and add your resources. Undo restores the previous draft.',
            '已载入选题。请核对文献用途并补充个人资源。撤销替换可恢复上一份草稿。'));
    },appendReview(text,cn){
        const current=d.outside.trim();
        const outside=current.endsWith(text)?current:[current,text].filter(Boolean).join('\n\n');
        if(outside.length>2000)return false;
        const existing=Object.values(d).some(v=>v.trim());
        replace({...d,outside},existing?zh:cn,1);
        status(t('Review added to search notes. Undo restores the previous draft.','核对结果已加入库外检索记录，可撤销恢复上一份草稿。'));
        root.querySelector('[data-field=outside]').focus({preventScroll:true});
        return true;
    },useBenchmark(name,cn){
        // Keep the language of a plan already in progress.
        const existing=Object.values(d).some(value=>value.trim());
        replace({...d,benchmark:name},existing?zh:cn,2);
        status(t('Benchmark selected. Existing metrics were preserved.','已选评测基准，保留原有指标。'));
    }};
})();
