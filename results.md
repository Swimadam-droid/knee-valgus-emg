---
title: Results
subtitle: EMG envelopes and LESS scores for three trials per condition.
---

## Envelopes show slow, seconds-long swings

![EMG linear envelope, without band (Jump 1–3)](images/envelope-no-band.jpg)

- Baseline of about 35–60 counts for the first ~8 s
- Every trial dips to near 0 between 12 and 14 s, then rises to a plateau of about 100–120 counts lasting several seconds
- A drop jump lasts about 1 s, so the multi-second plateaus are baseline drift left by subtracting one mean

> The landing itself lines up with OpenCap once synced; the slow swings around it are drift.

## Same drift pattern with the band

![EMG linear envelope, with band (Band 1–3)](images/envelope-band.jpg)

- Baselines of about 10–55 counts before ~9 s
- All three trials dip to near 0 between 13 and 14 s, then plateau at about 55–100 counts
- Plateau levels are lower than without the band, but this difference comes from drift, not muscle bursts

> Next we’ll use the MyoWare’s built-in envelope (ENV), which is rectified and smoothed in hardware, to confirm the activation pattern.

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

Higher LESS = more landing errors

## Diving deeper into LESS metrics

![Left vs. right medial knee valgus at max displacement, per trial](images/knee-valgus-asymmetry.jpg)
