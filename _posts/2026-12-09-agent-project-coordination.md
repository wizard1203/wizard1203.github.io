---
layout: distill
title: "How Agent Teams Work: Delegation, Communication, and Accountability"
description: "A React dashboard migration from Webpack to Vite shows how an agent team investigates a problem, sets a goal, tests its approach, and revises its work. Engineering reports from Anthropic and OpenAI show how research tasks fit inside a larger project and how their findings change what happens next."
date: 2026-12-09
translation_url: /blog/2026/agent-project-coordination/zh/
published: true
mermaid:
  enabled: true
  zoomable: false
authors:
  - name: Zhenheng Tang
    url: "https://scholar.google.com/citations?user=FlYcrEcAAAAJ"
    affiliations:
      name: The Hong Kong University of Science and Technology
      url: "https://hkust.edu.hk/"
bibliography: 2026-12-09-agent-project-coordination.bib
toc:
  - name: A Build That Passes and a Release That Fails
  - name: Research at Three Decision Points
  - name: The Migration From Kickoff to Release
  - name: How to Divide the Work
  - name: When a Task Tracker Should Drive the Work
  - name: What Progress Reports Should Contain
  - name: What a New Session Needs to Know
  - name: Acceptance and Handoff
  - name: Give the Reviewer a Different Question
  - name: Recovering an Interrupted Run
  - name: Make Waiting Visible to the Scheduler
  - name: What to Measure
  - name: Improve the Workflow With Evidence
---

## A Build That Passes and a Release That Fails

A team is moving an existing React reporting dashboard from Webpack to Vite. The first release candidate builds successfully in CI and passes the unit tests. On staging, a QA agent opens the dashboard home page and clicks through to `/reports`. The reports load. The agent refreshes that same URL and gets a 404. Both tests reach the same path, yet only the fresh browser request fails. The team needs to find which layer produced the error before it can choose a fix.

People use bookmarks and links to open reports. The failure blocks release even though the build agent completed its assignment. The lead records the failed criterion and assigns a bounded investigation. The deployment agent compares the old and new hosting configurations, and the QA agent supplies a browser trace. Their evidence points to the omission of a host rule for direct requests to client-side routes. The deployment owner can then propose a targeted change while the test owner adds a regression check. A new candidate still has to pass QA before release.

OpenAI's Symphony write-up describes a real project dependency in which a React upgrade started after a Vite migration was complete. The dashboard, the failure, and the workflow below are an illustrative project built around that dependency. <d-cite key="kotliarskyi2026symphony"></d-cite>

## Research at Three Decision Points

A project can begin with a symptom, a constraint, or a proposed change. Each is a starting point for inquiry. Research makes three different decisions possible over the course of the project.

1. **Before setting the goal, establish the problem.** Observe current behavior, talk to the people affected, and record a baseline. In the dashboard case, measure where developers lose time and check what is blocking the React upgrade. A slow dependency install and a slow dev server call for different responses. The engineering owner uses these findings to define the objective, scope, and evidence of success.
2. **After setting the goal, investigate the approach.** Read the relevant code and documentation, compare options, and run a small probe for the riskiest assumption. For Vite, check which Webpack behaviors the app depends on and whether a minimal build can serve the dashboard's entry page on the actual staging host. The result is a plan with dependencies, checks, and the assumptions each subproject needs to resolve. Workers can begin the independent parts while an open question holds back the work that depends on it.
3. **After execution, verify the result and investigate consequential surprises.** Verification identifies which checks passed, which failed, and what remains uncertain. Analysis separates the observation from its likely cause. The `/reports` failure opens a focused investigation because the correct fix depends on whether the error came from the host or the application. Once the cause is established, revise the candidate and verify it again. If the findings undermine the chosen approach, return to the design decision. If they undermine the objective or release criteria, take that decision back to its owner. Accept and hand off the work once the agreed checks pass.

