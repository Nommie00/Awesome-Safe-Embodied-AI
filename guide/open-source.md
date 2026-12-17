# Open source

[Index](../README.md) · [Resources](resources.md) · [Review policy](../CONTRIBUTING.md) · [BibTeX](papers.bib)

Title links lead to the original arXiv record. Dates refer to first posting. Omitted attributes remain unverified.

11 unique papers.

### [SAFE: Multitask Failure Detection for Vision-Language-Action Models](https://arxiv.org/abs/2506.09937)

Qiao Gu, Yuanliang Ju, Shengxiang Sun, Igor Gilitschenski, Haruki Nishimura, Masha Itkina, Florian Shkurti

arXiv 2025-06-11 · [NeurIPS 2025](https://api.crossref.org/works/10.52202/085713-1337)

Trains a failure score on internal policy features and tests whether alerts transfer to unseen tasks.

[Perception](03.md) · [Model safety](02.md) · SAFE · VLA · failure detection

Empirical · Hardware · Simulation · OpenVLA, π₀ and π₀-FAST · MIT · [Project](https://vla-safe.github.io/) · [Code](https://github.com/vla-safe/SAFE)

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

### [Safety-Gymnasium: A Unified Safe Reinforcement Learning Benchmark](https://arxiv.org/abs/2310.12567)

Jiaming Ji, Borong Zhang, Jiayi Zhou, Xuehai Pan, Weidong Huang, Ruiyang Sun, Yiran Geng, Yifan Zhong, Juntao Dai, Yaodong Yang

arXiv 2023-10-19 · [NeurIPS 2023](https://api.crossref.org/works/10.52202/075280-0831)

Pairs a constrained learning suite with baselines for comparing cost and return across observation modalities.

[Evaluation](08.md) · [Learning](04.md) · Safety-Gymnasium · SafePO

Infrastructure · Simulation · Single- and multi-agent environments · Apache-2.0 · [Code](https://github.com/PKU-Alignment/safety-gymnasium)

### [SafeDreamer: Safe Reinforcement Learning with World Models](https://arxiv.org/abs/2307.07176)

Weidong Huang, Jiaming Ji, Chunhe Xia, Borong Zhang, Yaodong Yang

arXiv 2023-07-14 · [ICLR 2024](https://proceedings.iclr.cc/paper_files/paper/2024/hash/ece182f93af26c64187ba3f7dfd4309a-Abstract-Conference.html)

Incorporates predicted costs into world-model planning and compares behavior with vector and visual observations.

[Learning](04.md) · SafeDreamer · world model · Lagrangian

Empirical · Simulation · Safety-Gymnasium · Apache-2.0 · [Code](https://github.com/PKU-Alignment/SafeDreamer)

### [OmniSafe: An Infrastructure for Accelerating Safe Reinforcement Learning Research](https://arxiv.org/abs/2305.09304)

Jiaming Ji, Jiayi Zhou, Borong Zhang, Juntao Dai, Xuehai Pan, Ruiyang Sun, Weidong Huang, Yiran Geng, Mickel Liu, Yaodong Yang

arXiv 2023-05-16 · [JMLR 2024](https://jmlr.org/papers/v25/23-0681.html)

Organizes constrained reinforcement learning implementations behind a common framework for experimental comparisons.

[Learning](04.md) · [Evaluation](08.md) · OmniSafe · safe RL

Infrastructure · Apache-2.0 · [Code](https://github.com/PKU-Alignment/omnisafe)

### [SafeBench: A Benchmarking Platform for Safety Evaluation of Autonomous Vehicles](https://arxiv.org/abs/2206.09682)

Chejian Xu, Wenhao Ding, Weijie Lyu, Zuxin Liu, Shuai Wang, Yihan He, Hanjiang Hu, Ding Zhao, Bo Li

arXiv 2022-06-20 · [NeurIPS 2022](https://api.crossref.org/works/10.52202/068431-1861)

Combines driving scenarios, route variations and agent observations to test performance under safety-critical conditions.

[Evaluation](08.md) · SafeBench · autonomous driving

Infrastructure · Simulation · Driving simulator · MIT · [Code](https://github.com/trust-ai/SafeBench)

### [Safe Nonlinear Control Using Robust Neural Lyapunov-Barrier Functions](https://arxiv.org/abs/2109.06697)

Charles Dawson, Zengyi Qin, Sicun Gao, Chuchu Fan

arXiv 2021-09-14 · [CoRL 2021](https://proceedings.mlr.press/v164/dawson22a.html)

Learns a joint stability and safety certificate across uncertain dynamics and uses it to constrain feedback.

[Control & verification](06.md) · [Learning](04.md) · rCLBF · neural certificates

Formal · Simulation · Tracking, flight and rendezvous · BSD-3-Clause · [Code](https://github.com/MIT-REALM/neural_clbf)

**Conditions** — The dynamics must be affine in uncertain parameters inside the scenario convex hull. Safety and stability require the certificate inequalities across the relevant domain with feasible feedback. Sampled training loss alone cannot establish those inequalities.

### [safe-control-gym: a Unified Benchmark Suite for Safe Learning-based Control and Reinforcement Learning in Robotics](https://arxiv.org/abs/2109.06325)

Zhaocong Yuan, Adam W. Hall, Siqi Zhou, Lukas Brunke, Melissa Greeff, Jacopo Panerati, Angela P. Schoellig

arXiv 2021-09-13 · [IEEE RA-L 2022](https://api.crossref.org/works/10.1109/lra.2022.3196132)

Exposes dynamics, constraints and repeatable disturbances for comparisons between control and learning methods.

[Evaluation](08.md) · [Control & verification](06.md) · safe-control-gym · benchmarking

Infrastructure · Simulation · Cart-pole and quadrotor · MIT · [Code](https://github.com/learnsyslab/safe-control-gym)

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
