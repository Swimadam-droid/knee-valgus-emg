---
title: Discussion
subtitle: What the scores suggest, what limits them, and where this goes next.
---

## LESS scores

On average, the banded jumps produce higher LESS scores, which are associated with higher ACL injury risk [11]. The difference was not statistically significant (p ≈ 0.23), so this is a trend rather than a confirmed effect, but it provides the basis for potential future research into how adding valgus resistance impacts knee alignment. This result aligns with our expectations because the band promotes knee valgus through an unnatural landing position. While the band in our experiment is an external force added to the knee to simulate valgus, sporting situations may result in similar landing scenarios. These high intensity landing scenarios, with additional sporting factors, may exacerbate the forces experienced by the ACL. With this in mind, sporting trainers and physical therapists could work with players to strengthen surrounding muscles to minimize the chance of ACL strain upon landing (this would need EMG on multiple muscles to confirm).

## Medial knee valgus asymmetry

Even with our singular subject, we were able to identify a specific and obvious asymmetry in the knee angles of the subject, which may be relevant to ACL risk. Our subject, across all trials, had a higher degree of knee valgus in the right knee than in the left knee. For many of the trials, the right knee valgus was many times greater than the left. Because knee valgus is already a LESS item, the same screening shows trainers which knee to target, with no extra steps. Valgus is only one of 17 items, though, so it points to a target but can't predict overall risk on its own.

## What the EMG can and can't tell us yet

The EMG pipeline works end to end: the board logs at 1000 Hz, the LED sync places ground contact in EMG time, and the envelope processing runs in MATLAB. But in the current recordings the envelope mostly follows slow baseline drift, and the raw signal shows little muscle activity around landing (see Results). Until the signal is re-collected, the band vs. no-band muscle comparison can't be made, and the LESS results carry the conclusions of this project.

## Limitations

- One healthy, female, non-athlete subject (our motivation is female athletes); a convenience sample recruited through a team member
- Three trials per condition (too few for a reliable statistical test)
- With one subject and 3 trials per condition, we can't tell whether the large left/right valgus differences reflect a consistent trait or trial-to-trial variation
- One muscle (medial gastrocnemius); quadriceps and hamstrings not measured
- Subject held the board during each jump so the LED stayed visible to the camera, which may have limited arm swing; electrode leads were taped to the leg to reduce noise and tangling
- USB cable to the laptop may add cable-motion artifact
- No MVC normalization (scaling each trial to a maximal contraction), so amplitude stays in raw ADC counts and can't be compared across people
- Band force not measured (a force gauge on the band could measure it)
- All trials on the same carpeted floor (surface held constant)

## Current standing

- We have a low-cost EMG kit and two smartphones that can be time-synced with an LED start signal, so muscle activity can be lined up with landing events
- We have yet to measure any difference in gastrocnemius activation with the valgus band
- If confirmed, this setup could bring muscle-level landing screening outside the lab, to teams and clinics without motion-capture equipment

## Future work

- Re-collect trials logging the MyoWare ENV output, then compare band vs. no-band activation in a window around ground contact
- Test female athletes with the same drop-jump protocol, so results apply to the group most at risk for ACL injury
- Add quadriceps and hamstrings with extra MyoWare sensors on the same clock, to show co-contraction around the knee, not just the calf
- Normalize to maximum voluntary contraction by recording a maximal contraction each session, so activation is comparable across sessions and subjects
- Test on a variety of surfaces (turf, hardwood, sand) to analyze how these surfaces impact LESS score and support surface-specific training

## Frequently asked questions

### Why not study varus?

Valgus is the alignment linked to ACL injury, and the band can only create valgus.

### How is this different from current ACL screening?

Lab screening uses motion-capture cameras and force plates that cost a lot. This uses two phones and a cheap EMG kit. Adding muscles means more sensors on the same clock: more setup, same pipeline.

### Why the calf instead of the quad?

Men and women use their quads the same way when landing, so the quads didn't explain women's higher ACL risk [8]. Ankle mechanics affect ACL loading [9], and the gastrocnemius controls the ankle and crosses the knee.

### Can you measure the band force?

Not yet; a force gauge on the band could.

### Why didn't you normalize to MVC?

We didn't record a maximal contraction, so amplitudes stay in raw ADC counts. That's fine for comparing one subject's trials with each other: Frese et al. deliberately skipped MVC normalization for within-subject comparisons [14]. It does mean our amplitudes can't be compared across people.

## AI usage

- Generative AI (Claude) was used to troubleshoot the MyoWare kit setup and Arduino upload errors
- AI provided input for changes to the MyoWare Arduino logging sketch (LED sync, timestamps, wired data communication) and our MATLAB processing scripts (DC offset removal); we ultimately wrote and verified all code
- AI was also used to build this website from our presentation