These are points at which the team can ask a sharper question. A known repair can go directly from verification to revision. Where uncertainty remains, spend enough time to distinguish options that would change the next action. When the time allotted runs out, record what is established, what remains open, and which decision is blocked.

### An investigation is a task with its own loop

The parent project can delegate a question such as **Which layer returns the staging 404, and what observation would distinguish the possible causes?** Give the investigator the exact candidate, staging URL, access to the relevant logs and configuration, a time limit, and an expected handoff. The deliverable is a supported diagnosis or a precise remaining uncertainty. The parent retains the decision about the fix, the release criteria, and the next dispatch.

Inside that assignment, the investigator can narrow the question, form competing hypotheses, gather evidence, and revise the next probe. Compare the direct request with in-app navigation. If that leaves both the host and client plausible, inspect the response and use the host access log to locate the failure. Compare the active configuration with the previous release. If these checks can run independently and each could change the diagnosis, delegate them. The result sent back to the lead includes observations, evidence links and versions, what was ruled out, what remains unknown, and the suggested next action. A child task can be complete while its parent still awaits a fix or acceptance.

```mermaid
flowchart TD
  accTitle: The loop inside a delegated investigation
  accDescr: The parent assigns a bounded question. The investigator narrows it, gathers evidence, and checks whether the findings support a decision. If more evidence could change the answer, the investigator revises the next probe. Otherwise the investigator returns findings and remaining uncertainty to the parent.
  request["Parent assigns a question"] --> hypothesis["Narrow it and propose a hypothesis"]
  hypothesis --> probe["Gather evidence or run a probe"]
  probe --> assess{"Is another probe worthwhile?"}
  assess -->|Yes| hypothesis
  assess -->|Enough evidence or budget reached| report["Return evidence and open questions"]
  report --> decide["Parent decides the next action"]
```

Anthropic's Claude Research system gives this smaller loop a concrete precedent. Subagents use tools iteratively and the lead synthesizes their results, then decides whether to refine the search or delegate more work. Anthropic reports that vague assignments led workers to duplicate research or leave gaps. OpenAI's Symphony report describes a related boundary for engineering work. An issue can be an investigation without a code change, and an approved plan can become a tree of dependent tasks. These examples inform the proposed workflow here. <d-cite key="hadfield2025research,kotliarskyi2026symphony"></d-cite>

The distinction also helps after verification. Anthropic's API migration describes local hypothesis tests, a separate check on shadowed production traffic, and a loop that records lessons from recurring mistakes. OpenAI's Performance Factory sends a regression back to investigation when the deployed fix produces no improvement. In the dashboard project, a failed local reproduction can change the next probe. A failed staging gate can send the parent task back to investigation. A confirmed fix still needs evidence from the integrated release candidate before the team can ship. <d-cite key="martin2026rust,zed2026factory"></d-cite>

## The Migration From Kickoff to Release

### 1. Investigate the problem and agree on the charter

The tooling agent profiles the current workflow and checks why the React upgrade depends on the migration. The engineering owner uses that baseline to open a migration brief. The team wants a faster local build workflow while keeping the dashboard's existing behavior. It records the Webpack baseline, the Node version and measurement conditions, and the user flows that must still work. A clean checkout must build in CI. On a production-like staging host, a user must be able to sign in, open a bookmarked report, refresh it, and download its CSV. Static assets must load, and the dashboard API must still return the expected responses. The release owner must be able to restore the previous release, including its hosting configuration. The React upgrade gets its own issue and follows the accepted migration.

### 2. Run the project

The lead turns the brief into milestones for a reproducible build, a staging candidate, independent acceptance, and production rollout. The issue tracker holds each task's owner, dependencies, current artifact, and next action. Progress updates record new evidence, risk, or a change to the delivery forecast. A check-in addresses decisions that cross teams, such as who owns the hosting rules or whether to move the release date. The decision and its effect on the plan go back into the tracker. Delivery estimates can change while the acceptance criteria stay fixed.

### 3. Scope the subprojects

