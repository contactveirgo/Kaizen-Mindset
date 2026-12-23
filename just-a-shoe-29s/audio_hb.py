# SFX + original calm score for "Just a shoe". Times come from sfx.json (exported by the page) and seg.json.
import sys,json,numpy as np,soundfile as sf
sys.path.insert(0,'/home/user/w');import importlib.util
from scipy.signal import butter,sosfilt
SR=48000;SEG=json.load(open('/home/user/w/hb/seg.json'));DUR=SEG['END'];N=int((DUR+1)*SR)
rng=np.random.default_rng(11)
spec=importlib.util.spec_from_file_location('A','/home/user/w/audio_fx.py');A=importlib.util.module_from_spec(spec);spec.loader.exec_module(A)
def T(d):return np.arange(int(d*SR))/SR
def bp(x,lo,hi,o=2):return sosfilt(butter(o,[lo,hi],'bandpass',fs=SR,output='sos'),x)
def lp(x,f,o=2):return sosfilt(butter(o,f,'lowpass',fs=SR,output='sos'),x)
def hp(x,f,o=2):return sosfilt(butter(o,f,'highpass',fs=SR,output='sos'),x)
def norm(x,p=1.):m=np.max(np.abs(x)) or 1;return x/m*p
def noise(d):return rng.standard_normal(int(d*SR))
# soda hiss: bright noise burst with fizz crackle
def hiss(d=.9):
    t=T(d);e=np.minimum(t/.02,1)*np.exp(-t*2.8);x=hp(noise(d),3500)*e
    fz=(rng.random(len(t))<.006)*rng.standard_normal(len(t));fz=bp(np.convolve(fz,np.exp(-np.arange(200)/25),'same'),2000,9000)*np.exp(-t*2)
    return norm(x+.6*fz,.6)
def hisslong():
    d=max(2.5,SEG['p9'][0]-SEG['p8'][0]-.4);t=T(d);e=np.minimum(t/.15,1)*np.clip((d-t)/1.2,0,1)
    x=bp(noise(d),2500,11000)*e*(1-.25*np.sin(2*np.pi*1.3*t));fz=(rng.random(len(t))<.004)*rng.standard_normal(len(t))
    fz=bp(np.convolve(fz,np.exp(-np.arange(200)/25),'same'),2000,9000)*e
    return norm(x+.5*fz,.5)
def inhale(d=1.0):
    t=T(d);e=np.sin(np.pi*np.clip(t/d,0,1))**1.5;x=bp(noise(d),600,3800)*e;return norm(x,.4)
def inhale2():return inhale(.6)
GEN=dict(A.GEN,hiss=hiss,hisslong=hisslong,inhale=inhale,inhale2=inhale2)
sfx=np.zeros(N);bn=0
for k,t,g in json.load(open('/home/user/w/hb/sfx.json')):
    x=A.blip(bn) if k=='blip' else GEN[k]()
    if k=='blip':bn+=1
    i=int(t*SR);x=x[:N-i];sfx[i:i+len(x)]+=x*g
# ---- score: F major, warm keys + pad, soft brushed groove; strips to pad for the breathing ----
nt=lambda m:440*2**((m-69)/12)
BPM=86;beat=60/BPM;bar=4*beat
ch=[[53,57,60,64],[57,60,64,67],[50,53,57,60],[46,50,53,57]]  # Fmaj7 Am7 Dm7 Bbmaj7
roots=[41,45,38,34]
def keys(f,d):
    t=T(d);x=sum(np.sin(2*np.pi*f*h*t+.3*h)*a*np.exp(-t*k) for h,a,k in((1,1,1.6),(2,.45,2.6),(3,.2,4),(4,.08,6)))
    return x*np.minimum(t/.004,1)*(1+.15*np.sin(2*np.pi*5*t))
def pad(fs,d):
    t=T(d);x=sum(sum(np.sin(2*np.pi*f*dt*t) for dt in(1,1.004,.996)) for f in fs)
    return lp(x,1400)*np.sin(np.pi*t/d)**.8
def kick():t=T(.35);f=48+90*np.exp(-t*28);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*10)
def brush(d=.18):t=T(d);return bp(noise(d),2000,9000)*np.exp(-t*20)*.35
def bass(f,d):t=T(d);return lp(np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t),400)*np.minimum(t/.01,1)*np.exp(-t*1.5)
mus=np.zeros(N);dr=np.zeros(N)
def add(b,x,t):
    i=int(t*SR)
    if i>=N or i<0:return
    x=x[:N-i];b[i:i+len(x)]+=x
calm0=SEG['p6'][0]-.3;calm1=SEG['p9'][0]-.2
t0=.15;bi=0
while t0<DUR:
    c=ch[bi%4];r=roots[bi%4]
    add(mus,pad([nt(n) for n in c],bar)*.05,t0)
    for b in range(4):
        tb=t0+b*beat
        if tb>=DUR-.3:break
        calm=calm0<=tb<calm1
        if not calm:
            if b in(0,2):add(dr,kick()*.55,tb)
            if b in(1,3):add(dr,brush(.25)*1.2,tb)
            add(dr,brush()*.5,tb+beat/2)
            add(mus,bass(nt(r),beat*1.8)*.35,tb) if b in(0,2) else None
        for e,ni in((0,b%4),(.5,(b+2)%4)):
            add(mus,keys(nt(c[ni]+12),1.2)*(.05 if calm else .08),tb+e*beat)
    t0+=bar;bi+=1
music=mus+dr*.7
fo=int((DUR-1.2)*SR);fe=int(DUR*SR);music[fo:fe]*=np.linspace(1,0,fe-fo);music[fe:]=0
sf.write('/home/user/w/hb/music.wav',norm(music,.5).astype(np.float32),SR)
sf.write('/home/user/w/hb/sfx.wav',norm(sfx,.9).astype(np.float32),SR);print('ok',DUR)
