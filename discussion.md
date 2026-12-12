---
title: Discussion
subtitle: What the scores suggest, what limits them, and where this goes next.
---

## LESS Scores

On average, the banded jumps produce higher LESS scores, which are associated with higher ACL injury risk [13]. The difference was not statistically significant (p ≈ 0.23), so this is a trend rather than a confirmed effect, but it provides the basis for potential future research into how adding valgus resistance impacts knee alignment. This result aligns with our expectations because the band promotes knee valgus through an unnatural landing position. While the band in our experiment is an external force added to the knee to simulate valgus, sporting situations may result in similar landing scenarios. These high intensity landing scenarios, with additional sporting factors, may exacerbate the forces experienced by the ACL. With this in mind, sporting trainers and physical therapists could work with players to strengthen surrounding muscles to minimize the chance of ACL strain upon landing (this would need EMG on multiple muscles to confirm).

## Hip Adduction Asymmetry: The Strongest Finding

The most consistent result of this project was not the band comparison. In all six trials, our subject's right thigh angled inward (adducted) more than her left at the hip, by about 7° on average, and the band increased right-side adduction by about 2.4° while the left barely changed (see Results). One healthy volunteer, scored with two phones and free software, showed a consistent left–right difference that the total LESS score alone would have hidden.

### What This Number Is, and Isn't

The values come from the OpenLESS tool's medial knee position criterion, but they are **peak hip adduction angles, not knee valgus angles** [17]. The default OpenCap model doesn't output a knee valgus angle, so OpenLESS uses hip angles to flag the knee moving inward (see Methods). Hip adduction is one component of dynamic valgus, the inward collapse of the leg that also involves hip internal rotation, knee abduction, and rotation at the shin and ankle [19]. So our result shows that the right thigh drives inward more than the left during landing. It doesn't directly measure how far the right knee itself bends inward.

### Why a Left–Right Difference Matters

Side-to-side differences in how the legs handle a landing have shown up in athletes who later tore their ACL. Hewett et al. screened 205 female athletes before their season and followed them for injuries. In the 9 who tore their ACL, the side-to-side difference in knee valgus *moment* (the inward-bending load on the knee) was 6.4 times larger than in uninjured athletes [20].

We can't compute that number. Moments need force plates, and our measure is a hip angle, not a knee load. But it's the same kind of signal: one leg handling the landing differently from the other. OpenLESS itself treats a left–right hip adduction gap over 5° as a landing error [17], and our subject exceeded that in 5 of 6 trials.

### Why This Makes the Case for a Low-Cost Screen

Hewett's screening used eight high-speed motion-capture cameras, 25 reflective markers per athlete, and two force plates built into the floor [20]. We got a per-leg hip adduction angle from two iPhones on tripods, as part of the LESS output we were already computing. That cost difference is the main reason to keep developing this pipeline.

A total LESS score says that someone lands poorly, while a per-leg breakdown says which side, which is what a trainer needs to assign single-leg strengthening (for example, hip abductor work) or landing drills. Lab screening also can't realistically cover every athlete on a roster, but a phone-based screen could flag athletes with large asymmetries so that only they are sent for a full lab assessment. Finally, the asymmetry came out of data we had already collected for the LESS score, with no extra equipment or steps.

### What We Can't Say Yet

With one subject in one session, we can't tell whether the asymmetry is a stable trait or simply how she landed that day, and we didn't record her dominant leg or any past injuries, either of which could explain the gap. Hip adduction is also a proxy: confirming that the right knee itself collapses inward would take a model with a knee valgus degree of freedom or a lab motion-capture system. In the OpenLESS validation study, the tool agreed only moderately with expert raters on the medial knee items, even though agreement on other movements was high [18]. For these reasons, a large asymmetry is a target for training, not a prediction of injury on its own.

## What the EMG Can and Can't Tell Us Yet

The EMG pipeline works end to end: the board logs at 1000 Hz, the LED sync places each OpenLESS landing in EMG time, and every trial can be aligned to its own landing and split into movement phases measured from OpenCap. Aligning the trials showed that the largest swings in the envelopes happen seconds after the jump, while the subject is standing, so they are drift rather than muscle activity. Within the jump itself, some trials, most clearly Band 1, show activity rising during push-off and after the second landing, which fits the gastrocnemius's role in plantarflexion and landing. Other trials stay nearly flat, and differences between trials are larger than any band effect. Until the signal is re-collected with less drift, the band vs. no-band muscle comparison remains inconclusive, and the LESS results carry the main conclusions of this project.

## Limitations

**Sample.** We tested one healthy, female, non-athlete subject, a convenience sample recruited through a team member, even though our motivation is female athletes. With only three trials per condition, there are too few trials for a reliable statistical test, and we can't tell whether the large left–right hip adduction differences reflect a consistent trait or trial-to-trial variation.

**Measurement.** We recorded one muscle, the medial gastrocnemius; the quadriceps and hamstrings were not measured. There was no MVC normalization (scaling each trial to a maximal contraction), so amplitudes stay in raw ADC counts and can't be compared across people. The band force was not measured either, though a force gauge on the band could measure it.

**Setup.** The subject held the board during each jump so the LED stayed visible to the camera, which may have limited arm swing; the electrode leads were taped to the leg to reduce noise and tangling. The USB cable to the laptop may add cable-motion artifact, and all trials were performed on the same carpeted floor, so surface was held constant.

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

### How Is This Different from Current ACL Screening?

Lab screening uses motion-capture cameras and force plates that cost a lot. This uses two phones and a cheap EMG kit. Adding muscles means more sensors on the same clock: more setup, same pipeline.

### Why the Calf Instead of the Quad?

Men and women use their quads the same way when landing, so the quads didn't explain women's higher ACL risk [9]. Ankle mechanics affect ACL loading [10], and the gastrocnemius controls the ankle and crosses the knee.

### Can You Measure the Band Force?

Not yet; a force gauge on the band could.

### Where Does the "Knee Valgus" Number Come From?

From the OpenLESS tool's medial knee position criterion. Despite the name, the per-leg value it reports is the peak hip adduction angle, because the default OpenCap model has no knee valgus angle to report [17]. We describe it as hip adduction throughout this site.

### Is a Left–Right Difference Just Normal?

Some asymmetry is normal; nobody lands perfectly evenly. What stood out here is that the same side angled inward more in all six trials, and that the gap grew with the band. Whether a gap this size is unusual would take data from many athletes, which is part of the future work above.

### Why Didn't You Normalize to MVC?

We didn't record a maximal contraction, so amplitudes stay in raw ADC counts. That's fine for comparing one subject's trials with each other: Frese et al. deliberately skipped MVC normalization for within-subject comparisons [16]. It does mean our amplitudes can't be compared across people.

## AI Usage

Generative AI (Claude) was used to troubleshoot the MyoWare kit setup and Arduino upload errors. It also provided input for changes to the MyoWare Arduino logging sketch (LED sync, timestamps, and wired data communication) and to our MATLAB processing scripts (DC offset removal); we ultimately wrote and verified all code. AI was also used to build this website from our presentation.
