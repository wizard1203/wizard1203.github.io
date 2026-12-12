---
layout: distill
title: "如何接手 Agent 做的项目？"
description: "Agent 说程序变快了。怎么判断这次提速有多少来自代码改动，又有多少是因为下午的服务器恰好比较空闲？"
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
  - name: "这次提速，换个人能复现吗？"
    id: the-project
  - name: "当初说的「快」指什么？"
    id: project-state
  - name: "什么时候需要加一个调度器？"
    id: implementation
  - name: "下次怎样把实验做得更好？"
    id: experience
  - name: "接手后的头 15 分钟"
    id: handoff
  - name: "多做这些事，值得吗？"
    id: evaluation
---

## 这次提速，换个人能复现吗？ {#the-project}

假设你让 Agent 优化一段调用多个工具的代码。它找出两次可以并行的调用，改完代码，跑通测试，交来一份对比报告。连原来最慢的那批请求，耗时都降了。

「旧版是几点跑的？」接手的同事问。

如果上午跑旧版，下午跑新版，单是服务器负载的变化，就可能造成这点差距。把代码从头到尾审一遍，也回答不了这个问题。你得重新做实验。

所以，交接时我最想知道的是，接手的人能不能找到支撑结论的那次对比，看出它哪里不够严谨，自己动手再做一次。顺着这个问题往回想，从最初提需求开始，就有些东西值得留下来。

## 当初说的「快」指什么？ {#project-state}

以一项通过模型上下文协议（MCP）连续调用几个工具的任务为例。我们关心的是等得最久的那批用户，所以要测端到端的 P95 延迟，也就是把每条请求的耗时从短到长排列，取第 95 百分位的值。还得同时看任务成功率。要是系统一遇到难题就提前放弃，耗时数据也能相当漂亮。

动代码之前，我会先让 Agent 查清用户常用哪些工具组合，测一遍当前耗时。接着再约定用哪些任务做对比、同时发多少请求、成功率允许波动多少。花很小的代价就能验证、做错了也容易撤回的假设，可以先试。如果答案会改变我们究竟要为哪群用户做优化，就得先问项目负责人。

GitHub 的 Spec Kit 把需求、澄清记录、计划和任务留在项目里，方便开发过程中随时回查。SWE-INTERACT 研究多轮协作，_Don't Guess, Just Ask_ 则专门讨论什么时候该追问需求。 <d-cite key="github2026speckit,raghavendra2026sweinteract,chen2026clarification"></d-cite>

接手的人要能独立检验这次提速。比如，把约定好的那批请求存下来，配一个能在新旧版本上分别回放的脚本。换成界面开发，可以把用户从头到尾要做的操作写成浏览器测试。StrongDM 把一部分用户场景放在实现代码的仓库之外。Anthropic 做应用开发实验时，让评估者直接打开浏览器操作应用。对于答案开放的任务，模型也可以指出疑点，再由审查者根据原始记录复核。 <d-cite key="mccarthy2026factory,anthropic2026apps,zhang2026verification"></d-cite>

回放结果决定下一步。服务临时中断，可以重试。工具调用出错，就去调试。如果两次调用确实重叠了，P95 却几乎没动，就翻出最慢那批请求的时间线，看看时间到底花在了哪里。要是提速的代价是成功率下降，就按事先约定的容许范围决定能否接受。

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

## 什么时候需要加一个调度器？ {#implementation}

只在一个仓库里做一项改动，我会从 Git、测试脚本和手头的编程 Agent 开始。把任务、预算和停止条件写进项目。下面两种工具都能以非交互方式运行。

- **Codex** 从 `AGENTS.md` 读取项目约定。用 `codex exec --json` 获取运行事件，用 `--output-schema` 指定最终结果的格式。 <d-cite key="openai2026exec,openai2026agentsmd"></d-cite>
- **Claude Code** 从 `CLAUDE.md` 读取项目约定。用 `claude -p --output-format stream-json` 获取事件，用 `--json-schema` 规定结果的格式。 <d-cite key="anthropic2026headless,anthropic2026memory"></d-cite>

脚本收到事件，就知道何时可以取回补丁。至于这份补丁该不该留，得看独立回放的结果。

麻烦往往出现在换会话的时候。第一个会话生成了新版，第二个负责跑性能测试，跑到一半中断了，第三个接手。第二个测的到底是哪次提交？最后一步再做一次，会不会把已经执行过的操作又做一遍？

Anthropic 的长任务实验靠功能清单、进度文件和 Git 衔接会话。OpenAI 的 Symphony 则从工单里挑选可以开工的任务，为每次运行分配独立工作区，并负责调度和重试。 <d-cite key="young2025longrun,openai2026symphony"></d-cite>

