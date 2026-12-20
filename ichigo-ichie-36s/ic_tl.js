tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const pops=(sel,at,st=.12,snd='pop',g=.45)=>{$$(sel).forEach((el,i)=>popIn(el,at+i*st,snd,g));};
const stampIn=(sel,at,rot=-10)=>{tl.fromTo(sel,{opacity:0,scale:2.6,rotate:rot-15},{opacity:1,scale:1,rotate:rot,duration:.22,ease:'power4.in',immediateRender:false},at);sfx('impact',at+.22,1);shake(at+.24,20,.4);};

/* S1 0–3.7 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#pa1',{opacity:0,scale:3,rotate:-8},{opacity:1,scale:1,rotate:0,duration:.28,ease:'power4.in',immediateRender:false},0);
blurTween(tl,'#pa1',0,30,0,.3,VERT);
sfx('boom',0.27,1);shake(0.3,24,.5);blob(1,0.3);
popIn('#kd1',0.5,'pop',.6);
say('#c1a',0.12);
tl.to('#kd1',{x:-30,y:-220,rotate:-10,duration:.6,ease:'back.out(1.6)'},1.2);sfx('swoosh',1.2,.5);
say('#c1b',1.5);
look(0.3,...L(1,540,880),1.0,1.2,'power2.inOut');
badgeIn(1.9);
pairOut('#c1a','#c1b',2.45);
say('#c1c',2.48);
tl.fromTo('#flash',{opacity:0},{opacity:.7,duration:.05,immediateRender:false},2.55);tl.to('#flash',{opacity:0,duration:.4},2.6);sfx('click',2.55,.9);
tl.fromTo(['#ph1','#lt1'],{opacity:0,scale:1.15},{opacity:1,scale:1,duration:.3,immediateRender:false},2.6);
tl.to(['#pa1','#kd1'],{filter:'grayscale(1)',opacity:.75,duration:.6},2.7);

/* S2 3.7–7.55 ichigo ichie */
pairOut('#c1c',null,3.75);
travel(3.78,2,{dur:.4,z:1.05});
blob(2,3.82);
say('#c2a',3.94);
tl.fromTo('#kj2',{opacity:0,y:-60,scale:.6},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},4.3);sfx('gong',4.35,.7);
say('#c2b',5.92,{dur:.3});
tl.fromTo('#pr2',{opacity:0,y:30},{opacity:1,y:0,duration:.4,immediateRender:false},5.95);sfx('ding',6.0,.5);
look(3.85,...L(2,540,930),.95,.5,'power2.inOut');

/* S3 7.55–9.45 one time one meeting */
pairOut('#c2a','#c2b',7.55);
travel(7.58,3,{dur:.35,z:1.0});
blob(3,7.6);
say('#c3a',7.78,{st:.15});
popIn('#o3a',7.8,'impact',.7);tl.fromTo('#l3a',{opacity:0},{opacity:1,duration:.3,immediateRender:false},7.9);
popIn('#o3b',8.45,'impact',.7);tl.fromTo('#l3b',{opacity:0},{opacity:1,duration:.3,immediateRender:false},8.55);
look(7.65,...L(3,540,920),.95,.4,'power2.inOut');

/* S4 9.45–15.55 tea ceremony */
unsay('#c3a',9.45);
travel(9.48,4,{dur:.4,z:1.0});
blob(4,9.52);
say('#c4a',9.66);
fly('#tb4',9.75,{from:{x:0,y:300,rotate:0,scale:.5},amp:5,snd:'pop'});
draw('#st4',10.2,.8);sfx('swish',10.2,.4);
fly('#wh4',10.6,{from:{x:200,y:-200,rotate:30,scale:.5},float:false,snd:'whoosh'});
say('#c4b',11.4);
popIn('#y4',11.5,'tick2',.6);
pairOut('#c4a','#c4b',12.83);
say('#c4c',12.86);sfx('ding',13.1,.5);
tl.to('#wh4',{x:-30,duration:.12,yoyo:true,repeat:7},13.3);[13.3,13.54,13.78,14.02].forEach(t=>sfx('brush',t,.3));
look(9.55,...L(4,540,900),.95,.5,'power2.inOut');

