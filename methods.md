---
title: Methods
subtitle: A MyoWare EMG sensor and two iPhones, synced by an LED blink.
---

## Engineering Methods

### Muscle Activity (Surface EMG)

- Electrodes placed on the medial head of the gastrocnemius
- MyoWare 2.0 sensor (RAW output)
- ESP32 shield
- USB serial to CoolTerm (.csv)
- MATLAB envelope

### Movement (Kinematics)

- 2 iPhones on tripods
- OpenCap 3D kinematics
- Ground-contact time
- OpenLESS LESS score

> The shield's LED blinks 3 times and data logging starts 1 second after the last blink ends. The LED is visible in the video, so EMG t = 0 can be located frame by frame.

## From Proposal to Final Protocol

Our original proposal planned a broader study. Building and testing the system changed several choices:

| | Proposal | Final protocol |
| --- | --- | --- |
| Conditions | Landing on different surfaces | No band vs. valgus band at the knees, same floor |
| Subject | Ideally a female athlete | One healthy, college-aged, female non-athlete volunteer (convenience sample) |
| Drop height | Box around 30–40 inches | 12-inch plyometric box |
| Muscles | Several muscles surrounding the knee | Medial head of the gastrocnemius only |
| Data logging | Onto a USB drive for portability | USB serial to CoolTerm (.csv) on a laptop |
| Wireless link | Bluetooth to the ESP32 Thing Plus | Wired USB-C (see below) |
| Video sync | LED that stays on for the whole recording | LED blinks 3 times; logging starts 1 s after the last blink |
| Normalization | Maximum voluntary contraction (MVC) test | Not performed; amplitude is in ADC counts |
| Cameras | 2–3 iPhones on tripods | 2 iPhones on tripods |

### The Original Plan

Before gathering our data, we needed to plan our data collection: wiring up the circuitry of an electromyography device, determining how to use it correctly for muscle recruitment measurement, and determining how to capture data points.

Our proposal also planned a maximum voluntary contraction (MVC) test. This is how researchers commonly set a baseline for EMG amplitude: the subject contracts the muscle as hard as they can, and every later trial is expressed as a percentage of that maximum (%MVC). It is also common to filter EMG signals to remove sensor noise and unrelated electrical activity [7].

For analysis, we planned to graph the EMG to see the general magnitude of muscle recruitment at different moments in the landing, and to synchronize the video with the EMG so that peaks could be placed relative to the subject's movements. The OpenCap videos would add joint angles to compare against the EMG.

> **What we actually did:** we did **not** run an MVC test in the final protocol. Every EMG amplitude on this site is in raw ADC counts, not %MVC, so the signals can be compared between this subject's own trials but not across people or days (see the Discussion). The final processing was DC offset removal, full-wave rectification, and a 6 Hz low-pass envelope, described under "From raw counts to a linear envelope" below.

## Hardware: MyoWare 2 Muscle Sensor Wireless Kit

![Wireless Shield: ESP32-WROOM, LiPo battery, user LED, samples RAW EMG](wireless-shield.jpg)
![ESP32 Thing Plus: Bluetooth central. Set up, but not used for final collection](esp32-thing-plus.jpg)
![Electrode pads: disposable snap electrodes, two over the muscle, one reference](electrodes.jpg)
![Cable Shield: 3.5 mm jack for electrode leads, so the board can sit off the muscle](cable-shield.jpg)

## Data Acquisition Sketch on the Wireless Shield

- 30 second delay to allow time for starting CoolTerm and OpenCap
- LED blinks 3 times for data synchronization
- Logging begins:
  - 1000 Hz allows muscle activity in a landing that lasts a fraction of a second to be captured
  - We record the unprocessed signal instead of the board's built-in envelope, so every processing step is ours

## Switching from Bluetooth to a Wired USB Log

### Planned

- Wireless Shield streams over Bluetooth to the ESP32 Thing Plus

### Problem

- The Bluetooth example sketch provided by SparkFun did not give us the raw 1 kHz signal we needed to rectify and filter ourselves

### Change

- The shield logs RAW data via a USB-C cable
- Tethers the subject to the laptop used for data logging, which could potentially contribute to cable-motion artifacts
- Solution: using a long USB-C cable and medical tape to secure the EMG leads

