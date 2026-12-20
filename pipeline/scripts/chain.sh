#!/bin/bash
# usage: chain.sh "code|font|title|dur|bd0|bd1|mp4name|folder|short" ...
# For each video: build index.html, render 4K frames, mix audio, encode, split for PC.
cd /home/user/w
for spec in "$@"; do
  IFS='|' read -r code font title dur b0 b1 mp4 folder short <<< "$spec"
  echo "=== $code start $(date +%T)" >> /tmp/chain.log
  cp "$font" jp.woff2
  sed "s#<title>Why is the milk in the back?</title>#<title>$title</title>#" part_head.html > src.html
  cat ${code}_body.html part_help.js ${code}_tl.js part_ctrl.js >> src.html
  python3 build.py
  rm -rf /home/user/w/frames3
  for k in 0 1 2 3; do node render.mjs $k 4 > /tmp/r$k.log 2>&1 & done; wait
  cp vo_${code}.wav vo.wav; cp seg_${code}.json seg.json
  sed -i "s/^DUR = .*/DUR = $dur/; s/^breakdown = .*/breakdown = ($b0, $b1)/" audio.py
  python3 audio.py >> /tmp/chain.log 2>&1
  bash /mnt/project-files/bang-motion/pipeline/scripts/encode_hq.sh $dur $mp4 >> /tmp/chain.log 2>&1
  mkdir -p ${code}-bak; cp $mp4 sfx.json src.html ${code}-bak/
  P=/mnt/project-files/bang-motion/$folder
  mkdir -p $P; cp $mp4 src.html index.html $P/
  bash /mnt/project-files/bang-motion/pipeline/scripts/split_for_pc.sh /home/user/w/$mp4 $P/transfer $short >> /tmp/chain.log 2>&1
  echo "=== $code done $(date +%T)" >> /tmp/chain.log
  touch /tmp/chain_${code}.done
done
