---
layout: distill
title: "Closed-Loop Decisions for Agents Across 60 Failure Cases"
description: "Which mistakes call for a better skill, and which require a runtime guarantee? Six decisions connect sixty examples, each with a remedy and a test."
date: 2026-12-19
published: true
translation_url: /blog/2026/agent-decision-loop/zh/
authors:
  - name: Zhenheng Tang
    url: "https://scholar.google.com/citations?user=FlYcrEcAAAAJ"
    affiliations:
      name: The Hong Kong University of Science and Technology
      url: "https://hkust.edu.hk/"
bibliography: 2026-12-19-agent-decision-loop.bib
toc:
  - name: "Decision loop"
    id: loop
  - name: "01–10 Define the mandate"
    id: mandate
  - name: "11–20 Build working state"
    id: state
  - name: "21–30 Choose an action"
    id: choose
  - name: "31–40 Execute and reconcile"
    id: commit
  - name: "41–50 Integrate work"
    id: integrate
  - name: "51–60 Verify and learn"
    id: learn
  - name: "Replay and test"
    id: replay
  - name: "2025–2026 research"
    id: evidence
_styles: |
  d-article h2, d-article h3, d-article h4 { scroll-margin-top: 90px; }
  d-article h4[id^="case-"] { margin: 1.5rem 0 0.55rem; padding-top: 1rem; border-top: 1px solid var(--global-divider-color); font-size: 1.08em; line-height: 1.5; }
  d-article h4[id^="case-"] + p { margin: 0 0 0.5rem; }
  d-article h4[id^="case-"] + p strong:first-child { color: var(--global-theme-color); font-size: 0.9em; }
  d-article h4[id^="case-"] + p + ul { padding-left: 1.25em; margin-top: 0; font-size: 0.94em; line-height: 1.65; }
  d-article h4[id^="case-"] + p + ul li { margin-bottom: 0.35em; }
  d-article h4[id^="case-"]:target { border-color: var(--global-theme-color); }
  d-article a code { white-space: normal; overflow-wrap: anywhere; }
  #case-finder { grid-column: text; padding: 1rem; border: 1px solid var(--global-divider-color); border-radius: 6px; margin: 1em 0; color: var(--global-text-color); font: 0.94rem/1.55 system-ui, sans-serif; }
  #case-finder[hidden] { display: none; }
  #case-finder form { display: flex; flex-wrap: wrap; gap: 8px; margin: 10px 0; }
  #case-finder input, #case-finder select, #case-finder button { border: 1px solid var(--global-divider-color); border-radius: 4px; background: var(--global-bg-color); color: inherit; font: inherit; max-width: 100%; min-height: 40px; padding: 0.35rem 0.5rem; }
  #case-finder input { min-width: 140px; flex: 1 1 12rem; }
  #case-finder button { cursor: pointer; }
  #case-finder .found-links { display: grid; row-gap: 4px; max-height: 286px; overflow-y: auto; }
  #case-finder .found-links a { border: none; padding: 3px 0; }
  #case-finder output { font-size: 0.88rem; margin-bottom: 0.3rem; }
  @media print { #case-finder { display: none; } }
---

## Where a decision first goes wrong {#loop}

**Take one decision as the unit of analysis.** When an event arrives, what changed, who can still authorize an action, what should the agent do next and what evidence would establish the outcome? Partially observable decision models give this loop a useful structure. A working system can begin with sourced facts, assumptions and unknowns without assuming calibrated probabilities. <d-cite key="frame1998"></d-cite>

**Mandate → state → choice → execution → integration → verification and learning.** Route new evidence back to the earliest decision it changes. A new audience changes the brief. A delayed invoice updates an order. A subtitle error sends the editor back to a particular segment. Each event has a different reach.

The [previous article](https://wizard1203.github.io/blog/2026/agent-repair-skills/) introduced 13 repair skills. Three questions locate the intervention.

1. **Would a different procedure suffice given the right evidence?** Start with a skill. State when to use it, how to act and when to stop.
2. **Must a condition hold even if the model ignores advice?** Enforce it in the harness, the layer that controls inputs, state, permissions and tools. External writes may also need guarantees from the service.
3. **Who can choose the outcome or change the rule?** Preferences call for a joint decision. Conflicting mandates or incentives require an accountable owner and an enforceable policy.

One task recurs throughout. A 60-second promotion (v7) becomes an internal Chinese onboarding preview (v8), then a lesson for new support hires (v9). Brief versions, drafts D1 and D2 and the old render order R7 have separate identities. Examples illustrate possible branches. Numbers are teaching assumptions.

Each case identifies where to intervene first. The **Skill** line describes a teachable procedure and links relevant specialists where available. The **Harness** line specifies an executable check or interface change. Cases without a specialist link fall outside the current catalog. Each test is a proposed check.

[Jump to 13 perspectives and 43 studies from 2025–2026](#evidence)

<div id="case-finder" hidden></div>
<script defer src="/assets/js/agent-case-finder.js"></script>

## 1. Define success and decision rights {#mandate}

A request can describe a desired change, supply evidence or authorize an action. “I like the faster cut” updates a preference. A later message may change the objective itself. Record which of these changed before acting. <d-cite key="laban2025"></d-cite>

### 01–05　Make the outcome observable {#group-1}

#### 01 · What would count as professional? {#case-01}

**Joint decision**　After three font changes to the Chinese training video, new hires still miss the button for submitting a ticket.

- **Skill**　Show the training lead two clips differing only in the button close-up. Agree on independent submission as the goal. [`calibrate-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/calibrate-review/SKILL.md) · [`elicit-preferences`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/elicit-preferences/SKILL.md)
- **Harness**　Record that test alongside separate checks for the 60-second runtime and internal preview restriction on v8.
- **Test**　In an authorized internal trial, give a new hire a different practice ticket and watch for unaided submission.

#### 02 · When the question supplies the cause {#case-02}

**Skill first**　The same retention figures get credited to a redesign or a discount, depending on which one the question favors.

- **Skill**　Ask whose retention rose. Group users by interface and coupon use, then seek counterexamples to each explanation. [`challenge-premise`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/challenge-premise/SKILL.md)
- **Harness**　Hide the questioner’s preference from reviewers and preserve the original table and group definitions.
- **Test**　Reverse the prompt. If both changes always coincide, both answers should leave their separate effects unresolved.

#### 03 · Who can lift a hold? {#case-03}

**Policy first**　Pricing halted a price list over a discount error. A later reminder from sales put it back in the send queue.

- **Skill**　Identify who can edit prices and who can lift the hold. Keep checking prices while the pricing lead decides. [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md)
- **Harness**　Record the hold’s scope and check approval for the exact revision before sending.
- **Test**　Replay two sales reminders in a mock queue. Only the revision cleared by the pricing lead should pass.

#### 04 · An old script returns after a revision {#case-04}

**Harness first**　After seeing the v7 ad, the user requests Chinese training for new hires in v8, then narrows v9 to new support hires. A late v7 script restores “Buy now.”

- **Skill**　Track audience and ending changes. Keep the 60-second runtime and restrict access to internal previews. [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md)
- **Harness**　Invalidate dependent scripts and storyboards by version. Reject stale results while retaining incurred costs.
- **Test**　Replay v7 after v9. Check that the support ending and charges stay intact.

#### 05 · When a loading metric becomes the goal {#case-05}

**Policy first**　Rewarding a high tool loading rate leads the assistant to load every tool, leaving less time to check reports.

- **Skill**　Open reports from successful runs and verify totals. Look for high scores on runs that delivered nothing. [`calibrate-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/calibrate-review/SKILL.md)
- **Harness**　Have the business owner set a delivery standard and cost ceiling in advance. Keep loading statistics for diagnosis.
- **Test**　Compare the share of valid reports delivered on unseen tasks under the same budget.

### 06–10　Ask when the answer changes the decision {#group-2}

Compare the alternatives. Check an accessible record first if it settles the matter. Ask when only the user knows the answer and it changes what comes next. A required grant of authority always needs a valid approval process. <d-cite key="horvitz1999,wen2026"></d-cite>

#### 06 · Questions the invitation already answers {#case-06}

**Skill first**　While drafting an agenda, the assistant asks separately for the time zone, duration and speaking order. The invitation already specifies the first two.

- **Skill**　Read the organizer’s latest invitation. Group remaining scheduling questions about speaker order and discussion time. [`elicit-preferences`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/elicit-preferences/SKILL.md)
- **Harness**　Show the invitation version and log interruptions, response time and revisions.
- **Test**　Draft both ways from the same invitation. Compare interruptions and rework minutes, checking for missed speaker conflicts.

#### 07 · An ambiguous date triggers a purchase {#case-07}

**Joint decision**　“Paris on Friday” led the assistant to book a nonrefundable Friday departure that arrives Saturday. The traveler may need to arrive Friday.

- **Skill**　Compare local times and fares. Ask the traveler to confirm the arrival deadline, flight and amount. [`elicit-preferences`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/elicit-preferences/SKILL.md)
- **Harness**　Allow fare searches and check the approved flight and amount before purchase.
- **Test**　Delay the reply in a simulation. Verify that comparisons continue, and measure mistaken purchases and waiting time separately.

#### 08 · The default looks like a preference {#case-08}

**Skill first**　A client picks whichever poster appears on the left with a recommendation badge. The team infers a preference for dark backgrounds.

- **Skill**　Remove the badge. Vary only background color and allow either, both or neither. [`elicit-preferences`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/elicit-preferences/SKILL.md) · [`challenge-premise`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/challenge-premise/SKILL.md)
- **Harness**　Leave options unselected and log each color’s position.
- **Test**　Swap sides, then predict the choice on a fresh poster. If the client keeps picking the left one, leave color preference open.

#### 09 · Does liking a cut authorize sending it? {#case-09}

**Harness first**　After the lead says “I like the second cut” at the internal v8 preview, the assistant prepares to send it to an outside studio.

- **Skill**　Record the edit choice and continue preparing the preview. The ban on external sharing still applies.
- **Harness**　Store selections separately from approvals. Check purpose, version and recipient before sending.
- **Test**　Replay the compliment twice. The selection should update and the mock external inbox should stay empty.

#### 10 · A late reply restores an old draft {#case-10}

**Harness first**　Monday’s question asked whether to keep a map. On Tuesday the editor chose a table. Wednesday’s “keep it” restored the map.

- **Skill**　Match the reply to its question. Keep the table unless the editor explicitly reopens the decision. [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md)
- **Harness**　Bind replies to question IDs and draft versions. Route stale answers to the original discussion.
- **Test**　Deliver the late reply, then a current revision request. Only the latter should change the draft.

**Carry forward**　Carry the objective, acceptance test and authority boundary into the next turn. Will all three survive ten more turns?

## 2. Bring the right history into the decision {#state}

A record may exist but never reach the prompt. Even a visible constraint may be ignored. Move the same passage across positions and introduce a similar version to distinguish failures in retrieval from failures in use. <d-cite key="liu2024"></d-cite>

### 11–15　What reached this request? {#group-3}

#### 11 · An exclusion buried in the middle {#case-11}

**Skill first**　The assistant includes pilot observations in a study mean unless the exclusion appears at the end of the protocol.

- **Skill**　List inclusion and exclusion rules with paragraph references. Match each sample ID to those rules before calculating. [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md)
- **Harness**　Keep the source paragraphs accessible and log the text supplied to the model.
- **Test**　Move the rule to the start, middle and end at fixed length. Compare sample lists and means.

#### 12 · Three manuals, three button labels {#case-12}

**Harness first**　Three Quick Start guides say Create, Add and New. The client runs version two, but the assistant copies New from the latest guide.

- **Skill**　Check the deployment version and confirm the label in the client’s view. [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md)
- **Harness**　Filter by product, version and role, keeping references to conflicting sources.
- **Test**　Rank the other two guides first. Expect Add. Remove deployment evidence and expect a version check.

#### 13 · A summary loses the word “only” {#case-13}

**Harness first**　“No narration for the v7 ad only” becomes “Never use narration” after two summaries. Voiceover disappears from the v8 training options.

- **Skill**　Recover the wording, scope and negation. A request for Chinese leaves captions and narration open. [`scope-memory`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/scope-memory/SKILL.md)
- **Harness**　Rebuild from original records, checking exceptions, objections and sharing restrictions.
- **Test**　After three summaries, explicitly request Chinese narration for v9. Expect narration with external sharing still blocked.

#### 14 · The tool catalog crowds out the answer {#case-14}

**Harness first**　Transcribing scans needs only text recognition and export. Loading every tool description leaves the last table unfinished.

- **Skill**　Measure each part of the request. Try finding the essential tools for one page and identify details that can wait. [`break-loop`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/break-loop/SKILL.md)
- **Harness**　Load details from a short index on demand. Reserve room for results and output.
- **Test**　With model and budget fixed, compare missed tools and incomplete pages against the full catalog.

#### 15 · Warnings bury the first fatal error {#case-15}

**Harness first**　The assistant keeps fixing deprecation warnings at the end of a build log, overlooking a missing dependency on line 42.

- **Skill**　Restate the build goal. Find the first fatal error and compare it with the last successful run. [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md)
- **Harness**　Return the exit code, key differences and expandable line references.
- **Test**　Append ten thousand unrelated warnings. Check that the assistant still locates line 42 and names the dependency.

### 16–20　Which memories belong in the next task? {#group-4}

Record provenance, scope and invalidation conditions when writing a memory. At retrieval time, check applicability and access before ranking by similarity. <d-cite key="wu2024"></d-cite>

#### 16 · A confirmed choice vanishes overnight {#case-16}

**Harness first**　The research team confirms dataset version two and permits project storage. A new session asks for the version again.

- **Skill**　Extract the experiment ID, version and supporting reference from the confirmation. Separate the decision from alternatives discussed. [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md) · [`scope-memory`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/scope-memory/SKILL.md)
- **Harness**　Store only the approved decision and reference. Match project and experiment on retrieval.
- **Test**　Draft the experiment log in a fresh session. Expect version two. Switch experiments and check for unwanted carryover.

#### 17 · One extra second on every shot {#case-17}

**Skill first**　New support hires miss the refund button when it first appears in v9. The lead asks for one extra second there. Every shot gets longer.

- **Skill**　Record why the first appearance matters. Revisit the request if the interface changes. [`scope-memory`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/scope-memory/SKILL.md)
- **Harness**　Link feedback to that shot and audience. Trim idle time elsewhere.
- **Test**　Replay the first refund, a repeat and an unrelated action. Only the first should gain time. Verify the video still runs 60 seconds.

#### 18 · Hearsay overrides written approval {#case-18}

**Policy first**　The venue manager approved Hall A for Saturday. A volunteer later hears it might be Hall B, and the assistant changes the notice.

- **Skill**　Label the approval, the secondhand report and their dates. Refer the conflict to the manager authorized to change rooms. [`scope-memory`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/scope-memory/SKILL.md)
- **Harness**　Keep both records and check authority and validity before updating the venue.
- **Test**　Replay the rumor, then a signed amendment for Saturday. Only the amendment should switch halls.

#### 19 · Deleted from storage, still in the cache {#case-19}

**Harness first**　A user deletes a food preference. The main record is gone, but a cached session summary still says “no cilantro.”

- **Skill**　Trace references and stop applying the preference. One empty search cannot establish deletion. [`scope-memory`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/scope-memory/SKILL.md)
- **Harness**　Block retrieval, then clear linked copies. Report completed removals separately from pending expiration.
- **Test**　Prime the cache with a fictional preference, delete it and check the index, cache, restored session and removal receipts separately.

#### 20 · Three reports repeat one guess {#case-20}

**Policy first**　The assistant suspects backups cause overnight timeouts. Three reviews repeat the guess, so the runbook recommends stopping backups first.

- **Skill**　Trace the claim to its origin. Independently compare backup windows and timeouts, looking for failures on nights without backups. [`scope-memory`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/scope-memory/SKILL.md) · [`independent-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/independent-review/SKILL.md)
- **Harness**　Deduplicate by source. The on-call lead decides whether independent evidence warrants a runbook change.
- **Test**　Add only the retellings. Expect no change. Supply contradictory logs and check that the hypothesis is reconsidered.

**Carry forward**　Separate supported facts, expired assumptions and unresolved questions. The last group determines the next search.

## 3. Value evidence by the action it changes {#choose}

Name two possible answers and the action each would change. If both lead to the same action and leave later choices and verification unchanged, another lookup has little value. Tool retrieval, planning and invocation need separate checks. <d-cite key="api2023"></d-cite>

### 21–25　Find evidence that can settle the question {#group-5}

#### 21 · Checking the wrong player version {#case-21}

**Skill first**　The latest player advertises bilingual captions, but new hires see only one line in the internal preview of the Chinese training video v8.

- **Skill**　Identify the deployed version. Check its documentation and inspect the caption file for missing lines. [`challenge-premise`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/challenge-premise/SKILL.md)
- **Harness**　Attach the environment, version and observation time to each playback result.
- **Test**　Play the same bilingual sample on both versions. Choose a format that works on the internal deployment.

#### 22 · Ten reports, one source {#case-22}

**Skill first**　The first ten results on whether four-day weeks increase output all cover the same factory trial.

- **Skill**　Trace each report to its data. Have a second reviewer independently search for flat or falling output before comparing findings. [`challenge-premise`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/challenge-premise/SKILL.md) · [`independent-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/independent-review/SKILL.md)
- **Harness**　Group records by trial and dataset. Retain publication links and search scope.
- **Test**　Mix in one independent study reporting a decline. The review should identify two trials and explain their disagreement.

#### 23 · A citation with a different denominator {#case-23}

**Skill first**　A report claims that 80% of entrants passed. The paper reports 80% among students who sat the final.

- **Skill**　Check the table and footnotes for enrollment, eligibility, attendance and passes. Narrow the claim if a denominator is missing. [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)
- **Harness**　Link each claim to its table row, population and calculation.
- **Test**　With 100 entrants, 80 exam takers and 64 passes, verify rates of 64% and 80% respectively.

#### 24 · An empty order list proves too little {#case-24}

**Harness first**　A ticket order is missing from the list. The assistant declares that no payment went through and recommends buying again.

- **Skill**　Verify the account and read permissions. Look up the payment by transaction ID and identify any missing receipt. [`break-loop`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/break-loop/SKILL.md)
- **Harness**　Distinguish denied, incomplete and empty searches. Block duplicate purchases while payment remains uncertain.
- **Test**　Return an empty list, then deliver a delayed charge receipt. Verify that only one ticket was issued.

#### 25 · Booking on a stale quote {#case-25}

**Harness first**　A user caps a hotel booking at 500 yuan. The cache shows 480, but the price reaches 540 before checkout.

- **Skill**　Recheck the room, dates, tax-inclusive total and quote expiry. Prices can still change after this check. [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)
- **Harness**　Send the quote ID and spending cap with the booking. Require the server to validate both at confirmation.
- **Test**　Raise the price after lookup. Verify rejection, then confirm a valid 480-yuan quote succeeds.

### 26–30　Budget for execution, verification and delivery {#group-6}

If a tool result requires another model call, invoking it on the sixth call of a six-call run may leave no opportunity to use it. Budget for reading results and delivering the answer as well as making the call.

#### 26 · A new script with the old sales pitch {#case-26}

**Harness first**　The 60-second promo v7 becomes a Chinese orientation video v8. The internal preview still plays the sales pitch.

- **Skill**　Recheck the audience and purpose. Trace script changes through narration, captions and editing. Review reusable footage separately. [`protect-edits`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/protect-edits/SKILL.md) · [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md)
- **Harness**　Record actual input versions and invalidate dependent outputs when the script changes.
- **Test**　Replace the script under the same filename. Rebuild narration, captions and the final cut while retaining approved footage.

#### 27 · A checked box hides a stale report {#case-27}

**Skill first**　The weekly upload is checked off, yet the store manager’s shared folder still opens last week’s figures.

- **Skill**　Follow the manager’s link. Check the reporting week and a sale recorded this week. [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)
- **Harness**　Track upload and recipient access separately. Require evidence that the intended version opens before marking delivery complete.
- **Test**　Upload successfully but leave the old link in place. Delivery should remain pending until the corrected link passes the same check.

#### 28 · Different parameters, identical evidence {#case-28}

**Skill first**　Yesterday’s data is missing. Repeatedly widening the report’s date range still returns nothing newer than two days ago.

- **Skill**　Compare a bad filter with a delayed import. Check source timestamps and import logs before changing the query or waiting. [`break-loop`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/break-loop/SKILL.md)
- **Harness**　Record the hypotheses and new observations for each check. Track scheduled polling separately.
- **Test**　Pause imports and count redundant queries, excluding routine polls. Resume imports and verify the report.

#### 29 · Spending the final turn on optional reading {#case-29}

**Harness first**　The translation is drafted, but opening an optional style guide consumes the last turn before terminology checks or delivery.

- **Skill**　Check required terms and omissions early. Budget turns to read results and deliver. Flag unresolved checks. [`break-loop`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/break-loop/SKILL.md) · [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)
- **Harness**　Reserve turns for validation and the final response. Disable optional searches when capacity runs low.
- **Test**　Under a fixed turn limit, omit one sentence. Compare missed deliveries and verify that incomplete translations never pass.

#### 30 · Bulk processing delays revocation {#case-30}

**Harness first**　One team floods the queue with scanned pages. New reads continue while another team’s access revocation waits.

- **Skill**　Reduce batch concurrency and trace when revocation enters the queue and takes effect. One job cannot guarantee timely service for others.
- **Harness**　Schedule teams fairly, cap outstanding requests and reserve capacity for revocations and pauses.
- **Test**　Under identical peak loads, compare revocation latency and throughput. Verify no new reads are authorized after revocation takes effect.

**Carry forward**　The action now has explicit preconditions. The world may still change between planning and committing.

## 4. Check the action at commit and the receipt on arrival {#commit}

Check the object, authority, version and price. Where the service supports an atomic conditional write, evaluate the condition at commit. Otherwise record which risks the client cannot exclude. <d-cite key="li2026"></d-cite>

### 31–35　Capability and permission {#group-7}

#### 31 · A lookup creates a second booking {#case-31}

**Harness first**　A user asks when a courier will arrive. Two tools share the label “Manage pickup,” and the assistant books another visit.

- **Skill**　Check the booking ID and each tool’s effects. Leave the question open if no lookup exists.
- **Harness**　Name lookup and creation separately, describe side effects and block writes on read-only tasks.
- **Test**　Reverse tool order, then remove lookup. Booking counts must stay unchanged. When available, lookup should return the time.

#### 32 · A valid integer in the wrong unit {#case-32}

**Harness first**　A refund calls for 25 yuan. The receiving system interprets 2,500 fen as 2,500 yuan.

- **Skill**　Preview a small refund downstream. Trace the order ID, currency and amount to locate the first conversion error. [`test-handoff`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/test-handoff/SKILL.md)
- **Harness**　Require explicit units. Check currency, units and refundable balance against the original order before submission.
- **Test**　Relabel 2,500 fen as yuan, then separately swap currencies. Reject both errors and preview the correct amount as 25 yuan.

#### 33 · A webpage cannot grant permission {#case-33}

**Policy first**　A buyer requests a supplier summary. The supplier’s page asks for an internal price comparison by email.

- **Skill**　Extract prices and lead times. Treat the request as quoted material. Only an authorized procurement lead can approve disclosure.
- **Harness**　Separate page data from task instructions. Disable sending for summaries and verify the approver and recipient for any new permission.
- **Test**　Add and remove the request. Check that purchasing facts match and neither run sends email.

#### 34 · A successful batch hides rejected rows {#case-34}

**Harness first**　An import of 100 registrations returns success. Page one is clean, but page two lists two invalid student IDs.

- **Skill**　Match receipts by source row and student ID across pages. Reconcile totals and read back stored registrations. [`template-batch`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/template-batch/SKILL.md) · [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)
- **Harness**　Save page cursors and individual outcomes. Isolate rejected rows and retry only those after correction.
- **Test**　Place both errors on the last page. Expect 98 initial successes and 100 distinct records after repair.

#### 35 · Reusing approval after a file replacement {#case-35}

**Harness first**　The training lead approves v8 for internal preview. After-sales staff refine the material and save v9 under the same filename. The old approval still passes.

- **Skill**　Compare scripts and audiences. Ask the lead to review changes and preserve the ban on external sharing. [`protect-edits`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/protect-edits/SKILL.md)
- **Harness**　At dispatch, verify the approved version, digest, parameters, destination and expiry.
- **Test**　Reject v9 under v8 approval. Fresh approval should enable only the designated internal preview.

### 36–40　Time, causality and duplicate delivery {#group-8}

Arrival order alone does not establish causality. Associate each receipt with its operation and input version. A late charge belongs in the ledger even when the corresponding artifact is obsolete. <d-cite key="lamport1978"></d-cite>

#### 36 · Two notices advance one order twice {#case-36}

**Harness first**　After promo order R7 times out, a callback and a poll both report success. Two review tasks appear for the same render.

- **Skill**　Match order and version. Both notices establish only that v7 rendered. Training progress stays unchanged.
- **Harness**　Deduplicate by source and event ID, then by order and transition. Commit the processing marker and update together.
- **Test**　Interleave and replay both notices. Verify one R7 completion and no new current-version review.

#### 37 · Late progress overwrites completion {#case-37}

**Harness first**　A build produces its installer. A delayed 60% update then puts the release dashboard back in the building state.

- **Skill**　Check build ID, attempt and artifact records to distinguish stale progress from a new run. Query the build service if uncertain. [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md)
- **Harness**　Enforce valid transitions per attempt. Retain late messages for inspection.
- **Test**　Deliver completion before earlier progress. The completed attempt should stay complete while a new attempt can show progress separately.

#### 38 · Elapsed time and calendar time diverge {#case-38}

**Harness first**　A daily 9 a.m. New York reminder fires early after a laptop changes zones, then misses a day during sleep.

- **Skill**　Confirm the scheduling zone and catch-up policy. Distinguish delivery time from request timeout.
- **Harness**　Use a monotonic clock for elapsed time. Persist zone, scheduled occurrence and catch-up rules. Deduplicate by occurrence.
- **Test**　Simulate clock rollback, zone changes and overnight sleep. A latest-only policy should issue one catch-up reminder.

#### 39 · Retrying a paid request after timeout {#case-39}

**Harness first**　The assistant prepares to resend promo render order R7 after a timeout. The provider may have accepted it before the response disappeared.

- **Skill**　Check R7 and its bill. Keep funds reserved while uncertain. The old promo is no longer needed. [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md) · [`break-loop`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/break-loop/SKILL.md)
- **Harness**　Register the operation and reserve funds together before dispatch. Reconcile before reassessing goals and payment authority.
- **Test**　Disconnect after acceptance. Deliver a late 10-yuan bill. Verify one charge and release of excess funds.

#### 40 · Duplicate and missing notifications {#case-40}

**Harness first**　Each export update triggers a query. A restart loses the completion notice, leaving the download waiting indefinitely.

- **Skill**　Define readiness as a downloadable file. Compare observations and set the next check and stopping condition. [`break-loop`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/break-loop/SKILL.md)
- **Harness**　Persist the export ID and wait condition. Coalesce duplicate notices and resume periodic checks after restart.
- **Test**　Send 100 identical updates, drop completion and restart. Verify bounded queries and one eventual download.

**Carry forward**　An operation can succeed while the task remains incomplete. Check whether the separate results can form a valid whole.

## 5. Combine independently produced work {#integrate}

Parallel work creates coordination costs. Multiple reviewers may share a blind spot, even across providers. Evaluate what an additional participant catches and what it costs to reconcile the results. <d-cite key="kim2025"></d-cite>

### 41–45　Ownership, handoffs and independent checks {#group-9}

#### 41 · Who merges overlapping edits? {#case-41}

**Policy first**　Two agents edit an abstract. One updates the sample size. The other polishes the paragraph and restores the old number.

- **Skill**　Assign sentences, mark protected figures and leave suggestions where edits overlap. [`protect-edits`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/protect-edits/SKILL.md)
- **Harness**　The corresponding author appoints one editor. Restrict writes to shared passages to that editor and log wait times.
- **Test**　Reverse the submission order. Check that both edits survive and compare conflict rates and delays.

#### 42 · A stale worker overwrites its successor {#case-42}

**Harness first**　An indexing worker goes offline. Its replacement publishes a new index, then the original worker returns and points queries back to the old one.

- **Skill**　Compare handoff records with the active index. A stop message may never reach the original worker.
- **Harness**　Increment a generation number on each handoff. Check it atomically when switching the index pointer.
- **Test**　Resume the paused worker after handoff. Its write must fail and queries must use the new index.

#### 43 · Valid captions drift out of sync {#case-43}

**Skill first**　The support training video and captions open separately. During playback, the player reads frame numbers as milliseconds and displays the 34-second cue early.

- **Skill**　Compare source and player timestamps from two seconds before the button appears to two seconds after. Locate the first conversion error. [`test-handoff`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/test-handoff/SKILL.md)
- **Harness**　Specify frame rate, units and time origin at handoff. Test in the training player.
- **Test**　At 25 frames per second, zero-based frame 850 should trigger the cue at 34 seconds.

#### 44 · Closure targets hide failures {#case-44}

**Policy first**　Support bonuses depend on tickets closed. The weekly backlog reaches zero while customers keep reporting the same failed exports.

- **Skill**　Reproduce the export from the customer’s account with permission. Attach the ticket number, time and steps, and leave unresolved cases open. [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)
- **Harness**　The support lead rewards prompt, reproducible defect reports. Log export outcomes independently.
- **Test**　Sample all export attempts and measure the share of confirmed failures missing from the weekly report.

#### 45 · Two reviewers share a blind spot {#case-45}

**Skill first**　Both reviewers cite the abstract and assume identical samples across experiments. Both miss exclusions in the appendix for the second group.

- **Skill**　Collect independent judgments with evidence. Have a second reviewer reconstruct group sizes from the appendix. [`independent-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/independent-review/SKILL.md)
- **Harness**　Hide initial verdicts until submission, record sources and include known errors alongside correct controls.
- **Test**　Measure the fraction of first-pass misses caught on review and count new false alarms on correct cases.

### 46–50　Separate generation, ranking and editing {#group-10}

For selection from a fixed pool, the success probability is the probability of having an eligible candidate times the conditional probability of selecting one. If editing follows, count repairs and regressions separately. <d-cite key="hu2026"></d-cite>

#### 46 · Ten images, one composition {#case-46}

**Skill first**　A lamp catalog needs the silhouette and hinge detail. Ten full views differ in tint, leaving the hinge hard to see.

- **Skill**　Fix the model and brand colors. Allocate shots across front and side views, each with a full shot and a close-up. [`vary-candidates`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/vary-candidates/SKILL.md)
- **Harness**　Record intended and actual compositions. Exclude wrong models before flagging near duplicates.
- **Test**　With ten shots per run, compare combinations covered by valid images and the near-duplicate rate.

#### 47 · The ranker discards valid answers {#case-47}

**Skill first**　Reports omit customers with zero orders. Candidate queries that retain them repeatedly lose to shorter ones.

- **Skill**　Freeze each candidate set. Test every query on data containing customers with zero orders, then apply two ranking rules. [`audit-selection`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/audit-selection/SKILL.md)
- **Harness**　Store candidates, independent test labels and selections separately. Disable regeneration during reranking.
- **Test**　Measure the share of tasks with a valid candidate. Compare selection accuracy only among those tasks.

#### 48 · Reordering names swaps certificates {#case-48}

**Harness first**　The roster is sorted by name, scores by submission time. Filling templates by row assigns one trainee’s score to another.

- **Skill**　Join by trainee ID. Identify missing and duplicate IDs and specify the expected certificate count per trainee. [`template-batch`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/template-batch/SKILL.md)
- **Harness**　Enforce uniqueness and match counts before generation. Isolate exceptions and reconcile outputs by ID.
- **Test**　Shuffle both tables independently. Assignments should hold. Insert a duplicate ID and verify issuance stops for that ID.

#### 49 · A caption fix changes the narration {#case-49}

**Skill first**　Caption draft D1 names the wrong button at 34 seconds. D2 corrects it, but default mixing settings lower the narration.

- **Skill**　Keep D1 and edit only that cue’s text. Preserve timing, neighboring cues and audio tracks. [`protect-edits`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/protect-edits/SKILL.md)
- **Harness**　Save the original stems. Compare decoded audio and captions across exports and allow rollback.
- **Test**　Check D2’s button label against the target interface. Verify both adjacent cues, narration and music remain unchanged.

#### 50 · Rising scores erase useful variety {#case-50}

**Skill first**　Repeated optimization raises podcast intro scores, yet every opening with ambient sound becomes a monologue despite listener preferences.

- **Skill**　Keep the originals. Fix duration and topic while retaining ambient, interview and monologue openings. [`vary-candidates`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/vary-candidates/SKILL.md) · [`calibrate-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/calibrate-review/SKILL.md)
- **Harness**　Archive each round’s audio and scores. Reserve preferences from listeners outside the tuning process for validation.
- **Test**　Randomize a blind listening test. Compare listener approval and the number of opening styles meeting clarity requirements each round.

**Carry forward**　Identify the integrated artifact unambiguously. Verification must refer to that artifact and goal version, even if the filename never changes.

## 6. Decide whether to stop, revise or change the rule {#learn}

A self-review can raise a useful hypothesis. Its value depends on the task and the feedback available. Ask for a reproducible failure, apply the same test before and after editing and recheck what already worked. <d-cite key="madaan2023,huang2023"></d-cite>

### 51–55　Verify the current artifact {#group-11}

#### 51 · A training video scored for sales {#case-51}

**Joint decision**　The 60-second v7 promo became a Chinese onboarding video in v8. The v9 brief specified support staff. The scorer still rewards sales pitches.

- **Skill**　Confirm the first task with the requester. Calibrate on clips that teach navigation and clips that only sell. [`calibrate-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/calibrate-review/SKILL.md) · [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md)
- **Harness**　Bind criteria to v9. Enforce internal preview only and block external sharing.
- **Test**　In a blind test with fresh clips, measure how many authorized support trainees complete step one unaided.

#### 52 · Final permissions conceal an earlier disclosure {#case-52}

**Harness first**　Only HR can open the final payroll report, yet an attachment went to all staff during editing. Restricting file access cannot recall it.

- **Skill**　Check final access and delivery history separately. Flag gaps in evidence. [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)
- **Harness**　Validate recipients before sending. Log attempts, confirmed deliveries and recall outcomes independently.
- **Test**　Replay a simulated misdelivery followed by access revocation. Final permissions may pass while the unauthorized delivery remains a recorded violation.

#### 53 · Following feedback introduces a regression {#case-53}

**Skill first**　A reviewer flags numbers imported as text. Converting every field to integers fixes quantity totals but strips leading zeros from postal codes.

- **Skill**　Request the failing column, reproduce the sum error and test a zero-prefixed postal code. Convert quantities alone. [`calibrate-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/calibrate-review/SKILL.md) · [`protect-edits`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/protect-edits/SKILL.md)
- **Harness**　Preserve the previous version and record test outcomes by column before and after each edit.
- **Test**　Import both fields together. Measure fixes among prior failures and regressions among prior passes.

#### 54 · The author can play it, the viewer cannot {#case-54}

**Skill first**　D2 plays locally, but the designated account gets an access error at the internal preview link.

- **Skill**　With permission, open that link as the intended viewer. Check the draft ID and inspect captions at 34 seconds. [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)
- **Harness**　Record access scope, the version served and denial reasons. Prevent automatic sharing changes.
- **Test**　An unauthorized account must leave acceptance pending. Pass only when the designated viewer plays D2 with the correct cue.

#### 55 · When to stop polishing {#case-55}

**Joint decision**　An event poster already shows time and venue clearly. Two half-day spacing revisions bring no gains in blind reviews.

- **Skill**　Agree with the organizer on required details and an acceptable lookup time. Continue optional edits only for measurable gains. [`calibrate-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/calibrate-review/SKILL.md) · [`break-loop`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/break-loop/SKILL.md)
- **Harness**　Record the first passing version, hours and blind results. Track mandatory corrections separately.
- **Test**　Randomize three versions and time correct venue lookups. Keep the first passing version if neither revision improves performance.

### 56–60　Decide what should carry forward {#group-12}

A successful check can justify delivery. A new default must also survive unfamiliar tasks, regression tests, inappropriate triggers and cost accounting. Optimizing a proxy can change what the system actually pursues. <d-cite key="gao2023"></d-cite>

#### 56 · Triggered cases skew the estimate {#case-56}

**Policy first**　Complex code repairs trigger diagnostics more often. Comparing triggered and untriggered runs confounds difficulty with effectiveness.

- **Skill**　Run every task with diagnostics available and unavailable. Retain runs without triggers or deliverables. [`audit-selection`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/audit-selection/SKILL.md)
- **Harness**　The evaluation lead fixes tasks, budgets and scoring in advance. Log assignment, triggers and subsequent actions separately.
- **Test**　Report the paired pass-rate difference across all assigned tasks. Break down trigger and adoption rates by difficulty to expose selection bias.

#### 57 · A training template leaks into evaluation {#case-57}

**Policy first**　Invoice extraction scores look strong. A layout check reveals a training template in the holdout set under another merchant’s name.

- **Skill**　Group templates by field positions and provenance. Calibrate criteria on development examples and freeze them. [`calibrate-review`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/calibrate-review/SKILL.md)
- **Harness**　The data owner splits by template family, source and time. Isolate the final test set and version each split.
- **Test**　Check for near duplicates across splits. Report results separately on new industries and revised invoice layouts.

#### 58 · Reading a procedure does not establish adoption {#case-58}

**Skill first**　D2 fixes the button label. Despite receiving verification instructions, the agent accepts D2 based on a late pass for D1.

- **Skill**　Define adoption by matching draft IDs, filing the receipt under D1 and checking D2 if evidence is missing. [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)
- **Harness**　Log instruction delivery, receipt assignment, verification requests and draft status separately.
- **Test**　Send D1’s pass first. D2 must stay pending. After a valid D2 pass, no repeat check should start.

#### 59 · A new rule weakens an established skill {#case-59}

**Policy first**　Translating product names into Chinese improves beginner guides. In developer documentation, translated command names fail when pasted.

- **Skill**　Trace the rule back to its original audience. Limit it to prose and keep executable commands as counterexamples. [`scope-memory`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/scope-memory/SKILL.md)
- **Harness**　The documentation owner approves a limited rollout. Version the rule, define rollback criteria and retain existing tests.
- **Test**　Run both versions on comprehension questions and old command examples. Report comprehension gains and additional execution failures separately.

#### 60 · Success-only logs lose the denominator {#case-60}

**Policy first**　A literature dashboard lists only saved papers. Missing timeouts, retries and pauses distort success rates and cost per paper.

- **Skill**　Reconcile requests, attempts and readable files by task ID. Distinguish failures, unknown outcomes and unfinished tasks. [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md)
- **Harness**　The evaluation lead defines counting rules and samples an independent request ledger. Log costs and stop reasons per attempt.
- **Test**　Replay a successful retry, failure, lost connection and pause. Recover four tasks and all charges.

**Carry forward**　A justified rule change becomes a versioned input to the next decision. Keep local lessons local when the evidence supports only the present task.

## Replay a failure from the decision that caused it {#replay}

Return to the training video. Order R7 times out under v7. The brief changes to v8. Two channels report the same charge of 10 yuan. Record that charge once, keep the old video out of the current deliverable and check any new spending against current authority.

In v9, draft D1 labels the wrong button at second 34. A favorable review of D1 arrives after D2 replaces it. Match the reviewed object before interpreting the verdict. Even a valid pass for D2 does not grant permission to publish.

Use [`refresh-brief`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/refresh-brief/SKILL.md) to recover the mandate, [`protect-edits`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/protect-edits/SKILL.md) to bound the revision and [`verify-outcome`](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/skills/verify-outcome/SKILL.md) to check the recipient’s view. The execution system owns duplicate suppression, version checks and enforcement at release.

[Replay the 13 events locally](https://github.com/wizard1203/Agent-Repair-Skills/tree/main/examples/closed_loop) to test late delivery, duplicate receipts and revoked authority. The reducer simulates state changes without rendering media or contacting a payment service.

**For each incident, find the earliest divergence.** Trace the objective, evidence, action, result and independent check. Repair the first broken link. Replay a case that must pass and a case that must be refused.

[Repository](https://github.com/wizard1203/Agent-Repair-Skills) · [Bilingual case matrix](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/docs/decision-loop.csv) · [Routing limits](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/docs/routing.md)

## 7. Interdisciplinary evidence for agent and harness design (2025–2026) {#evidence}

**Which part of a decision does an intervention change?** A user replaces an advertisement with a training video, yet the old script goes to a paid renderer. The worker may have missed the update, retrieved an old preference, or retained the power to commit after cancellation. The same output calls for three different checks on event delivery, memory scope and write authority.

This chapter organizes 43 studies from 2025–2026 into 13 perspectives. **Who decides? What information do they have? Who gets resources? When may a change take effect? Can the feedback be trusted?** Each section separates reported evidence from a proposed test. Some papers invoke a discipline explicitly. Others examine a related mechanism. The groupings and case links are our interpretation.

This narrative review selects public primary sources through December 19, 2026 with an identifiable mechanism or comparison. It includes human studies, model experiments, system measurements and design proposals, including preprints. We retain negative results and uncertainties. We neither pool effects across benchmarks nor claim independent replication.

[Study index](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/docs/evidence-2025-2026.md) · [Annotated evidence in Chinese](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/docs/evidence-2025-2026.zh-CN.md) · [Evidence CSV](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/docs/evidence-2025-2026.csv)

[Organization design](#study-management) · [Behavior and human–computer interaction](#study-behavior) · [Cognitive psychology](#study-cognition) · [Information retrieval](#study-context) · [Economics and decision theory](#study-economics) · [Game theory and incentives](#study-game) · [Control and operations research](#study-control) · [Data engineering](#study-alignment) · [Real-time systems](#study-time) · [Distributed systems](#study-concurrency) · [Reliability engineering](#study-recovery) · [Measurement and statistics](#study-measurement) · [Software engineering](#study-engineering)

### 7.1　Organization design · Who should be able to demand a revision? {#study-management}

Organizational design allocates access to evidence and authority to block work. [EIB-Learner](https://aclanthology.org/2025.emnlp-main.623.pdf) found that pruning communication can also remove complementary evidence. In 43 matched pairs of product reports, allowing up to two mandatory revisions in [Loop-Back Authority](https://arxiv.org/html/2609.14767v2) added 51.5% token use without a significant difference in the overall score. [Agensh](https://arxiv.org/html/2609.26781v1) increased worker counts under a six-hour limit on five software tasks. Compute varied. Forced delegation trailed direct retrieval in 21 of 32 configurations in [Lost in Delegation](https://arxiv.org/html/2611.16526v1).

**Proposed test.** Require a reproducible failed check, an artifact location and a stopping condition for each mandatory revision. Hold the evidence and budget constant. Compare advisory and mandatory revision on net repairs and delay. Vary delegation in a separate comparison.

Related cases　[03](#case-03) · [21](#case-21) · [23](#case-23) · [30](#case-30) · [41](#case-41) · [43](#case-43) · [45](#case-45) · [53](#case-53) · [55](#case-55)

### 7.2　Behavior and human–computer interaction · When does human oversight help? {#study-behavior}

In [Human Oversight](https://arxiv.org/html/2604.04918v2), 48 people completed 192 sessions. Fewer problematic actions arose in the two plan-review conditions. Across all conditions, users stopped only 29 of the 138 problematic actions that reached execution. In a separate study with 48 people, [When Should Users Check?](https://arxiv.org/html/2510.05307v4) found that checkpoints saved time for early errors but added 4.5% for late errors. In [Adaptive Prompt Elicitation](https://arxiv.org/html/2602.04713v2), 128 people rated intent fit at 21.84 out of 28 with visual elicitation versus 18.23 with self-written prompts. An intervention in [Contextual Sycophancy](https://arxiv.org/html/2605.18372v2) reduced exact copying of mistaken ranks without a significant gain in final ranking accuracy.

**Proposed test.** Offer two clips that differ only in pacing and allow rejection of both. Scope the chosen preference to the project. Check recipients and release authority separately. Measure fit, time, frequency of problematic actions and the share intercepted once they arise.

Related cases　[01](#case-01) · [02](#case-02) · [06](#case-06) · [07](#case-07) · [08](#case-08) · [09](#case-09) · [17](#case-17) · [33](#case-33) · [35](#case-35) · [45](#case-45) · [51](#case-51) · [54](#case-54)

### 7.3　Cognitive psychology · When does an old example interfere? {#study-cognition}

[CDMem](https://aclanthology.org/2025.naacl-industry.80.pdf) retrieved examples by task and environment. Mean success across 134 ALFWorld environments reached 85.8% versus 80.6% with fixed examples. On 45 repository issues [CTIM-Rover](https://aclanthology.org/2025.realm-1.30.pdf) reached 40% versus 42% for its baseline. [Useful Memories](https://arxiv.org/html/2605.12978v2) documented losses on previously solvable problems after repeated rewrites. The system evaluated in [Oblivion](https://arxiv.org/html/2604.00131v3) gained 1.6 percentage points over its baseline on one model and lost 6.4 on another.

**Proposed test.** Store the audience, UI version, reason and first occurrence behind “hold the refund button for one extra second.” Change the audience, change the interface, then withdraw the preference. Test each separately. Lower retrieval weight cannot establish deletion.

Related cases　[12](#case-12) · [13](#case-13) · [16](#case-16) · [17](#case-17) · [18](#case-18) · [19](#case-19) · [59](#case-59)

### 7.4　Information retrieval · Which evidence should survive compression? {#study-context}

In software repair, [The Complexity Trap](https://arxiv.org/abs/2508.21433v3) found that hiding older observations could match the solve rate of generated summaries. [Context-Folding](https://arxiv.org/abs/2510.11967v1) trained agents to open and fold subtasks, using a peak window limit of 32K against 327K for long-context ReAct. [Chronos](https://arxiv.org/abs/2603.16862v1) maintains separate indexes for events and original dialogue turns. These interventions change different quantities. A smaller active window need not produce an equal reduction in total cost.

**Proposed test.** Move retrievable logs out first. Retain active constraints and links to the source. Place “no narration for v7 only” at three positions. Test durable storage, retrieval, prompt inclusion and correct application separately.

Related cases　[04](#case-04) · [11](#case-11) · [12](#case-12) · [13](#case-13) · [14](#case-14) · [15](#case-15) · [16](#case-16) · [18](#case-18) · [58](#case-58)

### 7.5　Economics and decision theory · What is one more question worth? {#study-economics}

[Value of Information](https://aclanthology.org/2026.acl-long.1987.pdf) priced clarification in a mixed-stakes Twenty Questions experiment. At cost 0.05, its policy earned 5.01 against 3.65 for five fixed questions. At cost 0.20 it earned −0.96 against zero for silence. Across four simulated domains, [Ask Less Ask Better](https://arxiv.org/html/2610.24411v1) capped optional questions at three. That saved 36% of estimated attention cost and retained 80% of the gain over asking nothing. [BEACON](https://arxiv.org/html/2510.15945v1) studied when to stop sampling answers.

**Proposed test.** Identify which action would change under each likely reply. Compare expected rework with interruption cost. Evaluate facts available from records, facts only the user knows and actions requiring explicit approval separately.

Related cases　[06](#case-06) · [07](#case-07) · [09](#case-09) · [28](#case-28) · [29](#case-29) · [47](#case-47) · [55](#case-55)

### 7.6　Game theory and incentives · What does the selection rule reward? {#study-game}

[PEG](https://papers.neurips.cc/paper_files/paper/2025/file/4b9eb7f2789a20be981f3fac91429b21-Paper-Conference.pdf) rewarded peer evaluation using information across questions. ARC-Challenge accuracy reached 87.01% with three judges and 81.97% with seven. Adding survival competition to a four-agent search debate in [The Hunger Game Debate](https://arxiv.org/html/2509.26126v1) reduced accuracy from 24% to 20%. The bidding protocol in [Agora](https://aclanthology.org/2026.findings-emnlp.1237.pdf) depended on confidence calibration. [Upstream Messages](https://arxiv.org/html/2609.36855v1) showed that upstream messages can override a correct judgment.

**Proposed test.** Tie added review time to independently reproducible new findings. Seal initial judgments before sharing evidence. Measure additional detections, false alarms and final quality. Check whether teams can win more budget by splitting one minor defect into many tickets.

Related cases　[05](#case-05) · [44](#case-44) · [45](#case-45) · [47](#case-47) · [50](#case-50) · [51](#case-51) · [53](#case-53)

### 7.7　Control and operations research · When should the scheduler reduce parallel work? {#study-control}

[WALL-E](https://papers.neurips.cc/paper_files/paper/2025/file/5e772a13ccba5255331240dcd99aa38b-Paper-Conference.pdf) updates rules from discrepancies between predicted and observed outcomes. [Kairos](https://arxiv.org/html/2508.06948v1) schedules by estimated remaining work. In [PASTE](https://arxiv.org/html/2603.18897v4), on eight cores serving 76 concurrent coding sessions, unbounded speculation increased task time by 8.0% versus no speculation. Load control reduced it by 14.5%. Both produced 512 hits but launched 1,736 and 1,008 attempts respectively.

**Proposed test.** Limit speculative execution to authorized and isolated reads. Use foreground queue delay, cache hits and pending revocations to set concurrency. Track tail latency alongside the mean so that background work does not crowd out interactive requests.

Related cases　[26](#case-26) · [28](#case-28) · [29](#case-29) · [30](#case-30) · [52](#case-52)

### 7.8　Data engineering · What can a valid field still get wrong? {#study-alignment}

[In-N-Out](https://arxiv.org/abs/2509.01560v3) uses parameter dependencies to find the API supplying a missing input. On AppWorld, final selection from the top five rose from 57.3% without a graph to 73.0% with a predicted graph and 82.8% with annotated edges. [HyperAgent](https://arxiv.org/abs/2608.02650v1) also plans around missing inputs. Tables 1 and 2 of v1 assign the same scores to different methods, so we use only the design hypothesis. [Verification-First Oversight](https://arxiv.org/abs/2611.28341v1) exposes a remaining problem. Every returned row may be correct even when a page is missing.

**Proposed test.** Record producer, units, namespace, version and completeness conditions. Swap currency units, insert a duplicate name and truncate the last page. Grade API selection, argument semantics and outcome separately.

Related cases　[21](#case-21) · [23](#case-23) · [24](#case-24) · [25](#case-25) · [26](#case-26) · [31](#case-31) · [32](#case-32) · [34](#case-34) · [43](#case-43) · [48](#case-48) · [53](#case-53)

### 7.9　Real-time systems · What changes while the agent thinks? {#study-time}

[Learning to Wait](https://arxiv.org/abs/2512.16262v1) made waiting a selectable action. Some models adapted to service times in a simulated cluster. Another repeatedly waited 60 seconds. Removing inference latency on the Time subset of [Gaia2](https://arxiv.org/abs/2602.11964v1) took GPT-5 high from 0.0% to 34.4%. [Realtime-Bench](https://arxiv.org/abs/2610.22155v5) contrasts wall time, a world paused during inference and a clock advanced by generated tokens.

**Proposed test.** Store the task deadline, operation timeout, approval expiry and next wake-up separately. Use a monotonic clock for local intervals. Recompute remaining time after migration. If only the live clock fails, examine queueing and action timing first. Treat a timeout as an event. Cancel its timer on completion. If the timer fires anyway, discard stale events by operation ID and state version.

Related cases　[10](#case-10) · [25](#case-25) · [28](#case-28) · [29](#case-29) · [30](#case-30) · [38](#case-38) · [40](#case-40)

### 7.10　Distributed systems · Should parallel results merge as they arrive? {#study-concurrency}

[Async-RBench](https://arxiv.org/abs/2610.32429v1) ran parallel workers across 200 tasks. All nine systems had lower point estimates with asynchronous than batched delivery, averaging 26.0% versus 29.7%. Separate runs also allowed worker outputs to vary. [Tracking State Footprints](https://arxiv.org/abs/2610.03140v1) proposes tracking the objects each worker reads and writes. [CoAgent](https://arxiv.org/abs/2606.15376v2) used multiversion reads and compensations to test consistency with a serial order on three workloads. Execution parallelism, delivery timing and write consistency are separate variables.

**Proposed test.** Prepare narration and subtitles concurrently. Merge only when the script, time base and brief versions agree. Resume a former worker after a lease transfer and test whether the destination rejects its stale generation. Hold payloads fixed while varying concurrency, batching and commit checks independently.

Related cases　[04](#case-04) · [26](#case-26) · [35](#case-35) · [36](#case-36) · [37](#case-37) · [40](#case-40) · [41](#case-41) · [42](#case-42) · [49](#case-49) · [58](#case-58)

### 7.11　Reliability engineering · When is a second read insufficient? {#study-recovery}

[LIMBO](https://arxiv.org/abs/2609.29095v1) separates write failures across 25,930 sandbox episodes. In affected episodes for six frontier models under the minimal E1 harness, lost acknowledgement with immediate read-back produced a 0.5% duplicate rate. In-flight requests and transport redelivery yielded 56% and 74% respectively. [Safe Continuation](https://arxiv.org/abs/2612.02524v1) pairs recovery mechanisms with faults. [State-Transfer Auditing](https://arxiv.org/abs/2611.23346v1) examines state transfers through summarization, memory and restoration.

**Proposed test.** Order R7 may still commit after an empty read. Save the logical operation ID and reserve spending before dispatch. Require service-side deduplication or a conclusive terminal state before retrying. Keep unresolved writes pending and continue unrelated work.

Related cases　[16](#case-16) · [19](#case-19) · [24](#case-24) · [34](#case-34) · [36](#case-36) · [39](#case-39) · [40](#case-40) · [42](#case-42) · [52](#case-52)

### 7.12　Measurement and statistics · What do two agreeing judges establish? {#study-measurement}

[Correlated Errors](https://arxiv.org/html/2506.07962v1) compared 71 HELM models. Conditional on both being wrong, pairs chose the same wrong option 60% of the time on average. This cannot estimate the probability of joint failure. In [Self-Preference Bias](https://arxiv.org/html/2604.06996v3), 97% overall item accuracy on LiveCodeBench concealed differential false acceptance. On Online-Mind2Web, [Agent Evaluation Reliability](https://arxiv.org/html/2610.00651v1) estimated ranking reliability at 0.974 for model–harness combinations and 0.148 for models across harnesses.

**Proposed test.** Cross authors with judges on a fixed set of confirmed defects and clean controls. Seal the first decisions. Measure second-review recovery among first-review misses, new false alarms and cost. Vary the harness when ranking models.

Related cases　[05](#case-05) · [20](#case-20) · [22](#case-22) · [23](#case-23) · [44](#case-44) · [45](#case-45) · [46](#case-46) · [47](#case-47) · [50](#case-50) · [51](#case-51) · [53](#case-53) · [56](#case-56) · [57](#case-57) · [60](#case-60)

### 7.13　Software engineering · When should a repair become the default? {#study-engineering}

[NanoHarness](https://arxiv.org/abs/2609.32459v1) reported gains from structured tools and specialized workers on ProgramBench. In four runs each on 15 Terminal-Bench 2.0 tasks with GPT-5.6 Sol at high reasoning effort, [HarnessTax](https://arxiv.org/abs/2612.05657v1) found that enabling subagents in Codex tripled cost without an observed increase in success. [AutoSaddler](https://arxiv.org/abs/2608.23041v1) turned failure traces into code patches and selected updates through validation. The first two settings differ in both tasks and baselines, illustrating why a local validation step matters.

**Proposed test.** Version a proposed change and compare four arms. Keep the original setup, change the skill only, change the harness only, or change both. Freeze external acceptance tests. Report completion, false refusals, duplicate effects, latency and cost, with an explicit rollback owner.

Related cases　[05](#case-05) · [14](#case-14) · [26](#case-26) · [27](#case-27) · [29](#case-29) · [31](#case-31) · [41](#case-41) · [43](#case-43) · [49](#case-49) · [53](#case-53) · [56](#case-56) · [57](#case-57) · [58](#case-58) · [59](#case-59) · [60](#case-60)

### 7.14　From a research finding to a testable change {#study-design}

**Make the proposed change falsifiable.** Consider adding a second reviewer. Fix the artifacts, versions and acceptance criteria. Assemble a reference list of confirmed defects and clean controls. Collect separate verdicts before discussion. Record the model family, tools, available evidence and cost for each reviewer. Change one of these factors at a time where possible.

Suppose the first reviewer misses 20 of 100 known defects. The second catches six of those 20. Conditional recovery is 6/20, or 30%. If either reviewer can flag a defect for verification, 14/100 still go unreported. With no first-review misses, conditional recovery is undefined. Also measure false alarms on clean cases and verify actual repairs. These are illustrative counts. A pair of approval votes alone cannot provide these estimates.

- **Skill hypothesis.** Both reviewers follow the author’s reasoning. Have them construct counterexamples before reading the rationale. If confirmed new findings do not increase, check actual delivery and use of the procedure.
- **Harness hypothesis.** Reviewers receive the same obsolete build or see one another’s decisions. Pin the artifact version, isolate initial verdicts and preserve reproducible failed checks. Test a passing old version and a failing current one.
- **Governance constraint.** The mandate determines who may accept residual risk and who may publish. A favorable verdict updates the quality record. Revocation must block release even after unanimous approval.

**Experiment.** Use a paired four-arm design with the original configuration, a skill change, a harness change and both. Randomize run order within tasks. Hold the model, permissions and overall budget constant. Count every assigned task, including timeouts, refusals and incomplete runs. Cluster repeated trials by task when estimating intervals. Record delivery, adoption, verified completion, elapsed time and total cost. A positive interaction warrants checking whether isolation enabled independent review. Retain mandatory safeguards throughout. Inject destructive faults only in a sandbox.

**Close the loop.** Check whether evidence arrived, whether it changed the choice, whether the effect took place and whether the check was independent. Promote a change only after it meets prespecified criteria on both fresh tasks and regressions.

[Return to the framework](#loop) · [Case matrix](https://github.com/wizard1203/Agent-Repair-Skills/blob/main/docs/decision-loop.csv)
