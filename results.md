---
title: Results
subtitle: EMG envelopes, LESS scores for all six trials, and a left–right hip adduction asymmetry.
---

## Envelopes Show Slow, Seconds-Long Swings

![EMG linear envelope, without band (Jump 1–3) {wide}](envelope-no-band.jpg)

The envelopes are plotted in counts, the raw output of the board's analog-to-digital converter (ADC), which is proportional to voltage but not in calibrated units. We expected a burst right at ground contact. Instead, the envelopes show slow swings lasting several seconds. Each trial holds a baseline of about 35–60 counts for the first ~8 s, dips to near 0 between 12 and 14 s, and then rises to a plateau of about 100–120 counts that lasts several seconds. A drop jump lasts about 1 s, so these multi-second plateaus are baseline drift left over from subtracting a single mean, not muscle activity. The landing itself lines up with OpenCap once synced; the slow swings around it are drift.

## Same Drift Pattern with the Band

![EMG linear envelope, with band (Band 1–3) {wide}](envelope-band.jpg)

The banded trials follow the same pattern. Baselines sit at about 10–55 counts before ~9 s, and all three trials dip to near 0 between 13 and 14 s before plateauing at about 55–100 counts. The plateaus are lower than without the band, but this difference comes from drift, not muscle bursts, so comparing the banded and non-banded trials shows minimal differences. Re-collecting with the MyoWare's built-in envelope (ENV), which is rectified and smoothed in hardware, would confirm the activation pattern.

## A Closer Look at the Raw Jump 1 Signal

The home page trace is the actual Jump 1 recording, and looking at its raw counts shows why the envelopes look the way they do. The raw signal sits near 450 counts from about 3 s to 12 s, drifts down to about 300 counts by 15 s, then steps up to about 355 counts at 16.2 s. Filtering to the 20–450 Hz band, where muscle activity lives, leaves only about ±1–2 counts for the whole recording, with no clear burst at ground contact (11.13 s). The 6 Hz envelope is therefore mostly tracking this slow baseline movement rather than muscle activation.

The step at 16.2 s is the only sudden event in the file and may be cable or electrode motion. Checking electrode contact and placement, and which output pin is logged, is the first step before re-collecting.

## LESS Scores by Condition

[[less-chart]]

| Trial | LESS score |
| --- | ---: |
| Jump 1 | 9 |
| Jump 2 | 12 |
| Jump 3 | 9 |
| Band 1 | 12 |
| Band 2 | 12 |
| Band 3 | 11 |

A higher LESS score means more landing errors. The regular jumps averaged 10.0 ± 1.7 and the banded jumps averaged 11.7 ± 0.6:

| Condition | Mean ± SD |
| --- | ---: |
| Regular jumps (no band) | 10.0 ± 1.7 |
| Banded jumps | 11.7 ± 0.6 |

This difference was **not statistically significant** (Welch's t-test, p ≈ 0.23, n = 3 per condition).

### What the Statistics Mean

Welch's t-test asks whether the 1.7-point gap between the averages could just be trial-to-trial variation. A p-value of about 0.23 means that if the band truly did nothing, a gap this large would still show up about 23% of the time by chance, well above the usual 5% cutoff. So the band result is a trend in the expected direction, not a confirmed effect. We used Welch's version because it doesn't assume both conditions vary by the same amount (here the SDs are 1.7 and 0.6), and with only three trials per condition any test has very little power.

### Interpreting the Scores

We see a slight increase in LESS score for the banded jumps, which aligns with the added valgus force introduced by the band. In youth soccer athletes, a LESS score of 5 or more best flagged higher ACL injury risk [11], and all six of our trials scored well above that. It is possible our particular subject is at higher risk, but it is also possible that the jump we added to the protocol after landing is causing the subject to brace differently for ground impact. The subject was not told what mechanical metric we were looking at, and thus did not know that their knee angles were of interest in this study.

## Diving Deeper into LESS Metrics: Left–Right Hip Adduction

![Peak hip adduction (°) during landing, left vs. right leg, per trial. This is the value OpenLESS uses for its medial knee position (valgus) criterion {wide}](knee-valgus-asymmetry.jpg)

For its medial knee position (valgus) criterion, OpenLESS reports the **peak hip adduction angle** of each leg during the landing: how far each thigh angles inward toward the midline [15]. This is a hip angle, not a direct knee valgus angle; the Methods page explains why. Splitting it by leg shows a clear asymmetry:

<!-- Values below are read off the chart (about ±0.3°). Replace with the exact OpenLESS numbers if you have them. -->

| Trial | Left leg (°) | Right leg (°) | Right − left (°) |
| --- | --- | --- | --- |
| Jump 1 | 6.6 | 8.2 | 1.6 |
| Jump 2 | 0.8 | 8.0 | 7.2 |
| Jump 3 | 2.3 | 10.8 | 8.5 |
| Band 1 | 2.0 | 10.1 | 8.1 |
| Band 2 | 2.6 | 12.9 | 10.3 |
| Band 3 | 3.3 | 11.2 | 7.9 |
| **Average, no band** | **3.2** | **9.0** | **5.8** |
| **Average, band** | **2.6** | **11.4** | **8.8** |

*Values read from the chart above, to within about 0.3°.*

The right thigh angled inward more in every trial, 6 out of 6, by about 7° on average; only Jump 1 was close to symmetric. The band increased right-side adduction but not left: right hip adduction rose by about 2.4° with the band, while the left stayed about the same, so the band pulled harder on the side that already angled inward. OpenLESS flags this kind of gap itself, since its asymmetrical-loading criterion counts an error when peak hip adduction differs by more than 5° between legs [15]; that was true in 5 of our 6 trials. The pattern is also unlikely to be chance. If each trial were a coin flip for which side angled inward more, all six landing on the same side would happen only about 3% of the time, although that describes this subject on this day, not people in general.

The total LESS score says *that* someone lands poorly. The per-leg values say *where*, which is what a trainer needs to act on. The Discussion covers why this matters for ACL screening.

