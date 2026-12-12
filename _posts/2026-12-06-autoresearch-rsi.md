---
layout: distill
title: "From Autoresearch to RSI: Who Proposes the Next Experiment?"
description: "An agent keeps finding better training scripts. How would we test whether it’s also getting better at choosing experiments?"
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
  - name: "What changed in those five minutes?"
    id: the-shared-experiment-loop
  - name: "Which changes deserve another run?"
    id: the-verifier-defines-progress
  - name: "What should the next experiment inherit?"
    id: orchestration-and-long-horizon-memory
  - name: "When does improvement become recursive?"
    id: when-the-optimizer-enters-the-loop
  - name: "A test for the agent that writes the fixes"
    id: an-example-with-mcp-tools
---

## What changed in those five minutes? {#the-shared-experiment-loop}

In Andrej Karpathy's [autoresearch](https://github.com/karpathy/autoresearch), an agent edits `train.py`, trains for five minutes, and checks how many bits per byte the model needs on validation data. Lower is better. Give each run the same training time and the agent has a way to compare its latest idea with the version it kept last time.

Suppose the score improves round after round. We have evidence that the agent found a better training script under this budget. What would convince us that it also got better at choosing experiments?

It helps to follow one change through the system. Someone proposes a patch to a particular version. An executor runs it. A verifier checks the result. An orchestrator allocates the budget and decides what to keep for the next round. One program can do all of this, or several workers can explore competing hypotheses in parallel. MARS takes the latter approach, combining a search budget with modular experiments and written reflections on why candidates differed. <d-cite key="chen2026mars"></d-cite>

<figure style="text-align: center; width: 100%;">
  <img src="{{ 'assets/img/2026-12-06-autoresearch-rsi-experiment-loop.png' | relative_url }}" alt="An orchestrator schedules proposal, execution, verification, and selection. Accepted candidates, failures, and their evidence enter a versioned archive that informs the next proposal." style="width: 95%;">
  <figcaption style="font-size: 1em;">Figure 1. The next experiment can draw on failed attempts as well as the changes the orchestrator kept.</figcaption>
</figure>

## Which changes deserve another run? {#the-verifier-defines-progress}

A run can finish successfully and leave you unsure whether to keep the patch. Imagine an agent that calls tools through the Model Context Protocol (MCP). It usually picks the right tool but often supplies the wrong arguments. You change its tool-use instructions. Now every call matches the schema. Did the agent finish more of the tasks?

The **evaluation protocol** specifies which tasks to try, what to measure, and how to compare versions. Here I'd measure both valid calls and completed tasks. The **verifier** checks the actual calls and outcomes and whether we can reproduce them. The **acceptance rule** tells us when to keep a change, discard it, or repeat a noisy comparison. One process can apply all three, but a person reading the result needs to know which question each answered. <d-cite key="hamm2026tame"></d-cite>

I'd let the agent replay known failures as often as it needs during development. I'd use a protected set to decide which patches survive and save fresh tasks for testing the final claim. Otherwise, each decision to keep a patch gives the search process another clue about the cases we'll eventually use to judge it.

Give both versions the same tasks and budget. Record scores, costs, and reasons for failure across repeat runs. In an open-ended study the verifier may also need to check the controls and ask whether the measurements support the conclusion. HarnessOpt-Bench illustrates the expense of evaluating even one change when a stochastic agent must run across many tasks. <d-cite key="ursekar2026harnessopt,yamada2026scientist"></d-cite>

## What should the next experiment inherit? {#orchestration-and-long-horizon-memory}

Suppose a speedup vanishes when you increase the batch size. A future agent reading “this change speeds up training” could spend its budget rediscovering the exception.

I'd keep the diff, settings, measurements, and logs for each attempt, including the failures. A shorter entry in a skill library can tell the next agent when to try the change and point straight to the batch-size comparison. In MLEvolver's experiments, retrieving individual attempts worked better than relying on a rolling summary. Pruning persistently unused lessons also helped on average in those settings. <d-cite key="tam2026mlevolver"></d-cite>

That history informs scheduling. The orchestrator chooses what to try next, which failures merit a retry, how much to spend, and when to replace the baseline. A single agent can handle a small edit. When trials are expensive, a planner can state the hypothesis and expected effect before workers run independent trials. A reviewer can then inspect the artifacts. Keeping the evaluator outside the workers' write access preserves the comparison even when the same model fills several roles. <d-cite key="chen2026mars,karten2026prime"></d-cite>

## When does improvement become recursive? {#when-the-optimizer-enters-the-loop}

So far the agent has edited a training script or a tool-use skill. Now let it edit the procedure that produces those patches. A task skill tells the agent how to run an experiment. A meta-skill tells it how to propose, test, and select edits to the task skill. Skill∞ allows changes to the meta-skill itself. <d-cite key="tao2026skillinfinity"></d-cite>

To see whether a system takes the further step I mean by **recursive self-improvement (RSI)**, follow the accepted version into the next round. Does the revised agent get to help write its own successor? An outside editor could have produced a whole sequence of increasingly capable agents while staying fixed throughout.

<figure style="text-align: center; width: 100%;">
  <img src="{{ 'assets/img/2026-12-06-autoresearch-rsi-recursive-loop.png' | relative_url }}" alt="In the inner loop, the current agent improves task artifacts. In the outer loop, candidate agents are compared on fresh tasks, and an accepted version can become the next editor." style="width: 95%;">
  <figcaption style="font-size: 1em;">Figure 2. The inner loop tests patches to a script or skill. The outer loop tests changes to the agent doing the work. In the recursive case, the agent that passes this test helps design its successor.</figcaption>
</figure>

AIDE² makes it possible to ask these questions separately. During an eight-day run, a fixed outer agent proposed changes to a research agent. Seven rewrites were accepted. In a separate experiment an improved version took over the outer role. The two arms ended with similar scores, and there were too few repetitions to establish an advantage for the new editor. <d-cite key="srikanth2026aide2"></d-cite>

_Waiting for Gödel_ put initial and evolved editors to work on the same targets. Across five models and three benchmarks, the evolved editors tended to generate fewer tokens per edit. The quality of their edits didn't consistently improve. That distinction matters if you're deciding whether to give a new editor the next round's research budget. <d-cite key="surina2026waiting"></d-cite>

## A test for the agent that writes the fixes {#an-example-with-mcp-tools}

Return to the MCP agent that gets the arguments wrong. We can now design two experiments.

**Test the skill.** Give the agent the original instructions, then the revised instructions. Run each version on recorded failures and fresh tasks. Compare how often the calls meet the schema and how often the user gets the requested result.

**Test the editor.** Change the procedure for writing those instructions. For example, require the editor to reproduce a failure before drafting a fix. Give the old and new editors the same initial skill, the same unfamiliar tool servers, and the same search budget. Let each produce a skill. Evaluate both skills on the same held-out tasks and compare the cost of producing them.

The first experiment might yield an excellent patch. The second tells us whether to trust the revised procedure with another tool it has never seen. To check the claim of recursion, look one step further in the run history. Which version proposed the next edit to the procedure itself?
