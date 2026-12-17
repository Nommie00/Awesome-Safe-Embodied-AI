# Awesome Safe Embodied AI

**From Foundation Models to Safe Physical Interaction**

Local preview v0.2 · Yue Duan (@Nommie00) · Reviewed 2026-12-18

Explore **100 unique papers** across **8 areas** and **25 resources**. The emphasis is physical safety, robot learning and safety-critical control. The index also follows hazards from language and vision models into planning and physical execution.

[Offline website](docs/index.html) · [中文导读](guide/zh.md) · [Resource index](guide/resources.md) · [arXiv BibTeX](guide/papers.bib) · [Published BibTeX](guide/published.bib) · [Contributing](CONTRIBUTING.md)

Open `docs/index.html` directly in a browser after downloading the project. Search, filters and notes work offline. External papers and projects need a connection.

## Reading paths

[Reading notes (16)](guide/featured.md) · [Hardware trials (41)](guide/hardware.md) · [Open source (24)](guide/open-source.md) · [Conditional guarantees (17)](guide/guarantees.md) · [Hardware + open source + guarantees (5)](guide/intersection.md)

## Featured questions

- **Why count violations separately from success?** [SafeVLA: Towards Safety Alignment of Vision-Language-Action Model via Constrained Learning](https://arxiv.org/abs/2503.03480)
- **Can a safe map corridor still lead to a collision?** [Splat-Nav: Safe Real-Time Robot Navigation in Gaussian Splatting Maps](https://arxiv.org/abs/2403.02751)
- **Can a safety filter work while its map is still growing?** [SAFER-Splat: A Control Barrier Function for Safe Navigation with Online Gaussian Splatting Maps](https://arxiv.org/abs/2409.09868)
- **Which state stays behind the boundary?** [Measurement-Robust Control Barrier Functions: Certainty in Safety with Uncertainty in State](https://arxiv.org/abs/2104.14030)
- **Which task should yield when a robot arm approaches a limit?** [Safe, Task-Consistent Manipulation with Operational Space Control Barrier Functions](https://arxiv.org/abs/2503.06736)
- **How often is a completed manipulation unsafe?** [SafeVLA-Bench: A Benchmark for the Success-Safety Gap in Vision-Language-Action Models](https://arxiv.org/abs/2606.00773)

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

Yue Duan (2026). Awesome Safe Embodied AI. Version 0.2, local research index. Snapshot 2026-12-18.

Cite the version you consulted. The published bibliography has 69 verified records. Its dates and bylines may differ from the 100 arXiv entries. This preview grants no project license.
