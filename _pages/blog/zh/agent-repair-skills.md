---
layout: distill
title: "LLM Agent 的 13 个常见问题与对应的解决方法"
description: "每个问题对应一个可直接使用的 Skill。根据实际症状选择方法，完成修复后再按原要求验证。"
date: 2026-12-17
published: true
lang: zh-CN
permalink: /blog/2026/agent-repair-skills/zh/
translation_url: /blog/2026/agent-repair-skills/
authors:
  - name: Zhenheng Tang
    url: "https://scholar.google.com/citations?user=FlYcrEcAAAAJ"
    affiliations:
      name: The Hong Kong University of Science and Technology
      url: "https://hkust.edu.hk/"
bibliography: 2026-12-17-agent-repair-skills.bib
toc:
  - name: "01. 生成结果雷同"
    id: vary-candidates
  - name: "02. 越改评分越高，效果越差"
    id: calibrate-review
  - name: "03. 多位评审共同漏检"
    id: independent-review
  - name: "04. 用户说不清偏好"
    id: elicit-preferences
  - name: "05. 回答迎合提问者"
    id: challenge-premise
  - name: "06. 好候选被淘汰"
    id: audit-selection
  - name: "07. 批量结果不一致"
    id: template-batch
  - name: "08. 局部修改引入回归"
    id: protect-edits
  - name: "09. 上下游无法衔接"
    id: test-handoff
  - name: "10. 沿用过期需求"
    id: refresh-brief
  - name: "11. 重试没有进展"
    id: break-loop
  - name: "12. 工具成功，交付失败"
    id: verify-outcome
  - name: "13. 把一次反馈当成长期规则"
    id: scope-memory
---

## 01. 要求多种风格，生成的结果却很相似 {#vary-candidates}

让 Agent 一次生成十个方案，可能只得到同一种思路的十种措辞。图像、动作和音频也可能只有表面差异。

**对应 Skill**　[`vary-candidates`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/vary-candidates/SKILL.md)

先把必须保持一致的部分和可以变化的维度分开，再为每个维度指定参考。比如固定角色和机位，画面参考只取材质，动作参考只取节奏，音频参考只取音色。每个维度各选两种，就能用一条指令安排 8 组组合，底层工具可以分次生成。

**怎么验证**　遮住标签，逐个维度比较。静音后能否区分两种动作？只听声音能否分辨两种音色？哪一项没有产生差异，就单独调整那一项。

## 02. 反复修改后，评审分数提高了，实际质量却没有改善 {#calibrate-review}

当评审标准和用户目标不一致时，Agent 可能越改越偏。自我反馈在一些任务中有效，在另一些推理任务中也可能降低正确率。 <d-cite key="madaan2023,huang2023"></d-cite>

**对应 Skill**　[`calibrate-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/calibrate-review/SKILL.md)

先校准评审标准。用户可以直接写标准、给出正反例让 Agent 提炼，也可以只给原则，让评审把原则展开成可观察的判断条件。把用户明确提出的要求与模型的推断分开，保留当前最佳版本，每轮先改证据最充分的一处。

**怎么验证**　留几组没参与制定标准的样例，检查评审能否预测真实选择。若评审更喜欢新版，但用户盲选或任务测试更偏向旧版，先保留旧版，再修正标准。

## 03. 多个 Agent 都同意，交付物仍有明显错误 {#independent-review}

评审可能依赖同一份有误的摘要，也可能存在同家族偏好。即使换了模型供应商，评审之间也可能犯相同的错误。 <d-cite key="pombal2026,kim2025"></d-cite>

**对应 Skill**　[`independent-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/independent-review/SKILL.md)

让评审独立读取原始需求和同一版交付物，先隐藏作者、自评和其他评审的意见。一位逐项核对要求，另一位尝试构造最小反例。条件允许时可引入其他模型家族。最后合并重复发现，用实测或原始材料核实争议。

