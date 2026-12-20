#!/usr/bin/env bash
# Mix VO + music + SFX at 1.15x and encode the max-quality 1080p (no size cap).
# Usage: bash encode_hq.sh <raw_duration_seconds> <out.mp4>   (work dir /home/user/w, frames in frames3/ at 1200/23 fps)
set -e
D=$1; OUT=$2
ffmpeg -y -loglevel error -i vo.wav -i music.wav -i sfx.wav -filter_complex \
 "[0:a]aresample=48000,apad=whole_dur=$D,asplit=2[v][sc];[1:a]volume=0.42[m];[m][sc]sidechaincompress=threshold=0.04:ratio=6:attack=20:release=300[md];[2:a]volume=0.36[s];[v][md][s]amix=inputs=3:normalize=0:duration=first,atrim=0:$D,atempo=1.15,loudnorm=I=-14:TP=-1.0:LRA=11,aresample=48000[out]" \
 -map "[out]" -c:a pcm_s16le mix115.wav
ffmpeg -y -loglevel error -framerate 1200/23 -i frames3/f%05d.png -i mix115.wav -filter_complex \
 "[0:v]setpts=PTS*20/23,fps=60,scale=1080:1920:flags=lanczos,unsharp=5:5:0.55:5:5:0[v]" \
 -map "[v]" -map 1:a -c:v libx264 -preset veryslow -crf 10 -tune animation -pix_fmt yuv420p -profile:v high -level 4.2 \
 -x264-params "aq-mode=3" -c:a aac -b:a 320k -movflags +faststart -shortest "$OUT"
ffprobe -v error -show_entries format=duration,size:stream=width,height,r_frame_rate -of compact "$OUT"
