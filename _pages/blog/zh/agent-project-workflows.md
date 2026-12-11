---
layout: distill
title: "Agent 怎样做完项目，还能让你接手？"
description: "项目级自动研究需要明确需求、独立验收结果、从每次运行中积累经验，并把证据交回给人。什么时候 Codex 或 Claude Code 就够用，什么时候需要引入项目调度？"
date: 2026-12-06
future: true
htmlwidgets: true
hidden: false
lang: zh-CN
permalink: /blog/2026/agent-project-workflows/zh/
translation_url: /blog/2026/agent-project-workflows/
mermaid:
  enabled: true
  zoomable: false

authors:
  - name: Zhenheng Tang
    affiliations:
      name: The Hong Kong University of Science and Technology

bibliography: 2026-12-06-agent-project-workflows.bib
toc:
  - name: 从一个可以实际跑起来的项目开始
    id: the-project
  - name: 把项目状态保存在聊天之外
    id: project-state
  - name: 用 Codex、Claude Code，还是自建 harness？
    id: implementation
  - name: 让每次运行都为下一次提供依据
    id: experience
  - name: 让接手者能预测、复现和修改结果
    id: handoff
  - name: 如何评估这套设计
    id: evaluation
---

## 从一个可以实际跑起来的项目开始 {#the-project}

假设你让一个 Agent 优化一条由多步 MCP 工具调用组成的链路，在维持任务成功率的前提下降低 P95 延迟。几小时后，它交来代码、测试和一份报告。你把项目转给另一位工程师。对方能看出并行执行是否真的有帮助吗？如果其中一个服务器变慢，对方能预测瓶颈会移到哪里，再跑一遍实验验证吗？

**Agent 应该交付符合验收标准的结果，并留下足够的证据，让接手者能够理解、复现和继续扩展。** 这就是自动研究（autoresearch）在项目中的用处。把需求、设计和实现转化为可检验的假设，再根据证据调整项目。模型和 Agent 运行时可以固定，工具、测试、项目规则和运行经验则可以随每轮工作改进。

## 把项目状态保存在聊天之外 {#project-state}

**先明确需求。** 让 Agent 把请求整理成目标、约束、验收标准和待回答的问题。比如「让它更快」需要说清衡量 P95 还是平均延迟、并发度是多少、测哪些工具调用链，以及成功率可以在多大范围内波动。把验证成本低、容易撤回的假设记下来，尽早验证。如果答案会改变目标或省掉大量返工，就针对关键问题提问。Spec Kit 将规格、澄清、计划、任务和实现留作可持久保存的项目产物。SWE-INTERACT 和 _Don't Guess, Just Ask_ 分别评估多轮协作和需求澄清。 <d-cite key="github2026speckit,raghavendra2026sweinteract,chen2026clarification"></d-cite>

**由调度器管理项目状态。** 给每项任务记录需求 ID、依赖、当前版本、运行结果和验收证据。Agent 可以调研不同方案，提出候选方案，并在隔离的工作副本中实现和测试。新会话可以从检查点恢复。调度器负责安排任务、处理超时和重试，以及管理预算。独立任务可以并行，有共同前置条件或共用文件的任务要按依赖安排顺序。Anthropic 的长时运行案例用功能列表、进度文件和 Git 衔接不同会话。OpenAI 的 Symphony 将 issue 转成隔离的 Agent 运行，并负责调度和重试。 <d-cite key="young2025longrun,openai2026symphony"></d-cite>

**让验收检查独立于实现。** 用确定性测试、数据检查或可复现的回放检验候选方案。对于用户界面，把最重要的用户操作写成端到端场景。模型评审可以帮助发现开放式任务中的问题，重要结论要能追溯到可复核的证据。StrongDM 的公开案例把部分用户场景存放在实现仓库之外。Anthropic 的长时应用开发实验则给评估者配了一个浏览器，用来检查生成的应用。按原因处理失败。环境暂时出错就重试，出现回归就调试，假设被证伪就回到调研，需求发生冲突就先澄清。 <d-cite key="mccarthy2026factory,anthropic2026apps,zhang2026verification"></d-cite>