- **Build and CI.** The tooling owner inventories Webpack-specific settings and scripts, then produces a Vite configuration and a CI job that publishes a versioned build. The handoff specifies the output directory and the inputs used to produce it.
- **Verification.** The test owner records the existing browser behavior and prepares smoke tests for sign-in, direct navigation, refresh, and CSV export. This can start against the Webpack baseline. The independent verifier runs the agreed checks against the combined Vite candidate when it becomes available.
- **Deployment and rollout.** The deployment owner prepares staging, checks how it serves browser routes, assets, and API requests, and documents how to promote and restore a release. Setup and rollback preparation can start in parallel. The staging run depends on the versioned build and the agreed delivery interface.

### 4. Investigate options, plan, and execute

The lead gives each owner a bounded task with a deliverable, a writable area, a check, and any inputs it must wait for. The tooling agent starts by inventorying the old build steps and testing whether a minimal Vite build can resolve the dashboard's entry point and imports. It uses those results to plan the build-script changes and then verifies them from a clean checkout. The test agent captures baseline behavior before adding browser checks. The deployment agent checks how staging serves a static bundle before finalizing deployment and rollback. Where two tasks touch the same CI workflow, the lead designates one writer and gives the other task a defined integration point. When the components are ready, the lead assembles a release candidate identified by its build artifact and deployment configuration revision.

### 5. Integrate and accept the release candidate

The lead checks that the component handoffs refer to the intended versions and that CI produced the expected artifact. QA then exercises the staged release against the same criteria set at kickoff. A successful build and a successful local preview provide evidence about their own environments. Vite's static deployment guide describes its preview server as a local check for the build. The staging browser test exercises how the deployed host handles a direct request. For the first candidate, QA records the `/reports` refresh failure and leaves release acceptance open. <d-cite key="vite2026deploy"></d-cite>

### 6. Investigate failures, revise, and verify again

The lead sends the deployment owner the failed criterion, staging URL, candidate identifier, reproduction steps, and expected behavior. The investigation locates the 404 in the staging host and traces it to the missing rule. The deployment owner adjusts the hosting configuration so requests for application pages can reach the React app. The test owner adds a direct-navigation and refresh check and verifies that the browser still receives JavaScript for an asset and JSON from the API. The lead submits a new release candidate with the revised configuration. QA reruns the failed check and the affected flows on that candidate and records a new verdict against the original criteria.

The release owner then authorizes a canary, verifies the deployed release identifier, and watches page-load failures, asset errors, and API responses before widening exposure. If a rollback is needed, operations restores the previous release and its hosting configuration. Once the rollout is healthy and the release owner records the migration as complete, the React upgrade owner takes the accepted revision as its starting point. The team keeps the staging regression check for future changes.

## How to Divide the Work

The engineering owner defines the outcome and decides which trade-offs the organization will accept. The lead agent plans dependencies, assigns tasks, and integrates the results. Workers investigate or produce artifacts within a defined write scope. A reviewer checks consequential claims against the agreed criteria. The release owner controls production deployment, rollback, and the decision to expand the canary. One person or session can fill several of these roles on low-risk work. At a consequential gate, an independent reviewer has access to the evidence and records a separate judgment.

A useful assignment includes the question, the exact inputs, the expected artifact, the acceptance check, the allowed write scope, any dependencies, and when to report a change. The tooling agent, for example, gets the baseline commit and the supported Node version, can edit the build scripts and designated CI job, and hands back a build from a clean checkout. It flags unresolved Webpack-specific behavior before proposing a change to the charter. The verifier gets the agreed browser checks and the staging candidate's identity. Operations gets the deployable artifact, the hosting configuration revision, and the rollback procedure. Writing the verification plan and preparing the hosting configuration can proceed before the build is ready. Staging acceptance depends on the finished candidate.

