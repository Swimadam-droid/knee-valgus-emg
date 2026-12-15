# Site settings
# Edit the text after each colon. Lines starting with # are notes and are ignored.

brand: Knee Valgus · EMG + OpenCap
title: Analyzing Knee Valgus During High-Stress Movements with EMG & OpenCap
authors: Max Buchanan, Angel Perez & Adam Vanluvanee
school: Harvey Mudd College | Fall 2026
lead: A low-cost pipeline that pairs surface EMG with smartphone motion capture (OpenCap) to study how knee valgus during drop-jump landings relates to muscle activation and ACL injury risk.
# Hero animation on the home page, drawn from a real CoolTerm .csv (Time_s,RAW) in this repo.
# To swap trials, upload a new .csv and change the file name here.
hero_data: Jump_1.csv
hero_label: Calf muscle activity (EMG) during one drop jump
# Seconds of the recording to show (blank = all). 3 skips the board's power-up ramp, like the Results plots.
hero_from: 3
hero_to:
# Ground-contact marker. Fill in the video frames and the site works out the EMG time:
#   EMG time = (contact_frame - led_off_frame) / fps - 1   (logging starts 1 s after the last LED blink ends)
# led_off_frame = the frame in the same video where the LED's 3rd blink turns off.
contact_frame: 800
led_off_frame: 111
fps: 60
# Or skip the frames and type the EMG time in seconds here instead (this wins if filled in):
contact: 10.883

footer: Max Buchanan, Angel Perez & Adam Vanluvanee · E164 · Harvey Mudd College, Fall 2026

# Your GitHub repo as username/repo-name. Turns on the "Edit site" link in the footer.
repo: Swimadam-droid/knee-valgus-emg

# Pages in the nav, in order, as  Nav label = file name (without .md, from the same folder).
# To add a page: create future-work.md, then add a line like   Future Work = future-work
pages:
Home = home
Background = background
Methods = methods
Results = results
Discussion = discussion
Sources = sources
