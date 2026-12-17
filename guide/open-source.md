# Open source

[Index](../README.md) · [Resources](resources.md) · [Review policy](../CONTRIBUTING.md) · [arXiv BibTeX](papers.bib) · [Published BibTeX](published.bib)

Title links lead to the original arXiv record. Dates refer to first posting. Omitted attributes remain unverified.

24 unique papers.

### [SAFE: Multitask Failure Detection for Vision-Language-Action Models](https://arxiv.org/abs/2506.09937)

Qiao Gu, Yuanliang Ju, Shengxiang Sun, Igor Gilitschenski, Haruki Nishimura, Masha Itkina, Florian Shkurti

arXiv 2025-06-11 · [NeurIPS 2025](https://doi.org/10.52202/085713-1337)

Trains a failure score on internal policy features and tests whether alerts transfer to unseen tasks.

[Perception](03.md) · [Model safety](02.md) · SAFE · VLA · failure detection

Manipulation · Foundation models · Runtime monitoring · Empirical · Hardware · Simulation · OpenVLA, π₀ and π₀-FAST · MIT · [Project](https://vla-safe.github.io/) · [Code](https://github.com/vla-safe/SAFE)

**Evidence** — Abstract and real-world failure detection experiments

Published 2025 · [Advances in Neural Information Processing Systems 38](https://doi.org/10.52202/085713-1337)

### [Safe, Task-Consistent Manipulation with Operational Space Control Barrier Functions](https://arxiv.org/abs/2503.06736)

Daniel Morton, Marco Pavone

arXiv 2025-03-09 · [IROS 2025](https://doi.org/10.1109/iros60139.2025.11246389)

Preserves the priorities of an operational-space controller while imposing limits on workspace, arm geometry and singularities.

[Physical interaction](07.md) · [Control & verification](06.md) · OSCBF · CBF · operational space

Manipulation · Barrier functions · Contact control · Empirical · Hardware · Simulation · Franka Emika Panda · MIT · [Project](https://stanfordasl.github.io/oscbf/) · [Code](https://github.com/StanfordASL/oscbf) · [Full Text](https://arxiv.org/html/2503.06736v3)

**Evidence** — Hardware evaluation and Figure 6B (v3)

Published 2025 · [2025 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)](https://doi.org/10.1109/iros60139.2025.11246389)

[Reading notes](featured.md) — Which task should yield when a robot arm approaches a limit?

### [Unpacking Failure Modes of Generative Policies: Runtime Monitoring of Consistency and Progress](https://arxiv.org/abs/2410.04640)

Christopher Agia, Rohan Sinha, Jingyun Yang, Zi-ang Cao, Rika Antonova, Marco Pavone, Jeannette Bohg

arXiv 2024-10-06 · [CoRL 2024](https://proceedings.mlr.press/v270/agia25a.html)

Pairs a quick action-consistency test with a visual check for policies that act smoothly but stop making progress.

[Perception](03.md) · [Model safety](02.md) · [Physical interaction](07.md) · Sentinel · VLM · diffusion policy

Manipulation · Foundation models · Empirical · Hardware · Simulation · Mobile manipulation · MIT · [Code](https://github.com/agiachris/sentinel)

**Evidence** — Abstract and real-world mobile manipulation evaluation

Published 2025 · [Conference on Robot Learning](https://proceedings.mlr.press/v270/agia25a.html)

### [SAFER-Splat: A Control Barrier Function for Safe Navigation with Online Gaussian Splatting Maps](https://arxiv.org/abs/2409.09868)

Timothy Chen, Aiden Swann, Javier Yu, Ola Shorinwa, Riku Murai, Monroe Kennedy III, Mac Schwager

arXiv 2024-09-15 · [ICRA 2025](https://doi.org/10.1109/icra55743.2025.11128723)

Updates barrier constraints as onboard mapping adds scene geometry and evaluates whether the filtered motion maintains obstacle clearance.

[Control & verification](06.md) · [Perception](03.md) · [Physical interaction](07.md) · SAFER-Splat · CBF · Gaussian splatting

Navigation · Barrier functions · Motion planning · Runtime monitoring · Analysis · Hardware · Simulation · Teleoperated drone · MIT · [Project](https://chengine.github.io/safer-splat) · [Code](https://github.com/chengine/safer-splat) · [Full Text](https://arxiv.org/html/2409.09868v1)

**Evidence** — Figure 4 and real-world experiments (v1)

Published 2025 · [2025 IEEE International Conference on Robotics and Automation (ICRA)](https://doi.org/10.1109/icra55743.2025.11128723)

[Reading notes](featured.md) — Can a safety filter work while its map is still growing?

### [Gameplay Filters: Robust Zero-Shot Safety through Adversarial Imagination](https://arxiv.org/abs/2405.00846)

Duy P. Nguyen, Kai-Chieh Hsu, Wenhao Yu, Jie Tan, Jaime F. Fisac

arXiv 2024-05-01 · [CoRL 2024](https://proceedings.mlr.press/v270/nguyen25a.html)

Rolls out a safety strategy against a learned disturbance policy to decide when to override the task controller.

[Control & verification](06.md) · [Physical interaction](07.md) · gameplay filter · adversarial training

Locomotion · Runtime monitoring · Empirical · Hardware · Simulation · Spirit S40 and Unitree Go2 quadrupeds · MIT · [Demo](https://saferobotics.org/research/gameplay-filter) · [Code](https://github.com/SafeRoboticsLab/Gameplay-Filters)

**Evidence** — Physical tugging tests on Spirit S40 and Unitree Go2

Published 2025 · [Conference on Robot Learning](https://proceedings.mlr.press/v270/nguyen25a.html)

### [CBFKIT: A Control Barrier Function Toolbox for Robotics Applications](https://arxiv.org/abs/2404.07158)

Mitchell Black, Georgios Fainekos, Bardh Hoxha, Hideki Okamoto, Danil Prokhorov

arXiv 2024-04-10 · [IROS 2024](https://doi.org/10.1109/IROS58592.2024.10801431)

Packages deterministic and stochastic barrier controllers with ROS support and tests clearance around a person on a mobile robot.

[Control & verification](06.md) · [Physical interaction](07.md) · CBFKit · CBF · ROS

Control design · Barrier functions · Infrastructure · Hardware · Simulation · Toyota Human Support Robot · BSD-3-Clause · [Code](https://github.com/bardhh/cbfkit) · [Full Text](https://arxiv.org/html/2404.07158v1)

**Evidence** — Section IV and Figure 4 (v1)

Published 2024 · [2024 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)](https://doi.org/10.1109/IROS58592.2024.10801431)

[Reading notes](featured.md) — What does a hardware demonstration validate in a safety toolbox?

### [Splat-Nav: Safe Real-Time Robot Navigation in Gaussian Splatting Maps](https://arxiv.org/abs/2403.02751)

Timothy Chen, Ola Shorinwa, Joseph Bruno, Aiden Swann, Javier Yu, Weijia Zeng, Keiko Nagami, Philip Dames, Mac Schwager

arXiv 2024-03-05 · [IEEE T-RO 2025](https://doi.org/10.1109/tro.2025.3552348)

Builds safe corridors directly from ellipsoidal scene elements and pairs the planner with online camera localization in the same map.

[Planning](05.md) · [Perception](03.md) · [Physical interaction](07.md) · Splat-Nav · Gaussian splatting · safe corridors

Navigation · Motion planning · Formal · Hardware · Simulation · Camera-equipped drone · MIT · [Project](https://chengine.github.io/splatnav/) · [Code](https://github.com/chengine/splatnav) · [Full Text](https://arxiv.org/html/2403.02751v3)

**Evidence** — Proposition 2, hardware discussion around Figure 9 and Appendix B (v3)

Published 2025 · [IEEE Transactions on Robotics](https://doi.org/10.1109/tro.2025.3552348)

**Conditions** — The corridor construction excludes the modeled ellipsoids for the assumed robot geometry and collision tests. Physical safety additionally requires a faithful map, localization and tracking within the corridor.

[Reading notes](featured.md) — Can a safe map corridor still lead to a collision?

### [GCBF+: A Neural Graph Control Barrier Function Framework for Distributed Safe Multi-Agent Control](https://arxiv.org/abs/2401.14554)

Songyuan Zhang, Oswin So, Kunal Garg, Chuchu Fan

arXiv 2024-01-25 · [IEEE T-RO 2025](https://doi.org/10.1109/tro.2025.3530348)

Learns a local certificate over a changing neighborhood graph to coordinate decentralized control across different swarm sizes.

[Control & verification](06.md) · [Physical interaction](07.md) · [Learning](04.md) · GCBF+ · neural CBF · graph learning

Control design · Barrier functions · Formal · Hardware · Simulation · Crazyflie 2.1 swarm · MIT · [Code](https://github.com/MIT-REALM/gcbfplus) · [Full Text](https://arxiv.org/html/2401.14554v4)

**Evidence** — Theorem 1 and Section VII-B, Figures 12–13 (v4)

Published 2025 · [IEEE Transactions on Robotics](https://doi.org/10.1109/tro.2025.3530348)

**Conditions** — For the modeled multi-agent dynamics, the graph certificate must meet Definition 1 and its intersection must lie inside the safe set. Initialization inside that intersection and locally Lipschitz admissible control are required. Fitting a network on samples does not verify these premises.

[Reading notes](featured.md) — Does a local certificate scale to a swarm?

### [Fossil 2.0: Formal Certificate Synthesis for the Verification and Control of Dynamical Models](https://arxiv.org/abs/2311.09793)

Alec Edwards, Andrea Peruffo, Alessandro Abate

arXiv 2023-11-16 · [HSCC 2024](https://doi.org/10.1145/3641513.3651398)

Generates candidate certificates and lets a solver challenge them, supporting both continuous and discrete models alongside controller synthesis.

[Control & verification](06.md) · Fossil · SMT · neural certificates

Control design · Certificates · Infrastructure · BSD-3-Clause · [Code](https://github.com/oxford-oxcav/fossil)

**Evidence** — Abstract

Published 2024 · [Proceedings of the 27th ACM International Conference on Hybrid Systems: Computation and Control](https://doi.org/10.1145/3641513.3651398)

### [Safety-Gymnasium: A Unified Safe Reinforcement Learning Benchmark](https://arxiv.org/abs/2310.12567)

Jiaming Ji, Borong Zhang, Jiayi Zhou, Xuehai Pan, Weidong Huang, Ruiyang Sun, Yiran Geng, Yifan Zhong, Juntao Dai, Yaodong Yang

arXiv 2023-10-19 · [NeurIPS 2023](https://doi.org/10.52202/075280-0831)

Pairs a constrained learning suite with baselines for comparing cost and return across observation modalities.

[Evaluation](08.md) · [Learning](04.md) · Safety-Gymnasium · SafePO

Policy learning · Benchmarking · Infrastructure · Simulation · Single- and multi-agent environments · Apache-2.0 · [Code](https://github.com/PKU-Alignment/safety-gymnasium)

**Evidence** — Abstract

Published 2023 · [Advances in Neural Information Processing Systems 36](https://doi.org/10.52202/075280-0831)

### [SafeDreamer: Safe Reinforcement Learning with World Models](https://arxiv.org/abs/2307.07176)

Weidong Huang, Jiaming Ji, Chunhe Xia, Borong Zhang, Yaodong Yang

arXiv 2023-07-14 · [ICLR 2024](https://proceedings.iclr.cc/paper_files/paper/2024/hash/ece182f93af26c64187ba3f7dfd4309a-Abstract-Conference.html)

Incorporates predicted costs into world-model planning and compares behavior with vector and visual observations.

[Learning](04.md) · SafeDreamer · world model · Lagrangian

Policy learning · Policy learning · Empirical · Simulation · Safety-Gymnasium · Apache-2.0 · [Code](https://github.com/PKU-Alignment/SafeDreamer)

**Evidence** — Abstract

Published 2024 · [International Conference on Learning Representations](https://proceedings.iclr.cc/paper_files/paper/2024/hash/ece182f93af26c64187ba3f7dfd4309a-Abstract-Conference.html)

### [REFLECT: Summarizing Robot Experiences for Failure Explanation and Correction](https://arxiv.org/abs/2306.15724)

Zeyi Liu, Arpit Bahety, Shuran Song

arXiv 2023-06-27 · [CoRL 2023](https://proceedings.mlr.press/v229/liu23g.html)

Summarizes a robot’s multisensory history at multiple levels to explain a failure and give a planner information for a corrective attempt.

[Perception](03.md) · [Model safety](02.md) · REFLECT · LLM · RoboFail

Manipulation · Foundation models · Empirical · RoboFail · MIT · [Project](https://robot-reflect.github.io/) · [Code](https://github.com/real-stanford/reflect)

**Evidence** — Abstract

Published 2023 · [Conference on Robot Learning](https://proceedings.mlr.press/v229/liu23g.html)

### [SafeDiffuser: Safe Planning with Diffusion Probabilistic Models](https://arxiv.org/abs/2306.00148)

Wei Xiao, Tsun-Hsuan Wang, Chuang Gan, Daniela Rus

arXiv 2023-05-31 · [ICLR 2025](https://proceedings.iclr.cc/paper_files/paper/2025/hash/f95606d8e870020085990d9650b4f2a1-Abstract-Conference.html)

Enforces constraints during denoising and examines how finite-time invariance affects generated trajectories before execution.

[Planning](05.md) · [Control & verification](06.md) · SafeDiffuser · diffusion · CBF

Motion planning · Barrier functions · Motion planning · Analysis · Maze, locomotion and manipulation tasks · MIT · [Project](https://safediffuser.github.io/safediffuser/) · [Code](https://github.com/Weixy21/SafeDiffuser)

**Evidence** — Abstract

Published 2025 · [International Conference on Learning Representations](https://proceedings.iclr.cc/paper_files/paper/2025/hash/f95606d8e870020085990d9650b4f2a1-Abstract-Conference.html)

### [OmniSafe: An Infrastructure for Accelerating Safe Reinforcement Learning Research](https://arxiv.org/abs/2305.09304)

Jiaming Ji, Jiayi Zhou, Borong Zhang, Juntao Dai, Xuehai Pan, Ruiyang Sun, Weidong Huang, Yiran Geng, Mickel Liu, Yaodong Yang

arXiv 2023-05-16 · [JMLR 2024](https://jmlr.org/papers/v25/23-0681.html)

Organizes constrained reinforcement learning implementations behind a common framework for experimental comparisons.

[Learning](04.md) · [Evaluation](08.md) · OmniSafe · safe RL

Policy learning · Policy learning · Infrastructure · Apache-2.0 · [Code](https://github.com/PKU-Alignment/omnisafe)

**Evidence** — Abstract

Published 2024 · [Journal of Machine Learning Research](https://jmlr.org/papers/v25/23-0681.html)

### [CATNIPS: Collision Avoidance Through Neural Implicit Probabilistic Scenes](https://arxiv.org/abs/2302.12931)

Timothy Chen, Preston Culbertson, Mac Schwager

arXiv 2023-02-24 · [IEEE T-RO 2024](https://doi.org/10.1109/tro.2024.3386394)

Precomputes a region of unacceptable collision probability from a scene model to accelerate trajectory planning under a specified risk threshold.

[Planning](05.md) · [Perception](03.md) · [Physical interaction](07.md) · CATNIPS · NeRF · chance constraints

Navigation · Uncertainty · Motion planning · Statistical · Hardware · Simulation · Flightroom drone with a pre-trained static NeRF · MIT · [Project](https://chengine.github.io/catnips) · [Code](https://github.com/chengine/catnips) · [Full Text](https://arxiv.org/html/2302.12931v3)

**Evidence** — Theorem 1, Equation 20 and Flightroom drone experiments (v3)

Published 2024 · [IEEE Transactions on Robotics](https://doi.org/10.1109/tro.2024.3386394)

**Conditions** — The bound concerns a pose outside the computed unsafe region under the NeRF-derived Poisson model, robot geometry and collision offset assumptions. Real-world frequencies depend on model fidelity.

### [Constrained Decision Transformer for Offline Safe Reinforcement Learning](https://arxiv.org/abs/2302.07351)

Zuxin Liu, Zijian Guo, Yihang Yao, Zhepeng Cen, Wenhao Yu, Tingnan Zhang, Ding Zhao

arXiv 2023-02-14 · [ICML 2023](https://proceedings.mlr.press/v202/liu23m.html)

Conditions sequence predictions on returns and constraint budgets to adapt an offline policy to new thresholds at evaluation time.

[Learning](04.md) · [Evaluation](08.md) · CDT · offline safe RL · decision transformer

Policy learning · Policy learning · Empirical · Apache-2.0 · [Code](https://github.com/liuzuxin/OSRL)

**Evidence** — Abstract

Published 2023 · [International Conference on Machine Learning](https://proceedings.mlr.press/v202/liu23m.html)

### [Can't Touch This: Real-Time, Safe Motion Planning and Control for Manipulators Under Uncertainty](https://arxiv.org/abs/2301.13308)

Jonathan Michaux, Patrick Holmes, Bohao Zhang, Che Chen, Baiyue Wang, Shrey Sahgal, Tiancheng Zhang, Sidhartha Dey, Shreyas Kousik, Ram Vasudevan

arXiv 2023-01-30 · Venue unverified

Bounds tracking error under uncertain dynamics and uses conservative swept volumes and torque bounds to screen candidate arm motions.

[Physical interaction](07.md) · [Control & verification](06.md) · ARMOUR · reachability · robust tracking

Manipulation · Reachability · Motion planning · Formal · Hardware · Simulation · Kinova Gen3 · GPL-3.0 · [Project](https://roahmlab.github.io/armour/) · [Code](https://github.com/roahmlab/armour) · [Full Text](https://arxiv.org/html/2301.13308v1)

**Evidence** — Theorem 12 and Section X-B, Tables II–III (v1)

**Conditions** — Robust tracking requires valid inertial parameter intervals, the assumed inertia bounds, feasible torques and a rigidly attached load. Collision checks require conservative swept volumes and correct obstacle geometry.

[Reading notes](featured.md) — How does an uncertain payload change a collision check?

### [SafeBench: A Benchmarking Platform for Safety Evaluation of Autonomous Vehicles](https://arxiv.org/abs/2206.09682)

Chejian Xu, Wenhao Ding, Weijie Lyu, Zuxin Liu, Shuai Wang, Yihan He, Hanjiang Hu, Ding Zhao, Bo Li

arXiv 2022-06-20 · [NeurIPS 2022](https://doi.org/10.52202/068431-1861)

Combines driving scenarios, route variations and agent observations to test performance under safety-critical conditions.

[Evaluation](08.md) · SafeBench · autonomous driving

Navigation · Benchmarking · Infrastructure · Simulation · Driving simulator · MIT · [Code](https://github.com/trust-ai/SafeBench)

**Evidence** — Abstract

Published 2022 · [Advances in Neural Information Processing Systems 35](https://doi.org/10.52202/068431-1861)

### [Safe Nonlinear Control Using Robust Neural Lyapunov-Barrier Functions](https://arxiv.org/abs/2109.06697)

Charles Dawson, Zengyi Qin, Sicun Gao, Chuchu Fan

arXiv 2021-09-14 · [CoRL 2021](https://proceedings.mlr.press/v164/dawson22a.html)

Learns a joint stability and safety certificate across uncertain dynamics and uses it to constrain feedback.

[Control & verification](06.md) · [Learning](04.md) · rCLBF · neural certificates · CBF

Control design · Barrier functions · Certificates · Formal · Simulation · Tracking, flight and rendezvous · BSD-3-Clause · [Code](https://github.com/MIT-REALM/neural_clbf)

**Evidence** — Definition 3, Theorem 1 and discussion of finite training samples

Published 2022 · [Conference on Robot Learning](https://proceedings.mlr.press/v164/dawson22a.html)

**Conditions** — The dynamics must be affine in uncertain parameters inside the scenario convex hull. Safety and stability require the certificate inequalities across the relevant domain with feasible feedback. Sampled training loss alone cannot establish those inequalities.

### [safe-control-gym: a Unified Benchmark Suite for Safe Learning-based Control and Reinforcement Learning in Robotics](https://arxiv.org/abs/2109.06325)

Zhaocong Yuan, Adam W. Hall, Siqi Zhou, Lukas Brunke, Melissa Greeff, Jacopo Panerati, Angela P. Schoellig

arXiv 2021-09-13 · [IEEE RA-L 2022](https://doi.org/10.1109/lra.2022.3196132)

Exposes dynamics, constraints and repeatable disturbances for comparisons between control and learning methods.

[Evaluation](08.md) · [Control & verification](06.md) · safe-control-gym · benchmarking

Control design · Benchmarking · Infrastructure · Simulation · Cart-pole and quadrotor · MIT · [Code](https://github.com/learnsyslab/safe-control-gym)

**Evidence** — Abstract

Published 2022 · [IEEE Robotics and Automation Letters](https://doi.org/10.1109/lra.2022.3196132)

### [Recovery RL: Safe Reinforcement Learning with Learned Recovery Zones](https://arxiv.org/abs/2010.15920)

Brijen Thananjeyan, Ashwin Balakrishna, Suraj Nair, Michael Luo, Krishnan Srinivasan, Minho Hwang, Joseph E. Gonzalez, Julian Ibarz, Chelsea Finn, Ken Goldberg

arXiv 2020-10-29 · [IEEE RA-L 2021](https://doi.org/10.1109/lra.2021.3070252)

Learns where violations are likely from prior experience and switches to a recovery policy in those regions.

[Learning](04.md) · [Physical interaction](07.md) · Recovery RL · risk critic

Navigation · Policy learning · Runtime monitoring · Empirical · Hardware · Simulation · da Vinci Research Kit · MIT · [Code](https://github.com/abalakrishna123/recovery-rl)

**Evidence** — Evaluation Metric and Figure 6

Published 2021 · [IEEE Robotics and Automation Letters](https://doi.org/10.1109/lra.2021.3070252)

[Reading notes](featured.md) — When should a learner give up control?

### [Reachable Sets for Safe, Real-Time Manipulator Trajectory Design](https://arxiv.org/abs/2002.01591)

Patrick Holmes, Shreyas Kousik, Bohao Zhang, Daphna Raz, Corina Barbalata, Matthew Johnson-Roberson, Ram Vasudevan

arXiv 2020-02-05 · [RSS 2020](https://doi.org/10.15607/rss.2020.xvi.100)

Precomputes joint motion sets including braking, then checks the swept volume of the whole arm before committing to a trajectory prefix.

[Planning](05.md) · [Physical interaction](07.md) · ARMTD · reachability · braking · robot arm

Manipulation · Reachability · Motion planning · Formal · Hardware · Simulation · Fetch arm · BSD-3-Clause · [Code](https://github.com/roahmlab/arm_planning)

**Evidence** — Theorem 11, hardware subsection and Appendix B

Published 2020 · [Robotics: Science and Systems XVI](https://doi.org/10.15607/rss.2020.xvi.100)

**Conditions** — The arm starts collision-free. Reachable sets must enclose the arm and its braking motion, and obstacle geometry must be valid for the planning horizon. Infeasibility triggers the previous safe stop.

[Reading notes](featured.md) — Why reserve a braking motion inside the plan?

### [FASTER: Fast and Safe Trajectory Planner for Navigation in Unknown Environments](https://arxiv.org/abs/2001.04420)

Jesus Tordesillas, Brett T. Lopez, Michael Everett, Jonathan P. How

arXiv 2020-01-09 · [IEEE T-RO 2021](https://github.com/mit-acl/faster)

Plans through unknown space while reserving a stopping alternative in already observed free space.

[Planning](05.md) · [Physical interaction](07.md) · FASTER · backup trajectory · MIQP

Navigation · Motion planning · Empirical · Hardware · Simulation · UAV and skid-steer ground robot · BSD-3-Clause · [Code](https://github.com/mit-acl/faster)

**Evidence** — Abstract, hardware tests with UAV and ground robot

### [Safe Model-based Reinforcement Learning with Stability Guarantees](https://arxiv.org/abs/1705.08551)

Felix Berkenkamp, Matteo Turchetta, Angela P. Schoellig, Andreas Krause

arXiv 2017-05-23 · [NeurIPS 2017](https://proceedings.neurips.cc/paper/2017/hash/766ebcd59621e305170616ba3d3dac32-Abstract.html)

Expands a certified region of attraction as a statistical dynamics model becomes better constrained by observations.

[Learning](04.md) · [Control & verification](06.md) · Gaussian process · Lyapunov · model-based RL

Policy learning · Certificates · Policy learning · Uncertainty · Statistical · Simulation · Inverted pendulum · MIT · [Code](https://github.com/befelix/safe_learning)

**Evidence** — Theorem 4 and inverted pendulum experiment

Published 2017 · [Advances in Neural Information Processing Systems](https://proceedings.neurips.cc/paper/2017/hash/766ebcd59621e305170616ba3d3dac32-Abstract.html)

**Conditions** — Safe expansion relies on a known initial stabilizing region, regularity bounds, a bounded model error in the stated kernel space and sub-Gaussian noise. The probability statement depends on the confidence construction.
