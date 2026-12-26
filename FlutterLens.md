# What a white background hides in Flutter Lens

Mulugeta Gebrekirstos Berhe · Software experiment · Working paper · December 2026

This report studies the public Flutter Lens comparison module at revision 89b92a4. It uses generated pixel fixtures and includes no screenshots from customer applications.

## A change that disappears on white

Consider a white icon intended for a dark toolbar. A designer changes the icon from transparent to opaque. Against white, the two versions look identical. Against black, the icon appears. A screenshot comparison tool must make a choice about the background when its inputs still contain transparency.

Flutter Lens provides a way to compare images of Flutter interfaces. Its comparison module composites each input over white and counts a pixel when the largest colour channel difference exceeds a threshold [1]. This note asks how often the decision changes in a controlled set of transparency tests when the intended surface is black.

## A reproducible set of inputs

Each pair begins with a transparent pixel. The second pixel has the same grey level and one of 256 opacity values from 0 through 255. Five grey levels cover black, two intermediate shades, a near midpoint and white. The exact values are 0, 64, 127, 191 and 255. Together they give 1,280 pairs per threshold.

The harness passes each pair directly through the Flutter Lens PNG encoder and comparator. It then computes a second pair with the black background already applied. For a grey level g and opacity a, the resulting channel on black is g times a divided by 255, rounded to the nearest integer. Both images in this second pair are fully opaque.

## Decision and cross-check

Thresholds of 0, 8 and 32 give 3,840 paired decisions. The comparison uses a strict greater-than test. A difference equal to the threshold does not count. The script checks the white-background difference against the rounded value of (255 minus g) times a divided by 255. This calculation follows ordinary source-over compositing for an opaque background [2].

## A count can conceal opposite decisions

Each row totals 1,280 pairs. A white-only change is visible to the comparator on white alone. A black-only change is the reverse.

|Threshold|Both|White only|Black only|Neither|
|---|---|---|---|---|
|0|762|257|256|5|
|8|682|270|269|59|
|32|442|310|309|219|

At threshold zero, the white comparison marks 1,019 changes. The black comparison marks 1,018. The totals differ by just one, yet the two decisions disagree on 513 pairs. Aggregate counts alone would obscure that disagreement.

## How to use the result

For a white pixel with opacity 255, the change from fully transparent produces zero difference on white and 255 on black. A black pixel at the same opacity gives the reverse. Both results follow directly from the background choice. Neither background can stand in for every intended surface.

For an icon with a known destination, a useful test would flatten both versions onto that surface before comparison. For a reusable overlay, separate light and dark fixtures can show which changes depend on the background. These steps address an input choice. The experiment found no arithmetic mismatch in the tested comparisons.

## Limits and reproduction

The fixture set deliberately spans opacity uniformly. It cannot estimate how often these cases occur in applications. It also cannot determine whether a person perceives a change, whether a layout is usable or whether a coding assistant repairs a defect. A screen already rendered to fully opaque pixels falls outside the transparency problem studied here.

Run benchmarks.mjs against the pinned Flutter Lens checkout. Group lens.csv by threshold, white and black. Every row represents one synthetic pixel pair under a single threshold.

## Sources

1. [Flutter Lens. PNG comparison module, revision 89b92a4.](https://github.com/mullermnm/flutter-lens/blob/89b92a4d38e7c1701bb1b821fc0eb6356cd352c2/skills/flutter-lens/scripts/png.mjs)

2. [W3C. Compositing and Blending Level 1, section 5.1.](https://www.w3.org/TR/compositing-1/#simplealphacompositing)

OpenAI Codex assisted with study design, code, execution, analysis and drafting. The cases are synthetic. No human participants were tested.

