// Only the curated catalog has evidence annotations. The daily feed stays independent.
function inEvidence(p,key) {
    return key==='Context' ? ['Survey','Perspective','Infrastructure'].includes(p.evidence) : p.evidence===key;
}
const evidenceView=(()=>{
    const axes={focus:['Intervention','干预环节'],area:['Primary area','主要研究方向'],task:['Task','任务']};
    const checks={real:['Hardware','真机'],guarantee:['Conditional guarantee','条件保证'],
        code:['Code available','有代码'],open:['Verified license','已核实许可']};
    const tasks=[...new Set(papers.map(p=>p.task))].sort();
    const systems=[...new Set(papers.map(p=>p.system).filter(Boolean))].sort();
    const zhNames=new Map([
        ['Navigation','导航'],['Control design','控制设计'],['Manipulation','操作'],['Policy learning','策略学习'],
        ['Semantic safety','语义安全'],['Synthesis','综合研究'],['Human interaction','人机交互'],
        ['Locomotion','运动控制'],['Motion planning','运动规划'],['Lab apparatus','实验装置'],
        ['Ground vehicle','地面车辆'],['Aerial robot','空中机器人'],['Arm or manipulator','机械臂'],
        ['Legged robot','足式机器人'],['Virtual environment','虚拟环境'],['Data or video','数据或视频'],
        ['Orientation','基础与综述'],['Model safety','模型安全'],['Perception','感知'],['Learning','学习'],
        ['Planning','规划'],['Control & verification','控制与验证'],['Physical interaction','物理交互'],['Evaluation','评测']
    ]);
    const name=(s,lang=language)=>lang && zhNames.has(s)?zhNames.get(s):s;
    let axis='focus',filters={};
    function read(params) {
        axis=Object.hasOwn(axes,params.get('axis'))?params.get('axis'):'focus';
        filters={};
        if (tasks.includes(params.get('mTask'))) filters.task=params.get('mTask');
        if (systems.includes(params.get('mSystem'))) filters.system=params.get('mSystem');
        for (const k of (params.get('require')||'').split(','))
            if (Object.hasOwn(checks,k)) filters[k]='1';
    }
    function store(params) {
        if (axis!=='focus') params.set('axis',axis);
        if (filters.task) params.set('mTask',filters.task);
        if (filters.system) params.set('mSystem',filters.system);
        const required=Object.keys(checks).filter(k=>filters[k]);
        if (required.length) params.set('require',required.join(','));
    }
    function anchor() {
        const params=new URLSearchParams({topic:'matrix'});
        if (language) params.set('lang','zh');
        store(params);
        return share('#research?'+params);
    }
    function selected() {
        return papers.filter(p=>Object.keys(filters).every(k=>k==='code'?p.assets.code:
            flags[k]?p[flags[k]]:p[k]===filters[k]));
    }
    function groups() {
        if (axis==='focus') return synthesis.groups.map(g=>[g.key,g.name[language]]);
        if (axis==='area') return categories.map(c=>[c.id,name(c.short)]);
        return tasks.filter(t=>!filters.task||t===filters.task).map(t=>[t,name(t)]);
    }
    function groupOf(p) {
        return axis==='focus'?focusKey.get(p.stage):axis==='area'?p.categories[0]:p.task;
    }
    function rows(list) {
        return [...groups(),['',tr('All selected','所选合计')]].map(([key,label])=>{
            const subset=key?list.filter(p=>groupOf(p)===key):list;
            const counts=synthesis.columns.map(([k])=>k==='Total'?subset.length:
                subset.filter(p=>k==='Hardware'?p.hardware:inEvidence(p,k)).length);
            return {key,label,counts,total:subset.length};
        });
    }
    function drill(n,params,label,text=n) {
        if (!n) return esc(text);
        const query=new URLSearchParams({...filters,...params});
        if (language) query.set('lang','zh');
        return '<a data-cell href="#papers?'+esc(query)+'" aria-label="'+esc(label)+' · '+n+'">'+esc(text)+'</a>';
    }
    function tableRow({key,label,counts,total}) {
        const params=key?{[axis]:key}:{};
        if (params.area) params.primary='1';
        const cells=counts.map((n,i)=>{
            const col=synthesis.columns[i],k=col[0];
            const query=k==='Total'?{}:k==='Hardware'?{real:1}:{evidence:k};
            const pct=k!=='Total' && total?Math.round(100*n/total):null;
            const shade=pct?' style="background:rgba(0,120,110,'+(.035+.17*pct/100)+')"':'';
            return '<td'+shade+'><small>'+local(col)+'</small>'+
                drill(n,{...params,...query},label+' · '+col[language])+
                (pct===null?'':'<span class="ev-pct">'+pct+'%</span>')+'</td>';
        });
        return '<tr><th scope="row">'+esc(label)+'</th>'+cells.join('')+'</tr>';
    }
    function select(key,label,options,value) {
        return '<label>'+label+'<select id="ev-'+key+'" data-ev="'+key+'">'+
            options.map(([id,text])=>'<option value="'+esc(id)+'" '+(value===id?'selected':'')+'>'+esc(text)+'</option>').join('')+'</select></label>';
    }
    function controlsHTML() {
        const all=tr('All','全部');
        return '<div class="ev-controls">'+select('axis',tr('Group by','分组依据'),Object.entries(axes).map(([k,v])=>[k,v[language]]),axis)+
            select('task',tr('Task','任务'),[['',all],...tasks.map(t=>[t,name(t)])],filters.task)+
            select('system',tr('System','系统'),[['',all],...systems.map(s=>[s,name(s)])],filters.system)+'</div>'+
            '<div class="ev-tools">'+Object.entries(checks).map(([k,v])=>'<label><input type="checkbox" id="ev-'+k+'" data-ev="'+k+'" '+
                (filters[k]?'checked':'')+'> '+local(v)+'</label>').join('')+
            '<button class="textlink" id="ev-reset">'+tr('Reset','重置')+'</button></div>';
    }
    function intersections(list) {
        const guaranteed=list.filter(p=>p.conditions);
        const trials=guaranteed.filter(p=>p.hardware);
        const licensed=trials.filter(p=>p.license);
        const parts=[
            [list.length,{},tr('Selected papers','筛选结果')],
            [guaranteed.length,{guarantee:1},tr('With guarantees','其中有条件保证')],
            [trials.length,{guarantee:1,real:1},tr('Also tested on hardware','其中还报告真机实验')],
            [licensed.length,{guarantee:1,real:1,open:1},tr('Also license-verified','其中还核实了代码许可')]
        ];
        return '<div class="ev-chain" role="status">'+parts.map(([n,q,label])=>'<div><b>'+drill(n,q,label)+'</b>'+label+'</div>').join('')+'</div>';
    }
    function examples(list) {
        const pairs=paths.map(d=>d.examples).filter(ids=>ids.every(id=>list.some(p=>p.id===id)));
        if (!pairs.length) return '';
        return '<div class="ev-tools ev-examples"><b>'+tr('Compare within this selection','对比所选范围内的论文')+'</b>'+
            pairs.map(ids=>'<button class="textlink" data-pair="'+ids.join(',')+'" '+(picks.length?'disabled':'')+'>'+
                ids.map(id=>esc(short(byId.get(id)))).join(' × ')+' ↗</button>').join('')+
            '<span class="already">'+tr('Clear selected papers to load an example.','清空已选论文后可载入示例。')+'</span></div>';
    }
    function render() {
        const list=selected();
        return '<div id="ev-view">'+controlsHTML()+intersections(list)+
            '<p>'+tr('Counts cover the curated library only. Select a count, then use + Compare on two or three papers.',
                '仅统计精选库。点击数字查看对应论文，点 + Compare 可任选两到三篇对比。')+'</p>'+
            (list.length?'<button class="textlink" id="ev-gaps">'+tr('Find topics for this selection','从所选论文找选题')+' →</button>'+examples(list)+
            '<div class="ev-tools ev-files"><button class="textlink" id="ev-table">'+tr('Matrix CSV','矩阵 CSV')+'</button>'+
            '<button class="textlink" id="ev-records">'+tr('Paper records CSV','逐篇证据 CSV')+'</button>'+
            '<button class="textlink" data-copy="matrixLink">'+tr(offline?'Copy offline anchor':'Copy view link',offline?'复制离线锚点':'复制筛选链接')+
            '</button><span role="status"></span><code hidden id="matrixLink">'+esc(anchor())+'</code></div>'+
            '<small>'+tr('Shading and percentages show the share of each row. Hardware overlaps the five evidence types. Zero means no matching record in this sample.',
                '底色和百分比表示行内占比。前五列按主要证据互斥计数，真机列可与它们重叠。零仅表示当前样本无匹配记录。')+'</small>'+
            '<table aria-label="'+tr('Safety evidence matrix','安全证据矩阵')+'"><thead><tr><th scope="col">'+local(axes[axis])+'</th>'+
            synthesis.columns.map(c=>'<th scope="col">'+local(c)+'</th>').join('')+'</tr></thead><tbody>'+
            rows(list).map(tableRow).join('')+'</tbody></table>'+
            '<details><summary>'+tr('Counting rules and intervention groups','计数口径与干预分组')+'</summary><p>'+
            tr('Each paper has one primary area, task and intervention group. Context includes reviews, perspectives and tools. Hardware tests do not establish that all guarantee assumptions held.',
               '每篇论文按一个主方向、一项任务和一个干预组归类。背景包括综述、观点和工具。真机实验本身不足以证明保证所需的假设都成立。')+'</p>'+
            synthesis.groups.map(g=>'<p><b>'+local(g.name)+'</b> · '+esc(g.stages.join(', '))+'</p>').join('')+'</details>':
            '<p class="ev-empty">'+tr('No matches. Remove a filter or reset this view.','没有匹配记录。请取消部分条件或重置。')+'</p>')+'</div>';
    }
    function download(file,mime,text) {
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([text],{type:mime+';charset=utf-8'}));
        a.download=file;
        a.click();
        setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    }
    function csv(file,records) {
        const quote=v=>'"'+String(v).replace(/^(?=\s*[=+@-])/,"'").replaceAll('"','""')+'"';
        download(file+'.csv','text/csv','\ufeff'+records.map(row=>row.map(quote).join(',')).join('\r\n')+'\r\n');
    }
    const source=p=>p.assets['full text']||p.paper;
    const limitOf=p=>p.reading?.limits||p.limit;
    function exportRecords() {
        const reported=v=>v?'reported':'unverified';
        csv('evidence-papers',[['arXiv','Title','Primary area','Task','System','Stage','Evidence','Summary','Conditions','Hardware',
            'Simulation','Platform','Limits','Code','License','Source','Locator','View'],...selected().map(p=>
            ['arXiv:'+p.id,p.title,cat(p.categories[0]).name,p.task,p.system,p.stage,p.evidence,p.summary,p.conditions,
             reported(p.hardware),reported(p.simulation),p.platform,limitOf(p),p.assets.code,p.license,source(p),p.locator,anchor()]
             .map(v=>v||'unverified'))]);
    }
    function refresh(id) {
        el('essay').innerHTML=render();
        save('research');
        el(id).focus({preventScroll:true});
    }
    el('essay').addEventListener('change',e=>{
        const k=e.target.dataset.ev;
        if (!k) return;
        if (k==='axis') axis=e.target.value;
        else if (e.target.type==='checkbox'?e.target.checked:e.target.value) filters[k]=e.target.type==='checkbox'?'1':e.target.value;
        else delete filters[k];
        refresh(e.target.id);
    });
    el('essay').addEventListener('click',e=>{
        if (e.target.id==='ev-gaps') gaps.open(!!language,filters.task||'',selected().map(p=>p.id));
        if (e.target.id==='ev-reset') {read(new URLSearchParams());refresh('ev-axis')}
        if (e.target.id==='ev-records') exportRecords();
        if (e.target.id==='ev-table') csv('evidence-matrix',[[axes[axis][language],...synthesis.columns.map(c=>c[language]),'View'],
            ...rows(selected()).map(r=>[r.label,...r.counts,anchor()])]);
    });

    // Each line is derived from the selected records or the catalog's authored reading guides.
    function analysis(list,lang) {
        const t=(en,zh)=>lang?zh:en;
        const labels=items=>items.map(p=>short(p)).join(' / ');
        const unique=key=>[...new Set(list.map(p=>p[key]))];
        const methods=list[0].methods.filter(m=>list.every(p=>p.methods.includes(m)));
        const tasks=unique('task').map(k=>name(k,lang)).join(' / ');
        const types=unique('evidence').map(k=>synthesis.columns.find(c=>c[0]===k)?.[lang]||k).join(' / ');
        const hardware=list.filter(p=>p.hardware),guarantees=list.filter(p=>p.conditions);
        const facts=[
            [t('Task','任务'),tasks],[t('Evidence','主要证据'),types],
            [t('Hardware reported','报告真机'),hardware.length+' / '+list.length],
            [t('Conditional guarantees','条件保证'),guarantees.length+' / '+list.length]
        ];
        const checks=[];
        const pairs=[];
        for (const [i,a] of list.entries()) for (const b of list.slice(i+1)) {
            const common=a.methods.filter(m=>b.methods.includes(m));
            const task=a.task===b.task?t('same task','任务相同'):t('different tasks','任务不同');
            const system=!a.system || !b.system?t('system unverified','系统未核实'):
                a.system===b.system?t('same system category','系统类别相同'):t('different system categories','系统类别不同');
            const stage=a.stage===b.stage?t('same intervention','干预环节相同'):t('different interventions','干预环节不同');
            const method=common.length?common.join(' / '):t('no shared method tag','无共同方法标签');
            pairs.push([short(a)+' × '+short(b),task,system,stage,method].join(' · '));
        }
        if (unique('task').length>1) checks.push(t(
            'Tasks differ. Define a common failure event and exposure unit before comparing rates across tasks.',
            '任务不同。跨任务比较违规率之前，先统一失败事件和风险暴露单位。'));
        else if (unique('platform').length>1 || !list[0].platform) checks.push(t(
            'The task label matches, but the platform records differ or are incomplete. Match scenes, initial states and trial lengths before comparing rates.',
            '任务标签相同，但实验平台记录有差异或不完整。比较违规率前，请配平场景、初始状态和试验时长。'));
        else checks.push(t('Check that the shared platform uses the same split, trial budget and stopping rule.',
            '平台记录相同。请核对测试集划分、试验次数和终止规则是否一致。'));
        if (list.length===3 && methods.length) checks.push(t('Shared method tags · ','共同方法标签 · ')+methods.join(' / '));
        if (list.some(p=>inEvidence(p,'Context'))) checks.push(t(
            'Keep surveys, perspectives and tools separate from individual experimental outcomes.',
            '综述、观点和工具用于界定问题，请与独立实验的结果分开看。'));
        if (list.some(p=>p.evidence==='Formal') && list.some(p=>p.evidence==='Statistical'))
            checks.push(t('Compare the formal model bounds with the statistical coverage assumptions. State which event is covered, over which horizon and under which distribution.',
                '分别核对形式保证的模型边界和统计保证的覆盖假设。写清受保障的事件、时间范围和适用分布。'));
        else if (guarantees.length) checks.push(t(
            'Check the assumptions in each trial before applying the guarantee for ','逐次核对实验是否满足以下论文的保证前提 · ')+labels(guarantees)+t('.','。'));
        else checks.push(t('No conditional guarantee is indexed for this selection. Keep conclusions within the reported evaluation settings.',
            '本组未收录条件保证。结论应限定在原文报告的评测条件内。'));
        const missing=list.filter(p=>!p.hardware);
        if (missing.length) checks.push(t('Hardware evidence unverified in this index · ','本库尚未核实真机证据 · ')+labels(missing));
        for (const p of list) if (p.audit) checks.push(short(p)+' · '+p.audit[lang]);
        const sections=[[t('Pairwise comparison','逐对核对'),pairs],[t('Comparability checks','可比性核查'),checks]];
        const has=id=>list.some(p=>p.id===id);
        const guide=synthesis.cases.find(c=>c.steps.filter(s=>has(s[0])).length>=2);
        if (guide) {
            const selectedSteps=guide.steps.filter(s=>has(s[0]));
            const scope=selectedSteps.length===list.length?'':selectedSteps.map(s=>short(byId.get(s[0]))).join(' × ')+' · ';
            sections.push([scope+guide.title[lang],selectedSteps.map(s=>s[1+lang]).concat(guide.gap[lang])]);
            sections.push([t('Proposed test','建议验证方法'),[guide.test[lang],guide.metric[lang]]]);
        } else {
            const path=paths.find(d=>d.examples.every(has));
            if (path) sections.push([labels(path.examples.map(id=>byId.get(id)))+' · '+t('Reading question','对读问题'),[lang?path.zh:path.hint]]);
        }
        return {facts,sections};
    }
    function panel(list,lang) {
        const {facts,sections}=analysis(list,lang);
        return '<div class="ev-analysis" lang="'+(lang?'zh-CN':'en')+'"><div class="ev-tools"><h3>'+
            (lang?'跨论文分析':'Cross-paper analysis')+'</h3><button class="textlink" id="ev-lang">'+(lang?'English':'中文分析')+
            '</button><button class="textlink" id="ev-ideas">'+(lang?'从这组论文找选题':'Find related topics')+
            '</button><button class="textlink" id="ev-report">'+(lang?'导出 Markdown':'Export Markdown')+'</button></div>'+
            '<div class="ev-facts">'+facts.map(([k,v])=>'<div>'+esc(k)+'<strong>'+esc(v)+'</strong></div>').join('')+'</div>'+
            sections.map(([title,lines],i)=>'<div class="ev-section"><h4>'+esc(title)+'</h4>'+
                (i>1?lines.map(l=>'<p>'+esc(l)+'</p>').join(''):'<ul>'+lines.map(l=>'<li>'+esc(l)+'</li>').join('')+'</ul>')+'</div>').join('')+'</div>';
    }
    function exportReport(list,lang,url) {
        const {facts,sections}=analysis(list,lang);
        const t=(en,zh)=>lang?zh:en;
        const unknown=t('Unverified','未核实');
        const doc=['# '+t('Cross-paper analysis','跨论文分析'),'Awesome Safe Embodied AI · '+url,
            list.map((p,i)=>(i+1)+'. '+short(p)+' · '+p.title).join('\n'),
            facts.map(([k,v])=>'- **'+k+'** · '+v).join('\n')];
        for (const [title,lines] of sections) doc.push('## '+title,lines.map(l=>'- '+l).join('\n'));
        doc.push(t('Unverified fields indicate gaps in the index. Check claims against the original papers.',
            '未核实仅表示本库记录不完整。请回到原论文核对主张。'));
        for (const p of list) doc.push('## '+short(p)+' · '+p.title,
            p.authors.join(', ')+' · '+p.posted+' · [arXiv '+p.id+']('+p.paper+')',
            [p.task,p.stage,p.platform||unknown,p.evidence].join(' · '),p.summary,
            [[t('Hardware','真机'),p.hardware?t('Reported','已报告'):unknown],
             [t('Simulation','仿真'),p.simulation?t('Reported','已报告'):unknown],
             [t('Assumptions','成立条件'),p.conditions],[t('Limits','局限'),limitOf(p)],
             [t('Code','代码'),p.assets.code],[t('License','许可'),p.license],
             [t('Source','原文定位'),'['+p.locator+']('+source(p)+')']].map(([k,v])=>'- **'+k+'** · '+(v||unknown)).join('\n'));
        download('comparison-'+list.map(p=>p.id).join('-')+'.md','text/markdown',doc.join('\n\n')+'\n');
    }
    return {read,store,render,panel,exportReport,name};
})();
let comparisonLang=0;
