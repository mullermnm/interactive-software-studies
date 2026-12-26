# One spoken command, two question changes

Mulugeta Gebrekirstos Berhe · Software experiment · Working paper · December 2026

This independent navigation model draws on a group examination project at Mekelle University. The accompanying model contains no original exam code, student responses or recordings.

## When a spoken instruction changes

On the first question of a three-question exam, a candidate says “next question”. A speech recognizer can report that phrase while it is listening and repeat it when the result becomes final. A screen that acts on both messages can take the candidate directly to question three.

A reproducible model compares two navigation rules. One acts on every recognized command. The other waits for a final result. In 144 scripted sequences per rule, the first rule ended on the wrong question in 72 cases. The second ended on the expected question in all 144. Six additional sequences show why recording the final question alone can miss a problem.

## From voice to a navigation event

The Web Speech API distinguishes interim hypotheses from final recognition results [1]. Interim hypotheses can change [2]. On an exam screen, moving the cursor can also change the question being read aloud. That makes a premature move consequential even if a later command reverses it.

The test uses lists of 3, 5 and 10 questions. It starts at every position and considers both directions. These 18 positions and two directions yield 36 starting cases. Each case receives one of four event sequences. A final command arrives alone, after one matching interim command, after two matching interim commands or after one interim command in the opposite direction.

## Scoring a sequence

The expected answer is the starting position shifted one step in the final direction, bounded by the first and last questions. The test records the ending position and the number of actual moves. An attempt to move beyond a boundary leaves the position unchanged.

Each rule sees the same sequences. There is one final command per sequence. All inputs are synthetic. No microphone, live examination, student records or speech engine are involved.

## Where the failures occur

The first two numeric columns count incorrect endings per 36 sequences. The last column counts correct endings with two moves under the immediate rule.

|Input before final|Immediate|Final only|Hidden detours|
|---|---|---|---|
|None|0|0|0|
|One matching|24|0|0|
|Two matching|24|0|0|
|One opposite|24|0|6|

At the first question, imagine an interim “next” followed by a final “previous”. The correct final position is still the first question. The immediate rule moves to the second question and back. The same pattern occurs at the opposite boundary. Across three list lengths, this produces six round trips that an endpoint check accepts.

## A design decision for an accessible exam

A useful separation is to let the interface acknowledge that it is listening while reserving movement for the final command. After moving, the system could announce the question number. This would give the candidate a way to confirm position without depending on a visible change.

Waiting for a final result can introduce delay. A recognizer can also finalize a wrong word, omit a result or return several final segments. This study assumes one final result and cannot decide how the interface should handle those situations. The next evaluation should include correction time, unintended navigation and recovery using the controls available to candidates with visual impairments.

## Reproduction

Run benchmarks.mjs and filter speech.csv by policy and interim pattern. Count rows where observed differs from expected. A second filter for correct endings and more than one move recovers the detours. The public model reproduces the transition rules independently and makes no estimate of error rates among actual students.

## Sources

1. [Web Speech API. Recognition results and events.](https://webaudio.github.io/web-speech-api/)

2. [MDN. SpeechRecognitionEvent results property.](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognitionEvent/results)

OpenAI Codex assisted with study design, code, execution, analysis and drafting. The cases are synthetic. No human participants were tested.

