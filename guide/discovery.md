# Daily arXiv discovery · 每日论文

[Search recent papers](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#daily) · [中文入口](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#daily?lang=zh) · [Daily runs](https://github.com/Nommie00/Awesome-Safe-Embodied-AI/actions/workflows/discover-papers.yml)

## What appears here

The [scheduled workflow](../.github/workflows/discover-papers.yml) checks one [combined arXiv RSS feed](https://rss.arxiv.org/rss/cs.RO+cs.AI+eess.SY+cs.CV+cs.LG) at 06:37 UTC (14:37 Beijing time). It covers robotics, artificial intelligence, systems and control, computer vision and machine learning. Dates are announcement dates from arXiv, which can differ from submission dates. GitHub can delay a run. Weekends and holidays may have no new batch.

1. Count all announcements, then keep first versions announced as new or cross-listed. Exclude revisions.
2. Match a robotics or embodied context in the title or abstract. Require a safety term in the title, a specific safety phrase or repeated evidence in the abstract. A phrase such as “control barrier functions” can meet both conditions. The [rules](../tools/discovery.py) run locally without an LLM or API key.
3. Exclude arXiv IDs and normalized titles already in the curated collection or retained batches. Show title matches first and sort ties by identifier. The order does not measure paper quality.
4. Store up to 30 calendar days relative to the latest announcement in [a separate feed](../data/discovery.json). Use the date selector to revisit earlier batches. The page includes author-provided English abstracts. Open the linked arXiv record for subsequent revisions or withdrawals.

Matching preprints appear automatically. Search **Latest arXiv** on the homepage to search all saved dates, newest first. Select a date to narrow the results. The curated library has its own search and counts. Check the original record for publication status and evidence.

[Develop in a fork](../FORKING.md) to customize matching or add an independent model integration. The upstream project uses no language model.

## 自动收录与搜索

计划每天北京时间 14:37 运行，匹配的论文自动展示。首页选择 **Latest arXiv** 即可跨日期检索。也可按公告日或主题浏览，搜索作者、标题、编号和摘要，查看场景词与安全线索。公告日采用 arXiv 原始日期，可能与投稿日不同。周末、假期或任务延迟时，最近一期可能早于今天。

系统先排除修订稿，再要求机器人或具身场景与安全线索同时出现。标题命中优先展示，同组按编号排列。自动筛选会漏收或误收，不判断论文质量。首版覆盖五个分类，保留最近一期往前 30 个自然日内实际采集到的批次。每日论文和精选库分开统计。主项目不接入大模型，开发者可按 [Fork 开发指南](../FORKING.md) 在自己的副本中扩展。

同一篇论文按 arXiv 编号和规范化标题去重。尝试、上次成功和公告日期分别显示，公告超过四天会提示。带日期的空公告和周末休刊不算漏日。缺失工作日、达到 2,000 条、非零但不足 100 条或非空且无初稿时，按五类官方近期列表与 API 元数据回查。每次最多核对两个日期。只有五类列表都覆盖目标日期且元数据齐全时才回补。核实不了会保留提示，历史修订稿可能无法恢复。历史论文可能更名，引用或复现前请到 arXiv 核对最新版本、撤稿状态和正式出版信息。

## Coverage and recovery

The feed records the latest attempt, last successful RSS check, source day and unresolved dates. An alert appears after four days without a dated edition. Weekends and dated empty editions are allowed. A missing weekday, at least 2,000 announcements, 1–99 announcements or no eligible records in a nonempty batch prompts verification. These are review thresholds. They do not establish that a feed was truncated.

For up to two recent suspect dates per run, combine complete dated lists for all five categories (for example [cs.RO](https://arxiv.org/list/cs.RO/recent?show=2000)). Use the [arXiv API](https://info.arxiv.org/help/api/index.html) in batches of up to 100 IDs. Only records still identifiable as v1 are considered. A date bracketed by all five lists with no entries can be a closure. Missing pages, incomplete responses and dates outside the recent window leave a visible warning. There is no estimate based on submission time. A recovered day counts distinct listed IDs, so its volume excludes replacement announcements that RSS may include. Later revisions, withdrawals and title changes can prevent exact reconstruction.

RSS uses up to three attempts for transient errors. List and API reads have at most two attempts each, at least three seconds apart, with a six-minute request budget. A failed RSS check retains published records and reports the failure after saving status. Repeated checks can update timestamps without adding papers.

## Maintenance

Run `python tools/discovery.py` to preview counts. Use `python tools/discovery.py --apply` and then `python tools/build.py` to regenerate the local feed, README and standalone website. Run `python -m unittest discover -s tests` and `python tools/build.py --check` before publishing. Keep requests serial and at least three seconds apart. The workflow checks for changes before committing and deploying. A malformed or older response fails the check and preserves previously matched records.

The feed uses [arXiv announcement metadata](https://info.arxiv.org/help/rss.html) under the [arXiv API terms](https://info.arxiv.org/help/api/tou.html). PDFs remain on arXiv. This project is independent of arXiv.
