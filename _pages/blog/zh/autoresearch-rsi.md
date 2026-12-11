---
layout: distill
title: "Autoresearch 与 RSI 背后的实验循环"
description: "Autoresearch 和递归自我改进都可以用同一套架构提出、运行和验证实验。两者的区别在于更新的对象，以及由谁推进下一轮。"
date: 2026-12-06
future: true
htmlwidgets: true
hidden: false
lang: zh-CN
permalink: /blog/2026/autoresearch-rsi/zh/
translation_url: /blog/2026/autoresearch-rsi/
mermaid:
  enabled: true
  zoomable: false

authors:
  - name: Zhenheng Tang
    affiliations:
      name: The Hong Kong University of Science and Technology

bibliography: 2026-12-06-autoresearch-rsi.bib

toc:
  - name: "共用的实验循环"
    id: the-shared-experiment-loop
  - name: "验证器如何判定进展"
    id: the-verifier-defines-progress
  - name: "任务编排与长程记忆"
    id: orchestration-and-long-horizon-memory
  - name: "当优化器也进入实验循环"
    id: when-the-optimizer-enters-the-loop
  - name: "以 MCP 工具为例"
    id: an-example-with-mcp-tools
---

## 共用的实验循环 {#the-shared-experiment-loop}

一个 Agent 修改训练脚本，跑五分钟，再检查验证集上的指标有没有改善。另一个 Agent 修改的是决定该尝试哪些实验的软件。这看起来是两类项目，但都可以采用相同的架构。提案者修改受版本管理的产物，执行者运行实验，验证器检查结果，编排器决定哪些改动进入下一轮。研究记录把各轮实验串联起来。