Claude Code offers two relevant forms of delegation. Subagents have separate context and can have restricted tool sets. The experimental Agent Teams feature adds separate sessions, direct teammate messages, and a shared task list with dependencies and task claiming. Codex subagent workflows put the main agent in charge of delegation and synthesis. Its documentation suggests starting with read-heavy work such as investigation and testing. The Codex app also introduced separate worktrees for parallel tasks. A worktree isolates a checkout. The team still needs an owner for integration and a plan for conflicting changes. <d-cite key="claudecodesubagents,claudecodeagentteams,codexsubagents,openai2026codexapp"></d-cite>

The value of parallel work depends on how the problem divides. Anthropic's Research system sends specialized agents down separate search paths with explicit objectives and output requirements. In a different Anthropic experiment, agents building a C compiler repeatedly hit the same Linux kernel failure and overwrote one another's fixes. The experimenter used GCC as a reference compiler to isolate failures to smaller groups of files. That changed the work the agents could do independently. In the migration, a worker can document the old app's behavior while another prepares the new compiler configuration. Assign one owner to each shared integration point, such as the CI job that builds the bundle and publishes it for staging. <d-cite key="hadfield2025research,carlini2026compiler"></d-cite>

## When a Task Tracker Should Drive the Work

The shape of the work determines where to put coordination. Anthropic's _Building effective agents_ distinguishes workflows with predefined paths from agents that choose how to proceed. It gives different reasons for creating several model calls. Independent sections can be worked on in parallel, several judgments can be compared on the same input, and an orchestrator can decide which subtasks are required as it learns more. The dashboard's repeatable checks belong in CI. Investigating why a browser flow passes locally and fails on staging calls for judgment. An independent reviewer can challenge such an explanation by reproducing it under the relevant serving conditions. <d-cite key="anthropic2024effective"></d-cite>

OpenAI's Symphony report describes a coordination problem that emerged after individual Codex sessions were already useful. Engineers had to remember which session owned each task and revisit sessions that needed a nudge. Symphony made the issue tracker the place where people see work and dependencies. It watches the tracker, gives an issue a dedicated workspace, and dispatches work when prerequisites are clear. An investigation can end with an evidence packet for human review. An implementation issue can go through additional checks. Individual sessions can turn over while the issue persists. <d-cite key="kotliarskyi2026symphony"></d-cite>

The state that a scheduler needs can be simpler than the instructions a worker needs. A scheduler can check whether the input artifact exists, whether the task is eligible, and whether someone already owns its write scope. Within that scope the worker chooses how to investigate. Once the staging deployment reports itself ready for a specific release candidate, QA can start. The test author and deployment owner can already have completed their preparations. The release decision still belongs to the release owner. OpenAI's authors describe a related trade-off. Work assigned through an issue tracker reduced context switching in their teams, while ambiguous tasks still benefited from interactive steering. Their experience concerns their engineering workflow. <d-cite key="kotliarskyi2026symphony"></d-cite>

An organization can therefore use all three forms on one project. Keep a tightly coupled investigation in one session when intermediate choices depend on the same evidence. Delegate independent, bounded questions to subagents and let a lead synthesize them. Use a durable task tracker when work spans shifts, multiple owners, or external events. The earlier choice of who can approve the next step still governs each form of execution.

## What Progress Reports Should Contain

Workers report changes in evidence, dependencies, risk, or delivery estimates. They point to versioned artifacts so that others can verify the claim at its source. A useful investigation update identifies what the team can now decide or which potential cause it can rule out. Anthropic describes letting Research subagents persist outputs and pass references to the lead. In OpenAI's Codex engineering case, the repository serves as the durable record, with a short entry document that directs agents to the relevant plans and design notes. A project can apply the same principle with a single work record linked to artifacts and checks. <d-cite key="hadfield2025research,lopopolo2026harness"></d-cite>

A manager who owns the release schedule needs a decision, its deadline, and the impact of each option. A reviewer needs the exact artifact, test conditions, and discrepancies. A downstream worker needs to know which input version has been accepted and when it can begin. Teammates can resolve a shared interface or a disputed interpretation directly. The lead records any decision that changes the plan so the next session can recover it. A short synchronous discussion is useful when a deadline is close or nobody can resolve an important disagreement from the available evidence.

