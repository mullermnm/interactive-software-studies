# Who receives a delayed summary in a virtual room?

Mulugeta Gebrekirstos Berhe · Design experiment · Working paper · December 2026

A group AI and virtual reality project at Mekelle University motivated this question. The sharing mechanism is a new hypothetical design. No clinical records, conversations or patient outcomes enter the model.

## The audience can change

Imagine that a person in a virtual support room approves an AI summary for the people present. A new participant joins before the summary leaves the queue. The wording has stayed the same. The audience has changed. What should the software check before it sends?

Research on private conversations in social virtual reality examines how people manage interaction and awareness of others [1]. Here the narrower question is whether the audience at delivery matches the audience at approval. The analysis compares three delivery rules in a small executable model.

## A room with one optional guest

A room has a fixed core audience and space for one guest, initially absent. The actions are approve, send, join and leave. A guest can join only when absent and leave only when present. At every step exactly three actions are possible. Five steps therefore yield 243 valid histories per rule.

Approval replaces any older approval and records the guest’s presence and a membership counter. Each arrival or departure advances the counter. Send consumes a pending approval, even if the rule blocks delivery. A send without approval does nothing. A returning guest is treated as the same person. The summary itself is assumed fixed.

## Three delivery rules

Under the first rule, approval remains valid until consumed. The second compares the current audience with the approved audience. The third accepts only if the membership counter is unchanged. This last rule detects departures and returns even when the same people are present at both ends.

The test counts individual deliveries. For each delivery it checks whether membership changed at any point and whether a guest absent at approval is now included. The latter is the narrower risk of adding a recipient.

## Deliveries across 243 histories per rule

A history can contain more than one delivery. The last column is a subset of the preceding column.

|Rule|Deliveries|After a change|Added guest|
|---|---|---|---|
|Approval persists|142|34|21|
|Compare audience|114|6|0|
|Check counter|108|0|0|

Comparing the audience blocks all 21 deliveries to an added guest. It also blocks seven other deliveries where the guest left before the send. The remaining six deliveries after a membership change distinguish the two stricter rules.

## When a person leaves and returns

Consider the sequence join, approve, leave, join, send. The same guest appears on both sides of the interruption. The audience check permits delivery. The counter check blocks it. Which choice is appropriate depends on what the participant understood when approving the summary.

If the participant approved a specific set of people, asking again after every brief interruption may be burdensome. If approval applies only to a continuous session, checking the counter captures that narrower promise. A prototype could show the intended audience alongside the summary and ask again when that promise no longer holds.

## Scope and next test

The model uses a single, perfectly ordered sequence of events. A real implementation would need to coordinate the final membership check and delivery. The counts cannot estimate the frequency of disclosures in practice. The model covers neither summary accuracy nor participant wellbeing.

A next step would use fictional text and simulated room changes to ask users who they expect to receive a message. That would test whether the interface communicates its rule. It would provide no evidence about clinical effectiveness.

## Reproduction

Run benchmarks.mjs and sum the three count columns in room.csv by policy. Filter the roster rows with a stale send to inspect the six cases.

## Sources

1. [Limbago JJ, Welsch R, Muller F, Di Francesco M. Don’t They Really Hear Us? A Design Space for Private Conversations in Social Virtual Reality. IEEE TVCG (2025).](https://doi.org/10.1109/TVCG.2025.3549844)

OpenAI Codex assisted with study design, code, execution, analysis and drafting. The cases are synthetic. No human participants were tested.

