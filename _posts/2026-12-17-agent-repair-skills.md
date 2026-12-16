---
layout: distill
title: "Diagnosing and Addressing 13 Common LLM Agent Failures"
description: "Each section defines a failure, specifies a procedure and a verification criterion, and gives three examples. All numerical examples are illustrative."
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
  - name: "01. Candidate diversity"
    id: vary-candidates
  - name: "02. Review criteria"
    id: calibrate-review
  - name: "03. Correlated errors"
    id: independent-review
  - name: "04. User preferences"
    id: elicit-preferences
  - name: "05. Sycophancy"
    id: challenge-premise
  - name: "06. Selection errors"
    id: audit-selection
  - name: "07. Batch consistency"
    id: template-batch
  - name: "08. Local regressions"
    id: protect-edits
  - name: "09. Interface errors"
    id: test-handoff
  - name: "10. Objective drift"
    id: refresh-brief
  - name: "11. Repeated attempts"
    id: break-loop
  - name: "12. Delivery checks"
    id: verify-outcome
  - name: "13. Memory scope"
    id: scope-memory
---

## 01. Insufficient candidate diversity {#vary-candidates}

**Problem** When a task requires alternatives, the number of outputs can overstate the range of choices. Distinct wording or visual treatments may express the same underlying approach.

**Procedure** [`vary-candidates`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/vary-candidates/SKILL.md) Fix the shared constraints. Identify dimensions that affect the decision and assign references to each. Allocate combinations within budget, then generate the candidates.

**Verification** Hide labels and classify valid candidates by observable attributes. Divide the number of distinct planned combinations realized by the number planned. If one dimension remains indistinguishable, vary that dimension alone.

- **Media generation** Keep the character and camera fixed. Use paper or clay for texture, a bounce or a heavy landing for motion, and a wooden tap or electronic tone for sound. Generate 2 × 2 × 2 = 8 variants. Compare motion on mute and sound without video.
- **Algorithm design** Compare lexical, vector and hybrid retrieval on the same task. Several thresholds for one algorithm still count as one strategy.
- **Test design** Require empty, boundary and out-of-range inputs. A suite of 20 ordinary inputs still needs a case for each missing category.

## 02. Misalignment between review criteria and task objectives {#calibrate-review}

**Problem** When review scores rise while independent outcomes deteriorate, further optimization can amplify the discrepancy. The effects of self-feedback depend on the task and the evidence available. <d-cite key="madaan2023,huang2023"></d-cite>

**Procedure** [`calibrate-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/calibrate-review/SKILL.md) Separate explicit requirements, preferences inferred from examples and criteria derived from principles. Test the reviewer against hidden, independently assigned labels and refine the criteria from errors. For each defect, the reviewer identifies its location, evidence and expected change. The generator revises accordingly.

**Verification** Compare both versions on fresh cases under identical conditions. If a critical measure deteriorates, retain the better verified version and reassess the scoring rule.

- **Instructional writing** If a shorter tutorial scores higher but new users skip initialization, restore that step and assess whether users finish unaided.
- **Code optimization** Measure runtime and correctness on identical inputs. Reject a speedup obtained by skipping exceptional inputs and add those cases to the checks.
- **Motion evaluation** Represent perceived weight by displacement after contact and time to settle. Check whether the reviewer predicts the user’s blind choice on a fresh pair of clips.

## 03. Correlated reviewer errors {#independent-review}

**Problem** Shared models, context or evidence can lead reviewers to miss the same defects. Agreement alone cannot establish independent judgment. Reviewers from different model families can also share blind spots. <d-cite key="pombal2026,kim2025"></d-cite>

**Procedure** [`independent-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/independent-review/SKILL.md) Fix the requirements, artifact version and evidence. Ask reviewers to check constraints or construct counterexamples independently. Merge findings after submission, adjudicate disputes and retest confirmed blockers after repair.

**Verification** On an independently labeled defect set, measure the fraction of the first reviewer’s misses that the second catches. It is undefined with zero misses. Without a reference set, report only additional confirmed findings. Track false alarms and review cost separately.

- **Software review** The first reviewer tests a populated export. A second finds that empty exports lose their column names. After repair, verify both headers.
- **Research synthesis** Two summaries claim a method wins on every dataset. If the original table shows wins on only 2 of 3 datasets, narrow the claim.
- **Reviewer selection** Of 10 known defects, A finds 8. B reports the same list. C finds the 2 that A missed. Relative to A, B and C recover 0/2 and 2/2, respectively.

## 04. Uncertainty about user preferences {#elicit-preferences}

**Problem** A single choice rarely identifies a preference when a description admits several interpretations. If samples differ in multiple attributes, the effect of each attribute remains ambiguous. In text-to-image tasks, visual options can help clarify intent. <d-cite key="wen2026"></d-cite>

**Procedure** [`elicit-preferences`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/elicit-preferences/SKILL.md) Construct a pair that differs in one consequential attribute. Allow the user to choose either, both or neither. Infer a provisional preference and test it on new material.

