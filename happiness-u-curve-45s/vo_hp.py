import soundfile as sf, numpy as np, json, re
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/w/kokoro-v1.0.onnx','/home/user/w/voices-v1.0.bin')
L=["Economists found the age you're most likely to be miserable. It's forty-seven.",
"Dartmouth economist David Blanchflower looked at happiness data from a hundred and thirty-two countries.",
"Everywhere he looked, the same shape showed up. A U.",
"Happiness starts high when you're young, slides through your thirties and forties, and bottoms out around forty-seven in rich countries. Forty-eight in poorer ones.",
"And it held up even after accounting for things like education and jobs.",
"The dip is real. He says it's about as big as the hit from a major life event, like losing a job.",
"But here's the part nobody tells you. After the bottom, it climbs back up.",
"So if you're in your forties and feel stuck, you're not broken. You're at the bottom of the U.",
"And from the bottom, the only way is up.",
"Follow Upward Habits, for more science on how life really works.",
]
gap=[0.45,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.55,0]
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
y=np.concatenate(out);sf.write('/home/user/w/vo_hp.wav',y,sr)
json.dump(seg,open('/home/user/w/seg_hp.json','w'),indent=0);
for s in seg: print(s)
print(t)
