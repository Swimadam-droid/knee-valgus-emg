---
title: Methods
subtitle: A MyoWare EMG sensor and two iPhones, synced by an LED blink.
---

## Engineering methods

### Muscle activity (EMG)

- Electrodes placed on the medial head of the gastrocnemius
- MyoWare 2.0 sensor (RAW output)
- ESP32 shield
- USB serial to CoolTerm (.csv)
- MATLAB envelope

### Movement (kinematics)

- 2 iPhones on tripods
- OpenCap 3D kinematics
- Ground-contact time
- OpenLESS LESS score

> The shield's LED blinks 3 times and data logging starts 1 second after the last blink ends. The LED is visible in the video, so EMG t = 0 can be located frame by frame.

## From proposal to final protocol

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

### The original plan

Before gathering our data, we needed to create and plan our data collection techniques: wiring up the circuitry of an electromyography device, determining how to use it correctly for muscle recruitment measurement, and determining how to capture data points.

Regarding data collection, it is common for researchers to set a baseline for the magnitude of electrical signals emitted to a muscle via a maximum voluntary contraction (MVC) test. This test consists of the subject suddenly exerting lots of force with a given muscle. The data from the MVC test can be used for normalization of subsequent data by calculating the percentage of the MVC (%MVC) the electric potential had as a result of a standard movement. It is also common for EMG electric potential signals to use filters to mitigate sensor noise or nonrelevant electric potential [7]. While processing the raw data, we determine which signals are expected and which are noise, and use filters in MATLAB to highlight EMG signals that are relevant to our study, particularly the amplitude of the electric potential upon landing.

For data analysis, we graph the EMG data points, which shows the general magnitude of muscle recruitment during different moments in the landing sequence. It is important to synchronize the timing of our external video and our EMG data points so that we can accurately distinguish where the peaks of the EMG data occur in relation to the subject's movements. The OpenCap videos provide further information about joint angles and their relationship to EMG readings.

## Hardware: MyoWare 2 Muscle Sensor Wireless Kit

![Wireless Shield: ESP32-WROOM, LiPo battery, user LED, samples RAW EMG](wireless-shield.jpg)
![ESP32 Thing Plus: Bluetooth central. Set up, but not used for final collection](esp32-thing-plus.jpg)
![Electrode pads: disposable snap electrodes, two over the muscle, one reference](electrodes.jpg)
![Cable Shield: 3.5 mm jack for electrode leads, so the board can sit off the muscle](cable-shield.jpg)

## Data acquisition sketch on the Wireless Shield

- 30 second delay to allow time for starting CoolTerm and OpenCap
- LED blinks 3 times for data synchronization
- Logging begins:
  - 1000 Hz allows muscle activity in a landing that lasts a fraction of a second to be captured
  - We record the unprocessed signal instead of the board's built-in envelope, so every processing step is ours

## We switched from Bluetooth to a wired USB log

### Planned

- Wireless Shield streams over Bluetooth to the ESP32 Thing Plus

### Problem

- The Bluetooth example sketch provided by SparkFun did not give us the raw 1 kHz signal we needed to rectify and filter ourselves

### Change

- The shield logs RAW data via a USB-C cable
- Tethers the subject to the laptop used for data logging, which could potentially contribute to cable-motion artifacts
- Solution: using a long USB-C cable and medical tape to secure the EMG leads

## Drop-jump protocol

- One healthy, college-aged, female, non-athlete volunteer (convenience sample recruited through a team member)
- Electrodes on the medial head of the gastrocnemius (1 cm apart), with ground on the kneecap
- Subject held the board so the LED faced the camera; electrode leads were taped to the leg to reduce noise and tangling
- Reset board, start CoolTerm capture and OpenCap recording, LED blinks mark t = –1 s
- Subject steps off a 12-inch plyometric box, lands on both feet, and immediately jumps as high as possible
- Each condition repeated 3 times:
  - Without a knee band (Jump 1–3)
  - With an elastic band around both knees pulling them inward (Band 1–3)

Consent form and full protocol: Consent Form

### Example jumps

![Jump 1, without band](Jump1_sync_blurred.mp4)
![Band 1, with band](Band1_sync_blurred.mp4)

## Syncing EMG with the video

Logging starts 1 second after the LED's third blink turns off, so any video frame can be converted to EMG time:

> EMG time (s) = (video frame − LED-off frame) ÷ 60 fps − 1 s

For Jump 1, the LED turns off at frame 72 and ground contact happens at frame 800, so ground contact is at (800 − 72) ÷ 60 − 1 ≈ **11.13 s** in EMG time. That is the dashed "Ground contact" line on the home page trace.

## From raw counts to a linear envelope

### Remove DC offset

Subtracts the resting baseline so the signal is centered at zero before rectifying.

### Rectify signal

Raw EMG bounces between positive and negative; rectifying allows us to measure muscle signal amplitude and create a smooth envelope.

### Low-pass filter (6 Hz)

Smooths the rectified signal into an envelope by keeping the slow changes in muscle activation and removing the fast spikes. A 2nd-order zero-phase Butterworth filter keeps the envelope from shifting in time.

The 6 Hz cutoff only shapes the envelope; the raw 1 kHz signal is kept. The same 6 Hz envelope cutoff is used in published landing EMG work [9].

## Scoring landings with LESS

Each landing's OpenCap output (.mot and .trc files) was scored with the online OpenLESS tool: https://ltuebl.github.io/openless-interactive/. The tool checks a set of joint-angle criteria during the landing, and each criterion that isn't met adds an error point, so a higher LESS score means more landing errors [10]. It also shows the joint angles and which criteria were met and not met, which is where the knee valgus values on the Results page come from.
