import soundfile as sf, numpy as np, json, re
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/w/kokoro-v1.0.onnx','/home/user/w/voices-v1.0.bin')
L=["Ask yourself two questions a day for seven days. Ben Franklin did it for decades.",
"In his autobiography, he laid out his daily schedule. And it opens and closes with a question.",
"At five in the morning: What good shall I do this day?",
"At night, before bed: What good have I done today?",
"That's it. One question aims your day. The other makes you check.",
"The experiment. Seven days, starting New Year's week.",
"Every morning, answer the first question in one line. Every night, answer the second.",
"Write it down. Phone notes is fine.",
"Small counts. Call your mom. Help a coworker. Finish one thing.",
"Comment, I'm in.",
"Follow Upward Habits, for more seven-day experiments.",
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
y=np.concatenate(out);sf.write('/home/user/w/vo_fq.wav',y,sr)
json.dump(seg,open('/home/user/w/seg_fq.json','w'),indent=0);
for s in seg: print(s)
print(t)
