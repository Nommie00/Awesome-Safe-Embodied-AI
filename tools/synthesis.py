"""Editorial synthesis. All group assignments, counts and citations come from the catalog."""
from collections import Counter


def validate_synthesis(data):
    s = data['synthesis']
    papers = {p['id']: p for p in data['papers']}

    def pair(values):
        if len(values) != 2 or not all(isinstance(t, str) and t.strip() for t in values):
            raise ValueError('Missing bilingual synthesis text')

    for key in ('intro', 'scope', 'rule', 'auditNote'):
        pair(s[key])
    if [c[0] for c in s['columns']] != ['Empirical', 'Analysis', 'Formal', 'Statistical',
                                         'Context', 'Hardware', 'Total']:
        raise ValueError('Unexpected evidence columns')
    for col in s['columns']:
        pair(col)
    for items in (s['groups'], s['cases']):
        keys = [item['key'] for item in items]
        if not keys or len(keys) != len(set(keys)) or not all(k.isascii() and k.isalpha() for k in keys):
            raise ValueError('Invalid synthesis keys')
    stages = [stage for g in s['groups'] for stage in g['stages']]
    if (len(stages) != len(set(stages)) or set(stages) != {p['stage'] for p in papers.values()}
            or any(not g['stages'] for g in s['groups'])):
        raise ValueError('Expected a partition of the stages')
    for g in s['groups']:
        pair(g['name'])
    for p in papers.values():
        if bool(p['conditions'] and p['hardware']) != ('audit' in p):
            raise ValueError('Check audit coverage for ' + p['id'])
        if 'audit' in p:
            pair(p['audit'])
    for case in s['cases']:
        for field in ('label', 'title', 'gap', 'test', 'metric', 'example'):
            pair(case[field])
        ids = [step[0] for step in case['steps']]
        if (len(ids) != 3 or len(set(ids)) != 3 or
                any(i not in papers or not papers[i]['reading'] for i in ids)):
            raise ValueError('Expected three distinct papers with reading notes')
        if ids != sorted(ids, key=lambda i: papers[i]['posted']):
            raise ValueError('Steps must follow first posting dates')
        for step in case['steps']:
            pair(step[1:])


def matrix(data):
    """The hardware cell is an overlapping flag, never a fifth evidence class."""
    s = data['synthesis']
    groups = s['groups'] + [dict(name=['All papers', '全部论文'], key='')]
    counts = {g['key']: Counter() for g in groups}
    stage_group = {stage: g['key'] for g in s['groups'] for stage in g['stages']}
    for p in data['papers']:
        for key in (stage_group[p['stage']], ''):
            c = counts[key]
            c['Total'] += 1
            c['Hardware'] += int(bool(p['hardware']))
            evidence = p['evidence']
            c['Context' if evidence in ('Infrastructure', 'Survey', 'Perspective') else evidence] += 1
    return [dict(key=g['key'], name=g['name'], cells=[counts[g['key']][c[0]] for c in s['columns']])
            for g in groups]


def guide(data, lang):
    s = data['synthesis']
    papers = {p['id']: p for p in data['papers']}
    audited = sorted((p for p in papers.values() if 'audit' in p), key=lambda p: p['posted'])
    def t(en, zh):
        return (en, zh)[lang]

    parts = ['# ' + t('From a safety claim to a physical test', '从安全主张到真机验证'),
             '[Index](../README.md) · ' + t('[中文](synthesis-zh.md)', '[English](synthesis.md)'),
             f'{data["owner"]} · v{data["version"]} · {data["reviewed"]}',
             s['intro'][lang], s['scope'][lang]]
    for n, case in enumerate(s['cases'], 1):
        parts.extend([f'## {n:02} · {case["title"][lang]}'])
        for i, en, zh in case['steps']:
            p = papers[i]
            anchor = 'featured.md#arxiv-' + i.replace('.', '')
            parts.append(f'**{p["posted"]} · [{p["tags"][0]}]({p["paper"]})**\n\n'
                         + t(en, zh) + f'\n\n[{p["locator"]}]({anchor})')
        for field, label in [('gap', t('Open question', '待补证据')), ('test', t('Proposed test', '实验设想')),
                             ('metric', t('What would change the interpretation?', '如何判断？'))]:
            parts.append(f'**{label}**\n\n' + case[field][lang])
        parts.append('> ' + case['example'][lang])

    parts.extend(['## ' + t('Intervention and evidence', '干预环节与证据'), s['rule'][lang]])
    table = [[t('Focus', '环节')] + [x[lang] for x in s['columns']], ['---'] + ['---:'] * len(s['columns'])]
    for row in matrix(data):
        table.append([row['name'][lang], *map(str, row['cells'])])
    parts.append('\n'.join('| ' + ' | '.join(r) + ' |' for r in table))
    parts.append('\n'.join(f'- **{g["name"][lang]}** · ' + ', '.join(g['stages']) for g in s['groups']))
    parts.extend(['## ' + t('Assumptions to check on hardware', '真机实验的前提核查') + f' ({len(audited)})',
                  s['auditNote'][lang]])
    for p in audited:
        parts.extend([f'### [{p["tags"][0]}]({p["paper"]}) · {p["evidence"]}',
                      f'{p["platform"]} · {p["locator"]}', p['conditions'], '**' + p['audit'][lang] + '**'])
    return '\n\n'.join(parts)