On the migration, the lead's update to the release owner could read as follows.

> CI built the first candidate and its unit tests passed. QA reproduced a 404 on a hard refresh of `/reports` on staging. Release is blocked. The deployment owner is preparing the fix and QA will rerun the affected checks on a new candidate. If it misses Thursday's release window, please confirm whether to move the rollout to Friday. The React upgrade stays queued. The reproduction and current candidate are linked in the issue.

The release owner can move the date while the gate stays in place. QA records which candidate passed and the release owner records whether it went live. Each event answers a different question, so a status report can say exactly where the work stands.

## What a New Session Needs to Know

Anthropic's account of context engineering describes three ways to carry information forward. A harness can compact a conversation, an agent can leave structured notes outside its context window, and specialized subagents can explore independently and return focused results. These methods serve different readers. A conversation summary helps an agent continue its own reasoning. A project record gives another participant the decisions, versions, and evidence it needs to act. At the start of a QA shift, the reviewer needs the staging URL, candidate identity, applicable checks, and the reproduction from the last run. Most of the debate about how to structure the build can stay in the decision history. <d-cite key="rajasekaran2025context"></d-cite>

Justin Young's long-running Claude Agent SDK experiment adds a practical test for that handoff. The initializer set up a feature list, progress notes, and a startup script. Later coding sessions read the artifacts and Git history, booted the application, and checked that basic behavior still worked before making another change. Anthropic observed that a later session could otherwise see substantial work and declare the whole project finished. In the migration, a new verification session first confirms the staged release ID and runs a known browser check before extending the test run. If the candidate ID differs from the task record, the reviewer resolves the mismatch before reusing earlier evidence. Young's example concerns a web application built across sessions. It leaves open whether specialist agents would do better than a general-purpose coding agent. <d-cite key="young2025harness"></d-cite>

A further problem appears when several agents maintain the same notes. In Anthropic's account of agent memory, workers on a legal benchmark wrote contract facts into one shared page and overwrote one another's work. The team tested revised instructions under which one agent owned each contract page and preserved the relevant source wording. More of the benchmark's graded facts survived in that run. The experiment changed both ownership and how facts were recorded, so the result supports the combined design in that case. Anthropic also found that a generated wiki offered little benefit on one task where direct lookup already worked. <d-cite key="martin2026memory"></d-cite>

The migration team can use the same distinction between an index and its evidence. Each subproject owner can attach its own build logs, browser traces, or rollout notes to the issue. The lead owns the combined release record and QA owns the verdict. A fresh session can start from the current candidate and follow a link to the staging test that failed. A short index is enough while the evidence remains easy to retrieve.

## Acceptance and Handoff

Agree on evidence before dispatch. The migration brief names the supported browser flows, the environment where they must pass, and who can change the release criteria. On return, each worker supplies the artifact revision, the checks actually run, and any known gaps. QA checks the staged combination of build and hosting configuration. The first candidate passing unit tests and failing direct navigation are compatible observations. For acceptance, the staging result governs the failed browser criterion.

Independent evaluation also needs a specific job. In Anthropic's long-running application development experiments, a generator and evaluator agreed before implementation on the behavior to check. The evaluator then exercised the running application and inspected outcomes. The author reports that early evaluators often approved work despite finding problems, so the evaluation process itself needed tuning. For the migration, the QA agent loads `/reports` in a new browser page using a test account, confirms the report renders, refreshes the page, and checks a CSV export. The acceptance record ties each observation to the candidate and the staging host. <d-cite key="rajasekaran2026apps"></d-cite>

Record delivery, acceptance, and receipt separately. The deployment owner submits the new candidate. QA accepts it against the staged release checks. The release owner acknowledges the candidate, its remaining risks, and the rollback procedure before beginning the canary. Later, the React upgrade owner acknowledges the accepted migration revision and starts from it. Each dependency opens when its own condition is satisfied. For example, QA starts once staging is ready, while the React upgrade waits for the agreed rollout exit criteria.

