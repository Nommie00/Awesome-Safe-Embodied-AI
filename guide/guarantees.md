# Conditional guarantees

[Index](../README.md) · [Resources](resources.md) · [Review policy](../CONTRIBUTING.md) · [BibTeX](papers.bib)

Title links lead to the original arXiv record. Dates refer to first posting. Omitted attributes remain unverified.

8 unique papers.

Formal statements depend on modeled dynamics, specifications or abstractions. Statistical claims depend on sampling and calibration. Check each scope before comparing methods.

### [Safe Autonomous Environmental Contact for Soft Robots using Control Barrier Functions](https://arxiv.org/abs/2504.14755)

Akua K. Dickson, Juan C. Pacheco Garcia, Meredith L. Anderson, Ran Jing, Sarah Alizadeh-Shabdiz, Audrey X. Wang, Charles DeLorey, Zach J. Patterson, Andrew P. Sabelhaus

arXiv 2025-04-20 · [IEEE RA-L 2025](https://api.crossref.org/works/10.1109/lra.2025.3609669)

Converts force limits into allowable tip positions using a deformation model, then filters feedback with a constrained optimizer.

[Physical interaction](07.md) · [Control & verification](06.md) · soft manipulation · contact force · CBF

Formal · Hardware · Simulation · Multi-segment pneumatic manipulator · [Full Text](https://arxiv.org/html/2504.14755v1)

**Conditions** — The force implication relies on known surface geometry and deformation response, safe initialization and feasible tip-set invariance under the assumed model.

[Reading notes](featured.md) — Can a position constraint bound contact force?

### [Perceive With Confidence: Statistical Safety Assurances for Navigation with Learning-Based Perception](https://arxiv.org/abs/2403.08185)

Zhiting Mei, Anushri Dixit, Meghan Booker, Emily Zhou, Mariko Storey-Matsutani, Allen Z. Ren, Ola Shorinwa, Anirudha Majumdar

arXiv 2024-03-13 · [IJRR 2025](https://api.crossref.org/works/10.1177/02783649251378151)

Calibrates obstacle and completion estimates over environments before handing occupancy information to a planner.

[Perception](03.md) · [Planning](05.md) · [Physical interaction](07.md) · PwC · conformal prediction · occupancy

Statistical · Hardware · Simulation · Indoor quadruped · [Full Text](https://arxiv.org/html/2403.08185v1)

**Conditions** — Statistical obstacle avoidance assumes exchangeable environments, the calibrated perception envelope and a planner safe for that envelope. The study treats static scenes.

### [Robots That Ask For Help: Uncertainty Alignment for Large Language Model Planners](https://arxiv.org/abs/2307.01928)

Allen Z. Ren, Anushri Dixit, Alexandra Bodrova, Sumeet Singh, Stephen Tu, Noah Brown, Peng Xu, Leila Takayama, Fei Xia, Jake Varley, Zhenjia Xu, Dorsa Sadigh, Andy Zeng, Anirudha Majumdar

arXiv 2023-07-04 · [CoRL 2023](https://proceedings.mlr.press/v229/ren23a.html)

Calibrates a set of plausible actions so the robot can request clarification when its instruction admits several readings.

[Planning](05.md) · [Model safety](02.md) · KnowNo · LLM · conformal prediction

Statistical · Hardware · Simulation · PyBullet and physical tabletop tasks · [Project](https://robot-help.github.io/) · [Full Text](https://arxiv.org/html/2307.01928v2)

**Conditions** — Marginal plan success under the paper’s scenario distribution, calibration protocol and correct human disambiguation. Physical execution can still fail.

[Reading notes](featured.md) — When is a question worth asking?

### [Safe Nonlinear Control Using Robust Neural Lyapunov-Barrier Functions](https://arxiv.org/abs/2109.06697)

Charles Dawson, Zengyi Qin, Sicun Gao, Chuchu Fan

arXiv 2021-09-14 · [CoRL 2021](https://proceedings.mlr.press/v164/dawson22a.html)

Learns a joint stability and safety certificate across uncertain dynamics and uses it to constrain feedback.

[Control & verification](06.md) · [Learning](04.md) · rCLBF · neural certificates

Formal · Simulation · Tracking, flight and rendezvous · BSD-3-Clause · [Code](https://github.com/MIT-REALM/neural_clbf)

**Conditions** — The dynamics must be affine in uncertain parameters inside the scenario convex hull. Safety and stability require the certificate inequalities across the relevant domain with feasible feedback. Sampled training loss alone cannot establish those inequalities.

### [Measurement-Robust Control Barrier Functions: Certainty in Safety with Uncertainty in State](https://arxiv.org/abs/2104.14030)

Ryan K. Cosner, Andrew W. Singletary, Andrew J. Taylor, Tamas G. Molnar, Katherine L. Bouman, Aaron D. Ames

arXiv 2021-04-28 · [IROS 2021](https://api.crossref.org/works/10.1109/iros51168.2021.9636584)

Tightens barrier conditions using measurement error bounds so a controller can reason about the true state behind an estimate.

[Control & verification](06.md) · [Perception](03.md) · [Physical interaction](07.md) · MR-CBF · state estimation

Formal · Hardware · Simulation · Segway with stereo vision

**Conditions** — Forward invariance requires a certified initial state, valid estimation error and Lipschitz bounds, modeled dynamics and feasible robust barrier enforcement.

[Reading notes](featured.md) — Which state stays behind the boundary?

### [A predictive safety filter for learning-based control of constrained nonlinear dynamical systems](https://arxiv.org/abs/1812.05506)

Kim P. Wabersich, Melanie N. Zeilinger

arXiv 2018-12-13 · [Automatica 2021](https://api.crossref.org/works/10.1016/j.automatica.2021.109597)

Tests whether a candidate input admits a constrained continuation and updates a fallback policy under model uncertainty.

[Control & verification](06.md) · [Learning](04.md) · predictive safety filter · MPC

Formal · Simulation · Quadrotor in Bullet Physics

**Conditions** — Constraint satisfaction starts from a feasible plan, requires a valid terminal safety policy and depends on the model uncertainty event. Coverage of that event determines confidence.

### [Safe Reinforcement Learning via Shielding](https://arxiv.org/abs/1708.08611)

Mohammed Alshiekh, Roderick Bloem, Ruediger Ehlers, Bettina Könighofer, Scott Niekum, Ufuk Topcu

arXiv 2017-08-29 · [AAAI 2018](https://api.crossref.org/works/10.1609/aaai.v32i1.11797)

Synthesizes a reactive shield that either limits the actions offered to a learner or checks its choice before execution.

[Learning](04.md) · [Control & verification](06.md) · shielding · temporal logic

Formal

**Conditions** — The shield enforces the specified safety property if the abstraction captures environment choices, the initial state is winning and the shield controls the relevant actions.

### [Safety Barrier Certificates for Heterogeneous Multi-Robot Systems](https://arxiv.org/abs/1609.00651)

Li Wang, Aaron Ames, Magnus Egerstedt

arXiv 2016-09-02 · [ACC 2016](https://api.crossref.org/works/10.1109/acc.2016.7526486)

Adjusts nominal controls using pairwise safety constraints that account for different acceleration limits.

[Physical interaction](07.md) · [Control & verification](06.md) · barrier certificates · collision avoidance

Formal · Hardware · Simulation · Magellan Pro and three Khepera III robots

**Conditions** — Collision avoidance requires initial membership in the safe set, valid acceleration limits and simultaneous enforcement of the pairwise barrier constraints under the modeled dynamics.
