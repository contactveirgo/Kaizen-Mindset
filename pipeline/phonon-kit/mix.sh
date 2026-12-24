#!/usr/bin/env bash
# Voice polish + mix at 1.15x. usage: mix.sh <code>
set -e; cd /home/user/w/v; C=$1; D=$(python3 -c "import json;print(json.load(open('seg_$C.json'))['END'])")
ffmpeg -y -loglevel error -i vo_$C.wav -f lavfi -i "anoisesrc=color=pink:amplitude=0.0009:sample_rate=48000:seed=3" -filter_complex \
 "[0:a]aresample=48000,highpass=f=75,equalizer=f=250:t=q:w=1.1:g=-2.5,equalizer=f=3200:t=q:w=1.4:g=1.5,highshelf=f=9500:g=1.5,deesser=i=0.35,acompressor=threshold=-21dB:ratio=2.4:attack=8:release=140:makeup=1.6,aecho=0.92:0.6:21|34:0.06|0.035,apad=whole_dur=$D[v];[1:a]lowpass=f=5000,atrim=0:$D[rt];[v][rt]amix=inputs=2:normalize=0:duration=first[vo]" -map "[vo]" -c:a pcm_s24le voproc_$C.wav
ffmpeg -y -loglevel error -i voproc_$C.wav -i music_$C.wav -i sfx_$C.wav -filter_complex \
 "[0:a]asplit=2[v][sc];[1:a]volume=0.38[m];[m][sc]sidechaincompress=threshold=0.035:ratio=7:attack=20:release=350[md];[2:a]volume=0.38[s];[v][md][s]amix=inputs=3:normalize=0:duration=first,atrim=0:$D,atempo=1.15,loudnorm=I=-14:TP=-1.0:LRA=9,aresample=48000[out]" -map "[out]" -c:a pcm_s16le mix_$C.wav
ffmpeg -hide_banner -i mix_$C.wav -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:|Duration" | tail -3
