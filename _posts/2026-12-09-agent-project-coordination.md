---
layout: distill
title: "How Agent Teams Ship Software"
description: "The build passes. A bookmarked report returns 404. Who investigates, who can approve the fix, and when can the next team safely start work?"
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
  - name: "One URL, two outcomes"
    id: a-build-that-passes-and-a-release-that-fails
  - name: "What the team agreed to ship"
    id: the-migration-from-kickoff-to-release
  - name: "Which work can start today?"
    id: how-to-divide-the-work
  - name: "When should an issue trigger the next task?"
    id: when-a-task-tracker-should-drive-the-work
  - name: "Three questions that change the plan"
    id: research-at-three-decision-points
  - name: "What would prove the diagnosis wrong?"
    id: give-the-reviewer-a-different-question
  - name: "What goes in a release update?"
    id: what-progress-reports-should-contain
  - name: "A fresh session takes over QA"
    id: what-a-new-session-needs-to-know
  - name: "When should QA wake up?"
    id: make-waiting-visible-to-the-scheduler
  - name: "Who can start working from this version?"
    id: acceptance-and-handoff
  - name: "The deploy command timed out. Did it run?"
    id: recovering-an-interrupted-run
  - name: "Does the team finish more work?"
    id: what-to-measure
  - name: "Would a different handoff have helped?"
    id: improve-the-workflow-with-evidence
---

## One URL, two outcomes {#a-build-that-passes-and-a-release-that-fails}

On staging, a QA agent signs in to a React dashboard, clicks Reports, and sees the report. It presses Refresh. The address bar still says `/reports`. The browser now shows a 404.

The team is moving the dashboard from Webpack to Vite. The build agent has delivered exactly what it promised. Continuous integration (CI) can build the app from a clean checkout, and the unit tests pass. Can the team close the migration issue?

A user who opens a bookmarked report takes the second route into the app. Until that works, the release stays on hold. A React upgrade waiting on the migration stays on hold too.

That dependency comes from OpenAI's account of Symphony, where a React upgrade followed a Vite migration. The dashboard, the failed refresh, and the team below are an example I've constructed around it. <d-cite key="kotliarskyi2026symphony"></d-cite>

I'd like to work through what the lead agent should do with two perfectly accurate reports, one saying the build is ready and the other saying the release is blocked. The answer starts earlier, when the team decided what it meant to finish the migration.

## What the team agreed to ship {#the-migration-from-kickoff-to-release}

<h3 id="1-investigate-the-problem-and-agree-on-the-charter">Find out where developers lose time</h3>

“Move to Vite” sounds ready to assign. First I'd ask the tooling agent to time the current workflow and find out why the React upgrade depends on it. If developers spend most of their time installing packages, a faster dev server may make little difference to their day.

The engineering owner uses those measurements to set the goal. In this example the team wants to shorten the local build cycle while preserving what users can do in the dashboard. The brief records the Webpack baseline, Node version, and measurement conditions. The React upgrade gets its own issue so the team can evaluate the migration on its own.

<h3 id="2-run-the-project">Agree on the release checks</h3>

The team writes down what it will ask QA to demonstrate on a host configured like production. Sign in. Open a bookmarked report in a fresh tab. Refresh it. Download the CSV and check its contents. The browser must receive the expected static files and API responses throughout. Operations must be able to restore the previous build **and its hosting configuration**.

This last detail changes how the team identifies a release candidate. The same JavaScript bundle can behave differently under two hosting configurations. Every staging result needs to name both revisions.

The lead tracks the clean build, staged candidate, independent review, and rollout in the issue tracker. Each milestone has an owner, prerequisites, a link to the current work, and a next action. The release owner can move the date if the work slips. Changing what counts as acceptable behavior goes back to the engineering owner.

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

## Which work can start today? {#how-to-divide-the-work}

<h3 id="3-scope-the-subprojects">Split the migration by what each person needs next</h3>

The tooling agent needs to know which Webpack behaviors the dashboard relies on. It inventories the old scripts, then tries the smallest Vite build that can resolve the entry point and its imports. That probe tells it which scripts need to change. Its deliverable is a CI job that publishes a versioned build with the inputs and output directory recorded.

The test owner can start immediately. The old dashboard is still running, which makes this a good time to capture how sign-in, bookmarked reports, refresh, and CSV export work. These observations become browser checks for the candidate.

