import soundfile as sf, numpy as np, json, re
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/w/kokoro-v1.0.onnx','/home/user/w/voices-v1.0.bin')
L=["A Zen monk taught the Shogun's swordsman one rule. Don't let your mind stop.",
"The monk was Takuan. In the sixteen hundreds, he wrote a letter to Yagyu Munenori, sword teacher to the Shogun.",
"If your mind stops on your opponent's sword, he wrote, you'll be cut.",
"Stop on his hands, his feet, your own fear. Same result.",
"Picture the Buddhist figure with a thousand arms. If her mind stopped on one arm, the other nine hundred ninety-nine would be useless.",
"So the mind should stop nowhere, and fill the whole body.",
"Try it in your next hard conversation. When one word stings, notice it, let it go, and keep listening to all of it.",
"Follow Upward Habits, for more old methods that still work.",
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
y=np.concatenate(out);sf.write('/home/user/w/vo_tk.wav',y,sr)
json.dump(seg,open('/home/user/w/seg_tk.json','w'),indent=0);
for s in seg: print(s)
print(t)
