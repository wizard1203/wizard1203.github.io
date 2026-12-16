---
layout: distill
title: "13 Common LLM Agent Problems and the Skills That Address Them"
description: "Identify a failure by its symptoms, apply the matching Agent Skill and check the result against the original request."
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
  - name: "01. Repetitive outputs"
    id: vary-candidates
  - name: "02. Misleading scores"
    id: calibrate-review
  - name: "03. Shared blind spots"
    id: independent-review
  - name: "04. Unclear preferences"
    id: elicit-preferences
  - name: "05. Leading questions"
    id: challenge-premise
  - name: "06. Selection errors"
    id: audit-selection
  - name: "07. Batch inconsistency"
    id: template-batch
  - name: "08. Unwanted changes"
    id: protect-edits
  - name: "09. Broken handoffs"
    id: test-handoff
  - name: "10. Stale requirements"
    id: refresh-brief
  - name: "11. Stalled retries"
    id: break-loop
  - name: "12. Unverified completion"
    id: verify-outcome
  - name: "13. Overgeneralized memory"
    id: scope-memory
---

## 01. Generated alternatives look alike {#vary-candidates}

An agent can return ten proposals with different wording, colors or labels while exploring only one underlying idea.

**Skill** [`vary-candidates`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/vary-candidates/SKILL.md)

Separate shared constraints from dimensions that should vary. Give each reference a job. For an asset set, keep the character and camera fixed, take texture from image references, timing from motion references and timbre from sound references. Two choices per dimension yield eight combinations in one request, even if the tools need several calls.

**How to check** Hide labels and compare one dimension at a time. Can you distinguish the motions with the sound muted? Can you distinguish the timbres without looking? Revise only the dimension that collapsed.

## 02. Review scores rise while quality falls {#calibrate-review}

An agent that repeatedly revises against the same weak rubric can get better at satisfying the rubric while missing the goal. Self-feedback helped in some generation tasks, but unaided self-correction sometimes reduced reasoning accuracy. <d-cite key="madaan2023,huang2023"></d-cite>

**Skill** [`calibrate-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/calibrate-review/SKILL.md)

Calibrate the reviewer first. Users can write criteria, supply accepted and rejected examples, or give principles that the agent turns into observable checks. Keep inferred preferences separate from explicit requirements. Preserve the best verified draft and change the most consequential supported issue first.

**How to check** Set aside examples when developing the rubric. Compare the reviewer’s predictions with those held-out decisions. If blind preferences or task tests favor the older draft, keep it and revise the rubric.

## 03. Several reviewers miss the same defect {#independent-review}

Reviewers may rely on the same flawed summary or favor outputs from their own model family. Even models from different providers can make correlated errors. <d-cite key="pombal2026,kim2025"></d-cite>

**Skill** [`independent-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/independent-review/SKILL.md)

Give each reviewer the original request and the same artifact in a separate context. Hide authorship and previous judgments where feasible. Ask one reviewer to reconstruct the requirements and another to find a minimal counterexample. Consider a different model family when available. Merge duplicate findings and verify disputed claims against primary evidence.

**How to check** Of the confirmed defects the first reviewer missed, how many did the second catch? Count false alarms and investigation time too. If the first missed none, that fraction is undefined. A reproducible blocker still needs a fix and a retest after a unanimous vote.

## 04. Users can recognize quality but struggle to describe it {#elicit-preferences}

Words like “cinematic” or “professional” leave several plausible directions open. Asking for more adjectives often leaves the same decision unresolved.

**Skill** [`elicit-preferences`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/elicit-preferences/SKILL.md)

Turn the most consequential ambiguity into a small comparison. Change one feature at a time. For audio, play the same line at matched loudness with two levels of reverb. Allow either, both or neither. Visual questions have also been studied as a way to clarify intent in image generation. <d-cite key="wen2026"></d-cite>

**How to check** Predict the user’s choice on fresh material before presenting the samples in a different order. Narrow the inferred preference if it fails to transfer.

## 05. The agent echoes a preferred conclusion {#challenge-premise}

When the question already contains an expected answer, an agent can gather only supporting evidence and miss equally plausible explanations.

**Skill** [`challenge-premise`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/challenge-premise/SKILL.md)

Keep the goal, budget and constraints. Restate the factual question neutrally and identify evidence that would weaken each competing explanation. For example, a comparison of agent teams with a single agent should include repeated solo attempts under the same total budget.

**How to check** In separate sessions, reverse only the stated belief. If the factual conclusion flips, trace each claim to the evidence. Honor explicit choices about taste or direction.

## 06. Good candidates are generated and then rejected {#audit-selection}

The final winner tells you little about the quality of the entire pool. Holding candidates fixed lets you measure how much the selector missed. <d-cite key="hu2026"></d-cite>

**Skill** [`audit-selection`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/audit-selection/SKILL.md)

Save candidates, selected IDs and rejection reasons. Check every mandatory constraint and classify each item as eligible, ineligible or unresolved. Rank only eligible items by preference. Recover usable options from the pool before generating more.

