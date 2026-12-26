# How unfamiliar is a new view of the forearm?

Mulugeta Gebrekirstos Berhe · Study design · Working paper · December 2026

A group proposal at Mekelle University explored augmented reality in anatomy teaching. This design adds a reproducible schedule for a future evaluation. No participant data from the proposal are used.

## A problem with a familiar test

A student can identify the radius on a labelled forearm and still struggle to distinguish it from the ulna when the labels disappear. A teacher might rotate the model and ask the student to try again. Does a small rotation create a useful test of learning?

Consider two lessons that each reserve twelve camera positions for a later test. One leaves every test position only 15 degrees from a practice view. The other includes positions up to 90 degrees away. Both can truthfully describe all twelve positions as unseen. This design note shows how to measure the difference before recruiting students.

## Why control the camera angle?

Garg and colleagues studied spatial learning with multiple views of an anatomical object [1]. Koh and colleagues examined spatial ability and colour cues in anatomy tasks [2]. These studies motivate controlling both viewpoint and visual guidance. They do not establish which practice sequence will work best for the forearm.

## Constructing a test set

Assume a fixed forearm model and a camera moving along a circle at constant elevation and distance. Divide the circle into 24 positions spaced 15 degrees apart. In the alternating plan, practice uses every other position. In the adjacent plan, practice uses twelve consecutive positions. The remaining twelve positions form the test set.

For each test angle, measure the smaller arc to each practice angle and retain the shortest distance. For example, 345 degrees and 0 degrees are 15 degrees apart. Repeat each plan from all 24 starting positions. Pair each test view with each of the two target bones. Each plan produces 24 times 12 times 2, or 576 prompts. These are scheduled prompts, with no learner scores.

## The geometry of the two plans

The table counts prompts grouped by distance to the closest practice view. The 24 starting positions make every absolute test angle equally frequent in both plans.

|Nearest view|15°|30°|45°|60°|75°|90°|
|---|---|---|---|---|---|---|
|Alternating|576|0|0|0|0|0|
|Adjacent|96|96|96|96|96|96|

For the adjacent plan, the two ends of the unseen arc are close to practice. Its middle lies farthest away. Pooling all test scores could hide a system that performs well only at small rotations. Conversely, the alternating plan cannot reveal performance beyond 15 degrees.

## A proposed phone-based evaluation

Begin with an anatomy instructor checking that each target is visible and unambiguous. If the bones overlap in some views, remove those prompts under a rule set before testing. Recompute the distance table after exclusions. Angular distance alone cannot determine the difficulty of identifying a bone.

In a future comparison, give both groups the same available practice views and time. One group follows a fixed order. In the other, an error changes the next view and successful attempts gradually remove labels. Keep separate logs of the views actually seen. Reserve the same test set for both groups and prevent the practice software from showing it.

A week later, ask each student to identify the target in unlabelled views. Report accuracy per learner by distance, with counts of missing responses. This would test a combined teaching strategy. Isolating the effect of fading labels would require a separate comparison. The schedule cannot establish a benefit over cadaver teaching.

## Reproduction

Run benchmarks.mjs and group views.csv by plan and nearest_practice_deg. Check that each test angle occurs 24 times within each plan.

## Sources

1. [Garg AX, Norman G, Sperotable L. How medical students learn spatial anatomy. The Lancet (2001).](https://doi.org/10.1016/S0140-6736(00)03649-7)

2. [Koh MY, Tan GJS, Mogali SR. Spatial ability and 3D model colour-coding affect anatomy performance. Scientific Reports (2023).](https://doi.org/10.1038/s41598-023-35046-2)

OpenAI Codex assisted with study design, code, execution, analysis and drafting. The cases are synthetic. No human participants were tested.

