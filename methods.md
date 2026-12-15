---
title: Methods
subtitle: A MyoWare EMG sensor and two iPhones, synced by an LED blink.
---

## Engineering Methods

The system has two parallel recordings. **Muscle activity** is measured with surface EMG: electrodes on the medial head of the gastrocnemius feed a MyoWare 2.0 sensor, whose RAW output is sampled by the ESP32 Wireless Shield and logged over USB serial to CoolTerm as a .csv file. The envelope is then computed in MATLAB. **Movement** is captured by two iPhones on tripods running OpenCap, which produces 3D kinematics, the ground-contact time, and (through OpenLESS) a LESS score for each landing.

The two recordings are tied together by the shield's LED. It blinks three times, and data logging starts 1 second after the last blink ends. Because the LED is visible in the video, EMG t = 0 can be located frame by frame.

## From Proposal to Final Protocol

Our original proposal planned a broader study. Building and testing the system changed several choices:

| | Proposal | Final protocol |
| --- | --- | --- |
| Conditions | Landing on different surfaces | No band vs. valgus band at the knees, same floor |
| Subject | Ideally a female athlete | One healthy, college-aged, female non-athlete volunteer (convenience sample) |
| Drop height | Box around 30–40 inches | 12-inch plyometric box |
| Muscles | Several muscles surrounding the knee | Medial head of the gastrocnemius only |
| Wireless link | Bluetooth to the ESP32 Thing Plus | Wired USB-C (see below) |
| Normalization | Maximum voluntary contraction (MVC) test | Not performed; amplitude is in ADC counts |
| Cameras | 2–3 iPhones on tripods | 2 iPhones on tripods |

### The Original Plan

Our proposal also included a maximum voluntary contraction (MVC) test, the usual way to set a baseline for EMG amplitude [10]: the subject contracts the muscle as hard as possible, and later trials are expressed as a percentage of that maximum (%MVC).

> **Final protocol:** we did **not** run an MVC test. All EMG amplitudes on this site are in raw ADC counts, so they can be compared between this subject's own trials but not across people or days [16].

## Hardware: MyoWare 2 Muscle Sensor Wireless Kit

![Wireless Shield: ESP32-WROOM, LiPo battery, user LED, samples RAW EMG](wireless-shield.jpg)
![ESP32 Thing Plus: Bluetooth central. Set up, but not used for final collection](esp32-thing-plus.jpg)
![Electrode pads: disposable snap electrodes, two over the muscle, one reference](electrodes.jpg)
![Cable Shield: 3.5 mm jack for electrode leads, so the board can sit off the muscle](cable-shield.jpg)

## Data Acquisition Sketch on the Wireless Shield

The sketch waits 30 seconds so we can start CoolTerm and the OpenCap recording, blinks the LED three times, and then logs the RAW signal at 1000 Hz, fast enough to capture a landing that lasts a fraction of a second. We log the raw signal rather than the board's built-in envelope so we control every processing step.

<!-- Paste the Arduino code Google Doc link in place of PASTE_ARDUINO_CODE_LINK below -->
The full sketch is available here: [Arduino Code](PASTE_ARDUINO_CODE_LINK).

## Switching from Bluetooth to a Wired USB Log

We planned to stream data over Bluetooth to the ESP32 Thing Plus, but SparkFun's Bluetooth example didn't give us the raw 1 kHz signal we needed. Instead, the shield logs over a long USB-C cable. This tethers the subject to the laptop and can add cable-motion noise, so we taped the electrode leads to the leg.

## Drop-Jump Protocol

The subject was one healthy, college-aged, female, non-athlete volunteer, a convenience sample recruited through a team member. Electrodes were placed on the medial head of the gastrocnemius, 1 cm apart, with the ground electrode on the kneecap. During each jump the subject held the board so the LED faced the camera.

Each trial followed the same sequence:

1. Reset the board, then start the CoolTerm capture and the OpenCap recording.
2. Wait for the LED blinks, which mark t = −1 s.
3. The subject steps off a 12-inch plyometric box, lands on both feet, and immediately jumps as high as possible.

Each condition was repeated three times: without a knee band (Jump 1–3), and with an elastic band around both knees pulling them inward (Band 1–3). <!-- Paste the consent form Google Doc link in place of PASTE_CONSENT_FORM_LINK below -->
The participant consent form we used is available here: [Consent Form](PASTE_CONSENT_FORM_LINK).