**How to check** Measure how often the pool contained a valid option and how often selection succeeded in those pools. If eight of ten tasks had valid options and five winners qualified, coverage was 8/10 and conditional selection success was 5/8. Three failures can be repaired by reranking.

## 07. Fixed values drift across a batch {#template-batch}

When an agent generates posters, reports or experiment configurations one at a time, dates, units, identifiers and even field meanings can drift.

**Skill** [`template-batch`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/template-batch/SKILL.md)

Bind exact fields to source records with stable IDs. Use a template, formula or script to repeat the fixed operations. Reserve generation for the creative parts. Test unusually long values, missing data and duplicate IDs before expanding the batch.

**How to check** Change one input record. Confirm that its output and any legitimate dependents update while unrelated items stay intact. Inspect exported values for missing, shifted or clipped content.

## 08. A local edit breaks previously accepted work {#protect-edits}

A request to leave everything else alone still leaves the editing range unspecified. Whole-artifact regeneration can change composition, timing or established software behavior.

**Skill** [`protect-edits`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/protect-edits/SKILL.md)

Preserve a recoverable baseline. Translate the requested scope into a mask, joint selection, time interval, paragraph range or code patch. If the tool regenerates everything, try merging just the changed portion. Disclose what cannot be locked.

**How to check** Inspect the target, both edges of the change and protected areas. For motion, play through the transition and compare untouched joint tracks. For software, rerun regression tests for existing behavior.

## 09. Components pass individually and fail together {#test-handoff}

Agents may disagree on versions, units, time origins or the meaning of a field. A sound can fit the action perfectly and still arrive late. <d-cite key="zhang2024"></d-cite>

**Skill** [`test-handoff`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/test-handoff/SKILL.md)

Choose a small sample likely to reveal a compatibility problem. Have the actual downstream tool consume the upstream artifact through the final delivery path. Locate the first divergence and agree on shared versions, identifiers, units and tolerances.

**How to check** Rerun the same sample. A 0.10-second gap between contact and sound onset is three frames at 30 frames per second. Check the finished output against the project’s tolerance before scaling up.

## 10. A superseded instruction keeps shaping the work {#refresh-brief}

As users reveal requirements gradually, assumptions from earlier turns can keep influencing later answers. <d-cite key="laban2025"></d-cite>

**Skill** [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md)

Reconstruct a short task brief from the user’s decisions. Include the active goal, constraints still in force, approved artifact versions and open questions. Keep withdrawn instructions and unconfirmed guesses separate. Use a fresh session if the previous plan continues to interfere.

**How to check** Produce the next deliverable from the new brief. Check that the obsolete goal disappeared and that unchanged language, duration or interface constraints survived.

## 11. Repeated attempts produce no new evidence {#break-loop}

A different search phrase, a rewritten prompt or another execution of the same command may repeat a test the agent has already performed.

**Skill** [`break-loop`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/break-loop/SKILL.md)

Record what changed and which explanation became less likely. When progress stops, choose a test whose outcomes lead to different next actions. Monitor jobs that are still progressing. If an external submission times out, inspect the original operation through a read-only path before considering another submission. <d-cite key="li2026"></d-cite>

**How to check** State how each possible result would change the next step. If no useful check remains, identify the missing evidence and continue unaffected work.

## 12. A successful tool call hides an unusable result {#verify-outcome}

An export may complete and still produce an old version, a video with a silent audio track or a package missing a dependency.

**Skill** [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)

Start at the recipient’s actual file, URL or package. Confirm its identity and version, then exercise the most important user action. Prefer read-only checks of external state. Mark inaccessible properties as unverified.

**How to check** Test the check itself with a known-good example and a deliberately flawed local copy. If a silent file also passes, improve the check. Playing the opening and closing proves only what happened at those points.

## 13. One correction becomes a rule for unrelated tasks {#scope-memory}

Repeatedly summarizing past experience can erase the conditions that made earlier advice useful. A change requested for one version may then spread to unrelated work. <d-cite key="zhang2026"></d-cite>

**Skill** [`scope-memory`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/scope-memory/SKILL.md)

Keep the original feedback, its scope and the version it referred to. Distinguish a one-off decision, a project convention and an explicit long-term preference. Pair each inference with a closely related case where it would be wrong. Persistent memory changes require authorization.

**How to check** Try a matching task, a task with an explicit contrary requirement and a new task with insufficient information. The agent should reuse the lesson, follow the new instruction and preserve uncertainty, respectively.

---

**Automatic selection** When symptoms overlap, [`agent-repair`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/agent-repair/SKILL.md) compares the current request with the observed result, selects one intervention and repeats the original check. It gathers evidence when the cause is unclear and leaves healthy work alone. Invocation depends on the host and model. Projects can also add [explicit checkpoints](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/examples/checkpoints.md).

[Open-source repository](https://github.com/wizard1203/Agent-Repair-Skills) · [Installation](https://github.com/wizard1203/Agent-Repair-Skills#try-it) · [Research notes](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/docs/research.md)
