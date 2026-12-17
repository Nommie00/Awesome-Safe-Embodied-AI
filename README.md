# Awesome Safe Embodied AI

**From Foundation Models to Safe Physical Interaction**

Local preview v0.1 · Yue Duan (@Nommie00) · Reviewed 2026-12-18

Explore **49 unique papers** across **8 areas** and **14 resources**. The emphasis is physical safety, robot learning and safety-critical control. The index also follows hazards from language and vision models into planning and physical execution.

[Offline website](docs/index.html) · [中文导读](guide/zh.md) · [Resource index](guide/resources.md) · [BibTeX](guide/papers.bib) · [Contributing](CONTRIBUTING.md)

Open `docs/index.html` directly in a browser after downloading the project. Search, filters and notes work offline. External papers and projects need a connection.

## Reading paths

[Reading notes (7)](guide/featured.md) · [Hardware trials (18)](guide/hardware.md) · [Open source (11)](guide/open-source.md) · [Conditional guarantees (8)](guide/guarantees.md)

## Featured questions

- **Can a position constraint bound contact force?** [Safe Autonomous Environmental Contact for Soft Robots using Control Barrier Functions](https://arxiv.org/abs/2504.14755)
- **Why count violations separately from success?** [SafeVLA: Towards Safety Alignment of Vision-Language-Action Model via Constrained Learning](https://arxiv.org/abs/2503.03480)
- **How quickly does a robot release contact?** [Safe Collision and Clamping Reaction for Parallel Robots During Human-Robot Collaboration](https://arxiv.org/abs/2308.09656)
- **When is a question worth asking?** [Robots That Ask For Help: Uncertainty Alignment for Large Language Model Planners](https://arxiv.org/abs/2307.01928)
- **Which state stays behind the boundary?** [Measurement-Robust Control Barrier Functions: Certainty in Safety with Uncertainty in State](https://arxiv.org/abs/2104.14030)
- **What can a learned reachable tube miss?** [DeepReach: A Deep Learning Approach to High-Dimensional Reachability](https://arxiv.org/abs/2011.02082)
- **When should a learner give up control?** [Recovery RL: Safe Reinforcement Learning with Learned Recovery Zones](https://arxiv.org/abs/2010.15920)

## Research map

![Eight research areas by primary paper count](guide/map.svg)

Primary counts sum to the size of the index. Area guides also include related papers filed in other primary areas.

| Area | Primary | Including related |
| --- | ---: | ---: |
| [01 · Foundations & Surveys](guide/01.md) | 4 | 5 |
| [02 · Foundation Model Safety](guide/02.md) | 4 | 10 |
| [03 · Safe Perception & Understanding](guide/03.md) | 4 | 6 |
| [04 · Safe Robot Learning](guide/04.md) | 7 | 12 |
| [05 · Safe Planning & Decision Making](guide/05.md) | 5 | 9 |
| [06 · Safety-Critical Control & Verification](guide/06.md) | 11 | 21 |
| [07 · Safe Physical Interaction & Deployment](guide/07.md) | 8 | 19 |
| [08 · Safety Evaluation & Benchmarks](guide/08.md) | 6 | 9 |

## Recent additions

Ordered by inclusion date, then first arXiv posting.

- 2026-12-17 · [Trust-Aware Safe Manipulator Control in Robot-To-Human Handovers](https://arxiv.org/abs/2612.02811)
- 2026-12-17 · [EgoSafetyBench: A Diagnostic Egocentric Video Benchmark for Evaluating Embodied VLMs as Runtime Safety Guards](https://arxiv.org/abs/2607.00218)
- 2026-12-17 · [Embedding ISO 10218 Safety Compliance in Robots via Control Barrier Functions for Human-Robot Collaboration](https://arxiv.org/abs/2606.13203)
- 2026-12-17 · [Shield-Loco: Shielding Locomotion Policies with Predictive Safety Filtering](https://arxiv.org/abs/2606.07193)
- 2026-12-17 · [SafeManip: A Property-Driven Benchmark for Temporal Safety Evaluation in Robotic Manipulation](https://arxiv.org/abs/2605.12386)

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

Yue Duan (2026). Awesome Safe Embodied AI. Version 0.1, local research index. Snapshot 2026-12-18.

Cite the original papers for scientific claims. The BibTeX file cites arXiv versions. This preview grants no project license.
