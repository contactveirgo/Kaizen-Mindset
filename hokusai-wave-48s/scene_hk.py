import json,math,random
from art import *
G=json.load(open('/home/user/w/v/seg_hk.json'))
def T(p,f=0):return G[p][0]+f*(G[p][1]-G[p][0])
TITLE='Hokusai at seventy';BADGE='DEAD MENTORS <b>#7</b>';ACC='#4D7CFE';ACCINK='#F6F1E7';ACCNUM='#FFC23D'
CTA="FOR MORE LESSONS FROM DEAD MENTORS";LAST='i1'
LBL=['THE GREAT WAVE','BEFORE 70','HOKUSAI','60+ YEARS IN','THE PLAN','88','LOOK AT HIM','15 MINUTES','CHAPTER 4','UPWARD HABITS']
# ---- the wave, drawn from scratch as layered shapes (an homage, not a scan) ----
rnd=random.Random(4)
def bz(p0,p1,p2,p3,n):
    return [tuple((1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*d for a,b,c,d in zip(p0,p1,p2,p3)) for t in [i/(n-1) for i in range(n)]]
crest=bz((-20,330),(60,190),(210,85),(390,105),13)+bz((390,105),(520,118),(610,190),(640,300),9)[1:]
lip=bz((640,300),(575,235),(480,225),(425,285),7)
foam=''.join(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.uniform(20,34):.0f}"/>' for x,y in crest+lip)
claws=''.join(f'<path d="M{x:.0f} {y:.0f} q{18*d+8} {26} {4*d} {58+rnd.uniform(-10,18):.0f} q{-30} {-22} {-26} {-52}Z"/>' for (x,y),d in zip(crest[13:]+lip[1:6],[1,1,1,1,1,1,1,1,-1,-1,-1,-1,-1]))
spray=''.join(f'<circle cx="{rnd.uniform(430,760):.0f}" cy="{rnd.uniform(320,520):.0f}" r="{rnd.uniform(4,10):.0f}"/>' for _ in range(26))
def wave(cid,anim=True):
    k=(lambda c:f'class="{c}"') if anim else (lambda c:'')
    return f'''<defs><clipPath id="{cid}"><circle cx="450" cy="450" r="450"/></clipPath></defs><g clip-path="url(#{cid})"><rect width="900" height="900" fill="#F1E1BE"/><rect width="900" height="260" fill="#E3CDA0"/>
<path d="M560 640 L690 470 Q715 445 740 470 L880 640Z" fill="#3C5688"/><path d="M652 520 L690 470 Q715 445 740 470 L782 520 L752 508 L730 532 L706 508 L682 530Z" fill="#fff"/>
<g {k('wvb')}><path d="M-60 700 C120 600 300 640 460 660 C640 690 760 600 980 640 V960 H-60Z" fill="#6E93C4"/><path d="M-60 740 C160 660 340 700 520 716 C680 726 800 650 980 690" stroke="#fff" stroke-width="12" fill="none"/></g>
<g {k('wvm')}><path d="M-60 960 V350 C60 190 210 85 390 105 C530 118 620 190 640 300 C575 235 480 225 425 285 C355 365 400 540 540 650 C600 700 700 760 780 960Z" fill="#1F3F78"/>
<g fill="none" stroke="#8FB3DD" stroke-width="20" stroke-linecap="round"><path d="M40 900 C-10 640 60 330 330 200"/><path d="M190 900 C110 660 130 420 345 270"/><path d="M340 900 C240 740 220 520 350 360"/><path d="M480 900 C390 800 320 660 345 480"/></g>
<g fill="none" stroke="#14305E" stroke-width="12" stroke-linecap="round"><path d="M115 900 C50 650 95 380 335 235"/><path d="M265 900 C175 700 170 470 345 315"/></g>
<g fill="#CFE2F5">{claws}</g><g fill="#fff">{foam}</g><g fill="#fff">{spray}</g></g>
<g {k('wvf')}><path d="M-80 800 C80 720 220 790 380 800 C560 812 660 730 1000 790 V980 H-80Z" fill="#14305E"/><path d="M-80 800 C80 720 220 790 380 800 C560 812 660 730 1000 790" stroke="#fff" stroke-width="18" fill="none"/>
<path d="M560 772 C640 812 760 812 850 752 L836 792 C760 838 650 838 575 806Z" fill="#D9A94E"/><g fill="#22304A"><circle cx="640" cy="786" r="13"/><circle cx="680" cy="790" r="13"/><circle cx="720" cy="788" r="13"/><circle cx="760" cy="780" r="13"/></g></g></g>'''
SYMS='''
<symbol id="hok" viewBox="0 0 500 620" overflow="visible"><path d="M20 620 C20 440 110 380 250 380 C390 380 480 440 480 620Z" fill="#2B3E73"/><path d="M180 380 L262 520 L330 380Z" fill="#F6F1E7"/><path d="M160 384 L270 560 L300 520 L200 372Z" fill="#1A2850"/><path d="M345 384 L240 580 L200 620 H260 L380 398Z" fill="#1A2850"/><rect x="212" y="310" width="80" height="100" rx="34" fill="#D9A878"/><path d="M130 200 C126 80 190 30 256 30 C330 30 384 84 380 200 C378 300 330 356 256 356 C184 356 134 300 130 200Z" fill="#EDC39A"/><path d="M128 180 C96 190 92 250 122 290 C142 300 150 260 146 200Z M382 180 C414 190 418 250 388 290 C368 300 360 260 364 200Z" fill="#F6F1E7"/><g stroke="#C98B5E" stroke-width="6" fill="none" stroke-linecap="round"><path d="M200 96 q56 -20 112 0 M192 124 q64 -20 128 0"/><path d="M190 262 q-10 22 4 40 M326 262 q10 22 -4 40"/></g><path d="M176 172 q28 -22 60 -4 M280 168 q32 -18 60 4" stroke="#F6F1E7" stroke-width="18" fill="none" stroke-linecap="round"/><g class="eyes"><ellipse cx="210" cy="206" rx="11" ry="14" fill="#14161E"/><ellipse cx="306" cy="206" rx="11" ry="14" fill="#14161E"/></g><path d="M258 214 q18 36 -6 44" stroke="#C98B5E" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M222 296 q36 20 72 0" stroke="#7A3A2A" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M236 330 q22 60 44 0 q-20 10 -44 0Z" fill="#F6F1E7"/></symbol>
<symbol id="kid" viewBox="0 0 300 360" overflow="visible"><path d="M30 360 C30 260 80 230 150 230 C220 230 270 260 270 360Z" fill="#FF5A4F"/><path d="M110 232 L155 310 L195 232Z" fill="#F6F1E7"/><circle cx="150" cy="140" r="104" fill="#F2C9A0"/><path d="M46 140 C40 40 110 14 150 14 C200 14 262 44 254 140 C230 100 200 92 150 92 C100 92 70 100 46 140Z" fill="#14161E"/><rect x="138" y="-14" width="24" height="40" rx="12" fill="#14161E"/><circle cx="114" cy="156" r="11" fill="#14161E"/><circle cx="186" cy="156" r="11" fill="#14161E"/><path d="M122 190 q28 24 56 0" stroke="#7A3A2A" stroke-width="8" fill="none" stroke-linecap="round"/></symbol>
<symbol id="brsh" viewBox="0 0 60 360" overflow="visible"><rect x="20" y="0" width="20" height="240" rx="8" fill="#B8883A"/><rect x="16" y="225" width="28" height="30" fill="#6B4A2E"/><path d="M14 254 H46 C52 300 36 326 30 356 C24 326 8 300 14 254Z" fill="#14161E"/></symbol>
<symbol id="brd" viewBox="0 0 220 160" overflow="visible"><path d="M10 96 C50 90 60 60 104 62 C130 40 168 44 176 66 L208 74 L178 84 C170 122 120 134 82 118 C60 112 34 108 10 96Z" fill="#14161E"/><path class="wing" d="M84 78 C70 30 90 4 120 0 C124 36 134 60 128 86Z" fill="#2B3E73"/><circle cx="164" cy="68" r="5" fill="#fff"/></symbol>
'''
def sheet(id,s,x,y,w,h,inner,rot=0):
    return o(id,s,x,y,w,h,f'<g transform="rotate({rot} {w/2} {h/2})"><rect width="{w}" height="{h}" rx="8" fill="#F6EED8"/><rect x="14" y="14" width="{w-28}" height="{h-28}" fill="none" stroke="#D9C79E" stroke-width="5"/>{inner}</g>')
fl='<path d="M130 250 V140" stroke="#2E7D5B" stroke-width="10"/><g fill="#FF8FAB"><circle cx="130" cy="86" r="26"/><circle cx="164" cy="112" r="26"/><circle cx="150" cy="150" r="26"/><circle cx="110" cy="150" r="26"/><circle cx="96" cy="112" r="26"/></g><circle cx="130" cy="120" r="18" fill="#FFC23D"/>'
fs='<path d="M50 150 C90 90 170 90 196 150 C170 210 90 210 50 150Z M190 150 L236 110 V190Z" fill="#FF5A4F"/><circle cx="86" cy="140" r="8" fill="#14161E"/><path d="M120 116 q20 34 0 68 M146 116 q20 34 0 68" stroke="#A3221A" stroke-width="7" fill="none"/>'
row=lambda id,y,num,t,c:o(id,5,190,y,700,130,f'<rect width="190" height="130" rx="22" fill="{c}"/><text x="95" y="102" font-size="104" text-anchor="middle" fill="#0E1016" font-family="Anton">{num}</text><text x="220" y="96" font-size="84" fill="#14161E" font-family="Anton">{t}</text>')
import re
def sym(i):return re.search(rf'<symbol id="{i}"[^>]*>(.*?)</symbol>',SYMS,re.S)[1]
CSS=''
BODY=(
 # S1
 '    <div class="obj" id="wv1" data-s="1" data-x="40" data-y="120" style="width:1000px;height:1000px;opacity:1"><svg viewBox="0 0 900 900">'+wave('cw1')+'</svg></div>\n'
 +big('ag1',1,550,270,470,90,'AGE','#C8202F','text-shadow:0 6px 0 rgba(255,255,255,.6)')+big('n1',1,560,350,460,300,'70','#C8202F','text-shadow:0 10px 0 rgba(255,255,255,.75)')
 # S2
 +blob(2,'#3A2A1F')
 +sheet('pa2',2,140,300,270,300,fl,-8)+sheet('pb2',2,410,250,270,300,'<use href="#brd" x="24" y="70" width="220" height="160"/>',3)+sheet('pc2',2,680,310,270,300,fs,9)
 +sheet('pd2',2,260,570,270,300,'<path d="M20 240 L110 90 L150 140 L180 100 L250 240Z" fill="#6E93C4"/><circle cx="200" cy="66" r="26" fill="#FF5A4F"/>',5)+sheet('pe2',2,550,580,270,300,'<path d="M60 230 C60 120 110 60 135 60 C160 60 210 120 210 230Z" fill="#2E9B63"/><rect x="122" y="200" width="24" height="60" fill="#6B4A2E"/>',-6)
 +'    <div class="stamp" id="sp2" data-s="2" data-x="150" data-y="510" style="width:710px;font-size:170px;text-align:center;background:rgba(14,16,22,.86)">NOTHING</div>\n'
 # S3
 +blob(3,'#F1E5C8')
 +kanji('kj3',3,640,290,260,230,'北<br>斎','#D92A20')
 +o('ho3',3,130,350,520,645,sym('hok'),'0 0 500 620')
 +big('yr3',3,575,790,360,130,'1760','#14161E')
 +o('kd3',3,170,420,420,504,'<use href="#kid" width="300" height="360"/>','0 0 300 360')
 +sheet('ks3',3,560,560,330,330,'<path class="sq3" d="M60 220 C90 90 130 90 140 190 C150 270 200 260 210 170 C220 100 270 110 270 200" stroke="#14161E" stroke-width="16" fill="none" stroke-linecap="round" stroke-dasharray="620" stroke-dashoffset="620"/>',4)
 +o('kb3',3,560,300,60,360,'<use href="#brsh"/>')
 +big('ag3',3,560,270,360,140,'AGE 6','#D92A20')
 # S4
 +blob(4,'#22304A')
 +'    <div id="pl4" data-s="4" data-x="190" data-y="300" style="position:absolute;width:420px;height:720px"></div>\n'
 +'    <div class="obj" id="wv4" data-s="4" data-x="235" data-y="262" style="width:320px;height:320px"><svg viewBox="0 0 900 900">'+wave('cw4',False)+'</svg></div>\n'
 +big('al4',4,610,420,320,80,'AGE','#8FB3DD')+big('n4',4,590,500,360,270,'6','#FFC23D')
 # S5
 +blob(5,'#173A5A')
 +o('sc5',5,130,240,820,800,'<rect x="30" y="30" width="760" height="740" fill="#F1E1BE"/><rect x="0" y="0" width="820" height="56" rx="28" fill="#8A4B2A"/><rect x="0" y="744" width="820" height="56" rx="28" fill="#8A4B2A"/><text x="410" y="168" font-size="96" text-anchor="middle" fill="#D92A20" font-family="Anton">THE PLAN, AT 75</text><path d="M150 196 H670" stroke="#D9C79E" stroke-width="8"/>')
 +row('r5a',470,'90','GO DEEPER','#FFC23D')+row('r5b',630,'100','TOUCH DIVINE','#8FB3DD')+row('r5c',790,'110','LINES ALIVE','#37E08B').replace('font-size="84" fill="#14161E"','font-size="74" fill="#14161E"')
 +o('bd5',5,735,785,200,145,sym('brd'),'0 0 220 160')
 # S6
 +blob(6,'#2A2347')
 +o('lf6',6,130,300,820,250,'<rect y="90" width="820" height="70" rx="35" fill="rgba(246,241,231,.16)"/><rect class="fl6" y="90" width="656" height="70" rx="35" fill="#4D7CFE"/><path d="M806 80 V-10" stroke="#F6F1E7" stroke-width="10"/><path d="M806 -10 L716 16 L806 44Z" fill="#37E08B"/><text x="780" y="230" font-size="70" text-anchor="middle" fill="#37E08B" font-family="Anton">110</text>')
 +big('n6',6,640,250,290,130,'0','#FFC23D')
 +o('ho6',6,150,500,420,521,sym('hok'),'0 0 500 620')
 +bubble('bu6',6,560,560,390,240,'',90,'l')+big('b6a',6,560,580,390,110,'5 MORE','#D92A20')+big('b6b',6,560,695,390,86,'YEARS','#14161E')
 # S7
 +blob(7,'#12304A')
 +o('ln7',7,110,560,860,300,'<rect y="140" width="860" height="22" rx="11" fill="rgba(246,241,231,.25)"/><rect class="lf7" y="140" width="380" height="22" rx="11" fill="#FFC23D"/><rect class="lg7" x="380" y="140" width="290" height="22" rx="11" fill="#37E08B"/>')
 +o('me7',7,430,640,120,120,'<circle cx="60" cy="71" r="44" fill="#FFC23D" stroke="#0E1016" stroke-width="10"/>')+big('y7',7,370,775,240,130,'40','#FFC23D')+big('u7',7,370,910,240,64,'YOU','#F6F1E7')
 +'    <div class="obj" id="wv7" data-s="7" data-x="655" data-y="585" style="width:250px;height:250px"><svg viewBox="0 0 900 900">'+wave('cw7',False)+'<circle cx="450" cy="450" r="440" fill="none" stroke="#F6F1E7" stroke-width="30"/></svg></div>\n'
 +big('y7b',7,660,840,240,130,'70','#37E08B')
 +o('ar7',7,490,380,300,260,'<path class="ap7" d="M10 250 C30 60 230 40 280 190" stroke="#37E08B" stroke-width="16" fill="none" stroke-linecap="round" stroke-dasharray="520" stroke-dashoffset="520"/><path class="ah7" d="M232 168 L284 204 L298 142" stroke="#37E08B" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>')
 +big('p7',7,240,270,700,150,'+30 YEARS','#F6F1E7')
 # S8
 +blob(8,'#173A2A')
 +''.join(o(i,8,x,430,260,360,f'<rect width="260" height="360" rx="30" fill="#F6F1E7"/>{a}<text x="130" y="325" font-size="58" text-anchor="middle" fill="#14161E" font-family="Anton">{t}</text>') for i,x,t,a in [
  ('t8a',120,'DRAWING','<g transform="translate(96,24) rotate(18 30 120) scale(.66)"><use href="#brsh" width="60" height="360"/></g>'),
  ('t8b',410,'GUITAR','<g transform="rotate(28 130 140)"><rect x="118" y="10" width="24" height="140" fill="#6B4A2E"/><rect x="108" y="0" width="44" height="36" rx="8" fill="#14161E"/><circle cx="130" cy="160" r="40" fill="#E08A3A"/><circle cx="130" cy="215" r="54" fill="#E08A3A"/><circle cx="130" cy="180" r="18" fill="#14161E"/><path d="M124 30 V225 M136 30 V225" stroke="#F6F1E7" stroke-width="4"/></g>'),
  ('t8c',700,'SPANISH','<path d="M30 60 h200 v130 h-110 l-40 46 v-46 h-50Z" fill="#4D7CFE"/><text x="130" y="152" font-size="72" text-anchor="middle" fill="#fff" font-family="Anton">¡HOLA!</text>')])
 +o('tm8',8,300,270,480,480,'<circle cx="240" cy="240" r="205" fill="#0E1016" stroke="rgba(246,241,231,.2)" stroke-width="44"/><circle class="rg8" cx="240" cy="240" r="205" fill="none" stroke="#37E08B" stroke-width="44" stroke-linecap="round" stroke-dasharray="1288" stroke-dashoffset="1288" transform="rotate(-90 240 240)"/><text x="240" y="262" font-size="170" text-anchor="middle" fill="#F6F1E7" font-family="Anton">15</text><text x="240" y="336" font-size="64" text-anchor="middle" fill="#37E08B" font-family="Anton">MINUTES</text>')
 +o('dy8a',8,230,810,290,160,'<rect width="290" height="160" rx="26" fill="#F6F1E7"/><text x="145" y="66" font-size="58" text-anchor="middle" fill="#14161E" font-family="Anton">TODAY</text><path class="cka" d="M112 108 L136 134 L182 84" stroke="#2EC4B6" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
 +o('dy8b',8,560,810,290,160,'<rect width="290" height="160" rx="26" fill="#F6F1E7"/><text x="145" y="66" font-size="58" text-anchor="middle" fill="#14161E" font-family="Anton">TOMORROW</text><path class="ckb" d="M112 108 L136 134 L182 84" stroke="#2EC4B6" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
 # S9
 +blob(9,'#35203A')
 +o('bk9',9,130,420,820,520,'<path d="M0 60 C140 0 300 10 410 70 C520 10 680 0 820 60 V500 C680 440 520 450 410 510 C300 450 140 440 0 500Z" fill="#8A4B2A"/><path d="M26 50 C150 0 300 10 410 66 V486 C300 430 150 420 26 470Z" fill="#F6F1E7"/><path d="M794 50 C670 0 520 10 410 66 V486 C520 430 670 420 794 470Z" fill="#FFFFFF"/><g stroke="#C9C2B4" stroke-width="12" stroke-linecap="round" fill="none"><path d="M76 200 Q210 160 350 208 M76 260 Q210 220 350 268 M76 320 Q210 280 350 328 M76 380 Q180 344 260 366"/></g><text x="214" y="136" font-size="60" text-anchor="middle" fill="#D92A20" font-family="Anton">CHAPTER 4</text>')
 +o('pg9',9,540,420,410,520,'<path d="M384 50 C260 0 110 10 0 66 V486 C110 430 260 420 384 470Z" fill="#F1E1BE"/><path d="M384 50 C260 0 110 10 0 66 V486 C110 430 260 420 384 470Z" fill="none" stroke="#D9C79E" stroke-width="4"/>')
 +o('pn9',9,560,250,340,190,'<rect width="340" height="130" rx="30" fill="#FFC23D"/><path d="M60 120 L30 190 L130 120Z" fill="#FFC23D"/><text x="170" y="94" font-size="76" text-anchor="middle" fill="#14161E" font-family="Anton">STILL TO GO</text>')
 +o('hr9',9,150,250,300,190,'<rect width="300" height="130" rx="30" fill="#37E08B"/><path d="M130 120 L170 190 L210 120Z" fill="#37E08B"/><text x="150" y="94" font-size="76" text-anchor="middle" fill="#14161E" font-family="Anton">YOU</text>')
)
e=lambda p:T(p)-.12
CAPS=[(0,'THE [b:MOST FAMOUS WAVE] ON EARTH',.05,e('a2')),(1,'MADE AT [r:ABOUT 70]',T('a1',.62),e('a2')),
(0,'EVERYTHING HE DREW [g:BEFORE THAT]?',T('a2',.05),e('b1')),(1,'[r:NOT WORTH NOTICING]',T('a2',.6),e('b1')),
(0,'THIS IS [r:HOKUSAI]',T('b1'),e('b2')),(1,'JAPANESE ARTIST, [g:BORN 1760]',T('b1',.4),e('b2')),(0,'HE STARTED DRAWING',T('b2'),e('c1')),(1,'AT [g:6 YEARS OLD]',T('b2',.5),e('c1')),
(0,'BEFORE THE [b:GREAT WAVE]',T('c1'),e('d1')),(1,'[g:60+ YEARS] OF PRACTICE',T('c1',.55),e('d1')),
(0,'THEN, AT [g:75]',T('d1'),e('d2')),(1,'HE WROTE [r:HIS PLAN]',T('d1',.5),e('d2')),(0,'AT 90, [g:GO DEEPER]',T('d2'),e('d3')),(0,'AT 100, [b:SOMETHING DIVINE]',T('d3'),e('d4')),(0,'AT 110, MAKE',T('d4'),e('e1')),(1,'[t:EVERY LINE FEEL ALIVE]',T('d4',.45),e('e1')),
(0,'HE NEVER MADE IT TO 110',T('e1'),e('e2')),(1,'HE DIED AT [r:88]',T('e1',.68),e('e2')),(0,'STILL ASKING FOR [g:5 MORE YEARS]',T('e2'),e('f1')),(1,'TO BECOME A [r:REAL PAINTER]',T('e2',.6),e('f1')),
(0,"SO IF YOU'RE [g:40]",T('f1'),e('f2')),(1,"AND THINK IT'S [r:TOO LATE]",T('f1',.45),e('f2')),(0,'LOOK AT [g:HIS TIMELINE]',T('f2'),e('f3')),(0,'AT 40, HIS FAMOUS WAVE',T('f3'),e('g1')),(1,'WAS [t:30 YEARS AWAY]',T('f3',.55),e('g1')),
(0,'PICK [g:ONE SKILL]',T('g1'),e('g2')),(1,'YOU [r:GAVE UP ON]',T('g1',.5),e('g2')),(0,'[t:15 MINUTES] TODAY',T('g2'),e('h1')),(1,'THEN [g:AGAIN TOMORROW]',T('g2',.58),e('h1')),
(0,"YOU'RE [r:NOT LATE]",T('h1'),e('i1')),(1,"JUST [g:EARLY IN THE STORY]",T('h1',.45),e('i1'))]
TL='''
/* S1 */
{const [x,y]=home_(1);Object.assign(C,{x:x-20,y:y-200,z:1.2});look(.02,x,y,1,1.1,'power3.out');}
sfx('whooshbig',0,.9);sfx('crumble',.35,.5);
tl.fromTo('.wvm',{x:-150,y:60,rotation:-9,svgOrigin:'0 900'},{x:0,y:0,rotation:0,duration:.55,ease:'power3.out',svgOrigin:'0 900'},0);sfx('boom',.38,.9);shake(.4,16,.5);
tl.to('.wvm',{x:22,y:-12,rotation:1.6,duration:1.1,yoyo:true,repeat:3,ease:'sine.inOut',svgOrigin:'0 900'},.6);
tl.to('.wvb',{x:40,duration:1.3,yoyo:true,repeat:2,ease:'sine.inOut'},0);tl.to('.wvf',{x:-45,y:10,duration:.9,yoyo:true,repeat:4,ease:'sine.inOut'},0);
badgeIn(1.0);
riseIn('#ag1',T('a1',.7),'swish',.5);slam('#n1',T('a1',.86),2.6,1);sfx('boom',T('a1',.86),.7);flash(T('a1',.86),.2);
/* S2 */
scene(2,T('a2'));['#pa2','#pb2','#pc2','#pd2','#pe2'].forEach((s,i)=>fly(s,T('a2',.04)+i*.13,{from:{x:(i%2?1:-1)*500,y:-300,rotate:i%2?40:-40,scale:.7},dur:.45,ease:'power3.out',float:false,snd:'page'}));
tl.fromTo('#sp2',{opacity:0,scale:2.6,rotate:-20},{opacity:1,scale:1,rotate:-8,duration:.22,ease:'power4.in',immediateRender:false},T('a2',.7)-.2);sfx('impact',T('a2',.7),1);shake(T('a2',.7),20,.4);
tl.to(['#pa2','#pb2','#pc2','#pd2','#pe2'],{y:26,rotate:'+=5',duration:.2,ease:'power2.out'},T('a2',.7));
/* S3 */
scene(3,T('b1'));riseIn('#ho3',T('b1',.03),'pop',.6);slam('#kj3',T('b1',.26),2,.7);sfx('brush',T('b1',.22),.7);riseIn('#yr3',T('b1',.68),'impact',.5);
tl.to('#ho3 .eyes',{scaleY:.1,transformOrigin:'50% 50%',duration:.07,yoyo:true,repeat:1},T('b1',.5));idle('#ho3',T('b1',.2),T('b2')-.2,10,1);
tl.to(['#ho3','#kj3','#yr3'],{opacity:0,scale:.85,duration:.18,ease:'power2.in'},T('b2')-.14);
popIn('#kd3',T('b2',.02),'pop',.8);popIn('#ks3',T('b2',.1),'page',.6);show('#kb3',T('b2',.12),.15);
tl.to('.sq3',{strokeDashoffset:0,duration:.95,ease:'none'},T('b2',.2));sfx('brush',T('b2',.2),.8);sfx('brush',T('b2',.45),.7);
tl.fromTo('#kb3',{x:55,y:80,rotate:18},{keyframes:[{x:120,y:-10,duration:.2},{x:150,y:110,duration:.2},{x:210,y:70,duration:.2},{x:255,y:0,duration:.15},{x:275,y:60,duration:.2}],ease:'none',immediateRender:false},T('b2',.2));
slam('#ag3',T('b2',.72),2,.8);
/* S4 */
scene(4,T('c1'));{const w=$('#pl4'),N=26;for(let i=0;i<N;i++){const d=document.createElement('div');d.className='sh4';d.style.cssText=`position:absolute;opacity:0;left:${(i*37)%34}px;top:${690-i*14}px;width:380px;height:20px;border-radius:6px;background:${['#F6EED8','#E3D2A8','#F1E1BE'][i%3]};box-shadow:0 4px 0 rgba(0,0,0,.35)`;w.appendChild(d);}
const a=T('c1',.12),b=T('c1',.8);$$('.sh4').forEach((d,i)=>{const t=a+(b-a)*i/N;tl.fromTo(d,{opacity:0,y:-260},{opacity:1,y:0,duration:.2,ease:'power2.in',immediateRender:false},t);if(i%2==0)sfx('tick2',t+.2,.35);});
tl.set(['#n4','#al4'],{opacity:1},a-.1);count('#n4',a,b-a,v=>''+Math.round(6+64*v));sfx('riser',b-1.8,.45);
popIn('#wv4',b+.05,'impact',.9);sfx('ding',b+.1,.6);shake(b+.1,14,.35);tl.fromTo('#n4',{scale:1},{scale:1.18,duration:.15,yoyo:true,repeat:1,immediateRender:false},b);}
look(T('c1',.1),...L(4,540,940),1.05,3.4);
/* S5 */
scene(5,T('d1'));tl.fromTo('#sc5',{opacity:1,clipPath:'inset(0 0 93% 0)'},{opacity:1,clipPath:'inset(0 0 0% 0)',duration:.7,ease:'power2.inOut',immediateRender:false},T('d1',.08));sfx('page',T('d1',.08),.9);sfx('swoosh',T('d1',.15),.5);sfx('brush',T('d1',.5),.6);tl.set('#sc5',{clipPath:'none'},T('d1',.08)+.72);
fly('#r5a',T('d2',.02),{from:{x:-400,y:0,rotate:0,scale:1},dur:.35,ease:'back.out(1.4)',float:false,snd:'pop'});sfx('ding',T('d2',.5),.4);
fly('#r5b',T('d3',.02),{from:{x:-400,y:0,rotate:0,scale:1},dur:.35,ease:'back.out(1.4)',float:false,snd:'pop'});sfx('gong',T('d3',.4),.4);
fly('#r5c',T('d4',.02),{from:{x:-400,y:0,rotate:0,scale:1},dur:.35,ease:'back.out(1.4)',float:false,snd:'pop'});
popIn('#bd5',T('d4',.5),'brush',.8);{const t=T('d4',.62);tl.to('#bd5',{keyframes:[{x:-120,y:-160,rotate:-14,duration:.45},{x:60,y:-400,rotate:-22,duration:.45},{x:420,y:-760,rotate:-30,duration:.6}],ease:'none'},t);tl.to('#bd5 .wing',{scaleY:-.5,transformOrigin:'50% 100%',duration:.1,yoyo:true,repeat:14},t);['swish','swish','swish','swish'].forEach((s,i)=>sfx(s,t+i*.25,.7));sfx('ding',t,.6);hide('#bd5',t+1.35,.12);}
look(T('d2'),...L(5,540,950),1.04,6);
/* S6 */
scene(6,T('e1'));show('#lf6',T('e1',0),.25);{const a=T('e1',.1),b=T('e1',.86);gsap.set('.fl6',{scaleX:0,transformOrigin:'0 50%'});tl.to('.fl6',{scaleX:1,duration:b-a,ease:'power1.inOut'},a);
tl.set('#n6',{opacity:1},a);count('#n6',a,b-a,v=>''+Math.round(88*v));tl.fromTo('#n6',{x:-560},{x:-60,duration:b-a,ease:'power1.inOut',immediateRender:false},a);sfx('riser',b-1.8,.4);sfx('impact',b,.9);shake(b,14,.4);tl.fromTo('#n6',{scale:1},{scale:1.25,duration:.14,yoyo:true,repeat:1,immediateRender:false},b);}
riseIn('#ho6',T('e1',.25),'pop',.5);tl.to('#ho6 .eyes',{scaleY:.1,transformOrigin:'50% 50%',duration:.07,yoyo:true,repeat:1},T('e1',.7));idle('#ho6',T('e1',.5),T('f1')-.25,10,1);
popIn('#bu6',T('e2',.22),'pop',.9);popIn('#b6a',T('e2',.27),null);popIn('#b6b',T('e2',.4),'pop',.5);
tl.to(['#b6a','#b6b'],{scale:1.08,duration:.25,yoyo:true,repeat:5,ease:'sine.inOut'},T('e2',.6));look(T('e2'),...L(6,545,925),1.03,2.6);
/* S7 */
scene(7,T('f1'));gsap.set('.lf7',{scaleX:0,transformOrigin:'0 50%'});gsap.set('.lg7',{scaleX:0,transformOrigin:'0 50%'});show('#ln7',T('f1',0),.2);tl.to('.lf7',{scaleX:1,duration:.7,ease:'power2.out'},T('f1',.05));sfx('swoosh',T('f1',.05),.6);
popIn('#me7',T('f1',.28),'pop',.8);slam('#y7',T('f1',.36),2,.6);riseIn('#u7',T('f1',.42),'tick2',.5);tl.to('#me7',{scale:1.2,duration:.3,yoyo:true,repeat:9,ease:'sine.inOut'},T('f1',.55));
popIn('#wv7',T('f2',.35),'ding',.8);riseIn('#y7b',T('f2',.6),'swish',.5);
tl.to('.lg7',{scaleX:1,duration:1,ease:'power2.inOut'},T('f3',.2));show('#ar7',T('f3',.2),.1);tl.to('.ap7',{strokeDashoffset:0,duration:1,ease:'power2.inOut'},T('f3',.2));sfx('riser',T('f3',.55)-1.7,.35);tl.to('.ah7',{opacity:1,duration:.1},T('f3',.2)+.95);
slam('#p7',T('f3',.62),2.2,1);sfx('boom',T('f3',.62),.5);
/* S8 */
scene(8,T('g1'));['#t8a','#t8b','#t8c'].forEach((s,i)=>popIn(s,T('g1',.08+.14*i),'pop',.7));
tl.to(['#t8a','#t8c'],{opacity:.3,scale:.88,duration:.25},T('g1',.62));tl.to('#t8b',{scale:1.18,y:-20,duration:.3,ease:'back.out(3)'},T('g1',.62));sfx('ding',T('g1',.62),.6);
tl.to(['#t8a','#t8b','#t8c'],{opacity:0,scale:.6,duration:.18},T('g2')-.1);
popIn('#tm8',T('g2',.02),'pop',.8);tl.to('.rg8',{strokeDashoffset:0,duration:1.4,ease:'power1.inOut'},T('g2',.1));for(let i=0;i<7;i++)sfx('tick',T('g2',.1)+i*.2,.5);
gsap.set(['.cka','.ckb'],{opacity:0});riseIn('#dy8a',T('g2',.35),'click',.5);tl.to('.cka',{opacity:1,duration:.1},T('g2',.52));sfx('ding',T('g2',.52),.6);
riseIn('#dy8b',T('g2',.62),'click',.5);tl.to('.ckb',{opacity:1,duration:.1},T('g2',.85));sfx('ding',T('g2',.85),.7);
/* S9 */
scene(9,T('h1'));riseIn('#bk9',T('h1',0),'page',.8);popIn('#hr9',T('h1',.22),'pop',.7);
show('#pg9',T('h1',.4),.05);gsap.set('#pg9',{transformOrigin:'0% 50%'});for(let i=0;i<3;i++){tl.fromTo('#pg9',{scaleX:1},{scaleX:0,duration:.24,ease:'sine.in',immediateRender:false},T('h1',.42)+i*.25);sfx('page',T('h1',.42)+i*.25,.8);}
tl.set('#pg9',{opacity:0},T('h1',.42)+.75);popIn('#pn9',T('h1',.62),'ding',.7);look(T('h1',.1),...L(9,540,930),1.06,2);
'''