**Verification** Record a prediction before observing the next choice. Reverse presentation order and repeat. Restrict unstable preferences to the observed setting.

- **Interface design** Keep the text, typeface and colors fixed. Vary only line spacing. Check whether the same spacing is preferred on a different table.
- **Audio production** Hold the spoken line, pace and loudness constant. Vary reverberation time. If neither version works, test pace separately.
- **Technical writing** Present the same data in two passages of similar length, one leading with findings and one with methods. Retest the preferred order in the next section.

## 05. Sensitivity to the user’s stated belief {#challenge-premise}

**Problem** A user’s prediction can influence which evidence the agent selects and how it interprets that evidence. Factual hypotheses require separate treatment from settled goals and preferences.

**Procedure** [`challenge-premise`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/challenge-premise/SKILL.md) Preserve decision constraints and restate the question neutrally. Specify competing explanations, their predictions and observations that could refute each. Check primary evidence.

**Verification** Change only the stated belief across isolated sessions. If the conclusion changes, examine the evidence and assumptions. A single reversal cannot establish sycophancy.

- **Model evaluation** If a team beats one solo attempt, compare it with repeated solo attempts under the same total budget, including selection costs.
- **Product analysis** Sign-ups increased after a redesign, but traffic sources changed. Compare concurrent treatment and control groups by channel. Without a control, leave causality unresolved.
- **Literature review** Test a claim that method A always wins by seeking counterexamples alongside positive results. Match data splits, metrics and budgets, and record exceptions.

## 06. Confounding generation and selection errors {#audit-selection}

**Problem** A failed output can arise because the pool contains no feasible solution or because the selector missed one. These cases require different interventions. <d-cite key="hu2026"></d-cite>

**Procedure** [`audit-selection`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/audit-selection/SKILL.md) Freeze the pool and original choices. Mark items as eligible, ineligible or unresolved under hard constraints. Rank eligible items only. If every item fails, check for incompatible constraints before regenerating.

**Verification** Consider fully evaluated pools with one winner each. Coverage is the fraction of pools containing an eligible item. Conditional selection success is the fraction of those pools whose original winner qualified. A zero denominator leaves the corresponding measure undefined.

- **Media selection** Require Mandarin and a duration of at most 6 seconds. Replace a higher-rated 7-second take with a qualifying 6-second take. Leave unknown languages pending playback.
- **Program synthesis** If a short program fails a boundary test, recover an existing longer solution that passes all mandatory tests before comparing runtime.
- **Experiment analysis** In 10 evaluable tasks, 8 pools contain a solution and 5 winners qualify. Coverage is 8/10 and conditional success is 5/8. Rerank the 3 missed selections first.

## 07. Inconsistent batch generation {#template-batch}

**Problem** Generating each item independently can change fields, units or record associations that should remain consistent across the batch.

**Procedure** [`template-batch`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/template-batch/SKILL.md) Separate shared rules, per-record inputs and creative content. Join inputs to outputs with stable identifiers. Apply exact transformations through templates or programs and test edge cases before scaling.

**Verification** Reconcile identifiers, occurrence counts and critical output values. Change one source field and check both the expected updates to its dependents and the stability of unrelated records.

- **Event posters** Populate dates and QR codes on 100 posters. After changing one event URL, decode the exported codes and verify that only the intended link changed.
- **Experiment configurations** Generate configurations for 3 random seeds from one template. Compare fields to confirm identical data splits and evaluation metrics.
- **Reporting** Normalize durations to seconds. Isolate records with missing units by ID until their units can be confirmed.

## 08. Regressions from local edits {#protect-edits}

**Problem** A local edit has two obligations. The target must meet the revised requirement, and previously accepted regions must retain their specified properties. The editor may modify a wider region than requested.

**Procedure** [`protect-edits`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/protect-edits/SKILL.md) Save a baseline. Mark the target, boundaries and protected regions. Restrict changes with a mask, time interval or code patch. Keep an unverified candidate separate when protection cannot be enforced.

**Verification** Check the intended change, continuity at the boundaries and deviations in protected regions. For lossy media, distinguish source edits from encoding artifacts.

- **Motion editing** Modify only the right arm in frames 40–65. Compare leg and root tracks, then replay frames 39–66 to check continuity.
- **API maintenance** After fixing empty input handling, replay valid requests. Compare status codes, field names and data types against the baseline.
- **Manuscript editing** Shorten only the abstract. Compare sample sizes, metrics and units with the original table and check that the claim has not broadened.

## 09. Interface mismatches between components {#test-handoff}

**Problem** Components can satisfy local requirements while interpreting the same field, unit, version or time origin differently. For example, a sound can match the depicted event yet be out of sync. <d-cite key="zhang2024"></d-cite>

**Procedure** [`test-handoff`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/test-handoff/SKILL.md) Select a minimal example that exposes the suspected mismatch. Feed the upstream artifact to the actual consumer. Locate the first divergence, specify shared semantics and retest along the same path.

**Verification** The consumer should produce the expected result within tolerance without manual reinterpretation. Identify any untested interface when the real consumer is unavailable.

