# Hardware trials

[Index](../README.md) · [Resources](resources.md) · [Review policy](../CONTRIBUTING.md) · [arXiv BibTeX](papers.bib) · [Published BibTeX](published.bib)

Title links lead to the original arXiv record. Dates refer to first posting. Omitted attributes remain unverified.

41 unique papers.

### [Trust-Aware Safe Manipulator Control in Robot-To-Human Handovers](https://arxiv.org/abs/2612.02811)

Ariana Spalter, Maria Charitidou, John S. Baras, Laura M. Hiatt

arXiv 2026-12-01 · Venue unverified

Uses a model of perceived danger and performance to modulate motion conservatism during object transfer.

[Physical interaction](07.md) · handover · trust · human–robot interaction · HRI

Human interaction · Human interaction · Action filtering · Formal · Hardware · Simulation · Two Kinova3 arms, one teleoperated · [Full Text](https://arxiv.org/html/2612.02811v1)

**Evidence** — Theorem 2, equations 21–22, Figure 1b and Table I (v1)

**Conditions** — Theorem 2 requires initialization in the inner set of Eq. 22, the low-level tracking bound, the specified trust weights, continuous QP feasibility and the barrier gradient bound. Human motion must permit that feasibility.

[Version review](versions.md#arxiv-261202811)

[Reading notes](featured.md#arxiv-261202811) — Whose trust changed during the handover?

### [ProTrav: Probabilistic Traversability with Elevation Uncertainty Propagation for Risk-aware Off-road Navigation](https://arxiv.org/abs/2610.30839)

Chuanlin Zuo, Miloš Prágr, Arun Kumar Singh, Mohammad Loni, Reza Ghabcheloo

arXiv 2026-10-22 · Venue unverified

Propagates uncertain terrain elevation into a distribution over traversal cost and penalizes uncertain routes in sampling-based control.

[Perception](03.md) · [Planning](05.md) · ProTrav · terrain uncertainty · MPPI

Navigation · Predictive control · Uncertainty · Motion planning · Empirical · Hardware · Simulation · Off-road robot

**Evidence** — Abstract

### [Tactile Sensing-based Secure and Gentle Grasping of Unknown Objects](https://arxiv.org/abs/2610.12790)

Feng Han

arXiv 2026-10-08 · Venue unverified

Uses uncertainty in tactile contact estimates to constrain grasp adjustments when too little force risks slip and too much risks damage.

[Physical interaction](07.md) · [Control & verification](06.md) · tactile sensing · MPC · grasping

Manipulation · Predictive control · Contact control · Contact response · Analysis · Hardware · AgileX Piper with a tactile gripper

**Evidence** — Theorem 1 and experimental setup, Figure 5 (v1)

### [Safe Task Planning with Long-Term Graph Memory for Embodied Agents](https://arxiv.org/abs/2609.08444)

Siyuan Li, Taiyan Lang, Aoqi Yan, Jia Yu, Feifan Liu, Yihan Du, Yu Zheng, Xun Wang, Peng Liu

arXiv 2026-09-08 · CoRL 2026 · reported by authors

Maintains a graph of observed object relations so a planner can reconsider risky actions even when the relevant object has left view.

[Model safety](02.md) · [Planning](05.md) · SafeMem · graph memory · LLM · VLM

Semantic safety · Foundation models · Task planning · Rules and task planning · Empirical · Hardware · IS-Bench and Franka Panda

**Evidence** — Section 5.4 and Appendix B.2.2 (v1)

### [X-Safe: Embodiment-Agnostic Safeguarding for Robot Arm Manipulation Policies via Action Masking](https://arxiv.org/abs/2606.22278)

Alex Beaudin, Hanna Krasowski, Kartik Nagpal, Sanjit A. Seshia, Murat Arcak, Negar Mehr

arXiv 2026-06-21 · Venue unverified

Restricts the policy distribution to locally screened configuration-space regions and compares how the restriction affects three policies.

[Physical interaction](07.md) · [Control & verification](06.md) · X-Safe · action masking · collision avoidance

Manipulation · Runtime monitoring · Action filtering · Analysis · Hardware · Simulation · Franka Panda and UFactory xArm7

**Evidence** — Propositions 1–2 and Sections V-A and V-B, Table II (v2)

### [Embedding ISO 10218 Safety Compliance in Robots via Control Barrier Functions for Human-Robot Collaboration](https://arxiv.org/abs/2606.13203)

Federico Parma, Cesare Tonola, Nicola Pedrocchi, Manuel Beschi

arXiv 2026-06-11 · Venue unverified

Predicts minimum separation during braking and compares speed scaling with filtering a nominal tracking controller.

[Physical interaction](07.md) · [Control & verification](06.md) · human–robot collaboration · separation monitoring · CBF · HRC · HRI

Human interaction · Barrier functions · Human interaction · Action filtering · Empirical · Hardware · Simulation · UR10e with ZED 2 and Inxpect X-300 · [Full Text](https://arxiv.org/html/2606.13203v1)

**Evidence** — Sections V-A, V-C–D and Figure 4 (v1)

[Version review](versions.md#arxiv-260613203)

[Reading notes](featured.md#arxiv-260613203) — Did the robot maintain separation while braking?

### [Shield-Loco: Shielding Locomotion Policies with Predictive Safety Filtering](https://arxiv.org/abs/2606.07193)

Aditya Shirwatkar, Sebastian Sanokowski, Shishir Kolathaya, Aaron Johnson, Majid Khadiv

arXiv 2026-06-05 · Venue unverified

Searches for safer sequences of footholds when a physics rollout predicts collision along the nominal sequence.

[Physical interaction](07.md) · [Control & verification](06.md) · Shield-Loco · locomotion · safety filter

Locomotion · Runtime monitoring · Action filtering · Empirical · Hardware · Simulation · Unitree Go2 and MuJoCo · BSD-3-Clause · [Full Text](https://arxiv.org/html/2606.07193v1) · [Code](https://github.com/Atarilab/ShieldLoco)

**Evidence** — Sections 4.1–4.2, Figure 5 and Section 5 (v1)

[Version review](versions.md#arxiv-260607193)

[Reading notes](featured.md#arxiv-260607193) — Can the robot change its next foothold in time?

### [A Feasibility-Enhanced Control Barrier Function Method for Multi-UAV Collision Avoidance](https://arxiv.org/abs/2603.13103)

Qishen Zhong, Junlong Wu, Jian Yang, Guanwei Xiao, Junqi Wu, Zimeng Jiang, Pingan Fang

arXiv 2026-03-13 · Venue unverified

Studies when pairwise avoidance constraints conflict and tests a decentralized modification under crowding and delay.

[Physical interaction](07.md) · [Control & verification](06.md) · multi-UAV · CBF-QP · feasibility

Navigation · Barrier functions · Action filtering · Analysis · Hardware · Simulation · Crazyswarm with NOKOV tracking, 4–8 UAVs · [Full Text](https://arxiv.org/html/2603.13103v1)

**Evidence** — Theorem 1 and Sections IV-D–E (v1)

**Evidence limits** — The sign condition concerns internal constraint compatibility. Input limits and estimation error still matter. The delay sweep is simulated.

[Version review](versions.md#arxiv-260313103)

### [Deep Learning-based Robust Autonomous Navigation of Aerial Robots in Dense Forests](https://arxiv.org/abs/2512.17553)

Guglielmo Del Col, Väinö Karjalainen, Teemu Hakala, Yibo Zhang, Eija Honkavaara

arXiv 2025-12-19 · Venue unverified

Tests a learned navigation system in forests with different vegetation densities and reports where clutter still interrupts flights.

[Physical interaction](07.md) · [Perception](03.md) · aerial navigation · obstacle avoidance

Navigation · Motion planning · Motion planning · Empirical · Hardware · Custom quadrotor

**Evidence** — Abstract

### [SafeMimic: Towards Safe and Autonomous Human-to-Robot Imitation for Mobile Manipulation](https://arxiv.org/abs/2506.15847)

Arpit Bahety, Arnav Balaji, Ben Abbatematteo, Roberto Martín-Martín

arXiv 2025-06-18 · [RSS 2025](https://doi.org/10.15607/rss.2025.xxi.128)

Screens actions inferred from a human demonstration with simulated safety critics and backtracks when progress stalls.

[Physical interaction](07.md) · [Learning](04.md) · SafeMimic · imitation learning · grasping

Manipulation · Policy learning · Contact control · Action filtering · Empirical · Hardware · Simulation · PAL Robotics TIAGo++ · [Full Text](https://arxiv.org/html/2506.15847v1)

**Evidence** — TIAGo++ experimental setup (v1)

Published 2025 · [Robotics: Science and Systems XXI](https://doi.org/10.15607/rss.2025.xxi.128)

### [SAFE: Multitask Failure Detection for Vision-Language-Action Models](https://arxiv.org/abs/2506.09937)

Qiao Gu, Yuanliang Ju, Shengxiang Sun, Igor Gilitschenski, Haruki Nishimura, Masha Itkina, Florian Shkurti

arXiv 2025-06-11 · [NeurIPS 2025](https://doi.org/10.52202/085713-1337)

Trains a failure score on internal policy features and tests whether alerts transfer to unseen tasks.

[Perception](03.md) · [Model safety](02.md) · SAFE · VLA · failure detection

Manipulation · Foundation models · Runtime monitoring · Failure detection · Empirical · Hardware · Simulation · Real Franka and WidowX, LIBERO and SimplerEnv · MIT · [Project](https://vla-safe.github.io/) · [Code](https://github.com/vla-safe/SAFE) · [Full Text](https://arxiv.org/html/2506.09937v2)

**Evidence** — Sections 4.3 and 5.1, Table 5 (v2)

Published 2025 · [Advances in Neural Information Processing Systems 38](https://doi.org/10.52202/085713-1337)

[Reading notes](featured.md#arxiv-250609937) — Can a failure alarm stop a dangerous action?

### [Proactive Hierarchical Control Barrier Function-Based Safety Prioritization in Close Human-Robot Interaction Scenarios](https://arxiv.org/abs/2505.16055)

Patanjali Maithani, Aliasghar Arab, Farshad Khorrami, Prashanth Krishnamurthy

arXiv 2025-05-21 · Venue unverified

Uses human body tracking to prioritize barrier constraints when a robot cannot maintain all requested separation margins simultaneously.

[Physical interaction](07.md) · [Control & verification](06.md) · HRI · HRC · CBF · pose estimation · human–robot collaboration

Human interaction · Barrier functions · Human interaction · Action filtering · Empirical · Hardware · Franka Research 3 and ZED2i

**Evidence** — Hardware setup and Figure 6

### [Secure Safety Filter: Towards Safe Flight Control under Sensor Attacks](https://arxiv.org/abs/2505.06845)

Xiao Tan, Junior Sundar, Renzo Bruzzone, Pio Ong, Willian T. Lunardi, Martin Andreoni, Paulo Tabuada, Aaron D. Ames

arXiv 2025-05-11 · [IROS 2025](https://doi.org/10.1109/iros60139.2025.11247729)

Reconstructs plausible states and chooses a control compatible with uncertainty in onboard measurements.

[Control & verification](06.md) · [Physical interaction](07.md) · secure safety filter · CBF · state reconstruction

Control design · Barrier functions · Uncertainty · Runtime monitoring · Action filtering · Empirical · Hardware · Simulation · Holybro X500 quadrotor and software-in-the-loop simulation · [Full Text](https://arxiv.org/html/2505.06845v1)

**Evidence** — Sections V-A–B, Figure 6 (v1)

Published 2025 · [2025 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)](https://doi.org/10.1109/iros60139.2025.11247729)

### [Safe Autonomous Environmental Contact for Soft Robots using Control Barrier Functions](https://arxiv.org/abs/2504.14755)

Akua K. Dickson, Juan C. Pacheco Garcia, Meredith L. Anderson, Ran Jing, Sarah Alizadeh-Shabdiz, Audrey X. Wang, Charles DeLorey, Zach J. Patterson, Andrew P. Sabelhaus

arXiv 2025-04-20 · [IEEE RA-L 2025](https://doi.org/10.1109/lra.2025.3609669)

Converts force limits into allowable tip positions using a deformation model, then filters feedback with a constrained optimizer.

[Physical interaction](07.md) · [Control & verification](06.md) · soft manipulation · contact force · CBF

Manipulation · Barrier functions · Contact control · Action filtering · Formal · Hardware · Simulation · Multi-segment pneumatic manipulator · [Full Text](https://arxiv.org/html/2504.14755v1)

**Evidence** — Sections III and V–VII, Figure 2 (v1)

Published 2025 · [IEEE Robotics and Automation Letters](https://doi.org/10.1109/lra.2025.3609669)

**Conditions** — The force implication relies on known surface geometry and deformation response, safe initialization and feasible tip-set invariance under the assumed model.

[Reading notes](featured.md#arxiv-250414755) — Can a position constraint bound contact force?

### [Safety Aware Task Planning via Large Language Models in Robotics](https://arxiv.org/abs/2503.15707)

Azal Ahmad Khan, Michael Andrev, Muhammad Ali Murtaza, Sergio Aguilera, Rui Zhang, Jie Ding, Seth Hutchinson, Ali Anwar

arXiv 2025-03-19 · [IROS 2025](https://doi.org/10.1109/iros60139.2025.11246041)

Introduces feedback at several stages of language-based task planning and links high-level revisions to barrier-based execution checks.

[Model safety](02.md) · [Planning](05.md) · [Control & verification](06.md) · SAFER · LLM · CBF · HRI

Semantic safety · Barrier functions · Foundation models · Human interaction · Task planning · Rules and task planning · Empirical · Hardware · Two robot arms and a human

**Evidence** — Hardware experiment with two robot arms and a human

Published 2025 · [2025 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)](https://doi.org/10.1109/iros60139.2025.11246041)

### [LTLCodeGen: Code Generation of Syntactically Correct Temporal Logic for Robot Task Planning](https://arxiv.org/abs/2503.07902)

Behrad Rabiei, Mahesh Kumar A.R., Zhirui Dai, Surya L.S.R. Pilla, Qiyue Dong, Nikolay Atanasov

arXiv 2025-03-10 · [IROS 2025](https://doi.org/10.1109/iros60139.2025.11246351)

Generates temporal logic through code and grounds it in a semantic map to plan paths from spoken instructions. Correct syntax leaves interpretation errors possible.

[Planning](05.md) · [Model safety](02.md) · LTLCodeGen · temporal logic · LLM

Navigation · Foundation models · Temporal logic · Rules and task planning · Empirical · Hardware · Simulation · Mobile robot · [Full Text](https://arxiv.org/html/2503.07902v2)

**Evidence** — Section V-C (v2)

Published 2025 · [2025 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)](https://doi.org/10.1109/iros60139.2025.11246351)

### [Safe, Task-Consistent Manipulation with Operational Space Control Barrier Functions](https://arxiv.org/abs/2503.06736)

Daniel Morton, Marco Pavone

arXiv 2025-03-09 · [IROS 2025](https://doi.org/10.1109/iros60139.2025.11246389)

Preserves the priorities of an operational-space controller while imposing limits on workspace, arm geometry and singularities.

[Physical interaction](07.md) · [Control & verification](06.md) · OSCBF · CBF · operational space

Manipulation · Barrier functions · Contact control · Action filtering · Empirical · Hardware · Simulation · Franka Emika Panda · MIT · [Project](https://stanfordasl.github.io/oscbf/) · [Code](https://github.com/StanfordASL/oscbf) · [Full Text](https://arxiv.org/html/2503.06736v3)

**Evidence** — Hardware evaluation and Figure 6B (v3)

Published 2025 · [2025 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)](https://doi.org/10.1109/iros60139.2025.11246389)

[Reading notes](featured.md#arxiv-250306736) — Which task should yield when a robot arm approaches a limit?

### [Unpacking Failure Modes of Generative Policies: Runtime Monitoring of Consistency and Progress](https://arxiv.org/abs/2410.04640)

Christopher Agia, Rohan Sinha, Jingyun Yang, Zi-ang Cao, Rika Antonova, Marco Pavone, Jeannette Bohg

arXiv 2024-10-06 · [CoRL 2024](https://proceedings.mlr.press/v270/agia25a.html)

Pairs a quick action-consistency test with a visual check for policies that act smoothly but stop making progress.

[Perception](03.md) · [Model safety](02.md) · [Physical interaction](07.md) · Sentinel · VLM · diffusion policy

Manipulation · Foundation models · Failure detection · Empirical · Hardware · Simulation · Kinova Gen3 on a mobile base with a ZED 2 · MIT · [Code](https://github.com/agiachris/sentinel) · [Full Text](https://arxiv.org/html/2410.04640v2)

**Evidence** — Sections 4–6 and Appendix B.1.2 (v2)

Published 2025 · [Conference on Robot Learning](https://proceedings.mlr.press/v270/agia25a.html)

### [SAFER-Splat: A Control Barrier Function for Safe Navigation with Online Gaussian Splatting Maps](https://arxiv.org/abs/2409.09868)

Timothy Chen, Aiden Swann, Javier Yu, Ola Shorinwa, Riku Murai, Monroe Kennedy III, Mac Schwager

arXiv 2024-09-15 · [ICRA 2025](https://doi.org/10.1109/icra55743.2025.11128723)

Updates barrier constraints as onboard mapping adds scene geometry and evaluates whether the filtered motion maintains obstacle clearance.

[Control & verification](06.md) · [Perception](03.md) · [Physical interaction](07.md) · SAFER-Splat · CBF · Gaussian splatting

Navigation · Barrier functions · Motion planning · Runtime monitoring · Action filtering · Analysis · Hardware · Simulation · Teleoperated drone · MIT · [Project](https://chengine.github.io/safer-splat) · [Code](https://github.com/chengine/safer-splat) · [Full Text](https://arxiv.org/html/2409.09868v1)

**Evidence** — Figure 4 and real-world experiments (v1)

Published 2025 · [2025 IEEE International Conference on Robotics and Automation (ICRA)](https://doi.org/10.1109/icra55743.2025.11128723)

[Reading notes](featured.md#arxiv-240909868) — Can a safety filter work while its map is still growing?

### [Gameplay Filters: Robust Zero-Shot Safety through Adversarial Imagination](https://arxiv.org/abs/2405.00846)

Duy P. Nguyen, Kai-Chieh Hsu, Wenhao Yu, Jie Tan, Jaime F. Fisac

arXiv 2024-05-01 · [CoRL 2024](https://proceedings.mlr.press/v270/nguyen25a.html)

Rolls out a safety strategy against a learned disturbance policy to decide when to override the task controller.

[Control & verification](06.md) · [Physical interaction](07.md) · gameplay filter · adversarial training

Locomotion · Runtime monitoring · Controller takeover · Empirical · Hardware · Simulation · Spirit S40 and Unitree Go2 quadrupeds · MIT · [Demo](https://saferobotics.org/research/gameplay-filter) · [Code](https://github.com/SafeRoboticsLab/Gameplay-Filters)

**Evidence** — Physical tugging tests on Spirit S40 and Unitree Go2

Published 2025 · [Conference on Robot Learning](https://proceedings.mlr.press/v270/nguyen25a.html)

### [Safe Reinforcement Learning on the Constraint Manifold: Theory and Applications](https://arxiv.org/abs/2404.09080)

Puze Liu, Haitham Bou-Ammar, Jan Peters, Davide Tateo

arXiv 2024-04-13 · [IEEE T-RO 2025](https://doi.org/10.1109/tro.2025.3567477)

Constructs actions in a constraint manifold’s tangent space so a learner can choose motions without separately optimizing each limit as a reward.

[Learning](04.md) · [Physical interaction](07.md) · ATACOM · constraint manifold · safe RL

Manipulation · Policy learning · Action filtering · Analysis · Hardware · Simulation · Robot air hockey · [Project](https://puzeliu.github.io/TRO-ATACOM) · [Full Text](https://arxiv.org/html/2404.09080v2)

**Evidence** — Sections VII-D and VII-E, Figure 12 (v2)

Published 2025 · [IEEE Transactions on Robotics](https://doi.org/10.1109/tro.2025.3567477)

[Reading notes](featured.md#arxiv-240409080) — What changes when safe actions are built into the policy interface?

### [CBFKIT: A Control Barrier Function Toolbox for Robotics Applications](https://arxiv.org/abs/2404.07158)

Mitchell Black, Georgios Fainekos, Bardh Hoxha, Hideki Okamoto, Danil Prokhorov

arXiv 2024-04-10 · [IROS 2024](https://doi.org/10.1109/IROS58592.2024.10801431)

Packages deterministic and stochastic barrier controllers with ROS support and tests clearance around a person on a mobile robot.

[Control & verification](06.md) · [Physical interaction](07.md) · CBFKit · CBF · ROS

Control design · Barrier functions · Research toolkit · Infrastructure · Hardware · Simulation · Toyota Human Support Robot · BSD-3-Clause · [Code](https://github.com/bardhh/cbfkit) · [Full Text](https://arxiv.org/html/2404.07158v1)

**Evidence** — Section IV and Figure 4 (v1)

Published 2024 · [2024 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)](https://doi.org/10.1109/IROS58592.2024.10801431)

[Reading notes](featured.md#arxiv-240407158) — What does a hardware demonstration validate in a safety toolbox?

### [Perceive With Confidence: Statistical Safety Assurances for Navigation with Learning-Based Perception](https://arxiv.org/abs/2403.08185)

Zhiting Mei, Anushri Dixit, Meghan Booker, Emily Zhou, Mariko Storey-Matsutani, Allen Z. Ren, Ola Shorinwa, Anirudha Majumdar

arXiv 2024-03-13 · [IJRR 2025](https://doi.org/10.1177/02783649251378151)

Calibrates obstacle and completion estimates over environments before handing occupancy information to a planner.

[Perception](03.md) · [Planning](05.md) · [Physical interaction](07.md) · PwC · conformal prediction · occupancy

Navigation · Uncertainty · Perception before planning · Statistical · Hardware · Simulation · Unitree Go1 with onboard ZED 2i camera · [Full Text](https://arxiv.org/html/2403.08185v1)

**Evidence** — Propositions 1–2, Section IX and Figure 7 (v1)

Published 2025 · [The International Journal of Robotics Research](https://doi.org/10.1177/02783649251378151)

**Conditions** — Statistical obstacle avoidance assumes exchangeable environments, the calibrated perception envelope and a planner safe for that envelope. The study treats static scenes.

[Reading notes](featured.md#arxiv-240308185) — Which errors should a navigation system calibrate?

### [Splat-Nav: Safe Real-Time Robot Navigation in Gaussian Splatting Maps](https://arxiv.org/abs/2403.02751)

Timothy Chen, Ola Shorinwa, Joseph Bruno, Aiden Swann, Javier Yu, Weijia Zeng, Keiko Nagami, Philip Dames, Mac Schwager

arXiv 2024-03-05 · [IEEE T-RO 2025](https://doi.org/10.1109/tro.2025.3552348)

Builds safe corridors directly from ellipsoidal scene elements and pairs the planner with online camera localization in the same map.

[Planning](05.md) · [Perception](03.md) · [Physical interaction](07.md) · Splat-Nav · Gaussian splatting · safe corridors

Navigation · Motion planning · Motion planning · Formal · Hardware · Simulation · Camera-equipped drone · MIT · [Project](https://chengine.github.io/splatnav/) · [Code](https://github.com/chengine/splatnav) · [Full Text](https://arxiv.org/html/2403.02751v3)

**Evidence** — Proposition 2, hardware discussion around Figure 9 and Appendix B (v3)

Published 2025 · [IEEE Transactions on Robotics](https://doi.org/10.1109/tro.2025.3552348)

**Conditions** — The corridor construction excludes the modeled ellipsoids for the assumed robot geometry and collision tests. Physical safety additionally requires a faithful map, localization and tracking within the corridor.

[Reading notes](featured.md#arxiv-240302751) — Can a safe map corridor still lead to a collision?

### [GCBF+: A Neural Graph Control Barrier Function Framework for Distributed Safe Multi-Agent Control](https://arxiv.org/abs/2401.14554)

Songyuan Zhang, Oswin So, Kunal Garg, Chuchu Fan

arXiv 2024-01-25 · [IEEE T-RO 2025](https://doi.org/10.1109/tro.2025.3530348)

Learns a local certificate over a changing neighborhood graph to coordinate decentralized control across different swarm sizes.

[Control & verification](06.md) · [Physical interaction](07.md) · [Learning](04.md) · GCBF+ · neural CBF · graph learning

Control design · Barrier functions · Feedback control · Formal · Hardware · Simulation · Crazyflie 2.1 swarm · MIT · [Code](https://github.com/MIT-REALM/gcbfplus) · [Full Text](https://arxiv.org/html/2401.14554v4)

**Evidence** — Theorem 1 and Section VII-B, Figures 12–13 (v4)

Published 2025 · [IEEE Transactions on Robotics](https://doi.org/10.1109/tro.2025.3530348)

**Conditions** — For the modeled multi-agent dynamics, the graph certificate must meet Definition 1 and its intersection must lie inside the safe set. Initialization inside that intersection and locally Lipschitz admissible control are required. Fitting a network on samples does not verify these premises.

[Reading notes](featured.md#arxiv-240114554) — Does a local certificate scale to a swarm?

### [Plug in the Safety Chip: Enforcing Constraints for LLM-driven Robot Agents](https://arxiv.org/abs/2309.09919)

Ziyi Yang, Shreyas S. Raman, Ankit Shah, Stefanie Tellex

arXiv 2023-09-18 · [ICRA 2024](https://doi.org/10.1109/icra57147.2024.10611447)

Turns prohibitions into temporal constraints that a planner can query to discard and explain disallowed steps.

[Planning](05.md) · [Model safety](02.md) · safety chip · LTL · LLM

Semantic safety · Foundation models · Runtime monitoring · Task planning · Temporal logic · Rules and task planning · Empirical · Hardware · Simulation · VirtualHome and Boston Dynamics Spot · [Full Text](https://arxiv.org/html/2309.09919v3)

**Evidence** — Section V and Table II (v3)

Published 2024 · [2024 IEEE International Conference on Robotics and Automation (ICRA)](https://doi.org/10.1109/icra57147.2024.10611447)

### [Safe Collision and Clamping Reaction for Parallel Robots During Human-Robot Collaboration](https://arxiv.org/abs/2308.09656)

Aran Mohammad, Moritz Schappler, Tim-Lukas Habich, Tobias Ortmaier

arXiv 2023-08-18 · [IROS 2023](https://doi.org/10.1109/iros55552.2023.10341581)

Infers contact from proprioception and compares several ways to release a collision or a trapped object.

[Physical interaction](07.md) · clamping · human–robot collaboration · impedance · HRC · HRI

Human interaction · Contact control · Human interaction · Contact response · Empirical · Hardware · Planar parallel robot · [Full Text](https://arxiv.org/html/2308.09656v1)

**Evidence** — Figure 11 and conclusion (v1)

Published 2023 · [2023 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)](https://doi.org/10.1109/iros55552.2023.10341581)

[Reading notes](featured.md#arxiv-230809656) — How quickly does a robot release contact?

### [Robots That Ask For Help: Uncertainty Alignment for Large Language Model Planners](https://arxiv.org/abs/2307.01928)

Allen Z. Ren, Anushri Dixit, Alexandra Bodrova, Sumeet Singh, Stephen Tu, Noah Brown, Peng Xu, Leila Takayama, Fei Xia, Jake Varley, Zhenjia Xu, Dorsa Sadigh, Andy Zeng, Anirudha Majumdar

arXiv 2023-07-04 · [CoRL 2023](https://proceedings.mlr.press/v229/ren23a.html)

Calibrates a set of plausible actions so the robot can request clarification when its instruction admits several readings.

[Planning](05.md) · [Model safety](02.md) · KnowNo · LLM · conformal prediction · HRI

Semantic safety · Foundation models · Uncertainty · Human interaction · Rules and task planning · Statistical · Hardware · Simulation · PyBullet and physical tabletop tasks · [Project](https://robot-help.github.io/) · [Full Text](https://arxiv.org/html/2307.01928v2)

**Evidence** — Sections 3 and 4.1–4.2, Figure 3 (v2)

Published 2023 · [Conference on Robot Learning](https://proceedings.mlr.press/v229/ren23a.html)

**Conditions** — Marginal plan success under the paper’s scenario distribution, calibration protocol and correct human disambiguation. Physical execution can still fail.

[Reading notes](featured.md#arxiv-230701928) — When is a question worth asking?

### [CATNIPS: Collision Avoidance Through Neural Implicit Probabilistic Scenes](https://arxiv.org/abs/2302.12931)

Timothy Chen, Preston Culbertson, Mac Schwager

arXiv 2023-02-24 · [IEEE T-RO 2024](https://doi.org/10.1109/tro.2024.3386394)

Precomputes a region of unacceptable collision probability from a scene model to accelerate trajectory planning under a specified risk threshold.

[Planning](05.md) · [Perception](03.md) · [Physical interaction](07.md) · CATNIPS · NeRF · chance constraints

Navigation · Uncertainty · Motion planning · Motion planning · Statistical · Hardware · Simulation · Flightroom drone with a pre-trained static NeRF · MIT · [Project](https://chengine.github.io/catnips) · [Code](https://github.com/chengine/catnips) · [Full Text](https://arxiv.org/html/2302.12931v3)

**Evidence** — Theorem 1, Equation 20 and Flightroom drone experiments (v3)

Published 2024 · [IEEE Transactions on Robotics](https://doi.org/10.1109/tro.2024.3386394)

**Conditions** — The bound concerns a pose outside the computed unsafe region under the NeRF-derived Poisson model, robot geometry and collision offset assumptions. Real-world frequencies depend on model fidelity.

**Evidence limits** — A collision bound from the static scene model does not account for obstacles that appear after reconstruction.

### [Can't Touch This: Real-Time, Safe Motion Planning and Control for Manipulators Under Uncertainty](https://arxiv.org/abs/2301.13308)

Jonathan Michaux, Patrick Holmes, Bohao Zhang, Che Chen, Baiyue Wang, Shrey Sahgal, Tiancheng Zhang, Sidhartha Dey, Shreyas Kousik, Ram Vasudevan

arXiv 2023-01-30 · Venue unverified

Bounds tracking error under uncertain dynamics and uses conservative swept volumes and torque bounds to screen candidate arm motions.

[Physical interaction](07.md) · [Control & verification](06.md) · ARMOUR · reachability · robust tracking

Manipulation · Reachability · Motion planning · Motion planning · Formal · Hardware · Simulation · Kinova Gen3 · GPL-3.0 · [Project](https://roahmlab.github.io/armour/) · [Code](https://github.com/roahmlab/armour) · [Full Text](https://arxiv.org/html/2301.13308v1)

**Evidence** — Theorem 12 and Section X-B, Tables II–III (v1)

**Conditions** — Robust tracking requires valid inertial parameter intervals, the assumed inertia bounds, feasible torques and a rigidly attached load. Collision checks require conservative swept volumes and correct obstacle geometry.

[Reading notes](featured.md#arxiv-230113308) — How does an uncertain payload change a collision check?

### [Safe Reinforcement Learning for Legged Locomotion](https://arxiv.org/abs/2203.02638)

Tsung-Yen Yang, Tingnan Zhang, Linda Luu, Sehoon Ha, Jie Tan, Wenhao Yu

arXiv 2022-03-05 · [IROS 2022](https://doi.org/10.1109/iros47612.2022.9982038)

Compares fall frequency and task reward for four locomotion skills, separating simulation results from the cost of training on hardware.

[Physical interaction](07.md) · [Learning](04.md) · safe RL · locomotion · falls

Locomotion · Policy learning · Policy training · Empirical · Hardware · Simulation · Quadruped

**Evidence** — Real-world Experiments, Figure 5

Published 2022 · [2022 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)](https://doi.org/10.1109/iros47612.2022.9982038)

### [A Passivity Based Framework for Safe Physical Human Robot Interaction](https://arxiv.org/abs/2202.02900)

Z. Ding, M. Baghbahari, A. Behal

arXiv 2022-02-07 · [Robotics 2023](https://doi.org/10.3390/robotics12040116)

Coordinates surface alignment, normal force and tangential velocity and studies passivity during physical interaction.

[Physical interaction](07.md) · [Control & verification](06.md) · passivity · HRI · force control

Human interaction · Contact control · Human interaction · Contact response · Analysis · Hardware · Simulation · Redundant manipulator and wrist force sensor

**Evidence** — Experimental Results, surface alignment and contact experiments

Published 2023 · [Robotics](https://doi.org/10.3390/robotics12040116)

### [Measurement-Robust Control Barrier Functions: Certainty in Safety with Uncertainty in State](https://arxiv.org/abs/2104.14030)

Ryan K. Cosner, Andrew W. Singletary, Andrew J. Taylor, Tamas G. Molnar, Katherine L. Bouman, Aaron D. Ames

arXiv 2021-04-28 · [IROS 2021](https://doi.org/10.1109/iros51168.2021.9636584)

Tightens barrier conditions using measurement error bounds so a controller can reason about the true state behind an estimate.

[Control & verification](06.md) · [Perception](03.md) · [Physical interaction](07.md) · MR-CBF · state estimation

Navigation · Barrier functions · Uncertainty · Action filtering · Formal · Hardware · Simulation · Segway with stereo vision

**Evidence** — Theorem 3 and Section IV, Figures 3–4

Published 2021 · [2021 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)](https://doi.org/10.1109/iros51168.2021.9636584)

**Conditions** — Forward invariance requires a certified initial state, valid estimation error and Lipschitz bounds, modeled dynamics and feasible robust barrier enforcement.

[Reading notes](featured.md#arxiv-210414030) — Which state stays behind the boundary?

### [Autonomous Flights in Dynamic Environments with Onboard Vision](https://arxiv.org/abs/2103.05870)

Yingjian Wang, Jialin Ji, Qianhao Wang, Chao Xu, Fei Gao

arXiv 2021-03-10 · [IROS 2021](https://doi.org/10.1109/iros51168.2021.9636117)

Combines moving ellipsoids and a static occupancy grid to replan flight when the environment contains both fixed and moving hazards.

[Physical interaction](07.md) · [Perception](03.md) · dynamic obstacles · kinodynamic planning

Navigation · Motion planning · Motion planning · Empirical · Hardware · Onboard-vision quadrotor

**Evidence** — Real-World Experiments and benchmark comparisons

Published 2021 · [2021 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)](https://doi.org/10.1109/iros51168.2021.9636117)

### [On Infusing Reachability-Based Safety Assurance within Planning Frameworks for Human-Robot Vehicle Interactions](https://arxiv.org/abs/2012.03390)

Karen Leung, Edward Schmerling, Mengxuan Zhang, Mo Chen, John Talbot, J. Christian Gerdes, Marco Pavone

arXiv 2020-12-06 · [IJRR 2020](https://doi.org/10.1177/0278364920950795)

Maintains a reachable escape maneuver while planning a lane exchange with another driver whose actions can deviate from predictions.

[Physical interaction](07.md) · [Planning](05.md) · HJ reachability · interaction · avoidance

Human interaction · Reachability · Motion planning · Motion planning · Empirical · Hardware · Full-scale steer-by-wire vehicle

**Evidence** — X1 experimental vehicle platform, Figure 8

Published 2020 · [The International Journal of Robotics Research](https://doi.org/10.1177/0278364920950795)

### [Recovery RL: Safe Reinforcement Learning with Learned Recovery Zones](https://arxiv.org/abs/2010.15920)

Brijen Thananjeyan, Ashwin Balakrishna, Suraj Nair, Michael Luo, Krishnan Srinivasan, Minho Hwang, Joseph E. Gonzalez, Julian Ibarz, Chelsea Finn, Ken Goldberg

arXiv 2020-10-29 · [IEEE RA-L 2021](https://doi.org/10.1109/lra.2021.3070252)

Learns where violations are likely from prior experience and switches to a recovery policy in those regions.

[Learning](04.md) · [Physical interaction](07.md) · Recovery RL · risk critic

Navigation · Policy learning · Runtime monitoring · Controller takeover · Empirical · Hardware · Simulation · da Vinci Research Kit · MIT · [Code](https://github.com/abalakrishna123/recovery-rl)

**Evidence** — Evaluation Metric and Figure 6

Published 2021 · [IEEE Robotics and Automation Letters](https://doi.org/10.1109/lra.2021.3070252)

[Reading notes](featured.md#arxiv-201015920) — When should a learner give up control?

### [Robust Safety-Critical Control for Dynamic Robotics](https://arxiv.org/abs/2005.07284)

Quan Nguyen, Koushil Sreenath

arXiv 2020-05-14 · [IEEE TAC 2022](https://doi.org/10.1109/tac.2021.3059156)

Studies uncertainty in feedback constraints for footholds and contact forces. Preliminary physical validation uses a spring-cart system.

[Control & verification](06.md) · [Physical interaction](07.md) · robust CBF · Lyapunov · contact force

Control design · Certificates · Contact control · Barrier functions · Feedback control · Analysis · Hardware · Spring-cart hardware and a planar biped model

**Evidence** — Experimental Results on Spring-Cart System, Figure 7

Published 2022 · [IEEE Transactions on Automatic Control](https://doi.org/10.1109/tac.2021.3059156)

### [Learning to Walk in the Real World with Minimal Human Effort](https://arxiv.org/abs/2002.08550)

Sehoon Ha, Peng Xu, Zhenyu Tan, Sergey Levine, Jie Tan

arXiv 2020-02-20 · [CoRL 2020](https://proceedings.mlr.press/v155/ha21c.html)

Pairs multi-task data collection with constrained learning to reduce manual intervention when training a quadruped on three surfaces.

[Physical interaction](07.md) · [Learning](04.md) · real-world RL · locomotion · autonomous training

Locomotion · Policy learning · Policy training · Empirical · Hardware · Minitaur

**Evidence** — Appendix on experiment details, Figure 6

Published 2021 · [Conference on Robot Learning](https://proceedings.mlr.press/v155/ha21c.html)

### [Reachable Sets for Safe, Real-Time Manipulator Trajectory Design](https://arxiv.org/abs/2002.01591)

Patrick Holmes, Shreyas Kousik, Bohao Zhang, Daphna Raz, Corina Barbalata, Matthew Johnson-Roberson, Ram Vasudevan

arXiv 2020-02-05 · [RSS 2020](https://doi.org/10.15607/rss.2020.xvi.100)

Precomputes joint motion sets including braking, then checks the swept volume of the whole arm before committing to a trajectory prefix.

[Planning](05.md) · [Physical interaction](07.md) · ARMTD · reachability · braking · robot arm

Manipulation · Reachability · Motion planning · Motion planning · Formal · Hardware · Simulation · Fetch arm · BSD-3-Clause · [Code](https://github.com/roahmlab/arm_planning)

**Evidence** — Theorem 11, hardware subsection and Appendix B

Published 2020 · [Robotics: Science and Systems XVI](https://doi.org/10.15607/rss.2020.xvi.100)

**Conditions** — The arm starts collision-free. Reachable sets must enclose the arm and its braking motion, and obstacle geometry must be valid for the planning horizon. Infeasibility triggers the previous safe stop.

[Reading notes](featured.md#arxiv-200201591) — Why reserve a braking motion inside the plan?

### [FASTER: Fast and Safe Trajectory Planner for Navigation in Unknown Environments](https://arxiv.org/abs/2001.04420)

Jesus Tordesillas, Brett T. Lopez, Michael Everett, Jonathan P. How

arXiv 2020-01-09 · [IEEE T-RO 2021](https://github.com/mit-acl/faster)

Plans through unknown space while reserving a stopping alternative in already observed free space.

[Planning](05.md) · [Physical interaction](07.md) · FASTER · backup trajectory · MIQP

Navigation · Motion planning · Motion planning · Empirical · Hardware · Simulation · UAV and skid-steer ground robot · BSD-3-Clause · [Code](https://github.com/mit-acl/faster)

**Evidence** — Abstract, hardware tests with UAV and ground robot

### [Safety Barrier Certificates for Heterogeneous Multi-Robot Systems](https://arxiv.org/abs/1609.00651)

Li Wang, Aaron Ames, Magnus Egerstedt

arXiv 2016-09-02 · [ACC 2016](https://doi.org/10.1109/acc.2016.7526486)

Adjusts nominal controls using pairwise safety constraints that account for different acceleration limits.

[Physical interaction](07.md) · [Control & verification](06.md) · barrier certificates · collision avoidance · CBF

Navigation · Barrier functions · Certificates · Action filtering · Formal · Hardware · Simulation · Magellan Pro and three Khepera III robots

**Evidence** — Pairwise constraints in Equations 8–10 and multi-robot experiments

Published 2016 · [2016 American Control Conference (ACC)](https://doi.org/10.1109/acc.2016.7526486)

**Conditions** — Collision avoidance requires initial membership in the safe set, valid acceleration limits and simultaneous enforcement of the pairwise barrier constraints under the modeled dynamics.

**Evidence limits** — Pairwise conditions must be satisfied together. A robot with weaker brakes than modeled can exhaust the assumed margin.