**怎么验证**　计算第二位评审找回了第一位漏掉的多少个已知缺陷，同时统计误报与核实成本。第一位没有漏检时，补漏率不适用。已经复现的关键问题需要修复后再验，赞成票不能替代复验。

## 04. 用户看得出好坏，却很难准确描述偏好 {#elicit-preferences}

“有质感”“更专业”“更有电影感”都可能对应几种不同的修改方向。让用户反复解释这些形容词，往往很难缩小范围。

**对应 Skill**　[`elicit-preferences`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/elicit-preferences/SKILL.md)

把最影响结果的分歧变成一对小样，每次尽量只改变一个因素。比如用同一段旁白，保持响度接近，只改变混响。允许用户选择其中一个、两个都行或两个都不要。用视觉问题澄清文生图意图也有相关研究。 <d-cite key="wen2026"></d-cite>

**怎么验证**　换一份素材，先记录对用户选择的预测，再打乱顺序让用户盲选。预测失败时，缩小这条偏好的适用范围。

## 05. Agent 顺着提问者的观点寻找证据 {#challenge-premise}

当问题中已经包含倾向性结论时，Agent 可能只搜集支持它的材料，忽略同样合理的其他解释。

**对应 Skill**　[`challenge-premise`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/challenge-premise/SKILL.md)

保留目标、预算和约束，先把待验证的判断改写成中性问题。为每个竞争解释找出能推翻它的观察结果。例如，比较多 Agent 和单 Agent 时，把相同预算下的单 Agent 多次尝试也纳入对照。

**怎么验证**　保持事实和评价标准不变，只在独立会话里调换提问者表达的立场。如果事实结论跟着翻转，逐项回查证据。用户明确做出的审美选择仍应尊重。

## 06. 生成了合格结果，筛选时却把它淘汰了 {#audit-selection}

只看最终入选项，很难判断生成器没能产生合格候选，还是筛选器漏掉了它。固定候选集可以把两种情况分开测量。 <d-cite key="hu2026"></d-cite>

**对应 Skill**　[`audit-selection`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/audit-selection/SKILL.md)

保留所有候选、入选记录和淘汰理由。先按硬性要求逐项判断合格、不合格或证据不足，再在合格项中按偏好排序。优先复用已有的合格结果。

**怎么验证**　假设 10 个任务中，8 个至少生成了一个合格候选，最后有 5 个选对了。生成覆盖率是 8/10，有合格候选时的选中率是 5/8。先重筛那 3 个选错的任务，再分析另外 2 个任务为何没生成合格结果。

## 07. 批量生成时，固定字段和格式逐渐失控 {#template-batch}

同一个 Agent 逐份生成海报、报表或实验配置时，日期、单位、编号和字段含义都可能发生变化。

**对应 Skill**　[`template-batch`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/template-batch/SKILL.md)

把精确值绑定到带唯一编号的源数据，让模板、公式或脚本重复执行固定规则。只把需要创意的部分留给模型。批量运行前，先试最长值、缺失值和重复编号。

**怎么验证**　只改一条源记录，确认对应成品及其合理依赖随之更新，其他结果保持不变。检查实际导出文件中的值，特别留意缺项、错位与截断。

## 08. 修改一处，却破坏了已经满意的部分 {#protect-edits}

“其他地方别动”没有规定工具实际能改哪里。整段重生成可能同时改变构图、动作、声音或原有程序行为。

**对应 Skill**　[`protect-edits`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/protect-edits/SKILL.md)

保留可恢复的基准版本，把修改限制落实到图像蒙版、骨骼关节、时间区间、段落或代码补丁。工具只能整体重做时，优先提取要改的部分再合并，说明哪些区域无法保证不变。

**怎么验证**　分别检查目标区域、两侧接缝和受保护部分。修改动作时回放衔接帧并对比未改的骨骼轨道，修改程序时重跑旧功能的回归测试。

## 09. 子任务各自合格，组合后却无法使用 {#test-handoff}