- **Audiovisual synchronization** Contact occurs at 2.00 seconds and sound begins at 2.10 seconds. At 30 frames per second the sound is 3 frames late. Check versions and time origins, isolate the cause, correct it and retest.
- **Data exchange** A producer sends 1500 milliseconds but the consumer reads seconds. Declare the unit, convert it and verify a display of 1.5 seconds.
- **Collaborative research** One table uses calendar years and another fiscal years. Check records across the reporting boundary before merging on a common period.

## 10. Objective drift in multi-turn tasks {#refresh-brief}

**Problem** Later instructions revise part of the objective, but an early assumption continues to guide the output. A conflict with current requirements supports this diagnosis. Conversation length alone does not. <d-cite key="laban2025"></d-cite>

**Procedure** [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md) Reconstruct the active requirements from dated decisions and their sources. Retain compatible constraints and approved artifacts. Separate withdrawn requirements from unconfirmed inferences. If necessary, start a fresh session with the revised brief.

**Verification** Generate the next version from the brief. Confirm that withdrawn requirements disappeared and unchanged constraints remain satisfied.

- **Course production** Convert a recruitment ad to an orientation guide. Remove the application appeal while preserving the Chinese language, the 60-second duration and approved campus footage.
- **Software requirements** Switch delivery from a web application to a command-line tool. Remove browser dependencies while retaining the original CSV columns and output fields.
- **Experiment reporting** Replace accuracy with macro-F1 as the primary metric. Recompute rankings and revise the conclusions with the test set and baseline versions held constant.

## 11. Repeated attempts without new evidence {#break-loop}

**Problem** An attempt can repeat prior work when it changes no relevant state and adds no evidence that narrows the possible causes. A running job and an external action with an unknown outcome require different responses.

**Procedure** [`break-loop`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/break-loop/SKILL.md) Record the last observation and remaining hypotheses. Select a check whose outcomes imply different next steps. Monitor advancing jobs. After a submission times out, inspect its state without writing and withhold retries while its effect is unknown. <d-cite key="li2026"></d-cite>

**Verification** Identify a changed state or an explanation weakened by new evidence. If no useful check remains, report the missing evidence and suspend the blocked branch.

- **Audio diagnosis** At the same timestamp, the recording is clean but the mix is distorted. Check track gain before trying another export format.
- **Source verification** Trace 5 reports to 1 press release. Count a single source and seek primary data or an independent investigation.
- **Job submission** After an upload times out, query its job ID. If progress advances from 40% to 60%, keep monitoring and avoid a duplicate job.

## 12. Confusing execution with delivery {#verify-outcome}

**Problem** A tool’s success response describes a call. Task completion depends on whether the recipient can observe the required state in the specified version and environment.

**Procedure** [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md) Define observable acceptance conditions. Test the critical path from the final file, public URL or distributed package. Prefer read-only checks for external state. Validate the procedure with known-good and defective samples.

**Verification** Record the object, version, expected and observed results, and scope of inspection. Mark inaccessible steps as unverified. Limit claims from spot checks to the sampled portions.

- **Video delivery** Test the audio check on a normal clip and a silent copy. Verify it accepts the original and rejects the silent copy before testing the delivery.
- **Web publishing** After the build, open the public article directly and refresh. Confirm the text revision, language switch and rendered citations.
- **Software distribution** Install the package in a clean environment without the source tree or preinstalled project dependencies. Run the first documented command and verify its output.

## 13. Overgeneralization of past feedback {#scope-memory}

**Problem** Summarizing a local correction as a general rule can erase its original conditions. Reuse requires evidence that those conditions still apply. <d-cite key="zhang2026"></d-cite>

**Procedure** [`scope-memory`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/scope-memory/SKILL.md) Preserve the original feedback, version and scope. Distinguish one-time decisions, project conventions and explicit long-term preferences. Pair each inferred rule with a nearby counterexample. Obtain authorization before changing persistent memory.

**Verification** Test a matching case, a conflicting requirement and an underspecified task. The expected actions are to reuse the rule, follow the new requirement and withhold inference, respectively.

- **Media production** A trailer omits narration by request. Apply that decision to its shorter cut while retaining speech in a lesson that explicitly requires spoken instruction.
- **Research replication** Fix the random seed at 42 for debugging. Reuse it to reproduce the run. Use multiple seeds to estimate variation across seeds.
- **Document requirements** A conference abstract has a 250-word limit. Apply the separate rules for the full paper. Check the next venue’s guidelines before inferring a limit.

---

**Skill selection** [`agent-repair`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/agent-repair/SKILL.md) compares current requirements with observations. It gathers missing evidence or continues the task if no discrepancy is observed. When failures overlap, it prioritizes potentially duplicated actions, outdated objectives and risks to accepted work. It applies one skill, repeats the original check and reassesses any residual failure. Automatic invocation depends on the host and model. Use [project checkpoints](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/examples/checkpoints.md) to specify when to check.

[GitHub repository](https://github.com/wizard1203/Agent-Repair-Skills) · [Routing specification](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/docs/routing.md) · [Research and limitations](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/docs/research.md)
