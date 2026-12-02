# Site settings
# Edit the text after each colon. Lines starting with # are notes and are ignored.

brand: Knee Valgus · EMG + OpenCap
title: Analyzing Knee Valgus with EMG & OpenCap in Tandem
authors: Max Buchanan, Angel Perez & Adam Vanluvanee
school: Harvey Mudd College | Fall 2026
lead: A low-cost pipeline that pairs surface EMG with smartphone motion capture (OpenCap) to study how knee valgus during drop-jump landings relates to muscle activation and ACL injury risk.
# Hero animation on the home page, drawn from a real CoolTerm .csv (Time_s,RAW) in this repo.
# To swap trials, upload a new .csv and change the file name here.
hero_data: Jump_1.csv
hero_label: Jump 1
# Seconds of the recording to show (blank = all). 3 skips the board's power-up ramp, like the Results plots.
hero_from: 3
hero_to:
# Ground-contact time in EMG seconds (OpenCap contact time shifted by the LED offset). Blank hides the marker.
contact:

footer: Max Buchanan, Angel Perez & Adam Vanluvanee · E164 · Harvey Mudd College, Fall 2026

# Your GitHub repo as username/repo-name. Turns on the "Edit this page" links.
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