### Example Jumps

![Jump 1, without band](Jump1_sync_blurred.mp4)
![Band 1, with band](Band1_sync_blurred.mp4)

## Syncing EMG with the Video

Logging starts 1 second after the LED's third blink turns off, so any time in the OpenCap recording can be converted to EMG time:

> EMG time (s) = OpenCap time − (LED-off frame ÷ 60 fps) − 1 s

Both numbers come from the same OpenCap video, so they share one clock. For Jump 1, OpenLESS places ground contact at 13.733 s and the LED turns off at frame 111, giving 13.733 − 111 ÷ 60 − 1 ≈ **10.88 s** in EMG time.

## Aligning Trials to Landing

The subject jumped whenever she was ready after logging began, so the landing falls at a different EMG time in each recording (about 8.8–10.9 s), and plotting against raw EMG time would line up different parts of the movement. Following our professor's suggestion, we shifted each trial so its own landing (from the table below, converted with the formula above) sits at 0 s. Negative times are before contact, positive times after, and the trials in each condition are then averaged.

| Trial | OpenLESS contact (OpenCap time) | LED-off frame | Landing (EMG time) |
| --- | --- | --- | --- |
| Jump 1 | 13.733 s | 111 | 10.88 s |
| Jump 2 | 13.767 s | 208 | 9.30 s |
| Jump 3 | 12.733 s | 119 | 9.75 s |
| Band 1 | 14.083 s | 172 | 10.22 s |
| Band 2 | 12.933 s | 170 | 9.10 s |
| Band 3 | 13.033 s | 196 | 8.77 s |

### Marking the Phases of the Jump

To see what the muscle does at each stage of the jump, we measured six events in every trial from OpenCap's foot-marker heights (.trc file) and knee angle (.mot file).

| Event | How it was found |
| --- | --- |
| Leave box | The trailing foot starts its final descent off the box |
| Max knee flexion 1 | Peak knee flexion angle between landing and toe-off |
| Toe-off | The first foot rises more than 1 cm above the floor after landing |
| Jump peak | Highest foot position during the jump |
| 2nd landing | Both feet return to within 1 cm of the floor |
| Max knee flexion 2 | Peak knee flexion angle after the second landing |

The timing was very consistent between trials (within about 0.05–0.08 s). On average she left the box 0.25 s before landing, hit peak knee flexion at +0.14 s, left the ground at +0.36 s, and landed again at +0.67 s. The shaded phases on the Results page run between these mean event times. At 60 fps, each event is accurate to about one or two frames (17–33 ms).

## From Raw Counts to a Linear Envelope

Raw EMG swings rapidly above and below zero, so we convert it to a **linear envelope**, a smooth curve showing how active the muscle is over time. In MATLAB, each trial is:

1. **Centered** by subtracting its average value (DC offset removal).
2. **Rectified**, flipping negative values positive.
3. **Low-pass filtered at 6 Hz** (2nd-order Butterworth, run forward and backward so the envelope isn't shifted in time), the same envelope cutoff used by Xu et al. [10].

## Scoring Landings with LESS

We scored every landing with **OpenLESS Interactive** [17] ([ltuebl.github.io/openless-interactive](https://ltuebl.github.io/openless-interactive/)), a free browser tool from Lawrence Technological University that scores the LESS automatically from OpenCap's output files [18]. It finds ground contact and the deepest point of the landing, checks 19 criteria (the original LESS has 17 items) against the joint angles, and adds one error point for each one missed; a higher score means more landing errors [12]. Because the rules are fixed, every trial is scored the same way, and in validation its scores agreed well with expert raters and it detected landing events almost as precisely as force plates [18]. That's why we also use its ground-contact times to sync the EMG.

One note on its knee valgus (medial knee position) criterion: OpenCap's default model can't measure knee valgus directly, so OpenLESS uses hip angles instead, and the per-leg value it reports is **peak hip adduction**, how far each thigh angles inward [17]. Hip adduction is one part of dynamic valgus [19], so it's a reasonable stand-in, and it's the value we called "knee valgus" in our presentation and report as hip adduction on the Results page.