```mermaid
flowchart TD
  accTitle: Research and delivery in the dashboard migration
  accDescr: The team investigates the problem, sets the goal, and checks its approach before executing. A failed staging check can reopen investigation and trigger a revised candidate. After acceptance, the release owner runs the canary and hands the migration off.
  discovery["Investigate the problem"] --> kickoff["Agree on goals and criteria"]
  kickoff --> plan["Investigate options and plan"]
  plan --> work["Execute and stage the candidate"]
  work --> qa{"Verify and analyze"}
  qa -->|Fail| investigate["Investigate the gap"]
  investigate --> repair["Revise the work or plan"]
  repair -->|Next iteration| work
  qa -->|Pass| release["Authorize and verify the canary"]
  release --> handoff["Hand off the accepted migration"]
```

## Give the Reviewer a Different Question

A second agent can repeat the first agent's reasoning and inherit its assumptions. The review assignment should specify what would overturn the claim. OpenAI's Performance Factory gives a separate Codex session the task of challenging a proposed diagnosis. The reviewer checks counterfactuals, such as whether comparable requests outside a rollout stayed healthy. In one reported case, a suspected internal service had already recovered while the customer-visible failures continued. That timeline gave the reviewer grounds to reopen the investigation. The system later sends a proposed fix to an engineer and wakes an agent after deployment to check whether performance has recovered. Each step establishes a different fact. <d-cite key="zed2026factory"></d-cite>

In the migration, the 404 is an observation. A missing host fallback is a diagnosis. Ask the reviewer to inspect the direct navigation response. An HTTP 404 from the host before the app boots points toward serving configuration. An HTML response followed by the app rendering its own 404 points toward client-side routing. The reviewer can compare the result with the previous release and record which explanation the evidence supports. A verifier then has a different assignment. On the revised candidate, confirm that the page renders on direct navigation and refresh and that the same host still serves assets and API requests correctly. Establishing the cause helps the deployment owner choose the fix. It takes a separate run to show that the fix works.

OpenAI's in-house data agent illustrates a complementary technique. Its team uses questions with an expected result from a manually authored SQL query. The evaluation executes the generated query and considers both the query and returned data, allowing equivalent implementations. For the migration, an end-to-end test can load a seeded report and check that its CSV contains the expected rows. A browser check can also confirm that the report is rendered and that the API still returns the expected JSON. These tests hold the visible behavior fixed while workers choose how to implement the build and hosting configuration. <d-cite key="xu2026dataagent"></d-cite>

Anthropic's migration of its Messages API from Python to Rust shows how to combine cheap checks with evidence from live traffic. The team logged where the old and new systems differed without recording the request text in the mismatch record. It grouped similar differences and had a coordinating Claude agent assign each new group to one worker. Workers tried fixes against local reproductions. Engineers reviewed proposed changes before the team checked them on comparable shadowed production traffic. One patch made the outputs match locally by copying a tool description into a file. A reviewer rejected it because the new implementation still needed to fetch that description from the actual service. The local check established output agreement on its test inputs. Review caught a missing operational dependency. <d-cite key="martin2026rust"></d-cite>

In the migration, several broken deep links can point to the same host configuration, so the lead can assign them as one investigation while QA keeps each route in its browser checks. Local tests help a worker iterate quickly. The production-like staging host exercises the integrated release, and the canary shows whether the same flows are healthy under production serving conditions. Each stage pays for a stronger kind of evidence when the change is ready to advance.

There is also a cost to asking a person to approve everything. The verifier can accept routine evidence under delegated authority when the rubric is clear and the work can be repeated. Changing user-visible behavior, moving the release window, or promoting a build to production changes a commitment. Put these decisions in front of the responsible person with the artifact revision, relevant evidence, and next decision. A review that gives the owner enough information to act has a different purpose from a transcript that lets a maintainer debug the run.

