[返回首页](../README.md) · [精选解读](featured.md) · [资源](resources.md)

# 中文导读

[每日论文](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#daily?lang=zh) · 搜索最新 arXiv 论文，查看摘要和匹配依据。

[引用本项目](../README.md#citation) · 复制 BibTeX 或下载引用文件。引用研究结论时，请同时引用原论文。

[评测基准与榜单](benchmarks-zh.md) · 按任务和安全目标选基准，查看官方来源及成绩，加入研究计划。

[设计我的研究主线](planner.md) · 从自己的场景出发，定位论文、设计验证并导出计划。

[新颖性检索与验证](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#novelty?lang=zh) · 检索相近工作，记录原文依据，核对任务、方法和评测差异。

[研究空白与选题](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#gaps?lang=zh) · 查看证据分布、筛选可做的研究问题，带入个人计划。

[安全证据矩阵](https://nommie00.github.io/Awesome-Safe-Embodied-AI/#research?topic=matrix&lang=zh) · 按任务、系统和证据筛选，导出 CSV。对比两到三篇论文可查看可比性核查并导出 Markdown。

[阅读中文研究导读](synthesis-zh.md) · 查看方法演进、实验设想和真机核查问题。

从研究地图选择方向，可按真机、开源或条件保证查看各主类分布。点击一行进入对应论文集，取消 Primary area only 即可包含其他方向的相关论文。

## 从研究问题出发

- 控制｜执行前如何拦住危险动作？先读单步投影的有效约束数量，再看机械臂避障时哪个次要任务让步。 [safety layer](featured.md#arxiv-180108757) · [OSCBF](featured.md#arxiv-250306736)
- 部署｜哪些论文有真机试验和代码？比较故障报警与落脚点修正，检查谁接管动作、计算在哪里完成。 [SAFE](featured.md#arxiv-250609937) · [Shield-Loco](featured.md#arxiv-260607193)
- 保证｜换场景后哪些假设可能失效？将状态估计误差上界与感知校准所需的可交换性并排核对。 [MR-CBF](featured.md#arxiv-210414030) · [PwC](featured.md#arxiv-240308185)
- VLA｜任务成功是否仍有违规？比较每回合累计代价与每次规则触发后的违规率，同时检查任务覆盖率。 [SafeVLA](featured.md#arxiv-250303480) · [SafeManip](featured.md#arxiv-260512386)

[发表状态核验](versions.md)

## 并排比较两到三篇论文

在论文列表点 + Compare，换页、换关键词或清除筛选后仍可继续添加。点底栏 Compare 逐项看任务、干预环节、实验平台和证据。Code 仅表示有代码入口，Open source 还要求确认实现许可。真机实验只说明作者报告了实物测试，本站没有复现实验。

## 如何读证据

Formal 指在特定模型与约束下的形式保证，Statistical 指依赖分布或校准假设的统计保证，Analysis 指理论分析，Empirical 指经验结果。未核实不表示不存在。请查看原文定位、成立条件与实验局限。

## 年份与引用

First posted 按 arXiv 首次提交时间筛选。Published 只包含已核实出版书目的论文，按所引版本的出版年份筛选，可能与会议届次不同。两个版本分别提供 BibTeX，题名和署名以对应版本为准。

正文、搜索和详情可离线使用。离线复制的筛选、详情和对比锚点可附在另一份本站文件的网址末尾，不包含本机路径。访问原文和项目需要联网。
