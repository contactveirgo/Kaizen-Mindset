import soundfile as sf, numpy as np, json, re
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/w/kokoro-v1.0.onnx','/home/user/w/voices-v1.0.bin')
L=["Ninety-three percent of communication is body language.",
"The guy who ran the study says that's wrong.",
"In nineteen sixty-seven, UCLA psychologist Albert Mehrabian ran two small experiments.",
"People heard single words, like dear, or terrible, spoken in a tone that didn't match.",
"Then they judged one thing. Does this person like me, or not?",
"From that came the famous split. Seven percent words. Thirty-eight percent tone. Fifty-five percent face.",
"But Mehrabian says it only applies to feelings and attitudes. Not to communication in general.",
"Think about it. If words were only seven percent, you could follow a movie in any language.",
"Here's the real lesson. When your words and your tone don't match, people believe the tone.",
"So when it matters, make them match.",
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
y=np.concatenate(out);sf.write('/home/user/w/vo_mh.wav',y,sr)
json.dump(seg,open('/home/user/w/seg_mh.json','w'),indent=0);
for s in seg: print(s)
print(t)
