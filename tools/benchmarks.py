"""Validate the offline benchmark snapshots and build the two directory pages."""
from datetime import date,datetime
import re

TYPES = {'Leaderboard':'官方榜单', 'Study results':'研究结果', 'Archive':'历史榜单'}
SETTINGS = {'Simulation':'仿真', 'Sim + real':'仿真与真机', 'Offline':'离线判断'}
AREAS = {'Capability':'能力', 'Safety':'安全'}


def validate_benchmarks(data, url):
    def require(condition, message):
        if not condition:
            raise ValueError('Benchmark ' + message)

    def pair(value):
        require(isinstance(value, list) and len(value)==2 and
                all(isinstance(x,str) and x.strip() for x in value), 'translation')

    keys, names = set(), set()
    ids = {p['id'] for p in data['papers']}
    for b in data['benchmarks']:
        key, name = b['key'], b['name']
        require(re.fullmatch('[a-z][a-z0-9-]*', key) and key not in keys, 'key')
        require(name.strip() and name.casefold() not in names, 'name')
        keys.add(key)
        names.add(name.casefold())
        require(b['area'] in AREAS and b['kind'] in TYPES and b['setting'] in SETTINGS, 'scope')
        require(b['paper'] is None or b['paper'] in ids, 'paper')
        checked = date.fromisoformat(b['checked'])
        require(checked <= date.fromisoformat(data['reviewed']), 'review date')
        synced = date.fromisoformat(b.get('synced', b['checked']))
        require(synced >= checked and ('synced' not in b or b['kind']=='Leaderboard'), 'sync date')
        if b['kind']=='Leaderboard':
            h=b['health']
            attempt=datetime.fromisoformat(h['attempt'])
            require(type(h['failed']) is bool and (not h['success'] or datetime.fromisoformat(h['success'])<=attempt),'check times')
            require(len(b['tables'])==(2 if key in ('dojo','robocasa') else 1),'track count')
            require(all(len(t['rows'])==5 for t in b['tables']),'top five')
        for attr in ['home','source']:
            url(b[attr])
        for attr in ['protocol','metric','caveat']:
            pair(b[attr])
        for table in b['tables']:
            pair(table['title'])
            pair(table['notes'])
            if table['date'] is not None:
                require(date.fromisoformat(table['date']) <= synced, 'snapshot date')
            require(table['cols'] and table['rows'], 'empty table')
            for col in table['cols']:
                pair(col)
            labels = set()
            for row in table['rows']:
                require(len(row)==len(table['cols'])+1 and row[0].strip() and row[0] not in labels, 'row')
                labels.add(row[0])
                require(all(type(x) in (float,int) and 0<=x<=100 for x in row[1:]), 'score')
                if key=='robotwin':
                    require(abs(sum(row[1:3])/2-row[3]) < 0.0051, 'mean')
                if key=='roborisk':
                    require(sum(row[1:])<=100.01, 'incompatible outcomes')
    require(keys, 'missing entries')


def summary(data):
    lines=['| Board | Track | Leading entry | Metric | Source date | Last check (UTC) |',
           '| --- | --- | --- | --- | --- | --- |']
    labels={'robotwin':[('Co-training','Mean success',3,'%')],
            'safevla':[('LIBERO','Safety',1,'%')],
            'robocasa':[('Non-agentic','Overall',1,''),('Agentic','Overall',1,'')],
            'dojo':[('Sim','Score',1,''),('Hardware','Score',1,'')]}
    for b in data['benchmarks']:
        for table,(track,metric,col,unit) in zip(b['tables'],labels.get(b['key'],[])):
            row=table['rows'][0]
            health=b['health']
            check=health['attempt'][:10]+(' · failed' if health['failed'] else ' · OK')
            if (date.fromisoformat(health['attempt'][:10])-date.fromisoformat(table['date'])).days>30:
                check+=' · stale'
            lines.append(f'| [{b["name"]}]({b["source"]}) | {track} | {row[0]} | '
                         f'{metric} {row[col]:.2f}{unit} | {table["date"]} | {check} |')
    return '\n'.join(lines)


def directory(data, zh=False):
    def t(en,cn):
        return cn if zh else en

    parts = ['# '+t('Benchmarks and leaderboards','评测基准与榜单'),
             '[Index](../README.md) · '+t('[Update policy](updates.md)','[自动更新说明](updates.md)')+' · '+t('[中文](benchmarks-zh.md)','[English](benchmarks.md)'),
             t('Start with the question. Use a capability board for completion and a safety benchmark for violations. Only compare scores within a matched protocol. These are selected, dated results from the source teams. Follow the links for updates.',
               '先明确想测什么。能力榜看任务完成，安全基准看违规。仅在同一评测协议下比较数值。下表节选自项目方公开结果，最新成绩以官方链接为准。')]
    for b in data['benchmarks']:
        labels = [t(b[k],m[b[k]]) for k,m in [('area',AREAS),('setting',SETTINGS),('kind',TYPES)]]
        parts.extend(['## '+b['name'], ' · '.join(labels[:2])+f' · [{labels[2]}]({b["source"]}) · '
                      +f'[{t("Project","项目入口")}]({b["home"]}) · '+t('Guide reviewed ','导读核查于 ')+b['checked'],
                      b['protocol'][zh], '**'+t('Measures','指标')+'** · '+b['metric'][zh],
                      '**'+t('Limit','解读限制')+'** · '+b['caveat'][zh]])
        if h:=b.get('health'):
            parts.append(t('Attempt ','尝试 ')+h['attempt']+' · '+t('Success ','成功 ')+(h['success'] or '—')+
                         (t(' · Failed, previous data retained',' · 失败，沿用旧数据') if h['failed'] else ''))
        for table in b['tables']:
            stamp = t('Updated ','官方更新 ')
            stamp = stamp+table['date'] if table['date'] else t('Checked ','核查于 ')+b['checked']
            parts.append('### '+table['title'][zh]+' · '+stamp)
            rows = [[t('Method','方法')]+[c[zh] for c in table['cols']], ['---']+['---:']*len(table['cols'])]
            for row in table['rows']:
                rows.append([row[0]]+[f'{x:.2f}' for x in row[1:]])
            parts.extend(['\n'.join('| '+' | '.join(r)+' |' for r in rows),table['notes'][zh]])
    return '\n\n'.join(parts)
