# Shared page builder: takes scenes from scene_<code>.py and writes src.html + index.html (bang-motion Kaizen world).
import sys,json,re,base64,importlib
D='/home/user/w/v/';sys.path.insert(0,D);C=sys.argv[1]
base=open('/mnt/project-files/bang-motion/gaman-42s/src.html').read()
M=importlib.import_module('scene_'+C);seg=json.load(open(D+f'seg_{C}.json'))
head=base[:base.index('<svg width="0" height="0"')]
helpjs=base[base.index('<script>__GSAP__'):base.index("{const w=$('#bk2')")]
ctrl=base[base.index('/* controls */'):]
head=head.replace('<title>Gaman</title>',f'<title>{M.TITLE}</title>').replace('background:var(--pink);color:var(--ink);font-size:46px',f'background:{M.ACC};color:{M.ACCINK};font-size:46px').replace('#badge b{font-weight:400;color:#A3123F}',f'#badge b{{font-weight:400;color:{M.ACCNUM}}}')
head=head.replace('.plat{border-top-color:var(--pink);box-shadow:0 -24px 60px rgba(255,143,171,.3)}',f'.plat{{border-top-color:{M.ACC};box-shadow:0 -24px 60px {M.ACC}4d}}')
head=head.replace('</style>','.hl.b i{background:var(--blue)}.hl.b{color:var(--paper)}.big{color:var(--paper)}'+getattr(M,'CSS','')+'</style>')
n=len(M.LBL)
helpjs=re.sub(r'DUR=[\d.]+;',f'DUR={seg["END"]};',helpjs,1).replace('NS_=9',f'NS_={n}')
helpjs=re.sub(r"const LBL=\[.*?\];",lambda _:'const LBL='+json.dumps(M.LBL)+';',helpjs,1)
def hl(t):return re.sub(r'\[(\w):([^\]]+)\]',lambda m:f'<span class="hl {m[1]}"><i></i>{m[2]}</span>',t)
caps='';capjs=''
for i,(row,text,a,b) in enumerate(M.CAPS):
    caps+=f'    <div class="cap sm" id="k{i}" style="left:50px;top:{[1170,1310][row]}px;font-size:{[96,96][row]}px;white-space:nowrap">{hl(text)}</div>\n'
    capjs+=f"say('#k{i}',{a:.3f},{{dur:.36,st:.05}});unsay('#k{i}',{b:.3f});\n"
LOGO='''<div class="blob" data-s="%d" data-x="40" data-y="80" style="width:1000px;height:1000px;background:radial-gradient(circle,#FFD56B 0,#FFC23D 55%%,#E39B00 100%%);box-shadow:0 0 220px 60px rgba(255,194,61,.45)"></div>
    <div class="obj" id="logo9" data-s="%d" data-x="240" data-y="230" style="width:600px;height:600px"><svg viewBox="0 0 600 600"><path d="M60 540 H200 V420 H330 V300 H460 V180 H560 V560 H60Z" fill="#0E1016"/><path d="M120 400 L470 70" stroke="#FF3B30" stroke-width="44" stroke-linecap="round"/><path d="M360 60 H490 V190" stroke="#FF3B30" stroke-width="44" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>'''%(n,n)
body=f'''<svg width="0" height="0" style="position:absolute"><defs>{M.SYMS}</defs></svg>
<div id="stage">
  <div id="world">
    <div id="bgfx"><div class="grid"></div></div>
{M.BODY}
    {LOGO}
  </div>
  <div id="hud">
    <div id="hudShade"></div>
    <div id="badge">{M.BADGE}</div>
{caps}    <div class="cap sm" id="h1" style="left:50px;top:1240px;font-size:100px;white-space:nowrap">FOLLOW <span class="hl g"><i></i>UPWARD HABITS</span></div>
    <div class="cap sm" id="h2" style="left:50px;top:1390px;font-size:64px;white-space:nowrap">{M.CTA}</div>
  </div>
  <div class="vig"></div>
  <div id="flash"></div>
</div>
<div id="dbg"><button id="dPlay">Play</button><input id="dScrub" type="range" min="0" max="1000" value="0"><span id="dClock">0.00s</span></div>

'''
extra='''
const SEG=%s;const T=(p,f=0)=>SEG[p][0]+f*(SEG[p][1]-SEG[p][0]);
const scene=(n,at,z=1)=>{travel(at-.12,n,{dur:.42,z});blob(n,at-.04);};
const idle=(sel,a,b,amp=10,rot=1)=>{const k=Math.max(1,Math.round((b-a)/1.1));tl.to(sel,{y:'-='+amp,rotate:'+='+rot,duration:(b-a)/k/2,ease:'sine.inOut',yoyo:true,repeat:k*2-1},a);};
const flash=(at,o=.5)=>{tl.set('#flash',{opacity:o},at);tl.to('#flash',{opacity:0,duration:.3},at);};
const slam=(sel,at,s=2.4,g=.8)=>{tl.fromTo(sel,{opacity:0,scale:s},{opacity:1,scale:1,duration:.24,ease:'power4.in',immediateRender:false},at-.2);sfx('impact',at,g);shake(at,14,.35);};
'''%json.dumps(seg)
cta=f'''
{{const t=T('{M.LAST}');tl.to('#badge',{{opacity:0,y:-60,duration:.3}},t-.15);travel(t-.15,{n},{{dur:.55,z:.86}});sfx('whooshbig',t-.15,1);
tl.to('#hudShade',{{opacity:1,duration:.5}},t);say('#h1',t+.05);blob({n},t);fly('#logo9',t+.15,{{from:{{x:0,y:-300,rotate:-10,scale:.3}},amp:12,snd:'gong'}});
say('#h2',t+1.2,{{st:.06}});shake(t+1.9,10,.3);sfx('impact',t+1.95,.7);tl.to(C,{{z:.8,duration:DUR-t-.6,ease:'sine.inOut'}},t+.5);}}
tl.to({{}},{{duration:.01}},DUR-.01);
'''
fit="document.fonts.ready.then(()=>{$$('.cap').forEach(el=>{const ws=words(el);let w=ws.reduce((a,s)=>a+s.offsetWidth,0)+ws.length*14;if(w>950)el.style.fontSize=(parseFloat(el.style.fontSize)*950/w)+'px';});tl.pause(0,false)"
ctrl=ctrl.replace("document.fonts.ready.then(()=>{tl.pause(0,false)",fit)
src=head+body+helpjs+extra+M.TL+'\n/* captions */\n'+capjs+cta+ctrl
open(D+f'src_{C}.html','w').write(src)
b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
open(D+f'index_{C}.html','w').write(src.replace('__ANTON__',b('/home/user/w/anton.woff2')).replace('__JP__',b(D+'jp_v.woff2')).replace('__GSAP__',open('/home/user/w/node_modules/gsap/dist/gsap.min.js').read()))