The deployment owner can also start now. A minimal bundle is enough to find out how the staging host serves application pages, assets, and API requests. The owner can prepare a rollback procedure while waiting for the real build. Full staging acceptance has to wait for the bundle and the matching configuration.

<h3 id="4-investigate-options-plan-and-execute">Who edits the shared CI job?</h3>

Both tooling and deployment may need to edit the CI job that publishes the bundle. I'd have the tooling owner make that edit and agree with deployment on where the output will appear. An assignment might read like this.

> Start from the baseline commit and Node version in the brief. You can change the build scripts and the designated CI job. Publish a build from a clean checkout and link the job, inputs, and output directory here. If a Webpack feature has no clear replacement, flag the affected user flow before changing it.

That gives the worker room to choose an implementation and tells it when someone else needs to decide. The lead owns integration. For low-risk tasks one person or session can cover several roles. For release decisions I want a reviewer who can inspect the result independently and record a separate verdict.

Anthropic's C compiler experiment shows why dividing a project by head count can go wrong. Several agents hit the same Linux kernel build failure and overwrote one another's fixes. Using GCC as a reference compiler let the team narrow failures to smaller sets of files. Only then could the agents work independently on those failures. In Claude Research, separate search paths were easier to assign once each agent had a specific objective and a description of what to return. <d-cite key="carlini2026compiler,hadfield2025research"></d-cite>

Claude Code subagents have their own context and can work with restricted tools. Its experimental Agent Teams feature adds separate sessions, direct messages, and a shared list where teammates claim tasks and track dependencies. Codex puts the main agent in charge of delegation and synthesis. Its documentation suggests starting with work that mostly involves reading, such as investigation and testing. The Codex app supports separate Git worktrees for parallel changes. Those worktrees let two agents edit the CI file in isolation. Someone still has to decide which combined version will run. <d-cite key="claudecodesubagents,claudecodeagentteams,codexsubagents,openai2026codexapp"></d-cite>

## When should an issue trigger the next task? {#when-a-task-tracker-should-drive-the-work}

If every step of a diagnosis depends on the last observation, I'd keep the investigation in one session. If the browser trace and the hosting configuration can be examined independently, I'd delegate them. For a check that should run on every build, I'd use CI.

Anthropic's _Building effective agents_ distinguishes predefined workflows from tasks where an agent chooses the next step. It also describes two other reasons to involve multiple agents. We may want independent judgments on the same input, or we may discover only as we work which subtasks the project needs. <d-cite key="anthropic2024effective"></d-cite>

A different problem appears when people have to remember which session owns each task and keep going back to nudge it. OpenAI's Symphony watches the issue tracker, gives each issue its own workspace, and dispatches work as prerequisites clear. An investigation can end with evidence for a person to review. An approved plan can generate a tree of dependent issues. The authors report less context switching on their teams, though ambiguous questions still benefited from talking them through. <d-cite key="kotliarskyi2026symphony"></d-cite>

To schedule the next staging check, the controller needs to know whether the expected build exists, whether staging is ready, and who owns any pending changes to the configuration. The investigator needs much richer information about the failure. Keeping those two jobs separate lets the scheduler wake QA at the right time without prescribing how QA should diagnose a surprising result.

## Three questions that change the plan {#research-at-three-decision-points}

We've already done research twice. Before committing to a migration we asked **where the time went**. After setting the goal we asked **which parts of the old build the new one had to reproduce**. Each answer changed what the team agreed to do.

<h3 id="5-integrate-and-accept-the-release-candidate">Test the assembled candidate</h3>

The lead now matches the CI artifact to the hosting revision and asks QA to run the agreed checks. Vite's preview server lets the tooling agent check its build locally. It can't tell us how the staging host will handle an incoming request for `/reports`. That's why the refresh failure at the start of this story opens a third question. **Which system returned the 404?** <d-cite key="vite2026deploy"></d-cite>

### Let the investigation run its own experiment {#an-investigation-is-a-task-with-its-own-loop}

The lead sends the deployment agent the two revision IDs, staging URL, reproduction steps, browser trace, and access to the active configuration and logs. The assignment has a time limit. It asks for evidence that distinguishes a host error from an application error. The lead will choose the next task once that evidence comes back.

The investigator tries both paths again. Clicking Reports after the app has loaded lets the client handle navigation. Refreshing asks the host for a document at that path. Seeing different results narrows the search, but the screen alone doesn't tell us who produced the error page.

