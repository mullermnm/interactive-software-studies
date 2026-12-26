# Testing interactive software under changing conditions

**Mulugeta Gebrekirstos Berhe** · December 2026 · [Read the five working papers](TechnicalReports.pdf)

An app can end on the correct screen after doing the wrong thing along the way. A lesson can request the wrong audio. A voice command can move a student to another question and back. These five technical notes examine what to measure when the input, timing or surrounding context changes.

| Report | What to check | Evidence |
| --- | --- | --- |
| [AR School](ARSchool.md) | Did the first narration start after the second selection? | [Playback and model traces](astronomy.csv) |
| [Spoken exams](SpokenExams.md) | Did a provisional command cause an extra move? | [Synthetic navigation events](speech.csv) |
| [Forearm anatomy](ForearmViews.md) | How far is each test viewpoint from practice? | [Camera schedules](views.csv) |
| [Virtual rooms](VirtualRooms.md) | Who could receive a delayed summary? | [Audience transitions](room.csv) |
| [Flutter Lens](FlutterLens.md) | Can a white backdrop hide a visible change? | [Pixel decisions](lens.csv) |

## Reproduce the checks

Use Git and Node.js 24.14.0. Run the commands from this directory in a fresh copy. The scripts rewrite the CSV files beside them. No npm packages, user sessions, private repositories, mobile devices or clinical records are required.

```sh
git clone https://github.com/mullermnm/AR-school.git
git clone https://github.com/mullermnm/flutter-lens.git
git -C flutter-lens checkout --detach 89b92a4d38e7c1701bb1b821fc0eb6356cd352c2
node astronomy.cjs AR-school
node benchmarks.mjs flutter-lens
node verify.mjs
```

The astronomy harness executes the lesson handler from two pinned revisions, c322017 and 335943c. Inspect the source before execution. The model and audio paths in assets.csv are inventory entries. The harness simulates downloads and records player calls. The Flutter Lens experiment runs its published PNG comparator. The other three models are self-contained. Every count describes an enumerated test set. None measures how often a person experiences the issue.

## Provenance and limits

The astronomy, accessible examination, anatomy and virtual room topics grew out of separate group projects at Mekelle University. Credit for those earlier projects belongs to their respective student groups. This collection presents subsequent technical analyses and proposed designs. The original university reports, individual student details and private implementation files are excluded. The Flutter Lens note examines a separate public software project. These are working papers without peer review.

OpenAI Codex assisted with study design, source review, script generation, synthetic test construction, execution, analysis, writing and formatting across all five reports. The scripts, inputs and output tables document the computations. No human participants took part in these tests. The writing workflow used the Scientific Writing skill described by [Kassis, Agarwal, He, Patel and Brueckner (2026), Scientific Agent Skills](https://doi.org/10.48550/arXiv.2609.00065).

## Citation and reuse

Berhe, Mulugeta Gebrekirstos (2026). *Testing interactive software under changing conditions*. Technical report collection, version 1.0. [Repository](https://github.com/mullermnm/interactive-software-studies).

The original materials in this collection are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Linked software and cited works retain their own terms.
