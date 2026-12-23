# Phonon 31m (Apache 2.0), voice Delia. 4 takes per phrase, keep the most typical one, trim dead air.
import sys,json,numpy as np,soundfile as sf,ptts
sys.path.insert(0,'/home/user/w/hb');from lines import P
ptts.set_num_threads(4)
V=sys.argv[1] if len(sys.argv)>1 else 'Delia'
tts=ptts.TTS(lang='en');sr=tts.sample_rate
def env(a,w):return np.sqrt(np.convolve(a*a,np.ones(w)/w,'same'))
def tidy(a):
    w=int(.01*sr);e=env(a,w);th=max(e.max()*0.02,1e-4)
    idx=np.where(e>th)[0];a=a[max(0,idx[0]-int(.03*sr)):idx[-1]+int(.06*sr)]
    # shrink internal silences longer than 0.28 s to 0.22 s
    e=env(a,w);q=e<th;out=[];i=0;n=len(a)
    while i<n:
        if q[i]:
            j=i
            while j<n and q[j]:j+=1
            L=j-i
            if L>int(.28*sr):
                k=int(.22*sr);out.append(a[i:i+k//2]*np.linspace(1,0,k//2));out.append(a[j-k//2:j]*np.linspace(0,1,k//2))
            else:out.append(a[i:j])
            i=j
        else:
            j=i
            while j<n and not q[j]:j+=1
            out.append(a[i:j]);i=j
    return np.concatenate(out)
takes={}
out=[np.zeros(int(.08*sr),np.float32)];t=.08;seg={}
for pid,s,g in P:
    cands=[]
    for seed in (1,2,3,4):
        a=tidy(np.asarray(tts.synth(s,voice=V,seed=seed,temperature=0.45),dtype=np.float32))
        cands.append(a)
    d=np.array([len(c) for c in cands]);best=cands[int(np.argmin(np.abs(d-np.median(d))))]
    seg[pid]=[round(t,3),round(t+len(best)/sr,3)];out.append(best);t+=len(best)/sr
    out.append(np.zeros(int(g*sr),np.float32));t+=g
    print(pid,[round(x/sr,2) for x in d],flush=True)
sf.write('/home/user/w/hb/vo_raw.wav',np.concatenate(out),sr);seg['END']=round(t+.35,3)
json.dump(seg,open('/home/user/w/hb/seg.json','w'));print(seg,sr)
