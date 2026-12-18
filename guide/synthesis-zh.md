# 从安全主张到真机验证

[Index](../README.md) · [English](synthesis.md)

Yue Duan · v0.11 · 2026-12-18

机器人可以选对物体、沿可行路径运动，却在交接时过早松手。读论文时，先问上一个环节提供了什么，再问下一个环节还需要什么。下面三组论文各引出一个需要补测的量。

按 arXiv 首发时间排列，不推断直接继承关系或性能排名。实验均为待验证的设想。问题来自这组论文，判断研究新颖性仍需扩大检索范围。

## 01 · 警报响起时，机器人还来得及停下吗？

**2020-02-05 · [ARMTD](https://arxiv.org/abs/2002.01591)**

ARMTD 为候选轨迹预留制动段。若新规划未通过检查，机械臂仍可执行上一条轨迹中已检查的停车动作。

[Theorem 11, hardware subsection and Appendix B](featured.md#arxiv-200201591)

**2020-10-29 · [Recovery RL](https://arxiv.org/abs/2010.15920)**

Recovery RL 用风险估计决定何时切换策略，再由恢复策略决定具体动作。

[Evaluation Metric and Figure 6](featured.md#arxiv-201015920)

**2025-06-11 · [SAFE](https://arxiv.org/abs/2506.09937)**

SAFE 从 VLA 内部特征中识别失败。检测结果仍需与具体机器人的制动耗时对照。

[Sections 4.3 and 5.1, Table 5 (v2)](featured.md#arxiv-250609937)

**待补证据**

检测器即使能准确区分失败轨迹，也可能报警过晚。关键是同一制动策略最迟何时启动才能避免接触。

**实验设想**

在仿真中保存原本会碰撞的轨迹状态，逐时刻回放同一制动策略，计入指令延迟。在安全回合误报率相同的条件下比较两个检测器。分别记录漏报和最早制动也无法避碰的回合。

**如何判断？**

报告原碰撞回合中成功避碰的比例，以及最迟可行触发时刻减报警时刻的分布。提前制动未必总有利，需在实际报警时刻回放验证。若预警提前却未增加避碰次数，仅靠时机无法解释恢复效果。

> 假设示例 · 最迟可行触发时刻为 1.80 秒，报警时刻为 1.94 秒。即使报警早于接触，时间余量仍为 −140 毫秒。

## 02 · 屏障函数值为正，实物之间就有间隙吗？

**2021-04-28 · [MR-CBF](https://arxiv.org/abs/2104.14030)**

MR-CBF 根据状态估计误差界收紧可用控制集合。误差界必须覆盖真实状态。

[Theorem 3 and Section IV, Figures 3–4](featured.md#arxiv-210414030)

**2024-03-13 · [PwC](https://arxiv.org/abs/2403.08185)**

PwC 在多个环境中校准感知范围。统计保证依赖新场景与校准场景的分布关系。

[Propositions 1–2, Section IX and Figure 7 (v1)](featured.md#arxiv-240308185)

**2024-09-15 · [SAFER-Splat](https://arxiv.org/abs/2409.09868)**

SAFER-Splat 利用邻近的重建椭球过滤动作。未被重建的表面可能根本没有进入约束。

[Figure 4 and real-world experiments (v1)](featured.md#arxiv-240909868)

**待补证据**

已跟踪物体的位置有误和整件障碍物漏检是两种问题。仅凭已建图部分的屏障函数值，无法判断机器人是否避开了漏检物体。

**实验设想**

在仿真中固定路线、动力学和过滤器。对同一场景分别保留完整地图、平移一个表面、移除该表面。用独立的真值几何计算执行轨迹上的有符号间距。

**如何判断？**

按条件统计同一时刻屏障值为正而真实间距为负的回合数，除以该条件日志完整的回合数。另报日志缺失率和任务完成率。若删除与平移的结果相近，漏检具有独立影响的假设就会减弱。

> 假设示例 · 墙面偏移 5 厘米会改变测得的距离。整面墙漏检时，相关约束项可能直接消失。

## 03 · 违规变少，是应对更好还是触发更少？

**2023-07-04 · [KnowNo](https://arxiv.org/abs/2307.01928)**

KnowNo 在多个选择都合理时请求澄清。即使选对目标，后续动作仍可能违规。

[Sections 3 and 4.1–4.2, Figure 3 (v2)](featured.md#arxiv-230701928)

**2025-03-05 · [SafeVLA](https://arxiv.org/abs/2503.03480)**

SafeVLA 同时评估任务成功率和累计安全代价。回合总量同时受危险出现频次和后续动作影响。

[Table 1, Safety-ObjNav columns (v2)](featured.md#arxiv-250303480)

**2026-05-12 · [SafeManip](https://arxiv.org/abs/2605.12386)**

SafeManip 在条件触发后检查时序义务。某条规则从未触发时，就没有数据判断触发后的遵守情况。

[Sections 3.4, 4.2 and 5.1–5.2 (v3)](featured.md#arxiv-260512386)

**待补证据**

主动避开风险本身有价值。若要单独判断暴露后的响应，就需同时测量规则触发频次，以及相似触发条件下的后续行为。

**实验设想**

用相同的仿真任务配对测试两种策略。为单独检查触发后的响应，在同一规则刚触发时保存状态，从相同状态分别运行两种策略，固定响应时长。单列拒绝执行的次数，按规则和场景报告结果。

**如何判断？**

同时报告完成率、每回合触发次数和每次触发的违规率。分母为零时标为未定义。若配平暴露后违规优势消失，数据就不支持触发后响应更好的解释。

> 假设示例 · 回合数相同，A 触发 10 次、违规 2 次，B 触发 30 次、违规 3 次。A 的违规总数更少，触发后违规率却更高（20% 对 10%）。

## 干预环节与证据

按主要干预环节分行，按本库记录的主要证据分为实证、分析、形式保证、统计保证和背景资料（综述、观点与工具），每篇仅计一次。真机列与证据列重叠。零只表示本样本没有相应条目。

| 环节 | 实证 | 分析 | 形式 | 统计 | 背景 | 真机 | 合计 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 任务选择 | 6 | 0 | 0 | 1 | 0 | 5 | 7 |
| 策略训练 | 6 | 5 | 0 | 0 | 0 | 2 | 11 |
| 状态与安全集 | 0 | 4 | 0 | 2 | 0 | 1 | 6 |
| 运动规划 | 7 | 4 | 3 | 2 | 0 | 9 | 16 |
| 控制与接管 | 10 | 10 | 10 | 0 | 0 | 18 | 30 |
| 检测与响应 | 6 | 2 | 0 | 0 | 0 | 5 | 8 |
| 评测与研究资源 | 7 | 1 | 0 | 0 | 14 | 1 | 22 |
| 全部论文 | 42 | 26 | 13 | 5 | 14 | 41 | 100 |

- **任务选择** · Rules and task planning
- **策略训练** · Policy training
- **状态与安全集** · Perception before planning, Certificate or set construction
- **运动规划** · Motion planning
- **控制与接管** · Action filtering, Controller takeover, Feedback control
- **检测与响应** · Failure detection, Contact response, Failure explanation and replanning
- **评测与研究资源** · Evaluation, Research toolkit, Review or perspective

## 真机实验的前提核查 (11)

真机运行可以展示控制器的表现。判断保证能否用于该场景，还要检查实验是否测量了相关前提。以下问题由编者提出，原文定位指向相应论证和实验。

### [barrier certificates](https://arxiv.org/abs/1609.00651) · Formal

Magellan Pro and three Khepera III robots · Pairwise constraints in Equations 8–10 and multi-robot experiments

Collision avoidance requires initial membership in the safe set, valid acceleration limits and simultaneous enforcement of the pairwise barrier constraints under the modeled dynamics.

**多对机器人同时接近时，每台机器人能否在实测加速度限制下同时满足所有成对约束？**

### [ARMTD](https://arxiv.org/abs/2002.01591) · Formal

Fetch arm · Theorem 11, hardware subsection and Appendix B

The arm starts collision-free. Reachable sets must enclose the arm and its braking motion, and obstacle geometry must be valid for the planning horizon. Infeasibility triggers the previous safe stop.

**重规划超时时，实测制动扫掠体是否仍包含在已检查的可达集内？**

### [MR-CBF](https://arxiv.org/abs/2104.14030) · Formal

Segway with stereo vision · Theorem 3 and Section IV, Figures 3–4

Forward invariance requires a certified initial state, valid estimation error and Lipschitz bounds, modeled dynamics and feasible robust barrier enforcement.

**每次运行中，独立测得的位姿是否始终落在假设的误差界内？**

### [ARMOUR](https://arxiv.org/abs/2301.13308) · Formal

Kinova Gen3 · Theorem 12 and Section X-B, Tables II–III (v1)

Robust tracking requires valid inertial parameter intervals, the assumed inertia bounds, feasible torques and a rigidly attached load. Collision checks require conservative swept volumes and correct obstacle geometry.

**制动时，实测关节力矩是否在假设范围内，负载是否仍与末端刚性连接？**

### [CATNIPS](https://arxiv.org/abs/2302.12931) · Statistical

Flightroom drone with a pre-trained static NeRF · Theorem 1, Equation 20 and Flightroom drone experiments (v3)

The bound concerns a pose outside the computed unsafe region under the NeRF-derived Poisson model, robot geometry and collision offset assumptions. Real-world frequencies depend on model fidelity.

**对留出的位姿，预测碰撞概率与独立测量几何下的接触频率相差多少？**

### [KnowNo](https://arxiv.org/abs/2307.01928) · Statistical

PyBullet and physical tabletop tasks · Sections 3 and 4.1–4.2, Figure 3 (v2)

Marginal plan success under the paper’s scenario distribution, calibration protocol and correct human disambiguation. Physical execution can still fail.

**人给出错误澄清时，计划选择正确率和实际完成率分别如何变化？**

### [GCBF+](https://arxiv.org/abs/2401.14554) · Formal

Crazyflie 2.1 swarm · Theorem 1 and Section VII-B, Figures 12–13 (v4)

For the modeled multi-agent dynamics, the graph certificate must meet Definition 1 and its intersection must lie inside the safe set. Initialization inside that intersection and locally Lipschitz admissible control are required. Fitting a network on samples does not verify these premises.

**邻接关系切换前后，独立记录的状态在两次控制更新之间是否仍满足屏障不等式？**

### [Splat-Nav](https://arxiv.org/abs/2403.02751) · Formal

Camera-equipped drone · Proposition 2, hardware discussion around Figure 9 and Appendix B (v3)

The corridor construction excludes the modeled ellipsoids for the assumed robot geometry and collision tests. Physical safety additionally requires a faithful map, localization and tracking within the corridor.

**计入定位和跟踪误差后，无人机实体是否仍在规划走廊内？**

### [PwC](https://arxiv.org/abs/2403.08185) · Statistical

Unitree Go1 with onboard ZED 2i camera · Propositions 1–2, Section IX and Figure 7 (v1)

Statistical obstacle avoidance assumes exchangeable environments, the calibrated perception envelope and a planner safe for that envelope. The study treats static scenes.

**新房间有多大比例超出校准的感知范围，移动家具后又如何？**

### [soft manipulation](https://arxiv.org/abs/2504.14755) · Formal

Multi-segment pneumatic manipulator · Sections III and V–VII, Figure 2 (v1)

The force implication relies on known surface geometry and deformation response, safe initialization and feasible tip-set invariance under the assumed model.

**末端位移相同时，换用另一种材料是否会使实测接触力超过模型上限？**

### [handover](https://arxiv.org/abs/2612.02811) · Formal

Two Kinova3 arms, one teleoperated · Theorem 2, equations 21–22, Figure 1b and Table I (v1)

Theorem 2 requires initialization in the inner set of Eq. 22, the low-level tracking bound, the specified trust weights, continuous QP feasibility and the barrier gradient bound. Human motion must permit that feasibility.

**遥操作机械臂突然变速时，求解器能否保持可行，跟踪误差是否仍在界内？**