## Recovering an Interrupted Run

A heartbeat can establish that a process checked in. It can also be fresh while a job waits for a CI runner or repeats the same unsuccessful experiment. Deli AutoResearch proposes persisted progress, stall detection, and layered watchdogs for long-horizon work. The project should record whether it is running, waiting for a named dependency, stalled despite attempts to advance, or recovering from a runtime failure. A legitimate wait has a dependency owner and a next check. A stall is a judgment about the work, such as repeated attempts that fail to distinguish an application error from a hosting error. <d-cite key="deli2026framework"></d-cite>

If the checker misses a heartbeat, the lead or recovery process should inspect the real job handle and the external system's receipt. Suppose the release command times out after the deployment service receives the canary request. The release owner checks deployment history and the active release ID before deciding whether to retry. The recovery record needs the requested action, the receipt or observed live state, and who controls the write scope. Retry an authorized action once there is evidence that the previous attempt had no effect or the external system guarantees a safe replay. Confirm that the old worker can no longer write to the shared destination, then retain the task and acceptance criteria under a new run identifier. Late results are checked against the current run and artifact before they can affect the accepted record.

The host needs to support the recovery behavior that the project expects. Claude Code documents, for example, that resuming a session does not restore its in-process teammates. A durable work record lets a new session recover the last accepted revision, unresolved actions, and next check. An actual scheduler or surviving process is needed to continue checking after a session exits. <d-cite key="claudecodeagentteams"></d-cite>

## Make Waiting Visible to the Scheduler

An agent can reach the right point to wait. QA may be waiting for the revised build to finish deploying to staging, and the release owner may be waiting for independent sign-off. In the Performance Factory, the task service keeps the state and findings outside each run. A waiting task subscribes to a relevant event, such as a review comment or completed deployment. A matching event makes the task eligible for the dispatcher to assign again. The routine checks for ready tasks without requiring a model to spend a turn asking whether anything changed. For the migration, a staging-ready event can wake QA once it refers to the expected candidate. Record the deployment owner and a deadline, so a missing event eventually becomes an explicit blocker. <d-cite key="zed2026factory"></d-cite>

The underlying runtimes expose useful signals at a different level. OpenAI's App Server article describes persistent Codex threads, turns, and item lifecycle events that clients can stream. It also describes a server-initiated approval request that pauses a turn while the client waits for the user's response. A turn-completed event can update the running attempt and tell the lead to look for a deliverable. QA's accepted scope still comes from the review record. An approval request can identify the person who needs to act while other independent work continues. <d-cite key="chen2026appserver"></d-cite>

Anthropic's Managed Agents article separates the durable session log, the harness that runs the agent loop, and the sandbox that executes code. Context can be re-read from the session after compaction, and the execution environment can have its own lifecycle. This suggests three questions for recovery in the migration. Which attempt was active? What commit, build artifact, and working files still exist? What did the deployment service actually do? A persistent transcript helps with the first question. Artifact storage and the external system settle the other two. The project record ties the answers to the task, candidate, and observed outcome. <d-cite key="martin2026managed"></d-cite>

## What to Measure

The engineering owner needs to know whether the build workflow improved and whether users can still do their work. Compare cold startup or build times under the same runner, Node version, and cache policy. Report the median and how many runs were measured. Record which required browser flows passed on the exact staged candidate. During rollout, watch direct-navigation failures and asset and API errors against the established baseline. A faster build is a development benefit. The canary supplies separate evidence about production behavior.

For the agent team, track accepted tasks per eligible dispatched task and first-pass acceptances per task that reached a first review. Count each task once, even when it has several runs. Show how many remain open, blocked, or failed. Track time from delivery to acceptance, time from a recorded failure to a usable checkpoint, and cost per accepted task. Include retries and human review, with model cost and human time reported in their own units. These measures help locate the bottleneck. A long review queue suggests a different intervention from repeated failures at the first review. Heartbeats, messages, and unverified findings are useful diagnostics for specific questions.