<figure markdown="block" style="text-align: center; width: 100%;">

**项目级自动研究循环**

```mermaid
flowchart TD
  accTitle: 项目级自动研究循环
  accDescr: 项目说明列出目标、约束、假设和验收标准。调度器安排规格与调研、实现与测试、独立验收和状态更新。根据失败原因回到调研、调试或澄清。每轮把证据保存到项目记录，供下一轮使用。
  brief["项目说明<br/>目标、约束、假设和验收标准"] --> lead["项目调度器<br/>跟踪状态、分配预算<br/>安排任务、恢复工作"]
  lead --> spec["规格与调研<br/>明确需求"]
  lead --> build["实现与测试<br/>运行、调试、记录结果"]
  lead --> verify["核验结果<br/>独立检查"]
  lead --> status["更新状态<br/>接受、澄清或修复"]
  spec --> build --> verify --> status
  verify -.->|失败后调研、调试或澄清| spec
  status --> record["项目证据记录<br/>需求、候选方案、决定、版本<br/>运行结果和检查"]
  record -->|下一轮| spec
```

<figcaption style="font-size: 1em;">图 1。调度器推进项目，验收者核对证据是否符合验收标准。失败的原因决定从哪一步接着做。</figcaption>
</figure>

## 用 Codex、Claude Code，还是自建 harness？ {#implementation}

**先用现成的 Agent 运行时，按遇到的故障和协调难题逐步增加调度能力。** 在一个仓库里完成一项任务，可以从 CLI、项目指令、测试和 Git 起步。工作跨多个会话、涉及彼此依赖的任务或需要在中断后恢复时，再加一个小型控制器。它保存项目状态、启动或恢复运行时，并将运行事件转成统一格式。这样 Codex 和 Claude Code 就可以作为可替换的执行后端。这个控制器就是负责项目级调度和验收的 harness。

| 场景                                       | 可以从什么开始                                                                                                                                               | 项目还需要什么                                               |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 单个仓库，工作流程稳定                     | Codex 配合 `AGENTS.md`、`codex exec --json` 和 `--output-schema`。Claude Code 配合 `CLAUDE.md`、`claude -p --output-format stream-json` 和 `--json-schema`。 | 任务规格、独立验收检查、预算和停止条件                       |
| 多个会话或 issue，需要在界面上查看实时状态 | Codex SDK、App Server 或 Claude Agent SDK，配合轻量项目控制器                                                                                                | 依赖关系、持久检查点、隔离工作区、统一的事件格式、重试和审批 |
| 需要直接控制运行时的执行方式               | 如果项目需要自定义上下文选取、工具调用循环或执行环境，可以用 OpenHands SDK 这类可组合的运行时                                                                | 在替换任何运行时组件之前，先用对照比较定位瓶颈               |

两种 CLI 都可以在非交互模式下运行。机器可读的事件记录执行轨迹，结构化结果提供下一步需要的字段。项目定义的测试和评价决定能否验收。如果界面要展示实时状态并支持人工接管，可以使用 SDK 或 App Server。为便于重启后恢复，要持久保存项目状态，并在重试前核查上一次尝试是否已经产生了外部影响。LangGraph 的检查点和 Temporal 的持久工作流提供了两种恢复机制的实现参考。 <d-cite key="openai2026exec,openai2026appserver,anthropic2026headless,anthropic2026sdk,wang2025openhands,langchain2026persistence,temporal2026workflow"></d-cite>

## 让每次运行都为下一次提供依据 {#experience}

我会保留三类项目知识。**运行记录**涵盖成功与失败、配置、版本和日志。**经验**写清可检验的发现、适用条件、支持证据和已知反例。**项目规则与工具**改变下一轮运行的做法。让 Agent 根据运行记录提出规则改动或工具补丁。复现原始故障并运行回归用例，检验改动的效果。只适用于当前项目的经验留在项目里，经过跨任务检验的经验才沉淀为可复用的 Skill。

