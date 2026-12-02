---
title: Methods
subtitle: A MyoWare EMG sensor and two iPhones, synced by an LED blink.
---

## Engineering methods

### Muscle activity (EMG)

- Electrodes placed on the quadriceps
- MyoWare 2.0 sensor (RAW output)
- ESP32 shield
- USB serial to CoolTerm (.csv)
- MATLAB envelope

### Movement (kinematics)

- 2 iPhones on tripods
- OpenCap 3D kinematics
- Ground-contact time
- OpenLESS LESS score

> The shield’s LED blinks 3 times and data logging starts 1 second after the last blink ends. The LED is visible in the video, so EMG t = 0 can be located frame by frame.

## Hardware: MyoWare 2 Muscle Sensor Wireless Kit

![Wireless Shield: ESP32-WROOM, LiPo battery, user LED, samples RAW EMG](images/wireless-shield.jpg)
![ESP32 Thing Plus: Bluetooth central. Set up, but not used for final collection](images/esp32-thing-plus.jpg)
![Electrode pads: disposable snap electrodes, two over the muscle, one reference](images/electrodes.jpg)
![Cable Shield: 3.5 mm jack for electrode leads, so the board can sit off the muscle](images/cable-shield.jpg)

## Data acquisition sketch on the Wireless Shield

- 30 second delay to allow time for starting CoolTerm and OpenCap
- LED blinks 3 times for data synchronization
- Logging begins:
  - 1000 Hz allows muscle activity in a landing that lasts a fraction of a second to be captured
  - We record the unprocessed signal instead of the board’s built-in envelope, so every processing step is ours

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

- One healthy, college-aged, female, non-athlete subject
- Electrodes on the medial head of the gastrocnemius (1 cm apart), with ground on the kneecap
- Reset board, start CoolTerm capture and OpenCap recording, LED blinks mark t = –1 s
- Subject steps off a 12-inch plyometric box, lands on both feet, and immediately jumps as high as possible
- Two conditions:
  - No exercise band (trials Jump 1 - 3)
  - Valgus band at knees (trials Band 1 - 3)

Consent form and full protocol: Consent Form

![Jump 1, without band](images/jump-1.jpg)
![Band 1, with band](images/band-1.jpg)

## From raw counts to a linear envelope

### Remove DC offset

Subtracts the resting baseline so the signal is centered at zero before rectifying.

### Rectify signal

Raw EMG bounces between positive and negative; rectifying allows us to measure muscle signal amplitude and create a smooth envelope.

### Low-pass filter (6 Hz)

Smooths the rectified signal into an envelope by keeping the slow changes in muscle activation and removing the fast spikes. A 2nd-order zero-phase Butterworth filter keeps the envelope from shifting in time.
