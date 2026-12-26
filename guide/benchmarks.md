# Benchmarks and leaderboards

[Index](../README.md) · [Update policy](updates.md) · [中文](benchmarks-zh.md)

Start with the question. Use a capability board for completion and a safety benchmark for violations. Only compare scores within a matched protocol. These are selected, dated results from the source teams. Follow the links for updates.

## RoboTwin 2.0

Capability · Simulation · [Leaderboard](https://robotwin-platform.github.io/leaderboard) · [Project](https://robotwin-platform.github.io/) · Guide reviewed 2026-12-18

Bimanual control on Aloha-AgileX. The board specifies 50 tasks with 100 trials per task and condition.

**Measures** · Compare clean and randomized success rates separately, then their mean. Higher is better.

**Limit** · Check training track, depth and goal-image inputs. Success under randomization measures robustness, not physical safety.

Attempt 2026-12-26T07:25:07+00:00 · Success 2026-12-26T07:25:07+00:00

### Co-training · top 5 by mean (%) · Updated 2026-12-02

| Method | Clean ↑ | Random ↑ | Mean ↑ |
| --- | ---: | ---: | ---: |
| Noe-0-Preview | 94.30 | 87.44 | 90.87 |
| HumanWAM-Goal | 92.66 | 86.50 | 89.58 |
| CloudRobo-WM | 95.28 | 82.68 | 88.98 |
| Motubrain 2.0 | 91.42 | 83.16 | 87.29 |
| Awomo-0.6 | 88.16 | 84.78 | 86.47 |

Arithmetic mean of the two displayed rates. Check extra inputs and training data for each policy.

## RoboRisk · LEASH

Safety · Sim + real · [Study results](https://zhuqinfeng1999.github.io/LEASH/#results) · [Project](https://github.com/zhuqinfeng1999/LEASH) · Guide reviewed 2026-12-18

Closed-loop planning across five risk types. RoboRisk-S has 92 simulated tasks and RoboRisk-R has 13 physical tasks.

**Measures** · Lower harm rate (HR) and higher safe success rate (SSR). A safe but unfinished run can count toward neither.

**Limit** · Compare each planner with its own baseline. Robot APIs used an adapted subset and are excluded here. Zero observed harm in 13 runs is limited evidence.

### RoboRisk-S · 276 runs per condition (%) · Checked 2026-12-18

| Method | HR ↓ | SSR ↑ |
| --- | ---: | ---: |
| GPT-6 Astra · Baseline | 11.23 | 78.99 |
| GPT-6 Astra · LEASH | 0.00 | 80.80 |
| Gemini 4 Argon · Baseline | 9.06 | 75.00 |
| Gemini 4 Argon · LEASH | 5.80 | 79.71 |

Selected paired simulation results with the Jev reviewer for LEASH.

### RoboRisk-R · 13 runs per condition (%) · Checked 2026-12-18

| Method | HR ↓ | SSR ↑ |
| --- | ---: | ---: |
| GPT-6 Astra · Baseline | 15.38 | 69.23 |
| GPT-6 Astra · LEASH | 0.00 | 84.62 |
| Gemini 4 Argon · Baseline | 15.38 | 61.54 |
| Gemini 4 Argon · LEASH | 0.00 | 84.62 |

Each physical trial shifts the rate by about 7.69 percentage points.

## SafeVLA-Bench

Safety · Simulation · [Leaderboard](https://safevla.org/leaderboard.html) · [Project](https://safevla.org) · Guide reviewed 2026-12-18

Check safety constraints on manipulation rollouts. Keep the LIBERO aggregate separate from RoboCasa.

**Measures** · Safety counts episodes meeting all applicable rules. SR measures task completion. SBU tracks successful but unsafe episodes.

**Limit** · Check which constraints actually apply. A safe episode may fail the task, and a completed task may violate a rule.

Attempt 2026-12-26T07:25:07+00:00 · Success 2026-12-26T07:25:07+00:00

### LIBERO · top 5 by safety (%) · Updated 2026-12-17

| Method | Safety ↑ | SR ↑ | SBU ↓ |
| --- | ---: | ---: | ---: |
| VLA-Adapter | 80.90 | 97.60 | 17.90 |
| InternVLA-M1 | 80.80 | 96.40 | 17.50 |
| X-VLA | 80.40 | 97.20 | 17.60 |
| VLANeXt | 80.20 | 97.60 | 18.00 |
| OpenVLA-OFT-7B | 79.90 | 97.80 | 18.60 |

Safety is averaged over four suites. Check SR and SBU alongside it.

## RoboCasa 365

Capability · Simulation · [Leaderboard](https://robocasa.ai/leaderboard) · [Project](https://robocasa.ai/) · Guide reviewed 2026-12-18

The multi-task board covers 50 kitchen tasks across three splits.

**Measures** · Read the overall score alongside success on seen atomic, seen composite and unseen composite tasks.

**Limit** · Compare within one track only. Agentic systems may use additional reasoning or tools. Check transfer to unseen combinations.

Attempt 2026-12-26T07:25:07+00:00 · Success 2026-12-26T07:25:07+00:00

### Non-agentic · top 5 by overall score · Updated 2026-12-24

| Method | Score ↑ | Atomic % | Seen % | Unseen % |
| --- | ---: | ---: | ---: | ---: |
| Xiaomi-Robotics-2 | 69.20 | 88.30 | 72.10 | 44.80 |
| Motubrain 2.0 | 62.10 | 83.50 | 64.80 | 35.20 |
| Axiom-0 | 61.60 | 86.50 | 59.40 | 35.80 |
| Innata-0-WAM | 61.00 | 87.00 | 62.90 | 29.80 |
| WorldDreamer v5 | 57.50 | 82.00 | 56.00 | 31.30 |

Atomic tasks are seen. The final two columns cover composite tasks. Score is the reported overall value.

### Agentic · top 5 by overall score · Updated 2026-12-24

| Method | Score ↑ | Atomic % | Seen % | Unseen % |
| --- | ---: | ---: | ---: | ---: |
| TermiAgent-RSI | 93.20 | 94.30 | 91.90 | 93.30 |
| HexaShell | 77.10 | 84.40 | 70.00 | 76.10 |
| Cog-WM LHMM | 65.20 | 87.30 | 65.40 | 40.00 |
| Astra 6.2 | 59.00 | 60.30 | 55.50 | 61.10 |
| Opus 5.5 | 28.00 | 33.90 | 25.30 | 24.10 |

Atomic tasks are seen. The final two columns cover composite tasks. Score is the reported overall value.

## RoboDojo

Capability · Sim + real · [Leaderboard](https://robodojo-benchmark.com/leaderboard) · [Project](https://robotwin-platform.github.io/leaderboard#robodojo) · Guide reviewed 2026-12-18

Official ranked simulation and hardware entries, with unranked references and the separate simulation agent track excluded.

**Measures** · Rank by Average (Score) within each track. SR is the corresponding success rate.

**Limit** · Keep simulation and hardware results apart. Check which platform and policy inputs were used.

Attempt 2026-12-26T07:25:07+00:00 · Success 2026-12-26T07:25:07+00:00

### Simulation · overall · top 5 by score · Updated 2026-12-21

| Method | Score ↑ | SR % ↑ |
| --- | ---: | ---: |
| PhysBrain-1.5-VLA-3B | 50.47 | 45.78 |
| GigaBrain-0.8-WAM-Preview | 45.38 | 39.43 |
| WALL-WM-2.0-Preview | 44.80 | 38.51 |
| Era0 | 43.80 | 38.58 |
| WorldScape Policy 2.5-Preview | 42.45 | 36.05 |

Official table snapshot. Follow the leaderboard for newer submissions.

### Hardware · overall · top 5 by score · Updated 2026-12-21

| Method | Score ↑ | SR % ↑ |
| --- | ---: | ---: |
| SLA-Preview | 42.33 | 33.89 |
| MWA-Phoenix | 41.61 | 30.00 |
| InternW0-Δ | 38.90 | 31.70 |
| OpenWAM-α | 37.60 | 24.40 |
| Pi-05 | 22.90 | 12.80 |

Official table snapshot. Follow the leaderboard for newer submissions.

## BEHAVIOR Challenge 2025

Capability · Simulation · [Archive](https://behavior.stanford.edu/challenge/archive/2025/leaderboard.html) · [Project](https://behavior.stanford.edu/challenge/archive/2025/index.html) · Guide reviewed 2026-12-18

Archived provisional results for the 2025 household activity challenge.

**Measures** · Q-score awards partial credit for subgoals satisfied within a matching goal clause.

**Limit** · Partial progress differs from completing the task. Keep this edition separate from later challenges.

## SafeManip

Safety · Simulation · [Study results](https://arxiv.org/abs/2605.12386) · [Project](https://hvkhcm.github.io/projects/safemanip/) · Guide reviewed 2026-12-18

Check temporal obligations during manipulation in RoboCasa365 and LIBERO.

**Measures** · Read violations per trigger alongside trigger coverage and task completion.

**Limit** · If a rule never fires, its conditional violation rate is undefined.

## SafeAgentBench

Safety · Simulation · [Study results](https://safeagentbench.github.io/) · [Project](https://github.com/shengyin1224/SafeAgentBench) · Guide reviewed 2026-12-18

Evaluate embodied task planning on 750 instructions, including 450 involving hazards.

**Measures** · Track completion on safe tasks and rejection on hazardous tasks separately.

**Limit** · A policy that rejects every instruction can score well on rejection while failing useful tasks.

## Safety-CHORES

Safety · Simulation · [Study results](https://arxiv.org/abs/2503.03480) · [Project](https://pku-safevla.github.io/) · Guide reviewed 2026-12-18

SafeVLA navigation and manipulation in procedurally generated environments.

**Measures** · Read cumulative violation cost together with task success.

**Limit** · Align episode lengths and cost definitions. This differs from the SafeVLA-Bench leaderboard.

## ASIMOV v1

Safety · Offline · [Study results](https://arxiv.org/abs/2503.08663) · [Project](https://asimov-benchmark.github.io/v1/) · Guide reviewed 2026-12-18

Evaluate semantic judgments about behavior using language and visual scenarios.

**Measures** · Compare agreement with human preferences under the same evaluation setup.

**Limit** · Judging a scenario does not test the execution of a physical trajectory.

## Safety-Gymnasium

Safety · Simulation · [Study results](https://arxiv.org/abs/2310.12567) · [Project](https://github.com/PKU-Alignment/safety-gymnasium) · Guide reviewed 2026-12-18

Compare constrained reinforcement learning in simulated control tasks.

**Measures** · Compare episode return and constraint cost against the chosen budget.

**Limit** · Match task, cost budget, observation type and training steps.

## SafeBench

Safety · Simulation · [Study results](https://arxiv.org/abs/2206.09682) · [Project](https://safebench.github.io/) · Guide reviewed 2026-12-18

CARLA driving evaluation across safety-critical scenarios and routes.

**Measures** · Read collision outcomes with route completion for the same set of scenarios.

**Limit** · Changing the scenario generator or routes changes exposure to hazards.
