---
title: Background
subtitle: The ACL, knee alignment, and the tools we use to measure landings.
---

## Relevant background & biology

- The ACL is one of the main ligaments found within the knee which helps keep the knee joint stable [1].
- Athletes in certain sports strain their lower body upon performing tasks required of them in their sport, making them more susceptible to ACL injuries.
- Women are found to be two to eight times more likely to sustain ACL injuries compared to men [2], possibly due to key anatomical differences such as:
  - Women have a wider pelvis than men, which alters load distribution and biomechanics during movement.
  - Women have lower levels of testosterone, which inhibits muscle

## Knee alignments: valgus, normal, and varus

![Valgus, normal, and varus knee patterns [13]](images/knee.jpg)

Key terminology: normal knee (hip, knee, and ankle in line), knee varus (knees bow outward), and knee valgus (knees collapse inward), which are all knee alignments as a result of a body movement [3]. Our band condition adds a valgus force on the knees.

## Surface EMG to analyze landing electric potential data

### How muscles produce signals

- Body movements involve communication between the central nervous system, nerves, and muscles
- Electrical signals in the brain travel down the spinal cord, through motor neurons, and to the muscles, causing them to contract
- The more a muscle contracts, the more electrical activity it outputs

### Electromyography (EMG)

- EMG uses electrodes to translate muscle activity into readable data that can be used in the assessment of muscles and nerve cells [6].
- Surface EMG is the standard non-invasive approach, in which electrodes are placed on the skin over a muscle rather than inserted into it [7].

Electric potential from EMG can be used to analyze muscle strains involved with unloading the stresses experienced by the ACL upon landing. We are focusing on the gastrocnemius: depending on how a person lands, certain stresses placed on the quad can incite ACL strains large enough to cause severe injury [11].

## OpenCap and LESS alongside EMG

- OpenCap as a resource to characterize landing performance in tandem with EMG
- Landing error scoring system (LESS) as a tool to assess movement patterns that may predispose athletes to ACL injuries
- OpenLESS scores each landing from the OpenCap data. Higher LESS score = more landing errors
- The OpenCap ground-contact time, shifted by the LED offset, marks contact in EMG time

![LESS items and scoring, from Padua et al. [12]](images/less-table.jpg)

## Prior work

- Richardson et al. [10]
  - Looked into how different landing surfaces (sand, grass, firm ground) affect knee mechanics and muscle activity in 20 recreational female athletes during single-leg hop landings, using motion capture and EMG. Sand and grass had some reduction in mechanical loading on the knee.
- Hagins et al. [8]
  - How an inclined landing surface affected joint angles and muscle EMG amplitude in professional dancers.
- Frese et al. [9]
  - EMG readings during jumps of healthy vs. injured volleyball players; found differences in the activation of a few quadriceps muscles.
- LESS
  - LESS scoring is an established metric for measuring ACL tear risk [12]
