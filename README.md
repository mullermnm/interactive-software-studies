# Testing interactive software under changing conditions

**Mulugeta Gebrekirstos Berhe** · Five technical reports · December 2026

[Read the collection](TechnicalReports.pdf) · [Archived version 1.0](https://doi.org/10.5281/zenodo.25666293) · [Reproduce the checks](#reproduce-the-checks)

A student taps Earth, then Jupiter. The screen ends on Jupiter, but Earth’s narration starts after the second tap. A screenshot of the final frame misses the error.

These studies ask which events a test needs to record when timing, viewpoint, audience or background changes. Each report links a specific question to executable checks and the rows behind the result.

## Studies and evidence

| Study | What the check reveals | Data |
| --- | --- | --- |
| [AR School](ARSchool.md) | In 728 scripted switches per revision, the earlier selector requested obsolete narration 546 times. The revised selector did so zero times. | [Switches](astronomy.csv) · [Assets](assets.csv) |
| [Spoken exams](SpokenExams.md) | Acting on interim speech results ended on the wrong question in 72 of 144 sequences. Waiting for final results eliminated those errors in this model. | [Events](speech.csv) |
| [Forearm anatomy](ForearmViews.md) | In one practice schedule every test view was 15° from a familiar view. The alternative spanned 15° to 90°. | [View schedules](views.csv) |
| [Virtual rooms](VirtualRooms.md) | A delayed summary could reach a new guest after approval. Checking the audience before delivery prevented those cases in the simulation. | [Delivery decisions](room.csv) |
| [Flutter Lens](FlutterLens.md) | At threshold zero, white and black backgrounds produced almost identical totals but different decisions for 513 of 1,280 pixel pairs. | [Pixel comparisons](lens.csv) |

The astronomy and Flutter Lens checks execute code from pinned repositories. The other three studies use self-contained models. The results characterize synthetic cases. No students, patients or private records were involved.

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

Berhe, Mulugeta Gebrekirstos (2026). *Testing interactive software under changing conditions*. Technical report collection, version 1.0. [DOI 10.5281/zenodo.25666293](https://doi.org/10.5281/zenodo.25666293) · [Original release](https://github.com/mullermnm/interactive-software-studies/releases/tag/v1.0).

The original materials in this collection are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Linked software and cited works retain their own terms.
