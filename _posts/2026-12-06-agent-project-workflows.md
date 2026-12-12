---
layout: distill
title: "Taking Over a Project from a Coding Agent"
description: "An agent reports a speedup. Could the next engineer tell whether the code got faster or the server was simply less busy that afternoon?"
date: 2026-12-06
translation_url: /blog/2026/agent-project-workflows/zh/
future: true
htmlwidgets: true
hidden: false

authors:
  - name: Zhenheng Tang
    affiliations:
      name: The Hong Kong University of Science and Technology

bibliography: 2026-12-06-agent-project-workflows.bib
toc:
  - name: "Could you reproduce the speedup?"
    id: the-project
  - name: "What did we agree to measure?"
    id: project-state
  - name: "When does a project need a controller?"
    id: implementation
  - name: "A better experiment for the next run"
    id: experience
  - name: "A handoff you can test in 15 minutes"
    id: handoff
  - name: "Would the extra work pay off?"
    id: evaluation
---

## Could you reproduce the speedup? {#the-project}

Suppose you ask a coding agent to speed up a sequence of tool calls. The agent finds two calls it can run in parallel, changes the code, and hands you a patch, passing tests, and a report. According to the report, even the slow requests finished sooner.

Then a colleague asks, “When did it run the old version?”

If the agent ran the old code in the morning and the new code in the afternoon, a change in server load could explain the difference. You could read every line of the patch and still have to run the experiment again.

This is the first thing I want to know at handoff. Can the next engineer find the comparison behind a claim, spot a weakness in it, and run a better one? That question shapes what I ask the agent to leave behind, all the way back to the original request.

## What did we agree to measure? {#project-state}

Take a workflow that calls several tools through the Model Context Protocol (MCP). We care about the people who wait longest. So we measure end-to-end P95 latency, the 95th percentile of individual request durations. We also track task success. A system that gives up early on difficult requests could look wonderfully fast.

Before editing code, I'd have the agent identify the call sequences people actually use and record the current timings. Then we can agree on the workload, concurrency, and how much variation in success rate we'll tolerate. If a cheap, reversible probe will settle an assumption, run it. If the answer changes which users we're optimizing for, ask the person who owns the project.

GitHub's Spec Kit provides a way to keep requirements, clarifications, plans, and tasks together as the implementation evolves. SWE-INTERACT studies collaboration over multiple turns. _Don't Guess, Just Ask_ looks specifically at when to clarify requirements. <d-cite key="github2026speckit,raghavendra2026sweinteract,chen2026clarification"></d-cite>

Now give the next engineer a way to check the result. Keep a replay of the agreed workload that they can run against either revision. For a UI, the equivalent might be a browser test that follows a user's entire journey. StrongDM keeps some scenarios outside the implementation repository. In Anthropic's app-building experiments, evaluators could open the app in a browser. A model can flag a suspected problem in open-ended work, too. The reviewer needs a way to check what it saw. <d-cite key="mccarthy2026factory,anthropic2026apps,zhang2026verification"></d-cite>

The replay tells us where to go next. A transient outage may warrant a retry. A broken tool call needs debugging. If the calls overlap but P95 barely moves, go back to the timing trace and find out what the slow requests were waiting for. If the new version saves time at the expense of success, the agreed tolerance decides whether we can accept it.

<figure style="text-align: center; width: 100%;">
  <img src="{{ 'assets/img/2026-12-06-agent-project-workflows-project-loop.png' | relative_url }}" alt="A project orchestrator takes goals through specification, implementation, and independent verification. Failures loop back for research, debugging, or clarification. The run leaves an evidence record." style="width: 95%;">
  <figcaption style="font-size: 1em;">Figure 1. The orchestrator moves the project forward, and the verifier checks whether the evidence meets the acceptance criteria. The cause of a failure determines where the work resumes.</figcaption>
</figure>

## When does a project need a controller? {#implementation}

For one change in one repository, I'd start with Git, a test script, and the coding agent I already use. Keep the task, budget, and stopping conditions in the project. Both of these setups can run unattended.

- **Codex** reads project guidance from `AGENTS.md`. Use `codex exec --json` for events and `--output-schema` to specify the final result. <d-cite key="openai2026exec,openai2026agentsmd"></d-cite>
- **Claude Code** uses `CLAUDE.md` for project guidance. Use `claude -p --output-format stream-json` for events and `--json-schema` for the result. <d-cite key="anthropic2026headless,anthropic2026memory"></d-cite>

Those events can tell a script when to collect the patch. The independent replay tells us whether to keep it.

The arrangement gets awkward when one session builds the candidate, a second runs the benchmark, and a third takes over after an interruption. Which commit did the second session test? Can the third safely repeat the last action?

Anthropic's long-running agent example uses a feature list, a progress file, and Git to carry work across sessions. OpenAI's Symphony goes further, scheduling work from issues, isolating each run, and handling retries. <d-cite key="young2025longrun,openai2026symphony"></d-cite>

