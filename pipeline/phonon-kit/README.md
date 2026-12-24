# phonon-kit: how a new video is made with the Phonon voice

Used for Pointing and Calling (`pc`) and Hokusai (`hk`). Work dir is /home/user/w/v; it expects anton.woff2 and node_modules (puppeteer-core, gsap) in /home/user/w (see ../workdir) and the Gaman src.html as the page base.

1. Write `lines_<code>.py` (phrase id, text, gap). `python3 vo.py <code>` records it (Phonon 31m, Delia) and writes `seg_<code>.json`. `python3 asr.py <code>` transcribes it back to catch misreadings.
2. Write `scene_<code>.py` (art, captions, timeline). All times come from `T('phrase', fraction)`, so a re-recorded voice re-times the page by itself. Get a kanji subset font as `jp_v.woff2`.
3. `python3 kit.py <code>` builds the page; `node snap.mjs <code> <times>` makes a contact sheet.
4. `node render.mjs <code> 0 0` exports the SFX times, then `python3 audio.py <code>` and `bash mix.sh <code>`.
5. Run 4 workers of `node render.mjs <code> <k> 4` (about 10 minutes), then `bash enc.sh <code> <out.mp4>`.
