---
title: Background
subtitle: The ACL, why female athletes are at higher risk, and the tools we use to measure landings.
---

## The ACL and athletic injuries

- The ACL is one of the main ligaments found within the knee which helps keep the knee joint stable [1].
- Athletes in high-impact running/cutting sports strain their lower body excessively, making them more susceptible to ACL injuries.

![ACL anatomy and tear [2]](acl-anatomy.jpg)

Athletes in certain sports strain their lower body upon performing tasks required of them in their sport, making them more susceptible to ACL injuries. The differences in male and female anatomy have been extensively researched, providing insight into the susceptibilities for ACL injuries that arise in female athletes.

## Increased female ACL injury risk

Women are found to be two to eight times more likely to sustain ACL injuries compared to men [3], likely due to key anatomical and biological differences such as:

- Women have a wider pelvis than men, which alters load distribution and biomechanics during movement
- Women have lower levels of testosterone, which slightly reduces their rate of muscle growth that can protect the ACL [3]

## Knee alignments: valgus, normal, and varus

![Valgus, normal, and varus knee patterns [5]](knee.jpg)

Key terminology (from left to right): knee valgus (knees collapse inward), normal knee (hip, knee, and ankle in line), knee varus (knees bow outward), which are all possible knee alignments as a result of a body movement [4]. Normal knee, knee valgus, and knee varus are all knee alignments that can result from a body movement [13]. Knee valgus is the alignment this project focuses on: the band condition in our protocol adds a valgus force at the knees.

## How muscles produce electrical signals

- Body movements involve communication between the central nervous system, nerves, and muscles
- Electrical signals in the brain travel down the spinal cord, through motor neurons, and to the muscles, causing them to contract
- The more a muscle contracts, the more electrical activity it outputs

Movement is generated when electrical signals in the brain travel down the spinal cord, through motor neurons, and to the muscles. This electrical stimulation causes electrical activity in the muscles, leading them to contract, which produces further electrical activity. The more a muscle contracts, the more electrical activity it outputs [14].

## Electromyography (EMG)

- EMG uses electrodes to translate muscle activity into readable data that can be used in the assessment of muscles and nerve cells [6].
- Surface EMG is the standard non-invasive approach, in which electrodes are placed on the skin over a muscle rather than inserted into it [7].

## Why the quadriceps

Electric potential from EMG can be used to analyze muscle strains involved with unloading the stresses experienced by the ACL upon landing from a jump. We are focusing on the quadriceps: stiff landings, likely caused by tensing the quads before ground contact, are linked to ACL injury risk, and landing knock-kneed (in knee valgus) is considered a key factor in the higher rate of ACL tears among women [8].

![Musculoskeletal modeling, EMG sensor placement, and a landing test. Image: Cyborg and Bionic Systems, https://spj.science.org/doi/10.34133/cbsystems.0126](emg-landing-figure.jpg)

## OpenCap and LESS alongside EMG

- OpenCap as a resource to characterize landing performance in tandem with EMG
- Landing error scoring system (LESS) as a tool to assess movement patterns that may predispose athletes to ACL injuries
- OpenLESS scores each landing from the OpenCap data. Higher LESS score = more landing errors
- The OpenCap ground-contact time, shifted by the LED offset, marks contact in EMG time

![LESS items and scoring, from Padua et al. [9]](less-table.jpg)

A few things to keep in mind about LESS:

- All of these landing errors pose potential injury risks for subjects but don't necessarily result in injury
- It is a screening used to flag potential ACL tear risk, not a diagnosis
- We compare it with EMG electric potential amplitude to see whether muscle activity tracks landing errors
- We use OpenLESS, which pairs OpenCap and LESS into one Python workflow. The Python scripts for running OpenLESS are linked from https://pmc.ncbi.nlm.nih.gov/articles/PMC12418479/#s5

## Prior work

Previous literature exists in the field that utilizes EMG measurement technology as well as testing athlete performance on varied surfaces.

### Richardson et al. [10]

One paper that is particularly similar to our proposed experiment is Richardson et al. [10]. The study examines how different landing surfaces affect knee mechanics and muscle activity in recreationally active females during single-leg hop landing tests. The different landing surfaces they used were sand, grass, and "firm ground." The subjects were 20 recreational female athletes. They took data with both motion capture and electromyography techniques. They concluded that sand and grass surfaces had some reduction in mechanical loading on the knee during landing.

### Hagins et al. [11]

Hagins et al. [11] analyzes how an inclined landing surface affected certain biomechanical metrics. These metrics included joint angles (which we can obtain through OpenCap) and muscle EMG amplitude. It is important to note that the subjects of this study were professional dancers.

### Frese et al. [12]

Frese et al. [12] analyzes EMG readings during jumps of healthy vs. injured volleyball players. They found differences in the activation of a few quadriceps muscles between these two groups.

### LESS

LESS scoring is an established metric for measuring ACL tear risk [9].
