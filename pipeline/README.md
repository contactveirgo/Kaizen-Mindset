# Bang Animation: standard short-video pipeline

Mr H asked (2026-12-10) for every video in this project to be made this way. The Kaizen short (`../kaizen-40s/`) set the look; the Kakeibo video (`../kakeibo-7day-48s/`, approved 2026-12-11) is the reference build for the current settings below.

## Fixed settings
| Part | Standard |
|---|---|
| Animation | **bang-motion** skill (`../bang-motion/`), one `index.html` with GSAP. gsap is inlined from npm and fonts are base64 from fonts.gstatic (no CDN at play time). Pick a new visual style per topic (skill Hukum #3). Captions go in a fixed HUD layer so camera zooms never crop them. |
| Format | 9:16, 1080x1920, 60 fps, under 60 s after the speed-up. A HUD pill badge at the top names the planner series and episode (e.g. "SOLD A MYTH #1"), one color per series; keep scene content below local y~230 so it clears the badge. |
| Hook | Something big happens in the first 2 s (slam text, boom, shake, flash), plus a surprising claim or number |
| Voice | **Kokoro TTS (kokoro-onnx v1.0), voice `af_heart`**, speed 1.0, lang en-us. Synthesize one clip per phrase (split each line on . ? !) with 0.16 s gaps and 0.3 to 0.55 s between lines (`scripts/vo_phrases.py`, reads L/gap from vo.py) so every phrase has an exact start time for the captions. Spell hard words phonetically for TTS ("kah-kay-boh", "mahn-poh-kay", "nineteen-oh-four"). Model: github.com/thewh1teagle/kokoro-onnx releases `model-files-v1.0`. edge-tts and huggingface are blocked in the cloud. |
| Speed | Video and voice are both sped to **1.15x** (changed from 1.2x on 2026-12-11; Mr H found 1.2x a tiny bit too much). Render raw frames at **1200/23 fps (52.17)**, then `setpts=PTS*20/23` gives exactly 60 fps. Audio uses `atempo=1.15`, which keeps the voice's pitch natural. |
| SFX | Synthesized in numpy (`scripts/audio.py`): whoosh, whooshbig, swoosh, swish, tick, pop, blip, boom, impact, riser, slash, brush, ding, crumble, page, boing, click, gong. The page calls `sfx(kind,time,gain)` and the times are exported from `window.OPENER.SFX` into `sfx.json`, so the sounds always land on the animation. |
| Music | Original synth track (104 bpm raw, about 125 after 1.2x, A minor Am-F-C-G with kick, clap, hats, bass, arp and pad), sidechain-ducked under the voice, loudnorm to -14 LUFS |
| Quality | Frames rendered at **deviceScaleFactor 2 (2160x3840) as PNG**. **No size cap** (Mr H, 2026-12-11): one 1080p file, lanczos downscale + unsharp 0.55, x264 `-preset veryslow -crf 10 -tune animation aq-mode=3`, AAC 320k (`scripts/encode_hq.sh`). About 36 MB for 48 s. No 4K file. |
| Delivery | Finished MP4 goes to the PC folder **`C:\Users\Dr. Umar Babagana Ka\Desktop\Upward Habits\Contents\Not Posted\`** (Mr H, 2026-12-11). Not the George Knows folder, which belongs to a different channel. Working files (index.html, src.html, vo-script.md, MP4) go to `/mnt/project-files/bang-motion/<name>/`. device_commit_files can't send files over 25 MB, and its upload adds about 5.9 KB to anything that looks like an MP4, which breaks a plain byte split. So run `scripts/split_for_pc.sh` (two parts, 64 junk bytes in front of part 0, plus a `MAKE-<name>-video.bat` that rejoins them with PowerShell, checks the size and cleans up). Commit the .uh0/.uh1/.bat to Not Posted, check the sizes with device_list_dir, and ask Mr H to double-click the .bat. Also attach the MP4 in the thread. |

## Steps (cloud container; paths in the scripts assume work dir /home/user/w)
1. `pip install kokoro-onnx soundfile scipy`, then `npm i puppeteer-core gsap` in the work dir. Download the two Kokoro files. Chrome is at /usr/bin/google-chrome.
2. Write the script lines into `scripts/vo.py` (L and gap lists) and run `scripts/vo_phrases.py` → `vo.wav` and `seg.json` with per-phrase times.
3. Write `src.html` (see `template-kaizen-src.html` for the helpers: say/unsay, fly, travel whip-blur, shake, count, sfx, HUD captions). Use `__ANTON__`/`__JP__`/`__GSAP__` placeholders, then run `scripts/build.py` → `index.html`.
4. Check frames with `node scripts/snap.mjs <t1> <t2> ...` and fix any cropping or overlap.
5. Render with 4 workers: `for k in 0 1 2 3; do node scripts/render.mjs $k 4 & done; wait` (FPS=1200/23, writes frames3/ and `sfx.json`). A 55 s raw clip takes about 30 min at 2x.
6. Run `python3 scripts/audio.py` (set DUR inside) to make `music.wav` and `sfx.wav`.
7. Run `bash scripts/encode_hq.sh <raw_dur> <name>-hq-1080p.mp4`, then `bash scripts/split_for_pc.sh <mp4> <project dir>/transfer <shortname>` and commit the parts + .bat to Not Posted. (finish.sh / enc2pass.sh are the old 1.2x, size-capped path.)
