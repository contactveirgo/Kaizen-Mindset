tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const pops=(sel,at,st=.12,snd='pop',g=.45)=>{$$(sel).forEach((el,i)=>popIn(el,at+i*st,snd,g));};
const stampIn=(sel,at,rot=-10)=>{tl.fromTo(sel,{opacity:0,scale:2.6,rotate:rot-15},{opacity:1,scale:1,rotate:rot,duration:.22,ease:'power4.in',immediateRender:false},at);sfx('impact',at+.22,1);shake(at+.24,20,.4);};

/* S1 0–6.0 hook + wrong */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#n1',{opacity:0,scale:3},{opacity:1,scale:1,duration:.28,ease:'power4.in',immediateRender:false},0);
blurTween(tl,'#n1',0,30,0,.3,VERT);
sfx('boom',0.27,1);shake(0.3,24,.5);blob(1,0.3);
tl.fromTo('#flash',{opacity:0},{opacity:.45,duration:.04,immediateRender:false},0.28);tl.to('#flash',{opacity:0,duration:.35},0.32);
count('#n1',0.3,1.4,v=>Math.round(93*v)+'%');sfx('riser',0.3,.4);
say('#c1a',0.12);
say('#c1b',2.09);
tl.fromTo('#bd1',{opacity:0,y:80},{opacity:1,y:0,duration:.4,ease:'back.out(2)',immediateRender:false},2.1);sfx('pop',2.1,.6);
tl.to('#bd1',{rotate:8,duration:.2,yoyo:true,repeat:3},2.5);
look(0.3,...L(1,540,900),1.0,1.2,'power2.inOut');
badgeIn(1.9);
pairOut('#c1a','#c1b',3.55);
say('#c2a',3.58);
say('#c2b',4.85);
stampIn('#wr2',5.0,-10);
tl.to('#n1',{opacity:.35,duration:.3},5.2);

/* S2 6.0–12.85 1967 */
pairOut('#c2a','#c2b',6.0);
tl.to('#wr2',{opacity:0,duration:.2},6.0);
travel(6.04,2,{dur:.4,z:1.0});
blob(2,6.08);
say('#c3a',6.24);
popIn('#y3',6.4,'impact',.7);
say('#c3b',7.79);
fly('#pf3',7.85,{from:{x:-300,y:0,rotate:-8,scale:.6},amp:6,snd:'whoosh'});
pairOut('#c3a','#c3b',10.72);
say('#c3c',10.76);
pops('.ex3',11.0,.3,'page',.6);
tl.fromTo('#sm3',{opacity:0,y:30},{opacity:1,y:0,duration:.3,immediateRender:false},11.6);sfx('tick2',11.6,.5);
look(6.1,...L(2,540,920),.95,.5,'power2.inOut');

