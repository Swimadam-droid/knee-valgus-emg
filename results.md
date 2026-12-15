---
title: Results
subtitle: EMG envelopes, LESS scores for all six trials, and a left–right hip adduction asymmetry.
---

## Envelopes Show Slow, Seconds-Long Swings

![EMG linear envelope, without band (Jump 1–3) {wide}](envelope-no-band.jpg)

The y-axis is in ADC counts, the raw number the board records. We expected a spike right when the subject landed, but there isn't one. Instead, each trial makes slow changes that last several seconds: it sits around 40–70, drops close to 0 at 12–14 s, then rises to about 100–120. A jump takes about 1 second, so these slow changes can't be the muscle. They're **drift**, meaning the sensor's resting reading slowly wanders up and down on its own during the recording. To check, we filtered out the slow changes in Jump 1 and kept only the fast ones that muscle activity produces. Almost nothing was left, and there was still no spike at landing. So these plots mostly show drift, not muscle activity.

## Same Drift Pattern with the Band

![EMG linear envelope, with band (Band 1–3) {wide}](envelope-band.jpg)

The banded trials show the same drift: about 10–55 counts before ~9 s, a dip near 0 at 13–14 s, then a plateau of about 55–100 counts. The lower plateaus come from drift, not muscle activity, so the two conditions can't be compared on these plots. Re-collecting with the MyoWare's built-in envelope (ENV) output would avoid this.

## EMG Aligned to Landing

Here each trial is shifted so its landing sits at 0 s (see Methods). The top panel shows the whole recording; the bottom zooms in on the jump.

![EMG linear envelope aligned to landing, without band (Jump 1–3) {wide}](emg_aligned_without_band.png)

![EMG linear envelope aligned to landing, with band (Band 1–3) {wide}](emg_aligned_with_band.png)

### Whole Recording

The biggest changes happen 2–5 s after landing, when the subject is standing still, and they don't line up between trials. That confirms they're drift, not muscle activity.

### During the Jump

Changes during the jump are much smaller than the drift, but some trials follow the phases of the movement.

Band 1 shows the clearest pattern. Activity rises while the subject prepares to leave the box, peaks briefly during the landing phase just before maximum knee flexion (about +0.1 s), dips, then climbs through push-off to its highest point around toe-off (about +0.38 s). It falls during flight and rises again after the second landing. That fits the gastrocnemius's job of pushing off and absorbing landings.

Jump 2 rises during the drop and stays high through landing, dips near the jump peak, and rises after the second landing. Jump 3 peaks just before landing (about −0.1 s), possibly pre-landing activation, then declines. Band 2 rises gently, by about 8 counts, through push-off and flight. Jump 1 and Band 3 stay nearly flat, changing by only a few counts across the whole jump. On average, the no-band mean rises about 10 counts during the drop and then stays level, while the band mean rises slightly into toe-off and again after the second landing.

### What This Does and Doesn't Show

Trials differ from each other (about 35–80 counts during the jump) more than the conditions do, so we can't say the band changed calf activation. Because of drift, a trial sitting higher or lower than another doesn't mean its muscle was working harder. What we can look at is whether a trial rises or falls at certain points in the jump. Band 1, Jump 2, and Jump 3 suggest the sensor can pick up phase-related activity, which is worth confirming with cleaner recordings.

## LESS Scores by Condition

[[less-chart]]

| Trial | LESS score |
| --- | --- |
| Jump 1 | 9 |
| Jump 2 | 12 |
| Jump 3 | 9 |
| Band 1 | 12 |
| Band 2 | 12 |
| Band 3 | 11 |

A higher LESS score means more landing errors.

This difference was **not statistically significant** (Welch's t-test, p ≈ 0.23, n = 3 per condition).

### What the Statistics Mean

A p-value of 0.23 means that if the band did nothing, a gap this large would still appear about 23% of the time by chance, well above the usual 5% cutoff. So the band result is a trend, not a confirmed effect. We used Welch's t-test because the two conditions vary by different amounts (SD 1.7 vs. 0.6). With only three trials per condition, even a real effect of the band would be hard to detect, so more trials are needed before drawing a conclusion.

### Interpreting the Scores

Scores rose slightly with the band, as expected from the added valgus force. All six trials were well above the 5+ risk threshold from youth soccer athletes [13]. Our subject may be at higher risk, or the second jump we added after landing may change how she braces for impact. The subject also knew we were studying knee alignment, which may have changed how she landed.

## Left–Right Hip Adduction

![Peak hip adduction (°) during landing, left vs. right leg, per trial {wide}](knee-valgus-asymmetry.jpg)

OpenLESS also reports peak hip adduction for each leg, the value behind its knee valgus criterion (see Methods) [17]. Splitting it by leg shows a clear asymmetry:

| Trial | Left leg (°) | Right leg (°) | Right − left (°) |
| --- | --- | --- | --- |
| Jump 1 | 6.6 | 8.2 | 1.6 |
| Jump 2 | 0.8 | 8.0 | 7.2 |
| Jump 3 | 2.3 | 10.8 | 8.5 |
| Band 1 | 2.0 | 10.1 | 8.1 |
| Band 2 | 2.6 | 12.9 | 10.3 |
| Band 3 | 3.3 | 11.0 | 7.7 |
| **Average, no band** | **3.2** | **9.0** | **5.8** |
| **Average, band** | **2.6** | **11.3** | **8.7** |

In every trial, the right thigh angled inward more than the left, by about 7° on average. OpenLESS counts a difference of more than 5° between legs as a landing error, and 5 of the 6 trials crossed that line [17]. With the band, the right leg's average rose from 9.0° to 11.3°, while the left leg's barely changed (3.2° to 2.6°), so the average gap between legs grew from 5.8° to 8.7°. This only describes one subject on one day, but it shows the per-leg values can point to *where* a landing goes wrong, not just *that* it does.
