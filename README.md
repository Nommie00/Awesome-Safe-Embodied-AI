# Awesome Safe Embodied AI

**[Explore the website](https://nommie00.github.io/Awesome-Safe-Embodied-AI/)** · [中文导读](guide/zh.md) · [Daily papers](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#daily) · [Cite this project](#citation) · [Watch demo](https://github.com/Nommie00/Awesome-Safe-Embodied-AI/releases/download/v1.0/evidence-demo.webm) · [Release](https://github.com/Nommie00/Awesome-Safe-Embodied-AI/releases/latest)

Which robot safety claims have been tested on hardware? Explore **100 unique papers** across **8 areas** and **12 benchmarks**. Compare the assumptions behind each claim with the experiments the authors report.

[![Safety evidence matrix showing evidence types, hardware experiments and conditional guarantees](docs/evidence-matrix.png)](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#research?topic=matrix)

**Try it** · [Trace a guarantee to a robot experiment](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#research?topic=matrix&require=guarantee%2Creal) · [Compare SafeVLA and SafeManip](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#papers?compare=2503.03480,2605.12386) · [Check a research idea](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#novelty?idea=warning)

Curated by [Yue Duan](https://github.com/Nommie00) · HUST · v1.1 · Literature reviewed 2026-12-18

[v1.1 changes · 更新说明](guide/v1.1.md) · [Update health](guide/updates.md) · [Previous release](https://github.com/Nommie00/Awesome-Safe-Embodied-AI/releases/tag/v1.0)

## Three ways to explore the evidence

| Research question | Reading guide | Interactive example |
| --- | --- | --- |
| Do fewer violations mean a safer policy? | [VLA safety metrics](https://nommie00.github.io/Awesome-Safe-Embodied-AI/vla-safety/) | [Compare measurement units](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#research?topic=exposure) |
| Which benchmark measures harm? | [Robot safety benchmarks](https://nommie00.github.io/Awesome-Safe-Embodied-AI/robot-safety-benchmarks/) | [Inspect RoboRisk](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#benchmarks?bench=roborisk) |
| Do the assumptions hold on a real robot? | [Hardware evidence](https://nommie00.github.io/Awesome-Safe-Embodied-AI/robot-safety-evidence/) | [Check the assumptions](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#research?topic=trials) |

[Offline HTML](docs/index.html) · [25 resources](guide/resources.md) · [arXiv BibTeX](guide/papers.bib) · [Published BibTeX](guide/published.bib) · [Contributing](CONTRIBUTING.md)

For offline use, download the HTML file and open it in your browser. Select **+ Compare** on two or three papers to inspect assumptions and experiments side by side. External sources require a connection.

## Daily arXiv discovery

**[Search recent papers](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#daily)** · [每日论文](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#daily?lang=zh) · [How it works](guide/discovery.md)

Latest announcement **2027-01-02** · 0 items · 0 new or cross-listed first versions · **0 matching papers**. Last matching batch **2027-01-01** · 8 papers. Search across the last 30 days of saved announcements. This feed updates automatically and is counted separately from the curated library.

Last successful check · 2027-01-02T13:59:22+00:00

[Fork this project](https://github.com/Nommie00/Awesome-Safe-Embodied-AI/fork) · [Developer guide · Fork 开发指南](FORKING.md) · [Feed JSON](data/discovery.json)

The upstream feed uses local matching rules without a language model or API key. You can build your own integrations in a fork.

## Benchmarks and leaderboards

[Evaluation guide](guide/benchmarks.md) · [评测基准与榜单](guide/benchmarks-zh.md)

Explore 12 benchmarks. Start with RoboTwin 2.0 for bimanual task success, RoboRisk for hazardous outcomes or SafeVLA-Bench for safety evaluation. Filter by goal, setting and source in the offline website. Select a benchmark to include its protocol and limitations in your plan.

Each row shows the first entry for one protocol. See the linked boards for ties and submission conditions. RoboDojo uses ranked rows from the [official site](https://robodojo-benchmark.com/leaderboard). Check dates separately from successful fetches.

| Board | Track | Leading entry | Metric | Source date | Last check (UTC) |
| --- | --- | --- | --- | --- | --- |
| [RoboTwin 2.0](https://robotwin-platform.github.io/leaderboard) | Co-training | Noe-0-Preview | Mean success 90.87% | 2026-12-02 | 2027-01-02 · OK · stale |
| [SafeVLA-Bench](https://safevla.org/leaderboard.html) | LIBERO | VLA-Adapter | Safety 80.90% | 2026-12-17 | 2027-01-02 · OK |
| [RoboCasa 365](https://robocasa.ai/leaderboard) | Non-agentic | Xiaomi-Robotics-2 | Overall 69.20 | 2027-01-01 | 2027-01-02 · OK |
| [RoboCasa 365](https://robocasa.ai/leaderboard) | Agentic | TermiAgent-RSI | Overall 93.20 | 2027-01-01 | 2027-01-02 · OK |
| [RoboDojo](https://robodojo-benchmark.com/leaderboard) | Sim | WALL-OSS-1.0-lite | Score 52.15 | 2026-12-29 | 2027-01-02 · OK |
| [RoboDojo](https://robodojo-benchmark.com/leaderboard) | Hardware | SLA-Preview | Score 42.33 | 2026-12-29 | 2027-01-02 · OK |

[Update policy · 榜单更新说明](guide/updates.md) · [Sync workflow](.github/workflows/sync-leaderboards.yml). GitHub Actions checks the snapshots daily when enabled. The browser can also check for newer results.

## Safety evidence matrix and cross-paper analysis

[Open matrix](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#research?topic=matrix) · [安全证据矩阵](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#research?topic=matrix&lang=zh) · [SafeVLA × SafeManip](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#papers?compare=2503.03480,2605.12386) · [跨论文分析示例](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#papers?compare=2104.14030,2403.08185&lang=zh)

Group the curated papers by intervention, primary area or task. Filter by system, hardware, guarantee or code availability. Each count links to its papers. Download the counts and source records as CSV.

Select two or three papers with **+ Compare**. Check assumptions, trial settings and missing evidence, then export a Markdown report with source locations. Comparisons use catalog fields and authored notes. Daily arXiv results stay separate.

## Research gaps and topic ideas

[Explore research questions](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#gaps) · [研究空白与选题](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#gaps?lang=zh) · [Example for logs](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#gaps?idea=warning&lang=zh)

Filter by task, method and available resources. Inspect which records support each observation and which qualify it. Each proposed question has two or three reading leads, a pilot, a measurable outcome and a result that would weaken the hypothesis. Open it in the planner to adapt and export it.

Coverage counts describe the curated sample. They cannot establish novelty. Check recent title and abstract matches and search outside this index. Dynamic pairs match a paper without confirmed hardware evidence to one with hardware evidence in the same task and at least one shared method. Preference goes to shared guarantees, the same system category, the same intervention, then more shared methods. Ties use arXiv identifiers. Recommendations use [editable bilingual questions](data/questions.json) and local matching rules.

## Novelty search and verification

[Search for prior work](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#novelty) · [新颖性检索与验证](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#novelty?lang=zh) · [Example · 故障预警](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#novelty?idea=warning&lang=zh)

Search the curated library and recent arXiv feed locally. Expand the search with an explicit Crossref request or add sources manually. Inspect the original papers and record how the task, method and evaluation compare. Save the search log and evidence as Markdown or reopen the JSON file later.

Only the query is sent when you choose Crossref. External search links also carry the query. Private notes stay in browser memory until you export them. Search coverage is limited. Neither keyword overlap nor an empty result establishes novelty.

## Design your own research path

Open the offline site and choose **Build my path**. Start with a failure you can measure, identify the closest work and a competing explanation, then design a first comparison and a transfer test. Rewrite any question and export your plan as Markdown. Save the JSON draft before closing to resume later.

[Research worksheet · English and 中文](guide/planner.md)

## From a safety claim to a physical test

[Read the synthesis](guide/synthesis.md) · [中文研究导读](guide/synthesis-zh.md)

A robot can choose the right object, follow a feasible path and still release its load too early. At each step, ask what one component supplies and what the next component needs. The three readings below pair a missing measurement with a way to test it.

**Can the robot still stop when the alarm sounds?**

A detector can rank failures correctly and still raise its alarm too late. Compare the alarm time with the last instant at which the same fallback can prevent contact.

**Does a positive barrier imply physical clearance?**

An error bound on a tracked object and a missing obstacle pose different problems. A positive barrier computed on mapped geometry alone cannot settle whether an unseen obstacle was cleared.

**Did the policy improve or just encounter fewer hazards?**

Avoiding a hazard can be useful. To isolate the response once exposed, measure both how often each rule fires and what happens at comparable triggers.

Of the 18 papers indexed with conditional guarantees, 11 also report hardware trials. The guide pairs each of these trials with a question about an assumption behind the claim.

## Start with a research question

| Focus | Read together | What to check |
| --- | --- | --- |
| **Control** | [safety layer](guide/featured.md#arxiv-180108757) · [OSCBF](guide/featured.md#arxiv-250306736) | Compare a one-step correction with a whole-arm filter. Which constraint can force the requested motion to change? |
| **Deployment** | [SAFE](guide/featured.md#arxiv-250609937) · [Shield-Loco](guide/featured.md#arxiv-260607193) | Compare a failure alarm with a foothold correction. Check what runs on the robot and what runs offboard. |
| **Guarantees** | [MR-CBF](guide/featured.md#arxiv-210414030) · [PwC](guide/featured.md#arxiv-240308185) | Compare a bounded measurement error with a calibrated perception envelope. Which assumption could fail in a new scene? |
| **VLA** | [SafeVLA](guide/featured.md#arxiv-250303480) · [SafeManip](guide/featured.md#arxiv-260512386) | Compare cost per episode with violations per triggered obligation. Check how often the policy faced each hazard. |

## Reading paths

[Reading notes (23)](guide/featured.md) · [Hardware trials (41)](guide/hardware.md) · [Open source (26)](guide/open-source.md) · [Conditional guarantees (18)](guide/guarantees.md) · [Hardware + open source + guarantees (5)](guide/intersection.md)

[Publication checks](guide/versions.md) · Code availability and licensing are tracked separately. Check the cited version before reusing a result.

## Featured questions

- [Why count violations separately from success?](guide/featured.md#arxiv-250303480) · SafeVLA
- [When should a learner give up control?](guide/featured.md#arxiv-201015920) · Recovery RL
- [Why reserve a braking motion inside the plan?](guide/featured.md#arxiv-200201591) · ARMTD
- [Which state stays behind the boundary?](guide/featured.md#arxiv-210414030) · MR-CBF
- [Can the robot change its next foothold in time?](guide/featured.md#arxiv-260607193) · Shield-Loco
- [How does an uncertain payload change a collision check?](guide/featured.md#arxiv-230113308) · ARMOUR

## Research map

![Eight research areas by primary paper count](guide/map.svg)

Primary counts sum to the size of the index. Area guides also include related papers filed in other primary areas.

| Area | Primary | Including related |
| --- | ---: | ---: |
| [01 · Foundations & Surveys](guide/01.md) | 6 | 7 |
| [02 · Foundation Model Safety](guide/02.md) | 8 | 19 |
| [03 · Safe Perception & Understanding](guide/03.md) | 8 | 16 |
| [04 · Safe Robot Learning](guide/04.md) | 17 | 27 |
| [05 · Safe Planning & Decision Making](guide/05.md) | 11 | 20 |
| [06 · Safety-Critical Control & Verification](guide/06.md) | 22 | 43 |
| [07 · Safe Physical Interaction & Deployment](guide/07.md) | 19 | 39 |
| [08 · Safety Evaluation & Benchmarks](guide/08.md) | 9 | 15 |

## Recent additions

Ordered by inclusion date, then first arXiv posting.

- 2026-12-18 · [SayDo: Benchmarking the Safety of Frontier Models from Chat to Closed-Loop Robot Control](https://arxiv.org/abs/2611.30957)
- 2026-12-18 · [ProTrav: Probabilistic Traversability with Elevation Uncertainty Propagation for Risk-aware Off-road Navigation](https://arxiv.org/abs/2610.30839)
- 2026-12-18 · [Tactile Sensing-based Secure and Gentle Grasping of Unknown Objects](https://arxiv.org/abs/2610.12790)
- 2026-12-18 · [Evaluation Metrics for Safe Reinforcement Learning](https://arxiv.org/abs/2609.15315)
- 2026-12-18 · [Safe Task Planning with Long-Term Graph Memory for Embodied Agents](https://arxiv.org/abs/2609.08444)

## Evidence and scope

Paper links are primary evidence for titles, authors and claims. Venue records are separate. Hardware indicates reported physical trials. Open source requires identified implementation licensing. Unlisted fields are unverified. Results reflect the authors’ evaluation and do not constitute deployment approval.

## Rebuild and check

Python 3.10+ with the standard library suffices.

```sh
python tools/build.py
python tools/build.py --check
python tools/check_links.py
python -m unittest discover -s tests
```

Use `python tools/check_links.py --external` for an optional network audit. Edit [the catalog](data/catalog.json) or `web/` templates and rebuild. The site embeds its assets and supports the `/Awesome-Safe-Embodied-AI/` base path.

## Citation

If this index helped you plan a study or find relevant work, please cite the version you used. Cite the original papers for their findings and record the source date for leaderboard results.

Duan, Yue (2026). Awesome Safe Embodied AI (Version 1.1). GitHub. https://github.com/Nommie00/Awesome-Safe-Embodied-AI/tree/v1.1

[Citation metadata](CITATION.cff) · [Download BibTeX](https://nommie00.github.io/Awesome-Safe-Embodied-AI/citation.bib)

```bibtex
@misc{duan2026safeembodiedai,
  author = {Duan, Yue},
  title = {Awesome Safe Embodied {AI}},
  year = {2026},
  version = {1.1},
  howpublished = {GitHub research index},
  url = {https://github.com/Nommie00/Awesome-Safe-Embodied-AI/tree/v1.1}
}
```

Cite the version you consulted. The published bibliography has 69 verified records. Its dates and bylines may differ from the 100 arXiv entries. Third-party material remains subject to its original terms.
