---
layout: distill
title: "从 Autoresearch 到 RSI，下一轮实验谁来设计？"
description: "训练脚本一版比一版好，能说明 Agent 越来越会做研究了吗？要回答这个问题，还得再做一组实验。"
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
  - name: "五分钟跑完，什么变好了？"
    id: the-shared-experiment-loop
  - name: "哪些改动值得再跑一次？"
    id: the-verifier-defines-progress
  - name: "给下一轮实验留下什么？"
    id: orchestration-and-long-horizon-memory
  - name: "从哪一步开始算递归？"
    id: when-the-optimizer-enters-the-loop
  - name: "怎样考核负责改技能的 Agent？"
    id: an-example-with-mcp-tools
---

## 五分钟跑完，什么变好了？ {#the-shared-experiment-loop}

在 Andrej Karpathy 的 [autoresearch](https://github.com/karpathy/autoresearch) 里，Agent 修改 `train.py`，训练五分钟，再看模型在验证集上平均用多少比特表示一个字节。这个数越低越好。每次给同样长的训练时间，Agent 就能拿新想法和上一轮留下的版本比一比。

假设这个指标连着几轮都在改善。我们有理由说，在相同的训练时间内，Agent 找到了更好的训练脚本。可要说它越来越会挑实验了，还缺什么证据？

跟着一次改动走一遍，就能看清这里有哪些工作。有人针对某个版本提出补丁，执行者把实验跑起来，验证器检查实际结果，调度器分配预算，再决定下一轮沿用哪个版本。一个程序可以包办这些事，也可以让多个执行者并行探索不同的假设。MARS 采用后一种做法，在预算约束下搜索，把实验拆成模块，再回顾各个方案为什么会跑出不同的结果。 <d-cite key="chen2026mars"></d-cite>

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

_图 1　下一轮设计实验时，既能参考保留下来的改动，也能回查那些失败的尝试。_

## 哪些改动值得再跑一次？ {#the-verifier-defines-progress}

实验顺利跑完了，有时还是拿不准补丁该不该留。假设一个 Agent 通过模型上下文协议（MCP）调用工具，经常选对工具，却传错参数。你改了它的工具使用说明。现在每次传参都符合接口定义的参数约束（schema）。用户交代的事情，它多办成了几件？

设计这次实验，要把几个问题分开。

- **评估方案**规定拿哪些任务来测、新旧版本怎么比。这里我会同时统计参数合规率和任务完成率。
- **验证器**逐次检查 Agent 实际发出了什么请求、任务有没有完成、结果能否复现。
- **验收规则**规定什么情况下保留改动，什么情况下放弃，结果波动多大时需要再跑。

三件事可以交给同一个程序做。读实验报告的人得看得出来，程序检查了什么，又凭什么决定采用新版。 <d-cite key="hamm2026tame"></d-cite>

开发期间，我会让 Agent 反复回放已知的失败案例。筛选补丁时，另用一组受保护的任务。等到最后要对效果下结论，再拿出一批全新的任务。要是从头到尾只用一套题，每次决定保留哪个补丁，都会给下一轮搜索透露一点关于考题的信息。

比较时给两个版本相同的任务和预算。多跑几次，记下分数、成本和失败原因。碰到开放式研究，还得检查对照实验是否成立、测量结果能否支撑结论。HarnessOpt-Bench 展示了这笔验证开销从何而来。只改一处，可能就得让一个每次表现都有波动的 Agent 跑遍许多任务。 <d-cite key="ursekar2026harnessopt,yamada2026scientist"></d-cite>

## 给下一轮实验留下什么？ {#orchestration-and-long-horizon-memory}

假设某项改动能加快训练，一调大批量，加速效果就消失了。如果下一轮 Agent 读到的只有「这项改动能加快训练」，它可能会再花一轮预算，重新发现这个例外。

我会保留每次尝试的代码差异、配置、测量值和日志，失败的尝试也一样。技能库里可以只写一条简短的经验，说明什么条件下值得试，再附上那次比较不同批量的实验。在 MLEvolver 的实验里，能逐条查回历史尝试的做法，比只维护一份不断更新的摘要效果好。删去长期用不上的经验，平均来看也有帮助。 <d-cite key="tam2026mlevolver"></d-cite>

调度器据此安排下一项实验，判断哪些失败值得重试、值得花多少预算、什么时候更换基线。小改动交给一个 Agent 就能做完。实验昂贵时，可以先让规划者写下假设和预期效果，再分头做独立试验，最后请审查者检查结果。即使几个角色用的是同一个模型，也可以把评估程序放在执行者无权修改的位置，保证前后用同一把尺子。 <d-cite key="chen2026mars,karten2026prime"></d-cite>

## 从哪一步开始算递归？ {#when-the-optimizer-enters-the-loop}

前面改的是训练脚本，或是一份教 Agent 调用工具的技能。现在我们往上走一层，改一改生成这些补丁的办法。比如，任务技能教 Agent 怎么跑实验，元技能教它怎样为任务技能提出修改、检验效果、筛选版本。Skill∞ 允许 Agent 连这份元技能也一起改。 <d-cite key="tao2026skillinfinity"></d-cite>

要判断系统有没有走到我在这里所说的**递归自我改进（RSI）**，得跟着验收通过的版本再走一轮。新版 Agent 有没有参与设计自己的下一版？即使研究 Agent 一版比一版强，也完全可能一直由外面那个固定的 Agent 替它改代码。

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

_图 2　内循环检验脚本或技能的修改，外循环检验负责修改它们的 Agent。递归发生在通过验收的 Agent 也参与设计自己下一版的时候。_

AIDE² 把这两个问题分开做了实验。在一次持续八天的运行中，外层 Agent 始终固定，由它提出对研究 Agent 的修改，先后有七次重写通过验收。研究者在另一项实验中让改进后的版本接手外层工作。两组最终得分接近，重复次数还不足以判断新版本是否更擅长改进研究 Agent。 <d-cite key="srikanth2026aide2"></d-cite>

_Waiting for Gödel_ 则让初始版本和演化后的版本修改相同的目标。在五个模型、三个基准上，演化后的版本每次修改往往生成更少的 token，修改质量却没有稳定提升。要决定下一轮研究预算交给谁，这两项结果都值得看。 <d-cite key="surina2026waiting"></d-cite>

## 怎样考核负责改技能的 Agent？ {#an-example-with-mcp-tools}

再来看那个总是传错参数的 MCP Agent。现在可以给它设计两组实验。

**先测技能。** 让 Agent 分别按新旧两份说明调用工具，两版都跑一遍过去出过错的任务和新任务。分别统计参数合规率和任务完成率。

**再测改技能的办法。** 试着加一条要求，写补丁前先复现故障。让采用新旧两套办法的 Agent 从同一份技能出发，面对同一批没接触过的工具服务器，各自在相同的搜索预算内改出一版技能。拿事先留出的同一批任务检验这两份成果，再算算各自花了多少成本。

第一组实验可能帮我们选出一个很好的补丁。第二组实验回答的是，下次遇到陌生工具，还值不值得让 Agent 按新办法改技能。至于这个过程有没有递归，再往后翻一页实验记录就行了。下一次修改这套办法的建议，是哪个版本提出来的？