## Drop-Jump Protocol

- One healthy, college-aged, female, non-athlete volunteer (convenience sample recruited through a team member)
- Electrodes on the medial head of the gastrocnemius (1 cm apart), with ground on the kneecap
- Subject held the board so the LED faced the camera; electrode leads were taped to the leg to reduce noise and tangling
- Reset board, start CoolTerm capture and OpenCap recording, LED blinks mark t = –1 s
- Subject steps off a 12-inch plyometric box, lands on both feet, and immediately jumps as high as possible
- Each condition repeated 3 times:
  - Without a knee band (Jump 1–3)
  - With an elastic band around both knees pulling them inward (Band 1–3)

Consent form and full protocol: Consent Form

### Example Jumps

![Jump 1, without band](Jump1_sync_blurred.mp4)
![Band 1, with band](Band1_sync_blurred.mp4)

## Syncing EMG with the Video

Logging starts 1 second after the LED's third blink turns off, so any video frame can be converted to EMG time:

> EMG time (s) = (video frame − LED-off frame) ÷ 60 fps − 1 s

For Jump 1, the LED turns off at frame 72 and ground contact happens at frame 800, so ground contact is at (800 − 72) ÷ 60 − 1 ≈ **11.13 s** in EMG time. That is the dashed "Ground contact" line on the home page trace.

## From Raw Counts to a Linear Envelope

### Remove DC Offset

Subtracts the resting baseline so the signal is centered at zero before rectifying.

### Rectify Signal

Raw EMG bounces between positive and negative; rectifying allows us to measure muscle signal amplitude and create a smooth envelope.

### Low-Pass Filter (6 Hz)

Smooths the rectified signal into an envelope by keeping the slow changes in muscle activation and removing the fast spikes. A 2nd-order zero-phase Butterworth filter keeps the envelope from shifting in time.

The 6 Hz cutoff only shapes the envelope; the raw 1 kHz signal is kept. The same 6 Hz envelope cutoff is used in published landing EMG work [9].

## Scoring Landings with LESS

### The tool: OpenLESS Interactive

We scored every landing with **OpenLESS Interactive** [15], a free browser tool from Lawrence Technological University's Experimental Biomechanics Lab. It implements OpenLESS, an open-source system that scores the LESS automatically from OpenCap motion capture [16]. For each trial we uploaded OpenCap's two output files: the `.trc` file (3D marker positions) and the `.mot` file (joint angles from OpenSim's inverse kinematics). The tool finds initial ground contact and the deepest point of the landing, checks each LESS criterion against the joint angles at those moments, and adds one error point for every criterion that isn't met. A higher score means more landing errors [10]. The original LESS has 17 items; this tool scores 19 criteria.

### Why We Used It

- **No trained rater needed.** The standard LESS is scored by an expert watching video. OpenLESS turns that into fixed joint-angle rules, so scoring is the same for every trial and doesn't depend on who watches.
- **Validated against experts.** In its validation study, OpenLESS agreed well with expert raters on total LESS score and detected landing events almost as precisely as force plates [16].
- **Uses data we already had.** It runs directly on OpenCap's output, so the same two-phone recording gives both the landing video for syncing the EMG and the LESS score.

### What the "Medial Knee Position" Value Actually Is

LESS has a criterion for the knee moving inward (medial knee position, or valgus) at the deepest point of the landing. **OpenLESS does not measure a knee valgus angle for this criterion.** The default OpenCap model's knee only bends and straightens, so it doesn't output a knee valgus angle. Instead, OpenLESS flags medial knee position from two **hip** angles, using this rule [15]:

> Error if hip internal rotation > 8° and hip adduction > −1°, or if hip adduction > 1°

For this criterion, the tool's scorecard displays the **peak hip adduction angle** for each leg during the landing: how far the thigh angles inward toward the body's midline [15]. That's the per-leg number we report on the Results page.

Hip adduction is one part of what clinicians call dynamic valgus, which combines hip adduction and internal rotation, knee abduction, and rotation at the shin and ankle [17]. So it's a reasonable proxy for the knee moving inward, but it is a hip angle, not a direct measure of knee valgus. The interpretation on the Results and Discussion pages reflects this.
