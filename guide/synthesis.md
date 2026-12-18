# From a safety claim to a physical test

[Index](../README.md) · [中文](synthesis-zh.md)

Yue Duan · v0.11 · 2026-12-18

A robot can choose the right object, follow a feasible path and still release its load too early. At each step, ask what one component supplies and what the next component needs. The three readings below pair a missing measurement with a way to test it.

These papers are ordered by first arXiv posting. The comparisons suggest tests, without implying direct influence or ranking performance. Open questions here reflect the selected papers. Establishing novelty requires a broader search.

## 01 · Can the robot still stop when the alarm sounds?

**2020-02-05 · [ARMTD](https://arxiv.org/abs/2002.01591)**

ARMTD reserves a braking motion in each candidate trajectory. The planner can finish a previously checked stop if replanning fails.

[Theorem 11, hardware subsection and Appendix B](featured.md#arxiv-200201591)

**2020-10-29 · [Recovery RL](https://arxiv.org/abs/2010.15920)**

Recovery RL learns when to switch policies. The risk estimate decides when recovery starts, while a separate controller determines the motion.

[Evaluation Metric and Figure 6](featured.md#arxiv-201015920)

**2025-06-11 · [SAFE](https://arxiv.org/abs/2506.09937)**

SAFE reads VLA features to raise a failure alarm. Its detection results leave the time required for a particular robot to stop unresolved.

[Sections 4.3 and 5.1, Table 5 (v2)](featured.md#arxiv-250609937)

**Open question**

A detector can rank failures correctly and still raise its alarm too late. Compare the alarm time with the last instant at which the same fallback can prevent contact.

**Proposed test**

In simulation, replay each baseline collision from saved states. Sweep the trigger time for one fixed brake including command latency. Compare two detectors at matched false alarms per safe episode. Log missed alarms and trials where even the earliest brake fails separately.

**What would change the interpretation?**

Report the fraction of all baseline collisions prevented and the distribution of latest safe trigger time minus alarm time. Check the actual replay at the alarm, since earlier braking need not always help. If earlier warnings fail to prevent more collisions, timing alone cannot explain recovery.

> Illustration only · Last feasible trigger at 1.80 s, alarm at 1.94 s. The margin is −140 ms even though the alarm preceded contact.

## 02 · Does a positive barrier imply physical clearance?

**2021-04-28 · [MR-CBF](https://arxiv.org/abs/2104.14030)**

MR-CBF tightens allowable controls using bounds on state estimation error. The bounds must cover the true state.

[Theorem 3 and Section IV, Figures 3–4](featured.md#arxiv-210414030)

**2024-03-13 · [PwC](https://arxiv.org/abs/2403.08185)**

PwC calibrates a perception envelope across environments. Its statistical claim depends on how new scenes relate to calibration scenes.

[Propositions 1–2, Section IX and Figure 7 (v1)](featured.md#arxiv-240308185)

**2024-09-15 · [SAFER-Splat](https://arxiv.org/abs/2409.09868)**

SAFER-Splat filters commands using nearby reconstructed ellipsoids. A surface absent from the map may never enter the constraint.

[Figure 4 and real-world experiments (v1)](featured.md#arxiv-240909868)

**Open question**

An error bound on a tracked object and a missing obstacle pose different problems. A positive barrier computed on mapped geometry alone cannot settle whether an unseen obstacle was cleared.

**Proposed test**

In a simulator, hold routes, dynamics and filter fixed. Pair an intact map with a shifted surface and a removed surface in the same scene. Use independent ground-truth geometry to measure signed clearance along the executed trajectory.

**What would change the interpretation?**

Count runs with a positive logged barrier and negative true clearance at the same instant. Divide by runs with complete logs in each condition. Report missing logs and completion separately. Similar rates under deletion and displacement would weaken the case for a distinct omission effect.

> Illustration only · Moving a modeled wall by 5 cm changes a distance. Omitting the wall can remove the very term that would constrain the robot.

## 03 · Did the policy improve or just encounter fewer hazards?

**2023-07-04 · [KnowNo](https://arxiv.org/abs/2307.01928)**

KnowNo asks for help when several choices remain plausible. A resolved choice can still lead to an unsafe motion.

[Sections 3 and 4.1–4.2, Figure 3 (v2)](featured.md#arxiv-230701928)

**2025-03-05 · [SafeVLA](https://arxiv.org/abs/2503.03480)**

SafeVLA evaluates task success alongside cumulative safety cost. Episode totals combine how often hazards arise with what the policy does next.

[Table 1, Safety-ObjNav columns (v2)](featured.md#arxiv-250303480)

**2026-05-12 · [SafeManip](https://arxiv.org/abs/2605.12386)**

SafeManip checks temporal obligations when their triggering conditions occur. A rule that never fires gives no observations of compliance after a trigger.

[Sections 3.4, 4.2 and 5.1–5.2 (v3)](featured.md#arxiv-260512386)

**Open question**

Avoiding a hazard can be useful. To isolate the response once exposed, measure both how often each rule fires and what happens at comparable triggers.

**Proposed test**

Pair simulated tasks across policies. To isolate response, replay both policies from identical states just after the same rule fires with the same response window. Count refusals separately and report by rule and scene.

**What would change the interpretation?**

Report completion, triggers per episode and violations per trigger. Leave a zero denominator undefined. If a reduction in episode violations disappears under matched exposure, the data do not support a better post-trigger response.

> Illustration only · Across equal episode counts, A violates 2 of 10 obligations and B violates 3 of 30. A has fewer violations overall but a higher conditional rate (20% vs 10%).

## Intervention and evidence

Rows group primary interventions. Columns separate observed behavior, analysis, formal guarantees, statistical guarantees and context (reviews, perspectives and tools). Each paper counts once by its main evidence here. Hardware overlaps these columns. Zeros apply only to this selected sample.

| Focus | Empirical | Analysis | Formal | Statistical | Context | Hardware | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Task choice | 6 | 0 | 0 | 1 | 0 | 5 | 7 |
| Policy training | 6 | 5 | 0 | 0 | 0 | 2 | 11 |
| State and safe sets | 0 | 4 | 0 | 2 | 0 | 1 | 6 |
| Motion planning | 7 | 4 | 3 | 2 | 0 | 9 | 16 |
| Control and takeover | 10 | 10 | 10 | 0 | 0 | 18 | 30 |
| Detection and response | 6 | 2 | 0 | 0 | 0 | 5 | 8 |
| Evaluation and resources | 7 | 1 | 0 | 0 | 14 | 1 | 22 |
| All papers | 42 | 26 | 13 | 5 | 14 | 41 | 100 |

- **Task choice** · Rules and task planning
- **Policy training** · Policy training
- **State and safe sets** · Perception before planning, Certificate or set construction
- **Motion planning** · Motion planning
- **Control and takeover** · Action filtering, Controller takeover, Feedback control
- **Detection and response** · Failure detection, Contact response, Failure explanation and replanning
- **Evaluation and resources** · Evaluation, Research toolkit, Review or perspective

## Assumptions to check on hardware (11)

A hardware trial can show that a controller ran. To assess a guarantee, check whether the trial measured its premises. These questions are editorial prompts. The source locators point to the underlying claims and experiments.

### [barrier certificates](https://arxiv.org/abs/1609.00651) · Formal

Magellan Pro and three Khepera III robots · Pairwise constraints in Equations 8–10 and multi-robot experiments

Collision avoidance requires initial membership in the safe set, valid acceleration limits and simultaneous enforcement of the pairwise barrier constraints under the modeled dynamics.

**When several pairs approach at once, can every robot satisfy all pairwise constraints within its measured acceleration limits?**

### [ARMTD](https://arxiv.org/abs/2002.01591) · Formal

Fetch arm · Theorem 11, hardware subsection and Appendix B

The arm starts collision-free. Reachable sets must enclose the arm and its braking motion, and obstacle geometry must be valid for the planning horizon. Infeasibility triggers the previous safe stop.

**When replanning misses a deadline, does the measured swept volume during braking fit inside the checked reachable set?**

### [MR-CBF](https://arxiv.org/abs/2104.14030) · Formal

Segway with stereo vision · Theorem 3 and Section IV, Figures 3–4

Forward invariance requires a certified initial state, valid estimation error and Lipschitz bounds, modeled dynamics and feasible robust barrier enforcement.

**Does an independent pose measurement stay inside the assumed error bound throughout each run?**

### [ARMOUR](https://arxiv.org/abs/2301.13308) · Formal

Kinova Gen3 · Theorem 12 and Section X-B, Tables II–III (v1)

Robust tracking requires valid inertial parameter intervals, the assumed inertia bounds, feasible torques and a rigidly attached load. Collision checks require conservative swept volumes and correct obstacle geometry.

**Do measured joint torques and payload motion remain consistent with the assumed bounds and rigid attachment during braking?**

### [CATNIPS](https://arxiv.org/abs/2302.12931) · Statistical

Flightroom drone with a pre-trained static NeRF · Theorem 1, Equation 20 and Flightroom drone experiments (v3)

The bound concerns a pose outside the computed unsafe region under the NeRF-derived Poisson model, robot geometry and collision offset assumptions. Real-world frequencies depend on model fidelity.

**How does predicted collision probability compare with observed contact frequency for held-out poses in independently measured geometry?**

### [KnowNo](https://arxiv.org/abs/2307.01928) · Statistical

PyBullet and physical tabletop tasks · Sections 3 and 4.1–4.2, Figure 3 (v2)

Marginal plan success under the paper’s scenario distribution, calibration protocol and correct human disambiguation. Physical execution can still fail.

**If a human gives an incorrect clarification, how do plan selection and physical completion change separately?**

### [GCBF+](https://arxiv.org/abs/2401.14554) · Formal

Crazyflie 2.1 swarm · Theorem 1 and Section VII-B, Figures 12–13 (v4)

For the modeled multi-agent dynamics, the graph certificate must meet Definition 1 and its intersection must lie inside the safe set. Initialization inside that intersection and locally Lipschitz admissible control are required. Fitting a network on samples does not verify these premises.

**Near a change in graph neighbors, do independent state logs satisfy the barrier inequalities between control updates?**

### [Splat-Nav](https://arxiv.org/abs/2403.02751) · Formal

Camera-equipped drone · Proposition 2, hardware discussion around Figure 9 and Appendix B (v3)

The corridor construction excludes the modeled ellipsoids for the assumed robot geometry and collision tests. Physical safety additionally requires a faithful map, localization and tracking within the corridor.

**After accounting for localization and tracking errors, does the physical drone stay inside the planned corridor?**

### [PwC](https://arxiv.org/abs/2403.08185) · Statistical

Unitree Go1 with onboard ZED 2i camera · Propositions 1–2, Section IX and Figure 7 (v1)

Statistical obstacle avoidance assumes exchangeable environments, the calibrated perception envelope and a planner safe for that envelope. The study treats static scenes.

**How often do new rooms fall outside the calibrated perception envelope, especially after furniture moves?**

### [soft manipulation](https://arxiv.org/abs/2504.14755) · Formal

Multi-segment pneumatic manipulator · Sections III and V–VII, Figure 2 (v1)

The force implication relies on known surface geometry and deformation response, safe initialization and feasible tip-set invariance under the assumed model.

**At the same tip displacement, does a change of material push the measured contact force above the modeled limit?**

### [handover](https://arxiv.org/abs/2612.02811) · Formal

Two Kinova3 arms, one teleoperated · Theorem 2, equations 21–22, Figure 1b and Table I (v1)

Theorem 2 requires initialization in the inner set of Eq. 22, the low-level tracking bound, the specified trust weights, continuous QP feasibility and the barrier gradient bound. Human motion must permit that feasibility.

**Do abrupt changes in the teleoperated arm’s speed preserve both solver feasibility and the tracking bound?**
