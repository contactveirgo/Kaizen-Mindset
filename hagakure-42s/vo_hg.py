import soundfile as sf, numpy as np, json, re
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/w/kokoro-v1.0.onnx','/home/user/w/voices-v1.0.bin')
L=["Samurai pictured their own death every morning. They said it set them free.",
"It's from Hah-gah-koo-ray, a samurai handbook spoken by Yamamoto Tsunetomo around seventeen sixteen.",
"His advice: every morning, while you're calm, picture your own death. Clearly. Then go live your day.",
"Live as if you were already dead, he said, and you gain freedom.",
"It sounds dark. But modern research backs a version of it.",
"In a twenty-eleven study, people who vividly imagined their own death felt a big jump in gratitude.",
"People who only thought about death in the abstract? No change.",
"The end of the year is the perfect time to try it.",
"Ask yourself: if this were my last year, what would I stop putting off?",
"Then do that thing first.",
"Follow Upward Habits, for more old methods that still work.",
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
y=np.concatenate(out);sf.write('/home/user/w/vo_hg.wav',y,sr)
json.dump(seg,open('/home/user/w/seg_hg.json','w'),indent=0);
for s in seg: print(s)
print(t)
