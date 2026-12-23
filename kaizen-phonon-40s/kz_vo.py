# Phonon 31m, voice Delia: per-sentence takes (best of 4), dead air cut; builds line+sentence knots for time-warping the old Kaizen page.
import sys,re,json,numpy as np,soundfile as sf,ptts
sys.path.insert(0,'/home/user/w/rv');from kz_lines import L
from kokoro_onnx import Kokoro
ptts.set_num_threads(4);V='Delia'
tts=ptts.TTS(lang='en');sr=tts.sample_rate
kk=Kokoro('/home/user/w/kokoro-v1.0.onnx','/home/user/w/voices-v1.0.bin')
OLD=json.load(open('/home/user/w/rv/kz_old_seg.json'))
def env(a,w):return np.sqrt(np.convolve(a*a,np.ones(w)/w,'same'))
def tidy(a,s=sr):
    w=int(.01*s);e=env(a,w);th=max(e.max()*0.02,1e-4)
    idx=np.where(e>th)[0];a=a[max(0,idx[0]-int(.03*s)):idx[-1]+int(.06*s)]
    e=env(a,w);q=e<th;out=[];i=0;n=len(a)
    while i<n:
        j=i
        while j<n and q[j]==q[i]:j+=1
        if q[i] and j-i>int(.28*s):
            k=int(.22*s);out+= [a[i:i+k//2]*np.linspace(1,0,k//2),a[j-k//2:j]*np.linspace(0,1,k//2)]
        else:out.append(a[i:j])
        i=j
    return np.concatenate(out)
def pauses(a,s):
    e=np.convolve(np.abs(a),np.ones(240)/240,'same');q=e<0.006;P=[];j=0
    while j<len(q):
        if q[j]:
            k=j
            while k<len(q) and q[k]:k+=1
            if (k-j)/s>=0.12 and j>0 and k<len(q):P.append(((j+k)/2)/s)
            j=k
        else:j+=1
    return P
def best(text):
    c=[tidy(np.asarray(tts.synth(text,voice=V,seed=sd,temperature=0.45),np.float32)) for sd in (1,2,3,4)]
    d=np.array([len(x) for x in c]);return c[int(np.argmin(np.abs(d-np.median(d))))]
out=[np.zeros(int(.1*sr),np.float32)];t=.1;knots=[[0,0]];segs=[]
for li,line in enumerate(L):
    sents=[x for x in re.split(r'(?<=[.?!])\s+',line) if x]
    # old sentence boundaries: kokoro internal pauses nearest the proportional split points
    a,ks=kk.create(line.replace('Kaizen','Kai-zen'),voice='af_heart',speed=1.0,lang='en-us')
    idx=np.where(np.abs(a)>0.01)[0];a=a[max(0,idx[0]-240):idx[-1]+480];P=pauses(a,ks)
    o0,o1=OLD[li];cum=np.cumsum([len(s) for s in sents])/sum(len(s) for s in sents)
    ob=[]
    for fr in cum[:-1]:
        guess=fr*(o1-o0)
        ob.append(o0+(min(P,key=lambda p:abs(p-guess)) if P else guess))
    nb=[];t0=t
    for si,s in enumerate(sents):
        x=best(s.replace('Kaizen','Kai-zen'));out.append(x);t+=len(x)/sr
        if si<len(sents)-1:nb.append(t+.06);out.append(np.zeros(int(.12*sr),np.float32));t+=.12
    knots.append([round(t0,3),o0])
    for n_,o_ in zip(nb,ob):knots.append([round(n_,3),round(o_,3)])
    knots.append([round(t,3),o1]);segs.append([round(t0,3),round(t,3)])
    g=.18 if li<len(L)-1 else 0;out.append(np.zeros(int(g*sr),np.float32));t+=g
    print(li,round(t0,2),round(t,2),'old',o0,o1,flush=True)
END=t+0.9;knots.append([round(END,3),47.4])
sf.write('/home/user/w/rv/vo_raw.wav',np.concatenate(out),sr)
json.dump({'knots':knots,'dur_new':round(END,3),'segs':segs},open('/home/user/w/rv/map.json','w'));print(END)
