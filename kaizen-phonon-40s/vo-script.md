# Kaizen remake with the Phonon voice (2026-12-23)
Same script and same animation as kaizen-40s (its index.html), re-timed to a new voice-over. Voice: Phonon 31m (Apache 2.0), voice Delia, temperature 0.45, best of 4 takes per sentence, silences over 0.28 s cut, 0.12 s between sentences and 0.18 s between lines. Video + voice at 1.15x, 1080x1920, 60 fps, 39.7 s.
How: kz_vo.py makes vo_raw.wav + map.json (knots new time -> old page time, at line and sentence boundaries); warp_render.mjs renders the old page at the warped times; SFX times are warped the same way; music = pipeline audio.py with DUR 45.717.
Script: see kz_lines.py (unchanged from the original Kaizen video).
