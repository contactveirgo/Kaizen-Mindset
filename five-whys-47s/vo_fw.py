import soundfile as sf, numpy as np, json, re
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/w/kokoro-v1.0.onnx','/home/user/w/voices-v1.0.bin')
L=["Toyota asks why, five times. Try it on why you quit the gym every February.",
"Taiichi Ohno built the Toyota Production System. His rule: when something breaks, ask why. Then ask again. Five times.",
"His famous example: a machine stopped. Why? A fuse blew. Keep asking, and five whys later, the real cause: no strainer on the oil pump. Metal scraps got in.",
"Replace the fuse, and it breaks again. Add the strainer, and it's fixed.",
"Now, your gym habit. Why did I stop? Too tired.",
"Why? I went after work. Why? Mornings felt impossible. Why? I'm in bed at one A.M. Why? I scroll in bed.",
"So the fix isn't more willpower. It's charging your phone outside the bedroom.",
"Next time a goal dies, don't just change the fuse. Ask why, five times.",
"Follow Upward Habits, for more old methods that still work.",
]
gap=[0.4,0.5,0.5,0.5,0.5,0.5,0.5,0.55,0]
sr=24000;out=[np.zeros(int(.12*sr),np.float32)];t=.12;seg=[]
for i,(s,g) in enumerate(zip(L,gap)):
    a,sr=k.create(s,voice='af_heart',speed=1.0,lang='en-us')
    idx=np.where(np.abs(a)>0.01)[0];a=a[max(0,idx[0]-240):idx[-1]+480]
    # find internal pauses (>=120ms below thresh) -> phrase boundaries
    env=np.convolve(np.abs(a),np.ones(240)/240,'same');q=env<0.006
    pauses=[];j=0
    while j<len(q):
        if q[j]:
            e=j
            while e<len(q) and q[e]: e+=1
            if (e-j)/sr>=0.12 and j>0 and e<len(q): pauses.append(((j+e)/2)/sr)
            j=e
        else: j+=1
    seg.append({"i":i,"t0":round(t,3),"t1":round(t+len(a)/sr,3),"text":s,"pauses":[round(t+p,3) for p in pauses]})
    out.append(a.astype(np.float32));t+=len(a)/sr
    out.append(np.zeros(int(g*sr),np.float32));t+=g
y=np.concatenate(out);sf.write('/home/user/w/vo_fw.wav',y,sr)
json.dump(seg,open('/home/user/w/seg_fw.json','w'),indent=0);
for s in seg: print(s)
print(t)
