---
layout: distill
title: "How Can an Agent Finish a Project You Can Still Take Over?"
description: "Project-level autoresearch needs a way to define requirements, verify results independently, learn from each run, and hand the evidence back to a person. When are Codex or Claude Code enough, and when does a project need orchestration?"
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
toc: true
---

## Start with a project you can run {#the-project}

Suppose you ask an agent to cut P95 latency in a multi-step MCP tool chain while preserving the task success rate. A few hours later, it hands you code, tests, and a report. You pass the project to another engineer. Can they tell whether parallel execution actually helped? Can they predict where the bottleneck will move if one server slows down, then rerun the experiment to check?

**An agent should deliver a result that meets the acceptance criteria and leave enough evidence for someone to understand, reproduce, and extend it.** This is where autoresearch applies. Turn requirements, designs, and implementations into testable hypotheses, then revise the project as evidence comes in. The model and the agent runtime can stay fixed. The tools, tests, project rules, and lessons from each run can improve.

## Keep project state outside the chat {#project-state}

**Start with requirements.** Have the agent turn the request into a goal, constraints, acceptance criteria, and open questions. For “make it faster,” specify P95 or mean latency, concurrency, the tool chains to measure, and how much the success rate may vary. Record cheap, reversible assumptions and test them early. Ask a focused question when the answer can change the goal or save substantial rework. Spec Kit makes specifications, clarifications, plans, tasks, and implementation durable project artifacts. SWE-INTERACT and _Don't Guess, Just Ask_ evaluate multi-turn collaboration and requirement clarification, respectively <d-cite key="github2026speckit,raghavendra2026sweinteract,chen2026clarification"></d-cite>.

**Put the orchestrator in charge of state.** For each task, record the requirement ID, dependencies, current version, run results, and acceptance evidence. The agent can research alternatives, propose a candidate, and implement and test it in an isolated working copy. A fresh session can resume from a checkpoint. The orchestrator handles scheduling, timeouts, retries, and budgets. Independent tasks can run in parallel, while shared prerequisites and files constrain the order. Anthropic's long-running agent example uses a feature list, a progress file, and Git to bridge sessions. OpenAI's Symphony turns issues into isolated agent runs and handles scheduling and retries <d-cite key="young2025longrun,openai2026symphony"></d-cite>.

**Keep acceptance checks independent of the implementation.** Evaluate a candidate with deterministic tests, data checks, or a reproducible replay. For a user interface, turn the most important user actions into end-to-end scenarios. Model-based review can surface problems in open-ended work. Tie consequential findings to evidence someone can check. StrongDM's public example keeps some user scenarios outside the implementation repository. Anthropic's long-running app experiments give evaluators a browser to inspect the generated app. Route failures by cause. Retry transient environment errors, debug regressions, revisit the research when a hypothesis fails, and clarify conflicting requirements <d-cite key="mccarthy2026factory,anthropic2026apps,zhang2026verification"></d-cite>.

<figure style="text-align: center; width: 100%;">
  <img src="{{ 'assets/img/2026-12-06-agent-project-workflows-project-loop.png' | relative_url }}" alt="A project orchestrator takes goals through specification, implementation, and independent verification. Failures loop back for research, debugging, or clarification. The run leaves an evidence record." style="width: 95%;">
  <figcaption style="font-size: 1em;">Figure 1. The orchestrator moves the project forward, and the verifier checks whether the evidence meets the acceptance criteria. The cause of a failure determines where the work resumes.</figcaption>
</figure>

## Codex, Claude Code, or a custom harness? {#implementation}

**Start with an existing agent runtime and add orchestration as failure modes warrant it.** For a single task in one repository, start with a CLI, project instructions, tests, and Git. Add a small controller when work spans sessions or dependent tasks, or must recover after an interruption. It stores project state, launches or resumes the runtime, and normalizes its events. Codex and Claude Code can then act as interchangeable execution backends. This controller is a project-level harness for scheduling and verification.

| Scenario                                              | Start with                                                                                                                                                      | What the project still needs                                                                             |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| One repository, stable workflow                       | Codex with `AGENTS.md`, `codex exec --json`, and `--output-schema`. Claude Code with `CLAUDE.md`, `claude -p --output-format stream-json`, and `--json-schema`. | A task specification, independent acceptance checks, a budget, and stopping conditions                   |
| Multiple sessions or issues, with live status in a UI | Codex SDK or App Server, or Claude Agent SDK, with a lightweight project controller                                                                             | Dependencies, persistent checkpoints, isolated workspaces, a common event format, retries, and approvals |
| Direct control over how the runtime executes          | A composable runtime such as the OpenHands SDK if the project needs custom context selection, tool loops, or execution environments                             | A comparison that locates the bottleneck before you replace any part of the runtime                      |

