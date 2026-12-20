import soundfile as sf, numpy as np, json, re
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/w/kokoro-v1.0.onnx','/home/user/w/voices-v1.0.bin')
L=[
"One percent better, every day.",
"In one year, that makes you thirty-seven times better.",
"That's not motivation. It's math.",
"It's called Kaizen. A Japanese idea that means, change for the better.",
"Toyota built its factories on it. Every worker could suggest one small fix.",
"Thousands of tiny fixes, added up to one of the biggest carmakers on Earth.",
"Here's the trick. Forget giant goals. Take steps so small, they feel almost silly.",
"Want to read more? Read one page. Want to get fit? Do one push-up.",
"Tiny steps don't scare your brain. So you actually start. And starting is everything.",
"Then, every single day, ask one question. What can I do a little better today?",
"Tiny steps. Every day. That's Kaizen.",
"So, what's your one percent today?",
]
gap=[0.2,0.35,0.5,0.45,0.3,0.5,0.4,0.45,0.5,0.55,0.6,0]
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
y=np.concatenate(out);sf.write('/home/user/w/vo.wav',y,sr)
json.dump(seg,open('/home/user/w/seg.json','w'),indent=0);
for s in seg: print(s)
print(t)
