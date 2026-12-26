// Searches and reading notes live in memory. URLs only carry public catalog choices.
const novelty=(()=>{
    const root=el('novelty'),body=el('nv-body'),sessions=new Map();
    const dimensions=[['Task or setting','任务与场景'],['Method or mechanism','方法与机制'],['Evaluation or metric','评测与指标']];
    const decisions=[['Not checked','未核对'],['Same','相同'],['Different','不同'],['Unclear','原文不明确']];
    const origins={curated:['Curated','精选库'],daily:['Recent arXiv','近期 arXiv'],crossref:['Crossref','Crossref'],manual:['Added manually','手动补充']};
    let zh=false,s,key,controller,visible=6,remote=[],pending=0;
    const t=(a,b)=>zh?b:a;
    const local=pair=>pair[Number(zh)];
    const time=()=>new Date().toISOString().slice(0,19)+'Z';
    const clean=x=>typeof x==='string'?x.replace(/\s+/g,' ').trim():'';
    const fieldText=x=>' '+fmt(x)+' ';
    const known=new Map();
    const catalog=[];
    const doiURL=id=>'https://doi.org/'+encodeURIComponent(id).replaceAll('%2F','/');
    function add(p,source,day){
        if(known.has(p.id))return;
        const curated=source==='curated',pub=p.publication;
        const title=[p.title,pub?.title].filter(Boolean);
        const desc=curated?[p.summary,p.task,p.stage,p.platform,p.conditions,...p.tags,...p.methods,p.reading?.limits]:[p.abstract];
        const row={source,title:p.title,url:'https://arxiv.org/abs/'+p.id,id:p.id,date:day,doi:pub?.doi||'',
            locate:curated?p.locator:'',description:curated?p.summary:p.abstract,
            titles:title.map(fieldText),fields:desc.filter(Boolean).map(fieldText)};
        catalog.push(row);known.set(p.id,row);
    }
    papers.forEach(p=>add(p,'curated',p.posted));
    for(const day of discovery.days)day.papers.forEach(p=>add(p,'daily',day.date));
    function identity(raw){
        raw=raw.toWellFormed();
        if(/^https?:\/\/(?:dx\.)?doi\.org\//i.test(raw)){
            try{raw=decodeURIComponent(raw)}catch{return ''}
        }
        const v=raw.trim().replace(/^https?:\/\/(?:dx\.)?doi\.org\//i,'').replace(/^doi:\s*/i,'');
        const arxiv=v.match(/^(?:(?:https?:\/\/(?:www\.)?arxiv\.org\/(?:abs|pdf)\/)|arxiv:\s*|10\.48550\/arxiv\.)?(\d{4}\.\d{4,5})(?:v\d+)?(?:\.pdf)?\/?$/i);
        if(arxiv)return 'https://arxiv.org/abs/'+arxiv[1];
        if(/^10\.\d{4,9}\/[^\s<>"]+$/i.test(v)){
            const p=catalog.find(r=>r.doi.toLowerCase()===v.toLowerCase());
            return p?p.url:doiURL(v.toLowerCase());
        }
        try{
            const u=new URL(raw);
            if(u.protocol==='https:'&&!u.username&&!u.password)return u.href;
        }catch{}
        return '';
    }
    function concepts(query){
        const seen=new Set(),groups=[];
        for(const match of query.matchAll(/"([^"]+)"|[^\s,，"]+/gu)){
            const token=fmt(match[1]||match[0]);
            if(!token)continue;
            const variants=synonyms.find(g=>g.includes(token))||[token];
            if(seen.has(variants[0]))continue;
            seen.add(variants[0]);groups.push({token,variants:variants.map(fieldText)});
        }
        return groups;
    }
    function runLocal(){
        const terms=concepts(s.query),url=identity(s.query),rows=[];
        for(const p of catalog){
            let titles=0;
            const hits=[];
            for(const term of terms){
                const matches=field=>term.variants.some(v=>field.includes(v));
                if(p.titles.some(matches)){titles++;hits.push(term.token)}
                else if(p.fields.some(matches))hits.push(term.token);
            }
            const min=s.match==='all'?terms.length:s.match==='any'?1:Math.min(2,terms.length);
            if(url?p.url===url:terms.length&&hits.length>=min)
                rows.push({...p,hits,rank:hits.length,titles});
        }
        return rows.sort((a,b)=>b.rank-a.rank||b.titles-a.titles||b.date.localeCompare(a.date));
    }
    function fresh(question='',query='',ids=[],proposal=['','','']){
        return {question,query,proposal,ids,match:'two',notes:[],log:[],conclusion:''};
    }
    function activate(id,cn,initial){
        controller?.abort();controller=null;pending++;remote=[];visible=6;
        zh=cn;key=id;
        if(!sessions.has(id))sessions.set(id,initial);
        s=sessions.get(key);
        el('nv-intro').hidden=true;body.hidden=false;
        draw();
    }
    // Only identifiers resolved against the local catalog may enter a shared URL.
    let publicRoute=new URLSearchParams();
    function params(p){
        publicRoute.forEach((value,k)=>p.set(k,value));
        if(zh)p.set('lang','zh');
        else p.delete('lang');
    }
    function restore(p){
        publicRoute=new URLSearchParams();
        const cn=p.get('lang')==='zh';
        let q;
        if(p.get('idea')){
            const direct=topicIdeas.find(r=>r.key===p.get('idea'));
            if(direct){q=direct;publicRoute.set('idea',q.key);}
            else if(p.get('idea').startsWith('pair-')){
                gaps.restore(p);
                if(gaps.current()?.key===p.get('idea')){q=gaps.current();gaps.params(publicRoute);}
            }
        }
        const n=Number(cn);
        activate(q?q.key+'-'+n:'custom',cn,q?fresh(q.question[n],q.search,q.ids,[q.scene[n],q.idea[n],q.metric[n]]):fresh());
        if(p.get('idea')&&!q)status(t('Topic unavailable. Choose another question.','此选题已不可用，请另选问题。'));
    }
    function navigate(cn,q){
        if(el('modal').open)el('modal').close();
        const p=new URLSearchParams();
        if(q)gaps.params(p);
        if(cn)p.set('lang','zh');
        remember();
        history.pushState(null,'','#novelty'+(p.size?'?'+p:''));
    }
    function focus(){
        root.scrollIntoView();el('nv-query').focus({preventScroll:true});remember();
    }
    function start(cn,q){
        navigate(cn,q);restore(new URLSearchParams(parts()[1]));focus();
    }
    function fromPlan(cn,d,question,ids){
        publicRoute=new URLSearchParams();
        navigate(cn);
        const title=(d.question||d.scene&&question||'').slice(0,2000);
        const proposal=[d.scene,d.idea,d.metric];
        const query=[d.task,d.method].filter(Boolean).join(' ').slice(0,300);
        activate('plan:'+JSON.stringify([title,proposal,ids,query]),cn,fresh(title,query,ids,proposal));focus();
    }
    const btn=(id,label,style='textlink')=>'<button type="button" class="'+style+'" id="nv-'+id+'">'+esc(label)+'</button>';
    const out=(url,label)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">'+esc(label)+' ↗</a>';
    const status=msg=>el('nv-status').textContent=msg;
    const input=(k,label,value='',max=1000)=>'<label>'+esc(label)+'<input id="nv-'+k+'" maxlength="'+max+'" value="'+esc(value)+'"></label>';
    const opts=(labels,index)=>labels.map((v,i)=>'<option value="'+i+'" '+(i===index?'selected':'')+'>'+esc(local(v))+'</option>').join('');
    function result(p){
        const saved=s.notes.some(n=>n.url===p.url);
        return '<article class="nv-hit"><small>'+esc(local(origins[p.source])+' · '+p.date+(p.hits?.length?' · '+p.hits.join(' / '):''))+'</small>'+
            '<div>'+out(p.url,p.title)+'</div>'+
            (p.description?'<details><summary>'+t('Inspect source record','查看库内记录')+'</summary><p>'+esc(p.description)+'</p><small>'+esc(p.locate)+'</small></details>':'')+
            '<button type="button" class="textlink" data-nv-url="'+esc(p.url)+'">'+(saved?t('View comparison','查看核对记录'):t('+ Compare claim','＋ 加入核对'))+'</button></article>';
    }
    function rememberSearch(source,count,query,mode=''){
        const log={at:time(),source,query,mode,count,asOf:discovery.days[0].date};
        if(s.log.length<200)s.log.push(log);
        else status(t('Log full. Export before continuing.','日志已满，请先导出。'));
        historyList();
    }
    function historyList(){
        el('nv-log').innerHTML='<summary>'+t('Search log','检索记录')+' · '+s.log.length+'</summary>'+
            s.log.slice().reverse().map(r=>'<p>'+esc(logText(r))+'</p>').join('');
    }
    const logText=r=>[r.at,r.source,r.query,r.mode,r.count+(r.source==='Crossref'?t(' returned',' 条返回记录'):t(' hits',' 条命中')),r.source==='Local'?'arXiv '+r.asOf:''].filter(Boolean).join(' · ');
    function results(){
        const rows=runLocal(),base=rows.filter(p=>p.source==='curated').length;
        const seeds=s.ids.map(id=>known.get(id)).filter(Boolean);
        const isNew=p=>!s.ids.includes(p.id);
        el('nv-seeds').innerHTML=seeds.length?'<summary>'+t('Starting references, kept separate','起点文献，单独列出')+' · '+seeds.length+'</summary>'+seeds.map(result).join(''):'';
        el('nv-seeds').hidden=!seeds.length;
        const list=rows.filter(isNew);
        el('nv-count').textContent=t('Curated ','精选库 ')+base+t(' · Recent ',' · 近期 ')+(rows.length-base)+t(' · Beyond starting papers ',' · 起点以外 ')+list.length;
        el('nv-hits').innerHTML=list.slice(0,visible).map(result).join('')||'<p>'+(!s.query?t('Enter search terms.','请输入检索词。'):t('No additional local matches. Broaden the query or search other sources.','本地未找到更多匹配。请放宽检索条件或查找库外来源。'))+'</p>';
        el('nv-more').hidden=list.length<=visible;
        el('nv-web-results').innerHTML=remote.map(result).join('');
        const q=encodeURIComponent(s.query.toWellFormed());
        el('nv-links').innerHTML=q?[out('https://arxiv.org/search/?searchtype=all&query='+q,'arXiv'),out('https://scholar.google.com/scholar?q='+q,'Google Scholar'),out('https://www.semanticscholar.org/search?q='+q,'Semantic Scholar')].join(' · '):'';
        return rows.length;
    }
    async function webSearch(){
        const query=s.query;
        if(!query)return status(t('Enter search terms first.','先填写检索词。'));
        const current=++pending;
        controller?.abort();controller=new AbortController();
        const active=controller;
        const timeout=setTimeout(()=>active.abort(),15000);
        el('nv-crossref').disabled=true;
        status(t('Searching Crossref…','正在检索 Crossref…'));
        try{
            const api='https://api.crossref.org/works?query.bibliographic='+encodeURIComponent(query.toWellFormed())+'&rows=10&select=DOI,title,published,container-title';
            const response=await fetch(api,{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'});
            if(!response.ok)throw Error('network');
            const data=await response.json();
            if(current!==pending)return;
            const rows=data?.message?.items;
            if(!Array.isArray(rows))throw Error('metadata');
            const found=new Map();
            for(const r of rows.slice(0,10)){
                const doi=clean(r?.DOI),title=clean(r?.title?.[0]).slice(0,900);
                if(!/^10\.\d{4,9}\/[^\s<>"]+$/i.test(doi)||!title)continue;
                const url=identity(doi);
                const year=r.published?.['date-parts']?.[0]?.[0];
                found.set(url,{url,title,source:'crossref',date:[Number.isInteger(year)?year:'',clean(r['container-title']?.[0]).slice(0,160)].filter(Boolean).join(' · ')});
            }
            if(rows.length&&!found.size)throw Error('metadata');
            remote=[...found.values()];
            results();rememberSearch('Crossref',remote.length,query);
            status(t('Crossref metadata · top results only · ','Crossref 仅返回前列书目记录 · ')+remote.length);
        }catch{
            if(current!==pending)return;
            status(t('Crossref unavailable. No search result recorded. Try the external links or add a source manually.',
                'Crossref 暂不可用，本次未记作零命中。可使用外部链接或手动补充文献。'));
        }finally{
            clearTimeout(timeout);
            if(current===pending)el('nv-crossref').disabled=false;
        }
    }

    const claim=()=>[s.question,...s.proposal];
    function verdict(n){
        if(n.claim.some((v,i)=>v!==claim()[i]))return 3;
        if(claim().some(v=>!v.trim()))return 0;
        if(!n.locator.trim()||!n.finding.trim()||n.axes.some(v=>v===0||v===3))return 0;
        return n.axes.every(v=>v===1)?2:1;
    }
    const labels=[['Evidence incomplete','依据不完整'],['Difference documented','已记录差异'],['All three match','三项均重合'],['Question changed · check again','问题已改变，请重新核对']];
    function summary(){
        const full=s.notes.filter(n=>verdict(n)===2).length;
        const done=s.notes.filter(n=>[1,2].includes(verdict(n))).length;
        const message=claim().some(v=>!v.trim())?t('Define the question and all three dimensions above.','请先填好上方的研究问题和三个核对维度。'):full?t('Check the overlapping claims first. Narrow the proposed contribution.','先复查三项重合的文献，缩小拟主张的贡献范围。'):
            done<s.notes.length?t('Complete the source locations, findings and comparisons.','继续补充原文定位、依据和各项判断。'):
            done?t('Try to disprove each difference with another query.','换用其他检索词，尝试找到能推翻差异的论文。'):
            t('Select a paper and verify the original text.','请先添加文献并核对原文。');
        return t('Documented ','已核对 ')+done+' / '+s.notes.length+t(' · All three match ',' · 三项重合 ')+full+' · '+message;
    }
    function overlap(){
        const records=s.notes.filter(n=>[1,2].includes(verdict(n)));
        if(!records.length)return '';
        const groups=dimensions.map((_,j)=>s.notes.flatMap((n,i)=>records.includes(n)&&n.axes[j]===1?[i+1]:[]));
        const mapping=groups.map((ids,i)=>local(dimensions[i])+' · '+(ids.length?ids.map(id=>'#'+id).join(', '):'—'));
        if(groups.every(ids=>ids.length)&&!records.some(n=>verdict(n)===2)){
            mapping.push(t('Different papers cover these dimensions separately. Search for their combination and check whether it changes the outcome.',
                '不同论文分别覆盖了三个维度。继续检索组合方案，并验证组合是否带来了可测量的变化。'));
        }
        return t('Overlap by source number','各维度重合的文献编号')+'\n'+mapping.join('\n');
    }
    function brief(){
        const lines=[time().slice(0,10)+' · '+s.question,summary(),overlap()];
        s.notes.forEach((n,i)=>{
            if([1,2].includes(verdict(n)))lines.push('#'+(i+1)+' '+n.url+' · '+n.locator+' · '+n.finding);
        });
        lines.push(s.conclusion);
        return lines.filter(Boolean).join('\n');
    }
    function updateSummary(){
        el('nv-summary').textContent=[summary(),overlap()].filter(Boolean).join('\n');
        el('nv-attach').disabled=!s.notes.some(n=>[1,2].includes(verdict(n)));
        el('nv-attach-status').textContent='';
        s.notes.forEach((n,i)=>{
            el('nv-verdict-'+i).textContent=local(labels[verdict(n)]);
            el('nv-recheck-'+i).hidden=verdict(n)!==3;
        });
    }
    function reviews(){
        el('nv-reviews').innerHTML=s.notes.map((n,i)=>'<article class="nv-review" tabindex="-1" data-nv-index="'+i+'">'+
            '<small>#'+(i+1)+' · '+esc(local(origins[n.source])+' · '+n.date)+'</small>'+out(n.url,n.title)+
            '<div class="nv-axes">'+dimensions.map((pair,j)=>'<label>'+local(pair)+'<select data-axis="'+j+'">'+opts(decisions,n.axes[j])+'</select></label>').join('')+'</div>'+
            (n.hint?'<small>'+t('Index locator · ','库内定位 · ')+esc(n.hint)+'</small>':'')+
            '<label>'+t('Location checked · page, section or table','实际核查位置 · 页码、章节或表格')+
            '<input data-note="locator" maxlength="400" value="'+esc(n.locator)+'"></label>'+
            '<label>'+t('What overlaps? Which difference survives?','重合之处和仍成立的差异')+
            '<textarea data-note="finding" rows="2" maxlength="2000">'+esc(n.finding)+'</textarea></label>'+
            '<div id="nv-recheck-'+i+'" hidden><small>'+t('Previous scope · ','上次核查范围 · ')+esc(n.claim.join(' / '))+'</small>'+
            '<button class="textlink" data-confirm-claim="'+i+'">'+t('I rechecked this record','已按当前问题重新核对')+'</button></div>'+
            '<div class="gap-actions"><b id="nv-verdict-'+i+'"></b><button class="textlink" data-nv-delete="'+i+'">'+t('Remove','移除')+'</button></div></article>').join('');
        updateSummary();
    }
    function addNote(p){
        let i=s.notes.findIndex(n=>n.url===p.url);
        if(i===-1){
            if(s.notes.length>=60)return status(t('Export this review before adding more sources.','达到 60 篇上限，请先导出。'));
            i=s.notes.push({url:p.url,title:p.title,source:p.source,date:p.date,hint:p.locate||'',claim:claim(),axes:[0,0,0],locator:'',finding:''})-1;
            reviews();results();
        }
        const row=body.querySelector('[data-nv-index="'+i+'"]');
        row.focus({preventScroll:true});row.scrollIntoView({block:'start'});
    }
    function draw(){
        root.lang=t('en','zh-CN');
        body.innerHTML='<div class="gap-head"><h2>'+t('Novelty search and verification','新颖性检索与验证')+'</h2><div class="gap-actions">'+
            btn('lang',t('中文','English'),'outline')+btn('close',t('Collapse ↑','收起 ↑'))+'</div></div>'+
            '<p>'+t('Use these matches to challenge a proposed contribution. Even a complete comparison cannot establish novelty.',
                '用相近论文检验拟主张的贡献。即使完成全部核对，也不能据此认定选题新颖。')+'</p>'+
            '<div class="gap-actions">'+btn('markdown',t('Export report','导出 Markdown'),'outline')+
            btn('json',t('Save JSON','保存 JSON'))+btn('load',t('Open JSON','打开 JSON'))+
            '<input type="file" id="nv-file" accept=".json" hidden><small>'+t('Save before reloading. Notes stay in memory.','笔记仅保存在内存中，刷新前请保存。')+'</small></div>'+
            input('question',t('Proposed contribution or question','待验证的贡献或研究问题'),s.question,2000)+
            '<div class="nv-axes">'+dimensions.map((pair,i)=>input('prop-'+i,local(pair),s.proposal[i],2000)).join('')+'</div>'+
            '<div class="nv-grid"><div><h3>'+t('1 · Find related work','1 · 检索相近工作')+'</h3>'+
            '<form id="nv-search">'+input('query',t('Keywords, quoted phrases, DOI or arXiv ID','关键词、英文引号内的短语、DOI 或 arXiv 编号'),s.query,300)+
            '<div class="gap-actions"><select id="nv-match" aria-label="'+t('Match mode','匹配方式')+'">'+
            [['two',t('Two or more terms','至少两个词')],['any',t('Any term','任意词')],['all',t('All terms','全部词')]].map(([v,l])=>'<option value="'+v+'" '+(v===s.match?'selected':'')+'>'+l+'</option>').join('')+
            '</select><button class="solid">'+t('Search locally','本地检索')+'</button></div></form>'+
            '<small>'+t('Separate terms with spaces. Single terms work alone. Matches include catalog aliases. Sorted by matched concepts, then title hits and date.',
                '用空格分词，单词可单独检索。匹配含库内同义词，依次按概念命中数、标题命中数和日期排序。')+'</small>'+
            '<small>'+t('Curated records and recent arXiv titles and abstracts through ','精选库记录与近期 arXiv 标题、摘要，最近公告 ')+esc(discovery.days[0].date)+'</small>'+
            '<div class="nv-external"><div class="gap-actions">'+btn('crossref',t('Search Crossref ↗','联网查 Crossref ↗'),'outline')+'</div>'+
            '<small>'+t('Crossref and the links below send the search box text only when clicked. Crossref returns up to ten records.',
                '点击联网查询或下方链接才会将检索框内容发往对应服务。Crossref 最多返回十条。')+'</small><div id="nv-links"></div></div>'+
            '<p id="nv-status" role="status"></p><div id="nv-web-results"></div><details id="nv-log"></details>'+
            '<h4 id="nv-count"></h4><details id="nv-seeds"></details><div id="nv-hits"></div>'+btn('more',t('More results ↓','更多结果 ↓'))+
            '</div><div><h3>'+t('2 · Check the evidence','2 · 核对原文')+'</h3>'+
            '<div class="nv-summary" id="nv-summary" role="status"></div>'+
            '<small>'+t('Open the source first. A record counts only after three decisions, a checked location and a finding. Use Unclear for missing evidence.',
                '先打开原文。三个维度均判定为相同或不同，并填写原文位置与依据后，才计入已核对。找不到依据时选“原文不明确”。')+'</small>'+
            '<details id="nv-add"><summary>'+t('Add an external paper manually','手动补充库外文献')+'</summary><form id="nv-manual">'+input('title',t('Title of an external paper','补充库外论文题名'))+input('url',t('DOI, arXiv ID or HTTPS URL','DOI、arXiv 编号或 HTTPS 链接'))+
            '<button class="outline">'+t('Add a source','添加文献')+'</button><span id="nv-error" role="status"></span></form></details>'+
            '<div id="nv-reviews"></div><label>'+t('Remaining contribution, counterevidence and search limits','仍成立的贡献、反证与检索局限')+
            '<textarea id="nv-conclusion" maxlength="4000" rows="4">'+esc(s.conclusion)+'</textarea></label>'+
            '<div class="gap-actions">'+btn('report',t('Export report','导出 Markdown'),'solid')+btn('save',t('Save JSON','保存 JSON'))+
            btn('attach',t('Append findings to current plan','将已核对结果追加至当前计划'))+'</div><small role="status" id="nv-attach-status"></small></div></div>';
        const count=results();reviews();historyList();
        if(!s.log.length&&s.query)rememberSearch('Local',count,s.query,s.match);
    }
    function report(){
        const safe=x=>String(x).replace(/[\r\n]+/g,' ').replace(/[\\\x60*_{}\[\]()<>#|!~$&]/g,c=>'&#'+c.charCodeAt(0)+';');
        const doc=['# '+t('Novelty review','新颖性核查报告'),time(),safe(s.question),...dimensions.map((d,i)=>'**'+local(d)+'** · '+safe(s.proposal[i])),
            summary(),overlap(),t('Assessments are user judgments. No hit count or comparison proves novelty.','以下判断来自使用者。命中数与对比结果均不能证明新颖性。'),
            t('Starting references · ','起点文献 · ')+(s.ids.map(id=>'arXiv '+id).join(', ')||'—'),
            t('Latest local announcement · ','本地最新公告 · ')+discovery.days[0].date,
            '## '+t('Search log','检索记录'),...s.log.map(r=>'- '+safe(logText(r))),
            '## '+t('Evidence','证据记录')];
        s.notes.forEach((n,i)=>doc.push('### '+(i+1)+' · '+safe(n.title),'<'+n.url+'>',local(origins[n.source])+' · '+safe(n.date),
            t('Scope checked · ','核查范围 · ')+safe(n.claim.join(' / ')),
            dimensions.map((d,j)=>local(d)+' · '+local(decisions[n.axes[j]])).join(' / '),
            t('Checked location · ','核查位置 · ')+safe(n.locator),safe(n.finding),'**'+local(labels[verdict(n)])+'**'));
        doc.push('## '+t('Remaining claims and limitations','仍成立的贡献与局限'),safe(s.conclusion));
        return doc.join('\n\n')+'\n';
    }
    function download(json){
        const data=json?JSON.stringify({format:'novelty-review-v1',data:s},null,2):report();
        const a=document.createElement('a');
        a.download='novelty-'+new Date().toISOString().slice(0,10)+(json?'.json':'.md');
        a.href=URL.createObjectURL(new Blob([data],{type:json?'application/json':'text/markdown;charset=utf-8'}));
        a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    }
    function decode(raw){
        const {format,data:d}=JSON.parse(raw);
        const str=(v,n=2000)=>typeof v==='string'&&v.length<=n;
        const arr=(v,n)=>Array.isArray(v)&&v.length<=n;
        if(format!=='novelty-review-v1'||!str(d.question)||!str(d.query,300)||!str(d.conclusion,4000)||
            !['two','any','all'].includes(d.match)||!arr(d.proposal,3)||d.proposal.length!==3||!d.proposal.every(v=>str(v))||
            !arr(d.ids,3)||!d.ids.every(id=>byId.has(id))||!arr(d.notes,60)||!arr(d.log,200)||
            d.log.some(r=>!['Crossref','Local'].includes(r.source)||!str(r.query,300)||!str(r.mode,20)||!str(r.at,30)||!str(r.asOf,15)||!Number.isSafeInteger(r.count)||r.count<0)||
            d.notes.some(n=>!str(n.title)||!str(n.date,240)||!str(n.url,4096)||!/^https:\/\//i.test(n.url)||!identity(n.url)||
                !str(n.source,20)||!Object.hasOwn(origins,n.source)||!str(n.hint)||!str(n.locator,400)||!str(n.finding)||
                !arr(n.claim,4)||n.claim.length!==4||!n.claim.every(v=>str(v))||!arr(n.axes,3)||n.axes.length!==3||n.axes.some(v=>![0,1,2,3].includes(v))))throw Error('format');
        d.notes.forEach(n=>n.url=identity(n.url));
        if(new Set(d.notes.map(n=>n.url)).size!==d.notes.length)throw Error('duplicates');
        return d;
    }

    function resetSearch(){
        pending++;controller?.abort();remote=[];visible=6;
        el('nv-crossref').disabled=false;status('');
        s.query=el('nv-query').value.trim();
        s.match=el('nv-match').value;
        return results();
    }
    body.oninput=e=>{
        const a=e.target,k=a.id;
        if(k==='nv-query'||k==='nv-match'){resetSearch();return}
        if(k==='nv-question')s.question=a.value;
        if(k.startsWith('nv-prop-'))s.proposal[Number(k.slice(-1))]=a.value;
        if(k==='nv-conclusion')s.conclusion=a.value;
        const row=a.closest('[data-nv-index]');
        if(row){
            const n=s.notes[Number(row.dataset.nvIndex)];
            if(a.dataset.note)n[a.dataset.note]=a.value;
            if(a.dataset.axis!=null)n.axes[Number(a.dataset.axis)]=Number(a.value);
        }
        updateSummary();
    };
    body.onsubmit=e=>{
        e.preventDefault();
        if(e.target.id==='nv-search'){
            const count=resetSearch();
            if(!s.query)return status(t('Enter search terms.','请填写检索词。'));
            rememberSearch('Local',count,s.query,s.match);
            status(t('Recorded local hits · ','已记录本地命中 · ')+count);
        }else{
            const url=identity(el('nv-url').value),title=clean(el('nv-title').value);
            if(!title||!url||url.length>4096){
                el('nv-error').textContent=t('Enter title and a valid source.','请填写题名与有效来源。');return;
            }
            el('nv-error').textContent='';
            addNote(catalog.find(p=>p.url===url)||{url,title,source:'manual',date:time()});
            e.target.reset();
        }
    };
    body.onclick=e=>{
        const b=e.target;
        if(b.dataset.nvUrl){
            const p=[...catalog,...remote].find(r=>r.url===b.dataset.nvUrl);
            if(p){
                if(p.source!=='crossref'&&s.query&&!s.ids.includes(p.id)&&
                   !s.log.some(r=>r.source==='Local'&&r.query===s.query&&r.mode===s.match)){
                    rememberSearch('Local',runLocal().length,s.query,s.match);
                }
                addNote(p);
            }
        }
        if(b.dataset.nvDelete!=null){
            const i=Number(b.dataset.nvDelete);
            if(!b.dataset.armed){
                b.dataset.armed='yes';b.textContent=t('Confirm removal','确认移除');return;
            }
            s.notes.splice(i,1);reviews();results();
        }
        if(b.dataset.confirmClaim!=null){
            const n=s.notes[Number(b.dataset.confirmClaim)];
            n.claim=claim();reviews();
        }
        switch(b.id){
            case 'nv-more':visible+=6;results();break;
            case 'nv-crossref':webSearch();break;
            case 'nv-markdown':case 'nv-report':download(false);break;
            case 'nv-save':case 'nv-json':download(true);break;
            case 'nv-attach':
                if(!planner.appendReview(brief(),zh))el('nv-attach-status').textContent=t(
                    'This would exceed the 2,000-character notes limit. Your plan is unchanged. Export the complete report instead.',
                    '追加后会超过计划的 2000 字符上限，原计划已保留。请导出完整报告。');
                break;
            case 'nv-load':el('nv-file').click();break;
            case 'nv-lang':activate(key,!zh,s);save('novelty');break;
            case 'nv-close':
                pending++;controller?.abort();body.hidden=true;el('nv-intro').hidden=false;
                if(parts()[0]==='novelty')save('top');
                root.scrollIntoView();break;
        }
    };
    body.onchange=async e=>{
        if(e.target.id!=='nv-file')return;
        const file=e.target.files[0],before=s;
        if(!file)return;
        try{
            if(file.size>2500000)throw Error('size');
            const review=decode(await file.text());
            if(s!==before)return;
            const old=key;
            publicRoute=new URLSearchParams();
            activate(Symbol('import'),zh,review);save('novelty');
            status(t('Imported as a separate review.','已作为独立记录打开。'));
            const undo=document.createElement('button');
            undo.className='textlink';undo.textContent=t('Return to previous review','返回原记录');
            undo.onclick=()=>activate(old,zh,sessions.get(old));
            el('nv-status').append(' ',undo);
        }catch{status(t('Invalid file. Current review retained.','文件无效，已保留当前记录。'))}
        e.target.value='';
    };
    el('nv-en').onclick=()=>start(false);
    el('nv-cn').onclick=()=>start(true);
    return {start,restore,fromPlan,params};
})();
