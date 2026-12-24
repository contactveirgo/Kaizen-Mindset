# Upward Habits video production progress

Standing order from Mr H (2026-12-11): make the content-plan videos one after another, in calendar order, without waiting for a "next" from him, and keep going after a usage-limit reset until every video in content-plan/upward-habits-content-plan.md is done. No additions beyond the recipe: no "Next up..." teaser (end card is "Follow Upward Habits, for more ..."), starting with Danshari.

Recipe: pipeline/README.md (1.15x, Kokoro af_heart, 4K frames at 1200/23 fps to 1080p60, crf 10, series badge, split delivery via split_for_pc.sh + MAKE-*.bat to PC Desktop\Upward Habits\Contents\Not Posted).

Resume a fresh machine: unpack pipeline/workdir/workdir-small.tgz into /home/user/w, `npm i puppeteer-core gsap`, pip install kokoro-onnx soundfile scipy, download kokoro-v1.0.onnx + voices-v1.0.bin from github.com/thewh1teagle/kokoro-onnx releases. Each video = <xx>_body.html + <xx>_tl.js + vo.py lines, built with part_head.html/part_help.js/part_ctrl.js + build.py; see any finished video's src.html for a full example.

## Done (all in bang-motion/<folder>/ with MP4, vo-script.md, src.html, transfer/)
| Planner slot | Video | Folder |
|---|---|---|
| Mon Dec 14 noon | Old Methods #1 Morita | morita-motivation-44s |
| Dec 14-15 | 7-Day Experiment #1 Kakeibo | kakeibo-7day-48s |
| | Sold a Myth #1 10,000 steps | steps-myth-48s |
| | Old Methods #2 interval walking | interval-walking-41s |
| Wed Dec 16 noon | Dead Mentors #1 Lincoln hot letter | lincoln-letter-44s |
| Wed Dec 16 7 PM | Borrowed Words #1 Yutori | yutori-45s |
| Thu Dec 17 noon | Sold a Myth #2 goldfish | goldfish-myth-44s |
| Thu Dec 17 7 PM | Old Methods #3 moai | moai-44s |
| Fri Dec 18 noon | One-off phone cut-back (Pew) | phone-cutback-50s |
| Fri Dec 18 7 PM | Sold a Myth #3 willpower | willpower-myth-50s |
| Sat Dec 19 noon | Old Methods #4 Danshari | danshari-45s |
| Sat Dec 19 7 PM | Dead Mentors #2 Darwin's Sandwalk | darwin-sandwalk-40s |
| Sun Dec 20 noon | Borrowed Words #2 Tsundoku | tsundoku-34s |
| Mon Dec 21 noon | Old Methods #5 Naikan | naikan-45s |
| Mon Dec 21 7 PM | 7-Day Experiment #2 Hara hachi bu | hara-hachi-bu-44s |
| Tue Dec 22 noon | Sold a Myth #4 93% body language | mehrabian-myth-45s |
| Tue Dec 22 7 PM | Borrowed Words #3 Kuchisabishii | kuchisabishii-38s |
| Wed Dec 23 noon | Dead Mentors #3 Seneca evening review | seneca-review-42s |
| Wed Dec 23 7 PM | Old Methods #6 Radio taiso | radio-taiso-47s |
| Thu Dec 24 noon | Borrowed Words #4 Ichigo ichie | ichigo-ichie-36s |
| Thu Dec 24 7 PM | Sold a Myth #5 Marshmallow test | marshmallow-myth-49s |
| Fri Dec 25 noon | One-off Happiness U-curve | happiness-u-curve-45s |
| Fri Dec 25 7 PM | Old Methods #7 Shinrin-yoku | shinrin-yoku-48s |
| Sat Dec 26 noon | Sold a Myth #6 Dopamine detox | dopamine-detox-49s |
| Sat Dec 26 7 PM | Dead Mentors #4 Hemingway | hemingway-rule-42s |
| Sun Dec 27 noon | Old Methods #8 Hagakure | hagakure-42s |
| Mon Dec 28 noon | Dead Mentors #5 Franklin virtues | franklin-virtues-41s |
| Mon Dec 28 7 PM | 7-Day Experiment #3 Franklin questions | franklin-questions-36s |
| Tue Dec 29 noon | Sold a Myth #7 21-day habit | habit-21-days-myth-44s |
| Tue Dec 29 7 PM | Old Methods #9 Shu-ha-ri | shu-ha-ri-39s |
| Wed Dec 30 noon | Sold a Myth #8 Yale goals | yale-goals-myth-41s |
| Wed Dec 30 7 PM | Old Methods #10 Five whys | five-whys-47s |
| Thu Dec 31 noon | Sold a Myth #9 Ikigai chart | ikigai-myth-45s |
| Thu Dec 31 7 PM | Old Methods #11 Benedict bells | benedict-bells-40s |
| Fri Jan 1 noon | Dead Mentors #6 Musashi Dokkodo | musashi-dokkodo-42s |
| Fri Jan 1 7 PM | Borrowed Words #5 Nemawashi | nemawashi-34s |
| Sat Jan 2 noon | One-off Midlife crisis | midlife-crisis-43s |
| Sat Jan 2 7 PM | Old Methods #12 Takuan | takuan-unfettered-mind-37s |
| Sun Jan 3 noon | Borrowed Words #6 Gaman | gaman-42s |
| New, no slot yet | Old Methods #13 Pointing and calling (Phonon voice) | point-and-call-44s |
| New, no slot yet | Dead Mentors #7 Hokusai (Phonon voice) | hokusai-wave-48s |

## Status (2026-12-12 11:15 UTC)
EVERY content-plan video is made and delivered to PC Desktop\Upward Habits\Contents\Not Posted (two-part .uh0/.uh1 + MAKE-<short>-video.bat each).
Not made on purpose: the three 7-Day Experiment "results" slots (Dec 20, Dec 27, Jan 3 7 PM). They need real viewer comments first.
Note: split_for_pc.sh now writes an empty .uh1 when the MP4 is under 19 MB (Nemawashi was the first).

2026-12-24: videos beyond the plan are made with the Phonon voice (Delia) and pipeline/phonon-kit.
