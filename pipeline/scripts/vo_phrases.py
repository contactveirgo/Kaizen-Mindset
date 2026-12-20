import soundfile as sf, numpy as np, json, re
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/w/kokoro-v1.0.onnx','/home/user/w/voices-v1.0.bin')
exec(open('/home/user/w/vo.py').read().split('sr=24000')[0].split('k=Kokoro')[1].split('\n',1)[1])
sr=24000;out=[np.zeros(int(.12*sr),np.float32)];t=.12;seg=[]
for i,(s,g) in enumerate(zip(L,gap)):
    ph=[p.strip() for p in re.findall(r'[^.?!]+[.?!]?',s) if p.strip()]
    P=[]
    for j,p in enumerate(ph):
        a,sr=k.create(p,voice='af_heart',speed=1.0,lang='en-us')
        idx=np.where(np.abs(a)>0.01)[0];a=a[max(0,idx[0]-240):idx[-1]+480]
        P.append({"t0":round(t,3),"t1":round(t+len(a)/sr,3),"text":p})
        out.append(a.astype(np.float32));t+=len(a)/sr
        if j<len(ph)-1: out.append(np.zeros(int(.16*sr),np.float32));t+=.16
    seg.append({"i":i,"t0":P[0]['t0'],"t1":P[-1]['t1'],"text":s,"ph":P})
    out.append(np.zeros(int(g*sr),np.float32));t+=g
sf.write('/home/user/w/vo.wav',np.concatenate(out),sr)
json.dump(seg,open('/home/user/w/seg.json','w'),indent=0)
for s in seg:
    for p in s['ph']: print(s['i'],p['t0'],p['t1'],p['text'])
print(t)
