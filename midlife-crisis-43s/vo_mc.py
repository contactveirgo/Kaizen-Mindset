import soundfile as sf, numpy as np, json, re
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/w/kokoro-v1.0.onnx','/home/user/w/voices-v1.0.bin')
L=["The term midlife crisis is only sixty-one years old. Here's what the man who coined it actually found.",
"In nineteen sixty-five, a Canadian psychoanalyst named Elliott Jaques studied the lives of great artists.",
"Some, like Mozart and Raphael, died in their mid-thirties. Others changed their work completely.",
"Jaques said the crisis wasn't about sports cars. It's the moment you realize your time is limited.",
"And for the artists who faced it, the work got deeper. Slower. Better.",
"Decades later, a big U.S. survey found only about one in four adults say they had a midlife crisis. Many were set off by life events, not age.",
"So if you feel it, skip the sports car. Ask what you'd build if time were short. Then start it.",
"Follow Upward Habits, for more science on how life really works.",
]
gap=[0.4,0.5,0.5,0.5,0.5,0.5,0.55,0]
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
y=np.concatenate(out);sf.write('/home/user/w/vo_mc.wav',y,sr)
json.dump(seg,open('/home/user/w/seg_mc.json','w'),indent=0);
for s in seg: print(s)
print(t)
