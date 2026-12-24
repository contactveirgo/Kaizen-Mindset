import json
from art import *
G=json.load(open('/home/user/w/v/seg_pc.json'))
def T(p,f=0):return G[p][0]+f*(G[p][1]-G[p][0])
TITLE='Pointing and calling';BADGE='OLD METHODS THAT STILL WORK <b>#13</b>';ACC='#FFC23D';ACCINK='#0E1016';ACCNUM='#C8102E'
CTA="FOR MORE OLD METHODS THAT STILL WORK";LAST='j1'
LBL=['ALL CLEAR','SHISA KANKO','SIGNAL, GREEN','AUTOPILOT','NEW YORK 1996','YOUR COMMUTE','DOOR, LOCKED','THIS ONE FIRST','NOT BAD MEMORY','UPWARD HABITS']
SYMS='''
<symbol id="hand" viewBox="0 0 360 150" overflow="visible"><rect x="0" y="28" width="70" height="104" rx="10" fill="#C9D2E6"/><rect x="50" y="22" width="150" height="114" rx="40" fill="#FFFFFF"/><rect x="150" y="26" width="205" height="44" rx="22" fill="#FFFFFF"/><rect x="88" y="0" width="112" height="42" rx="21" transform="rotate(-14 140 20)" fill="#FFFFFF"/><g fill="#E4E8F2"><rect x="138" y="70" width="78" height="26" rx="13"/><rect x="134" y="94" width="72" height="24" rx="12"/><rect x="126" y="115" width="62" height="21" rx="10"/></g></symbol>
<symbol id="driver" viewBox="0 0 500 700" overflow="visible"><path d="M40 700 C40 480 110 410 250 410 C390 410 460 480 460 700Z" fill="#2B3E73"/><path d="M200 410 L250 500 L300 410Z" fill="#F6F1E7"/><path d="M238 440 h24 l14 110 l-26 30 l-26 -30Z" fill="#FF3B30"/><g fill="#FFC23D"><circle cx="250" cy="620" r="11"/><circle cx="250" cy="670" r="11"/></g><rect x="212" y="340" width="76" height="90" rx="30" fill="#E0A878"/><path d="M140 210 C140 130 360 130 362 210 C372 330 330 385 256 385 C180 385 138 330 140 210Z" fill="#F2BE8E"/><ellipse cx="148" cy="265" rx="24" ry="34" fill="#E0A878"/><path d="M128 195 C120 90 200 60 260 60 C340 60 390 100 380 195Z" fill="#2B3E73"/><rect x="126" y="172" width="256" height="40" rx="8" fill="#16213F"/><path d="M230 210 H400 C420 214 424 232 404 236 C340 244 280 240 230 210Z" fill="#0E1016"/><circle cx="262" cy="125" r="24" fill="#FFC23D"/><g class="eyes"><ellipse cx="262" cy="272" rx="12" ry="16" fill="#14161E"/><ellipse cx="332" cy="272" rx="12" ry="16" fill="#14161E"/></g><path d="M300 285 q18 22 -2 30" stroke="#C98B5E" stroke-width="8" fill="none" stroke-linecap="round"/></symbol>
<symbol id="lamp" viewBox="0 0 200 620" overflow="visible"><rect x="88" y="380" width="24" height="240" fill="#59627A"/><rect x="10" y="0" width="180" height="390" rx="50" fill="#0E1016" stroke="#59627A" stroke-width="10"/><circle cx="100" cy="80" r="46" fill="#4A1512"/><circle cx="100" cy="195" r="46" fill="#4A3A12"/></symbol>
'''
arm=lambda cls:f'<g class="{cls}"><rect x="-40" y="-42" width="240" height="84" rx="42" fill="#364C8A"/><use href="#hand" x="180" y="-70" width="330" height="138"/></g>'
CSS='''.bub text{letter-spacing:.02em}'''
BODY=(
 # S1 hook
 blob(1,'radial-gradient(circle,#FF5A4F 0,#D92A20 75%)')
 +o('dr1',1,60,330,560,784,'<use href="#driver"/><g transform="translate(330,500)">'+arm('arm1')+'</g><ellipse class="mo1" cx="296" cy="336" rx="20" ry="16" fill="#7A2A20"/>','0 0 500 700','opacity:1;')
 +bubble('bu1',1,560,270,430,170,'ALL CLEAR!',100)
 +big('al1',1,140,250,800,80,'ALMOST','#FFE3A6')+big('n1',1,90,325,900,330,'0%')
 +o('ba1',1,190,690,700,390,'<rect x="0" y="70" width="700" height="96" rx="20" fill="rgba(14,16,22,.35)"/><rect class="b1a" x="0" y="70" width="700" height="96" rx="20" fill="#F6F1E7"/><text x="0" y="50" font-size="56" fill="#F6F1E7" font-family="Anton">MISTAKES: JUST LOOKING</text><rect x="0" y="280" width="700" height="96" rx="20" fill="rgba(14,16,22,.35)"/><rect class="b1b" x="0" y="280" width="700" height="96" rx="20" fill="#FFC23D"/><text x="0" y="260" font-size="56" fill="#FFC23D" font-family="Anton">POINTING + CALLING</text>')
 # S2
 +blob(2,'#F1E5C8')
 +kanji('kjA',2,190,270,700,270,'指差','#14161E')+kanji('kjB',2,190,545,700,270,'喚呼','#D92A20')
 +big('rd2',2,190,835,700,72,'SHISA KANKO','#14161E')
 +o('st2',2,365,925,350,110,'<rect width="350" height="110" rx="55" fill="#0E1016"/><text x="175" y="82" font-size="74" text-anchor="middle" fill="#FFC23D" font-family="Anton">~100 YEARS</text>')
 # S3
 +blob(3,'#1E3350')
 +o('tr3',3,90,830,900,230,'<g stroke="#59627A" stroke-width="16"><path d="M0 60 H900 M0 170 H900"/></g><g class="tie3" stroke="#6B4A2E" stroke-width="26">'+''.join(f'<path d="M{i*110-110} 30 V200"/>' for i in range(11))+'</g>')
 +o('lp3',3,730,270,200,620,'<use href="#lamp"/><circle class="gl3" cx="100" cy="310" r="110" fill="#37E08B" opacity="0"/><circle class="gr3" cx="100" cy="310" r="46" fill="#12402A"/>')
 +o('dr3',3,70,410,430,602,'<use href="#driver"/><g transform="translate(330,480)">'+arm('arm3')+'</g><ellipse class="mo3" cx="296" cy="336" rx="20" ry="16" fill="#7A2A20"/>','0 0 500 700')
 +bubble('bu3',3,160,250,530,150,'SIGNAL, GREEN!',88,'bl','#37E08B')
 # S4
 +blob(4,'#2A2347')
 +o('hd4',4,250,430,520,600,'<path d="M120 600 V470 C10 420 0 60 270 40 C470 30 500 200 480 270 L520 350 C522 372 480 372 478 378 L472 440 C468 490 410 484 360 480 V600Z" fill="#F2BE8E"/><path d="M130 250 C90 120 210 70 290 80 C410 80 440 180 400 250 C340 300 180 300 130 250Z" fill="rgba(14,16,22,.28)"/><ellipse cx="420" cy="290" rx="16" ry="22" fill="#14161E"/><path d="M390 250 q30 -22 62 -4" stroke="#8A5A36" stroke-width="12" fill="none" stroke-linecap="round"/>')
 +o('cl4',4,600,215,340,220,'<path d="M60 200 C-10 200 -10 110 55 105 C55 30 160 10 195 70 C250 40 320 80 300 130 C360 150 340 205 285 200Z" fill="#F6F1E7"/><circle cx="235" cy="95" r="24" fill="#FFC23D"/><path d="M70 175 C120 150 150 190 200 170 C230 160 260 180 285 172" stroke="#4D7CFE" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M110 165 V110 M110 112 q-34 -8 -44 18 M110 112 q34 -8 44 18" stroke="#2E9B63" stroke-width="12" fill="none" stroke-linecap="round"/>')
 +o('br4',4,420,515,240,190,'<path d="M40 130 C0 110 10 60 50 60 C50 20 100 10 120 30 C150 0 200 20 200 55 C240 65 240 115 205 130 C200 165 150 175 122 155 C95 180 45 165 40 130Z" fill="#FF8FAB"/><path d="M122 32 V154 M60 80 q25 -5 30 20 M190 80 q-25 -5 -30 20 M60 125 q20 10 35 -5 M185 125 q-20 10 -35 -5" stroke="#D4577A" stroke-width="9" fill="none" stroke-linecap="round"/>')
 +big('ap4',4,130,275,470,90,'AUTOPILOT','#FFC23D')
 +o('hn4',4,-120,770,480,200,'<use href="#hand" width="480" height="200"/>')
 # S5
 +blob(5,'#12304A')
 +big('y5',5,140,235,800,150,'1996','#FFC23D')
 +o('sb5',5,110,560,640,470,'<rect width="640" height="430" rx="40" fill="#C9D2E6"/><rect y="250" width="640" height="34" fill="#4D7CFE"/><rect x="40" y="60" width="230" height="160" rx="20" fill="#14202F"/><rect x="330" y="50" width="130" height="380" fill="#9AA6C0"/><path d="M395 50 V430" stroke="#59627A" stroke-width="8"/><circle cx="560" cy="130" r="56" fill="#FF3B30"/><text x="560" y="160" font-size="84" text-anchor="middle" fill="#fff" font-family="Anton">1</text><circle cx="120" cy="440" r="36" fill="#14161E"/><circle cx="520" cy="440" r="36" fill="#14161E"/><circle cx="150" cy="135" r="46" fill="#C98B5E"/><path d="M100 125 C100 70 200 70 200 125Z" fill="#16213F"/><path d="M85 220 C85 175 215 175 215 220Z" fill="#364C8A"/>')
 +o('zb5',5,650,400,300,90,'<rect width="300" height="90" fill="#F6F1E7"/><g fill="#14161E">'+''.join(f'<path d="M{i*60} 0 h30 l30 90 h-30Z"/>' for i in range(5))+'</g>')
 +o('hn5',5,300,600,300,125,'<use href="#hand" width="300" height="125"/>')
 # S6
 +blob(6,'#3A2A1F')
 +o('rd6',6,90,870,900,150,'<rect y="20" width="900" height="110" fill="#20242F"/><path class="ds6" d="M-200 75 H1200" stroke="#FFC23D" stroke-width="10" stroke-dasharray="70 50"/>')
 +o('hm6',6,120,690,190,190,'<path d="M0 90 L95 0 L190 90Z" fill="#FF3B30"/><rect x="25" y="88" width="140" height="102" fill="#F1E5C8"/><rect x="72" y="118" width="46" height="72" fill="#6B4A2E"/>')
 +o('of6',6,800,600,150,280,'<rect width="150" height="280" fill="#7A89AD"/><g fill="#FFE3A6">'+''.join(f'<rect x="{18+c*44}" y="{22+r*50}" width="26" height="30"/>' for r in range(5) for c in range(3))+'</g>')
 +o('ca6',6,330,745,330,190,'<path d="M20 130 C20 80 60 80 90 75 L130 20 H230 L275 78 C320 85 320 100 318 140 H20Z" fill="#2EC4B6"/><path d="M112 75 L142 35 H172 V75Z M186 35 H222 L250 75 H186Z" fill="#CDEFFF"/><circle cx="85" cy="142" r="34" fill="#14161E"/><circle cx="255" cy="142" r="34" fill="#14161E"/><circle cx="85" cy="142" r="14" fill="#8A93A8"/><circle cx="255" cy="142" r="14" fill="#8A93A8"/>')
 +o('th6',6,360,250,420,400,'<circle cx="120" cy="430" r="20" fill="#F6F1E7"/><circle cx="150" cy="380" r="32" fill="#F6F1E7"/><rect width="420" height="340" rx="120" fill="#F6F1E7"/><rect x="90" y="50" width="150" height="240" rx="8" fill="#8A4B2A"/><rect x="112" y="75" width="106" height="80" rx="6" fill="#A8623A"/><rect x="112" y="175" width="106" height="90" rx="6" fill="#A8623A"/><circle cx="216" cy="172" r="13" fill="#FFC23D"/><text class="q6" x="320" y="245" font-size="210" text-anchor="middle" fill="#FF3B30" font-family="Anton">?</text>')
 # S7
 +blob(7,'#173A2A')
 +o('do7',7,500,270,400,770,'<rect x="-24" y="-24" width="448" height="794" rx="10" fill="#F1E5C8"/><rect width="400" height="770" fill="#8A4B2A"/><rect x="50" y="50" width="300" height="270" rx="10" fill="#A8623A"/><rect x="50" y="480" width="300" height="240" rx="10" fill="#A8623A"/><circle cx="70" cy="400" r="50" fill="#FFC23D"/><g class="key7"><rect x="60" y="366" width="20" height="68" rx="10" fill="#14161E"/></g>')
 +o('hn7',7,110,595,420,175,'<use href="#hand" width="420" height="175"/>')
 +bubble('bu7',7,130,300,480,160,'DOOR, LOCKED!',88,'bl','#37E08B')
 # S8
 +blob(8,'#22304A')
 +o('sv8',8,130,400,390,390,'<rect width="330" height="330" rx="36" fill="#F6F1E7"/><rect x="55" y="70" width="220" height="210" rx="14" fill="#3A4258"/><rect x="82" y="150" width="166" height="100" rx="10" fill="#14161E"/><g fill="#FFC23D"><circle cx="95" cy="110" r="14"/><circle cx="143" cy="110" r="14"/><circle cx="191" cy="110" r="14"/><circle cx="238" cy="110" r="14"/></g>','0 0 330 330')
 +o('ky8',8,560,400,390,390,'<rect width="330" height="330" rx="36" fill="#F6F1E7"/><g fill="none" stroke="#E39B00" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"><circle cx="112" cy="125" r="52"/><path d="M150 162 L262 272 M225 236 L256 206 M192 203 L215 180"/></g>','0 0 330 330')
 +o('ck8a',8,430,720,120,120,'<circle cx="60" cy="60" r="58" fill="#2EC4B6"/><path d="M32 62 L54 84 L90 40" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
 +o('ck8b',8,860,720,120,120,'<circle cx="60" cy="60" r="58" fill="#2EC4B6"/><path d="M32 62 L54 84 L90 40" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
 +o('li8',8,390,290,540,700,'<rect width="540" height="700" rx="30" fill="#F6F1E7"/><rect width="540" height="120" rx="30" fill="#FF3B30"/><rect y="80" width="540" height="40" fill="#FF3B30"/><text x="270" y="92" font-size="78" text-anchor="middle" fill="#fff" font-family="Anton">TODAY</text><rect class="r8" x="24" y="150" width="492" height="150" rx="20" fill="#FFC23D"/><text x="60" y="256" font-size="86" fill="#14161E" font-family="Anton">1  BIG TASK</text><g fill="#C9C2B4"><rect x="60" y="360" width="380" height="34" rx="17"/><rect x="60" y="450" width="320" height="34" rx="17"/><rect x="60" y="540" width="400" height="34" rx="17"/><rect x="60" y="630" width="260" height="34" rx="17"/></g>')
 +o('hn8',8,50,440,350,146,'<use href="#hand" width="350" height="146"/>')
 +bubble('bu8',8,100,790,560,150,'THIS ONE FIRST!',90,'bl','#37E08B')
 # S9
 +blob(9,'#35203A')
 +o('br9',9,330,270,420,340,'<path d="M40 130 C0 110 10 60 50 60 C50 20 100 10 120 30 C150 0 200 20 200 55 C240 65 240 115 205 130 C200 165 150 175 122 155 C95 180 45 165 40 130Z" fill="#FF8FAB"/><path d="M122 32 V60 M60 60 q25 -5 30 14 M190 60 q-25 -5 -30 14" stroke="#D4577A" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="92" cy="98" r="9" fill="#14161E"/><circle cx="152" cy="98" r="9" fill="#14161E"/><path class="sm9" d="M96 128 Q122 112 148 128" stroke="#14161E" stroke-width="8" fill="none" stroke-linecap="round"/>','0 0 240 190')
 +big('ap9',9,140,650,800,100,'AUTOPILOT','#F6F1E7')
 +o('sw9',9,340,790,400,190,'<rect class="sb9" width="400" height="190" rx="95" fill="#FF3B30"/><circle class="kn9" cx="305" cy="95" r="76" fill="#F6F1E7"/><text class="on9" x="125" y="126" font-size="86" text-anchor="middle" fill="#fff" font-family="Anton">ON</text><text class="of9" x="270" y="126" font-size="86" text-anchor="middle" fill="#0E1016" opacity="0" font-family="Anton">OFF</text>')
)
e=lambda p:T(p)-.12
CAPS=[(0,'TRAIN DRIVERS [r:POINT] AT THINGS',.05,e('a2')),(1,'AND [g:TALK TO THEMSELVES]',T('a1',.5),e('a2')),
(0,'IT CUT [r:MISTAKES]',T('a2',.2),e('b1')),(1,'BY [g:ALMOST 85%]',T('a2',.55),e('b1')),
(0,"IT'S CALLED",T('b1'),e('b2')),(1,'[r:POINTING] AND [g:CALLING]',T('b1',.35),e('b2')),(0,'THEY HAVE DONE IT',T('b2'),e('c1')),(1,'FOR ABOUT [g:100 YEARS]',T('b2',.4),e('c1')),
(0,'SEE A [t:GREEN LIGHT]',T('c1'),e('d1')),(1,'[g:POINT] AT IT',T('c2'),T('c2',.5)),(1,'[r:SAY IT] OUT LOUD',T('c2',.56),e('d1')),
(0,'WHY IT WORKS',T('d1'),e('d2')),(0,'YOUR EYES ARE [t:LOOKING]',T('d2',.2),e('d3')),(1,'YOUR MIND IS [r:SOMEWHERE ELSE]',T('d2',.52),e('d3')),
(0,'POINT + SPEAK',T('d3'),e('e1')),(1,'[g:PULLS YOUR MIND BACK]',T('d3',.42),e('e1')),
(0,"[b:NEW YORK'S SUBWAY]",T('e1'),e('f1')),(1,'DOES IT TOO, [g:SINCE 1996]',T('e1',.4),e('f1')),
(0,'NOW, [g:YOUR LIFE]',T('f1'),e('f2')),(0,'HALFWAY TO WORK...',T('f2'),e('g1')),(1,'DID I [r:LOCK THE DOOR?]',T('f2',.55),e('g1')),
(0,'TOMORROW, [g:POINT AT THE LOCK]',T('g1'),e('h1')),(1,'AND [r:SAY IT OUT LOUD]',T('g1',.62),e('h1')),
(0,'DO IT WITH [r:THE STOVE]',T('h1'),e('h2')),(1,'AND [g:YOUR KEYS]',T('h1',.52),e('h2')),
(0,'YOUR [g:MOST IMPORTANT] TASK',T('h2',.1),e('i1')),(1,'"[t:THIS ONE FIRST]"',T('h2',.66),e('i1')),
(0,"MAYBE IT'S NOT [t:YOUR MEMORY]",T('i1'),e('j1')),(1,"MAYBE IT'S JUST [r:AUTOPILOT]",T('i2'),e('j1'))]
TL='''
const talk=(sel,a,b)=>{const k=Math.max(2,Math.round((b-a)/.24));tl.fromTo(sel,{scaleY:.25,transformOrigin:'50% 50%'},{scaleY:1.1,duration:(b-a)/k/2,ease:'sine.inOut',yoyo:true,repeat:k*2-1,immediateRender:false},a);};
gsap.set(['.mo1','.mo3'],{scaleY:.25,transformOrigin:'50% 50%'});
/* S1 */
{const [x,y]=home_(1);Object.assign(C,{x:x-10,y:y-30,z:1.07});look(.35,x,y,1,.8,'power2.inOut');}
gsap.set('.arm1',{rotation:45,svgOrigin:'0 0'});gsap.set('.blob[data-s="1"]',{opacity:1});
tl.to('.arm1',{rotation:-9,duration:.24,ease:'power4.in',svgOrigin:'0 0'},.08);sfx('swoosh',.05,.8);sfx('boom',.31,.9);shake(.31,20,.45);flash(.31,.18);
tl.to('.arm1',{rotation:-3,duration:.3,yoyo:true,repeat:5,ease:'sine.inOut',svgOrigin:'0 0'},.6);
popIn('#bu1',T('a1',.56),'pop',.8);talk('.mo1',T('a1',.56),T('a1',.98));idle('#bu1',T('a1',.72),T('a2')-.2,8,1);
badgeIn(1.6);
hide(['#dr1','#bu1'],T('a2')-.08,.16);sfx('whoosh',T('a2')-.1,.8);
show('#ba1',T('a2',.02),.3);tl.fromTo('.b1a',{scaleX:0,transformOrigin:'0 50%'},{scaleX:1,duration:.4,ease:'power3.out',immediateRender:false},T('a2',.04));gsap.set('.b1a',{scaleX:0,transformOrigin:'0 50%'});
sfx('riser',T('a2',.15),.35);tl.to('.b1b',{scaleX:.155,transformOrigin:'0 50%',duration:T('a2',.68)-T('a2',.2),ease:'power2.inOut'},T('a2',.2));
tl.set('#n1',{opacity:1},T('a2',.18));count('#n1',T('a2',.18),T('a2',.68)-T('a2',.18),v=>'-'+Math.round(85*v)+'%');
tl.fromTo('#n1',{scale:.8},{scale:1,duration:.2,ease:'back.out(4)',immediateRender:false},T('a2',.68));riseIn('#al1',T('a2',.45),'swish',.4);sfx('impact',T('a2',.68),.9);shake(T('a2',.68),18,.4);
/* S2 */
scene(2,T('b1'));slam('#kjA',T('b1',.38),2,.8);slam('#kjB',T('b1',.75),2,.8);sfx('brush',T('b1',.35),.6);riseIn('#rd2',T('b1',.9),'swish',.4);
popIn('#st2',T('b2',.45),'ding',.6);look(T('b2'),...L(2,540,960),1.04,1.7);
/* S3 */
scene(3,T('c1'));fly('#dr3',T('c1',.02),{from:{x:-500,y:0,rotate:0,scale:1},dur:.45,ease:'power3.out',float:false,snd:'swoosh'});show(['#tr3','#lp3'],T('c1',0),.2);
tl.to('.tie3',{x:-110,duration:.45,repeat:9,ease:'none'},T('c1'));
gsap.set('.arm3',{rotation:36,svgOrigin:'0 0'});
tl.set('.gr3',{attr:{fill:'#37E08B'}},T('c1',.6));tl.fromTo('.gl3',{opacity:0},{opacity:.35,duration:.2,immediateRender:false},T('c1',.6));tl.to('.gl3',{opacity:.12,duration:.35,yoyo:true,repeat:9,ease:'sine.inOut'},T('c1',.75));sfx('ding',T('c1',.6),.7);
tl.to('.arm3',{rotation:-12,duration:.22,ease:'power4.in',svgOrigin:'0 0'},T('c2',.14));sfx('swoosh',T('c2',.1),.7);sfx('impact',T('c2',.24),.6);shake(T('c2',.24),10,.3);
tl.to('.arm3',{rotation:-7,duration:.28,yoyo:true,repeat:9,ease:'sine.inOut',svgOrigin:'0 0'},T('c2',.4));
popIn('#bu3',T('c3'),'pop',.9);talk('.mo3',T('c3'),T('c3',.95));look(T('c3')-.1,...L(3,540,930),1.08,1.2);
/* S4 */
scene(4,T('d1'));riseIn('#hd4',T('d1',.1),'pop',.5);popIn('#br4',T('d1',.5),'pop',.5);
riseIn('#ap4',T('d2',.05),'tick2',.5);
popIn('#cl4',T('d2',.5),'whoosh',.5);tl.to('#br4',{x:262,y:-262,scale:.5,rotate:14,duration:.9,ease:'power2.inOut'},T('d2',.52));idle('#cl4',T('d2',.72),T('d3',.3),14,2);
fly('#hn4',T('d3',.02),{from:{x:-420,y:0,rotate:0,scale:1},dur:.35,ease:'power4.out',float:false,snd:'swoosh'});
tl.to('#br4',{x:0,y:0,scale:1.15,rotate:0,duration:.3,ease:'power3.in'},T('d3',.42));tl.to('#br4',{scale:1,duration:.3,ease:'back.out(3)'},T('d3',.42)+.3);
tl.to('#cl4',{opacity:0,scale:.3,duration:.25,ease:'power2.in'},T('d3',.42));hide('#ap4',T('d3',.1),.2);sfx('impact',T('d3',.42)+.3,.8);sfx('ding',T('d3',.42)+.34,.6);shake(T('d3',.42)+.3,14,.35);
/* S5 */
scene(5,T('e1'));fly('#sb5',T('e1',0),{from:{x:-900,y:0,rotate:0,scale:1},dur:.7,ease:'power3.out',float:false,snd:'whoosh'});riseIn('#zb5',T('e1',.12),'click',.6);
fly('#hn5',T('e1',.34),{from:{x:-120,y:60,rotate:30,scale:.6},dur:.35,ease:'back.out(2)',float:false,snd:'swoosh'});tl.to('#hn5',{rotate:-24,x:20,y:-40,duration:.25,ease:'power3.inOut'},T('e1',.48));
slam('#y5',T('e1',.72),2,.8);tl.to('#zb5',{scale:1.1,duration:.18,yoyo:true,repeat:3},T('e1',.56));sfx('ding',T('e1',.56),.5);
/* S6 */
scene(6,T('f1'));show(['#rd6','#hm6','#of6'],T('f1',0),.25);riseIn('#ca6',T('f1',.2),'pop',.5);
{const a=T('f1',.5),b=T('f2',.98);tl.to('.ds6',{x:-480,duration:b-a,ease:'none'},a);tl.to('#hm6',{x:-90,duration:b-a,ease:'none'},a);tl.to('#of6',{x:-40,duration:b-a,ease:'none'},a);tl.to('#ca6',{y:-5,duration:.14,yoyo:true,repeat:21,ease:'sine.inOut'},a+.5);}
popIn('#th6',T('f2',.5),'pop',.8);sfx('boing',T('f2',.8),.6);tl.fromTo('.q6',{scale:.2,transformOrigin:'50% 60%'},{scale:1,duration:.35,ease:'back.out(3)',immediateRender:false},T('f2',.75));gsap.set('.q6',{scale:.2,transformOrigin:'50% 60%'});look(T('f2',.5),...L(6,560,930),1.07,1.4);
/* S7 */
scene(7,T('g1'));riseIn('#do7',T('g1',0),'page',.6);
fly('#hn7',T('g1',.3),{from:{x:-500,y:0,rotate:0,scale:1},dur:.32,ease:'power4.out',float:false,snd:'swoosh'});sfx('impact',T('g1',.3)+.22,.6);shake(T('g1',.3)+.22,10,.3);
tl.to('#hn7',{x:-18,duration:.25,yoyo:true,repeat:7,ease:'sine.inOut'},T('g1',.3)+.4);
popIn('#bu7',T('g2',0),'pop',.9);tl.to('.key7',{rotation:90,duration:.22,ease:'power3.inOut',svgOrigin:'70 400'},T('g2',.45));sfx('click',T('g2',.5),1);sfx('ding',T('g2',.6),.6);look(T('g2')-.1,...L(7,520,900),1.1,1.1);
/* S8 */
scene(8,T('h1'));popIn('#sv8',T('h1',.2),'pop',.7);popIn('#ck8a',T('h1',.4),'click',.7);popIn('#ky8',T('h1',.68),'pop',.7);popIn('#ck8b',T('h1',.9),'click',.7);
tl.to(['#sv8','#ky8','#ck8a','#ck8b'],{opacity:0,scale:.6,duration:.2,ease:'power2.in'},T('h2')-.06);
fly('#li8',T('h2',.05),{from:{x:0,y:600,rotate:6,scale:.9},dur:.45,ease:'back.out(1.2)',float:false,snd:'page'});
fly('#hn8',T('h2',.34),{from:{x:-400,y:0,rotate:0,scale:1},dur:.32,ease:'power4.out',float:false,snd:'swoosh'});tl.fromTo('.r8',{opacity:0},{opacity:1,duration:.15,immediateRender:false},T('h2',.42));gsap.set('.r8',{opacity:0});sfx('impact',T('h2',.42),.7);shake(T('h2',.42),10,.3);
popIn('#bu8',T('h2',.68),'pop',.9);sfx('ding',T('h2',.7),.5);
/* S9 */
scene(9,T('i1'));popIn('#br9',T('i1',.1),'pop',.7);tl.to('.sm9',{attr:{d:'M96 118 Q122 142 148 118'},duration:.25},T('i1',.55));sfx('ding',T('i1',.6),.5);
riseIn('#ap9',T('i2',.0),'swish',.5);riseIn('#sw9',T('i2',.05),'pop',.6);
{const t=T('i2',.82);tl.to('.kn9',{attr:{cx:95},duration:.18,ease:'power3.inOut'},t);tl.set('.sb9',{attr:{fill:'#37E08B'}},t+.1);tl.to('.on9',{opacity:0,duration:.08},t);tl.to('.of9',{opacity:1,duration:.1},t+.12);sfx('click',t+.05,1);sfx('impact',t+.12,.6);shake(t+.12,10,.3);}
'''
