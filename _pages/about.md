---
layout: about
title: about
permalink: /

profile:
  align: right
  image: profile.png
  image_circular: false # crops the image to make it circular
  more_info: >
    <p>coolzhtang at gmail dot com</p>

selected_papers: false # includes a list of papers marked as "selected={true}"
social: true # includes social icons at the bottom of the page
clustrmaps_in_content: true
---

I’m currently a Postdoctoral Researcher at [The Hong Kong University of Science and Technology](https://hkust.edu.hk/) under the supervision of [Prof. Bo Li](https://www.cse.ust.hk/~bli/) and [Prof. Xiaowen Chu](https://sites.google.com/view/chuxiaowen). Previously, I obtained my Ph.D. in Computer Science from [Hong Kong Baptist University](https://www.hkbu.edu.hk) advised by [Prof. Xiaowen Chu](https://sites.google.com/view/chuxiaowen) and [Prof. Amelie Chi Zhou](https://www.comp.hkbu.edu.hk/~amelieczhou/), co-supervised by [Prof. Bo Han](https://bhanml.github.io/). My Ph.D. thesis focuses on distributed and federated learning—improving training efficiency and addressing data heterogeneity. My prior experience lies in machine learning systems and understanding how data influences training dynamics. I received a B.E. in Telecommunications Engineering from Huazhong University of Science and Technology in 2018.

## Research Interests

My current research focuses on Efficient LLM/VLM agents, deploying LLM/VLM in real-world applications, and efficient LLM/VLM training and inference. Specifically, I’m studying:

- **LLM Agents**: Agents with external tools/memory/environment deployed in real-world applications
- **Efficient Agentic LLMs**: Memory and computation efficient agentic LLMs
- **Data Selection/Synthesis**: Methods to improve training efficiency through data optimization
- **Model Structures**: Training paradigms and model structures to improve data exploitation efficiency

I'm open for academic collaborations. If you are interested, please feel free to contact me.

## Education

- **2020.09 - 2024.08**: Ph.D. in Computer Science, Hong Kong Baptist University
- **2014.09 - 2018.06**: B.E. in Telecommunications Engineering, Huazhong University of Science and Technology

## Work & Research Experience

- **09/2024-present**: PostDoc Researcher, The Hong Kong University of Science and Technology, advised by [Prof. Bo Li](https://www.cse.ust.hk/~bli/) and [Prof. Xiaowen Chu](https://sites.google.com/view/chuxiaowen)
- **09/2023-08/2024**: Visiting Researcher, HKUST (Guangzhou), advised by [Prof. Xiaowen Chu](https://sites.google.com/view/chuxiaowen)
- **02/2023-05/2023**: Visiting Researcher, National University of Singapore, advised by [Prof. Bingsheng He](https://www.comp.nus.edu.sg/~hebs/)
- **06/2022-10/2022**: Research Intern, [FedML Inc](https://www.fedml.ai/), advised by [Dr. Chaoyang He](https://chaoyanghe.com/)
- **10/2018-09/2020**: Research Assistant, Hong Kong Baptist University, advised by [Prof. Xiaowen Chu](https://sites.google.com/view/chuxiaowen)

## News

See [all news](/news/) for more details.

- **2026.12** I wrote about [how agents make and revise decisions](/blog/2026/agent-decision-loop/), with 60 examples of when to use a skill and when to change the harness. [中文](/blog/2026/agent-decision-loop/zh/)
- **2026.12**: I released [Agent Repair Skills](https://github.com/wizard1203/Agent-Repair-Skills), a collection of 13 skills for diagnosing and fixing agent failures. [Blog post](/blog/2026/agent-repair-skills/) · [中文](/blog/2026/agent-repair-skills/zh/)
- **2026.04**: We have one paper about injecting agentic memory into LLM model parameters, accepted on ICML 2026 workshop.
- **2026.04**: We have two papers studying distributed training system efficiency and fault tolerance, accepted on MLsys 2026 and ICML 2026.
- **2026.04**: We have some papers studying how data synthesis/augmentation influences LLM finetuning/safety, accepted on ICML 2026 workshop.
- **2025.11**: GitTaskBench accepted at AAAI 2025 (Oral). This paper proposes a new benchmark for coding agents.
- **2025.09**: ChunkKV accepted at NeurIPS 2025. This paper compresses the LLM KV cache with semantic preserving.
- **2024.10**: Outstanding Student Paper Award, FL@FM Workshop @ NeurIPS 2024
- **2024.09**: FuseFL accepted at NeurIPS 2024 (Spotlight); Started as Postdoc at HKUST

## Selected Publications

See [full publication list](/publications/).

The $\star$ represents equal contribution, 📧 corresponding author.

- X. Liu, **Z. Tang**, H. Chen, P. Dong, Z. Li, X. Zhou, B. Li, X. Hu, X. Chu. Semantic Integrity Matters: Benchmarking and Preserving High-Density Reasoning in KV Cache Compression. <strong><font color=red>ICML 2026</font></strong>.
- **Z. Tang**$\star$, J. Huang$\star$, Z. Tang$\star$, X. Kang, Y. Wang, P. Dong, S. Shi, X. Chu, B. Li. Identifying and Mitigating Errors in Gradient Aggregation of Distributed Data Parallel Training. <strong><font color=red>ICML 2026</font></strong>.
- **Z. Tang**$\star$, F. Wei$\star$, P. Dong, X. Liu, Q. Wang, X. Chu, B. Li. Parameters as Agentic Memory: Internalizing Long-Horizon Memories for Efficient LLM Agents. <strong>ICML 2026 Workshop on Agents in the Wild: Safety, Security, and Beyond</strong>.
- Z. Tang$\star$, **Z. Tang**$\star$, Q. Wang, G. Pan, Y. Yang, W. He, S. Shi, X. Chu, B. Li. BiasTrojan: LLM Judgers Are Easily Distorted by Few Hundreds of Contrastive Biased Training Data. <strong>ICML 2026 Workshop on Agents in the Wild: Safety, Security, and Beyond</strong>.
- Z. Tang$\star$, **Z. Tang**$\star$, Y. Hou, P. Dong, X. Liu, S. Shi, X. Chu, B. Li. Enhancing Knowledge Injection with Surrounding Backgrounds in Continual Training LLMs. <strong>ICML 2026 Workshop on Foundations of Deep Generative Models: Understanding ...</strong>.
- Z. Tang, Z. Zhang, Q. Wang, **Z. Tang**, X. Chu, B. Li. Is Your LLM-as-a-Recommender Agent Trustable? LLMs' Recommendation is Easily Hacked by Biases (Preferences). <strong>ICML 2026 Workshop on Agents in the Wild: Safety, Security, and Beyond</strong>.
- **Z. Tang$\star$**, Z. Tang$\star$, J. Huang, X. Pan, R. Yan, Y. Wang, A. C. Zhou, S. Shi📧, X. Chu📧, B. Li📧. DreamDDP: Accelerating Data Parallel Distributed LLM Training with Layer-wise Scheduled Partial Synchronization. <strong><font color=red>MLSys 2026</font></strong>.
- Z. Tang$\star$, **Z. Tang**$\star$📧, G. Pan, B. Liu, K. Lai, X. Chu📧, B. Li📧. Ghost in the Cloud: Your Geo-Distributed Large Language Models Training is Easily Manipulated. <strong><font color=red>ICLR 2026</font></strong>.
- F. Wei$\star$, **Z. Tang**$\star$, R. Zeng, T. Liu, C. Zhang, X. Chu, B. Han📧. JailbreakLoRA: Your Downloaded LoRA from Sharing Platforms might be Unsafe. <strong><font color=red>ICLR 2026</font></strong>.
- Q. Li, J. Wu, X. Liu, Y. Wang, Z. Li, Y. Chen, S. Shi, **Z. Tang**📧, X. Chu📧. Reasoning Language Model Inference Serving Unveiled: An Empirical Study. <strong><font color=red>ICLR 2026</font></strong>.
- X. Liu$\star$, **Z. Tang**$\star$, P. Dong, Z. Li, B. Li, X. Hu, X. Chu📧. ChunkKV: Semantic-Preserving KV Cache Compression for Efficient Long-Context LLM Inference. <strong><font color=red>NeurIPS 2025</font></strong>.
- P. Dong$\star$, **Z. Tang**$\star$📧, X. Liu, L. Li, X. Chu📧, B. Li. Can Compressed LLMs Truly Act? An Empirical Evaluation of Agentic Capabilities in LLM Compression. <strong><font color=red>ICML 2025</font></strong>.
- **Z. Tang**, X. Liu, Q. Wang, P. Dong, B. He, X. Chu📧, B. Li📧. The Lottery LLM Hypothesis, Rethinking What Abilities Should LLM Compression Preserve? <strong><font color=red>ICLR 2025 Blogpost</font></strong>.
- P. Dong, L. Li, **Z. Tang**, X. Liu, Z. Wei, Q. Wang, X. Chu📧. ParZC: Parametric Zero-Cost Proxies for Efficient NAS. <strong><font color=red>AAAI 2025</font></strong> (<strong>Oral Presentation</strong>).
- Y. Zhu$\star$, **Z. Tang**$\star$, X. Liu, A. Li, B. Li, X. Chu, B. Han📧. OracleKV: Oracle Guidance for Question-Independent KV Cache Eviction. <strong>ICML 2025 Workshop LCFM</strong> (<strong>Oral</strong>).
- **Z. Tang**, Y. Zhang, P. Dong, Y. Cheung, A. C. Zhou, B. Han, X. Chu📧. FuseFL: One-Shot Federated Learning through the Lens of Causality with Progressive Model Fusion. <strong><font color=red>NeurIPS 2024</font></strong> (<strong>Spotlight</strong>).
- L. Shen$\star$, **Z. Tang**$\star$, L. Wu, Y. Zhang, X. Chu, T. Qin, B. Han📧. Hot-pluggable Federated Learning: Bridging General and Personalized FL via Dynamic Selection. <strong><font color=red>ICLR 2025</font></strong>. <strong>Federated Foundation Models@NeurIPS 2024 Workshop</strong> (<strong>Oral</strong>, <strong>Outstanding Student Paper Award</strong>).
- **Z. Tang**, Y. Zhang, S. Shi, X. Tian, T. Liu, B. Han, X. Chu📧. FedImpro: Measuring and Improving Client Update in Federated Learning. <strong><font color=red>ICLR 2024</font></strong>.
- Z. Tang, J. Huang, R. Yan, Y. Wang, **Z. Tang**💡📧, S. Shi, A. C. Zhou, X. Chu📧. Bandwidth-Aware and Overlap-Weighted Compression for Communication-Efficient Federated Learning. <strong><font color=red>ICPP 2024</font></strong>.
- **Z. Tang**, S. Shi, B. Li, X. Chu📧. GossipFL: A Decentralized Federated Learning Framework with Sparsified and Adaptive Communication. <strong><font color=red>IEEE TPDS 2022</font></strong>.
- **Z. Tang**, Y. Zhang$\star$, S. Shi, X. He, B. Han, X. Chu📧. Virtual Homogeneity Learning: Defending against Data Heterogeneity in Federated Learning. <strong><font color=red>ICML 2022</font></strong>.

## Professional Activities

**Invited Area Chair:**

- NeurIPS 2025
- ACL ARR 2025 October
- ICML 2026

**Invited Program Committee Member (Reviewer):**

- Machine Learning: KDD'23-26, ICML'22-26, NeurIPS'22-24, ICLR'23-26, AAAI'23-25, AISTATS'23-25, UAI'22, IJCAI'22, COLM'25, ACL'25-26, EMNLP'25
- Networking & Systems: HPCC'21, ICDCS'22-23, ICPADS'22, IWQOS'23-24

**Invited Journal Reviewer:**

- IEEE TPAMI, TMLR, TNNS, JAIR, Neural Networks, Machine Learning, TACO, TPDS, JSAC, ToN, TNSE, TIST, IEEE Network, JPDC, ACM Computing Surveys

## Honors and Awards

- 2024: NeurIPS Top Reviewer
- 2024: Outstanding Student Paper Award, FL@FM-NeurIPS'24
- 2024: NeurIPS Scholar Award
- 2024: ICLR Scholar Award
- 2022-2024: Multiple Research Performance Awards, HKBU CS Department
- 2020: Scholarship for Nominees of Hong Kong PhD Fellowship Scheme
- 2018: Outstanding Graduate, HUST

## Teaching

**Teaching Assistant at HKBU:**

- 2023 Spring: COMP7940 Cloud Computing
- 2022 Fall: COMP7015 Artificial Intelligence
- 2022 Spring: COMP7550 IT Project Management
- 2021 Fall: COMP7015 Artificial Intelligence
- 2021 Spring: COMP7930 Big Data Analytics

## Projects

- [FedCV](https://github.com/FedML-AI/FedML) - Federated Learning Framework
- [FedML Parrot](https://github.com/FedML-AI/FedML) - Scalable FL System
- [FedImpro](https://github.com/wizard1203/FedImpro) - Federated Learning Client Update
- [Pruner-Zero](https://github.com/pprp/Pruner-Zero) - LLM Pruning
- [Virtual Homogeneity Learning](https://github.com/wizard1203/VHL) - Federated Learning
- [GossipFL](https://github.com/wizard1203/GossipFL) - Decentralized FL

{% include clustrmaps.liquid %}
