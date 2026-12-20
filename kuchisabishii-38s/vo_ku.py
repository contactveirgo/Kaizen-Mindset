import soundfile as sf, numpy as np, json, re
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/w/kokoro-v1.0.onnx','/home/user/w/voices-v1.0.bin')
L=["Japan has a word for why you keep opening the fridge when you're not hungry.",
"Koo-chee sah-bee-shee.",
"It means lonely mouth.",
"Not hunger. Just a mouth that wants something to do.",
"Scientists at Maastricht University tested it. People watched a documentary for an hour. On another day, the same clip, on repeat.",
"With a bowl of M and M's nearby, they ate more when they were bored.",
"The researchers' conclusion? We snack to escape boredom, not because we're hungry.",
"So next time you're at the fridge, ask one question. Am I hungry, or am I bored?",
"If you're bored, feed your mind instead. Take a walk. Text a friend. Drink some water.",
"Follow Upward Habits, for more words English doesn't have.",
]
gap=[0.4,0.45,0.5,0.5,0.5,0.5,0.5,0.5,0.55,0]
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
y=np.concatenate(out);sf.write('/home/user/w/vo_ku.wav',y,sr)
json.dump(seg,open('/home/user/w/seg_ku.json','w'),indent=0);
for s in seg: print(s)
print(t)
