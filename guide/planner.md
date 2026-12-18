# Design your own research path · 设计我的研究主线

[Back to the index](../README.md) · [中文导读](zh.md) · [Worked comparisons](synthesis.md)

Download the project and open `docs/index.html`. Choose **Build my path** or **设计我的研究主线**. The worksheet below also works on paper. The built-in grasping example is a hypothetical exercise. Its candidate sources and assumptions need review.

下载项目，用浏览器打开 `docs/index.html`，选择 **设计我的研究主线**。可以从空白页开始，也可载入抓取示例，逐项换成自己的问题。下表可单独复制使用。示例中的研究设想和文献用途均需核查。

| Decision | Questions to answer | 给自己的问题 |
| --- | --- | --- |
| Setting | Which failure can you observe? What can you measure that other evaluations may miss? | 在什么场景能观察到哪种失败？你有哪些独特数据、设备或经验？ |
| Literature | Identify the closest work, a method to borrow and a case that could expose a limit. Record evidence locations. | 哪篇工作最相似，哪种方法可借用，哪个反例能检验边界？标出原文依据。 |
| Difference | Search competing terms, related venues and papers citing the closest work. Record search date and overlaps. | 换用同义词，查相关会议和引用最相似工作的论文。写下日期、重合点和待验证的差异。 |
| [Benchmark](benchmarks.md) | What counts as a trial, a violation and a success? Match the task split, robot, inputs and trial budget. | [选择评测基准](benchmarks-zh.md)。怎样算一次试验、违规或成功？对齐任务划分、平台、输入和试验次数。 |
| Study 1 | Vary one condition. Where is the failure concentrated? If it never occurs, check sampling and labels first. | 改变一个条件，找出失败集中的区间。若没有观察到失败，先检查采样与标签。 |
| Study 2 | Compare alternatives under the conditions identified above. Fix the denominator and a competing outcome. | 根据第一步的发现挑选对照条件，统一分母，记录代价或完成率，排除替代解释。 |
| Study 3 | Repeat the comparison under a new condition. What outcome would make you narrow the claim? | 只改变一个外部条件，复测第二步的结果。什么结果会让你缩小结论范围？ |
| First milestone | What is the smallest useful figure, counterexample or dataset? Decide how it will change the next step. | 最小可交付物是一张图、一个反例还是一份数据？它会如何改变下一步？ |

### Two paths from one observation · 同一现象的两种主线

Suppose a gripper drops fragile objects. With synchronized logs, study whether incipient slip is distinguishable from sensor drift on held-out objects. With a simulator, test whether adding tactile feedback changes slip frequency at matched lift speeds, then repeat on unseen materials. The first asks what can be inferred from recordings. The second tests a change to the control policy in simulation.

假设机械臂会在提起易碎物品时滑落。只有历史日志时，可以研究能否在留出的物体上区分滑落前兆与传感器漂移。有仿真器时，可以配平提起速度，比较加入触觉反馈前后的滑落频率，再换未见过的材料复测。前者研究信号能否支持判断，后者检验改变策略后的仿真结果。

### Saving and interpreting a plan · 保存与解读

The planner uses editable templates. Search matches catalog terms. Sorting counts overlapping task, method and evidence tags. Logs use the dataset link as a proxy, simulation and hardware use their trial flags, and theory uses conditional guarantees. A tag cannot establish suitability, access or novelty. You can disable filters, add external references, and rewrite the central question and each study separately.

设计器使用可改写的模板。候选论文按任务、方法、验证条件的标签重合数排序。日志以数据集入口为线索，仿真与真机使用对应标签，理论使用条件保证标签。标签不能证明适用性、数据可获得性或创新性。可取消筛选、添加库外文献，独立改写总问题和三个子问题。

In **Benchmarks**, select **Use in my plan** to add the source, protocol and limits to the Markdown export. Your metrics stay editable. Drafts from v0.4 open with the benchmark unset.

在 **评测基准与榜单** 中点 **用于我的研究计划**，导出的 Markdown 会带上来源、评测协议和解读限制。已有指标会保留，可继续编辑。导入 v0.4 草稿时，评测基准默认为空。

Use **Save draft** before reloading or closing. Reopen the JSON file to edit, or export Markdown for discussion. To explore alternatives, save separate JSON files. Drafts stay in memory unless downloaded. Paper links need a network connection.

刷新或关闭前点 **保存草稿**。下次导入 JSON 可继续编辑，导出 Markdown 可供讨论。要比较不同方向，可分别保存多份 JSON。网页不会上传草稿，未保存内容仅在当前页面内存中保留。访问原文需联网。
