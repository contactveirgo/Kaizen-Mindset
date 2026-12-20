import soundfile as sf, numpy as np, json, re
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/w/kokoro-v1.0.onnx','/home/user/w/voices-v1.0.bin')
L=["The famous Yale study on written goals? Yale has no record it ever happened.",
"The story: in nineteen fifty-three, the three percent of Yale grads with written goals later out-earned the other ninety-seven percent combined.",
"Speakers repeated it for decades. But when reporters checked, Yale couldn't find any such study.",
"So psychologist Gail Matthews ran a real one. Small. About a hundred and fifty people.",
"Writing goals down helped. But one group did best by far.",
"People who wrote their goals, and sent a friend a weekly progress report.",
"They scored almost eighty percent higher than people who only thought about their goals.",
"So don't just write it down. Pick a friend, and text them your progress every Friday.",
"Follow Upward Habits, for more myths you were sold.",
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
y=np.concatenate(out);sf.write('/home/user/w/vo_yl.wav',y,sr)
json.dump(seg,open('/home/user/w/seg_yl.json','w'),indent=0);
for s in seg: print(s)
print(t)
