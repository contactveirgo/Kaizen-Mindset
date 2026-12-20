#!/usr/bin/env bash
# usage: enc2pass.sh <extra_vf> <video_bitrate> <out.mp4>
set -e
VF="setpts=PTS/1.2,fps=60$1"
for P in 1 2; do
  OUT=$3; [ $P = 1 ] && OUT=/dev/null
  ffmpeg -y -loglevel error -framerate 50 -i frames2/f%05d.png -i mix12.wav -filter_complex "[0:v]$VF[v]" -map "[v]" -map 1:a \
   -c:v libx264 -preset slow -b:v $2 -pass $P -passlogfile "pl_$(basename $3)" -tune animation -pix_fmt yuv420p -profile:v high \
   -c:a aac -b:a 160k -movflags +faststart -shortest -f mp4 $OUT
done
ls -la $3
