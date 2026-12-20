import soundfile as sf, numpy as np, json, re
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/w/kokoro-v1.0.onnx','/home/user/w/voices-v1.0.bin')
L=["One day you'll pick up your kid for the last time, and you won't know it.",
"Japan has a phrase for that feeling. Ee-chee-go ee-chee-eh.",
"One time, one meeting.",
"It comes from the tea ceremony. In the fifteen hundreds, tea master Sen no Ree-kyoo taught it.",
"His student wrote it down. Treat every gathering as if it can happen only once in a lifetime.",
"Even with the same people, the same room, the same tea, that moment never repeats.",
"So tomorrow, at the Christmas table, put the phone away.",
"Look around. Notice who's there. Listen to every story, all the way to the end.",
"This exact Christmas will never happen again.",
"Follow Upward Habits, for more words English doesn't have.",
]
gap=[0.45,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.6,0]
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
y=np.concatenate(out);sf.write('/home/user/w/vo_ic.wav',y,sr)
json.dump(seg,open('/home/user/w/seg_ic.json','w'),indent=0);
for s in seg: print(s)
print(t)
