---
title: Background
subtitle: The ACL, why female athletes are at higher risk, and the tools we use to measure landings.
---

## The ACL and Athletic Injuries

The ACL is one of the main ligaments found within the knee, and it helps keep the knee joint stable [2]. Athletes in high-impact running and cutting sports strain their lower body excessively, making them more susceptible to ACL injuries such as sprains and tears [2].

![ACL anatomy and tear [3]](acl-anatomy.jpg)

## Increased Female ACL Injury Risk

That risk is not shared equally: women are two to eight times more likely to sustain ACL injuries than men [1], likely due to key anatomical and biological differences. Women have a wider pelvis than men, which alters load distribution and biomechanics during movement, and lower levels of testosterone, which slightly reduces their rate of the muscle growth that can protect the ACL. These differences in male and female anatomy have been extensively researched, providing insight into the susceptibilities for ACL injuries that arise in female athletes [1].

## Knee Alignments: Valgus, Normal, and Varus

One movement pattern tied to these injuries is how the knees line up during a landing. The figure below shows three knee alignments that can result from a body movement [4]. From left to right: knee valgus, where the knees collapse inward; a normal knee, with the hip, knee, and ankle in line; and knee varus, where the knees bow outward.

![Valgus, normal, and varus knee patterns [5]](knee.jpg)

## How Muscles Produce Electrical Signals

Knee alignment is ultimately controlled by the muscles around the joint, and muscle activity can be measured electrically. Body movements involve communication between the central nervous system, nerves, and muscles. Electrical signals in the brain travel down the spinal cord, through motor neurons, and to the muscles, causing them to contract. The more a muscle contracts, the more electrical activity it outputs [6].

## Electromyography (EMG)

Electromyography (EMG) uses electrodes to translate this muscle activity into readable data that can be used in the assessment of muscles and nerve cells [7]. Surface EMG is the standard non-invasive approach, in which electrodes are placed on the skin over a muscle rather than inserted into it [8].

## Why the Gastrocnemius

Our kit records one muscle, so we had to choose which one. Stiff, knock-kneed (valgus) landings are linked to ACL injury, and in an Oregon State University study of 82 physically active men and women, women were 3.6× more likely than men to land knock-kneed [9]. How the ankle lands also matters: in single-leg landings, a smaller ankle angle at ground contact was linked to higher peak ACL force [10]. The gastrocnemius controls the ankle and crosses the back of the knee, so we record its medial head.

![EMG and landing analysis [10] {wide}](emg-landing-figure.jpg)

### More on Xu et al. [10]

Xu et al. is the study behind that ankle finding, and it is also the closest match to how we process our signal. Their 60 healthy male subjects performed single-leg landings while 10 lower-limb muscles, including the gastrocnemius, were recorded with wireless surface EMG [10]. Landing with a smaller ankle angle at initial contact was linked to higher peak vertical ground reaction force and higher peak ACL force, which is why the muscle controlling the ankle is worth recording. To get muscle activation from the EMG, the authors rectified it, applied a 6 Hz low-pass filter (the same envelope cutoff we use), and normalized it to maximal voluntary contraction [10]. Their subjects were men doing single-leg landings, while ours was a woman doing double-leg drop jumps, so we used their findings to choose which muscle to record, not as numbers to compare our results against.

## OpenCap and LESS Alongside EMG

EMG shows what the muscle is doing, but not how the body is moving. For that we use OpenCap, a free, open-source motion capture system that estimates 3D joint angles from two or more smartphone videos [11] ([OpenCap](https://www.opencap.ai)). To turn those landings into a risk measure, we use the Landing Error Scoring System (LESS), which counts technique errors in a drop-jump landing; a higher score means poorer landing mechanics [12]. In 829 youth soccer athletes, those who later tore their ACL averaged a LESS score of 6.2, compared with 4.4 for those who didn't, and a score of 5 or more best flagged higher risk [13].

![LESS items and scoring, from Padua et al. [12] {wide}](less-table.jpg)

These landing errors pose potential injury risks but don't necessarily result in injury, so LESS is a screening tool, not a diagnosis. The 5+ threshold also comes from youth soccer athletes aged 11–18, not college-aged athletes [13]. LESS is normally scored by a trained rater watching video; we instead scored it automatically from the OpenCap data, which the Methods page describes.

## Prior Work

Several studies have combined landing tasks, motion capture, and EMG in ways that shaped our project.

### Richardson et al. [14]

Richardson et al. had 20 recreationally active female athletes perform single-leg hop landings on sand, grass, and a firm surface, while recording knee mechanics with motion capture and muscle activity with EMG. Sand and grass reduced some of the mechanical loading on the knee [14]. This is the study most similar to our original proposal, which planned to compare landing surfaces in female athletes using EMG alongside motion capture. We narrowed our final protocol to a knee band on one floor, but their results are the reason surface testing remains in our future recommendations: if softer surfaces lower knee loading, a low-cost screen could help tailor training to the surface an athlete actually plays on.

### Hagins et al. [15]

Hagins et al. had 8 professional dancers perform 40 cm drop jumps onto flat and laterally inclined surfaces. Landing on the incline significantly increased knee valgus (by 4°), peak knee flexion (by 9°), and the side-to-side difference in ground reaction force [15]. This is relevant to our band condition: like our elastic band, the incline is an outside condition imposed on the landing, and it measurably pushed the knees into more valgus. It supports our expectation that the band would worsen landing mechanics, and their side-to-side force difference is the same kind of left–right asymmetry we found in our own subject.

### Frese et al. [16]

Frese et al. recorded surface EMG from two quadriceps muscles, the vastus medialis (VM, on the inner thigh) and vastus lateralis (VL, on the outer thigh), in 15 female volleyball players, 6 of whom had chronic knee pain. During jumps on hard and sand surfaces, players with knee pain had a significantly lower VM/VL activation ratio in their painful leg [16]. This shows that surface EMG during jumps can detect side-to-side muscle imbalances linked to knee problems, the same kind of left–right comparison our setup is built for, although their study looks at chronic knee pain rather than ACL injury. It also matters for how we handle our own data: the authors deliberately did not normalize to MVC, arguing that non-normalized EMG is valid when each subject is compared only with themselves [16]. That is the situation in our study, where we compare one subject's trials with each other in raw counts.
