#!/usr/bin/env bash
# Voice polish + mix at 1.15x. In: vo_raw.wav, music.wav, sfx.wav  Out: mix115.wav
set -e; cd /home/user/w/hb; D=$(python3 -c "import json;print(json.load(open('seg.json'))['END'])")
ffmpeg -y -loglevel error -i vo_raw.wav -f lavfi -i "anoisesrc=color=pink:amplitude=0.0009:sample_rate=48000:seed=3" -filter_complex \
 "[0:a]aresample=48000,highpass=f=75,equalizer=f=250:t=q:w=1.1:g=-2.5,equalizer=f=3200:t=q:w=1.4:g=1.5,highshelf=f=9500:g=1.5,deesser=i=0.35,acompressor=threshold=-21dB:ratio=2.4:attack=8:release=140:makeup=1.6,aecho=0.92:0.6:21|34:0.06|0.035,apad=whole_dur=$D[v];[1:a]lowpass=f=5000,atrim=0:$D[rt];[v][rt]amix=inputs=2:normalize=0:duration=first[vo]" \
 -map "[vo]" -c:a pcm_s24le vo_proc.wav
ffmpeg -y -loglevel error -i vo_proc.wav -i music.wav -i sfx.wav -filter_complex \
 "[0:a]asplit=2[v][sc];[1:a]volume=0.34[m];[m][sc]sidechaincompress=threshold=0.03:ratio=8:attack=25:release=420[md];[2:a]volume=0.42[s];[v][md][s]amix=inputs=3:normalize=0:duration=first,atrim=0:$D,atempo=1.15,loudnorm=I=-14:TP=-1.0:LRA=9,aresample=48000[out]" \
 -map "[out]" -c:a pcm_s16le mix115.wav
ffprobe -v error -show_entries format=duration -of csv=p=0 mix115.wav
