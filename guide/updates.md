# Leaderboard updates · 榜单更新

[Home](../README.md) · [评测基准与榜单](benchmarks-zh.md) · [Benchmarks](benchmarks.md)

## How to read the tables

The HTML file includes dated examples. When the benchmark section becomes visible, the browser checks three publishers and the project’s RoboDojo snapshot. For each leaderboard, a successful check is reused for 24 hours. Returning to the section, focusing the tab or coming back online can trigger the next check. **Refresh now** bypasses the interval for the selected board. Uncheck **Auto-update** to stop automatic checks. No background service runs when the page is closed.

The source date comes from the publisher or mirror. The last successful check uses the browser’s local time. A source date over 30 days old gets a warning, even after a successful check. Results are excerpts. Check the linked board for ties, input restrictions and the full submission record.

| Board | Scope and ordering | Public data |
| --- | --- | --- |
| RoboTwin 2.0 | Five co-training entries by mean clean and randomized success | [Board JSON](https://robotwin-platform.github.io/data/robotwin_leaderboard.json) |
| RoboDojo | Ranked Average (Score) and SR from the official simulation and hardware tables | [Sim](https://robodojo-benchmark.com/leaderboard#robodojo) · [Hardware](https://robodojo-benchmark.com/leaderboard#realworld) · [Snapshot](../docs/dojo.json) |
| SafeVLA-Bench | First five LIBERO entries in source order by safety, four suites | [Leaderboard](https://safevla.org/leaderboard.html) |
| RoboCasa 365 | First five by Overall in each of Non-agentic and Agentic | [Leaderboard](https://robocasa.ai/leaderboard) |

## 更新与离线使用

打开 HTML，进入「中文导读 → 评测基准与榜单」。默认在榜单区进入视野时联网检查。成功后 24 小时内复用结果。超过间隔后，再次进入该区域、切回标签页或恢复联网时会重新检查。「立即更新」可随时单独刷新当前榜单。取消勾选「自动更新」可关闭自动联网。关闭页面后不会在后台运行。

「来源更新」是上游资料的日期，超过 30 天会提示。尝试和成功时间按浏览器本地时间显示，浏览器检查与仓库定时检查分开记录。RoboCasa 的 Non-agentic 与 Agentic 分榜，RoboDojo 的仿真与真机分榜，分别按总分或平均得分取各赛道有名次的前五。两条赛道必须同时通过校验。RoboDojo 官网使用动态网页，定时任务读取官网表格，浏览器只读取项目发布的快照。官网失败时沿用上次官网数据，并显示可核实的镜像日期及过期提示。

RoboRisk 等论文实验和历史赛季保留对应研究或赛季的记录。浏览器刷新只改变页面展示与本机缓存。仓库内的 Markdown、内置快照和研究导读核查日期均保持可追溯。引用结果时请核对赛道、输入限制、并列情况和上游版本。

## Privacy and recovery · 隐私与恢复

The browser requests fixed public URLs without credentials or a referrer. Network providers can see normal connection metadata. Queries, selected papers and plan drafts stay on the device. The browser stores verified rows, check times and the toggle locally if allowed. Some browsers restrict storage for local files.

网络请求只访问固定的公开数据地址，不附带账户凭据、来源页、搜索词或研究草稿。对方可见常规网络连接信息。本地存储受限时，缓存可能仅在当前页面有效。断网、超时、来源改版、日期回退或成绩异常时保留最近通过校验的数据。无缓存时使用内置快照。校验检查字段、日期、顺序和数值范围，无法代替独立实验复现。

Run `python tests/update_browser.py` with Playwright Chromium to test changes, stale responses, partial failures, cache expiry and offline use against local fixtures. The original offline workflow is covered by `python tests/planner_browser.py`.

## Repository sync · 仓库同步

The [GitHub Actions workflow](../.github/workflows/sync-leaderboards.yml) requests a daily run at 01:23 UTC (09:23 in Beijing). GitHub may delay a run. The workflow belongs on the default branch, with Actions enabled and permission for the workflow token to push to that branch. It also supports **Actions → Sync leaderboards → Run workflow** on the default branch. No personal token is needed. Repository rules may prevent pushes. The workflow never force-pushes.

The job reads four official boards and stores five rows per track. For RoboDojo it uses a clean Chromium context, checks the two official Average tables and excludes unranked references. The [RoboTwin mirror](https://robotwin-platform.github.io/leaderboard#robodojo) supplies diagnostic dates only if the official check fails. A successful browser read of the snapshot can still show a failed upstream check. It updates the catalog, both benchmark guides, the README summary and the embedded website together. The source date and the date of the last changed snapshot are separate from the editorial review date. Check timestamps change even when results stay unchanged. A failed board keeps its previous snapshot. Valid boards can update, then the run reports the failures in the job summary. A failed build or test prevents a push.

After a successful push the sync job calls the [Pages workflow](../.github/workflows/pages.yml) to deploy the checked site. [GitHub Pages publishing behavior](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) and [scheduled workflow behavior](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule) apply.

工作流放入 GitHub 默认分支并启用 Actions 后，计划每天北京时间 09:23 运行，也可选默认分支手动执行。任务可能延迟。需要允许工作流向默认分支写入。若分支保护或组织策略禁止直接推送，工作流会报告失败，保留仓库原状。

每次核对四个榜单、六条赛道，各取前五。README 展示各赛道首条记录，双语指南与网站保留前五。单个榜单失败时沿用旧成绩，其他榜单通过校验后仍可更新，任务最终会标记失败并在摘要中列出原因。RoboDojo 两条赛道必须同时通过。尝试与成功时间单独记录，成绩不变时也会更新状态。论文库和导读的人工核查日期保持独立。有数据变更并成功推送时，工作流会调用 GitHub Pages 部署流程。已经下载的 HTML 文件仍通过浏览器获取新成绩。

### Local checks · 本地核验

Run from the repository root with Python 3.10 or later. For live RoboDojo checks use the same environment for `python -m pip install playwright==1.59.0` and `python -m playwright install --only-shell chromium`. Building and offline unit tests use only the standard library. The first command previews changes in memory. The second writes valid snapshots. Either returns status 2 if any source failed. The final two commands run offline.

```sh
python tools/sync_boards.py
python tools/sync_boards.py --apply
python tools/build.py --check
python -m unittest discover -s tests
```