I'd add a small controller at the point where someone has to reconstruct those dependencies by hand. For each requirement it tracks the task, prerequisites, working copy, revision, and test evidence. It can schedule independent runs in parallel, serialize edits to shared files, cap spending, and handle timeouts. Before it resumes from a checkpoint, it checks whether the last action already took effect. LangGraph and Temporal illustrate two approaches to recovery. <d-cite key="langchain2026persistence,temporal2026workflow"></d-cite>

If people need a live view and a way to take over, the controller can translate events from the Codex SDK or App Server and the Claude Agent SDK into a common format. That lets the project switch execution backends. I'd consider a runtime such as the OpenHands SDK only after a comparison traced a bottleneck to something I needed to control directly, such as context selection, the tool loop, or the execution environment. <d-cite key="openai2026appserver,anthropic2026sdk,wang2025openhands"></d-cite>

## A better experiment for the next run {#experience}

Back to the morning and afternoon runs. Suppose the timestamps show that one MCP server's response times drifted throughout the day. I'd keep the original comparison, including the versions, settings, logs, and failed attempts. It explains why we changed the benchmark.

The lesson is fairly narrow. When server latency drifts over the measurement window, the order of the runs can distort the comparison. To test that explanation, have the agent change the benchmark tool to alternate between the baseline and the candidate. Look for the original discrepancy and rerun the timing regression tests. If the apparent speedup disappears, the team has learned something useful even if it discards the patch.

This is how I'd apply autoresearch to a project. The model and runtime can stay fixed while each experiment improves a test, a tool, or a decision about what to try next.

I keep the measurement procedure in the tool. A short rule in `RULES.md` says when to use it and links to the experiment, including any counterexamples. The project instructions can point to that file, or the controller can load the rule for relevant tasks. I'd turn it into a reusable skill once it holds up on other tasks. ACE explores incremental updates to such guidance, and MLEvolver studies how to retrieve and prune individual skills. <d-cite key="zhang2025ace,tam2026mlevolver"></d-cite>

## A handoff you can test in 15 minutes {#handoff}

Imagine opening the project for the first time. How much of the agent's history would you want to read before you could make a change? I'd give the incoming engineer three ways into the same record.

**In 30 seconds, find the decision.** Which version shipped? Is the speedup still in dispute? Who can decide whether a change in success rate is acceptable?

**In five minutes, inspect the comparison.** Put the two call timelines side by side. Mark the calls that now overlap and the one that still waits for an earlier result. Link the two or three consequential decisions to their diffs, failed replays, or measurements. Include what happened on timeout.

**In 15 minutes, try to break the explanation.** Slow down one mocked tool. Before running the replay, predict which call will now determine when the request finishes. If the trace surprises you, you have a specific question to take back to the author.

<figure style="text-align: center; width: 100%;">
  <img src="{{ 'assets/img/2026-12-06-agent-project-workflows-handoff.png' | relative_url }}" alt="One evidence record supports three views: project status, key decisions, and a small reproducible experiment. The new owner predicts an outcome, reruns the experiment, and changes one condition." style="width: 95%;">
  <figcaption style="font-size: 1em;">Figure 2. The handoff starts with status and leads to evidence and a runnable example. A prediction followed by a rerun tests whether the new owner understands the project.</figcaption>
</figure>

Finding an event in a trace and understanding its consequences are different skills. _Graph of Trace_ organizes scientific agent runs as graphs. Evidence graphs connect decisions to observations, and AgentGUI measures how quickly people can locate details. <d-cite key="graphoftrace2026,sun2026oversight,zhao2026agentgui"></d-cite>

The prediction exercise borrows a question from Hase and Bansal's work on explanations. Can someone anticipate what a system will do next? Shen and Tamkin's randomized study also gives us reason to measure what a person learned separately from whether they completed an AI-assisted task. <d-cite key="hase2020predict,shen2026skills"></d-cite>

## Would the extra work pay off? {#evaluation}

I'd run two comparisons with the same base model, project set, and total budget. First, give the same CLI and acceptance scripts to both groups and add persistent scheduling to one. Then keep the controller fixed and let only one group update its tools and rules.

On fresh projects, measure how often all requirements pass, how often work resumes after a failure and how long recovery takes, total spending, and how often and for how long a person intervenes. RoadmapBench offers tasks across versions, E2E-SWE asks agents to build repositories, and EvoLink-Bench supplies streams of interdependent tasks. <d-cite key="xu2026roadmap,ding2026e2e,chen2026evolink"></d-cite>

For the handoff itself, I'd run a blind test. Give engineers equal time with either a conventional summary or the linked evidence. Ask each person to find a defect, reproduce a result, and make a small change. In the latency project I'd especially like to see who checks the timestamps before recommending that we ship.
