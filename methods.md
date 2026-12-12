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

Before gathering our data, we needed to plan our data collection: wiring up the circuitry of an electromyography device, determining how to use it correctly for muscle recruitment measurement, and determining how to capture data points.

Our proposal also planned a maximum voluntary contraction (MVC) test. This is how researchers commonly set a baseline for EMG amplitude, as Xu et al. did [10]: the subject contracts the muscle as hard as they can, and every later trial is expressed as a percentage of that maximum (%MVC). It is also common to filter EMG signals to remove sensor noise and unrelated electrical activity [8].

For analysis, we planned to graph the EMG to see the general magnitude of muscle recruitment at different moments in the landing, and to synchronize the video with the EMG so that peaks could be placed relative to the subject's movements.

> **Final protocol:** we did **not** run an MVC test. Every EMG amplitude on this site is in raw ADC counts, not %MVC, so the signals can be compared between this subject's own trials but not across people or days [16]. The final processing was DC offset removal, full-wave rectification, and a 6 Hz low-pass envelope, described under "From Raw Counts to a Linear Envelope" below.

## Hardware: MyoWare 2 Muscle Sensor Wireless Kit

![Wireless Shield: ESP32-WROOM, LiPo battery, user LED, samples RAW EMG](wireless-shield.jpg)
![ESP32 Thing Plus: Bluetooth central. Set up, but not used for final collection](esp32-thing-plus.jpg)
![Electrode pads: disposable snap electrodes, two over the muscle, one reference](electrodes.jpg)
![Cable Shield: 3.5 mm jack for electrode leads, so the board can sit off the muscle](cable-shield.jpg)

## Data Acquisition Sketch on the Wireless Shield

The Arduino sketch on the Wireless Shield runs in three stages. It first waits 30 seconds, which allows time to start CoolTerm and the OpenCap recording. The LED then blinks three times for data synchronization, and logging begins. Samples are recorded at 1000 Hz, which captures muscle activity in a landing that lasts only a fraction of a second. We record the unprocessed signal instead of the board's built-in envelope, so every processing step is our own.

<!-- Paste the Arduino code Google Doc link in place of PASTE_ARDUINO_CODE_LINK below -->
The full sketch is available here: [Arduino Code](PASTE_ARDUINO_CODE_LINK).

## Switching from Bluetooth to a Wired USB Log

We originally planned for the Wireless Shield to stream data over Bluetooth to the ESP32 Thing Plus. However, the Bluetooth example sketch provided by SparkFun did not give us the raw 1 kHz signal we needed to rectify and filter ourselves.

Instead, the shield logs RAW data over a USB-C cable. This tethers the subject to the laptop used for data logging, which could contribute cable-motion artifacts, so we used a long USB-C cable and medical tape to secure the EMG leads.

## Drop-Jump Protocol

The subject was one healthy, college-aged, female, non-athlete volunteer, a convenience sample recruited through a team member. Electrodes were placed on the medial head of the gastrocnemius, 1 cm apart, with the ground electrode on the kneecap. During each jump the subject held the board so the LED faced the camera, and the electrode leads were taped to the leg to reduce noise and tangling.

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

The LED-off frame is read from the same OpenCap synced video that OpenCap and OpenLESS analyze, so both numbers share one clock. For Jump 1, OpenLESS places ground contact at 13.733 s and the LED turns off at frame 111, so ground contact is at 13.733 − 111 ÷ 60 − 1 ≈ **10.88 s** in EMG time. That is the "Ground contact" line on the home page trace.

## Aligning Trials to Landing

Each trial was started by hand, so the landing happens at a different EMG time in every recording (between about 8.8 s and 10.9 s). Plotting the trials against raw EMG time would therefore line up unrelated parts of the movement. Following our professor's suggestion, we instead aligned every trial to its own landing.

1. **Find the landing.** OpenLESS reports the ground-contact time for each trial from the OpenCap marker data.
2. **Convert it to EMG time** using that trial's LED-off frame, with the formula above.
3. **Shift the trial** so its landing sits at 0 s. The x-axis then reads as time from landing: negative values are before contact, positive values after.
4. **Average across trials.** Once aligned, the trials in each condition can be averaged point by point; the mean is only drawn over the time span every trial covers.

| Trial | OpenLESS contact (OpenCap time) | LED-off frame | Landing (EMG time) |
| --- | --- | --- | --- |
| Jump 1 | 13.733 s | 111 | 10.88 s |
| Jump 2 | 13.767 s | 208 | 9.30 s |
| Jump 3 | 12.733 s | 119 | 9.75 s |
| Band 1 | 14.083 s | 172 | 10.22 s |
| Band 2 | 12.933 s | 170 | 9.10 s |
| Band 3 | 13.033 s | 196 | 8.77 s |

### Marking the Phases of the Jump

