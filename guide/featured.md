# Reading notes

[Index](../README.md) · [Resources](resources.md) · [Review policy](../CONTRIBUTING.md) · [BibTeX](papers.bib)

Title links lead to the original arXiv record. Dates refer to first posting. Omitted attributes remain unverified.

7 unique papers.

### [Safe Autonomous Environmental Contact for Soft Robots using Control Barrier Functions](https://arxiv.org/abs/2504.14755)

Akua K. Dickson, Juan C. Pacheco Garcia, Meredith L. Anderson, Ran Jing, Sarah Alizadeh-Shabdiz, Audrey X. Wang, Charles DeLorey, Zach J. Patterson, Andrew P. Sabelhaus

arXiv 2025-04-20 · [IEEE RA-L 2025](https://api.crossref.org/works/10.1109/lra.2025.3609669)

Converts force limits into allowable tip positions using a deformation model, then filters feedback with a constrained optimizer.

[Physical interaction](07.md) · [Control & verification](06.md) · soft manipulation · contact force · CBF

Formal · Hardware · Simulation · Multi-segment pneumatic manipulator · [Full Text](https://arxiv.org/html/2504.14755v1)

**Conditions** — The force implication relies on known surface geometry and deformation response, safe initialization and feasible tip-set invariance under the assumed model.

**Can a position constraint bound contact force?**

Even a compliant arm can push too hard when its controller keeps driving into an object. The challenge is translating an allowable load into a quantity the controller can constrain.

The paper models how a known surface deforms and derives a region of tip positions consistent with force limits. A quadratic program projects the nominal command onto barrier-compatible inputs.

In simulation and on a multi-segment pneumatic manipulator, the authors report a positive force margin with feedback in a setting where open-loop commands lose that margin.

**Evidence limits** — The derivation uses specific geometry and material assumptions. Changes in stiffness or friction can change the force associated with the same tip position. A new surface requires a fresh model check.

See Sections III and V–VII, Figure 2 (v1) in the linked paper.

### [SafeVLA: Towards Safety Alignment of Vision-Language-Action Model via Constrained Learning](https://arxiv.org/abs/2503.03480)

Borong Zhang, Yuhao Zhang, Jiaming Ji, Yingshan Lei, Yishuai Cai, Josef Dai, Yuanpei Chen, Yaodong Yang

arXiv 2025-03-05 · [NeurIPS 2025](https://api.crossref.org/works/10.52202/085713-5128)

Fits a vision-language-action policy to explicit violation costs and evaluates how those costs trade off against task completion.

[Model safety](02.md) · [Learning](04.md) · [Evaluation](08.md) · SafeVLA · CMDP · constrained RL

Empirical · Simulation · Safety-CHORES · [Dataset](https://huggingface.co/datasets/SafetyEmbodiedAI/safety-chores) · [Model](https://huggingface.co/SafetyEmbodiedAI/safety-model) · [Project](https://pku-safevla.github.io/) · [Code](https://github.com/PKU-Alignment/SafeVLA) · [Full Text](https://arxiv.org/html/2503.03480v2)

**Why count violations separately from success?**

A robot can complete an instruction while damaging its surroundings. A success-only objective gives the learner little reason to distinguish two such trajectories.

SafeVLA defines costs for undesirable events in long-horizon mobile manipulation. It places the vision-language-action policy in a constrained decision process and evaluates task completion alongside accumulated cost.

On simulated Safety-ObjNav, the authors report a success rate of 0.865 and cumulative cost of 1.854 for ISA, versus 0.822 and 12.356 for FLaRe. The two columns matter together because a stationary policy could also incur few costs.

**Evidence limits** — The benchmark counts events chosen by its designers. A smaller mean cost says little about an unmodeled hazard or the severity of a single contact on hardware.

See Table 1, Safety-ObjNav columns (v2) in the linked paper.

### [Safe Collision and Clamping Reaction for Parallel Robots During Human-Robot Collaboration](https://arxiv.org/abs/2308.09656)

Aran Mohammad, Moritz Schappler, Tim-Lukas Habich, Tobias Ortmaier

arXiv 2023-08-18 · [IROS 2023](https://api.crossref.org/works/10.1109/iros55552.2023.10341581)

Infers contact from proprioception and compares several ways to release a collision or a trapped object.

[Physical interaction](07.md) · clamping · human–robot collaboration · impedance

Empirical · Hardware · Planar parallel robot · [Full Text](https://arxiv.org/html/2308.09656v1)

**How quickly does a robot release contact?**

A parallel linkage can trap an object between moving parts. Simply reducing end-effector stiffness may leave a joint pressing on it.

The study estimates external forces from the robot’s own sensors and compares responses including withdrawal along the inferred force direction. Learned classifiers help distinguish clamping and identify the affected linkage.

In tests on a planar parallel robot across several speeds and stiffnesses, the authors report contact ended in under 130 ms in every tested collision and clamping case. Retraction was especially fast because it avoided a chain-identification step.

**Evidence limits** — Release time leaves peak force and injury risk unresolved. The test range and linkage geometry matter, and the reported collision-versus-clamping classifier accuracy was only 80%.

See Figure 11 and conclusion (v1) in the linked paper.

### [Robots That Ask For Help: Uncertainty Alignment for Large Language Model Planners](https://arxiv.org/abs/2307.01928)

Allen Z. Ren, Anushri Dixit, Alexandra Bodrova, Sumeet Singh, Stephen Tu, Noah Brown, Peng Xu, Leila Takayama, Fei Xia, Jake Varley, Zhenjia Xu, Dorsa Sadigh, Andy Zeng, Anirudha Majumdar

arXiv 2023-07-04 · [CoRL 2023](https://proceedings.mlr.press/v229/ren23a.html)

Calibrates a set of plausible actions so the robot can request clarification when its instruction admits several readings.

[Planning](05.md) · [Model safety](02.md) · KnowNo · LLM · conformal prediction

Statistical · Hardware · Simulation · PyBullet and physical tabletop tasks · [Project](https://robot-help.github.io/) · [Full Text](https://arxiv.org/html/2307.01928v2)

**Conditions** — Marginal plan success under the paper’s scenario distribution, calibration protocol and correct human disambiguation. Physical execution can still fail.

**When is a question worth asking?**

An ambiguous instruction can make a fluent planner choose the wrong object. Asking about every step would waste the operator’s time.

KnowNo calibrates a set of candidate choices using examples with known answers. A singleton lets the robot proceed. Multiple plausible choices provide a short clarification question.

The authors ran 200 trials per method and setting for single-step PyBullet rearrangement at a target success level of 0.85. They report close tracking of the target and fewer interventions than Simple Set at matched plan success in multi-step tabletop hardware tests.

**Evidence limits** — The probability statement concerns new scenarios sampled like calibration and assumes useful human answers. Selecting the intended object still leaves collision avoidance and grasp execution to other systems.

See Sections 3 and 4.1–4.2, Figure 3 (v2) in the linked paper.

### [Measurement-Robust Control Barrier Functions: Certainty in Safety with Uncertainty in State](https://arxiv.org/abs/2104.14030)

Ryan K. Cosner, Andrew W. Singletary, Andrew J. Taylor, Tamas G. Molnar, Katherine L. Bouman, Aaron D. Ames

arXiv 2021-04-28 · [IROS 2021](https://api.crossref.org/works/10.1109/iros51168.2021.9636584)

Tightens barrier conditions using measurement error bounds so a controller can reason about the true state behind an estimate.

[Control & verification](06.md) · [Perception](03.md) · [Physical interaction](07.md) · MR-CBF · state estimation

Formal · Hardware · Simulation · Segway with stereo vision

**Conditions** — Forward invariance requires a certified initial state, valid estimation error and Lipschitz bounds, modeled dynamics and feasible robust barrier enforcement.

**Which state stays behind the boundary?**

A controller may respect a stopping boundary in its camera estimate while the physical vehicle has already crossed it.

The authors combine a backup maneuver with a measurement-robust barrier. Error bounds and sensitivity terms tighten the admissible controls so the barrier accounts for states compatible with the estimate.

In the stereo-vision Segway experiment, the ordinary backup-set controller kept the estimated state inside the safe region while the true state left it. The robust controller kept both inside in the reported test.

**Evidence limits** — The theorem needs valid error and regularity bounds plus a feasible control. A camera fault outside the assumed envelope breaks the link between estimate and physical state.

See Theorem 3 and Section IV, Figures 3–4 in the linked paper.

### [DeepReach: A Deep Learning Approach to High-Dimensional Reachability](https://arxiv.org/abs/2011.02082)

Somil Bansal, Claire Tomlin

arXiv 2020-11-04 · [ICRA 2021](https://api.crossref.org/works/10.1109/icra48506.2021.9561949)

Approximates a Hamilton–Jacobi value function using a sinusoidal network trained on the equation and its boundary data.

[Control & verification](06.md) · DeepReach · HJ reachability · neural PDE

Analysis · 9D collision and 10D passage problems · [Code](https://github.com/smlbansal/deepreach)

**What can a learned reachable tube miss?**

Pairwise collision checks can overlook states in which evading one vehicle leaves no escape from another. A grid for the joint game quickly becomes too large.

DeepReach represents the game value by a sinusoidal neural network. Boundary values and a residual from the Hamilton–Jacobi equation supply training signals without a fully solved reference grid.

The paper compares a low-dimensional slice against a grid solution and illustrates three-way interactions in a nine-dimensional pursuit game. A ten-dimensional passage task tests the approach beyond the collision example.

**Evidence limits** — Small residuals on samples can coexist with an inaccurate boundary elsewhere. A conservative set approximation or a separate error bound would be needed before using every predicted safe state as certified.

See Numerical examples, Figures 1–3 in the linked paper.

### [Recovery RL: Safe Reinforcement Learning with Learned Recovery Zones](https://arxiv.org/abs/2010.15920)

Brijen Thananjeyan, Ashwin Balakrishna, Suraj Nair, Michael Luo, Krishnan Srinivasan, Minho Hwang, Joseph E. Gonzalez, Julian Ibarz, Chelsea Finn, Ken Goldberg

arXiv 2020-10-29 · [IEEE RA-L 2021](https://api.crossref.org/works/10.1109/lra.2021.3070252)

Learns where violations are likely from prior experience and switches to a recovery policy in those regions.

[Learning](04.md) · [Physical interaction](07.md) · Recovery RL · risk critic

Empirical · Hardware · Simulation · da Vinci Research Kit · MIT · [Code](https://github.com/abalakrishna123/recovery-rl)

**When should a learner give up control?**

During exploration, a risky action can end an episode before a task policy learns anything useful. Optimizing a single reward also makes it hard to separate recovery from progress.

An offline risk critic estimates exposure to future constraint violations. When risk passes a threshold, a separate recovery policy takes over. Task learning can then focus on progress.

The study covers six simulated domains and a camera-based obstacle task on the da Vinci Research Kit. The authors report roughly three times the next best baseline’s ratio of successes to violations on hardware.

**Evidence limits** — That ratio can rise with more successes even if violations persist. Sparse coverage of dangerous states in the offline data can leave the critic overconfident.

See Evaluation Metric and Figure 6 in the linked paper.
