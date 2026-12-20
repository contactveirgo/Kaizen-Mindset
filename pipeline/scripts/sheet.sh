#!/bin/bash
# usage: sheet.sh t1 t2 ...  -> /tmp/sheet.png
cd /home/user/w
node snap.mjs "$@" | tail -1
python3 - "$@" <<'P'
import sys
from PIL import Image
ts=[float(a) for a in sys.argv[1:]]
ims=[Image.open(f'/home/user/w/snap/s{t:.1f}.png').resize((360,640)) for t in ts]
W=Image.new('RGB',(360*len(ims),640))
for i,im in enumerate(ims):W.paste(im,(i*360,0))
W.save('/tmp/sheet.png')
P
