# When the wrong planet finishes loading

Mulugeta Gebrekirstos Berhe · Software experiment · Working paper · December 2026

The original AR School astronomy project was developed at Mekelle University as group coursework. This report examines a later software change in the public repository.

## The sound that a final screenshot misses

A student selects Earth, then Jupiter. Earth takes longer to load. If each download can update the screen whenever it finishes, Earth can displace Jupiter. A subtler failure occurs when Earth finishes first. The screen eventually shows Jupiter, yet the app can start the Earth narration after the student has already selected Jupiter.

The experiment tests whether one check on the most recent selection can prevent both errors. Across 728 scripted switches, the earlier implementation ended on the wrong lesson 364 times and requested obsolete narration 546 times. The revised implementation recorded zero of either event in the same cases.

## How the test works

AR School pairs each of 14 models with a narration file [1]. Each lesson can precede 13 others. The test visits all 182 ordered pairs under four schedules per revision. In the first schedule the first lesson finishes before the second click. In the next two, both clicks occur before either load finishes. The callbacks then run in click order or in reverse. In the last schedule, the second lesson is already in memory.

A Node.js harness executes the original interface functions with substitutes for the scene, model loader and audio player. It releases pending callbacks in a specified order. It records the final model, the last audio request and every playback request made after the second click. The expected selection is always the second lesson.

## The change

The revised handler gives each click a unique token, including clicks on cached lessons. When a pending load resumes, it checks that its token still belongs to the current selection. An expired request can finish loading without changing the scene or starting speech. This is a specific use of the stale-response check described in the React documentation [2].

## Results by loading order

Each cell counts switches out of 182. A stale audio request means that the player received a call for the first lesson after the second click. The same switch can have both errors.

|Schedule|Old end error|Old stale audio|New end error|New stale audio|
|---|---|---|---|---|
|First finishes early|0|0|0|0|
|Click order|0|182|0|0|
|Reverse order|182|182|0|0|
|Second cached|182|182|0|0|

The click-order row explains the gap between the totals. The old player requested Earth and then Jupiter. A final screenshot and a check of the last audio file would both pass. The playback log alone captures the unwanted first request.

## What the result establishes

A test of an interactive lesson should check the sequence of actions as well as the final image. The revised handler prevented the two specified failures in every enumerated schedule. These counts describe deliberately balanced test cases. Actual frequencies depend on devices, network delays and user behaviour.

The player records calls. It cannot establish that a student heard sound or that audio already playing stopped at the next click. The harness also excludes load failures, repeated selection of the same lesson and physical tracking. A device study could record the interval between the second tap and the last audible sample from the earlier lesson.

## Reproduction

Run astronomy.cjs against the public history in [1]. The two revisions begin c322017 and 335943c. In astronomy.csv compare final_model with second, then check whether first occurs in the playback sequence. The assets.csv file maps lesson order to model and sound paths.

## Sources

1. [AR School. Source, revision comparison and lesson handler.](https://github.com/mullermnm/AR-school/compare/c32201757486d5d96eddcfe98ac9f3f3a8a1fdf6...335943c8df7b43a3860e69bd8500398e1dba8712)

2. [React. Fetching data with Effects.](https://react.dev/reference/react/useEffect#fetching-data-with-effects)

OpenAI Codex assisted with study design, code, execution, analysis and drafting. The cases are synthetic. No human participants were tested.

