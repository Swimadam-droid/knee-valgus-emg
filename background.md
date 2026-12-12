---
title: Background
subtitle: The ACL, why female athletes are at higher risk, and the tools we use to measure landings.
---

## The ACL and Athletic Injuries

The ACL is one of the main ligaments found within the knee, and it helps keep the knee joint stable [2]. Athletes in high-impact running and cutting sports strain their lower body excessively, making them more susceptible to ACL injuries such as sprains and tears.

![ACL anatomy and tear [3]](acl-anatomy.jpg)

## Increased Female ACL Injury Risk

Women are found to be two to eight times more likely to sustain ACL injuries compared to men [1], likely due to key anatomical and biological differences. Women have a wider pelvis than men, which alters load distribution and biomechanics during movement, and lower levels of testosterone, which slightly reduces their rate of the muscle growth that can protect the ACL. These differences in male and female anatomy have been extensively researched, providing insight into the susceptibilities for ACL injuries that arise in female athletes [1].

## Knee Alignments: Valgus, Normal, and Varus

The figure below shows three knee alignments that can result from a body movement [4]. From left to right: knee valgus, where the knees collapse inward; a normal knee, with the hip, knee, and ankle in line; and knee varus, where the knees bow outward.

![Valgus, normal, and varus knee patterns [5]](knee.jpg)

## Key Terms

- **LESS (Landing Error Scoring System):** scores a drop-jump landing for technique errors; higher score = poorer landing mechanics. The original LESS has 17 items; the OpenLESS tool we used scores 19 criteria
- **ADC counts:** the raw number the board's analog-to-digital converter outputs, proportional to the sensor voltage, not calibrated units like mV
- **Linear envelope:** the smoothed outline of the rectified EMG signal, which tracks how hard the muscle is working
- **MVC normalization:** recording one maximal contraction per session and expressing each trial as a % of it, so amplitudes compare across people and days
- **Hip adduction:** the thigh angling inward toward the body's midline; OpenLESS uses it to flag the knee moving inward
- **Band condition:** an elastic band around both knees that pulls them inward to simulate knee valgus during the landing

## How Muscles Produce Electrical Signals

Body movements involve communication between the central nervous system, nerves, and muscles. Electrical signals in the brain travel down the spinal cord, through motor neurons, and to the muscles, causing them to contract. The more a muscle contracts, the more electrical activity it outputs.

## Electromyography (EMG)

Electromyography (EMG) uses electrodes to translate muscle activity into readable data that can be used in the assessment of muscles and nerve cells [6]. Surface EMG is the standard non-invasive approach, in which electrodes are placed on the skin over a muscle rather than inserted into it [7].

## Why the Gastrocnemius

Stiff, knock-kneed (valgus) landings are linked to ACL injury, and women were 3.6× more likely than men to land knock-kneed [8]. How the ankle lands also matters: in single-leg landings, a smaller ankle angle at ground contact was linked to higher peak ACL force [9]. The gastrocnemius controls the ankle and crosses the back of the knee, so we record its medial head.

![EMG and landing analysis [9] {wide}](emg-landing-figure.jpg)

### More on Xu et al. [9]

In Xu et al., 60 healthy male subjects performed single-leg landings while 10 lower-limb muscles, including the gastrocnemius, were recorded with wireless surface EMG [9]. Landing with a smaller ankle angle at initial contact was linked to higher peak vertical ground reaction force and higher peak ACL force. The authors rectified the EMG, applied a 6 Hz low-pass filter (the same envelope cutoff we use), and normalized to maximal voluntary contraction [9]. Their subjects were men doing single-leg landings, while ours was a woman doing double-leg drop jumps, so their results guide our muscle choice rather than predict our numbers.

## OpenCap and LESS Alongside EMG

OpenCap is smartphone motion capture, which we use to measure landing mechanics in tandem with EMG. To score those landings we use the Landing Error Scoring System (LESS), which counts technique errors in a drop-jump landing; a higher score means poorer landing mechanics [10]. In 829 youth soccer athletes, those who later tore their ACL averaged 6.2 compared with 4.4 for those who didn't, and a score of 5 or more best flagged higher risk [11].

![LESS items and scoring, from Padua et al. [10] {wide}](less-table.jpg)

These landing errors pose potential injury risks but don't necessarily result in injury, so LESS is a screening tool, not a diagnosis. The 5+ threshold also comes from youth soccer athletes aged 11–18, not college-aged athletes [11]. In this project, OpenLESS scores each landing from the OpenCap data, and the OpenCap ground-contact time, shifted by the LED offset, marks contact in EMG time (see Methods).

## Prior Work

### Richardson et al. [12]

Looked into how different landing surfaces (sand, grass, firm ground) affect knee mechanics and muscle activity in 20 recreational female athletes during single-leg hop landings, using motion capture and EMG. Sand and grass had some reduction in mechanical loading on the knee. This study is particularly similar to our proposed experiment.

### Hagins et al. [13]

8 professional dancers did 40 cm drop jumps on flat vs. inclined surfaces. Landing on a laterally inclined surface significantly increased knee valgus (4°), peak knee flexion (9°), and side-to-side ground reaction force, showing that the landing surface changes the same valgus risk variable we measure. EMG was also collected, but the reported findings are kinematics and forces.

### Frese et al. [14]

Surface EMG on the vastus medialis and lateralis of 15 female volleyball players (6 with chronic knee pain). Players with knee pain had a significantly lower VM/VL activation ratio in their painful leg during jumps, on hard and sand surfaces, showing that surface EMG during jumps can detect muscle imbalances linked to knee problems. Two caveats: the study looks at chronic knee pain rather than ACL injury, and the authors deliberately did not normalize to MVC, arguing that non-normalized EMG is valid when each subject is compared with themselves [14].

### LESS

LESS (Landing Error Scoring System) is an established screening metric for ACL tear risk [10].
