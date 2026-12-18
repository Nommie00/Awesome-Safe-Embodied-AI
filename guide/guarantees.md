# Conditional guarantees

[Index](../README.md) · [Resources](resources.md) · [Review policy](../CONTRIBUTING.md) · [arXiv BibTeX](papers.bib) · [Published BibTeX](published.bib)

Title links lead to the original arXiv record. Dates refer to first posting. Omitted attributes remain unverified.

18 unique papers.

Formal statements depend on modeled dynamics, specifications or abstractions. Statistical claims depend on sampling and calibration. Check each scope before comparing methods.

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

### [Safe Planning in Dynamic Environments using Conformal Prediction](https://arxiv.org/abs/2210.10254)

Lars Lindemann, Matthew Cleaveland, Gihyun Shim, George J. Pappas

arXiv 2022-10-19 · [IEEE RA-L 2023](https://doi.org/10.1109/lra.2023.3292071)

Calibrates prediction regions for moving pedestrians from held-out trajectories and uses them as avoidance constraints in predictive planning.

[Planning](05.md) · [Perception](03.md) · conformal prediction · MPC · uncertainty

Navigation · Predictive control · Uncertainty · Motion planning · Statistical · Simulation · CARLA intersection

**Evidence** — Theorems 1–3 and CARLA example

Published 2023 · [IEEE Robotics and Automation Letters](https://doi.org/10.1109/lra.2023.3292071)

**Conditions** — Horizon coverage relies on calibration and test trajectories drawn as assumed, with the risk budget allocated across time. The planning claim also needs the stated constraint regularity and feasibility assumptions.

**Evidence limits** — Coverage can change with pedestrian behavior outside the calibration distribution.

### [Safe Nonlinear Control Using Robust Neural Lyapunov-Barrier Functions](https://arxiv.org/abs/2109.06697)

Charles Dawson, Zengyi Qin, Sicun Gao, Chuchu Fan

arXiv 2021-09-14 · [CoRL 2021](https://proceedings.mlr.press/v164/dawson22a.html)

Learns a joint stability and safety certificate across uncertain dynamics and uses it to constrain feedback.

[Control & verification](06.md) · [Learning](04.md) · rCLBF · neural certificates · CBF

Control design · Barrier functions · Certificates · Feedback control · Formal · Simulation · Tracking, flight and rendezvous · BSD-3-Clause · [Code](https://github.com/MIT-REALM/neural_clbf)

**Evidence** — Definition 3, Theorem 1 and discussion of finite training samples

Published 2022 · [Conference on Robot Learning](https://proceedings.mlr.press/v164/dawson22a.html)

**Conditions** — The dynamics must be affine in uncertain parameters inside the scenario convex hull. Safety and stability require the certificate inequalities across the relevant domain with feasible feedback. Sampled training loss alone cannot establish those inequalities.

**Evidence limits** — Between sampled states, a learned certificate can violate the inequalities that the theorem requires.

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

### [Robust Control Barrier-Value Functions for Safety-Critical Control](https://arxiv.org/abs/2104.02808)

Jason J. Choi, Donggun Lee, Koushil Sreenath, Claire J. Tomlin, Sylvia L. Herbert

arXiv 2021-04-06 · [CDC 2021](https://doi.org/10.1109/CDC45484.2021.9683085)

Recasts the reachability game as a barrier-value problem so the controller can use a local optimization while accounting for bounded disturbances.

[Control & verification](06.md) · CBVF · HJ reachability · CBF

Control design · Barrier functions · Reachability · Feedback control · Formal · Double integrator and Dubins car

**Evidence** — Proposition 2 and Theorem 3

Published 2021 · [2021 60th IEEE Conference on Decision and Control (CDC)](https://doi.org/10.1109/CDC45484.2021.9683085)

**Conditions** — The zero superlevel set of the exact barrier-value solution equals the viability kernel for the stated horizon, dynamics, admissible control and bounded disturbance game. Approximate numerical solutions introduce error.

**Evidence limits** — The exact game result leaves numerical approximation and errors in the disturbance bounds to be evaluated separately.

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

### [Control Barrier Functions for Systems with High Relative Degree](https://arxiv.org/abs/1903.04706)

Wei Xiao, Calin Belta

arXiv 2019-03-12 · [CDC 2019](https://doi.org/10.1109/cdc40024.2019.9029455)

Builds a sequence of derivative constraints so high-relative-degree safety requirements can restrict the current input before a boundary becomes unavoidable.

[Control & verification](06.md) · HOCBF · high relative degree

Control design · Barrier functions · Feedback control · Formal · Adaptive cruise control

**Evidence** — Theorem 5 and adaptive cruise control example

Published 2019 · [2019 IEEE 58th Conference on Decision and Control (CDC)](https://doi.org/10.1109/cdc40024.2019.9029455)

**Conditions** — Invariance concerns the intersection of all auxiliary sets. Initialization must satisfy every set and a Lipschitz controller must keep all high-order inequalities feasible under input limits.

**Evidence limits** — Starting inside the position boundary alone may leave too little stopping distance for the derivative constraints.

### [A predictive safety filter for learning-based control of constrained nonlinear dynamical systems](https://arxiv.org/abs/1812.05506)

Kim P. Wabersich, Melanie N. Zeilinger

arXiv 2018-12-13 · [Automatica 2021](https://doi.org/10.1016/j.automatica.2021.109597)

Tests whether a candidate input admits a constrained continuation and updates a fallback policy under model uncertainty.

[Control & verification](06.md) · [Learning](04.md) · predictive safety filter · MPC · model predictive control

Control design · Predictive control · Action filtering · Formal · Simulation · Quadrotor in Bullet Physics

**Evidence** — Theorem 4.6 and Figure 4

Published 2021 · [Automatica](https://doi.org/10.1016/j.automatica.2021.109597)

**Conditions** — Constraint satisfaction starts from a feasible plan, requires a valid terminal safety policy and depends on the model uncertainty event. Coverage of that event determines confidence.

**Evidence limits** — A valid backup trajectory for one model may become infeasible if the actual dynamics leave the uncertainty set.

### [Safe Reinforcement Learning via Shielding](https://arxiv.org/abs/1708.08611)

Mohammed Alshiekh, Roderick Bloem, Ruediger Ehlers, Bettina Könighofer, Scott Niekum, Ufuk Topcu

arXiv 2017-08-29 · [AAAI 2018](https://doi.org/10.1609/aaai.v32i1.11797)

Synthesizes a reactive shield that either limits the actions offered to a learner or checks its choice before execution.

[Learning](04.md) · [Control & verification](06.md) · shielding · temporal logic

Policy learning · Policy learning · Runtime monitoring · Temporal logic · Action filtering · Formal

**Evidence** — Safety game construction and winning region for the preemptive shield

Published 2018 · [Proceedings of the AAAI Conference on Artificial Intelligence](https://doi.org/10.1609/aaai.v32i1.11797)

**Conditions** — The shield enforces the specified safety property if the abstraction captures environment choices, the initial state is winning and the shield controls the relevant actions.

**Evidence limits** — An unmodeled hazard can remain invisible to the shield even if the safety game is solved exactly.

### [Safe Model-based Reinforcement Learning with Stability Guarantees](https://arxiv.org/abs/1705.08551)

Felix Berkenkamp, Matteo Turchetta, Angela P. Schoellig, Andreas Krause

arXiv 2017-05-23 · [NeurIPS 2017](https://proceedings.neurips.cc/paper/2017/hash/766ebcd59621e305170616ba3d3dac32-Abstract.html)

Expands a certified region of attraction as a statistical dynamics model becomes better constrained by observations.

[Learning](04.md) · [Control & verification](06.md) · Gaussian process · Lyapunov · model-based RL

Policy learning · Certificates · Policy learning · Uncertainty · Certificate or set construction · Statistical · Simulation · Inverted pendulum · MIT · [Code](https://github.com/befelix/safe_learning)

**Evidence** — Theorem 4 and inverted pendulum experiment

Published 2017 · [Advances in Neural Information Processing Systems](https://proceedings.neurips.cc/paper/2017/hash/766ebcd59621e305170616ba3d3dac32-Abstract.html)

**Conditions** — Safe expansion relies on a known initial stabilizing region, regularity bounds, a bounded model error in the stated kernel space and sub-Gaussian noise. The probability statement depends on the confidence construction.

**Evidence limits** — Misspecifying the model error or noise can invalidate the confidence region used to expand the operating set.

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
