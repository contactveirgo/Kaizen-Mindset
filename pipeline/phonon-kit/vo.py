# Phonon 31m (Apache 2.0), voice Delia. 4 takes per phrase, keep the median-length one, cut dead air.
# usage: python3 vo.py <code>   reads lines_<code>.py, writes vo_<code>.wav + seg_<code>.json
import sys,json,importlib,numpy as np,soundfile as sf,ptts
D='/home/user/w/v/';sys.path.insert(0,D);C=sys.argv[1];P=importlib.import_module('lines_'+C).P
SAY={'Hokusai':'Hoh-koo-sigh'}
ptts.set_num_threads(4);tts=ptts.TTS(lang='en');sr=tts.sample_rate
def env(a,w):return np.sqrt(np.convolve(a*a,np.ones(w)/w,'same'))
def tidy(a):
    w=int(.01*sr);e=env(a,w);th=max(e.max()*0.02,1e-4)
    idx=np.where(e>th)[0];a=a[max(0,idx[0]-int(.03*sr)):idx[-1]+int(.06*sr)]
    q=env(a,w)<th;out=[];i=0;n=len(a)
    while i<n:
        j=i
        while j<n and q[j]==q[i]:j+=1
        if q[i] and j-i>int(.28*sr):
            k=int(.22*sr);out+=[a[i:i+k//2]*np.linspace(1,0,k//2),a[j-k//2:j]*np.linspace(0,1,k//2)]
        else:out.append(a[i:j])
        i=j
    return np.concatenate(out)
out=[np.zeros(int(.08*sr),np.float32)];t=.08;seg={}
for pid,s,g in P:
    for k,v in SAY.items():s=s.replace(k,v)
    c=[tidy(np.asarray(tts.synth(s,voice='Delia',seed=sd,temperature=0.45),np.float32)) for sd in (1,2,3,4)]
    d=np.array([len(x) for x in c]);b=c[int(np.argmin(np.abs(d-np.median(d))))]
    seg[pid]=[round(t,3),round(t+len(b)/sr,3)];out+=[b,np.zeros(int(g*sr),np.float32)];t+=len(b)/sr+g
    print(pid,[round(x/sr,2) for x in d],flush=True)
seg['END']=round(t+.35,3);sf.write(D+f'vo_{C}.wav',np.concatenate(out),sr);json.dump(seg,open(D+f'seg_{C}.json','w'));print(seg)