一旦需要有人反复手工核对这些依赖，我就会加一个小型调度器。它把每条需求对应的任务、前置条件、工作副本、代码版本和测试证据记在一起。互不依赖的实验可以并行，共用文件的改动要排好顺序。调度器还负责限制开销、处理超时。中断后从检查点恢复时，先查上一步是否已经生效。LangGraph 和 Temporal 分别给出了实现这类恢复机制的思路。 <d-cite key="langchain2026persistence,temporal2026workflow"></d-cite>

需要在界面上实时查看进度、随时接管时，可以让调度器把 Codex SDK、App Server 或 Claude Agent SDK 发出的事件转成统一格式。这样项目就能换用不同的执行工具。至于要不要引入 OpenHands SDK 这类可自行组合的运行框架，我会先做对照实验。只有把瓶颈定位到必须直接控制的环节，例如上下文选取、工具调用循环或执行环境，才值得动这一层。 <d-cite key="openai2026appserver,anthropic2026sdk,wang2025openhands"></d-cite>

## 下次怎样把实验做得更好？ {#experience}

回到上午和下午那两次测试。假设时间戳显示，一台 MCP 服务器的响应时间一整天都在变。我会把原来的对比留下来，连同版本、配置、日志和失败记录一起保存。以后有人想知道为什么要改测试方法，翻到这里就能明白。

这次能学到的经验有个适用条件。当服务器的响应时间在测试期间持续变化时，先跑哪个版本会影响比较结果。要检验这个解释，可以让 Agent 改一下测试工具，让基线版和候选版交替运行，看看原来的差距还在不在，再跑一遍耗时回归测试。即使最后提速消失、补丁被放弃，这次实验也改进了以后判断提速的方法。

这就是我在项目里用自动研究（autoresearch）的方式。模型和运行框架都可以固定下来，每轮实验照样能改进测试、工具，或是选择下一项实验的依据。

具体怎么测，写进工具。什么时候该这么测，在 `RULES.md` 里写一条简短的规则，附上原始实验和已知反例。可以从项目指令文件引用这条规则，也可以让调度器按任务加载。等它在其他任务上也经得起检验，再把它做成可复用的技能。ACE 研究如何逐步更新这类指引，MLEvolver 则讨论如何检索和淘汰单项技能。 <d-cite key="zhang2025ace,tam2026mlevolver"></d-cite>

## 接手后的头 15 分钟 {#handoff}

第一次打开这个项目，你愿意读多久的聊天记录，才开始动手改代码？我会给接手的工程师留三个入口，都指向同一份项目记录。

**花 30 秒了解进度。** 哪个版本已经上线？提速的结论还有争议吗？如果成功率有变化，谁能拍板？

**花 5 分钟回看关键决定。** 把两版的调用时间线并排放好，标出哪些调用已经并行，哪一步还得等上一步返回。挑出影响最大的两三个决定，附上代码差异、失败回放或测量结果，别漏掉超时后的处理。

**花 15 分钟找一个可能的反例。** 故意让一个模拟工具慢下来。先猜一猜，现在整条请求要等哪次调用结束才能返回？再跑回放。如果时间线和预想不同，你已经知道该带着什么问题去找原作者了。

<figure markdown="block" style="text-align: center; width: 100%;">

**接手后的第一次实验**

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

在一长串记录里找到某次调用，和看懂它对结果有什么影响，需要的能力各有不同。_Graph of Trace_ 把科学研究 Agent 的执行过程画成图。证据图把决定和原始观察关联起来，AgentGUI 则衡量人们多久能从记录里找到重要细节。 <d-cite key="graphoftrace2026,sun2026oversight,zhao2026agentgui"></d-cite>

先预测再动手的练习，借用了 Hase 和 Bansal 评价解释质量时的一个问题。听完解释，人能否预判系统接下来的行为？Shen 和 Tamkin 的随机试验也提示我们，可以分开衡量一个人在 AI 帮助下完成了多少工作，以及他自己学会了什么。 <d-cite key="hase2020predict,shen2026skills"></d-cite>

## 多做这些事，值得吗？ {#evaluation}

我会做两组对照，固定基础模型、项目集合和总预算。第一组都用同一套命令行工具和验收脚本，只给其中一方加上能跨会话保存进度的调度器。第二组固定调度器，只让其中一方根据实验更新工具和规则。

换一批新项目，统计全部需求都通过验收的比例、故障后能恢复工作的比例和所需时间、总开销，以及人要介入多少次、花多长时间。评测设计可以参考 RoadmapBench 的跨版本任务、E2E-SWE 的仓库构建任务和 EvoLink-Bench 中彼此依赖的任务序列。 <d-cite key="xu2026roadmap,ding2026e2e,chen2026evolink"></d-cite>

至于交接本身，我想做一次盲测。给工程师同样长的阅读时间，一组看常规执行摘要，另一组看附有原始证据的交接记录。请每个人找出一个缺陷、复现一项结果，再做一处小改动。放到这次延迟优化里，我尤其想看看，有多少人会在建议上线之前，先去核对两次测试的时间。