So the investigator changes the probe. Inspect the response to the document request and match it to the host access log. If the host returned HTTP 404 before React started, inspect the serving rules. If it served the app and React then rendered a missing page, investigate the client router. The two possibilities send work to different owners.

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

Here the host log shows the failure before the app starts. Comparing the active configuration with the previous release reveals a missing rule that used to serve the application entry page for client-side routes. The investigator returns the trace, log entry, and configuration diff, each tied to the candidate, and recommends restoring that behavior.

If the logs were unavailable, the investigator could still report exactly which observation was missing and which decision it prevented. A known repair can go straight to implementation. Another round of research earns its cost when the answer could change what somebody does next. If the evidence undermines the design, reopen the design. If it calls the goal into question, bring it to the owner who set that goal.

Claude Research follows a similar pattern. Subagents use tools repeatedly, then the lead synthesizes their findings and decides where to look next. Anthropic reports that vague assignments produced both duplicated work and gaps. Here the investigator can finish its assignment while the migration still needs a fix and a fresh review. <d-cite key="hadfield2025research"></d-cite>

## What would prove the diagnosis wrong? {#give-the-reviewer-a-different-question}

I'd ask a second agent to look for a successful document response followed by an application error. Finding one would force us to reconsider the host diagnosis. Asking it simply to “review the explanation” makes it too easy to repeat the first agent's assumptions.

OpenAI's Performance Factory gives a separate Codex session the job of challenging a diagnosis. It can compare similar requests inside and outside a rollout. In one case the suspected internal service had already recovered while customers were still seeing failures. That mismatch in timing reopened the investigation. Later, an engineer reviews the proposed change, and an agent checks the deployed result. If performance hasn't improved, the task goes back to investigation. <d-cite key="zed2026factory"></d-cite>

<h3 id="6-investigate-failures-revise-and-verify-again">Fix the route and check what else changed</h3>

The deployment owner restores the rule for application pages. The test owner adds a regression case for opening and refreshing the report. Now there's a new way for the fix to go wrong. A rule that sends every request to the app might also return HTML when the browser asks for JavaScript or JSON.

QA therefore checks the asset and API responses as well as the page. It opens a report with known data and compares the exported CSV with the expected rows. OpenAI's in-house data agent uses a related technique. A person writes a reference SQL query. The evaluation executes the generated query and examines both the query and its output, leaving room for equivalent implementations. <d-cite key="xu2026dataagent"></d-cite>

How could a patch pass every local comparison and still be wrong? Consider Anthropic's migration of its Messages API from Python to Rust. A proposed patch made two outputs match by copying a tool description into a file. A reviewer caught the problem. The running service still had to fetch that description from the real source. <d-cite key="martin2026rust"></d-cite>

The team logged mismatches without including the original request text, grouped similar differences, and had a coordinating Claude agent assign each new group to one worker. Workers tested fixes on local reproductions. Engineers reviewed the patches before the team checked them against comparable copies of production traffic. Recurring mistakes fed back into later work. For the dashboard I'd group related broken links into one investigation and keep every affected route in the browser tests. <d-cite key="martin2026rust"></d-cite>

## What goes in a release update? {#what-progress-reports-should-contain}

While the revised candidate is being prepared, the lead has a scheduling decision to put to the release owner.

> Thursday's release is at risk. CI built the first candidate and its unit tests passed. On staging, refreshing a bookmarked report returns 404. Deployment is correcting the hosting rule. QA will retest on the new candidate. If we miss Thursday's window, can we move to Friday? The React upgrade is waiting. The issue links to the candidate and the reproduction.

QA needs the exact hosting revision and the failing request. The React upgrade owner needs to know which revision will be safe to build on and when. Sending all three readers the same transcript makes each of them reconstruct their part of the decision.

Workers should report when evidence, a dependency, a risk, or the forecast changes. Teammates can settle an interface question directly. If time is short or the evidence leaves an important disagreement unresolved, talk it through. The lead records the decision and its effect on the plan.

Anthropic's Research agents can save their outputs and pass references to the lead. In OpenAI's Codex engineering account, a short entry document in the repository points to plans and design notes. Both approaches let a brief update carry a claim that a reviewer can follow back to its source. <d-cite key="hadfield2025research,lopopolo2026harness"></d-cite>