/* S3 12.85–18.2 words */
unsay('#c3c',12.85);
travel(12.89,3,{dur:.4,z:1.0});
blob(3,12.93);
say('#c4a',13.06);
popIn('#w4a',14.79,'pop',.7);
tl.fromTo('#t4a',{opacity:0,x:40},{opacity:1,x:0,duration:.3,immediateRender:false},15.1);sfx('boing',15.1,.5);
popIn('#w4b',15.98,'pop',.7);
say('#c4b',16.4);
tl.fromTo('#t4b',{opacity:0,x:-40},{opacity:1,x:0,duration:.3,immediateRender:false},16.4);sfx('ding',16.45,.5);
tl.to(['#w4a','#w4b'],{x:8,duration:.05,yoyo:true,repeat:5},17.0);sfx('slash',17.0,.5);
look(12.95,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 18.2–21.95 like me? */
pairOut('#c4a','#c4b',18.2);
travel(18.24,4,{dur:.4,z:1.0});
blob(4,18.28);
say('#c5a',18.43);
fly('#ht5',18.5,{from:{x:0,y:-300,rotate:-10,scale:.4},amp:8,snd:'pop'});
say('#c5b',19.81);
popIn('#yn5a',20.0,'tick',.6);popIn('#yn5b',20.3,'tick',.6);
tl.to('#ht5',{scale:1.12,duration:.2,yoyo:true,repeat:3},20.6);sfx('ding',20.7,.5);
look(18.3,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 21.95–28.9 split */
pairOut('#c5a','#c5b',21.95);
travel(21.99,5,{dur:.4,z:1.0});
blob(5,22.03);
say('#c6a',22.17);
tl.fromTo('#bar6',{opacity:0,y:40},{opacity:1,y:0,duration:.3,immediateRender:false},22.4);sfx('swoosh',22.4,.5);
say('#c6b',23.79,{dur:.3});
tl.to('#sg1',{scaleX:1,duration:.3},23.85);popIn('#p6a',23.9,'pop',.6);tl.fromTo('#l6a',{opacity:0},{opacity:1,duration:.3,immediateRender:false},24.0);
unsay('#c6b',25.3);
say('#c6c',25.33,{dur:.3});
tl.to('#sg2',{scaleX:1,duration:.5,ease:'power2.out'},25.4);popIn('#p6b',25.45,'pop',.6);
unsay('#c6c',26.97);
say('#c6d',27.0,{dur:.3});
tl.to('#sg3',{scaleX:1,duration:.6,ease:'power2.out'},27.05);popIn('#p6c',27.1,'impact',.8);shake(27.4,10,.3);
look(22.05,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 28.9–35.4 feelings only */
pairOut('#c6a','#c6d',28.9);
travel(28.94,6,{dur:.4,z:1.0});
blob(6,28.98);
say('#c7a',29.16);
say('#c7b',30.44);
popIn('#f7',30.6,'ding',.7);
tl.fromTo('#o7',{opacity:0,y:30},{opacity:1,y:0,duration:.3,immediateRender:false},31.4);
pairOut('#c7a','#c7b',33.18);
say('#c7c',33.22);
popIn('#e7',33.35,'slash',.8);shake(33.5,12,.3);
look(29.0,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 35.4–40.95 movie */
unsay('#c7c',35.4);
travel(35.44,7,{dur:.4,z:1.0});
blob(7,35.48);
say('#c8a',35.66);
fly('#tv8',35.8,{from:{x:0,y:300,rotate:0,scale:.5},float:false,snd:'whoosh'});
say('#c8b',36.4);
pairOut('#c8a','#c8b',38.5);
say('#c8c',38.52);
popIn('#sub8',38.7,'blip',.7);
tl.to('#sub8',{rotate:-4,duration:.15,yoyo:true,repeat:5},39.2);sfx('boing',39.3,.5);
look(35.5,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 40.95–46.2 tone wins */
pairOut('#c8c',null,40.95);
travel(40.99,8,{dur:.4,z:1.0});
blob(8,41.03);
say('#c9a',41.19);
fly('#sc9',41.3,{from:{x:0,y:300,rotate:0,scale:.5},float:false,snd:'pop'});
say('#c9b',42.66);
tl.to('#beam9',{rotation:-6,duration:.3,yoyo:true,repeat:3,ease:'sine.inOut'},43.0);sfx('swish',43.0,.4);
pairOut('#c9a','#c9b',44.55);
say('#c9c',44.6);
tl.to('#beam9',{rotation:14,duration:.4,ease:'back.out(2)'},44.8);sfx('impact',45.0,.9);shake(45.05,12,.3);
look(41.05,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 46.2–48.6 match */
unsay('#c9c',46.2);
travel(46.24,9,{dur:.35,z:1.0});
blob(9,46.27);
say('#c10a',46.42);
tl.fromTo('#m10a',{opacity:0,x:-200,rotate:-10},{opacity:1,x:0,rotate:0,duration:.35,ease:'back.out(2)',immediateRender:false},46.5);
tl.fromTo('#m10b',{opacity:0,x:200,rotate:10},{opacity:1,x:0,rotate:0,duration:.35,ease:'back.out(2)',immediateRender:false},46.6);sfx('whoosh',46.5,.5);
say('#c10b',47.35,{dur:.3});
tl.to('#m10a',{x:40,duration:.2,ease:'power3.in'},47.4);tl.to('#m10b',{x:-40,duration:.2,ease:'power3.in'},47.4);sfx('impact',47.6,.9);shake(47.62,14,.3);
tl.to(['#m10a','#m10b'],{backgroundColor:'#2EC4B6',duration:.2},47.6);
look(46.3,...L(9,540,920),.95,.4,'power2.inOut');

/* S10 48.6–51.75 CTA */
pairOut('#c10a','#c10b',48.6);
tl.to('#badge',{opacity:0,y:-60,duration:.3},48.6);
look(48.6,...L(8,700,500),.3,.9,'power3.inOut');sfx('whooshbig',48.6,1);
tl.to('#hudShade',{opacity:1,duration:.5},48.65);
say('#h1',48.75);
blob(10,48.9);
fly('#logo11',49.1,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(49.2,...L(10,540,820),.8,1.1,'power3.inOut');
say('#h2',50.02,{st:.07});shake(50.8,10,.3);sfx('impact',50.85,.8);
breath(50.9,51.7,.74);
tl.to({},{duration:.01},DUR-.01);
