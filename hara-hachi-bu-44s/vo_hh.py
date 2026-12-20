import soundfile as sf, numpy as np, json, re
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/w/kokoro-v1.0.onnx','/home/user/w/voices-v1.0.bin')
L=["Okinawans have a three-word rule at dinner.",
"Try it this Christmas, and watch what happens.",
"Hah-rah hah-chee boo. Eat until you're eighty percent full.",
"It's an old Confucian-inspired teaching, and Okinawa's elders are famous for living by it.",
"Traditionally, they ate about eighteen hundred to nineteen hundred calories a day.",
"Their typical BMI? Around eighteen to twenty-two. For Americans over sixty, it's about twenty-six.",
"Here's the trick. Your stomach's I'm full signal lags behind your fork.",
"So by the time you feel stuffed, you've already overshot.",
"The experiment. Seven days, through Christmas week.",
"At every meal, stop when you're no longer hungry. Not when you're full.",
"Push the plate away. Wait ten minutes. See if you still want it.",
"Comment, I'm in.",
"Follow Upward Habits, for more seven-day experiments.",
]
gap=[0.4,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.5,0.55,0]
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
y=np.concatenate(out);sf.write('/home/user/w/vo_hh.wav',y,sr)
json.dump(seg,open('/home/user/w/seg_hh.json','w'),indent=0);
for s in seg: print(s)
print(t)
