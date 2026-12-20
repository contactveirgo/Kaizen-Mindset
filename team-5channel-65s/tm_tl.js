tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(2)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const riseIn=(sel,at,snd='swish',g=.5)=>{tl.fromTo(sel,{opacity:0,y:60},{opacity:1,y:0,duration:.45,ease:'power2.out',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const slam=(sel,at,g=.7)=>{tl.fromTo(sel,{opacity:0,scale:2.2,rotate:-6},{opacity:1,scale:1,rotate:-4,duration:.28,ease:'power4.in',immediateRender:false},at);sfx('impact',at+.26,g);shake(at+.27,12,.35);};
const swap=(a,b,at)=>{unsay(a,at);say(b,at+.03);};
const scene=(n,at,ly=920,z=.95)=>{travel(at+.03,n,{dur:.4,z:1.0});blob(n,at+.07);look(at+.12,...L(n,540,ly),z,.5,'power2.inOut');};
const flash=at=>{tl.fromTo('#flash',{opacity:.85},{opacity:0,duration:.35,immediateRender:false},at);};

/* S1 0–4.99 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.35},0);}
flash(0.05);sfx('boom',0.06,.9);shake(0.08,22,.5);blob(1,0.06);
fly('#p1a',0.06,{from:{x:-300,y:200,rotate:-20,scale:.4},dur:.5,snd:null,amp:10});
fly('#p1b',0.18,{from:{x:0,y:400,rotate:0,scale:.4},dur:.5,snd:'pop',amp:10});
fly('#p1c',0.30,{from:{x:300,y:200,rotate:20,scale:.4},dur:.5,snd:'pop',amp:10});
say('#c1a',0.12);
look(0.1,...L(1,540,900),1.0,1.0,'power3.out');
['#t1a','#t1b','#t1c','#t1d','#t1e'].forEach((s,i)=>popIn(s,0.86+i*.13,'blip',.5));
say('#c1b',1.97);
tl.set('#n1',{opacity:1},1.97);count('#n1',1.97,1.3,v=>Math.round(150*v));sfx('riser',1.97,.5);
tl.fromTo('#n1',{scale:.6},{scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},3.27);sfx('impact',3.28,.8);shake(3.3,14,.35);
badgeIn(3.6);

/* S2 4.99–9.07 the plan */
pairOut('#c1a','#c1b',4.99);
scene(2,4.99,900);
say('#c2a',5.05);
popIn('#seat2',5.2,'pop',.7);
say('#c2b',6.12);
['#lg2a','#lg2b','#lg2c'].forEach((s,i)=>{tl.fromTo(s,{opacity:0,y:500},{opacity:1,y:0,duration:.35,ease:'power3.out',immediateRender:false},6.5+i*.38);sfx('impact',6.8+i*.38,.45);});
tl.fromTo('#seat2',{y:0},{y:-16,duration:.2,yoyo:true,repeat:1,ease:'power2.out',immediateRender:false},7.6);sfx('ding',7.7,.6);

/* S3 9.07–16.51 Umar */
pairOut('#c2a','#c2b',9.07);
scene(3,9.07);
say('#c3a',9.1);
fly('#p3',9.15,{from:{x:-350,y:0,rotate:-12,scale:.7},amp:10});
riseIn('#nm3',9.4,'swish',.4);
say('#c3b',9.85);
popIn('#ic3',9.95,'boing',.6);
tl.to('#ic3',{rotate:8,duration:.25,yoyo:true,repeat:3,ease:'sine.inOut'},10.3);
swap('#c3b','#c3c',11.25);
tl.set('#n3',{opacity:1},11.3);count('#n3',11.3,1.0,v=>Math.round(63*v));sfx('riser',11.3,.35);sfx('impact',12.3,.55);
riseIn('#wk3',11.6,null);
swap('#c3c','#c3d',13.0);
popIn('#ch3a',13.3,'pop',.6);popIn('#ch3b',14.2,'pop',.6);popIn('#ch3c',15.1,'pop',.6);

/* S4 16.51–22.41 Oliver */
pairOut('#c3a','#c3d',16.51);
scene(4,16.51);
say('#c4a',16.54);
fly('#p4',16.6,{from:{x:350,y:0,rotate:12,scale:.7},amp:10});
riseIn('#nm4',16.85,'swish',.4);
say('#c4b',17.29);
popIn('#ig4',18.0,'pop',.6);popIn('#fb4',18.75,'pop',.6);popIn('#th4',19.5,'pop',.6);
riseIn('#wk4',17.4,null);
swap('#c4b','#c4c',20.62);
slam('#n4',20.7,.6);

/* S5 22.41–26.74 met this year */
pairOut('#c4a','#c4c',22.41);
scene(5,22.41);
say('#c5a',22.45);
tl.fromTo('#p5a',{opacity:0,x:-450},{opacity:1,x:0,duration:.6,ease:'power3.out',immediateRender:false},22.55);sfx('whoosh',22.55,.6);
tl.fromTo('#p5b',{opacity:0,x:450},{opacity:1,x:0,duration:.6,ease:'power3.out',immediateRender:false},22.7);
slam('#st5',23.4,.6);
say('#c5b',24.35);
tl.to('#p5a',{x:70,duration:.5,ease:'back.out(1.6)'},24.4);tl.to('#p5b',{x:-70,duration:.5,ease:'back.out(1.6)'},24.4);sfx('click',24.85,.6);
riseIn('#ph5a',24.7,'pop',.5);riseIn('#ph5b',24.85,'pop',.5);
tl.to(['#p5a','#p5b'],{y:-14,duration:.6,yoyo:true,repeat:2,ease:'sine.inOut'},25.0);

/* S6 26.74–34.73 Abdul */
pairOut('#c5a','#c5b',26.74);
scene(6,26.74);
say('#c6a',26.77);
fly('#p6',26.85,{from:{x:-350,y:0,rotate:-12,scale:.7},amp:10});
riseIn('#nm6',27.1,'swish',.4);
say('#c6b',27.69);
popIn('#u6',27.8,'pop',.6);draw('#ln6',27.95,.6);sfx('swish',27.95,.5);riseIn('#ob6',28.4,'ding',.55);
swap('#c6b','#c6c',29.38);
tl.to(['#u6','#ln6','#ob6'],{opacity:0,duration:.3},29.4);
popIn('#yt6',29.6,'boing',.7);
tl.to('#yt6',{scale:1.08,duration:.3,yoyo:true,repeat:3,ease:'sine.inOut'},30.0);
swap('#c6c','#c6d',30.89);
popIn('#ch6a',31.1,'pop',.6);popIn('#ch6b',32.6,'pop',.6);
tl.to('#yt6',{y:-90,duration:.5,ease:'power2.out'},31.0);

/* S7 34.73–40.63 engine 1 */
pairOut('#c6a','#c6d',34.73);
scene(7,34.73);
say('#c7a',34.76);
popIn('#e7a',35.95,'pop',.6);popIn('#e7b',36.4,'pop',.6);popIn('#e7c',36.9,'pop',.6);
say('#c7b',37.4);
draw('#ar7',37.5,.35);
riseIn('#cm7',37.85,'whoosh',.5);riseIn('#cl7',38.0,null);
popIn('#bag7',38.9,'ding',.7);tl.to('#bag7',{rotate:6,duration:.2,yoyo:true,repeat:3},39.2);

/* S8 40.63–46.14 engine 2 */
pairOut('#c7a','#c7b',40.63);
scene(8,40.63);
say('#c8a',40.66);
popIn('#e8a',40.85,'pop',.55);popIn('#e8b',41.2,'pop',.55);
popIn('#yt8',41.8,'boing',.5);popIn('#tt8',42.1,'boing',.5);
['#cn8a','#cn8b','#cn8c'].forEach((s,i)=>{tl.fromTo(s,{opacity:0,y:-200},{opacity:1,y:0,duration:.4,ease:'bounce.out',immediateRender:false},42.5+i*.2);sfx('ding',42.8+i*.2,.35);});
say('#c8b',43.66);
popIn('#gr8a',43.7,'click',.6);popIn('#gr8b',43.95,'click',.6);
tl.to('#gr8a',{rotate:360,duration:2.5,ease:'none'},43.9);tl.to('#gr8b',{rotate:-360,duration:2.5,ease:'none'},43.9);
swap('#c8b','#c8c',44.78);
tl.to(['#gr8a','#gr8b'],{x:(i)=>i?-55:55,duration:.4,ease:'back.out(1.6)'},44.85);sfx('impact',45.1,.6);shake(45.15,10,.3);

/* S9 46.14–49.34 one stops */
pairOut('#c8a','#c8c',46.14);
scene(9,46.14);
tl.set(['#seat9','#lg9a','#lg9b','#lg9c'],{opacity:1},46.1);
say('#c9a',46.17);
tl.to('#lg9c',{x:420,y:120,rotate:70,opacity:0,duration:.5,ease:'power2.in'},46.9);sfx('slash',46.9,.8);
tl.to('#rig9',{rotate:10,y:50,duration:.45,ease:'bounce.out'},47.15);sfx('crumble',47.2,.8);shake(47.25,22,.5);
say('#c9b',47.24);
slam('#st9',47.75,.6);
tl.to(['#seat9','#lg9a','#lg9b'],{filter:'grayscale(1) brightness(.6)',duration:.5},47.6);

/* S10 49.34–56.12 every day */
pairOut('#c9a','#c9b',49.34);
scene(10,49.34);
say('#c10a',49.37);
for(let k=0;k<3;k++)tl.fromTo('.p10'+k,{opacity:0,y:-300},{opacity:1,y:0,duration:.3,ease:'back.out(1.5)',stagger:.28,immediateRender:false},49.7+k*.09);
for(let i=0;i<7;i++)sfx('tick',49.75+i*.28,.4);
say('#c10b',50.85);
swap('#c10b','#c10c',51.66);
tl.set(['#n10','#u10'],{opacity:1},51.7);count('#n10',51.7,1.0,v=>Math.round(150*v));sfx('riser',51.7,.4);sfx('impact',52.7,.6);
swap('#c10c','#c10d',53.87);
tl.call(()=>{},null,53.9);
{const el=$('#n10'),o={v:0};tl.to(o,{v:1,duration:1.4,ease:'power2.out',onUpdate(){el.textContent=Math.round(150+7650*o.v).toLocaleString('en-US');}},53.95);
 tl.set('#u10',{opacity:0},53.95);}
sfx('riser',53.95,.5);sfx('impact',55.35,.8);shake(55.4,16,.4);flash(55.35);
tl.fromTo('#n10',{scale:1},{scale:1.15,duration:.25,yoyo:true,repeat:1,ease:'power2.out',immediateRender:false},55.35);

/* S11 56.12–62.08 time we put in */
pairOut('#c10a','#c10d',56.12);
scene(11,56.12);
say('#ct1',56.15);
riseIn('#wk11',56.3,null);
['a','b','c'].forEach((k,i)=>{popIn('#tp11'+k,56.4+i*.15,'pop',.45);});
say('#ct2',57.18);
['a','b','c'].forEach((k,i)=>{tl.fromTo('#tb11'+k,{opacity:1,scaleX:0},{opacity:1,scaleX:1,duration:.6,ease:'power3.out',immediateRender:false},57.3+i*.2);sfx('swoosh',57.3+i*.2,.4);popIn('#tl11'+k,57.8+i*.2,'blip',.4);});
slam('#hr11',58.1,.6);tl.to('#hr11',{rotate:0,duration:.01},58.4);riseIn('#hd11',58.4,null);
swap('#ct2','#ct3',58.8);
tl.to('#hr11',{opacity:0,duration:.2},58.85);tl.to('#hd11',{opacity:0,duration:.2},58.85);
{const el=$('#hr11'),o={v:0};tl.set(el,{opacity:1},59.1);tl.to(o,{v:1,duration:1.0,ease:'power2.out',onUpdate(){el.textContent=(21.5*o.v).toFixed(1)+' HRS';},onReverseComplete(){el.textContent='~1 HOUR';}},59.1);
 tl.call(()=>{},null,59.1);tl.set('#hd11',{opacity:1,onComplete(){$('#hd11').textContent='A WEEK, ALL THREE OF US';},onReverseComplete(){$('#hd11').textContent='A DAY, EACH';}},59.1);}
sfx('riser',59.1,.4);sfx('impact',60.1,.6);shake(60.15,10,.3);

/* S12 62.08–71.01 AI does 90% */
pairOut('#ct1','#ct3',62.08);
scene(12,62.08);
say('#ca1',62.11);
say('#ca2',63.15);
tl.set('#ai12',{opacity:1},63.2);count('#ai12',63.2,.9,v=>Math.round(90*v)+'%');sfx('riser',63.2,.4);
tl.set('#bar12',{opacity:1},63.2);tl.fromTo('#bai12',{scaleX:0},{scaleX:1,duration:.9,ease:'power2.out',immediateRender:false},63.2);
sfx('impact',64.1,.7);shake(64.12,14,.35);flash(64.1);
swap('#ca2','#ca3',65.67);
riseIn('#cl12',65.7,'swoosh',.6);tl.to('#cl12',{scale:1.06,duration:.4,yoyo:true,repeat:1,ease:'sine.inOut'},66.2);
popIn('#k12a',66.2,'page',.6);
swap('#ca3','#ca4',67.35);
popIn('#k12b',67.45,'pop',.6);popIn('#k12c',68.25,'pop',.6);
swap('#ca4','#ca5',69.52);
slam('#wp12',69.6,.6);

/* S13 71.01–76.00 more Claude, just saying */
pairOut('#ca1','#ca5',71.01);
scene(13,71.01);
say('#cx1',71.04);
popIn('#q13a',71.6,'pop',.6);popIn('#x13',71.9,'blip',.5);popIn('#q13b',72.2,'pop',.6);
say('#cx2',73.19);
tl.to('#q13a',{x:240,scale:.6,opacity:0,duration:.3,ease:'power2.in'},73.2);tl.to('#q13b',{x:-240,scale:.6,opacity:0,duration:.3,ease:'power2.in'},73.2);tl.to('#x13',{opacity:0,duration:.2},73.2);
slam('#q13c',73.45,.7);tl.to('#q13c',{rotate:0,duration:.01},73.75);sfx('ding',73.8,.6);
['#f13a','#f13b','#f13c'].forEach((s,i)=>riseIn(s,73.6+i*.1,null));
swap('#cx2','#cx3',74.6);
tl.fromTo('#sp13',{opacity:0},{opacity:1,duration:.3,immediateRender:false},74.65);sfx('impact',74.65,.5);
popIn('#y13a',74.8,'boing',.5);popIn('#y13c',74.9,null);
tl.to(['#f13a','#f13c'],{rotate:(i)=>i?-8:8,duration:.3,ease:'back.out(2)'},74.8);
tl.to('#f13b',{y:-30,duration:.18,yoyo:true,repeat:1,ease:'power2.out'},75.1);sfx('tick',75.1,.5);
look(74.7,...L(13,540,800),1.12,.6,'power2.inOut');

/* S12 76.00–82.67 the money */
pairOut('#cx1','#cx3',76.00);
scene(14,76.00);
say('#cm1',76.03);
tl.set(['#mn12','#ml12'],{opacity:1},76.22);
say('#cm2',77.29);
count('#mn12',77.32,1.2,v=>'$'+Math.round(59850*v).toLocaleString('en-US'));sfx('riser',77.32,.45);sfx('impact',78.52,.6);
tl.fromTo('.c11',{opacity:0,y:-700,rotate:-30},{opacity:1,y:(i)=>300+((i*131)%420),rotate:(i)=>((i*47)%60)-30,duration:.9,ease:'power2.in',stagger:.08,immediateRender:false},77.52);
for(let i=0;i<10;i++)sfx('ding',78.22+i*.14,.22);
swap('#cm2','#cm3',79.36);
{const el=$('#mn12'),o={v:0};tl.to(o,{v:1,duration:1.4,ease:'power2.out',onUpdate(){el.textContent='$'+(0.06+3.05*o.v).toFixed(o.v<1?2:1)+'M';}},79.42);
 tl.set('#ml12',{onComplete(){$('#ml12').textContent='A YEAR';},onReverseComplete(){$('#ml12').textContent='A WEEK';}},79.42);}
sfx('riser',79.42,.5);sfx('boom',80.82,.7);shake(80.87,18,.45);flash(80.82);
slam('#pc11',81.47,.6);
tl.to('#pc11',{rotate:-4,duration:.01},81.82);

/* S12 82.67–87.16 States, quits */
pairOut('#cm1','#cm3',82.67);
scene(15,82.67);
say('#c12a',82.70);
riseIn('#us12',82.89,'swoosh',.5);
tl.to('#us12',{skewY:3,duration:.5,yoyo:true,repeat:3,ease:'sine.inOut'},83.39);
fly('#p12',83.29,{from:{x:300,y:0,rotate:10,scale:.7},amp:8});
say('#c12b',85.18);
popIn('#of12',85.19,'page',.5);riseIn('#ns12',85.24,null);
slam('#x12',85.79,.7);
tl.to('#p12',{x:-30,y:-20,rotate:-6,duration:.4,ease:'back.out(2)'},86.19);sfx('boing',86.19,.5);

/* S13 87.16–91.03 Nigeria -> Dubai */
pairOut('#c12a','#c12b',87.16);
scene(16,87.16);
say('#c13a',87.19);
popIn('#ng13',87.34,'pop',.6);riseIn('#ngl13',87.49,null);
draw('#arc13',87.69,1.2);
tl.set('#pl13',{opacity:1,rotate:20},87.69);
tl.to('#pl13',{keyframes:[{x:60,y:-220,rotate:30,duration:.5},{x:220,y:-330,rotate:70,duration:.45},{x:420,y:-300,rotate:110,duration:.45}],ease:'none'},87.69);sfx('whooshbig',87.69,.7);
tl.to('#pl13',{opacity:0,scale:.4,duration:.3},89.09);
riseIn('#db13',88.29,'whoosh',.5);riseIn('#dbl13',88.49,null);
say('#c13b',88.98);
tl.fromTo('#pent',{fill:'#FFC23D'},{fill:'#FFF3B0',duration:.3,yoyo:true,repeat:3,immediateRender:false},89.29);sfx('ding',89.34,.7);
riseIn('#ph13',89.39,'swish',.5);

/* S14 91.03–94.73 small parts daily */
pairOut('#c13a','#c13b',91.03);
scene(17,91.03);
say('#c14a',91.06);
tl.fromTo('.stp',{opacity:0,y:200},{opacity:1,y:0,duration:.35,ease:'back.out(1.4)',stagger:.12,immediateRender:false},91.09);
for(let i=0;i<6;i++)sfx('click',91.14+i*.12,.35);
popIn(['#k14a','#k14b','#k14c'],91.49,'pop',.5);
for(let h=0;h<3;h++){const t=91.99+h*.85;['#k14a','#k14b','#k14c'].forEach((s,i)=>{const tt=t+i*.08;
  tl.to(s,{x:`+=140`,duration:.4,ease:'none'},tt);tl.to(s,{y:`-=170`,duration:.2,ease:'power2.out'},tt);tl.to(s,{y:`+=60`,duration:.2,ease:'power2.in'},tt+.2);});sfx('boing',t,.35);}
say('#c14b',92.68);

/* S15 94.73– end */
pairOut('#c14a','#c14b',94.49);
tl.to('#badge',{opacity:0,y:-60,duration:.3},94.49);
travel(94.52,18,{dur:.45,z:1.0});blob(18,94.59);look(94.64,...L(18,540,900),.92,.6,'power2.inOut');
tl.to('#hudShade',{opacity:1,duration:.5},94.69);
fly('#e15a',94.73,{from:{x:-200,y:400,rotate:-15,scale:.5},amp:10,snd:'pop'});popIn('#m15a',94.84,null);
fly('#e15b',95.13,{from:{x:0,y:400,rotate:0,scale:.5},amp:10,snd:'pop'});popIn('#m15b',95.24,null);
fly('#e15c',95.73,{from:{x:200,y:400,rotate:15,scale:.5},amp:10,snd:'pop'});popIn('#m15c',95.84,null);
say('#h1',96.24,{st:.07});shake(96.69,12,.35);sfx('impact',96.71,.9);flash(96.69);
say('#h2',97.29,{st:.05});sfx('gong',97.39,.5);
breath(97.49,99.59,.86);
tl.to({},{duration:.01},DUR-.01);
