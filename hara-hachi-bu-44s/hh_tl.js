tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const pops=(sel,at,st=.12,snd='pop',g=.45)=>{$$(sel).forEach((el,i)=>popIn(el,at+i*st,snd,g));};
const stampIn=(sel,at,rot=-10)=>{tl.fromTo(sel,{opacity:0,scale:2.6,rotate:rot-15},{opacity:1,scale:1,rotate:rot,duration:.22,ease:'power4.in',immediateRender:false},at);sfx('impact',at+.22,1);shake(at+.24,20,.4);};
const meterIn=(sel,at)=>{tl.fromTo(sel,{opacity:0,y:40},{opacity:1,y:0,duration:.3,immediateRender:false},at);};
const fill=(sel,at,to,dur,ease='power1.inOut')=>tl.to(sel+' .f',{scaleX:to,duration:dur,ease},at);

/* S1 0–2.55 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#bw1',{opacity:0,scale:3,rotate:-8},{opacity:1,scale:1,rotate:0,duration:.28,ease:'power4.in',immediateRender:false},0);
blurTween(tl,'#bw1',0,30,0,.3,VERT);
sfx('boom',0.27,1);shake(0.3,24,.5);blob(1,0.3);
tl.fromTo('#flash',{opacity:0},{opacity:.45,duration:.04,immediateRender:false},0.28);tl.to('#flash',{opacity:0,duration:.35},0.32);
say('#c1a',0.12);
say('#c1b',1.05);
tl.fromTo('#w1',{opacity:0,scale:2.4},{opacity:1,scale:1,duration:.25,ease:'power4.in',immediateRender:false},1.1);sfx('impact',1.35,.9);shake(1.37,14,.3);
look(0.3,...L(1,540,900),1.0,1.2,'power2.inOut');
badgeIn(1.8);

/* S2 2.55–5.25 Christmas */
pairOut('#c1a','#c1b',2.55);
travel(2.58,2,{dur:.4,z:1.0});
blob(2,2.62);
say('#c2a',2.71);
fly('#pl2',2.8,{from:{x:0,y:300,rotate:0,scale:.6},float:false,snd:'whoosh'});
$$('.fd2').forEach((el,i)=>{const at=3.2+i*.2;tl.fromTo(el,{opacity:0,y:-400},{opacity:1,y:0,duration:.25,ease:'bounce.out',immediateRender:false},at);sfx('pop',at+.2,.5);});
say('#c2b',3.83);
tl.to('#pl2',{rotate:-3,duration:.1,yoyo:true,repeat:5},4.3);tl.to('.fd2',{rotate:-3,duration:.1,yoyo:true,repeat:5},4.3);sfx('boing',4.3,.6);
look(2.65,...L(2,540,920),.97,.5,'power2.inOut');

