# Just a shoe (Andrew Huberman) — 29 s at 1.15x
Script #2 from the Dec 22 script format. Voice: Phonon 31m (Apache 2.0), voice Delia, temperature 0.45, best of 4 takes per line, dead air removed. Video + voice at 1.15x, 1080x1920, 60 fps.

You walk in from work, trip over a shoe, and yell at your kid about it.
The shoe only twisted the cap. You'd been a shaken-up bottle of soda since lunch.
With a shaken soda, you let the air out slowly. Do that with me.
Breathe in through your nose. Sneak in a little more on top.
Now let it out through your mouth, nice and slow.
Andrew Huberman helped run a Stanford study on this breath. After a month of five minutes a day, people said they felt less anxious.
Tomorrow, do it in the driveway for a few minutes.
Let the air out in the car. Then it's just a shoe.

Post caption note: early study of healthy volunteers (Stanford, 2023); the other breathing and meditation groups improved too; not medical advice.

Rebuild: python3 vo_phonon.py Delia; python3 build.py; node export_sfx.mjs; python3 audio_hb.py; bash mix.sh; render.mjs x4 workers; encode (see pipeline/scripts/encode_hq.sh).
