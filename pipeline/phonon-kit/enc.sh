#!/usr/bin/env bash
# usage: enc.sh <code> <out.mp4>   standard max-quality encode (crf 10, veryslow, lanczos + unsharp)
set -e; cd /home/user/w/v
ffmpeg -y -loglevel error -framerate 1200/23 -i fr_$1/f%05d.jpg -i mix_$1.wav -filter_complex "[0:v]setpts=PTS*20/23,fps=60,scale=1080:1920:flags=lanczos:out_color_matrix=bt709:out_range=tv,unsharp=5:5:0.55:5:5:0,format=yuv420p[v]" -map "[v]" -map 1:a \
 -c:v libx264 -preset veryslow -crf 10 -tune animation -profile:v high -level 4.2 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -x264-params aq-mode=3 -c:a aac -b:a 320k -movflags +faststart -shortest "$2"
ffprobe -v error -show_entries format=duration,size:stream=width,height,r_frame_rate,nb_frames -of compact "$2"
