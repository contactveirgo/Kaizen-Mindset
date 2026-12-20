import soundfile as sf, numpy as np, json, re
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/w/kokoro-v1.0.onnx','/home/user/w/voices-v1.0.bin')
L=["The marshmallow test said self-control decides your future.",
"A twenty-eighteen redo said, not so fast.",
"In the original Stanford studies, preschoolers could eat one marshmallow now, or wait, and get two.",
"Kids who waited longer did better as teens. So the story became, teach kids to wait, and they'll succeed.",
"But those kids came from a preschool on Stanford's own campus.",
"In twenty-eighteen, researchers retested the idea with more than nine hundred kids from across the U.S.",
"The link was only about half as strong. And after accounting for family background and early skills, it shrank by about two-thirds.",
"Waiting wasn't the magic. A lot of it was the life around the kid.",
"So here's the takeaway. Self-control isn't destiny. Your surroundings shape it.",
"Want more of it? Change your environment. Keep the marshmallow out of the room.",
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
y=np.concatenate(out);sf.write('/home/user/w/vo_mm.wav',y,sr)
json.dump(seg,open('/home/user/w/seg_mm.json','w'),indent=0);
for s in seg: print(s)
print(t)
