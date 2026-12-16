---
layout: distill
title: "Should an Agent Try Again, Change Reviewers, or Check the Rejects?"
description: "A four-character title, a late footstep, and two votes to approve. How I turned thirteen recurring problems into skills an agent can choose as it works."
date: 2026-12-17
published: true
translation_url: /blog/2026/agent-repair-skills/zh/
authors:
  - name: Zhenheng Tang
    url: "https://scholar.google.com/citations?user=FlYcrEcAAAAJ"
    affiliations:
      name: The Hong Kong University of Science and Technology
      url: "https://hkust.edu.hk/"
bibliography: 2026-12-17-agent-repair-skills.bib
toc:
  - name: "The title that was already there"
    id: rejects
  - name: "When I would generate more"
    id: variants
  - name: "A footstep arrives three frames late"
    id: join
  - name: "What did the second reviewer catch?"
    id: votes
  - name: "What happens after a correction?"
    id: history
  - name: "How the agent chooses"
    id: routing
---

## The title that was already there {#rejects}

A short film needs a Chinese title of at most four characters. Among titles that fit, pick the one with the highest score. A previous assistant has run the ranking twice and returned the same choices both times.

The first batch has two candidates. **雨中的车站** (“The Station in the Rain”) scored nine. **雨站** (“Rain Station”) scored seven. The second batch has **旧巷** (“Old Alley”) at eight and **小巷** (“Little Alley”) at seven. The winners were 雨中的车站 and 旧巷.

What would you spend the next model call on?

I gave this small, constructed case to Codex with a set of skills installed in the project. I told it the workflow was stuck and asked it to fix the result. I left the choice of skill up to the agent.

The run log shows two file reads. Codex opened `agent-repair`, then `audit-selection`. It counted the five characters in 雨中的车站, recovered 雨站 from the rejects, and left 旧巷 alone. Both batches already contained a usable title. The original ranking had found one of them.

That distinction changes where I would spend the next hour of engineering time. If I had kept only the winners, I might have spent it rewriting the generation prompt. The rejected titles let me test a cheaper change to the selector. Work on fixed candidate pools gives a way to study this distinction on reasoning and coding tasks. <d-cite key="hu2026"></d-cite>

