import soundfile as sf, numpy as np, json, re
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/w/kokoro-v1.0.onnx','/home/user/w/voices-v1.0.bin')
L=["Before you plan your purpose for twenty twenty-seven: that ikigai chart isn't Japanese.",
"You know the one. Four circles. What you love, what you're good at, what the world needs, and what you can be paid for.",
"It started as a purpose diagram by a Spanish author, Andres Zuzunaga, around twenty eleven.",
"In twenty fourteen, a blogger swapped one word. Purpose became ikigai. And it went viral.",
"In Japan, ikigai is much smaller. It's your reason to get up in the morning.",
"Your first coffee. Your garden. Your grandkids. It doesn't have to pay you a dime.",
"And it matters. In a study of over forty-three thousand Japanese adults, people without ikigai were more likely to die over the next seven years.",
"So skip the four circles. Write down three small things you'd get out of bed for.",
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
y=np.concatenate(out);sf.write('/home/user/w/vo_ik.wav',y,sr)
json.dump(seg,open('/home/user/w/seg_ik.json','w'),indent=0);
for s in seg: print(s)
print(t)
