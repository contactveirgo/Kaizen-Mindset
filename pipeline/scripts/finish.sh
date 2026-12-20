#!/usr/bin/env bash
# Mix VO + music + SFX, speed everything to 1.2x, encode the final short.
# Run in the work dir after render.mjs (frames2/) and audio.py (music.wav, sfx.wav) finished.
# Usage: bash finish.sh <raw_duration_seconds> <out.mp4>
set -e
D=${1:-47.4}; OUT=${2:-final.mp4}
ffmpeg -y -loglevel error -i vo.wav -i music.wav -i sfx.wav -filter_complex \
 "[0:a]aresample=48000,apad=whole_dur=$D,asplit=2[v][sc];[1:a]volume=0.42[m];[m][sc]sidechaincompress=threshold=0.04:ratio=6:attack=20:release=300[md];[2:a]volume=0.36[s];[v][md][s]amix=inputs=3:normalize=0:duration=first,atrim=0:$D,atempo=1.2,loudnorm=I=-14:TP=-1.0:LRA=11,aresample=48000[out]" \
 -map "[out]" -c:a pcm_s16le mix12.wav
# frames are 2160x3840 PNG (supersampled) at 50 fps -> /1.2 = exactly 60 fps, downscale lanczos to 1080x1920
ffmpeg -y -loglevel error -framerate 50 -i frames2/f%05d.png -i mix12.wav -filter_complex \
 "[0:v]setpts=PTS/1.2,fps=60,scale=1080:1920:flags=lanczos,unsharp=5:5:0.4:5:5:0[v]" \
 -map "[v]" -map 1:a -c:v libx264 -preset slow -crf 12 -tune animation -pix_fmt yuv420p -profile:v high -level 4.2 \
 -x264-params "aq-mode=3" -c:a aac -b:a 256k -movflags +faststart -shortest "$OUT"
ffprobe -v error -show_entries format=duration,bit_rate:stream=width,height,r_frame_rate -of compact "$OUT"
