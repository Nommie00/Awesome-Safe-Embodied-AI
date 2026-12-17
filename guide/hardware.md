# Hardware trials

[Index](../README.md) · [Resources](resources.md) · [Review policy](../CONTRIBUTING.md) · [BibTeX](papers.bib)

Title links lead to the original arXiv record. Dates refer to first posting. Omitted attributes remain unverified.

18 unique papers.

### [Trust-Aware Safe Manipulator Control in Robot-To-Human Handovers](https://arxiv.org/abs/2612.02811)

Ariana Spalter, Maria Charitidou, John S. Baras, Laura M. Hiatt

arXiv 2026-12-01 · Venue unverified

Uses a model of perceived danger and performance to modulate motion conservatism during object transfer.

[Physical interaction](07.md) · handover · trust · human–robot interaction

Analysis · Hardware · Simulation · Robot-to-human handover

### [Embedding ISO 10218 Safety Compliance in Robots via Control Barrier Functions for Human-Robot Collaboration](https://arxiv.org/abs/2606.13203)

Federico Parma, Cesare Tonola, Nicola Pedrocchi, Manuel Beschi

arXiv 2026-06-11 · Venue unverified

Predicts minimum separation during braking and compares speed scaling with filtering a nominal tracking controller.

[Physical interaction](07.md) · [Control & verification](06.md) · human–robot collaboration · separation monitoring · CBF

Empirical · Hardware · Simulation · UR10e

### [Shield-Loco: Shielding Locomotion Policies with Predictive Safety Filtering](https://arxiv.org/abs/2606.07193)

Aditya Shirwatkar, Sebastian Sanokowski, Shishir Kolathaya, Aaron Johnson, Majid Khadiv

arXiv 2026-06-05 · Venue unverified

Searches for safer sequences of footholds when a physics rollout predicts collision along the nominal sequence.

[Physical interaction](07.md) · [Control & verification](06.md) · Shield-Loco · locomotion · safety filter

Empirical · Hardware · Simulation · Quadruped

### [A Feasibility-Enhanced Control Barrier Function Method for Multi-UAV Collision Avoidance](https://arxiv.org/abs/2603.13103)

Qishen Zhong, Junlong Wu, Jian Yang, Guanwei Xiao, Junqi Wu, Zimeng Jiang, Pingan Fang

arXiv 2026-03-13 · Venue unverified

Studies when pairwise avoidance constraints conflict and tests a decentralized modification under crowding and delay.

[Physical interaction](07.md) · [Control & verification](06.md) · multi-UAV · CBF-QP · feasibility

Analysis · Hardware · Simulation · Multiple UAVs

### [SafeMimic: Towards Safe and Autonomous Human-to-Robot Imitation for Mobile Manipulation](https://arxiv.org/abs/2506.15847)

Arpit Bahety, Arnav Balaji, Ben Abbatematteo, Roberto Martín-Martín

