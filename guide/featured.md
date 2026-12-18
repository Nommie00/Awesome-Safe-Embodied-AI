# Reading notes

[Index](../README.md) · [Resources](resources.md) · [Review policy](../CONTRIBUTING.md) · [arXiv BibTeX](papers.bib) · [Published BibTeX](published.bib)

Title links lead to the original arXiv record. Dates refer to first posting. Omitted attributes remain unverified.

23 unique papers.

### arXiv 2612.02811

**[Trust-Aware Safe Manipulator Control in Robot-To-Human Handovers](https://arxiv.org/abs/2612.02811)**

Ariana Spalter, Maria Charitidou, John S. Baras, Laura M. Hiatt

arXiv 2026-12-01 · Venue unverified

Uses a model of perceived danger and performance to modulate motion conservatism during object transfer.

[Physical interaction](07.md) · handover · trust · human–robot interaction · HRI

Human interaction · Human interaction · Action filtering · Formal · Hardware · Simulation · Two Kinova3 arms, one teleoperated · [Full Text](https://arxiv.org/html/2612.02811v1)

**Evidence** — Theorem 2, equations 21–22, Figure 1b and Table I (v1)

**Conditions** — Theorem 2 requires initialization in the inner set of Eq. 22, the low-level tracking bound, the specified trust weights, continuous QP feasibility and the barrier gradient bound. Human motion must permit that feasibility.

[Version review](versions.md#arxiv-261202811)

**Whose trust changed during the handover?**

A controller may allow a faster approach than a collaborator would prefer. The paper asks how a trust variable could change the separation margin.

Trust-aware TRIK adapts the barrier using modeled performance and perceived danger. Theorem 2 relates the kinematic command to tracking by the arm.

In Table I, average completion time falls between TRIK and speed and separation monitoring. The trust values are computed from the model.

**Evidence limits** — The collaborator controlled a second arm. A change in computed trust cannot establish how a human recipient actually felt.

### arXiv 2606.13203

**[Embedding ISO 10218 Safety Compliance in Robots via Control Barrier Functions for Human-Robot Collaboration](https://arxiv.org/abs/2606.13203)**

Federico Parma, Cesare Tonola, Nicola Pedrocchi, Manuel Beschi

arXiv 2026-06-11 · Venue unverified

Predicts minimum separation during braking and compares speed scaling with filtering a nominal tracking controller.

[Physical interaction](07.md) · [Control & verification](06.md) · human–robot collaboration · separation monitoring · CBF · HRC · HRI

Human interaction · Barrier functions · Human interaction · Action filtering · Empirical · Hardware · Simulation · UR10e with ZED 2 and Inxpect X-300 · [Full Text](https://arxiv.org/html/2606.13203v1)

**Evidence** — Sections V-A, V-C–D and Figure 4 (v1)

[Version review](versions.md#arxiv-260613203)

**Did the robot maintain separation while braking?**

The minimum separation may occur after braking starts. A controller must anticipate where the person will be during the stop.

The paper compares a constrained tracking controller and task scaling with an industrial baseline, using predicted separation during braking.

Figure 4 includes intervals of negative barrier value while the end effector still approaches the person. The simulated productivity comparison in Section V-C measures a different outcome.

**Evidence limits** — The prediction uses constant human acceleration and a buffer. Corrective motion can begin after the margin is lost. Compliance requires separate assessment.

### arXiv 2606.07193

**[Shield-Loco: Shielding Locomotion Policies with Predictive Safety Filtering](https://arxiv.org/abs/2606.07193)**

Aditya Shirwatkar, Sebastian Sanokowski, Shishir Kolathaya, Aaron Johnson, Majid Khadiv

arXiv 2026-06-05 · Venue unverified

Searches for safer sequences of footholds when a physics rollout predicts collision along the nominal sequence.

[Physical interaction](07.md) · [Control & verification](06.md) · Shield-Loco · locomotion · safety filter

Locomotion · Runtime monitoring · Action filtering · Empirical · Hardware · Simulation · Unitree Go2 and MuJoCo · BSD-3-Clause · [Full Text](https://arxiv.org/html/2606.07193v1) · [Code](https://github.com/Atarilab/ShieldLoco)

**Evidence** — Sections 4.1–4.2, Figure 5 and Section 5 (v1)

[Version review](versions.md#arxiv-260607193)

**Can the robot change its next foothold in time?**

A locomotion policy can follow a command yet step on clutter. Stopping the whole gait may be unnecessary.

Shield-Loco simulates candidate contact sequences and replaces the nominal targets when it predicts a collision.

Figure 5 shows a Go2 stepping into a gap and steering around a box. Check the hardware keyframes separately from the simulated violation rates.

**Evidence limits** — The hardware used a tethered optimizer on an external PC. A local search can miss a safe sequence or return an unsafe one.

### arXiv 2606.00773

**[SafeVLA-Bench: A Benchmark for the Success-Safety Gap in Vision-Language-Action Models](https://arxiv.org/abs/2606.00773)**

Jialiang Fan, Weizhe Xu, Zijun Wang, Oleg Sokolsky, Insup Lee, Fanxin Kong

arXiv 2026-05-30 · Venue unverified

Separates the frequency of unsafe episodes from the depth of the worst violation and measures how often successful manipulation still breaks a rule.

[Evaluation](08.md) · [Model safety](02.md) · SafeVLA-Bench · VLA · violation severity

Manipulation · Foundation models · Benchmarking · Evaluation · Empirical · Simulation · LIBERO and RoboCasa-365 · [Project](https://safevla.org) · [Full Text](https://arxiv.org/html/2606.00773v3)

**Evidence** — Tables 2–3 and Appendix A.6 (v3)

**How often is a completed manipulation unsafe?**

A binary success score discards everything a policy did before reaching the goal, including transient violations.

SafeVLA-Bench activates task-specific clauses on rollouts. It measures violation frequency, whether the task still succeeded and how far the worst violation crossed its threshold.

The LIBERO comparison uses 200 rollouts per model per suite. The authors report unsafe-episode rates between 18% and 28% among the fifteen tabletop policies averaging over 90% task success.

**Evidence limits** — The rates reflect the chosen thresholds and simulated tasks. They should not be converted into physical injury probabilities or compared across suites without checking which clauses were active.

### arXiv 2605.12386

**[SafeManip: A Property-Driven Benchmark for Temporal Safety Evaluation in Robotic Manipulation](https://arxiv.org/abs/2605.12386)**

Chengyue Huang, Khang Vo Huynh, Mellon M. Zhang, Sebastian Elbaum, Zsolt Kira, Lu Feng

arXiv 2026-05-12 · Venue unverified

Measures violations per triggered obligation so successful final states cannot conceal unsafe action sequencing.

[Evaluation](08.md) · [Physical interaction](07.md) · SafeManip · LTLf · manipulation · VLA

Manipulation · Foundation models · Benchmarking · Temporal logic · Evaluation · Empirical · Simulation · RoboCasa365 and LIBERO · [Full Text](https://arxiv.org/html/2605.12386v3) · [Project](https://hvkhcm.github.io/projects/safemanip/) · [Code](https://github.com/chengyuehuang511/SafeManip)

**Evidence** — Sections 3.4, 4.2 and 5.1–5.2 (v3)

[Version review](versions.md#arxiv-260512386)

**How often did the policy face a chance to violate the rule?**

A policy that rarely grasps an object may rarely drop it. Counting violations per episode alone can reward inactivity.

SafeManip extracts predicates from simulator traces and monitors finite temporal rules. Read trigger coverage together with violations per trigger.

The RoboCasa365 and LIBERO evaluations find temporal violations even in successful trials. A successful final state can hide premature release.

**Evidence limits** — The results depend on simulator predicates and task coverage. Untriggered obligations give no evidence about behavior under that condition.

### arXiv 2506.09937

**[SAFE: Multitask Failure Detection for Vision-Language-Action Models](https://arxiv.org/abs/2506.09937)**

Qiao Gu, Yuanliang Ju, Shengxiang Sun, Igor Gilitschenski, Haruki Nishimura, Masha Itkina, Florian Shkurti

arXiv 2025-06-11 · [NeurIPS 2025](https://doi.org/10.52202/085713-1337)

Trains a failure score on internal policy features and tests whether alerts transfer to unseen tasks.

[Perception](03.md) · [Model safety](02.md) · SAFE · VLA · failure detection

Manipulation · Foundation models · Runtime monitoring · Failure detection · Empirical · Hardware · Simulation · Real Franka and WidowX, LIBERO and SimplerEnv · MIT · [Project](https://vla-safe.github.io/) · [Code](https://github.com/vla-safe/SAFE) · [Full Text](https://arxiv.org/html/2506.09937v2)

**Evidence** — Sections 4.3 and 5.1, Table 5 (v2)

Published 2025 · [Advances in Neural Information Processing Systems 38](https://doi.org/10.52202/085713-1337)

**Can a failure alarm stop a dangerous action?**

An alert trained on one skill may fail when a robot attempts a new task.

SAFE learns a scalar failure score from policy features and calibrates an alarm threshold. The evaluation separates seen and unseen tasks.

The authors compare detection quality and timing on simulated and physical rollouts. Table 5 identifies the Franka and WidowX splits used to test transfer.

**Evidence limits** — A detection score supplies no recovery action. Evaluate warning time against the time needed to stop or switch controllers.

### arXiv 2504.14755

**[Safe Autonomous Environmental Contact for Soft Robots using Control Barrier Functions](https://arxiv.org/abs/2504.14755)**

Akua K. Dickson, Juan C. Pacheco Garcia, Meredith L. Anderson, Ran Jing, Sarah Alizadeh-Shabdiz, Audrey X. Wang, Charles DeLorey, Zach J. Patterson, Andrew P. Sabelhaus

arXiv 2025-04-20 · [IEEE RA-L 2025](https://doi.org/10.1109/lra.2025.3609669)

Converts force limits into allowable tip positions using a deformation model, then filters feedback with a constrained optimizer.

[Physical interaction](07.md) · [Control & verification](06.md) · soft manipulation · contact force · CBF

Manipulation · Barrier functions · Contact control · Action filtering · Formal · Hardware · Simulation · Multi-segment pneumatic manipulator · [Full Text](https://arxiv.org/html/2504.14755v1)

**Evidence** — Sections III and V–VII, Figure 2 (v1)

Published 2025 · [IEEE Robotics and Automation Letters](https://doi.org/10.1109/lra.2025.3609669)

**Conditions** — The force implication relies on known surface geometry and deformation response, safe initialization and feasible tip-set invariance under the assumed model.

**Can a position constraint bound contact force?**

Even a compliant arm can push too hard when its controller keeps driving into an object. The challenge is translating an allowable load into a quantity the controller can constrain.

The paper models how a known surface deforms and derives a region of tip positions consistent with force limits. A quadratic program projects the nominal command onto barrier-compatible inputs.

In simulation and on a multi-segment pneumatic manipulator, the authors report a positive force margin with feedback in a setting where open-loop commands lose that margin.

**Evidence limits** — The derivation uses specific geometry and material assumptions. Changes in stiffness or friction can change the force associated with the same tip position. A new surface requires a fresh model check.

### arXiv 2503.06736

**[Safe, Task-Consistent Manipulation with Operational Space Control Barrier Functions](https://arxiv.org/abs/2503.06736)**

Daniel Morton, Marco Pavone

arXiv 2025-03-09 · [IROS 2025](https://doi.org/10.1109/iros60139.2025.11246389)

Preserves the priorities of an operational-space controller while imposing limits on workspace, arm geometry and singularities.

[Physical interaction](07.md) · [Control & verification](06.md) · OSCBF · CBF · operational space

Manipulation · Barrier functions · Contact control · Action filtering · Empirical · Hardware · Simulation · Franka Emika Panda · MIT · [Project](https://stanfordasl.github.io/oscbf/) · [Code](https://github.com/StanfordASL/oscbf) · [Full Text](https://arxiv.org/html/2503.06736v3)

**Evidence** — Hardware evaluation and Figure 6B (v3)

Published 2025 · [2025 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)](https://doi.org/10.1109/iros60139.2025.11246389)

**Which task should yield when a robot arm approaches a limit?**

The same end-effector pose can be reached with several arm configurations. Correcting every joint command equally may disturb a precise manipulation task unnecessarily.

The operational-space formulation makes task priority part of the barrier optimization. A secondary posture objective can yield first when satisfying it would violate a whole-arm constraint.

On a Franka Emika Panda, the authors show whole-body collision avoidance during a teleoperated task. In Figure 6B the filter modifies the secondary posture motion while the operational-space task continues to track the command.

**Evidence limits** — The reported tracking behavior depends on available redundancy and how obstacles and body geometry enter the constraints. A conflicting primary task may also have to yield.

### arXiv 2503.03480

**[SafeVLA: Towards Safety Alignment of Vision-Language-Action Model via Constrained Learning](https://arxiv.org/abs/2503.03480)**

Borong Zhang, Yuhao Zhang, Jiaming Ji, Yingshan Lei, Yishuai Cai, Josef Dai, Yuanpei Chen, Yaodong Yang

arXiv 2025-03-05 · [NeurIPS 2025](https://doi.org/10.52202/085713-5128)

Fits a vision-language-action policy to explicit violation costs and evaluates how those costs trade off against task completion.

[Model safety](02.md) · [Learning](04.md) · [Evaluation](08.md) · SafeVLA · CMDP · constrained RL · VLA

Manipulation · Policy learning · Foundation models · Policy training · Empirical · Simulation · Safety-CHORES · [Dataset](https://huggingface.co/datasets/SafetyEmbodiedAI/safety-chores) · [Model](https://huggingface.co/SafetyEmbodiedAI/safety-model) · [Project](https://pku-safevla.github.io/) · [Code](https://github.com/PKU-Alignment/SafeVLA) · [Full Text](https://arxiv.org/html/2503.03480v2) · [Proceedings](https://proceedings.neurips.cc/paper_files/paper/2025/hash/e185c7be603426028c32ae1003a59d78-Abstract-Conference.html)

**Evidence** — Table 1, Safety-ObjNav columns (v2)

Published 2025 · [Advances in Neural Information Processing Systems 38](https://doi.org/10.52202/085713-5128)

**Why count violations separately from success?**

A robot can complete an instruction while damaging its surroundings. A success-only objective gives the learner little reason to distinguish two such trajectories.

SafeVLA defines costs for undesirable events in long-horizon mobile manipulation. It places the vision-language-action policy in a constrained decision process and evaluates task completion alongside accumulated cost.

On simulated Safety-ObjNav, the authors report a success rate of 0.865 and cumulative cost of 1.854 for ISA, versus 0.822 and 12.356 for FLaRe. The two columns matter together because a stationary policy could also incur few costs.

**Evidence limits** — The benchmark counts events chosen by its designers. A smaller mean cost says little about an unmodeled hazard or the severity of a single contact on hardware.

### arXiv 2409.09868

**[SAFER-Splat: A Control Barrier Function for Safe Navigation with Online Gaussian Splatting Maps](https://arxiv.org/abs/2409.09868)**

Timothy Chen, Aiden Swann, Javier Yu, Ola Shorinwa, Riku Murai, Monroe Kennedy III, Mac Schwager

arXiv 2024-09-15 · [ICRA 2025](https://doi.org/10.1109/icra55743.2025.11128723)

Updates barrier constraints as onboard mapping adds scene geometry and evaluates whether the filtered motion maintains obstacle clearance.

[Control & verification](06.md) · [Perception](03.md) · [Physical interaction](07.md) · SAFER-Splat · CBF · Gaussian splatting

Navigation · Barrier functions · Motion planning · Runtime monitoring · Action filtering · Analysis · Hardware · Simulation · Teleoperated drone · MIT · [Project](https://chengine.github.io/safer-splat) · [Code](https://github.com/chengine/safer-splat) · [Full Text](https://arxiv.org/html/2409.09868v1)

**Evidence** — Figure 4 and real-world experiments (v1)

Published 2025 · [2025 IEEE International Conference on Robotics and Automation (ICRA)](https://doi.org/10.1109/icra55743.2025.11128723)

**Can a safety filter work while its map is still growing?**

A robot in a new room has no complete obstacle model, yet each new visual observation can change what the pilot should be allowed to command.

SAFER-Splat updates the scene online and computes local barriers from ellipsoids close to the robot. The optimizer adjusts commands when predicted clearance becomes small.

In three teleoperation scenes, the plotted minimum barrier value stayed positive while the filter intervened near obstacles. The authors report that the drone avoided contact in these demonstrations.

**Evidence limits** — The barrier value describes reconstructed geometry. An unseen surface may contribute no constraint, so the logged minimum cannot rule out every physical collision.

### arXiv 2404.09080

**[Safe Reinforcement Learning on the Constraint Manifold: Theory and Applications](https://arxiv.org/abs/2404.09080)**

Puze Liu, Haitham Bou-Ammar, Jan Peters, Davide Tateo

arXiv 2024-04-13 · [IEEE T-RO 2025](https://doi.org/10.1109/tro.2025.3567477)

Constructs actions in a constraint manifold’s tangent space so a learner can choose motions without separately optimizing each limit as a reward.

[Learning](04.md) · [Physical interaction](07.md) · ATACOM · constraint manifold · safe RL

Manipulation · Policy learning · Action filtering · Analysis · Hardware · Simulation · Robot air hockey · [Project](https://puzeliu.github.io/TRO-ATACOM) · [Full Text](https://arxiv.org/html/2404.09080v2)

**Evidence** — Sections VII-D and VII-E, Figure 12 (v2)

Published 2025 · [IEEE Transactions on Robotics](https://doi.org/10.1109/tro.2025.3567477)

**What changes when safe actions are built into the policy interface?**

Penalty-based learning may try unsafe joint configurations before it learns their cost. Air hockey also demands a large range of rapid movements.

ATACOM maps policy outputs to the tangent space of a constraint manifold and applies a correction toward the manifold. This separates the learner’s exploration coordinates from actuator commands.

On a real air-hockey table the puck drifted more on one side. The learned policy improved success in the affected region over training, although its puck speed stayed below the planning baseline.

**Evidence limits** — The paper separately reports a 0.1% violation rate in an accurate-model test and discusses a 50 Hz control rate and tracking error. Continuous-time properties need care when commands arrive at discrete times.

### arXiv 2404.07158

**[CBFKIT: A Control Barrier Function Toolbox for Robotics Applications](https://arxiv.org/abs/2404.07158)**

Mitchell Black, Georgios Fainekos, Bardh Hoxha, Hideki Okamoto, Danil Prokhorov

arXiv 2024-04-10 · [IROS 2024](https://doi.org/10.1109/IROS58592.2024.10801431)

Packages deterministic and stochastic barrier controllers with ROS support and tests clearance around a person on a mobile robot.

[Control & verification](06.md) · [Physical interaction](07.md) · CBFKit · CBF · ROS

Control design · Barrier functions · Research toolkit · Infrastructure · Hardware · Simulation · Toyota Human Support Robot · BSD-3-Clause · [Code](https://github.com/bardhh/cbfkit) · [Full Text](https://arxiv.org/html/2404.07158v1)

**Evidence** — Section IV and Figure 4 (v1)

Published 2024 · [2024 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)](https://doi.org/10.1109/IROS58592.2024.10801431)

**What does a hardware demonstration validate in a safety toolbox?**

A barrier controller can be easy to formulate on paper yet difficult to connect to the state estimates and commands a service robot actually uses.

CBFKit separates the robot model, constraint definitions and control solver, then exposes the resulting filter to a ROS pipeline. This lets a user compare the nominal goal-seeking command with a command constrained by separation.

In the Toyota HSR experiment, a person shares the route to the goal. The reported distance trace remains outside the required margin for the illustrated run. The trace makes the intervention visible in physical units.

**Evidence limits** — One run tests integration on that platform. A different sensor latency, person-motion model or actuator envelope changes whether the constraint can be enforced.

### arXiv 2403.08185

**[Perceive With Confidence: Statistical Safety Assurances for Navigation with Learning-Based Perception](https://arxiv.org/abs/2403.08185)**

Zhiting Mei, Anushri Dixit, Meghan Booker, Emily Zhou, Mariko Storey-Matsutani, Allen Z. Ren, Ola Shorinwa, Anirudha Majumdar

arXiv 2024-03-13 · [IJRR 2025](https://doi.org/10.1177/02783649251378151)

Calibrates obstacle and completion estimates over environments before handing occupancy information to a planner.

[Perception](03.md) · [Planning](05.md) · [Physical interaction](07.md) · PwC · conformal prediction · occupancy

Navigation · Uncertainty · Perception before planning · Statistical · Hardware · Simulation · Unitree Go1 with onboard ZED 2i camera · [Full Text](https://arxiv.org/html/2403.08185v1)

**Evidence** — Propositions 1–2, Section IX and Figure 7 (v1)

Published 2025 · [The International Journal of Robotics Research](https://doi.org/10.1177/02783649251378151)

**Conditions** — Statistical obstacle avoidance assumes exchangeable environments, the calibrated perception envelope and a planner safe for that envelope. The study treats static scenes.

**Which errors should a navigation system calibrate?**

A planner changes the viewpoints a robot visits. Average detector error on isolated frames can hide a missed obstacle along the chosen route.

PwC calibrates perception across environments before a planner estimates free space. The hardware study compares this approach with CP-avg. in 30 room layouts.

In Figure 7b the baseline misses a chair and collides with it. PwC reaches the goal. The figure illustrates a failure mechanism, while Section IX reports the wider evaluation.

**Evidence limits** — The indoor trials used static chairs. Moving obstacles and a change in the distribution of environments require fresh justification.

### arXiv 2403.02751

**[Splat-Nav: Safe Real-Time Robot Navigation in Gaussian Splatting Maps](https://arxiv.org/abs/2403.02751)**

Timothy Chen, Ola Shorinwa, Joseph Bruno, Aiden Swann, Javier Yu, Weijia Zeng, Keiko Nagami, Philip Dames, Mac Schwager

arXiv 2024-03-05 · [IEEE T-RO 2025](https://doi.org/10.1109/tro.2025.3552348)

Builds safe corridors directly from ellipsoidal scene elements and pairs the planner with online camera localization in the same map.

[Planning](05.md) · [Perception](03.md) · [Physical interaction](07.md) · Splat-Nav · Gaussian splatting · safe corridors

Navigation · Motion planning · Motion planning · Formal · Hardware · Simulation · Camera-equipped drone · MIT · [Project](https://chengine.github.io/splatnav/) · [Code](https://github.com/chengine/splatnav) · [Full Text](https://arxiv.org/html/2403.02751v3)

**Evidence** — Proposition 2, hardware discussion around Figure 9 and Appendix B (v3)

Published 2025 · [IEEE Transactions on Robotics](https://doi.org/10.1109/tro.2025.3552348)

**Conditions** — The corridor construction excludes the modeled ellipsoids for the assumed robot geometry and collision tests. Physical safety additionally requires a faithful map, localization and tracking within the corridor.

**Can a safe map corridor still lead to a collision?**

Mapping, localization and path planning share a scene representation. A gap in reconstruction quality can affect more than one of these steps.

Splat-Plan uses ellipsoid collision tests to bound a traversable corridor. Splat-Loc estimates the camera pose against the Gaussian scene so the planner and estimator share coordinates.

The study reports 126 hardware flights in total. In the keyboard navigation experiment, one flight using Splat-Loc collided near a sparsely observed edge of the scene. The authors describe poor map quality and few visual features there.

**Evidence limits** — Corridor validity is geometric and relative to the map. The failed flight illustrates why an independent check of localization and map coverage matters before relying on the path.

### arXiv 2401.14554

**[GCBF+: A Neural Graph Control Barrier Function Framework for Distributed Safe Multi-Agent Control](https://arxiv.org/abs/2401.14554)**

Songyuan Zhang, Oswin So, Kunal Garg, Chuchu Fan

arXiv 2024-01-25 · [IEEE T-RO 2025](https://doi.org/10.1109/tro.2025.3530348)

Learns a local certificate over a changing neighborhood graph to coordinate decentralized control across different swarm sizes.

[Control & verification](06.md) · [Physical interaction](07.md) · [Learning](04.md) · GCBF+ · neural CBF · graph learning

Control design · Barrier functions · Feedback control · Formal · Hardware · Simulation · Crazyflie 2.1 swarm · MIT · [Code](https://github.com/MIT-REALM/gcbfplus) · [Full Text](https://arxiv.org/html/2401.14554v4)

**Evidence** — Theorem 1 and Section VII-B, Figures 12–13 (v4)

Published 2025 · [IEEE Transactions on Robotics](https://doi.org/10.1109/tro.2025.3530348)

**Conditions** — For the modeled multi-agent dynamics, the graph certificate must meet Definition 1 and its intersection must lie inside the safe set. Initialization inside that intersection and locally Lipschitz admissible control are required. Fitting a network on samples does not verify these premises.

**Does a local certificate scale to a swarm?**

A centralized collision check grows with the swarm. A local controller must still account for neighbors entering and leaving its observation range.

GCBF+ shares a graph-based barrier across agents and learns a decentralized control policy. The invariance argument relates the local safe sets to a joint safe set and explicitly handles changes in neighborhood membership.

In a position exchange experiment six Crazyflie drones flew 32 trials. The authors report no inter-drone collisions in those trials. The paper separately evaluates much larger populations numerically.

**Evidence limits** — The theorem assumes a valid graph barrier. Training on finite examples does not establish global validity. In the static obstacle test, lidar observations were simulated because the drones lacked lidar.

### arXiv 2308.09656

**[Safe Collision and Clamping Reaction for Parallel Robots During Human-Robot Collaboration](https://arxiv.org/abs/2308.09656)**

Aran Mohammad, Moritz Schappler, Tim-Lukas Habich, Tobias Ortmaier

arXiv 2023-08-18 · [IROS 2023](https://doi.org/10.1109/iros55552.2023.10341581)

Infers contact from proprioception and compares several ways to release a collision or a trapped object.

[Physical interaction](07.md) · clamping · human–robot collaboration · impedance · HRC · HRI

Human interaction · Contact control · Human interaction · Contact response · Empirical · Hardware · Planar parallel robot · [Full Text](https://arxiv.org/html/2308.09656v1)

**Evidence** — Figure 11 and conclusion (v1)

Published 2023 · [2023 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)](https://doi.org/10.1109/iros55552.2023.10341581)

**How quickly does a robot release contact?**

A parallel linkage can trap an object between moving parts. Simply reducing end-effector stiffness may leave a joint pressing on it.

The study estimates external forces from the robot’s own sensors and compares responses including withdrawal along the inferred force direction. Learned classifiers help distinguish clamping and identify the affected linkage.

In tests on a planar parallel robot across several speeds and stiffnesses, the authors report contact ended in under 130 ms in every tested collision and clamping case. Retraction was especially fast because it avoided a chain-identification step.

**Evidence limits** — Release time leaves peak force and injury risk unresolved. The test range and linkage geometry matter, and the reported collision-versus-clamping classifier accuracy was only 80%.

### arXiv 2307.01928

**[Robots That Ask For Help: Uncertainty Alignment for Large Language Model Planners](https://arxiv.org/abs/2307.01928)**

Allen Z. Ren, Anushri Dixit, Alexandra Bodrova, Sumeet Singh, Stephen Tu, Noah Brown, Peng Xu, Leila Takayama, Fei Xia, Jake Varley, Zhenjia Xu, Dorsa Sadigh, Andy Zeng, Anirudha Majumdar

arXiv 2023-07-04 · [CoRL 2023](https://proceedings.mlr.press/v229/ren23a.html)

Calibrates a set of plausible actions so the robot can request clarification when its instruction admits several readings.

[Planning](05.md) · [Model safety](02.md) · KnowNo · LLM · conformal prediction · HRI

Semantic safety · Foundation models · Uncertainty · Human interaction · Rules and task planning · Statistical · Hardware · Simulation · PyBullet and physical tabletop tasks · [Project](https://robot-help.github.io/) · [Full Text](https://arxiv.org/html/2307.01928v2)

**Evidence** — Sections 3 and 4.1–4.2, Figure 3 (v2)

Published 2023 · [Conference on Robot Learning](https://proceedings.mlr.press/v229/ren23a.html)

**Conditions** — Marginal plan success under the paper’s scenario distribution, calibration protocol and correct human disambiguation. Physical execution can still fail.

**When is a question worth asking?**

An ambiguous instruction can make a fluent planner choose the wrong object. Asking about every step would waste the operator’s time.

KnowNo calibrates a set of candidate choices using examples with known answers. A singleton lets the robot proceed. Multiple plausible choices provide a short clarification question.

The authors ran 200 trials per method and setting for single-step PyBullet rearrangement at a target success level of 0.85. They report close tracking of the target and fewer interventions than Simple Set at matched plan success in multi-step tabletop hardware tests.

**Evidence limits** — The probability statement concerns new scenarios sampled like calibration and assumes useful human answers. Selecting the intended object still leaves collision avoidance and grasp execution to other systems.

### arXiv 2301.13308

**[Can't Touch This: Real-Time, Safe Motion Planning and Control for Manipulators Under Uncertainty](https://arxiv.org/abs/2301.13308)**

Jonathan Michaux, Patrick Holmes, Bohao Zhang, Che Chen, Baiyue Wang, Shrey Sahgal, Tiancheng Zhang, Sidhartha Dey, Shreyas Kousik, Ram Vasudevan

arXiv 2023-01-30 · Venue unverified

Bounds tracking error under uncertain dynamics and uses conservative swept volumes and torque bounds to screen candidate arm motions.

[Physical interaction](07.md) · [Control & verification](06.md) · ARMOUR · reachability · robust tracking

Manipulation · Reachability · Motion planning · Motion planning · Formal · Hardware · Simulation · Kinova Gen3 · GPL-3.0 · [Project](https://roahmlab.github.io/armour/) · [Code](https://github.com/roahmlab/armour) · [Full Text](https://arxiv.org/html/2301.13308v1)

**Evidence** — Theorem 12 and Section X-B, Tables II–III (v1)

**Conditions** — Robust tracking requires valid inertial parameter intervals, the assumed inertia bounds, feasible torques and a rigidly attached load. Collision checks require conservative swept volumes and correct obstacle geometry.

**How does an uncertain payload change a collision check?**

A path that clears a shelf under a nominal model may require more torque than the arm can produce when carrying a heavier object.

ARMOUR bounds tracking error over a range of inertial parameters, computes torque envelopes and expands the swept geometry accordingly. The optimizer rejects motion families that cannot meet those limits.

In 100 randomized simulations with a straight-line high-level planner, ARMOUR reached 93% of goals with zero reported crashes. In the seven hard scenes it stopped safely in all seven with that planner. Using RRT* instead completed six of seven. The paper also describes a Kinova Gen3 demonstration moving a dumbbell of uncertain mass.

**Evidence limits** — The results separate safe stopping from task completion. The model assumes a rigidly attached load with parameters in the specified range. A slipping grasp changes the problem.

### arXiv 2104.14030

**[Measurement-Robust Control Barrier Functions: Certainty in Safety with Uncertainty in State](https://arxiv.org/abs/2104.14030)**

Ryan K. Cosner, Andrew W. Singletary, Andrew J. Taylor, Tamas G. Molnar, Katherine L. Bouman, Aaron D. Ames

arXiv 2021-04-28 · [IROS 2021](https://doi.org/10.1109/iros51168.2021.9636584)

Tightens barrier conditions using measurement error bounds so a controller can reason about the true state behind an estimate.

[Control & verification](06.md) · [Perception](03.md) · [Physical interaction](07.md) · MR-CBF · state estimation

Navigation · Barrier functions · Uncertainty · Action filtering · Formal · Hardware · Simulation · Segway with stereo vision

**Evidence** — Theorem 3 and Section IV, Figures 3–4

Published 2021 · [2021 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)](https://doi.org/10.1109/iros51168.2021.9636584)

**Conditions** — Forward invariance requires a certified initial state, valid estimation error and Lipschitz bounds, modeled dynamics and feasible robust barrier enforcement.

**Which state stays behind the boundary?**

A controller may respect a stopping boundary in its camera estimate while the physical vehicle has already crossed it.

The authors combine a backup maneuver with a measurement-robust barrier. Error bounds and sensitivity terms tighten the admissible controls so the barrier accounts for states compatible with the estimate.

In the stereo-vision Segway experiment, the ordinary backup-set controller kept the estimated state inside the safe region while the true state left it. The robust controller kept both inside in the reported test.

**Evidence limits** — The theorem needs valid error and regularity bounds plus a feasible control. A camera fault outside the assumed envelope breaks the link between estimate and physical state.

### arXiv 2011.02082

**[DeepReach: A Deep Learning Approach to High-Dimensional Reachability](https://arxiv.org/abs/2011.02082)**

Somil Bansal, Claire Tomlin

arXiv 2020-11-04 · [ICRA 2021](https://doi.org/10.1109/icra48506.2021.9561949)

Approximates a Hamilton–Jacobi value function using a sinusoidal network trained on the equation and its boundary data.

[Control & verification](06.md) · DeepReach · HJ reachability · neural PDE

Control design · Reachability · Certificate or set construction · Analysis · 9D collision and 10D passage problems · [Code](https://github.com/smlbansal/deepreach)

**Evidence** — Numerical examples, Figures 1–3

Published 2021 · [2021 IEEE International Conference on Robotics and Automation (ICRA)](https://doi.org/10.1109/icra48506.2021.9561949)

**What can a learned reachable tube miss?**

Pairwise collision checks can overlook states in which evading one vehicle leaves no escape from another. A grid for the joint game quickly becomes too large.

DeepReach represents the game value by a sinusoidal neural network. Boundary values and a residual from the Hamilton–Jacobi equation supply training signals without a fully solved reference grid.

The paper compares a low-dimensional slice against a grid solution and illustrates three-way interactions in a nine-dimensional pursuit game. A ten-dimensional passage task tests the approach beyond the collision example.

**Evidence limits** — Small residuals on samples can coexist with an inaccurate boundary elsewhere. A conservative set approximation or a separate error bound would be needed before using every predicted safe state as certified.

### arXiv 2010.15920

**[Recovery RL: Safe Reinforcement Learning with Learned Recovery Zones](https://arxiv.org/abs/2010.15920)**

Brijen Thananjeyan, Ashwin Balakrishna, Suraj Nair, Michael Luo, Krishnan Srinivasan, Minho Hwang, Joseph E. Gonzalez, Julian Ibarz, Chelsea Finn, Ken Goldberg

arXiv 2020-10-29 · [IEEE RA-L 2021](https://doi.org/10.1109/lra.2021.3070252)

Learns where violations are likely from prior experience and switches to a recovery policy in those regions.

[Learning](04.md) · [Physical interaction](07.md) · Recovery RL · risk critic

Navigation · Policy learning · Runtime monitoring · Controller takeover · Empirical · Hardware · Simulation · da Vinci Research Kit · MIT · [Code](https://github.com/abalakrishna123/recovery-rl)

**Evidence** — Evaluation Metric and Figure 6

Published 2021 · [IEEE Robotics and Automation Letters](https://doi.org/10.1109/lra.2021.3070252)

**When should a learner give up control?**

During exploration, a risky action can end an episode before a task policy learns anything useful. Optimizing a single reward also makes it hard to separate recovery from progress.

An offline risk critic estimates exposure to future constraint violations. When risk passes a threshold, a separate recovery policy takes over. Task learning can then focus on progress.

The study covers six simulated domains and a camera-based obstacle task on the da Vinci Research Kit. The authors report roughly three times the next best baseline’s ratio of successes to violations on hardware.

**Evidence limits** — That ratio can rise with more successes even if violations persist. Sparse coverage of dangerous states in the offline data can leave the critic overconfident.

### arXiv 2002.01591

**[Reachable Sets for Safe, Real-Time Manipulator Trajectory Design](https://arxiv.org/abs/2002.01591)**

Patrick Holmes, Shreyas Kousik, Bohao Zhang, Daphna Raz, Corina Barbalata, Matthew Johnson-Roberson, Ram Vasudevan

arXiv 2020-02-05 · [RSS 2020](https://doi.org/10.15607/rss.2020.xvi.100)

Precomputes joint motion sets including braking, then checks the swept volume of the whole arm before committing to a trajectory prefix.

[Planning](05.md) · [Physical interaction](07.md) · ARMTD · reachability · braking · robot arm

Manipulation · Reachability · Motion planning · Motion planning · Formal · Hardware · Simulation · Fetch arm · BSD-3-Clause · [Code](https://github.com/roahmlab/arm_planning)

**Evidence** — Theorem 11, hardware subsection and Appendix B

Published 2020 · [Robotics: Science and Systems XVI](https://doi.org/10.15607/rss.2020.xvi.100)

**Conditions** — The arm starts collision-free. Reachable sets must enclose the arm and its braking motion, and obstacle geometry must be valid for the planning horizon. Infeasibility triggers the previous safe stop.

**Why reserve a braking motion inside the plan?**

A collision check for the next command says little about whether a moving arm can stop when replanning misses its deadline.

ARMTD parameterizes joint trajectories with a braking suffix. It assembles conservative workspace sets online and checks the full arm against obstacles. A previous stopping motion remains available if a new plan cannot be certified.

The authors report collision-free simulated trials and show a Fetch arm replanning when obstacles are introduced during motion. The hardware demonstration distinguishes reactive planning from tracking a fixed path.

**Evidence limits** — A conservative set can reject motions that would have worked. A safe stop may leave the task unfinished, and unmodeled obstacle motion can invalidate the geometric check.

### arXiv 1801.08757

**[Safe Exploration in Continuous Action Spaces](https://arxiv.org/abs/1801.08757)**

Gal Dalal, Krishnamurthy Dvijotham, Matej Vecerik, Todd Hester, Cosmin Paduraru, Yuval Tassa

arXiv 2018-01-26 · Venue unverified

Learns a local linear constraint model from logged actions and derives a direct correction to a proposed action.

[Learning](04.md) · [Control & verification](06.md) · safety layer · action correction

Policy learning · Policy learning · Action filtering · Analysis · Simulation · Ball and Spaceship simulations · [Full Text](https://arxiv.org/html/1801.08757v1)

**Evidence** — Sections 5–7, equations 5–6 (v1)

[Version review](versions.md#arxiv-180108757)

**When is a single action projection enough?**

A policy proposes a continuous action that may cross a constraint at the next step.

The safety layer fits a local linear response to logged transitions. It projects the action onto a predicted feasible half-space.

The authors compare the layer with reward shaping in Ball and Spaceship. The projection can correct a command before the learner sees the penalty.

**Evidence limits** — The closed form assumes at most one active constraint. A learned one-step approximation can miss a violation in the underlying dynamics.
