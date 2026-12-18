# Leaderboard updates · 榜单更新

[Home](../README.md) · [评测基准与榜单](benchmarks-zh.md) · [Benchmarks](benchmarks.md)

## How to read the tables

The HTML file includes dated examples. When the benchmark section becomes visible, the browser checks the five public sources below. For each leaderboard, a successful check is reused for 24 hours. Returning to the section, focusing the tab or coming back online can trigger the next check. **Refresh now** bypasses the interval for the selected board. Uncheck **Auto-update** to stop automatic checks. No background service runs when the page is closed.

The source date comes from the publisher or mirror. The last successful check uses the browser’s local time. A source date over 30 days old gets a warning, even after a successful check. Results are excerpts. Check the linked board for ties, input restrictions and the full submission record.

| Board | Scope and ordering | Public data |
| --- | --- | --- |
| RoboTwin 2.0 | Five co-training entries by mean clean and randomized success | [Board JSON](https://robotwin-platform.github.io/data/robotwin_leaderboard.json) |
| RoboDojo | Five per track by overall score, via the RoboTwin mirror | [Sim](https://robotwin-platform.github.io/data/robodojo_leaderboard.json) · [Real](https://robotwin-platform.github.io/data/robodojo_real_leaderboard.json) |
| SafeVLA-Bench | First five LIBERO entries in source order by safety, four suites | [Leaderboard](https://safevla.org/leaderboard.html) |
| RoboCasa 365 | First five multi-task entries by overall score | [Leaderboard](https://robocasa.ai/leaderboard) |

## 更新与离线使用

打开 HTML，进入「中文导读 → 评测基准与榜单」。默认在榜单区进入视野时联网检查。成功后 24 小时内复用结果。超过间隔后，再次进入该区域、切回标签页或恢复联网时会重新检查。「立即更新」可随时单独刷新当前榜单。取消勾选「自动更新」可关闭自动联网。关闭页面后不会在后台运行。

「来源更新」或「镜像更新」是上游资料的日期。「上次成功核对」按浏览器本地时间显示。来源日期超过 30 天会提示。RoboDojo 通过 RoboTwin 的镜像提供数据，仿真、真机各取前五，两张表一起校验。镜像可能晚于官方发布。

RoboRisk 等论文实验和历史赛季保留对应研究或赛季的记录。浏览器刷新只改变页面展示与本机缓存。仓库内的 Markdown、内置快照和研究导读核查日期均保持可追溯。引用结果时请核对赛道、输入限制、并列情况和上游版本。

## Privacy and recovery · 隐私与恢复

The browser requests fixed public URLs without credentials or a referrer. Network providers can see normal connection metadata. Queries, selected papers and plan drafts stay on the device. The browser stores verified rows, check times and the toggle locally if allowed. Some browsers restrict storage for local files.

网络请求只访问固定的公开数据地址，不附带账户凭据、来源页、搜索词或研究草稿。对方可见常规网络连接信息。本地存储受限时，缓存可能仅在当前页面有效。断网、超时、来源改版、日期回退或成绩异常时保留最近通过校验的数据。无缓存时使用内置快照。校验检查字段、日期、顺序和数值范围，无法代替独立实验复现。

Run `python tests/update_browser.py` with Playwright Chromium to test changes, stale responses, partial failures, cache expiry and offline use against local fixtures. The original offline workflow is covered by `python tests/planner_browser.py`.