不同 Agent 对版本、单位、时间起点或字段含义的理解可能不同。音效内容和画面匹配，也可能在时间上错位。 <d-cite key="zhang2024"></d-cite>

**对应 Skill**　[`test-handoff`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/test-handoff/SKILL.md)

先选一个最容易暴露兼容问题的样例，让下游实际读取上游产物，完整走一遍最终流程。根据第一次出现差异的位置，明确双方需要共享的版本、标识、单位和容许误差。

**怎么验证**　用同一样例重新跑通。比如画面触地和声音起点相差 0.10 秒，在每秒 30 帧的成片里就是 3 帧。按项目允许的误差验收，确认无需人工重新解释数据后再扩大批量。

## 10. 多轮讨论后，Agent 仍在执行已经撤销的要求 {#refresh-brief}

用户逐步澄清需求时，模型早期补充的假设可能持续影响后续回答。 <d-cite key="laban2025"></d-cite>

**对应 Skill**　[`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md)

从用户的实际决定中重建一份简短任务说明。列出当前目标、仍有效的约束、已确认的素材版本和待解决问题。把已撤销决定与未经确认的推断分开。旧方案仍造成干扰时，再用干净会话执行。

**怎么验证**　用新任务说明直接产出下一版。核对旧目标是否消失，同时确认没有撤销的语言、时长、接口等要求仍然保留。

## 11. Agent 反复重试，却没有获得新信息 {#break-loop}

换一组搜索词、换一种提示写法、重新运行一次命令，都可能只是在重复上一轮已经做过的检查。

**对应 Skill**　[`break-loop`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/break-loop/SKILL.md)

记录每次尝试改变了什么状态、排除了哪种解释。没有进展时，选择一个能区分剩余原因的检查。对于仍在运行的任务，先观察进度。外部提交超时后，先只读核对原操作状态，避免重复提交。 <d-cite key="li2026"></d-cite>

**怎么验证**　检查后应能指出排除了哪种原因，或发现了什么状态变化。确实没有可行的新检查时，说明缺少哪一项证据，继续处理不受影响的工作。

## 12. 工具返回成功，用户拿到的结果却不能用 {#verify-outcome}

导出完成只能说明导出流程结束了。文件可能是旧版，视频可能有音轨却全程静音，安装包也可能漏掉依赖。

**对应 Skill**　[`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)

从接收者实际拿到的文件、链接或安装包开始，先确认版本，再检查用户最关心的操作。外部系统优先通过只读方式核实状态。没有权限或工具检查的部分，保留为未验证。

**怎么验证**　用正常样本和一份已知有缺陷的本地副本测试验收流程。若静音文件也通过检查，就需要改进验收方法。抽查过片头和片尾，只能说明这两个位置的情况。

## 13. Agent 把一次纠正泛化成了长期偏好 {#scope-memory}

反复总结经验时，模型可能遗漏规则成立的前提，把针对一个版本的反馈应用到无关任务上。 <d-cite key="zhang2026"></d-cite>

**对应 Skill**　[`scope-memory`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/scope-memory/SKILL.md)

保留反馈原话、对应版本和适用条件，区分单次决定、项目约定和明确的长期偏好。为每条推断找一个最容易误用的相邻反例。持久化记忆需要相应授权。

**怎么验证**　分别测试同类任务、明确相反的任务和信息不足的新任务。检查 Agent 能否在三种情况下分别复用经验、遵循新要求、保留未知。

---

**如何自动选择 Skill**　如果多个问题同时出现，可以使用 [`agent-repair`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/agent-repair/SKILL.md)。它先对照当前要求与实际结果，选一个适用的方法，处理后按原标准复查。证据不足就先补充观察，工作正常就继续执行。自动调用取决于宿主和模型，也可以在项目里加入[检查指令](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/examples/checkpoints.md)。

[开源仓库](https://github.com/wizard1203/Agent-Repair-Skills) · [中文安装说明](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/README.zh-CN.md) · [研究来源](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/docs/research.md)