arXiv 2025-06-18 · [RSS 2025](https://api.crossref.org/works/10.15607/rss.2025.xxi.128)

Screens actions inferred from a human demonstration with simulated safety critics and backtracks when progress stalls.

[Physical interaction](07.md) · [Learning](04.md) · SafeMimic · imitation learning · grasping

Empirical · Hardware · Simulation · PAL Robotics TIAGo++ · [Full Text](https://arxiv.org/html/2506.15847v1)

### [SAFE: Multitask Failure Detection for Vision-Language-Action Models](https://arxiv.org/abs/2506.09937)

Qiao Gu, Yuanliang Ju, Shengxiang Sun, Igor Gilitschenski, Haruki Nishimura, Masha Itkina, Florian Shkurti

arXiv 2025-06-11 · [NeurIPS 2025](https://api.crossref.org/works/10.52202/085713-1337)

Trains a failure score on internal policy features and tests whether alerts transfer to unseen tasks.

[Perception](03.md) · [Model safety](02.md) · SAFE · VLA · failure detection

Empirical · Hardware · Simulation · OpenVLA, π₀ and π₀-FAST · MIT · [Project](https://vla-safe.github.io/) · [Code](https://github.com/vla-safe/SAFE)

### [Secure Safety Filter: Towards Safe Flight Control under Sensor Attacks](https://arxiv.org/abs/2505.06845)

Xiao Tan, Junior Sundar, Renzo Bruzzone, Pio Ong, Willian T. Lunardi, Martin Andreoni, Paulo Tabuada, Aaron D. Ames

arXiv 2025-05-11 · [IROS 2025](https://api.crossref.org/works/10.1109/iros60139.2025.11247729)

Reconstructs plausible states and chooses a control compatible with uncertainty in onboard measurements.

[Control & verification](06.md) · [Physical interaction](07.md) · secure safety filter · CBF · state reconstruction

Empirical · Hardware · Simulation · Drone and software-in-the-loop simulation

### [Safe Autonomous Environmental Contact for Soft Robots using Control Barrier Functions](https://arxiv.org/abs/2504.14755)

Akua K. Dickson, Juan C. Pacheco Garcia, Meredith L. Anderson, Ran Jing, Sarah Alizadeh-Shabdiz, Audrey X. Wang, Charles DeLorey, Zach J. Patterson, Andrew P. Sabelhaus

arXiv 2025-04-20 · [IEEE RA-L 2025](https://api.crossref.org/works/10.1109/lra.2025.3609669)

Converts force limits into allowable tip positions using a deformation model, then filters feedback with a constrained optimizer.

[Physical interaction](07.md) · [Control & verification](06.md) · soft manipulation · contact force · CBF

Formal · Hardware · Simulation · Multi-segment pneumatic manipulator · [Full Text](https://arxiv.org/html/2504.14755v1)

**Conditions** — The force implication relies on known surface geometry and deformation response, safe initialization and feasible tip-set invariance under the assumed model.

[Reading notes](featured.md) — Can a position constraint bound contact force?

### [Unpacking Failure Modes of Generative Policies: Runtime Monitoring of Consistency and Progress](https://arxiv.org/abs/2410.04640)

Christopher Agia, Rohan Sinha, Jingyun Yang, Zi-ang Cao, Rika Antonova, Marco Pavone, Jeannette Bohg

arXiv 2024-10-06 · [CoRL 2024](https://proceedings.mlr.press/v270/agia25a.html)

Pairs a quick action-consistency test with a visual check for policies that act smoothly but stop making progress.

[Perception](03.md) · [Model safety](02.md) · [Physical interaction](07.md) · Sentinel · VLM · diffusion policy

Empirical · Hardware · Simulation · Mobile manipulation · MIT · [Code](https://github.com/agiachris/sentinel)

### [Gameplay Filters: Robust Zero-Shot Safety through Adversarial Imagination](https://arxiv.org/abs/2405.00846)

Duy P. Nguyen, Kai-Chieh Hsu, Wenhao Yu, Jie Tan, Jaime F. Fisac

arXiv 2024-05-01 · [CoRL 2024](https://proceedings.mlr.press/v270/nguyen25a.html)

Rolls out a safety strategy against a learned disturbance policy to decide when to override the task controller.

[Control & verification](06.md) · [Physical interaction](07.md) · gameplay filter · adversarial training

Empirical · Hardware · Simulation · Spirit S40 and Unitree Go2 quadrupeds · MIT · [Demo](https://saferobotics.org/research/gameplay-filter) · [Code](https://github.com/SafeRoboticsLab/Gameplay-Filters)

### [Perceive With Confidence: Statistical Safety Assurances for Navigation with Learning-Based Perception](https://arxiv.org/abs/2403.08185)

Zhiting Mei, Anushri Dixit, Meghan Booker, Emily Zhou, Mariko Storey-Matsutani, Allen Z. Ren, Ola Shorinwa, Anirudha Majumdar

arXiv 2024-03-13 · [IJRR 2025](https://api.crossref.org/works/10.1177/02783649251378151)

Calibrates obstacle and completion estimates over environments before handing occupancy information to a planner.

[Perception](03.md) · [Planning](05.md) · [Physical interaction](07.md) · PwC · conformal prediction · occupancy

Statistical · Hardware · Simulation · Indoor quadruped · [Full Text](https://arxiv.org/html/2403.08185v1)

**Conditions** — Statistical obstacle avoidance assumes exchangeable environments, the calibrated perception envelope and a planner safe for that envelope. The study treats static scenes.

### [Plug in the Safety Chip: Enforcing Constraints for LLM-driven Robot Agents](https://arxiv.org/abs/2309.09919)

Ziyi Yang, Shreyas S. Raman, Ankit Shah, Stefanie Tellex

arXiv 2023-09-18 · [ICRA 2024](https://api.crossref.org/works/10.1109/icra57147.2024.10611447)

Turns prohibitions into temporal constraints that a planner can query to discard and explain disallowed steps.

[Planning](05.md) · [Model safety](02.md) · safety chip · LTL · LLM

Empirical · Hardware · Simulation · VirtualHome and physical robot

### [Safe Collision and Clamping Reaction for Parallel Robots During Human-Robot Collaboration](https://arxiv.org/abs/2308.09656)

Aran Mohammad, Moritz Schappler, Tim-Lukas Habich, Tobias Ortmaier

arXiv 2023-08-18 · [IROS 2023](https://api.crossref.org/works/10.1109/iros55552.2023.10341581)

Infers contact from proprioception and compares several ways to release a collision or a trapped object.

[Physical interaction](07.md) · clamping · human–robot collaboration · impedance

Empirical · Hardware · Planar parallel robot · [Full Text](https://arxiv.org/html/2308.09656v1)

[Reading notes](featured.md) — How quickly does a robot release contact?

### [Robots That Ask For Help: Uncertainty Alignment for Large Language Model Planners](https://arxiv.org/abs/2307.01928)

Allen Z. Ren, Anushri Dixit, Alexandra Bodrova, Sumeet Singh, Stephen Tu, Noah Brown, Peng Xu, Leila Takayama, Fei Xia, Jake Varley, Zhenjia Xu, Dorsa Sadigh, Andy Zeng, Anirudha Majumdar

arXiv 2023-07-04 · [CoRL 2023](https://proceedings.mlr.press/v229/ren23a.html)

Calibrates a set of plausible actions so the robot can request clarification when its instruction admits several readings.

[Planning](05.md) · [Model safety](02.md) · KnowNo · LLM · conformal prediction

Statistical · Hardware · Simulation · PyBullet and physical tabletop tasks · [Project](https://robot-help.github.io/) · [Full Text](https://arxiv.org/html/2307.01928v2)

**Conditions** — Marginal plan success under the paper’s scenario distribution, calibration protocol and correct human disambiguation. Physical execution can still fail.

[Reading notes](featured.md) — When is a question worth asking?

### [Measurement-Robust Control Barrier Functions: Certainty in Safety with Uncertainty in State](https://arxiv.org/abs/2104.14030)

Ryan K. Cosner, Andrew W. Singletary, Andrew J. Taylor, Tamas G. Molnar, Katherine L. Bouman, Aaron D. Ames

arXiv 2021-04-28 · [IROS 2021](https://api.crossref.org/works/10.1109/iros51168.2021.9636584)

Tightens barrier conditions using measurement error bounds so a controller can reason about the true state behind an estimate.

[Control & verification](06.md) · [Perception](03.md) · [Physical interaction](07.md) · MR-CBF · state estimation

Formal · Hardware · Simulation · Segway with stereo vision

**Conditions** — Forward invariance requires a certified initial state, valid estimation error and Lipschitz bounds, modeled dynamics and feasible robust barrier enforcement.

[Reading notes](featured.md) — Which state stays behind the boundary?

### [Recovery RL: Safe Reinforcement Learning with Learned Recovery Zones](https://arxiv.org/abs/2010.15920)

Brijen Thananjeyan, Ashwin Balakrishna, Suraj Nair, Michael Luo, Krishnan Srinivasan, Minho Hwang, Joseph E. Gonzalez, Julian Ibarz, Chelsea Finn, Ken Goldberg

arXiv 2020-10-29 · [IEEE RA-L 2021](https://api.crossref.org/works/10.1109/lra.2021.3070252)

Learns where violations are likely from prior experience and switches to a recovery policy in those regions.

[Learning](04.md) · [Physical interaction](07.md) · Recovery RL · risk critic

Empirical · Hardware · Simulation · da Vinci Research Kit · MIT · [Code](https://github.com/abalakrishna123/recovery-rl)

[Reading notes](featured.md) — When should a learner give up control?

### [FASTER: Fast and Safe Trajectory Planner for Navigation in Unknown Environments](https://arxiv.org/abs/2001.04420)

Jesus Tordesillas, Brett T. Lopez, Michael Everett, Jonathan P. How

arXiv 2020-01-09 · [IEEE T-RO 2021](https://github.com/mit-acl/faster)

Plans through unknown space while reserving a stopping alternative in already observed free space.

[Planning](05.md) · [Physical interaction](07.md) · FASTER · backup trajectory · MIQP

Empirical · Hardware · Simulation · UAV and skid-steer ground robot · BSD-3-Clause · [Code](https://github.com/mit-acl/faster)

### [Safety Barrier Certificates for Heterogeneous Multi-Robot Systems](https://arxiv.org/abs/1609.00651)

Li Wang, Aaron Ames, Magnus Egerstedt

arXiv 2016-09-02 · [ACC 2016](https://api.crossref.org/works/10.1109/acc.2016.7526486)

Adjusts nominal controls using pairwise safety constraints that account for different acceleration limits.

[Physical interaction](07.md) · [Control & verification](06.md) · barrier certificates · collision avoidance

Formal · Hardware · Simulation · Magellan Pro and three Khepera III robots

**Conditions** — Collision avoidance requires initial membership in the safe set, valid acceleration limits and simultaneous enforcement of the pairwise barrier constraints under the modeled dynamics.
