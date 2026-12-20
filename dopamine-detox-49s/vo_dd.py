import soundfile as sf, numpy as np, json, re
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/w/kokoro-v1.0.onnx','/home/user/w/voices-v1.0.bin')
L=["You can't detox dopamine. Here's what the doctor who started the trend actually meant.",
"The dopamine fast went viral in twenty-nineteen. Some people even stopped eating well, working out, and seeing friends.",
"The idea: starve your brain of dopamine, and everything feels exciting again.",
"But that's not how dopamine works. Avoiding fun doesn't drain it.",
"Dr. Cameron Sepah, the California psychologist behind it, meant something much simpler.",
"A classic therapy move: cut the cues that trigger a bad habit.",
"Pick one habit that's running you. Like late-night scrolling, or online shopping.",
"Then make it harder to start. Phone in another room. Apps logged out.",
"He suggests small doses. One to four hours at the end of the day. One weekend day. A weekend every few months. A week a year.",
"It's not a detox. It's taking back control.",
"Follow Upward Habits, for more myths you were sold.",
]
gap=[0.4,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.55,0]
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
y=np.concatenate(out);sf.write('/home/user/w/vo_dd.wav',y,sr)
json.dump(seg,open('/home/user/w/seg_dd.json','w'),indent=0);
for s in seg: print(s)
print(t)