/* S5 15.55–21.3 wrote it down */
pairOut('#c4c',null,15.55);
travel(15.58,5,{dur:.4,z:1.0});
blob(5,15.62);
say('#c5a',15.8);
tl.fromTo('#sc5',{opacity:0,scaleY:.1},{opacity:1,scaleY:1,duration:.5,ease:'back.out(1.6)',immediateRender:false},15.9);sfx('page',15.9,.8);
tl.set('#k5',{opacity:1},16.4);draw('#k5',16.4,1.0);sfx('brush',16.4,.7);
say('#c5b',17.25);
pairOut('#c5a','#c5b',19.1);
say('#c5c',19.14);
tl.fromTo('#l5',{opacity:0,y:20},{opacity:1,y:0,duration:.3,immediateRender:false},19.3);sfx('ding',19.35,.6);
look(15.65,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 21.3–26.5 never repeats */
unsay('#c5c',21.3);
travel(21.33,6,{dur:.4,z:1.0});
blob(6,21.37);
say('#c6a',21.56,{st:.33});
{const b=$$('.b6');[21.6,23.0,24.0].forEach((at,i)=>popIn(b[i],at,'pop',.5));}
say('#c6b',24.73);
stampIn('#nr6',24.9,-8);
tl.to($$('.b6')[1],{opacity:.3,scale:.8,duration:.4},25.3);
look(21.4,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 26.5–29.95 phone away */
pairOut('#c6a','#c6b',26.5);
tl.to('#nr6',{opacity:0,duration:.2},26.45);
travel(26.53,7,{dur:.4,z:1.0});
blob(7,26.57);
say('#c7a',26.73);
fly('#tb7',26.8,{from:{x:0,y:300,rotate:0,scale:.6},float:false,snd:'whoosh'});
popIn('#ph7',27.4,'blip',.6);
say('#c7b',28.72);
tl.to('#ph7',{x:520,y:120,rotate:40,opacity:0,duration:.6,ease:'power2.in'},28.9);sfx('whoosh',28.9,.6);
look(26.6,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 29.95–34.95 look around */
pairOut('#c7a','#c7b',29.95);
travel(29.98,8,{dur:.4,z:1.0});
blob(8,30.02);
say('#c8a',30.16,{st:.25});
pops('.f8',30.3,.15,'pop',.45);
popIn('#ey8',30.9,'ding',.5);
say('#c8b',32.12);
tl.to('#ey8',{opacity:0,duration:.2},32.0);popIn('#er8',32.2,'blip',.6);
tl.to('.f8',{y:-12,duration:.3,yoyo:true,repeat:3,stagger:.1,ease:'sine.inOut'},32.6);
look(30.05,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 34.95–37.9 never again */
pairOut('#c8a','#c8b',34.95);
travel(34.98,9,{dur:.4,z:1.0});
blob(9,35.02);
say('#c9a',35.16);
popIn('#cd9',35.25,'ding',.6);tl.fromTo('#gw9',{opacity:0},{opacity:1,duration:.6,immediateRender:false},35.4);
tl.to('#gw9',{scale:1.1,duration:.5,yoyo:true,repeat:3,ease:'sine.inOut'},36.0);
say('#c9b',36.3);
tl.fromTo('#k9',{opacity:0},{opacity:1,duration:.5,immediateRender:false},36.5);sfx('gong',36.5,.4);
look(35.05,...L(9,540,920),.95,.5,'power2.inOut');

/* S10 37.9–41.65 CTA */
pairOut('#c9a','#c9b',37.9);
tl.to('#badge',{opacity:0,y:-60,duration:.3},37.9);
look(37.9,...L(8,700,500),.3,.9,'power3.inOut');sfx('whooshbig',37.9,1);
tl.to('#hudShade',{opacity:1,duration:.5},37.95);
say('#h1',38.08);
blob(10,38.2);
fly('#logo10',38.4,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(38.5,...L(10,540,820),.8,1.1,'power3.inOut');
say('#h2',39.36,{st:.07});shake(40.2,10,.3);sfx('impact',40.25,.8);
breath(40.3,41.6,.74);
tl.to({},{duration:.01},DUR-.01);