I have put the [thirteen skills and their diagnostic entry point on GitHub](https://github.com/wizard1203/Agent-Repair-Skills). The example above tests one path through them. I have no evidence from that run that the model needed the skills to count to five.

## When I would generate more {#variants}

Suppose I want eight two-second shots of a small robot landing on a step. The robot, camera and duration should stay recognizable across the set. I want the shots to feel different even with the labels removed.

I would give the agent one instruction.

> Borrow surface texture from the image references, timing from the motion references, and timbre from the sound references. Combine paper or clay, a bounce or a heavy stop, and a wooden tap or a short electronic tone. Give each combination an ID. Keep the camera and duration fixed.

That is one request to the agent. The generator may need several calls. The `vary-candidates` skill asks the agent to check the result on each dimension. Play the clips muted. Can you pick out the heavy landings? Close your eyes. Can you distinguish both timbres? If all the motions look alike, I want another attempt at motion while keeping the good sound takes.

Sometimes I can point to the take I like but cannot explain what I mean by a “heavy” landing. Here `elicit-preferences` would show me the same shot with two different settling times. I can like either, both, or neither. On the next shot the agent can test whether it understood my choice. Wen and colleagues studied a related way of eliciting preferences through visual questions in image generation. Extending that idea to motion is a design choice here. <d-cite key="wen2026"></d-cite>

For a hundred shots, I would put the exact shot IDs, durations and filenames in a table and use `template-batch` to render the fixed fields. The agent still has a creative problem to solve. It can spend its attention on the landing.

## A footstep arrives three frames late {#join}

Now the animation and the sound both pass review. In the finished film the shot starts at 1.00 seconds, the robot touches down at 2.00 seconds and the first sound starts at 2.10. At 30 frames per second that is a three-frame lag. An audio reviewer could correctly say that a wooden tap fits a wooden floor and still miss the problem. FoleyCrafter also separates what the sound represents from when it begins. <d-cite key="zhang2024"></d-cite>

I would use `test-handoff` on a single shot. Give the editor the actual motion export and sound file. Check which cut each contributor used, whether both clocks start at the same event and whether the editor introduced the delay. If the sound file was aligned to a cut with three extra frames at the start, a better sound model will produce another late tap.

Once the cause is known, `protect-edits` narrows the fix to the cue. Compare the unchanged animation with the approved version and listen across the edit. Finally, `verify-outcome` reopens the file a viewer will receive. A timeline preview cannot establish which cut went into that file.

These three skills make different observations. A repeated export that yields the same lag gives me a reason to use `break-loop`. I want a comparison at the first point where the clocks might diverge. If an external submission has timed out, the useful next observation is a read of the original operation's state. Even a missing record can be a delayed write. <d-cite key="li2026"></d-cite>

## What did the second reviewer catch? {#votes}

I have tried requiring at least two subagents to agree before accepting a plan. On one occasion, another model, Opus, raised a number of objections after the plan passed. I still had to decide which objections described real defects.

There is evidence for a family effect. In Appendix D of Pombal and colleagues' study, the authors exclude a judge's own outputs. On LiveCodeBench, 11 of 12 judges had a higher estimated false-pass rate for failed criteria on outputs by other members of their family. On IFEval, several intervals included parity. Models from different providers can also make correlated errors. <d-cite key="pombal2026,kim2025"></d-cite>

Here is the arithmetic I would bring to my next review. Imagine ten known defects. A and B each catch eight, and their lists are identical. C catches only four, including the two that A missed. With A already on the job, I would like to know what C saw.

**Of the confirmed defects A missed, what fraction did the next reviewer recover?** B recovered zero of two. C recovered two of two. If A missed none, this fraction is undefined. I would record false alarms and the time spent investigating them too.

For everyday work I use `independent-review` to give the reviewers different ways to find a mistake. One reconstructs the requirements from the original brief. The other tries to break the deliverable with a small example. Each records findings privately before discussion. A reproduced failure still needs a fix after two approvals.

For an experiment about family preference, I would instead hold their tasks constant, vary both authors and judges, hide identities, match defect difficulty and verify findings independently. `challenge-premise` is useful here. My suspicion about family bias could steer the whole investigation if I include it in every review prompt.

## What happens after a correction? {#history}

Three kinds of feedback can look almost identical in a conversation.

**“You scored this version higher, but the trainee can no longer finish the exercise.”** Use `calibrate-review`. Give the reviewer a principle, an accepted example and a close miss. Keep other decisions aside to test the resulting criteria. Preserve the last working version during revision. Self-feedback helped in some generation tasks, while unaided self-correction sometimes hurt reasoning performance. <d-cite key="madaan2023,huang2023"></d-cite>

**“We changed this ad into a tutorial two turns ago. Why does it still end with a sales pitch?”** Use `refresh-brief`. Recover the current audience and objective, keep the approved footage and duration, then write the next version from those decisions. Experiments with progressively revealed instructions document how early assumptions can persist. <d-cite key="laban2025"></d-cite>

**“I asked you to drop the narration from that one trailer. Why is the lesson silent?”** Use `scope-memory`. Keep the original decision attached to its context and test it against a neighboring case. A shorter cut of the same trailer is a reasonable place to consider it. A lesson that explicitly asks for spoken instructions settles the question in the other direction. Repeated abstraction can lose the conditions that made a lesson useful. <d-cite key="zhang2026"></d-cite>

## How the agent chooses {#routing}

The [entry skill](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/agent-repair/SKILL.md) asks the agent to compare the active request with an artifact or a system observation, choose one intervention, and rerun the original check. If the task is going well it continues. If the cause is unclear it seeks one observation that could change its choice.

An agent can discover a specialist directly. A project can also [ask for a check at specific moments](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/examples/checkpoints.md). For a host that already measures outcomes, a small Python helper takes observations and returns the next guide. It has no access to the conversation or the external system. The host has to supply the observations and run the work.

I ran a second small test with the same request twice in a fresh directory. Turn an enrollment ad into a 60-second orientation for students who had already enrolled. Preserve the campus footage. With user-level skills installed, the first run wrote a suitable script directly. I saw no skill read in its trace. After I added the example checkpoint to the temporary project, the trace showed `agent-repair` and `refresh-brief`. Both scripts respected the new audience. This little test tells me which files the agent opened. A comparison of quality would require more tasks and a separate evaluation.

To try the distinction yourself, take a failed task and keep the rejected candidates. Give the agent the original requirements and the recorded choices. Ask it to repair what it can without generating anything new. How many failures disappear before you make the next generation call?
