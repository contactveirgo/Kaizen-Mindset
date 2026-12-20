import soundfile as sf, numpy as np, json, re
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/w/kokoro-v1.0.onnx','/home/user/w/voices-v1.0.bin')
L=["He fought over sixty duels and never lost. Days before he died, he wrote twenty-one rules.",
"This is Miyamoto Musashi, Japan's most famous swordsman. In sixteen forty-five, a week before his death, he handed a student a short list.",
"He called it the Dokkodo. The Path of Walking Alone.",
"Most of the rules are about what he refused to waste energy on.",
"Do not regret what you have done. Never be jealous. Resentment and complaint are right for no one.",
"And one rule that holds the rest. Think lightly of yourself, and deeply of the world.",
"Pick one rule this week. Every time you catch yourself complaining, stop, and name one thing you'll do instead.",
"A man who never lost a duel spent his last days on that.",
"Follow Upward Habits, for more lessons from dead mentors.",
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
y=np.concatenate(out);sf.write('/home/user/w/vo_mu.wav',y,sr)
json.dump(seg,open('/home/user/w/seg_mu.json','w'),indent=0);
for s in seg: print(s)
print(t)