Judge investigation tasks against the question they were assigned. An accepted result can rule out a plausible cause, justify a design choice, or document the specific missing evidence that prevents a decision. Check whether a second reader can reproduce the evidence and whether the parent changed or confirmed its next action on that basis. Time spent and tool calls describe the cost of getting there.

Anthropic's evaluation guide distinguishes what an agent says in its transcript from what an evaluator observes in the environment. It also distinguishes the chance of at least one success over several tries from the chance of succeeding on every try. Finding a viable migration approach may take several attempts. A release workflow must handle the same checks reliably when the next candidate arrives. For a comparison of two coordination approaches, use matched tasks, a fixed review rubric, comparable model and budget settings, and repeated trials. Compare quality alongside time, cost, and human intervention. <d-cite key="anthropic2026evals"></d-cite>

The migration leaves a concrete test for the next project. Give a fresh lead the work record and ask it to identify the accepted release, reproduce the staging check, determine what is live, and tell the React upgrade owner which revision to use. See where it needs to ask a person for information. Each missing fact points to a specific improvement in the assignment, evidence, or handoff. A small recovery exercise can find those gaps. Measuring whether the improvements generalize takes additional runs on new tasks.

## Improve the Workflow With Evidence

Evaluate the coordination workflow with the same care as the build and deployment workflow. OpenAI's developer article on testing Agent Skills turns a prompt into a captured run with artifacts, traces, and a small set of checks. It uses deterministic checks for events and files alongside rubric-based checks for qualitative output. The Performance Factory team evaluates investigation quality and the usefulness of summaries to engineers separately. It also uses recurring failures such as broken tools to open repair tasks, routes proposed changes through engineer review, and reruns evaluations to check whether work can pass the previously blocked step. Together these examples suggest a way to improve a project protocol without trusting an agent's own assessment of the change. <d-cite key="kundel2026evalskills,zed2026factory"></d-cite>

For example, suppose release owners repeatedly ask whether a green check applies to the local preview or the deployed candidate. A proposed change is to require each QA handoff to identify the environment, candidate, checks run, and unresolved failures. A trace check can verify that test results refer to the same artifact and deployment revision. To test whether that helps a person act, give a new reviewer the handoff and ask which candidate it would promote and what evidence supports that decision. Count the clarifications required and record how long the reviewer needed. The change helps if it reduces ambiguity while preserving the accuracy of the decision and avoiding disproportionate review work.

A small comparison could use a single agent as one baseline and the proposed division of work as the other. A second comparison could hold the division of work fixed and change only the handoff rule. Keep the inputs, tool access, acceptance checks, and total resource budget comparable across runs. Include a clean rollout, unit tests that pass while staging navigation fails, a build waiting for a runner, and an interrupted deployment with an existing receipt. Retain some scenarios for evaluation after the workflow has been tuned. Track how many decisions used the right version, how many attempts were spent, and how many people had to intervene. Separate outcomes such as rejected evidence, unavailable infrastructure, and a legitimate wait. They point to different changes.

Anthropic's study of infrastructure noise found that changing CPU and memory allocations changed scores in its coding evaluations. It identified both failures caused by tight limits and genuine advantages from allowing more compute. In an agent-team comparison, a higher aggregate tool quota, faster CI runners, or greater concurrency can also change the result. Record those conditions and flag failures to obtain required inputs. Report the end-to-end result alongside enough detail to tell whether a workflow failure came from dispatch, verification, or the execution environment. <d-cite key="segato2026infra"></d-cite>

Changes to the workflow can follow the same acceptance discipline as changes to the project. Keep the current rule version available, try the proposed rule on a bounded set of tasks, and retain the evidence for either decision. If a message format proves useful only at launch and recovery, apply it there. If independent review exposes consequential errors on both the original cases and held-out cases, retain it at the relevant gate and measure its recurring cost. The unit of improvement is a specific decision or handoff that a team can now perform more reliably.
