# Testing interactive software under changing conditions

**Mulugeta Gebrekirstos Berhe** · Five technical reports · December 2026

[Read the PDF](TechnicalReports.pdf) · [Zenodo record](https://doi.org/10.5281/zenodo.25666293) · [Reproduce the checks](#reproduce-the-checks)

A student taps Earth, then Jupiter. The lesson ends on Jupiter, even though the player briefly requested Earth’s narration. A screenshot of the final frame would pass. Recording playback requests reveals the error.

![Earth finishes loading after the student has switched to Jupiter. Only the earlier selector requests Earth audio. Both finish on Jupiter.](figures/lesson-timing.svg)

## Five studies

Each report identifies a condition that can change a result and provides the underlying rows. The AR School and Flutter Lens checks run code from pinned revisions. The other three use self-contained models.

| Report | Finding | Evidence |
| --- | --- | --- |
| [AR School](ARSchool.md) | In 728 simulated switches per revision, the two selectors requested obsolete audio 546 and 0 times, respectively. | [Events](astronomy.csv) · [Assets](assets.csv) |
| [Spoken exams](SpokenExams.md) | Waiting for final speech results reduced incorrect endpoints from 72 to 0 across 144 scripted sequences. | [Navigation](speech.csv) |
| [Forearm anatomy](ForearmViews.md) | Every test angle in one schedule was 15° from a practice view. The second schedule covered 15° to 90°. | [Angles](views.csv) |
| [Virtual rooms](VirtualRooms.md) | Rechecking the audience before delivery prevented a newly added guest from receiving an earlier summary in the simulation. | [Decisions](room.csv) |
| [Flutter Lens](FlutterLens.md) | At threshold zero, the two backgrounds differed by one in total changes but disagreed on 513 of 1,280 pixel pairs. | [Pixels](lens.csv) |

## Reproduce the checks

To verify the supplied tables, run `node verify.mjs` from the repository root. To rebuild the data, use a fresh checkout with Git and Node.js 24.14.0. The following commands rewrite the CSV files in that checkout.

```sh
git clone https://github.com/mullermnm/AR-school.git
git clone https://github.com/mullermnm/flutter-lens.git
git -C flutter-lens checkout --detach 89b92a4d38e7c1701bb1b821fc0eb6356cd352c2
node astronomy.cjs AR-school
node benchmarks.mjs flutter-lens
node verify.mjs
```

[astronomy.cjs](astronomy.cjs) compares revisions `c322017` and `335943c` by simulating model downloads and recording player calls. [benchmarks.mjs](benchmarks.mjs) runs the other four studies. [verify.mjs](verify.mjs) checks the tables against the generated rows.

## Provenance and limits

The astronomy, accessible examination, anatomy and virtual room topics grew out of separate group projects at Mekelle University. Credit for those earlier projects belongs to their respective student groups. This collection presents subsequent technical analyses and proposed designs. The original university reports, individual student details and private implementation files are excluded. The Flutter Lens note examines a separate public software project. These are working papers without peer review.

OpenAI Codex assisted with study design, source review, script generation, synthetic test construction, execution, analysis, writing and formatting across all five reports. The scripts, inputs and output tables document the computations. No human participants took part in these tests. The writing workflow used the Scientific Writing skill described by [Kassis, Agarwal, He, Patel and Brueckner (2026), Scientific Agent Skills](https://doi.org/10.48550/arXiv.2609.00065).

## Citation and reuse

Berhe, Mulugeta Gebrekirstos (2026). *Testing interactive software under changing conditions*. Technical report collection, version 1.0. [DOI 10.5281/zenodo.25666293](https://doi.org/10.5281/zenodo.25666293) · [Original release](https://github.com/mullermnm/interactive-software-studies/releases/tag/v1.0).

The original materials in this collection are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Linked software and cited works retain their own terms.
