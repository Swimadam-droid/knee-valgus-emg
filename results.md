---
title: Results
subtitle: EMG envelopes, LESS scores for all six trials, and a left–right knee asymmetry.
---

## Envelopes show slow, seconds-long swings

![EMG linear envelope, without band (Jump 1–3)](envelope-no-band.jpg)

- Baseline of about 35–60 counts for the first ~8 s
- Every trial dips to near 0 between 12 and 14 s, then rises to a plateau of about 100–120 counts lasting several seconds
- A drop jump lasts about 1 s, so the multi-second plateaus are baseline drift left by subtracting one mean

> The landing itself lines up with OpenCap once synced; the slow swings around it are drift.

## Same drift pattern with the band

![EMG linear envelope, with band (Band 1–3)](envelope-band.jpg)

- Baselines of about 10–55 counts before ~9 s
- All three trials dip to near 0 between 13 and 14 s, then plateau at about 55–100 counts
- Plateau levels are lower than without the band, but this difference comes from drift, not muscle bursts

> Next we'll use the MyoWare's built-in envelope (ENV), which is rectified and smoothed in hardware, to confirm the activation pattern.

## A closer look at the raw Jump 1 signal

The home page trace is the actual Jump 1 recording. Looking at the raw counts directly shows why the envelopes look the way they do:

- The raw signal sits near 450 counts from about 3 s to 12 s, drifts down to about 300 counts by 15 s, then steps up to about 355 counts at 16.2 s
- Filtering to the 20–450 Hz band, where muscle activity lives, leaves only about ±1–2 counts for the whole recording, with no clear burst at ground contact (11.13 s)
- So the 6 Hz envelope is mostly tracking this slow baseline movement rather than muscle activation

The step at 16.2 s is the only sudden event in the file and may be cable or electrode motion. Checking electrode contact and placement, and which output pin is logged, is the first step before re-collecting.

## LESS scores by condition

[[less-chart]]

| Trial | LESS score |
| --- | ---: |
| Jump 1 | 9 |
| Jump 2 | 12 |
| Jump 3 | 9 |
| Band 1 | 12 |
| Band 2 | 12 |
| Band 3 | 11 |

Higher LESS = more landing errors.

We see a slight increase in LESS score for the banded jumps, which aligns with the added valgus force introduced by the band. It is important to note that a patient would be considered at low risk for ACL injury when their LESS score is less than 4. It is possible our particular subject is at higher risk, but it is also possible that the jump we added to the protocol after landing is causing the subject to brace differently for ground impact. The subject was not told what mechanical metric we were looking at, and thus did not know that their knee angles were of interest in this study.

## Diving deeper into LESS metrics

![Left vs. right medial knee valgus at max displacement, per trial](knee-valgus-asymmetry.jpg)

One metric for LESS scores is the medial knee position / valgus at maximum displacement for each knee. By analyzing the valgus values for each trial for each knee, we can visualize a mechanical asymmetry in the subject. Although understanding the exact mechanism behind this and its meaning for injury prevention is beyond the scope of this project, it provides an example of how specific LESS metrics could be used to understand what the overall LESS analysis is telling us.