/* S3 5.25–8.7 hara hachi bu */
pairOut('#c2a','#c2b',5.25);
travel(5.28,3,{dur:.4,z:1.0});
blob(3,5.32);
say('#c3a',5.46);
tl.fromTo('#kj3',{opacity:0,y:-60,scale:.6},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},5.5);sfx('gong',5.55,.6);
tl.fromTo('#pr3',{opacity:0,y:30},{opacity:1,y:0,duration:.4,immediateRender:false},5.9);
say('#c3b',6.69);
meterIn('#g3',6.7);fill('#g3',6.9,.8,1.0);sfx('riser',6.9,.4);sfx('ding',7.9,.7);
look(5.35,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 8.7–14.62 Confucian, elders */
pairOut('#c3a','#c3b',8.7);
travel(8.74,4,{dur:.4,z:1.0});
blob(4,8.78);
say('#c4a',8.93);
fly('#sc4',9.0,{from:{x:-300,y:0,rotate:-8,scale:.6},amp:6,snd:'page'});
say('#c4b',11.5);
fly('#el4',11.55,{from:{x:300,y:0,rotate:8,scale:.6},amp:6,snd:'whoosh'});
tl.to('#el4',{y:-14,duration:.3,yoyo:true,repeat:3,ease:'sine.inOut'},12.5);sfx('ding',12.6,.5);
look(8.8,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 14.62–19.54 calories */
pairOut('#c4a','#c4b',14.62);
travel(14.66,5,{dur:.4,z:1.0});
blob(5,14.7);
say('#c5a',14.87);
fly('#fl5',15.0,{from:{x:0,y:200,rotate:0,scale:.3},amp:8,snd:'whoosh'});
say('#c5b',16.75);
tl.set('#n5',{opacity:1},16.8);count('#n5',16.8,1.4,v=>{const a=Math.round(1800*v/10)*10,b=Math.round(1900*v/10)*10;return a.toLocaleString('en-US')+'–'+b.toLocaleString('en-US');});
sfx('riser',16.8,.4);sfx('impact',18.2,.8);tl.to('#n5',{scale:1.12,duration:.12,yoyo:true,repeat:1},18.2);
tl.fromTo('#k5',{opacity:0},{opacity:1,duration:.3,immediateRender:false},18.25);
look(14.75,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 19.54–26.25 BMI */
pairOut('#c5a','#c5b',19.54);
travel(19.58,6,{dur:.4,z:1.0});
blob(6,19.62);
say('#c6a',19.79);
say('#c6b',21.18);
tl.fromTo('#ba6',{opacity:0,scaleY:0},{opacity:1,scaleY:1,duration:.6,ease:'power2.out',immediateRender:false},21.25);sfx('pop',21.25,.5);
popIn('#va6',21.8,'ding',.6);tl.fromTo('#la6',{opacity:0},{opacity:1,duration:.3,immediateRender:false},21.3);
pairOut('#c6a','#c6b',22.95);
say('#c6c',22.98);
tl.fromTo('#lb6',{opacity:0},{opacity:1,duration:.3,immediateRender:false},23.1);
tl.fromTo('#bb6',{opacity:0,scaleY:0},{opacity:1,scaleY:1,duration:1.2,ease:'power2.out',immediateRender:false},23.2);sfx('riser',23.2,.5);
say('#c6d',24.78,{dur:.3});
popIn('#vb6',24.85,'impact',.8);shake(24.9,12,.3);
look(19.65,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 26.25–30.56 lag */
pairOut('#c6c','#c6d',26.25);
travel(26.29,7,{dur:.4,z:1.0});
blob(7,26.33);
say('#c7a',26.5);
fly('#fk7',26.6,{from:{x:-300,y:0,rotate:-20,scale:.6},float:false,snd:'whoosh'});
fly('#st7',26.9,{from:{x:300,y:0,rotate:20,scale:.6},float:false,snd:'pop'});
say('#c7b',27.36);
tl.fromTo(['#sb7','#sl7'],{opacity:0},{opacity:1,duration:.3,immediateRender:false},27.6);
tl.to('#fk7',{y:-60,duration:.18,yoyo:true,repeat:7,ease:'power1.inOut'},27.7);
[27.7,28.06,28.42,28.78].forEach(t=>sfx('click',t,.5));
tl.to('#sf7',{scaleX:.35,duration:2.6,ease:'none'},27.8);sfx('tick2',29.2,.4);
look(26.35,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 30.56–33.86 overshot */
pairOut('#c7a','#c7b',30.56);
travel(30.6,8,{dur:.4,z:1.0});
blob(8,30.64);
say('#c8a',30.81);
meterIn('#g8',30.9);
tl.set('#n8',{opacity:1},31.0);count('#n8',31.0,1.6,v=>Math.round(120*v)+'%');
fill('#g8',31.0,1.0,1.6,'none');
tl.to('#g8 .f',{backgroundColor:'#FF3B30',duration:.3},32.0);sfx('riser',31.0,.5);
say('#c8b',32.4);
stampIn('#os8',32.55,-8);tl.to('#g8',{x:10,duration:.05,yoyo:true,repeat:5},32.8);
look(30.7,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 33.86–37.15 experiment */
pairOut('#c8a','#c8b',33.86);
tl.to('#os8',{opacity:0,duration:.2},33.8);
travel(33.9,9,{dur:.4,z:1.0});
blob(9,33.94);
say('#c9a',34.11);
popIn('#t9',34.3,'impact',.7);
say('#c9b',35.01);
pops('.d9',35.1,.12,'tick',.55);
tl.to($$('.d9')[4],{y:-24,duration:.2,yoyo:true,repeat:3},36.1);sfx('ding',36.1,.6);
look(33.95,...L(9,540,920),.95,.5,'power2.inOut');

/* S10 37.15–41.18 stop at 80 */
pairOut('#c9a','#c9b',37.15);
travel(37.18,10,{dur:.4,z:1.0});
blob(10,37.22);
say('#c10a',37.4);
fly('#bw10',37.5,{from:{x:0,y:-300,rotate:-8,scale:.5},amp:6,snd:'pop'});
say('#c10b',38.4);
meterIn('#g10',38.5);fill('#g10',38.7,.8,1.0,'power2.out');sfx('riser',38.7,.35);
popIn('#ck10',39.75,'ding',.8);
pairOut('#c10a','#c10b',39.88);
say('#c10c',39.91);
tl.to('#g10 .m',{scaleY:1.2,duration:.15,yoyo:true,repeat:3},40.2);sfx('impact',40.3,.5);
look(37.25,...L(10,540,920),.95,.5,'power2.inOut');

/* S11 41.18–45.18 push plate, wait */
pairOut('#c10c',null,41.18);
travel(41.22,11,{dur:.4,z:1.0});
blob(11,41.26);
say('#c11a',41.43);
popIn('#pl11',41.5,'pop',.4);
tl.to('#pl11',{x:-140,duration:.5,ease:'power3.out'},42.0);sfx('swish',42.0,.7);
say('#c11b',42.58);
popIn('#tm11',42.65,'click',.7);tl.fromTo('#tt11',{opacity:0},{opacity:1,duration:.3,immediateRender:false},42.7);
tl.to('#sw11',{rotation:360,svgOrigin:'170 180',duration:2.2,ease:'none'},42.8);[42.9,43.3,43.7,44.1].forEach(t=>sfx('tick',t,.4));
pairOut('#c11a','#c11b',43.72);
say('#c11c',43.75);
look(41.3,...L(11,540,920),.95,.5,'power2.inOut');

/* S12 45.18–46.7 comment */
unsay('#c11c',45.18);
travel(45.22,12,{dur:.35,z:1.0});
blob(12,45.25);
say('#c12a',45.43,{dur:.3});
tl.fromTo('#bu12',{opacity:0,scale:.3,rotate:-10},{opacity:1,scale:1,rotate:0,duration:.35,ease:'back.out(2.5)',immediateRender:false},45.45);sfx('pop',45.45,.8);sfx('ding',45.8,.7);
look(45.3,...L(12,540,920),.95,.4,'power2.inOut');

/* S13 46.7–50.35 CTA */
unsay('#c12a',46.7);
tl.to('#badge',{opacity:0,y:-60,duration:.3},46.7);
look(46.7,...L(11,700,500),.3,.9,'power3.inOut');sfx('whooshbig',46.7,1);
tl.to('#hudShade',{opacity:1,duration:.5},46.75);
say('#h1',46.93);
blob(13,47.05);
fly('#logo13',47.25,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(47.35,...L(13,540,820),.8,1.1,'power3.inOut');
say('#h2',48.19,{st:.07});shake(49.0,10,.3);sfx('impact',49.05,.8);
breath(49.2,50.3,.74);
tl.to({},{duration:.01},DUR-.01);