Karpathy 的 [autoresearch](https://github.com/karpathy/autoresearch) 是最简单的例子。Agent 修改 `train.py`，按固定的训练时间预算运行，再比较验证集上的每字节比特数。规模更大的系统可以在假设树上搜索，并行探索多个分支。例如，MARS 在搜索时考虑预算，把实验拆成模块，并回顾结果，帮助解释某个候选方案为何优于另一个 <d-cite key="chen2026mars"></d-cite>。无论规模大小，下一轮如何更新都取决于系统收集到的证据。

```mermaid
flowchart TB
  accTitle: 共用的实验循环
  accDescr: 编排器安排四个步骤。候选方案依次经过提出、执行、验证与评估、选择。运行记录、失败尝试和可复用技能存入长程记忆，供下一轮查阅。
  orchestrator["编排器<br/>排程、分配预算、重试与停止"]
  propose["提出方案<br/>假设与改动"]
  execute["执行<br/>运行候选方案"]
  verify["验证与评估<br/>检查、评分与成本"]
  select["选择<br/>保留、淘汰或重跑"]
  memory["长程记忆<br/>版本记录、失败尝试与可复用技能"]

  orchestrator -.-> propose
  orchestrator -.-> execute
  orchestrator -.-> verify
  orchestrator -.-> select
  propose --> execute --> verify --> select
  select -->|记录| memory
  memory -->|查阅| propose
```

_图 1　编排器管理实验循环，验证器生成证据，档案让下一轮能够查阅这些证据。_

## 验证器如何判定进展 {#the-verifier-defines-progress}

**验证器**检查实际发生了什么。实验确实跑了吗？产物满足任务要求吗？结果能复现吗？**评估协议**规定测什么、用哪些案例，以及如何比较候选版本与当前版本。随后，独立的**验收规则**依据评估结果，决定保留、淘汰还是重跑候选方案。即使这三项工作由同一个进程实现，职责上的区别仍然重要 <d-cite key="hamm2026tame"></d-cite>。

一种实用的安排是，先给提案者提供快速的开发反馈，再用一套受保护的评估集决定保留哪些改动，并把未见过的任务留给最终结论的验证。用相同的任务和预算比较候选版本与当前版本。结果波动较大时重复运行，记录指标、成本和失败原因。在开放式研究中，还可以检查结果能否经受对照检验，以及测量数据是否足以支持结论。HarnessOpt-Bench 说明了为什么验证会变得昂贵。检验一处改动，可能就需要让带有随机性的 Agent 在许多任务上运行 <d-cite key="ursekar2026harnessopt,yamada2026scientist"></d-cite>。

## 任务编排与长程记忆 {#orchestration-and-long-horizon-memory}

**编排器**决定下一个运行哪个候选方案、给多少预算、何时重试，以及哪个版本可以成为新的基线。小改动可以由一个 Agent 提出并实现。实验成本较高时，可以由规划者写明假设和预期效果，执行者分别开展独立试验，审阅者再检查产物。把评估器放在执行者无权修改的范围内，可以让比较口径保持一致。即使同一个模型承担多个角色，这些职责也各有分工 <d-cite key="chen2026mars,karten2026prime"></d-cite>。

**长程记忆**有两项用途。实验档案保存带版本的改动差异、配置、分数、日志和失败尝试，便于回查。技能库提炼可以重复使用的经验，并记录它们的适用条件。如果 Agent 发现某项加速效果在增大批量后就消失了，下一轮应能查到支撑这条经验的原始实验。MLEvolver 的研究发现，在其测试设置下，能逐条查回历史尝试的做法优于维护一份滚动摘要。研究还发现，剔除持续用不上的经验，平均而言有帮助 <d-cite key="tam2026mlevolver"></d-cite>。

## 当优化器也进入实验循环 {#when-the-optimizer-enters-the-loop}

Autoresearch 把实验循环用在任务产物上，例如训练脚本。优化 Agent 的运行框架或技能时，循环作用于生成这些产物的 Agent。一种更强的**递归自我改进（RSI）**，会让已验收的版本参与产生*下一版*。任务技能可以规定如何运行实验，元技能可以规定如何生成、测试并筛选对该技能的修改。Skill∞ 进一步让元技能本身也可以被修改 <d-cite key="tao2026skillinfinity"></d-cite>。

```mermaid
flowchart TB
  accTitle: 改进任务产物与改进优化器的两个循环
  accDescr: 外循环由当前优化器提出修订，用相同任务和预算比较版本。每个候选版本都运行内循环。内循环提出并评估对任务产物的改动，再记录结果和经验。外循环选出的版本负责下一轮修订。
  subgraph outer["外循环 · 改进优化器"]
    direction TB
    current["当前优化器<br/>研究 Agent 或元技能"]
    revise["提出修订<br/>修改优化器"]
    compare["比较版本<br/>使用相同任务与预算"]
    choose["选择版本<br/>保留表现更好的版本"]
    current --> revise --> compare --> choose
    choose -->|接手下一轮| current
  end
  subgraph inner["内循环 · 改进任务产物"]
    direction TB
    change["提出改动<br/>修改任务代码或技能"]
    score["运行与评分<br/>测量任务表现"]
    record["选择与记录<br/>保存结果和经验"]
    change --> score --> record
    record -->|下一个实验| change
  end
  compare -.->|每个候选版本都运行内循环| inner
```

_图 2　内循环改进产物，外循环评估对改进者的修改。在递归设置中，通过验收的改进者参与生成下一版。_

AIDE² 说明了这个区别为何重要。在一次持续八天的运行中，研究 Agent 采用了七次通过验收的重写，提出这些改动的外层 Agent 始终固定。另一项实验把外层角色交给了经过改进的版本。两组最后的分数接近，重复试验次数不足以确认新版改进者是否占优。_Waiting for Gödel_ 进一步让初始版本和演化后的版本修改同样的目标。在研究涉及的五个模型和三个基准上，演化后的版本没有持续产出更好的修改，不过每次修改生成的 token 往往更少 <d-cite key="srikanth2026aide2,surina2026waiting"></d-cite>。

## 以 MCP 工具为例 {#an-example-with-mcp-tools}

假设一个 MCP Agent 经常选对了工具，却传错了参数。在内循环里，它可以提出一版修订后的工具使用技能，用已记录的任务和未见过的任务试跑，再检查参数是否符合 schema、任务是否完成。外循环可以修改生成这些技能补丁的流程，例如要求改动方案在尝试修复前先复现故障。要判断这项修改是否改善了**优化器**，可以让原流程和修订后的流程使用同一份初始技能、同一组此前未接触的工具服务器和相同的搜索预算，再比较两种流程产出的技能质量及其成本。

面对一个被称为 Autoresearch 或 RSI 的系统，可以用三个问题把它的做法说具体。**修改的对象是什么？依据什么证据决定是否保留改动？由哪个版本提出下一次修改？**
