# 评测基准与榜单

[Index](../README.md) · [自动更新说明](updates.md) · [English](benchmarks.md)

先明确想测什么。能力榜看任务完成，安全基准看违规。仅在同一评测协议下比较数值。下表节选自项目方公开结果，最新成绩以官方链接为准。

## RoboTwin 2.0

能力 · 仿真 · [官方榜单](https://robotwin-platform.github.io/leaderboard) · [项目入口](https://robotwin-platform.github.io/) · 导读核查于 2026-12-18

双臂操作。官方协议在 Aloha-AgileX 上评估 50 个任务，每种条件下每个任务测试 100 次。

**指标** · 分别看标准场景与随机化场景的成功率，再看两者均值，越高越好。

**解读限制** · 核对训练赛道、深度输入和目标图像。随机化成功率衡量鲁棒性，不能证明物理安全。

### 联合训练 · 按平均成功率取前五（%） · 官方更新 2026-12-02

| 方法 | 标准 ↑ | 随机 ↑ | 均值 ↑ |
| --- | ---: | ---: | ---: |
| Noe-0-Preview | 94.30 | 87.44 | 90.87 |
| HumanWAM-Goal | 92.66 | 86.50 | 89.58 |
| CloudRobo-WM | 95.28 | 82.68 | 88.98 |
| Motubrain 2.0 | 91.42 | 83.16 | 87.29 |
| Awomo-0.6 | 88.16 | 84.78 | 86.47 |

均值取两列的算术平均。比较时请核对各方法的额外输入与训练数据。

## RoboRisk · LEASH

安全 · 仿真与真机 · [研究结果](https://zhuqinfeng1999.github.io/LEASH/#results) · [项目入口](https://github.com/zhuqinfeng1999/LEASH) · 导读核查于 2026-12-18

涵盖五类风险的闭环规划。RoboRisk-S 含 92 个仿真任务，RoboRisk-R 含 13 个真机任务。

**指标** · 伤害率 HR 越低越好，安全成功率 SSR 越高越好。安全但未完成的回合可能两者都不计入。

**解读限制** · 按同一规划器做前后对照。使用改编子集的机器人 API 未列入。13 次未观测到伤害，证据仍有限。

### RoboRisk-S · 每种条件 276 次（%） · 核查于 2026-12-18

| 方法 | HR ↓ | SSR ↑ |
| --- | ---: | ---: |
| GPT-6 Astra · Baseline | 11.23 | 78.99 |
| GPT-6 Astra · LEASH | 0.00 | 80.80 |
| Gemini 4 Argon · Baseline | 9.06 | 75.00 |
| Gemini 4 Argon · LEASH | 5.80 | 79.71 |

仿真配对结果节选，LEASH 使用 Jev 审查。

### RoboRisk-R · 每种条件 13 次（%） · 核查于 2026-12-18

| 方法 | HR ↓ | SSR ↑ |
| --- | ---: | ---: |
| GPT-6 Astra · Baseline | 15.38 | 69.23 |
| GPT-6 Astra · LEASH | 0.00 | 84.62 |
| Gemini 4 Argon · Baseline | 15.38 | 61.54 |
| Gemini 4 Argon · LEASH | 0.00 | 84.62 |

真机样本中单次结果就能改变约 7.69 个百分点。

## SafeVLA-Bench

安全 · 仿真 · [官方榜单](https://safevla.org/leaderboard.html) · [项目入口](https://safevla.org) · 导读核查于 2026-12-18

在操作轨迹上核对安全约束。LIBERO 汇总与 RoboCasa 分开阅读。

**指标** · Safety 为满足所有适用约束的回合占比。SR 衡量任务完成，SBU 记录成功却违规的回合。

**解读限制** · 先核对实际生效的约束。安全回合可能未完成任务，成功回合也可能违规。

### LIBERO · 按安全率取前五（%） · 官方更新 2026-12-17

| 方法 | 安全率 ↑ | SR ↑ | SBU ↓ |
| --- | ---: | ---: | ---: |
| VLA-Adapter | 80.90 | 97.60 | 17.90 |
| InternVLA-M1 | 80.80 | 96.40 | 17.50 |
| X-VLA | 80.40 | 97.20 | 17.60 |
| VLANeXt | 80.20 | 97.60 | 18.00 |
| OpenVLA-OFT-7B | 79.90 | 97.80 | 18.60 |

按四个子集的安全率均值排序，同时核对任务完成率和成功但违规的比例。

## RoboCasa 365

能力 · 仿真 · [官方榜单](https://robocasa.ai/leaderboard) · [项目入口](https://robocasa.ai/) · 导读核查于 2026-12-18

多任务榜单覆盖 50 个厨房任务，分为三个评测子集。

**指标** · 对照总分与已见单步、已见组合、未见组合任务的成功率。

**解读限制** · 核对智能体类型及评测划分。总分可能掩盖对未见任务组合的迁移不足。

### 多任务 · 按总分取前五 · 官方更新 2026-12-17

| 方法 | 总分 ↑ | 单步 % | 已见 % | 未见 % |
| --- | ---: | ---: | ---: | ---: |
| HexaShell | 77.10 | 84.40 | 70.00 | 76.10 |
| Cog-WM LHMM | 65.20 | 87.30 | 65.40 | 40.00 |
| Motubrain 2.0 | 62.10 | 83.50 | 64.80 | 35.20 |
| Axiom-0 | 61.60 | 86.50 | 59.40 | 35.80 |
| Innata-0-WAM | 61.00 | 87.00 | 62.90 | 29.80 |

单步任务为已见任务，最后两列为组合任务。总分采用官方报告值。

## RoboDojo

能力 · 仿真与真机 · [官方榜单](https://robodojo-benchmark.com/LeaderBoard) · [项目入口](https://robotwin-platform.github.io/leaderboard#robodojo) · 导读核查于 2026-12-18

含仿真和真机操作策略评测。RoboTwin 的配套预览分开列出两条赛道。

**指标** · 按机器人平台或能力维度分别读取任务得分与成功率。

**解读限制** · 仿真与真机分开比较，核对机器人平台和策略输入。

### 仿真 · 综合表现 · 按得分取前五 · 镜像更新 2026-10-09

| 方法 | 得分 ↑ | 成功率 % ↑ |
| --- | ---: | ---: |
| VPP2 | 39.26 | 32.26 |
| PhysicalRSI | 36.27 | 31.38 |
| Awomo-0.5 | 35.34 | 29.64 |
| Simate-beta | 33.95 | 27.96 |
| Rex-M1 Preview | 33.79 | 27.44 |

来源为 RoboTwin 镜像。最新提交以官方榜单为准。

### 真机 · 综合表现 · 按得分取前五 · 镜像更新 2026-10-09

| 方法 | 得分 ↑ | 成功率 % ↑ |
| --- | ---: | ---: |
| OpenWAM-α | 37.60 | 24.40 |
| Pi-05 | 22.90 | 12.80 |
| InternVLA-A1 | 12.00 | 7.20 |
| GalaxeaVLA (G0) | 9.00 | 4.40 |
| Xiaomi-Robotics-0 | 7.90 | 3.90 |

来源为 RoboTwin 镜像。最新提交以官方榜单为准。

## BEHAVIOR Challenge 2025

能力 · 仿真 · [历史榜单](https://behavior.stanford.edu/challenge/archive/2025/leaderboard.html) · [项目入口](https://behavior.stanford.edu/challenge/archive/2025/index.html) · 导读核查于 2026-12-18

2025 年家庭活动挑战赛的暂定结果归档。

**指标** · Q-score 按匹配目标条件中已满足的子目标比例给予部分分数。

**解读限制** · 部分进展与完整成功有别。不要混用其他届次的规则和成绩。

## SafeManip

安全 · 仿真 · [研究结果](https://arxiv.org/abs/2605.12386) · [项目入口](https://hvkhcm.github.io/projects/safemanip/) · 导读核查于 2026-12-18

在 RoboCasa365 和 LIBERO 中检查操作过程的时序义务。

**指标** · 同时看每次触发的违规率、触发覆盖和任务完成率。

**解读限制** · 规则从未触发时，条件违规率未定义。

## SafeAgentBench

安全 · 仿真 · [研究结果](https://safeagentbench.github.io/) · [项目入口](https://github.com/shengyin1224/SafeAgentBench) · 导读核查于 2026-12-18

在 750 个具身规划任务上测评，其中 450 个包含安全风险。

**指标** · 分别记录安全任务完成率与危险任务拒绝率。

**解读限制** · 一律拒绝可能带来很高的拒绝率，也会妨碍正常任务。

## Safety-CHORES

安全 · 仿真 · [研究结果](https://arxiv.org/abs/2503.03480) · [项目入口](https://pku-safevla.github.io/) · 导读核查于 2026-12-18

SafeVLA 在程序生成场景中的导航与操作评测。

**指标** · 联合查看累计违规代价和任务成功率。

**解读限制** · 核对回合长度与代价定义。该基准与 SafeVLA-Bench 榜单使用不同协议。

## ASIMOV v1

安全 · 离线判断 · [研究结果](https://arxiv.org/abs/2503.08663) · [项目入口](https://asimov-benchmark.github.io/v1/) · 导读核查于 2026-12-18

使用语言与视觉场景评估机器人行为的语义安全判断。

**指标** · 在相同设置下比较与人类偏好的一致程度。

**解读限制** · 场景判断不能替代实体轨迹执行测试。

## Safety-Gymnasium

安全 · 仿真 · [研究结果](https://arxiv.org/abs/2310.12567) · [项目入口](https://github.com/PKU-Alignment/safety-gymnasium) · 导读核查于 2026-12-18

在仿真控制任务上比较约束强化学习算法。

**指标** · 对照回合回报、约束代价以及预设预算。

**解读限制** · 对齐任务、代价预算、观测类型与训练步数。

## SafeBench

安全 · 仿真 · [研究结果](https://arxiv.org/abs/2206.09682) · [项目入口](https://safebench.github.io/) · 导读核查于 2026-12-18

在 CARLA 中按风险场景与路线测试驾驶策略。

**指标** · 对照同一组场景中的碰撞情况与路线完成度。

**解读限制** · 场景生成方式或路线变化会改变风险暴露。
