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

The home page trace is the actual Jump 1 recording, and looking at its raw counts shows why the envelopes look the way they do. The raw signal sits near 450 counts from about 3 s to 12 s, drifts down to about 300 counts by 15 s, then steps up to about 355 counts at 16.2 s. Filtering to the 20–450 Hz band, where muscle activity lives, leaves only about ±1–2 counts for the whole recording, with no clear burst at ground contact (10.88 s). The 6 Hz envelope is therefore mostly tracking this slow baseline movement rather than muscle activation.

The step at 16.2 s is the only sudden event in the file and may be cable or electrode motion. Checking electrode contact and placement, and which output pin is logged, is the first step before re-collecting.

## EMG Aligned to Landing

Shifting every trial so that its own landing sits at 0 s (see Methods) shows two different things at two time scales: what happens across the whole recording, and what happens during the roughly one-second jump itself.

![EMG linear envelope aligned to landing, without band (Jump 1–3) {wide}](emg_aligned_without_band.png)

![EMG linear envelope aligned to landing, with band (Band 1–3) {wide}](emg_aligned_with_band.png)

### Whole Recording

Across the full recordings, the largest changes do not happen at landing. In both conditions, most trials show a deep dip and a multi-second plateau between about 2 and 5 s after landing, after the jump is over and the subject is standing still. Before landing, the trials also sit at very different baselines (roughly 10–65 counts). Once the trials are aligned, these slow swings clearly do not line up with the movement, which supports our earlier reading that they are baseline drift rather than muscle activity.

### During the Jump

Within the jump window, the changes are much smaller than the drift, but some trials show patterns that match the phases of the movement.

Band 1 shows the clearest pattern. Activity rises while the subject prepares to leave the box, peaks briefly during the landing phase near maximum knee flexion (about +0.1 s), dips, then climbs through push-off to its highest point around toe-off (about +0.38 s). It falls during flight and rises again after the second landing. Rising calf activity during push-off and landing is what we would expect, since the gastrocnemius plantarflexes the ankle to push off and helps absorb the landing.

Jump 2 rises during the drop, before contact, and stays high through landing. It dips slightly around the jump peak and rises again after the second landing. Jump 3 peaks just before landing (about −0.1 s), which could reflect pre-landing activation, then gradually declines. Jump 1, Band 2, and Band 3 stay nearly flat, changing by only a few counts across the whole jump.

The condition means reflect this: the no-band mean rises by about 10 counts across the drop and then stays level, while the band mean rises slightly into toe-off and again after the second landing.

### What This Does and Doesn't Show

Alignment makes the movement phases comparable across trials, but it does not remove the measurement problems described above. The differences between individual trials (baselines from about 35 to 75 counts in the jump window) are larger than any difference between the band and no-band conditions, so we cannot conclude that the band changed gastrocnemius activation. Because the envelope still includes slow drift, only the shape of each trace within the one-second jump window is meaningful, not its absolute level. The patterns in Band 1, Jump 2, and Jump 3 are encouraging signs that the sensor can pick up phase-related activity, and they are worth confirming with cleaner recordings.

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

