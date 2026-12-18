# Daily arXiv discovery · 每日论文

[Browse candidates](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#daily) · [中文入口](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#daily?lang=zh) · [Daily runs](https://github.com/Nommie00/Awesome-Safe-Embodied-AI/actions/workflows/discover-papers.yml)

## What appears here

The [scheduled workflow](../.github/workflows/discover-papers.yml) checks one [combined arXiv RSS feed](https://rss.arxiv.org/rss/cs.RO+cs.AI+eess.SY+cs.CV+cs.LG) at 06:37 UTC (14:37 Beijing time). It covers robotics, artificial intelligence, systems and control, computer vision and machine learning. Dates are announcement dates from arXiv, which can differ from submission dates. GitHub can delay a run. Weekends and holidays may have no new batch.

1. Count all announcements, then keep first versions announced as new or cross-listed. Exclude revisions.
2. Match a robotics or embodied context in the title or abstract. Require a safety term in the title, a specific safety phrase or repeated evidence in the abstract. A phrase such as “control barrier functions” can meet both conditions. The [rules](../tools/discovery.py) run locally without an LLM or API key.
3. Exclude arXiv IDs and normalized titles already in the curated collection or retained batches. Show title matches first and sort ties by identifier. The order does not measure paper quality.
4. Store up to 30 calendar days relative to the latest announcement in [a separate feed](../data/discovery.json). Use the date selector to revisit earlier batches. The page includes author-provided English abstracts. Open the linked arXiv record for subsequent revisions or withdrawals.

These are unreviewed preprints. A match does not establish publication, novelty, reproducibility, hardware trials or safety. Check source details and follow the [editorial criteria](../CONTRIBUTING.md) before adding a paper to the main catalog. Once a paper enters the catalog it is hidden from the candidate view on rebuild.

## 更新与复核

每天北京时间 14:37 计划运行一次。读者可以按公告日或主题浏览候选，搜索作者、标题、编号和摘要，查看场景词与安全线索。公告日采用 arXiv 原始日期，可能与投稿日不同。周末、假期或任务延迟时，最近一期可能早于今天。

系统先排除修订稿，再要求机器人或具身场景与安全线索同时出现。标题命中优先展示，同组按编号排列。自动筛选会漏收或误收，不判断论文质量。首版覆盖五个分类，保留最近一期往前 30 个自然日内实际采集到的批次。候选预印本不会自动进入正式库、改变真机统计或被标记为已发表。

同一公告不会重复提交。上游无法访问或数据异常时保留上次结果，检查工作流日志后可手动重跑。RSS 只提供当前公告，错过的历史批次不会自动补齐。历史论文可能更名，引用或复现前请到 arXiv 核对最新版本、撤稿状态和正式出版信息。

## Maintenance

Run `python tools/discovery.py` to preview counts. Use `python tools/discovery.py --apply` and then `python tools/build.py` to regenerate the local feed, README and standalone website. Run `python -m unittest discover -s tests` and `python tools/build.py --check` before publishing. Keep requests serial and at least three seconds apart. The workflow checks for changes before committing and deploying. A malformed or older response fails the run without replacing the published data.

The feed uses [arXiv announcement metadata](https://info.arxiv.org/help/rss.html) under the [arXiv API terms](https://info.arxiv.org/help/api/tou.html). PDFs remain on arXiv. This project is independent of arXiv.
