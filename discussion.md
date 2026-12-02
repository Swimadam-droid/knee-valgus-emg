---
title: Discussion
subtitle: What the scores suggest, what limits them, and where this goes next.
---

## LESS scores

On average, the banded jumps produce higher LESS scores, which increase the likelihood of ACL injury. This data may or may not be significant due to our sample sizes, but it provides the basis for potential future research into how adding valgus resistance impacts knee alignment. This result aligns with our expectations because the band promotes knee valgus through an unnatural landing position. While the band in our experiment is an external force added to the knee to simulate valgus, sporting situations may result in similar landing scenarios. These high intensity landing scenarios, with additional sporting factors, may exacerbate the forces experienced by the ACL. With this in mind, sporting trainers and physical therapists can work with players to strengthen surrounding muscles to minimize the chance of ACL strain upon landing.

## Medial knee valgus asymmetry

Even with our singular subject, we were able to identify a specific and obvious asymmetry in the knee angles of the subject, which is already an established risk factor for ACL injury. Our subject, across all trials, had a higher degree of knee valgus in the right knee than in the left knee. For many of the trials, the right knee valgus was many times greater than the left. Since this metric is already part of the LESS analysis, it provides another way for trainers and physical therapists to not only understand overall risk, but also specific mechanical targets without adding extra steps to the protocol.

## What the EMG can and can't tell us yet

The EMG pipeline works end to end: the board logs at 1000 Hz, the LED sync places ground contact in EMG time, and the envelope processing runs in MATLAB. But in the current recordings the envelope mostly follows slow baseline drift, and the raw signal shows little muscle activity around landing (see Results). Until the signal is re-collected, the band vs. no-band muscle comparison can't be made, and the LESS results carry the conclusions of this project.

## Limitations

- One healthy, female, non-athlete subject (our motivation is female athletes)
- Three trials per condition (too few for statistics)
- One muscle (gastrocnemius); quadriceps or hamstrings not measured
- Wired USB tether adds cable-motion artifact
- No maximum voluntary contraction normalization, so amplitude is in ADC counts
- Band force not measured

## Current standing

- We have a low-cost EMG kit and two smartphones that can be time-synced with an LED start signal, so muscle activity can be lined up with landing events
- We have yet to measure any difference in gastrocnemius activation with the valgus band
- If confirmed, this setup could bring muscle-level landing screening outside the lab, to teams and clinics without motion-capture equipment

## Next steps

- Recollect trials logging the MyoWare ENV output
- Compare band vs. no-band activation in a window around ground contact

## Future recommendations

- Test female athletes with the same drop-jump protocol, so results apply to the group most at risk for ACL injury
- Add quadriceps and hamstrings with extra MyoWare sensors on the same clock, to show co-contraction around the knee, not just the calf
- Normalize to maximum voluntary contraction by recording a maximal contraction each session, so activation is comparable across sessions and subjects
- Test on a variety of surfaces (turf, hardwood, sand) to analyze how these surfaces impact LESS score and support surface-specific training

## AI usage

- Generative AI (Claude) was used to troubleshoot the MyoWare kit setup and Arduino upload errors
- AI provided input for changes to the MyoWare Arduino logging sketch (LED sync, timestamps, wired data communication) and our MATLAB processing scripts (DC offset removal); we ultimately wrote and verified all code
- AI was also used to build this website from our presentation
