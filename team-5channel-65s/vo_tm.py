import soundfile as sf, numpy as np, json, sys
from kokoro_onnx import Kokoro
k=Kokoro('/home/user/w/kokoro-v1.0.onnx','/home/user/w/voices-v1.0.bin')
L=["Three people. Five channels. A hundred and fifty posts, every single week.",
"It's a big plan. And it only works if all three of us do our part.",
"Meet Oomar. He runs TikTok. Sixty-three posts a week, across George Knows, Upward Habits, and Period Health.",
"Meet Oliver. Same three channels, on Instagram, Facebook, and Threads. Another sixty-three.",
"Oomar and Oliver only met this year. Now they post side by side.",
"And meet Abdul. He and Oomar go way back. Abdul runs YouTube. Three Story Shorts a day, plus three long videos a week.",
"Here's how it fits. Money, habits, and women's health build a community that buys our products.",
"Story Shorts and long-form get paid by the platforms. Two engines. One team.",
"If one of us stops, a whole platform goes quiet.",
"But if each of us does our part, every day, that's a hundred and fifty posts a week. Nearly eight thousand a year.",
"What does it cost us? About an hour a day each. Twenty-one and a half hours a week, for the whole team.",
"How is that enough? Because AI does ninety percent of the work. Claude writes the scripts, animates, and voices every video. We just post.",
"Now imagine two Claude subscriptions. Or one Max plan. Just saying.",
"And the plan's estimate? About sixty thousand dollars a week. Over three million dollars a year. Picture it.",
"Oliver always says he'll bring us to the States. He quits his nine-to-five.",
"Oomar and Abdul leave Nigeria, for a penthouse in Dubai.",
"Small parts. Done daily. By three people who show up.",
"Oomar. Oliver. Abdul. Let's build it.",
]
gap=[0.45,0.5,0.5,0.5,0.5,0.55,0.5,0.55,0.5,0.55,0.5,0.5,0.6,0.5,0.5,0.55,0.5,0]
sr=24000;out=[np.zeros(int(.12*sr),np.float32)];t=.12;seg=[]
for i,(s,g) in enumerate(zip(L,gap)):
    a,sr=k.create(s,voice='af_heart',speed=1.0,lang='en-us')
    idx=np.where(np.abs(a)>0.01)[0];a=a[max(0,idx[0]-240):idx[-1]+480]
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
y=np.concatenate(out);sf.write('/home/user/w/vo_tm.wav',y,sr)
json.dump(seg,open('/home/user/w/seg_tm.json','w'),indent=0)
for s in seg: print(s['i'],s['t0'],s['t1'],s['pauses'])
print('total',t,'final',t/1.15)
