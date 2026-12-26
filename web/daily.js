function localTime(iso){
    return iso?new Date(iso).toLocaleString(undefined,{hour12:false}):'—';
}
function healthLine(h,t){
    if(!h)return t('No check recorded','暂无检查记录');
    if(!h.failed&&h.success===h.attempt)return t('Last source check succeeded ','最近来源检查成功 ')+localTime(h.success);
    return [h.failed?t('Scheduled check failed','定时检查失败'):t('Source check','来源检查'),
        t('Attempt ','尝试 ')+localTime(h.attempt),t('Success ','成功 ')+localTime(h.success)].join(' · ');
}
// The daily feed has its own filters and never changes the curated collection.
const daily=(()=>{
    const section=el('daily'), toggle=el('daily-toggle'), panel=el('daily-panel');
    const days=discovery.days, latest=days[0];
    const topics={
        control:['Control & verification','控制与验证'],
        interaction:['Physical interaction','物理交互'],
        monitoring:['Monitoring & recovery','监测与恢复'],
        attacks:['Adversarial robustness','对抗鲁棒性'],
        navigation:['Navigation & planning','导航与规划'],
        learning:['Safety & learning','安全与学习']
    };
    let zh=false,day='',topic='',term='',limit=6;
    const t=(en,cn)=>zh?cn:en;
    const name=k=>topics[k][Number(zh)];
    function heading(){
        const lastMatch=days.find(b=>b.papers.length);
        const count=latest.papers.length;
        toggle.innerHTML='<span class="label">'+t('Daily papers','每日论文')+'</span>'+
            '<span class="daily-summary">'+latest.date+' · '+count+t(count===1?' new paper':' new papers',' 篇新论文')+
            ' · '+(discovery.health?.failed||discovery.health?.issues?.length?t('Check coverage','覆盖待核对'):
                !count&&lastMatch?t('Last matches ','上次命中 ')+lastMatch.date:t('Automatic arXiv feed','arXiv 自动收录'))+'</span><span class="daily-more">'+
            (panel.hidden?t('Search latest ↓','检索新论文 ↓'):t('Collapse ↑','收起 ↑'))+'</span>';
        toggle.setAttribute('aria-expanded',String(!panel.hidden));
    }
    function display(){
        const selected=days.filter(batch=>!day||day===batch.date);
        const query=fmt(term).split(' ').filter(Boolean);
        const all=selected.flatMap(batch=>batch.papers.map(p=>({...p,date:batch.date})));
        const rows=all.filter(p=>{
            const fields=fmt([p.title,p.id,p.authors,p.abstract,p.signal,p.context,...p.categories,...topics[p.topic]].join(' '));
            return (!topic||p.topic===topic)&&query.every(q=>fields.includes(q));
        });
        const eligible=selected.reduce((total,b)=>total+b.eligible,0);
        const scanned=selected.reduce((total,b)=>total+b.scanned,0);
        el('daily-count').textContent=t(
            scanned+' announcements · '+eligible+' new or cross-listed v1 · '+all.length+' papers · '+rows.length+' matching',
            scanned+' 条公告 · '+eligible+' 条新稿或跨分类初稿 · '+all.length+' 篇论文 · 匹配 '+rows.length+' 篇');
        el('daily-results').innerHTML=rows.slice(0,limit).map(p=>{
            const url='https://arxiv.org/abs/'+p.id+'v1';
            const evidence=p.context.toLowerCase()===p.signal.toLowerCase()?[p.signal]:[p.context,p.signal];
            return '<article><div class="daily-meta">'+p.date+' · '+name(p.topic)+' · '+esc(p.categories.join(' / '))+
                (p.kind==='cross'?t(' · Cross-list',' · 跨分类'):'')+'</div><h3>'+link(url,p.title)+'</h3>'+
                '<p class="daily-authors">'+esc(p.authors)+'</p><div class="daily-evidence">'+
                t('Matched','命中')+' '+evidence.map(x=>'<mark>'+esc(x)+'</mark>').join(' ')+
                ' · '+(p.inTitle?t('Safety signal in title','标题含安全线索'):t('Safety signal in abstract','摘要含安全线索'))+
                '</div><details><summary>'+t('Abstract','英文摘要')+'</summary><p lang="en">'+esc(p.abstract)+'</p></details>'+
                '<div class="daily-links">'+link(url,'arXiv '+p.id+'v1')+link('https://arxiv.org/pdf/'+p.id+'v1','PDF')+'</div></article>';
        }).join('')||'<p class="daily-empty">'+(all.length?t('No matches. Clear filters or change the date.','没有匹配结果，请清除筛选或切换日期。'):
          t('No new papers matched the rules for these dates.','所选日期内没有匹配规则的新论文。'))+'</p>';
        el('daily-next').hidden=limit>=rows.length;
    }
    function render(){
        section.lang=t('en','zh-CN');
        heading();
        if(panel.hidden)return;
        const old=Date.now()-Date.parse(latest.date)>4*86400000;
        const h=discovery.health;
        const warnings=(h?.issues||[]).map(x=>x.date+' '+({
            missing:t('missing','缺日'),volume:t('unusual count','公告量异常'),
            unavailable:t('unverified','无法核实')
        }[x.reason]||t('pending','待核实')));
        panel.innerHTML='<div class="daily-heading"><h2>'+t('New on arXiv','arXiv 新论文')+'</h2>'+
            '<button class="zh" id="daily-lang">'+t('中文','English')+'</button></div>'+
            '<div class="source-health">'+esc(healthLine(h,t))+' · '+t('Data through ','数据截至 ')+latest.date+
            (latest.scanned===0?t(' · No announcements',' · 当日无公告'):'')+
            (warnings.length?'<br>'+t('Check coverage · ','覆盖待核对 · ')+esc(warnings.join(' · ')):'')+
            (days.some(b=>b.recovered)?'<br>'+t('Recovered from arXiv lists · ','按 arXiv 列表回补 · ')+
                days.filter(b=>b.recovered).map(b=>esc(b.date)).join(', '):'')+'</div>'+
            (old?'<p class="daily-warning">'+t('Last announcement over four days ago. Check the source for updates.','最近一期公告已超过四天，请核对来源。')+'</p>':'')+
            '<p>'+t('Search up to 30 days of arXiv announcements, newest first. Automatic topic matching can miss relevant papers or include unrelated ones.',
              '按 arXiv 公告日从新到旧排列，可搜索最近 30 天内已采集的论文。主题由规则自动匹配，可能误收或漏收。')+'</p>'+
            '<div class="daily-controls"><input id="daily-search" type="search" aria-label="'+t('Search recent arXiv papers','搜索最新 arXiv 论文')+'" placeholder="'+
            t('Title, author, ID or keyword','标题、作者、编号或关键词')+'"><select id="daily-date" aria-label="'+t('Announcement date','公告日期')+'"></select>'+
            '<select id="daily-topic" aria-label="'+t('Topic','研究主题')+'"></select><button class="textlink" id="daily-reset">'+t('Reset','重置')+'</button></div>'+
            '<div id="daily-count" role="status"></div><div id="daily-results"></div><button id="daily-next" class="outline">'+t('Show more','显示更多')+'</button>'+
            '<div class="daily-links">'+link(discovery.source,'arXiv RSS')+
            link('https://github.com/Nommie00/Awesome-Safe-Embodied-AI/blob/main/guide/discovery.md',t('How it works','收录规则'))+
            link('https://github.com/Nommie00/Awesome-Safe-Embodied-AI/blob/main/FORKING.md',t('Develop in a fork','Fork 开发指南'))+'</div>';
        el('daily-date').add(new Option(t('All dates · 30 days','全部日期 · 近 30 天'),''));
        days.forEach(b=>el('daily-date').add(new Option(b.date+' ('+b.papers.length+')',b.date)));
        el('daily-topic').add(new Option(t('All topics','所有主题'),''));
        Object.keys(topics).forEach(k=>el('daily-topic').add(new Option(name(k),k)));
        el('daily-search').value=term;
        el('daily-date').value=day;
        el('daily-topic').value=topic;
        display();
    }
    toggle.onclick=()=>{
        panel.hidden=!panel.hidden;
        render();
        save(panel.hidden?'top':'daily');
        if(!panel.hidden)section.scrollIntoView();
        remember();
    };
    panel.addEventListener('input',()=>{
        term=el('daily-search').value;day=el('daily-date').value;topic=el('daily-topic').value;
        limit=6;display();save('daily');
    });
    panel.addEventListener('click',e=>{
        if(e.target.id==='daily-lang'){zh=!zh;render();el('daily-lang').focus({preventScroll:true});}
        else if(e.target.id==='daily-next'){limit+=6;display();}
        else if(e.target.id==='daily-reset'){day=topic=term='';limit=6;render();el('daily-search').focus();}
        else return;
        save('daily');
    });
    heading();
    return {
        params(p){
            if(zh)p.set('lang','zh');
            if(day)p.set('day',day);
            if(topic)p.set('field',topic);
        },
        restore(p,query=''){
            zh=p.get('lang')==='zh';
            day=days.find(b=>b.date===p.get('day'))?.date||'';
            topic=Object.hasOwn(topics,p.get('field'))?p.get('field'):'';
            panel.hidden=false;term=query;limit=6;render();
        }
    };
})();