Both CLIs can work in non-interactive mode. Machine-readable events capture the execution trace, and structured results provide the fields needed for the next step. The project's tests and evaluations determine acceptance. Use an SDK or App Server when an interface needs live status and interactive takeover. To survive restarts, persist project state and check whether a side effect already happened before retrying. LangGraph checkpoints and Temporal durable workflows illustrate ways to implement recovery <d-cite key="openai2026exec,openai2026appserver,anthropic2026headless,anthropic2026sdk,wang2025openhands,langchain2026persistence,temporal2026workflow"></d-cite>.

## Make each run inform the next {#experience}

I keep three kinds of project knowledge. **Run records** capture successes, failures, configurations, versions, and logs. **Lessons** state a testable finding, when it applies, the supporting evidence, and any known counterexamples. **Project rules and tools** change how the next run behaves. Have the agent propose a rule or tool patch based on the run records. Verify the patch by reproducing the original failure and running regression cases. Keep project-specific lessons in the project, and promote lessons that hold across tasks into reusable skills.

Suppose an MCP server's latency drifts over time. Comparing one baseline run with one candidate run can give a misleading result. Record the finding, add a tool that alternates baseline and candidate runs, and add a timing regression check. The rule says **when to alternate runs**, and the tool performs the measurement consistently. A project can keep those rules in `RULES.md`, reference it in Codex's `AGENTS.md` or Claude Code's `CLAUDE.md`, or load it by task through the controller. Keep lasting rules short and testable. ACE's incremental updates and MLEvolver's retrieval and pruning of individual skills offer ways to manage accumulated experience <d-cite key="openai2026agentsmd,anthropic2026memory,zhang2025ace,tam2026mlevolver"></d-cite>.

## Let people predict, reproduce, and change the result {#handoff}

Logs help with debugging. A person taking over needs a shorter path through the work. **Generate three views from the same evidence record.** In 30 seconds, show what shipped, what's blocked, and whose decision is needed. In five minutes, review the two or three decisions that mattered most, each linked to a comparison, a code diff, or a replay of a failed run. In 15 minutes, try a small exercise. Predict what will happen if you change one condition, then run the smallest case that can test your prediction.

In the MCP example, put baseline and candidate call timelines side by side. A reader should see which wait shrank, which operations must run in sequence because of data dependencies, and what happens on a timeout. To check their understanding, they can slow down a mocked tool response, predict the next bottleneck, and rerun the example. _Graph of Trace_ organizes scientific agent traces into graphs. Research on evidence graphs links key decisions to their underlying evidence, and AgentGUI measures how quickly people can find important details in a trace. Hase and Bansal evaluate explanations by how well people can predict model behavior. Shen and Tamkin's randomized study suggests measuring AI-assisted task completion and skill acquisition separately <d-cite key="graphoftrace2026,sun2026oversight,zhao2026agentgui,hase2020predict,shen2026skills"></d-cite>.

<figure style="text-align: center; width: 100%;">
  <img src="{{ 'assets/img/2026-12-06-agent-project-workflows-handoff.png' | relative_url }}" alt="One evidence record supports three views: project status, key decisions, and a small reproducible experiment. The new owner predicts an outcome, reruns the experiment, and changes one condition." style="width: 95%;">
  <figcaption style="font-size: 1em;">Figure 2. The handoff starts with status and leads to evidence and a runnable example. A prediction followed by a rerun tests whether the new owner understands the project.</figcaption>
</figure>

## How to evaluate this design {#evaluation}

Hold the base model, project set, and total budget fixed. Compare a native CLI with acceptance scripts against the same CLI with persistent orchestration. Then hold the orchestrator fixed and compare runs with and without rule and tool updates. On new projects, measure how often the complete set of requirements passes, total cost, recovery from failures, and how often and how long people intervene. Run a blind handoff test as well. Give engineers equal reading time with either a standard execution summary or the evidence views, then measure whether they can find a defect, reproduce a key result, and make a small change. RoadmapBench's cross-version tasks, E2E-SWE's repository construction, and EvoLink-Bench's interdependent task streams provide three evaluation designs to draw from <d-cite key="xu2026roadmap,ding2026e2e,chen2026evolink"></d-cite>.

A project is ready to hand over when someone can verify the result, explain the decisions that shaped it, and make the next change.
