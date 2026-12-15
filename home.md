## At a Glance

This project asks whether adding a valgus force at the knees changes how someone lands, and whether a low-cost EMG kit paired with smartphone motion capture can show it. We recorded surface EMG from the medial head of the gastrocnemius (calf) with a MyoWare 2.0 sensor at 1000 Hz, and synced it to OpenCap motion capture recorded on two iPhones, using an LED blink to line up the two recordings.

One healthy, college-aged female volunteer performed drop jumps from a 12-inch box: three without a knee band and three with an elastic band pulling the knees inward. Her average LESS score was 10.0 ± 1.7 without the band and 11.7 ± 0.6 with it, a trend in the expected direction but not statistically significant (p ≈ 0.23). Across all six trials, her right thigh angled inward (hip adduction) more than her left, by about 7° on average. Side-to-side differences like this have been linked to higher ACL injury risk, and our phone-based setup was able to detect it.

## Why Female Athletes Need Better ACL Screening

Female athletes tear their ACL far more often than men [1], and these injuries often happen when landing from a jump. EMG on the muscles around the knee, used together with OpenCap, can show how landing mechanics like knee valgus relate to muscle activation. Our goal is a low-cost pipeline that motivates future research into preventative training.

## Research Questions

1. Can electromyography and LESS be used concurrently to understand calf (gastrocnemius) muscle activation and its correlation to ACL injuries?
2. How does the addition of valgus force on the knees affect LESS score?

## Impact: A Low-Cost ACL Risk Analysis Assessment

We aim to provide a proof of concept for a relatively low-cost ACL risk analysis assessment that can identify mechanical flaws in at-risk athletes. The project links observed knee mechanics to the underlying muscle activity that produces them. Findings could inform training protocols, coaching cues for safer landing mechanics, and injury prevention programs targeted at those most susceptible to ACL injuries.

## How This Site Is Organized

The **Background** page covers the ACL, why female athletes are at higher risk, knee alignment, how EMG works, why we chose the calf, OpenCap and LESS, and prior studies. **Methods** describes the hardware, firmware, drop-jump protocol, how the video and EMG are synced and aligned to landing, how the signal is processed, and how landings were scored. **Results** presents the EMG envelopes, the EMG aligned to landing, the LESS scores with statistics, and a left–right hip adduction asymmetry. **Discussion** covers what the results mean, limitations, future work, and answers to common questions, and **Sources** lists every reference cited on this site, image credits, and the tools we used.