## A fresh session takes over QA {#what-a-new-session-needs-to-know}

The next reviewer opens the issue and sees a link to staging. Before repeating the failed check, the reviewer compares the live build and configuration IDs with the pair in the issue. If they differ, even a perfect replay could produce a verdict on the wrong candidate.

This is where I find a short project record more useful than a long conversation summary. Anthropic describes conversation compaction, structured notes outside the context window, and specialized agents that return focused findings. A summary helps an agent pick up its train of thought. The incoming reviewer needs the URL, revisions, test conditions, and last reproduction. The debate about build scripts can stay in the decision history. <d-cite key="rajasekaran2025context"></d-cite>

In Justin Young's long-running Claude Agent SDK experiment, the first session left a feature list, progress notes, and a startup script. Later sessions read the records and Git history, started the app, and checked basic behavior before editing. Otherwise a new session could see a lot of completed work and conclude that the entire app was finished. The experiment left open whether specialists would outperform a general coding agent. <d-cite key="young2025harness"></d-cite>

Shared notes introduce their own failure mode. In an Anthropic legal benchmark, agents recording contract facts on one page overwrote one another. A later run assigned one owner per contract page and asked that owner to preserve relevant source wording. More graded facts survived. Both instructions changed together, so the result doesn't isolate the effect of ownership. On another task, a generated wiki added little where direct lookup already worked. <d-cite key="martin2026memory"></d-cite>

For the migration, each worker attaches its own logs or traces. The lead maintains the release index. QA alone writes the verdict. A new session can start with a known browser check and follow the evidence from there.

## When should QA wake up? {#make-waiting-visible-to-the-scheduler}

The corrected configuration is ready, but deployment is still running. QA can stop spending model turns asking whether anything has changed. Record the candidate it's waiting for, the deployment owner, and a deadline. Wake QA when staging reports that exact candidate. If the event never arrives, flag the missed deadline for the owner.

OpenAI's Performance Factory keeps findings and task state outside individual runs. A task can subscribe to a deployment or review event. A matching event makes it eligible for dispatch again. <d-cite key="zed2026factory"></d-cite>

The event has to mean the right thing. OpenAI's App Server exposes persistent Codex threads, turns, and events for individual items. A completed turn can tell the lead to look for a deliverable. An approval request can pause that turn until someone responds while independent work continues. Only the QA record tells the lead what the reviewer accepted. <d-cite key="chen2026appserver"></d-cite>

## Who can start working from this version? {#acceptance-and-handoff}

Once staging reports the revised candidate, QA signs in with a test account and opens the bookmarked report in a new tab. The report loads and survives a refresh. QA checks the exported rows, JavaScript, and API response, then records the outcome of each check against both revisions.

Anthropic's application development experiments had the generator and evaluator agree on expected behavior before implementation. The evaluator then exercised the running app. Early evaluators sometimes approved work even after spotting defects. I'd make that a test of our review process. Give the reviewer the original broken candidate and see whether the failed refresh actually stops release. <d-cite key="rajasekaran2026apps"></d-cite>

Several people can now say “done” at different times. I'd record the handoffs separately.

1. **Deployment submits** the build and hosting configuration. QA can start once that pair is on staging.
2. **QA accepts** the tested pair and records remaining risks. The release owner acknowledges the evidence and rollback procedure and decides whether to start a canary, initially sending only a small share of traffic to the new release.
3. **Operations checks** the live version, page-load failures, asset errors, and API responses against the baseline. The release owner decides whether to expand the rollout or restore the previous build and configuration.
4. **The React team takes over** once the agreed rollout conditions hold and the release owner records completion. The upgrade owner confirms which revision the team will use.

A verifier can handle routine, reproducible checks under a clear delegation. A change to user-visible behavior, the release window, or production traffic goes to the person responsible for that commitment.

## The deploy command timed out. Did it run? {#recovering-an-interrupted-run}

Suppose the deployment service received the canary request just before the command timed out. A replacement agent reading only the last line of the transcript might issue the request again.

Deli AutoResearch proposes saved progress, stall detection, and multiple layers of watchdogs. A heartbeat is useful for checking whether a process is alive. It can look equally healthy while a build waits for a CI runner or an investigator repeats a probe that can't distinguish the two causes of a 404. The first case has a named dependency and a next check. The second calls for a different experiment. <d-cite key="deli2026framework"></d-cite>