To see what the muscle does at each stage of the movement, we measured six events in every trial from the OpenCap data: foot-marker heights from the .trc file and knee angle from the .mot file. All times are relative to that trial's landing.

| Event | How it was found |
| --- | --- |
| Leave box | The trailing foot starts its final descent off the box |
| Max knee flexion 1 | Peak knee flexion angle between landing and toe-off |
| Toe-off | The first foot rises more than 1 cm above the floor after landing |
| Jump peak | Highest foot position during the jump |
| 2nd landing | Both feet return to within 1 cm of the floor |
| Max knee flexion 2 | Peak knee flexion angle after the second landing |

The events were very consistent: across trials, each event varied by about 0.08 s at most, and usually by less than 0.05 s. On average, the subject left the box about 0.25 s before landing, reached peak knee flexion at +0.14 s, left the ground at +0.36 s, and landed again at +0.67 s. The shaded phases on the Results page (Drop, Landing, Push-off, Flight, 2nd landing) run between the mean event times for each condition.

The 1 cm floor threshold and the trailing-foot rule are our own definitions, and at 60 fps each event is accurate to about one or two frames (17–33 ms).

## From Raw Counts to a Linear Envelope

A **linear envelope** is a smoothed outline of the EMG signal's size over time. Raw EMG oscillates rapidly above and below zero, so it is hard to read directly; the envelope traces how strongly the muscle is active from moment to moment instead. Each trial is processed in MATLAB in three steps:

1. **Remove the DC offset.** Subtracting the resting baseline centers the signal at zero before rectifying.
2. **Rectify the signal.** Raw EMG bounces between positive and negative values; rectifying it lets us measure muscle signal amplitude and create a smooth envelope.
3. **Low-pass filter at 6 Hz.** This smooths the rectified signal into an envelope by keeping the slow changes in muscle activation and removing the fast spikes. A 2nd-order zero-phase Butterworth filter keeps the envelope from shifting in time.

The 6 Hz cutoff only shapes the envelope; the raw 1 kHz signal is kept. The same envelope cutoff is used in published landing EMG work [10].

## Scoring Landings with LESS

### The Tool: OpenLESS Interactive

We scored every landing with **OpenLESS Interactive** [17] ([ltuebl.github.io/openless-interactive](https://ltuebl.github.io/openless-interactive/)), a free browser tool from Lawrence Technological University's Experimental Biomechanics Lab. It implements OpenLESS, an open-source system that scores the LESS automatically from OpenCap motion capture [18]. For each trial we uploaded OpenCap's two output files: the .trc file (3D marker positions) and the .mot file (joint angles from OpenSim's inverse kinematics). The tool finds initial ground contact and the deepest point of the landing, checks each LESS criterion against the joint angles at those moments, and adds one error point for every criterion that isn't met. A higher score means more landing errors [12]. The original LESS has 17 items; this tool scores 19 criteria.

### Why We Used It

The standard LESS is scored by a trained expert watching video. OpenLESS turns that judgment into fixed joint-angle rules, so scoring is the same for every trial and doesn't depend on who is watching. In its validation study, OpenLESS agreed well with expert raters on total LESS score and detected landing events almost as precisely as force plates [18]. It also runs directly on OpenCap's output, so the same two-phone recording provides both the landing video for syncing the EMG and the LESS score. OpenLESS also reports the ground-contact time it detects in each trial, which we use to place the landing in the EMG recording (see Syncing EMG with the Video above).

Most criteria are straightforward, but one needs a closer look: the medial knee position (valgus) criterion is the one we break down by leg on the Results page, and its value is not what its name suggests.

### The Knee Valgus Criterion Is Measured at the Hip

LESS has a criterion for the knee moving inward (medial knee position, or valgus) at the deepest point of the landing. **OpenLESS does not measure a knee valgus angle for this criterion.** The default OpenCap model's knee only bends and straightens, so it doesn't output a knee valgus angle. Instead, OpenLESS flags medial knee position from two **hip** angles, using this rule [17]:

> Error if hip internal rotation > 8° and hip adduction > −1°, or if hip adduction > 1°

![The medial knee position criterion as it appears in the OpenLESS Interactive scorecard, shown on the tool's built-in example trial (not our subject). The criterion is named for valgus, but the value it reports is hip adduction ("add") for each leg [17]](openless-medial-knee.png)

For this criterion, the tool's scorecard displays the **peak hip adduction angle** for each leg during the landing: how far the thigh angles inward toward the body's midline [17]. That's the per-leg number we report on the Results page.

Hip adduction is one part of what clinicians call dynamic valgus, which combines hip adduction and internal rotation, knee abduction, and rotation at the shin and ankle [19]. So it's a reasonable proxy for the knee moving inward, but it is a hip angle, not a direct measure of knee valgus. The interpretation on the Results and Discussion pages reflects this.
