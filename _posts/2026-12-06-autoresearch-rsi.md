---
layout: distill
title: "The Experiment Loop Behind Autoresearch and RSI"
description: "Autoresearch and recursive self-improvement share an architecture for proposing, running, and verifying experiments. The difference is what gets updated, and who runs the next round."
date: 2026-12-06
translation_url: /blog/2026/autoresearch-rsi/zh/
future: true
htmlwidgets: true
hidden: false

authors:
  - name: Zhenheng Tang
    affiliations:
      name: The Hong Kong University of Science and Technology

bibliography: 2026-12-06-autoresearch-rsi.bib

toc:
  - name: "The Shared Experiment Loop"
  - name: "The Verifier Defines Progress"
  - name: "Orchestration and Long-Horizon Memory"
  - name: "When the Optimizer Enters the Loop"
  - name: "An Example with MCP Tools"
---

## The Shared Experiment Loop

An agent edits a training script, runs it for five minutes, and checks whether its validation score improved. Another agent edits the software that decides which experiments to try. These sound like different projects, but both can use the same architecture. A proposer changes a versioned artifact, an executor runs it, a verifier checks the result, and an orchestrator decides what to carry forward. The research record connects one round to the next.

Karpathy's [autoresearch](https://github.com/karpathy/autoresearch) is the smallest example. The agent edits `train.py`, runs with a fixed training-time budget, and compares validation bits per byte. More ambitious systems can search a tree of hypotheses and run several branches in parallel. MARS, for example, combines budget-aware search with modular experiments and reflections that help explain why one candidate beat another <d-cite key="chen2026mars"></d-cite>. At either scale, the next update depends on the evidence the system collects.

<figure style="text-align: center; width: 100%;">
  <img src="{{ 'assets/img/2026-12-06-autoresearch-rsi-experiment-loop.png' | relative_url }}" alt="An orchestrator schedules proposal, execution, verification, and selection. Accepted candidates, failures, and their evidence enter a versioned archive that informs the next proposal." style="width: 95%;">
  <figcaption style="font-size: 1em;">Figure 1: The orchestrator manages the experiment loop. The verifier produces evidence, and the archive gives the next round access to that evidence.</figcaption>
</figure>

## The Verifier Defines Progress

The **verifier** checks what actually happened. Did the experiment run? Does the artifact satisfy the task? Can the result be reproduced? The **evaluation protocol** decides what to measure, which cases to use, and how to compare a candidate with the current version. A separate **acceptance rule** turns the result into a decision to keep, reject, or rerun the candidate. These roles matter even when one process implements all three <d-cite key="hamm2026tame"></d-cite>.

A useful setup gives the proposer fast development feedback, uses a protected set to decide which changes to keep, and saves fresh tasks for the final claim. Compare the candidate and current version on the same tasks under the same budget. Repeat noisy runs and record the metric, cost, and failure reason. In open-ended research, evidence can also include whether a result survives its controls or whether the conclusion follows from the measurements. HarnessOpt-Bench shows why this gets expensive: testing one change may require running a stochastic agent across many tasks <d-cite key="ursekar2026harnessopt,yamada2026scientist"></d-cite>.

## Orchestration and Long-Horizon Memory

The **orchestrator** decides which candidate runs next, how much budget it gets, when to retry, and which version can become the baseline. A single agent can propose and implement small changes. With more expensive experiments, a planner can write a hypothesis and expected effect, workers can run independent trials, and a reviewer can inspect the resulting artifacts. An evaluator outside the workers' editable scope keeps the comparison stable. These are separate responsibilities even when the same model fills several roles <d-cite key="chen2026mars,karten2026prime"></d-cite>.

**Long-horizon memory** has two jobs. A run archive keeps versioned diffs, settings, scores, logs, and failed attempts available for inspection. A skill library distills repeatable lessons and records when they apply. If an agent learns that a speedup disappears at larger batch sizes, the next run should be able to retrieve the original experiment behind that lesson. The MLEvolver study found that keeping individual attempts retrievable worked better in its settings than maintaining a rolling summary. It also found that pruning persistently unused lessons helped on average <d-cite key="tam2026mlevolver"></d-cite>.

## When the Optimizer Enters the Loop

Autoresearch applies the loop to a task artifact, such as a training script. Harness or skill optimization applies it to the agent that produces those artifacts. A stronger form of **recursive self-improvement (RSI)** gives an accepted revision a role in producing the _next_ revision. A task skill can say how to run an experiment. A meta-skill can say how to generate, test, and select changes to that skill. Skill∞ makes the meta-skill itself editable <d-cite key="tao2026skillinfinity"></d-cite>.

<figure style="text-align: center; width: 100%;">
  <img src="{{ 'assets/img/2026-12-06-autoresearch-rsi-recursive-loop.png' | relative_url }}" alt="In the inner loop, the current agent improves task artifacts. In the outer loop, candidate agents are compared on fresh tasks, and an accepted version can become the next editor." style="width: 95%;">
  <figcaption style="font-size: 1em;">Figure 2: The inner loop improves an artifact. The outer loop evaluates changes to the improver. In the recursive setting, the accepted improver helps generate the next revision.</figcaption>
</figure>

AIDE² illustrates why the distinction matters. Its eight-day run improved the research agent through seven accepted rewrites while a fixed outer agent proposed the edits. A separate experiment handed the outer role to an improved version. The two arms finished at similar scores, with too few repetitions to establish an advantage for the new editor. _Waiting for Gödel_ extends this kind of comparison by asking initial and evolved editors to modify the same targets. Evolved editors did not consistently produce better edits across the study's five models and three benchmarks, though they tended to generate fewer tokens per edit <d-cite key="srikanth2026aide2,surina2026waiting"></d-cite>.

## An Example with MCP Tools

Suppose an MCP agent frequently calls the right tool with the wrong arguments. In the inner loop, it can propose a revised tool-use skill, run it on recorded and fresh tasks, and check schema validity and task completion. An outer loop can revise the procedure that generates those skill patches, for example by requiring candidates to reproduce the failure before attempting a fix. To tell whether that revision improved the **optimizer**, give the initial and revised procedures the same starting skill, unseen tool servers, and the same search budget. Then compare the quality and cost of the skills they produce.

For any system described as autoresearch or RSI, three questions make the claim concrete. **What gets edited? What evidence decides whether the edit survives? Which version proposes the next change?**