If a heartbeat disappears, check the job itself. Anthropic's Managed Agents design separates the durable session log, the harness running the agent loop, and the sandbox executing code. The session can recover context after compaction even as the execution environment changes. I'd reconstruct the interrupted deployment from three places. <d-cite key="martin2026managed"></d-cite>

- The task record and session log identify the attempt, the authorized action, and who had permission to deploy.
- Git, the workspace, and artifact storage show which commit, files, and build survived.
- The deployment receipt, history, and live release ID show what the service actually did.

The release owner can retry an authorized action once there's evidence the first attempt had no effect or the service guarantees safe replay. Before handing over write access, confirm that the original worker can no longer write. Keep the task and acceptance criteria, issue a new run ID, and check late results against the current attempt and artifact.

Recovery also needs something running after the original session ends. Claude Code documents that resuming a session doesn't bring back its in-process teammates. A scheduler or another surviving process has to notice the missing event and arrange the next check. <d-cite key="claudecodeagentteams"></d-cite>

## Does the team finish more work? {#what-to-measure}

I'd start with the promises made at kickoff. Compare cold startup or build times under the same runner, Node version, and cache policy. Report the median and number of runs. Alongside those numbers, show which required flows passed on the identified staging candidate and how often direct navigation, assets, and API requests failed during rollout.

Then look at where the team spent its time. Count a task once even if it took several attempts.

- Of the eligible tasks dispatched, how many were accepted? Show open, blocked, and failed counts alongside that fraction.
- Of the tasks that reached their first review, how many passed on that attempt? A long wait between delivery and acceptance calls for a different remedy from frequent rejection at first review.
- How long did it take to recover a usable checkpoint after a recorded failure? What did each accepted task cost, including retries and review? Report model spending and human time in their own units.

An investigation deserves credit if another reader can reproduce the evidence and see how it changed or confirmed the parent's next action. Ruling out the client router can save an entire team a debugging session. Naming the missing log that prevents a decision may be the best possible answer under the assigned access and time limits.

Anthropic's evaluations guide distinguishes what an agent reports from what the environment shows. It also asks whether we need one success in several attempts or success on every attempt. I'd happily try several approaches to a migration. I want the release check to catch a broken bookmark every time. <d-cite key="anthropic2026evals"></d-cite>

## Would a different handoff have helped? {#improve-the-workflow-with-evidence}

Suppose release owners keep asking, “Did that pass locally or on staging?” Try one change. Require the QA note to name the environment, build, hosting revision, checks run, and unresolved failures.

A script can check whether the evidence refers to the same candidate. To find out whether the note helps a person, give it to a fresh reviewer. Ask which version they would promote and why. Record decision accuracy, time, and follow-up questions. A longer form earns its keep only if it resolves confusion without introducing disproportionate review work.

OpenAI's guide to testing Agent Skills pairs recorded runs with deterministic checks on events and files and a rubric for qualitative judgments. Performance Factory evaluates the investigation and the usefulness of its summary separately. Recurring problems such as broken tools become repair tasks. Engineers review the changes, then rerun evaluations to see whether the blocked step now works. <d-cite key="kundel2026evalskills,zed2026factory"></d-cite>

To test the division of labor, I'd compare one agent with the team described here. To test the new handoff, I'd hold the team fixed and change only the note. Repeat each comparison with matched tasks, model settings, tool access, review criteria, and total budget. Include a clean rollout, the broken bookmark, a build waiting for a runner, and an interrupted deployment with an existing receipt. Reserve fresh cases until tuning is over.

Record CPU, memory, concurrency, runner speed, and total tool quotas. Anthropic found that resource limits caused some failures in coding evaluations and that extra compute also produced real gains. Separate missing inputs and infrastructure failures from legitimate waits and rejected work. Otherwise the team might credit a new handoff procedure for time saved by a faster runner. <d-cite key="segato2026infra"></d-cite>

Keep the previous rule available and compare decisions, attempts, cost, and human intervention. If a detailed note helps only at kickoff and recovery, use it there. If independent review catches consequential mistakes on both known and held-out cases, measure the ongoing cost of keeping it.

For a final exercise, give the issue to a lead agent that missed the entire migration. Ask it to reproduce the refresh check, identify what's live, and tell the React team where to start. If it has to ask which hosting configuration went with the green build, we know exactly what to fix in the next handoff.