假设一台 MCP 服务器的延迟随时间漂移。基线和候选方案各跑一次，比较结果就可能误导你。把这个发现记下来，加入一个交替运行基线和候选方案的工具，并增加一项耗时回归检查。规则说明**何时采用交替运行**，工具按一致的方法完成测量。项目可以把这些规则写入 `RULES.md`，再从 Codex 的 `AGENTS.md` 或 Claude Code 的 `CLAUDE.md` 引用，也可以交给控制器按任务加载。长期生效的规则应简短、可检验。ACE 的增量更新，以及 MLEvolver 检索和淘汰单项 Skill 的做法，都能为管理积累的经验提供参考。 <d-cite key="openai2026agentsmd,anthropic2026memory,zhang2025ace,tam2026mlevolver"></d-cite>

## 让接手者能预测、复现和修改结果 {#handoff}

日志有助于排查问题。接手项目的人需要更快找到重点。**用同一份证据记录生成三种视图。** 用 30 秒看清交付了什么、哪里受阻、需要谁做决定。用 5 分钟了解最重要的两三个决定，每项都能追溯到一次对比、一段代码变更或一轮失败回放。用 15 分钟做个小练习。先预测改变一项条件会带来什么结果，再跑一个能验证预测的最小用例。

在 MCP 的例子里，把基线和候选方案的调用时间线并排放置。读者应该能看出哪段等待缩短了、哪些操作因数据依赖必须顺序执行，以及超时后会怎么处理。为了验证自己是否理解，可以让一个模拟工具响应变慢，先预测下一个瓶颈，再重新运行。_Graph of Trace_ 用图来组织科学 Agent 的运行轨迹。证据图研究把关键决定与原始证据关联起来，AgentGUI 衡量人找到轨迹中重要细节的速度。Hase 和 Bansal 通过衡量人能否更准确地预测模型行为来评价解释。Shen 和 Tamkin 的随机试验提示，可分别衡量 AI 辅助下的任务完成情况和人的技能习得。 <d-cite key="graphoftrace2026,sun2026oversight,zhao2026agentgui,hase2020predict,shen2026skills"></d-cite>

<figure markdown="block" style="text-align: center; width: 100%;">

**让接手者能验证交接结果**

```mermaid
flowchart TD
  accTitle: 让接手者能验证交接结果
  accDescr: 同一份证据记录提供三种视图。接手者用 30 秒查看状态，用 5 分钟回顾关键决定，用 15 分钟运行示例。通过预测、重跑和小改动检验交接。
  record["同一份证据记录<br/>关联需求、决定、版本、实验和检查"] --> status["30 秒 · 查看状态<br/>进展、阻塞、待决事项<br/>需要我介入吗？"]
  record --> decisions["5 分钟 · 回顾决定<br/>对比、代码变更和回放<br/>为什么这样做？"]
  record --> example["15 分钟 · 运行示例<br/>重跑用例，改变一个输入<br/>结果会怎么变？"]
  example --> test["检验交接<br/>预测、重跑，再做一处小改动"]
```

<figcaption style="font-size: 1em;">图 2。交接从项目状态开始，再进入证据和可运行的示例。让接手者先预测、再重跑，可以检验对方是否理解这个项目。</figcaption>
</figure>

## 如何评估这套设计 {#evaluation}

固定基础模型、项目集合和总预算。将配有验收脚本的原生 CLI，与加入持久调度能力后的同一 CLI 做比较。再固定调度器，对比更新规则和工具与沿用原有版本的运行。在新项目上，记录全部需求通过验收的比例、总成本、故障恢复情况，以及人工介入的次数和时长。还可以做一场盲测交接，让工程师用相同时间阅读标准执行摘要或证据视图，再衡量他们能否找到一个缺陷、复现一项关键结果并完成一处小改动。RoadmapBench 的跨版本任务、E2E-SWE 的仓库构建，以及 EvoLink-Bench 中彼此依赖的任务流，分别提供了可借鉴的评测设计。 <d-cite key="xu2026roadmap,ding2026e2e,chen2026evolink"></d-cite>

当接手者能验证结果、解释左右结果的决定，并完成下一处改动，项目就可以交接了。
