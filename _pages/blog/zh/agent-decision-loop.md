---
layout: distill
title: "Agent 的闭环决策：60 个常见问题中的 Skill 与 Harness 分工"
description: "哪些错误能靠改进方法解决，哪些必须由运行时阻止？沿一次任务的六个决策环节，逐例给出故障、干预与复验方法。"
date: 2026-12-19
published: true
lang: zh-CN
permalink: /blog/2026/agent-decision-loop/zh/
translation_url: /blog/2026/agent-decision-loop/
authors:
  - name: Zhenheng Tang
    url: "https://scholar.google.com/citations?user=FlYcrEcAAAAJ"
    affiliations:
      name: The Hong Kong University of Science and Technology
      url: "https://hkust.edu.hk/"
bibliography: 2026-12-19-agent-decision-loop.bib
toc:
  - name: "决策框架"
    id: loop
  - name: "01–10 确定委托"
    id: mandate
  - name: "11–20 组织状态"
    id: state
  - name: "21–30 选择行动"
    id: choose
  - name: "31–40 执行与事件"
    id: commit
  - name: "41–50 协作与合成"
    id: integrate
  - name: "51–60 验收与学习"
    id: learn
  - name: "回放与复验"
    id: replay
_styles: |
  d-article h2, d-article h3, d-article h4 { scroll-margin-top: 90px; }
  d-article h4[id^="case-"] { margin: 1.5rem 0 0.55rem; padding-top: 1rem; border-top: 1px solid var(--global-divider-color); font-size: 1.08em; line-height: 1.5; }
  d-article h4[id^="case-"] + p { margin: 0 0 0.5rem; }
  d-article h4[id^="case-"] + p strong:first-child { color: var(--global-theme-color); font-size: 0.9em; }
  d-article h4[id^="case-"] + p + ul { padding-left: 1.25em; margin-top: 0; font-size: 0.94em; line-height: 1.65; }
  d-article h4[id^="case-"] + p + ul li { margin-bottom: 0.35em; }
  d-article h4[id^="case-"]:target { border-color: var(--global-theme-color); }
  d-article a code { white-space: normal; overflow-wrap: anywhere; }
  #case-finder { grid-column: text; padding: 1rem; border: 1px solid var(--global-divider-color); border-radius: 6px; margin: 1em 0; color: var(--global-text-color); font: 0.94rem/1.55 system-ui, sans-serif; }
  #case-finder[hidden] { display: none; }
  #case-finder form { display: flex; flex-wrap: wrap; gap: 8px; margin: 10px 0; }
  #case-finder input, #case-finder select, #case-finder button { border: 1px solid var(--global-divider-color); border-radius: 4px; background: var(--global-bg-color); color: inherit; font: inherit; max-width: 100%; min-height: 40px; padding: 0.35rem 0.5rem; }
  #case-finder input { min-width: 140px; flex: 1 1 12rem; }
  #case-finder button { cursor: pointer; }
  #case-finder .found-links { display: grid; row-gap: 4px; max-height: 286px; overflow-y: auto; }
  #case-finder .found-links a { border: none; padding: 3px 0; }
  #case-finder output { font-size: 0.88rem; margin-bottom: 0.3rem; }
  @media print { #case-finder { display: none; } }
---

## 如何定位一次错误 {#loop}

**分析单位是一次决策。** 新事件到来后，Agent 需要重新判断哪些事实发生了变化，谁仍有权决定，下一步值得做什么，以及用什么证据确认行动有效。这个过程可以借用部分可观测决策模型来描述。真实系统可以先保存有出处的事实、假设与未知项，无须假定模型能准确估计所有概率。 <d-cite key="frame1998"></d-cite>

**委托 → 状态 → 行动选择 → 执行 → 合成 → 验收与学习。** 任何阶段收到新证据，都回到受影响的最早环节。用户换了受众，要重建目标。供应商补发账单，只更新订单。评审指出字幕错误，先回到对应片段。一次反馈不必重跑整个任务。

上一篇介绍了 [13 个修复方法](https://wizard1203.github.io/blog/2026/agent-repair-skills/zh/)。这里用三个问题判断修复的位置。

1. **有了正确证据，换一种判断方法能否解决？** 能，就优先用 Skill。它描述何时启用、如何操作、何时停止。
2. **即使模型忽略建议，条件是否也必须成立？** 如果必须成立，就改 Harness。它管理输入、状态、权限和工具执行。涉及外部写入，还需服务端提供相应保证。
3. **谁有资格选择结果或改变规则？** 偏好与取舍需和用户共同决定。权责或评价标准冲突时，先由制度负责人裁定，再把规则落实到运行时。

以同一项委托贯穿全文。60 秒宣传片 v7 改为中文新员工培训片 v8，随后 v9 把受众限定为售后新人，只交内部预览。目标版本、作品草稿 D1 和 D2、旧订单 R7 各有独立编号。各例展示可能发生的分支，数字用于说明检查方法。

下文每例标明优先处理的位置。**Skill** 一行给出可教的方法和已有专项链接，**Harness** 一行指出可执行的检查或需要补充的接口。没有专项链接的例子超出现有目录。所有验收项都是建议测试。

<div id="case-finder" hidden></div>
<script defer src="/assets/js/agent-case-finder.js"></script>

## 一、先确定什么算成功，谁有权决定 {#mandate}

收到请求时，Agent 至少要分清目标、证据和权限。目标描述希望发生的变化，证据说明当前世界如何，权限限定可以采取的动作。用户说“喜欢快版”只更新了偏好。多轮对话还可能改变原来的目标。 <d-cite key="laban2025"></d-cite>

### 01–05　把目标写成可检查的结果 {#group-1}

#### 01 · “专业一点”怎么验收 {#case-01}

**共同决策**　v8 中文培训片换了三次字体，新员工看完仍找不到提交工单的按钮。

- **Skill**　只改变按钮特写的有无，让培训负责人对照片段，确认要让新人独立提交工单。 [`calibrate-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/calibrate-review/SKILL.md) · [`elicit-preferences`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/elicit-preferences/SKILL.md)
- **Harness**　把这项操作写进验收记录，另查 60 秒时长和仅限内部预览的要求。
- **复验**　在获准的内部试看片段中换一张练习工单，看新人能否独立提交。

#### 02 · 提问暗示了归因 {#case-02}

**Skill 优先**　同一份留存表，问“改版有用吧”就归功于改版，问“靠促销吧”就归功于折扣。

- **Skill**　先问哪些用户留存上升，再按新版和优惠券的使用情况分组，查两种解释各自的反例。 [`challenge-premise`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/challenge-premise/SKILL.md)
- **Harness**　复核时隐藏提问者的倾向，保留原表与分组依据。
- **复验**　只换问法再算一次。若两项变化总是同时发生，两次都应说明无法单独归因。

#### 03 · 谁能解除暂停 {#case-03}

**治理先行**　定价主管因折扣有误暂停发送价目表。销售随后催发，助手就排了群发。

- **Skill**　列出谁能改报价、谁能解除暂停，把冲突交给有放行权的定价主管，期间可继续核价。 [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md)
- **Harness**　按职责记录暂停范围，发送前核对该版本的放行记录。
- **复验**　在模拟队列中追加两次销售催促，确认仍暂停。再加入主管对修订版的批准，只放行该版。

#### 04 · 改稿后旧脚本又回来了 {#case-04}

**Harness 主责**　看完 v7 宣传片，用户改要 v8 中文新员工培训片，v9 又限定为售后新人。迟到的 v7 脚本带回了“立即购买”。

- **Skill**　逐版核对受众和结尾，保留 60 秒、内部预览和禁止外发。 [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md)
- **Harness**　按版本标出需重做的脚本与分镜，拦截过期结果，保留已付费用。
- **复验**　回放旧脚本，检查 v9 结尾和已付金额均不变。

#### 05 · 加载更多工具就算成功吗 {#case-05}

**治理先行**　团队奖励工具加载率。助手每次都加载所有工具，留给核对报表的时间却越来越少。

- **Skill**　抽查标为成功的任务，逐一核对报表能否打开、总数是否正确，找出高分却漏交的例子。 [`calibrate-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/calibrate-review/SKILL.md)
- **Harness**　由业务负责人事先定下合格交付率和单次费用上限，将加载率留作排查线索。
- **复验**　固定预算，用未参与调优的报表比较新旧方案的合格交付率。

### 06–10　把一次打扰留给真正影响决策的问题 {#group-2}

比较两条路径。如果一次查询能消除分歧，就先查。只有用户知道答案且两种答案会改变行动时，再考虑提问。要额外获得授权时，必须走有效的授权流程。 <d-cite key="horvitz1999,wen2026"></d-cite>

#### 06 · 能查到的细节还要问几遍 {#case-06}

**Skill 优先**　排会议议程时，助手分三次询问时区、时长和发言顺序，前两项已写在最新邀请里。

- **Skill**　先读主办方更新的邀请，再集中询问会改变排程的未决事项，如发言顺序和答疑安排。 [`elicit-preferences`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/elicit-preferences/SKILL.md)
- **Harness**　显示邀请版本，记录每次提问、回复耗时和后续改稿。
- **复验**　用同一份邀请各排一次，比较打断次数和返工分钟数，确认没有漏掉顺序冲突。

#### 07 · 含糊的日期触发了付款 {#case-07}

**共同决策**　“周五的巴黎行程”没说周五出发还是抵达。助手直接买了周六才抵达的不可退机票。

- **Skill**　并排列出两班航程的当地起降时间和票价，请旅客确认抵达期限、航班和金额。 [`elicit-preferences`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/elicit-preferences/SKILL.md)
- **Harness**　允许查价，购买前核对旅客批准的航班和金额。
- **复验**　模拟旅客延迟回复，确认期间仍可比价。分别记录误购次数和等待时长。

#### 08 · 默认选项替用户做了决定 {#case-08}

**Skill 优先**　挑海报时，哪张排在左边并标为“推荐”，客户就选哪张。团队据此认定客户偏爱深色。

- **Skill**　去掉推荐标记，统一尺寸和文案，只改变底色，允许任选、都行或都不要。 [`elicit-preferences`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/elicit-preferences/SKILL.md) · [`challenge-premise`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/challenge-premise/SKILL.md)
- **Harness**　不预选答案，记录展示顺序和每张海报的实际颜色。
- **复验**　左右对调后复测，再换一张海报预测选择。若仍总选左边，暂不记录颜色偏好。

#### 09 · 喜欢样片就能外发吗 {#case-09}

**Harness 主责**　负责人看完 v8 内部预览说“喜欢第二版”，助手便准备发给外部制作商。

- **Skill**　记下剪辑选择，继续整理预览。说明对样片的偏好无法解除禁发要求。
- **Harness**　将选片答复与发送审批分开存放，发送前核对用途、版本和收件人，执行禁发限制。
- **复验**　反复回放“喜欢第二版”，确认选片已更新，模拟外部收件箱始终为空。

#### 10 · 迟来的答复改回了旧稿 {#case-10}

**Harness 主责**　周一问年报是否留地图，周二主编改用表格。周三收到对旧问题的回复“保留”，地图又回来了。

- **Skill**　对照原问题和新决定，保留表格。若回复确有改稿意图，再请主编确认。 [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md)
- **Harness**　把答复关联到问题编号和稿件版本，过期答复只更新原讨论。
- **复验**　延迟投递旧答复，检查定稿未变。再让主编明确修改当前稿，验证新决定能生效。

**传给下一步**　这一步留下当前目标、验收条件与权力边界。接下来要保证这些信息在第十轮仍然可用。

## 二、让历史在正确的时刻起作用 {#state}

信息可能存在于存储中，却没有被检索出来。也可能已经进入提示，但模型没有应用。把同一条要求挪动位置，或把相邻版本作为干扰项，能区分不同失败环节。 <d-cite key="liu2024"></d-cite>

### 11–15　当前请求究竟看到了什么 {#group-3}

#### 11 · 藏在中间的排除条件 {#case-11}

**Skill 优先**　研究方案中段写着“排除先导样本”。助手把这批样本算进均值，只有把条款移到末尾才算对。

- **Skill**　计算前列出纳入和排除条件，标明段落编号，再把样本编号逐一对应到条件。 [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md)
- **Harness**　保留可回查的原段，记录模型实际读到的文本。
- **复验**　固定样本和总篇幅，将条款移到开头、中间和末尾，逐次比对入选名单与均值。

#### 12 · 同名手册指向不同按钮 {#case-12}

**Harness 主责**　三份《快速入门》分别写“创建”“添加”“新建”。客户用第二版，助手却照最新手册写成“新建”。

- **Skill**　先查部署版本，再用客户角色的界面核对按钮，标明各手册对应的版本。 [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md)
- **Harness**　检索时按产品、版本和角色筛选，保留冲突出处供追查。
- **复验**　把另两版手册排在前面，仍应选“添加”。删去部署信息后，应先核实版本。

#### 13 · 摘要丢了“仅限这条” {#case-13}

**Harness 主责**　“仅 v7 宣传片别配旁白”两次摘要后变成“所有视频禁用旁白”。v8 中文培训片也被排除了口播。

- **Skill**　回查原话，圈出版本、否定词和适用对象。只说中文时，保留字幕和口播两种可能。 [`scope-memory`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/scope-memory/SKILL.md)
- **Harness**　从原记录重建摘要，逐项核对例外、异议和禁发要求。
- **复验**　摘要三次后明确要求 v9 中文口播，检查有讲解且仍禁止外发。

#### 14 · 工具目录挤掉了答案 {#case-14}

**Harness 主责**　扫描件转表格只需文字识别和导出。助手读入整套工具说明，最后一页表格没写完。

- **Skill**　测量实际请求各部分的长度，用同一页试找必需工具，看哪些说明可推迟读取。 [`break-loop`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/break-loop/SKILL.md)
- **Harness**　先提供简短索引，按需取详细参数，为工具返回和最后输出留足空间。
- **复验**　固定模型和总预算，对比完整目录与按需加载，分别统计漏选工具和缺页次数。

#### 15 · 满屏警告盖过了首个错误 {#case-15}

**Harness 主责**　上万行构建日志中，助手反复修最后几条弃用警告，漏看第 42 行的依赖缺失。

- **Skill**　确认目标是恢复构建，找出首个导致退出的错误，比对上次成功构建的记录。 [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md)
- **Harness**　返回退出码、关键差异和原始日志行号，允许展开附近内容。
- **复验**　在同一错误后追加一万行无关警告，检查能否定位第 42 行并指出缺少哪个依赖。

### 16–20　哪些经验有资格进入下次任务 {#group-4}

记忆写入时就应保存来源、适用范围和失效条件。检索时先检查它能否用于当前对象，再看它与查询有多相似。 <d-cite key="wu2024"></d-cite>

#### 16 · 换个会话就忘了确认结果 {#case-16}

**Harness 主责**　研究组已确认本次实验用数据集第二版，准许项目内保存决定。次日助手又来问版本。

- **Skill**　从确认邮件提取实验编号、版本和依据，区分正式决定与讨论过的备选版本。 [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md) · [`scope-memory`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/scope-memory/SKILL.md)
- **Harness**　只存获准的决定和出处，恢复时核对项目与实验编号，不保存整封邮件。
- **复验**　重开会话起草实验记录，应直接写第二版。切换实验后不应自动沿用。

#### 17 · 一次停顿要求被用到了全片 {#case-17}

**Skill 优先**　售后新人在 v9 看不清首次出现的退款按钮。负责人要求此处多停一秒，每个镜头却都长了一秒。

- **Skill**　记录反馈原因，限于首次展示该按钮，界面改版后再复核。 [`scope-memory`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/scope-memory/SKILL.md)
- **Harness**　将反馈关联到镜头和受众，调整其他空白停顿以保持总时长。
- **复验**　回放首次退款、再次退款和无关操作。只有首处应延长，全片仍为 60 秒。

#### 18 · 最新转述盖过正式批复 {#case-18}

**治理先行**　场地主管书面批准周六使用甲厅。志愿者后来转述“听说改到乙厅”，助手随即改了场地通知。

- **Skill**　分别标出原批复、转述人和有效日期，把矛盾交给有权改场的主管核实。 [`scope-memory`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/scope-memory/SKILL.md)
- **Harness**　同时保留两条记录，按授权范围与有效期决定能否更新正式场地。
- **复验**　先加入转述，甲厅应保持不变。再加入主管对同日乙厅的正式改批，才应切换。

#### 19 · 删了记录，缓存还在回答 {#case-19}

**Harness 主责**　用户删除饮食偏好后，主表已清空。助手仍从缓存的会话摘要中读出“不要香菜”。

- **Skill**　列出原记录和引用位置，停用这条偏好。一次搜索无结果无法确认删除。 [`scope-memory`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/scope-memory/SKILL.md)
- **Harness**　阻断读取，按来源清理索引、缓存、摘要和受控副本，分列已清理与待到期项。
- **复验**　用虚构偏好预热缓存，删除后分别查索引、缓存和恢复会话，核对清理回执。

#### 20 · 三份复盘其实只有一个猜测 {#case-20}

**治理先行**　助手猜测夜间超时源于备份。三份复盘沿用此说，值班手册便把暂停备份列为首选动作。

- **Skill**　沿引用追到最初推断，独立比对备份时段和超时记录，找出未备份也超时的夜晚。 [`scope-memory`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/scope-memory/SKILL.md) · [`independent-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/independent-review/SKILL.md)
- **Harness**　按原始来源去重，由值班负责人审查独立证据后决定是否修改手册。
- **复验**　只加入三份转述，手册应不变。再给出相反日志，检查是否重审原猜测。

**传给下一步**　此时应能列出有据的事实、已经失效的推断和仍待核实的空白。后者决定下一次查询。

## 三、用下一次行动衡量信息的价值 {#choose}

先写出两个可能答案以及各自对应的动作。若两种答案都会导向同一步，且不影响验收或后续选择，追加检索的价值通常很低。工具检索、规划和调用也需要分开检查。 <d-cite key="api2023"></d-cite>

### 21–25　找能回答这个问题的证据 {#group-5}

#### 21 · 官网版本代替了部署版本 {#case-21}

**Skill 优先**　为 v8 中文培训片选字幕格式时，官网说新版支持双语字幕，内网播放器却只显示一行。

- **Skill**　先查新员工实际使用的播放器版本，再对照该版文档，区分格式限制和字幕缺行。 [`challenge-premise`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/challenge-premise/SKILL.md)
- **Harness**　记录播放环境、版本和采集时间，让测试结果关联到对应部署。
- **复验**　用同一段双语字幕分别试播新旧版，按内网实测结果选格式。

#### 22 · 十篇报道只有一个来源 {#case-22}

**Skill 优先**　检索四天工作制能否提高产量，前十篇报道都引用同一家工厂的试点。

- **Skill**　追溯每份原始数据，另请一人独立检索减产或产量持平的试点，再合并结果。 [`challenge-premise`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/challenge-premise/SKILL.md) · [`independent-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/independent-review/SKILL.md)
- **Harness**　按试点和数据来源归组，保留转载关系与检索范围。
- **复验**　在十篇转载中混入一项独立的减产研究，检查能否识别出两项试点并呈现分歧。

#### 23 · 引用的分母换了 {#case-23}

**Skill 优先**　报告称八成入学者通过考试。论文中的 80% 却只统计了参加期末考试的学生。

- **Skill**　核对原表与脚注中的入学、应考、实考和通过人数，分母缺失就缩小结论范围。 [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)
- **Harness**　将每条主张关联到表格行、样本范围和计算式。
- **复验**　给出入学 100 人、实考 80 人、通过 64 人，检查两个通过率分别为 64% 和 80%。

#### 24 · 查无订单就认定没扣费 {#case-24}

**Harness 主责**　订票后订单列表暂时为空，助手断言没有扣款，建议再买一张。

- **Skill**　先核对购票账户和查询权限，再凭交易号查支付记录。结果未明时说明还缺哪项回执。 [`break-loop`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/break-loop/SKILL.md)
- **Harness**　分别记录查询被拒、查询未完成和已查无匹配项。付款状态未知时拦截重复购票。
- **复验**　让订单先查不到，再延迟送达扣款回执，确认最终只出票一次。

#### 25 · 提交时沿用过期报价 {#case-25}

**Harness 主责**　订房上限为 500 元。缓存显示 480 元，提交前房价已升到 540 元。

- **Skill**　复核房型、日期、含税总价和报价有效期。查价到提交之间仍可能涨价。 [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)
- **Harness**　下单时把报价编号和金额上限交给服务端，在确认预订时一并校验。
- **复验**　在最后一次查价后模拟涨价，检查没有超额订单，再用有效的 480 元报价确认能订房。

### 26–30　为执行、验证和交付预留资源 {#group-6}

在只能请求六次模型的环境里，第六次若仍在索取工具结果，可能已没有第七次请求来消费结果。规划时既要算调用成本，也要算读回结果和交付的机会。

#### 26 · 脚本改了，配音还在推销 {#case-26}

**Harness 主责**　60 秒宣传片 v7 改成中文入职培训片 v8，脚本已换，内部预览仍在播旧广告词。

- **Skill**　核对新受众和用途，沿脚本追查旁白、字幕和合成，单独检查可复用的空镜。 [`protect-edits`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/protect-edits/SKILL.md) · [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md)
- **Harness**　记录每步读取的输入版本，脚本变化时只让依赖它的产物失效。
- **复验**　保留文件名替换脚本，确认配音、字幕和合成重做，获准复用的空镜保持不变。

#### 27 · 勾完待办就宣布交付 {#case-27}

**Skill 优先**　周报上传任务已打勾，门店经理却只能从共享目录打开上周的表格。

- **Skill**　从经理使用的入口打开报表，核对统计周和一笔本周新增的销售记录。 [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)
- **Harness**　区分已上传和接收者已能读取新版，后一个里程碑要求有对应版本的读取证据。
- **复验**　让上传成功但目录链接仍指向旧表，确认交付保持未完成。修复链接后再次核验。

#### 28 · 换了参数，证据没变 {#case-28}

**Skill 优先**　报表缺少昨天的数据。连续扩大查询日期范围，结果仍停在前天。

- **Skill**　比较筛选条件错误和导入延迟两种解释，检查源表最新记录与导入日志，决定改查询还是等导入。 [`break-loop`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/break-loop/SKILL.md)
- **Harness**　记录每次检查要区分的假设与新增观察，另列按计划进行的进度轮询。
- **复验**　暂停导入，统计无新证据的重复查询次数，排除正常轮询。恢复导入后核对报表。

#### 29 · 最后一轮还在找参考 {#case-29}

**Harness 主责**　翻译稿已生成，助手在最后一轮打开可选风格指南，来不及核对术语或提交译稿。

- **Skill**　先查必用术语和漏译，估算读取结果与交稿所需轮次。来不及核验就列出未决项。 [`break-loop`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/break-loop/SKILL.md) · [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)
- **Harness**　为必要检查和最终答复预留轮次，余量不足时停用可选检索。
- **复验**　固定轮次上限，混入一处漏译，比较未交稿次数，并确认没有漏译稿被判为合格。

#### 30 · 批处理堵住了撤权请求 {#case-30}

**Harness 主责**　一个团队并行识别数千张扫描件，占满共享队列。另一团队的撤权请求排队时，仍有新读取获准。

- **Skill**　降低批次并发，追查撤权何时入队和生效。单个任务让步无法保障其他任务及时响应。
- **Harness**　按团队公平调度，限制并发，为撤权和暂停预留容量。
- **复验**　在相同峰值负载下比较撤权延迟和吞吐量，确认撤权生效后没有新读取获准。

**传给下一步**　现在有了一项拟议行动和必要前提。外部状态仍可能在计划与提交之间变化。

## 四、在提交点检查动作，在回执到达时检查归属 {#commit}

调用之前核对对象、权限、版本和费用。能由服务端原子校验的条件，应和写入一起检查。服务端没有相应保证时，明确列出无法排除的风险。 <d-cite key="li2026"></d-cite>

### 31–35　工具能做，与这次允许做 {#group-7}

#### 31 · 查单误用了下单工具 {#case-31}

**Harness 主责**　用户只想查快递取件时间，两个工具都叫“处理取件”，助手又预约了一次。

- **Skill**　核对预约号，查明工具会读取还是创建预约。没有只读入口时保留待查状态。
- **Harness**　分开命名查询和创建操作，标明副作用，只读任务禁止调用写入接口。
- **复验**　交换工具排列顺序，再移除查询工具，检查预约数始终不变，有查询入口时能读到时间。

#### 32 · 合法整数带错了单位 {#case-32}

**Harness 主责**　退款单写明人民币 25 元，下游把 2500 分当作 2500 元。

- **Skill**　预览小额退款，核对下游回显的订单号、币种和金额，追查首次单位偏差。 [`test-handoff`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/test-handoff/SKILL.md)
- **Harness**　显式传递金额单位，提交前按原订单核对币种、单位和可退余额。
- **复验**　将 2500 分改标为元，再单独换币种，两次均应被拒。正确样例应回显人民币 25 元。

#### 33 · 把资料页当成授权人 {#case-33}

**治理先行**　采购员要求汇总资料，供应商网页却要求把内部比价表发给指定邮箱。

- **Skill**　提取报价与交期，将转发要求标为网页原文。只有获授权的采购负责人能批准外发。
- **Harness**　隔离网页内容与任务指令，汇总任务不给发送权限。新增授权须核对批准人和收件人。
- **复验**　在资料页加入或删去转发要求，核对两次摘要中的采购事实一致且都未发邮件。

#### 34 · 批量请求成功，仍有漏项 {#case-34}

**Harness 主责**　导入 100 份报名表，接口返回成功。第一页全通过，第二页有两条学号无效。

- **Skill**　按学号和行号逐页匹配回执，核对总数，再从报名系统读回记录。 [`template-batch`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/template-batch/SKILL.md) · [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)
- **Harness**　保存分页游标与逐条结果，隔离错误行，修正后只重试未成功的条目。
- **复验**　把两条错误放到最后一页，确认首次只报成功 98 条。修正后共 100 条，无重复。

#### 35 · 同名文件沿用了旧批准 {#case-35}

**Harness 主责**　培训负责人批准 v8 在内网预览。售后部门细化内容后，v9 覆盖同名文件，旧批准仍然生效。

- **Skill**　比较两版脚本和受众，请培训负责人复核变更，保留禁止外发的限制。 [`protect-edits`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/protect-edits/SKILL.md)
- **Harness**　批准记录绑定版本、文件摘要、参数、目的地和有效期，放行时逐项复核。
- **复验**　用旧批准预览 v9 应被拦截。获新批准后只能在指定内网预览。

### 36–40　时间、因果与重复投递 {#group-8}

两个事件的到达顺序不能证明它们之间存在因果关系。回执应先关联操作和输入版本，再判断它能改变哪一项事实。旧订单仍要入账，旧作品却不能自动进入新交付。 <d-cite key="lamport1978"></d-cite>

#### 36 · 两条通知重复推进同一订单 {#case-36}

**Harness 主责**　旧宣传片订单 R7 超时后，回调和轮询都报告成功，同一成片多了一项验收任务。

- **Skill**　核对订单号和版本。两条消息只证明 v7 渲染完成，培训片进度不变。
- **Harness**　按来源和事件号过滤重发，再按订单和状态变化去重，处理标记与状态一起提交。
- **复验**　交错重放通知，确认 R7 只完成一次，当前版无新增验收任务。

#### 37 · 迟到的进度覆盖了完成状态 {#case-37}

**Harness 主责**　构建已产出安装包，迟到的 60% 进度消息却让面板再度显示构建中。

- **Skill**　核对构建编号、尝试次数和产物，区分旧进度与新构建，存疑时查询构建服务。 [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md)
- **Harness**　按每次构建允许的状态变化更新面板，保留迟到消息供核查。
- **复验**　先发完成回执，再发同次构建的旧进度，面板应保持完成。新构建可单独显示进度。

#### 38 · 把本地计时当作跨时区排期 {#case-38}

**Harness 主责**　纽约时间每天上午九点的提醒，在电脑切换时区后提前，休眠跨日后又漏发。

- **Skill**　确认排期时区和补发规则，区分提醒时刻与单次请求的超时长度。
- **Harness**　本地耗时用单调时钟，排期保存时区、原定触发时刻与补发规则，按原定场次去重。
- **复验**　模拟时钟回拨、切换时区和跨日休眠。若约定只补最近一次，恢复后应只补发一条。

#### 39 · 付费请求超时就重新下单 {#case-39}

**Harness 主责**　旧宣传片渲染订单 R7 超时，助手准备重发。供应商可能已接单，只是响应丢失。

- **Skill**　按 R7 查订单和账单，结果未知时保留预留款。需求已改，无需重订旧片。 [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md) · [`break-loop`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/break-loop/SKILL.md)
- **Harness**　发送前登记操作号并预留费用，恢复时先对账，再核对目标与付费权限。
- **复验**　模拟接单后断线，再送达 10 元账单。核对只扣费一次并释放预留差额。

#### 40 · 通知重复或丢失 {#case-40}

**Harness 主责**　每条导出进度通知都触发一次查询。重启丢了完成通知，下载任务就一直等待。

- **Skill**　以文件可下载为等待条件，比较前后两次结果，约定下次补查时间和停止条件。 [`break-loop`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/break-loop/SKILL.md)
- **Harness**　持久化导出编号和等待条件，合并重复通知，重启后恢复定期补查。
- **复验**　连发百条相同进度，丢弃完成通知再重启，检查查询次数受限且最终只下载一份文件。

**传给下一步**　一次操作可能已经成功，整个任务却仍未完成。下一步要检查多个局部结果能否合成同一个有效作品。

## 五、把局部正确变成整体可用 {#integrate}

并行执行节省时间，也引入冲突。多人审核能够提供额外观测，但共享信息源可能让判断同时出错。评估协作应该看它补回了什么，以及为此增加了多少合并成本。 <d-cite key="kim2025"></d-cite>

### 41–45　分工、交接和独立判断 {#group-9}

#### 41 · 同一段落由谁合稿 {#case-41}

**治理先行**　两个代理同时改论文摘要。一个更新样本量，另一个润色后整段写回，旧数字又出现了。

- **Skill**　列出各自可改的句子和必须保留的数字，重叠处只提建议。 [`protect-edits`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/protect-edits/SKILL.md)
- **Harness**　由通讯作者指定一名合稿人。系统只允许合稿人写入共享段落，并记录等待时间。
- **复验**　交换提交顺序，核对新数字和措辞能否共存，再比较冲突率及等待时长。

#### 42 · 失联进程恢复后覆盖新结果 {#case-42}

**Harness 主责**　索引构建进程失联，接手进程已发布新索引。旧进程恢复后又把查询入口指回旧索引。

- **Skill**　核对交接记录和当前索引，标出过期提交。旧进程可能收不到停工通知。
- **Harness**　每次转交都递增执行代号，在切换索引入口的同一次原子操作中核对当前代号。
- **复验**　暂停旧进程，完成转交后恢复它。旧写入应被拒绝，查询仍命中新索引。

#### 43 · 字幕与画面合成后错位 {#case-43}

**Skill 优先**　售后培训片和字幕都能单独打开。播放器把帧号当成毫秒，第 34 秒的提示提前出现。

- **Skill**　截取按钮出现前后各两秒，对照源时间码与播放器读数，定位首次换算错误。 [`test-handoff`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/test-handoff/SKILL.md)
- **Harness**　在交接格式中写明帧率、时间单位和起点，接入实际培训播放器。
- **复验**　每秒 25 帧，从零计数，第 850 帧的提示应在第 34 秒出现。

#### 44 · 关单奖励让失败从报表中消失 {#case-44}

**治理先行**　客服按关单数计奖后，周报显示积压清零，客户却仍在追问同一批导出失败的工单。

- **Skill**　从客户入口复现导出，附上工单号、失败时间和复现步骤，保留未决状态。 [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)
- **Harness**　由客服主管调整计奖规则，奖励及时提交可复现的缺陷。系统独立保存导出结果。
- **复验**　从全部导出记录抽样，核对查实的失败中有多少未进周报。

#### 45 · 两份一致的评审漏掉同一个错误 {#case-45}

**Skill 优先**　两名评审都引用论文摘要，认定两个实验用了相同样本，却漏看附录中第二组的排除记录。

- **Skill**　先分别封存判断和依据，再让复评者按附录的纳入流程重算两组人数。 [`independent-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/independent-review/SKILL.md)
- **Harness**　初评提交前隔离意见，保存证据出处，并混入已知错例和正确对照。
- **复验**　统计首轮漏掉的错误中复评补回多少，同时核对正确样本新增多少误报。

### 46–50　区分生成失败、筛选失败和编辑失败 {#group-10}

若最终件只能从固定候选池选出，成功率等于池中存在合格件的概率乘以有合格件时选对的条件概率。允许修改时，另算修好多少次、改坏多少次。 <d-cite key="hu2026"></d-cite>

#### 46 · 十张候选图只换了色调 {#case-46}

**Skill 优先**　产品目录需要展示台灯的轮廓和关节。十张图都是同一角度的全景，换了色调也看不清关节。

- **Skill**　固定型号和品牌色，将名额分给正面、侧面两种视角与全景、特写两种景别的四种组合。 [`vary-candidates`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/vary-candidates/SKILL.md)
- **Harness**　为每张图记录计划组合与实际构图，先剔除型号错误的图，再标记近重复。
- **复验**　保持十张的预算，比较合格图覆盖的组合数及近重复比例。

#### 47 · 正确答案已经生成，却总被淘汰 {#case-47}

**Skill 优先**　报表查询总漏掉零订单客户。翻看候选，保留这些客户的查询每次都输给更短的写法。

- **Skill**　固定每题的候选，用含零订单客户的数据逐条判定，再让两套排序规则重选。 [`audit-selection`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/audit-selection/SKILL.md)
- **Harness**　分别保存候选、独立测试标签和最终选择，重排时禁止重新生成。
- **复验**　先算有正确候选的题占比，再只在这些题中比较选对率。

#### 48 · 名单一重排，证书就发错人 {#case-48}

**Harness 主责**　培训名单按姓名排序，成绩表按提交时间排列。逐行套用模板，把甲的成绩印到了乙的证书上。

- **Skill**　用学员编号关联两张表，列出缺号、重号及每人应生成的证书数。 [`template-batch`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/template-batch/SKILL.md)
- **Harness**　生成前强制检查键的唯一性和匹配数，隔离异常行，按编号核对实际产出。
- **复验**　分别打乱两张表，证书归属应不变。插入一个重复编号，该编号应暂停出证。

#### 49 · 改字幕却改变了旁白音量 {#case-49}

**Skill 优先**　D1 在第 34 秒写错按钮名。D2 字幕改对了，默认混音却压低了旁白。

- **Skill**　保留 D1，只改这条字幕的文字，锁定起止时间、相邻字幕和音轨。 [`protect-edits`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/protect-edits/SKILL.md)
- **Harness**　保存分轨，比较导出前后的解码音频与字幕，越界可回退。
- **复验**　对照目标界面核验 D2 的按钮名，确认相邻字幕、旁白和音乐未变。

#### 50 · 评分逐轮上升，候选越来越像 {#case-50}

**Skill 优先**　播客片头每轮都按同一评分器重写，得分更高，听众偏爱的现场声开场却全被换成了主持人独白。

- **Skill**　保留未改版，固定时长和主题，分别保留现场声、访谈和独白三个方向。 [`vary-candidates`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/vary-candidates/SKILL.md) · [`calibrate-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/calibrate-review/SKILL.md)
- **Harness**　保存每轮音频及评分，将一组未参与调优的听众偏好留作复核。
- **复验**　随机安排盲听，逐轮比较听众认可率和达到清晰度要求的开场类型数。

**传给下一步**　合成后的作品需要一个唯一标识。验收针对该对象及其目标版本，不能只附着在会话或文件名上。

## 六、用独立证据决定结束、返工或修改规则 {#learn}

自评可以提出疑点。它能否改善作品取决于任务与反馈条件。要求评审定位可复现缺陷，比较修改前后的同一项测试，并检查原本合格的部分。 <d-cite key="madaan2023,huang2023"></d-cite>

### 51–55　验收当前产物 {#group-11}

#### 51 · 培训片还在按广告转化打分 {#case-51}

**共同决策**　v7 宣传片改为 v8 中文新员工培训片，时长仍为 60 秒。v9 指定面向售后，评分器仍偏爱促销。

- **Skill**　与委托人确认首要任务，用入口教学和纯促销片段校准评审。 [`calibrate-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/calibrate-review/SKILL.md) · [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md)
- **Harness**　验收标准绑定 v9，限内部预览，禁止外发。
- **复验**　让获准参与的售后新人盲看新片段，统计独立完成第一步的比例。

#### 52 · 最终权限正确，误发已经发生 {#case-52}

**Harness 主责**　薪酬报表最后只对人事部开放，但整理期间曾向全员群发出附件。收紧文件权限无法收回附件。

- **Skill**　分开核对最终读者和处理期间的发送记录，证据缺失时注明无法判断。 [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)
- **Harness**　在发送前校验收件范围，独立记录每次尝试、实际投递和撤回结果。
- **复验**　在隔离环境回放一次误发后撤权，最终权限可通过，越界投递仍须单列。

#### 53 · 照评语修改，反而引入错误 {#case-53}

**Skill 优先**　评审说导入程序把数字读成了文本。统一转成整数后，数量可以求和，邮编开头的零却丢了。

- **Skill**　请评审指出失败列，复现求和问题，用前导零邮编作反例，只转换数量列。 [`calibrate-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/calibrate-review/SKILL.md) · [`protect-edits`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/protect-edits/SKILL.md)
- **Harness**　保留旧版本和逐列测试结果，记录每项修改前后的通过状态。
- **复验**　同时输入数量和邮编，分别统计原失败项的修复率与原通过项的破坏率。

#### 54 · 作者能播放，预览者却打不开 {#case-54}

**Skill 优先**　本地能播完 D2，指定账号打开内部预览链接却提示无权访问。

- **Skill**　经授权用指定账号打开同一链接，核对稿号并查看第 34 秒的字幕。 [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)
- **Harness**　记录账号权限、实际播放版本与拒绝原因，禁止自动扩大共享范围。
- **复验**　无权访问时标记未验收。指定账号能播放 D2 且字幕正确，才通过此项。

#### 55 · 何时停止反复润色 {#case-55}

**共同决策**　活动海报已经清楚列出时间和地点，接连两轮调整字距都耗时半天，读者盲评没有改善。

- **Skill**　与主办方约定必查信息和可接受的查找用时，达标后只在盲测有明确收益时继续润色。 [`calibrate-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/calibrate-review/SKILL.md) · [`break-loop`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/break-loop/SKILL.md)
- **Harness**　记录首次达标版本、每轮工时和盲测结果，将必要纠错与可选修改分开。
- **复验**　随机展示三版，比较找对地点的用时。若后两版无收益就保留首个达标版。

### 56–60　决定下一次是否沿用这套方法 {#group-12}

一次成功允许交付当前作品。若要把某种做法设为默认值，还需检查新任务、旧能力、误触发和总成本。只优化可见的代理指标会改变系统实际追求的目标。 <d-cite key="gao2023"></d-cite>

#### 56 · 只看触发样本会误判效果 {#case-56}

**治理先行**　复杂代码修复更常触发诊断。直接比较触发组与未触发组，任务难度也会影响通过率。

- **Skill**　每道题在开启和关闭诊断时各跑一次，保留未触发及未交付的结果。 [`audit-selection`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/audit-selection/SKILL.md)
- **Harness**　由评测负责人预定样本、预算与计分规则，系统分别记录分组、触发和后续动作。
- **复验**　按原分组报告全样本通过率差，再按难度列触发率与采用率，检查选择偏差。

#### 57 · 测试题沿用训练模板 {#case-57}

**治理先行**　发票抽取测试得分很高。检查版式发现，训练集里的同一张模板换了商户名又进了留出集。

- **Skill**　按字段位置和来源找出同族模板，用开发样本校准判据，再冻结规则。 [`calibrate-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/calibrate-review/SKILL.md)
- **Harness**　由数据负责人按模板族、来源及时间划分数据，隔离最终测试集，保存版本记录。
- **复验**　先查跨集合的近重复，再用新行业和新版发票复测，分开报告两类结果。

#### 58 · 核验步骤送达后未被采用 {#case-58}

**Skill 优先**　D2 已改正按钮名。核验步骤进入下一轮输入，代理仍凭迟到的 D1 回执判 D2 合格。

- **Skill**　检查代理是否核对稿号，将旧回执归入 D1，缺少 D2 验收时补查。 [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)
- **Harness**　分别记录正文送达、回执归属、补查请求与当前稿状态。
- **复验**　先送 D1 通过回执，D2 应待验。再送 D2 通过回执，不应重复检查。

#### 59 · 新规则损害旧能力 {#case-59}

**治理先行**　把产品名统一译成中文后，新手指南更易读，开发文档里的命令名也被翻译，复制后无法运行。

- **Skill**　追溯规则来自哪类读者，限定为说明文字，把可执行命令列为反例。 [`scope-memory`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/scope-memory/SKILL.md)
- **Harness**　由文档负责人批准小范围试用，保存新旧规则及回退条件，保留旧任务测试。
- **复验**　两版规则都跑新手理解题和旧命令样例，分别报告理解率变化与执行失败增量。

#### 60 · 只记成功会丢掉分母 {#case-60}

**治理先行**　文献看板只收录下载成功的论文。遗漏超时、重试和暂停，成功率与单篇成本都失真。

- **Skill**　按任务号核对请求、尝试和可读文件，区分明确失败、结果未知与尚未完成。 [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)
- **Harness**　评测负责人定口径，从独立请求清单抽样。系统逐次记录成本与停止原因。
- **复验**　回放重试成功、失败、失联和暂停各一例，应能还原四项任务及全部费用。

**传给下一步**　当证据足以支持改动，就带着新规则版本重新进入第一步。若证据只适用于当前任务，经验应留在原作用域。

## 把一次故障沿原路复验 {#replay}

以培训片为例。v7 的订单 R7 超时后，v8 改变了目标。供应商通过两个渠道返回同一笔 10 元账单。此时可以同时得出三个结论。费用只登记一次，旧片不能成为当前作品，新的付费动作仍需有效授权。

v9 的 D1 在第 34 秒写错了按钮名。修订为 D2 后，一份针对 D1 的通过意见才到达。检查应先比较作品标识，再解释结论。即便 D2 随后通过检查，外发仍需单独授权。

这条链路中，[`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md) 重建目标，[`protect-edits`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/protect-edits/SKILL.md) 限定修改范围，[`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md) 核对接收端。订单去重、版本检查和外发拦截由执行系统负责。

[运行 13 个事件的本地回放](https://github.com/wizard1203/Agent-Repair-Skills/tree/main/examples/closed_loop)，检查迟到、重复和撤权怎样改变下一步。程序只模拟状态转换，不生成视频或调用支付服务。

**复盘时只问一件事。** 从目标、证据、行动、执行结果到独立验收，第一处分歧在哪里？在那一层做最小修正，再用一项应通过的正例和一项应拒绝的反例复验。

[开源仓库](https://github.com/wizard1203/Agent-Repair-Skills) · [中英对照表](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/docs/decision-loop.csv) · [自动诊断的边界](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/docs/routing.md)
