---
title: Discussion
subtitle: What the scores suggest, what limits them, and where this goes next.
---

## LESS Scores

The banded jumps scored slightly higher, which fits our expectation that the band pushes the knees into valgus. The trend isn't significant, but it supports a larger follow-up study. In sport, a valgus landing comes from the athlete's own mechanics rather than a band, often combined with fatigue, cutting, or contact, which can add to the load on the ACL. Trainers and physical therapists could target this by strengthening the muscles around the knee, though confirming which muscles matter would take EMG on several of them.

## Hip Adduction Asymmetry: The Strongest Finding

The most consistent result wasn't the band comparison but the left–right difference in hip adduction, which the total LESS score alone would have hidden.

### Why a Left–Right Difference Matters

Side-to-side differences in how the legs handle a landing have shown up in athletes who later tore their ACL. Hewett et al. screened 205 female athletes before their season and followed them for injuries. In the 9 who tore their ACL, the side-to-side difference in knee valgus *moment* (the inward-bending load on the knee) was 6.4 times larger than in uninjured athletes [20]. We can't measure that, since moments need force plates and our measure is a hip angle rather than a knee load, but it's the same kind of signal: one leg handling the landing differently from the other.

### The Case for a Low-Cost Screen

Hewett's screening used eight high-speed cameras, 25 reflective markers per athlete, and two force plates [20]. We got a per-leg hip adduction angle from two iPhones and free software, as part of the LESS scoring we were already doing. A per-leg result also tells a trainer which side to work on, for example with single-leg hip abductor strengthening or landing drills. Since lab screening can't cover every athlete on a roster, a phone-based screen could flag athletes with large asymmetries and send only them for a full lab assessment.

### What We Can't Say Yet

With one subject in one session, we can't tell whether the asymmetry is a stable trait or just how she landed that day, and we didn't record her dominant leg or past injuries, either of which could explain it. Hip adduction is also only part of knee valgus [19]; confirming that the knee itself collapses inward would take a model with a knee valgus angle or a lab motion-capture system. OpenLESS also agreed only moderately with expert raters on the medial knee items [18]. So a large asymmetry is a target for training, not a prediction of injury on its own.

## What the EMG Can and Can't Tell Us Yet

The pipeline works end to end: logging, LED sync, and alignment to each landing all run as intended. The signal itself is the weak point. Drift hides most of the muscle activity, so although a few trials (most clearly Band 1) rise during push-off and after the second landing, we can't compare the band and no-band conditions. Until the EMG is re-collected with less drift, the LESS and hip adduction results carry this project's conclusions.

## Limitations

**Sample.** We tested one healthy, female, non-athlete volunteer, even though our motivation is female athletes, with only three trials per condition.

**Measurement.** We recorded one muscle, the medial gastrocnemius; the quadriceps and hamstrings were not measured. There was no MVC normalization, so amplitudes can't be compared across people, and the band's force wasn't measured.

**Setup.** Holding the board so the LED stayed visible may have limited arm swing, the USB cable may add cable-motion noise, and all trials were on the same carpeted floor.

## Current Standing

We now have a low-cost EMG kit and two smartphones that can be time-synced with an LED start signal, so muscle activity can be lined up with landing events. We have yet to measure any difference in gastrocnemius activation with the valgus band. If confirmed, this setup could bring muscle-level landing screening outside the lab, to teams and clinics without motion-capture equipment.

## Future Recommendations

- Re-collect trials logging the MyoWare ENV output, then compare band vs. no-band activation in a window around ground contact
- Test female athletes with the same drop-jump protocol, so results apply to the group most at risk for ACL injury
- Add quadriceps and hamstrings with extra MyoWare sensors on the same clock, to show co-contraction around the knee, not just the calf
- Normalize to maximum voluntary contraction by recording a maximal contraction each session, so activation is comparable across sessions and subjects
- Repeat the left–right hip adduction measurement across several sessions and athletes, recording leg dominance and injury history, to see whether asymmetry is stable enough to screen for
- Measure knee valgus directly, with an OpenSim model that includes knee abduction or a lab motion-capture system, and check how well OpenCap's hip adduction tracks it
- Test on a variety of surfaces (turf, hardwood, sand) to analyze how these surfaces impact LESS score and support surface-specific training

## Frequently Asked Questions

### Why Not Study Varus?

Valgus is the alignment linked to ACL injury, and the band can only create valgus.

### Why the Calf Instead of the Quad?

Men and women use their quads the same way when landing, so the quads didn't explain women's higher ACL risk [9]. Ankle mechanics affect ACL loading [10], and the gastrocnemius controls the ankle and crosses the knee.

### Can You Measure the Band Force?

Not yet; a force gauge on the band could.

### Is a Left–Right Difference Just Normal?

Some asymmetry is normal; nobody lands perfectly evenly. What stood out here is that the same side angled inward more in all six trials, and that the gap grew with the band. Whether a gap this size is unusual would take data from many athletes, which is part of the future work above.

## AI Usage

Generative AI (Claude) was used to troubleshoot the MyoWare kit setup and Arduino upload errors. It also provided input for changes to the MyoWare Arduino logging sketch (LED sync, timestamps, and wired data communication) and to our MATLAB processing scripts (DC offset removal); we ultimately wrote and verified all code. AI was also used to build this website from our presentation.
