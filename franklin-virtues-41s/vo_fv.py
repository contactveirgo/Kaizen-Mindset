import soundfile as sf, numpy as np, json, re
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/w/kokoro-v1.0.onnx','/home/user/w/voices-v1.0.bin')
L=["Ben Franklin didn't make New Year's resolutions. He did this instead.",
"In his twenties, he listed thirteen virtues he wanted. Order. Resolution. Frugality. Industry. And nine more.",
"Then he made a little book. One page per virtue, one column for each day of the week.",
"Every night, he marked a black dot for each slip.",
"The trick: he focused on just one virtue a week. The rest, he only tracked.",
"Thirteen weeks made one full cycle. Four cycles a year.",
"He never got close to perfect. But he wrote that trying made him a better and a happier man.",
"So for twenty twenty-seven, skip the giant list. Pick one habit for this week, and track the rest with a dot.",
"Next week, switch to the next one.",
"Follow Upward Habits, for more lessons from dead mentors.",
]
gap=[0.4,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.55,0]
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
y=np.concatenate(out);sf.write('/home/user/w/vo_fv.wav',y,sr)
json.dump(seg,open('/home/user/w/seg_fv.json','w'),indent=0);
for s in seg: print(s)
print(t)
