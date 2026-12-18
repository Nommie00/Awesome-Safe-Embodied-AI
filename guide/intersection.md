# Hardware, open source and conditional guarantees

[Index](../README.md) · [Resources](resources.md) · [Review policy](../CONTRIBUTING.md) · [arXiv BibTeX](papers.bib) · [Published BibTeX](published.bib)

Title links lead to the original arXiv record. Dates refer to first posting. Omitted attributes remain unverified.

Read the claim separately from the physical experiment. A theorem may cover only a modeled subsystem.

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
