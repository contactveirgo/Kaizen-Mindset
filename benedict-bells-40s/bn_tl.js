tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const ring=(sel,at,n=4)=>{tl.to(sel,{rotation:14,transformOrigin:'50% 5%',duration:.12,yoyo:true,repeat:n*2-1,ease:'sine.inOut'},at);sfx('gong',at,.7);};
const blkIn=(sel,at)=>{tl.fromTo(sel,{opacity:0,scaleX:0},{opacity:1,scaleX:1,duration:.35,ease:'back.out(1.5)',immediateRender:false},at);sfx('pop',at,.6);};

/* S1 0–4.35 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#bl1',{opacity:0,scale:2.4,y:-200},{opacity:1,scale:1,y:0,duration:.28,ease:'power4.in',immediateRender:false},0);
blurTween(tl,'#bl1',0,30,0,.3,VERT);
sfx('boom',0.27,1);shake(0.3,24,.5);blob(1,0.3);
tl.fromTo('#flash',{opacity:0},{opacity:.45,duration:.04,immediateRender:false},0.28);tl.to('#flash',{opacity:0,duration:.35},0.32);
say('#c1a',0.12);
ring('#bl1',0.5,5);
tl.fromTo('#rw1',{opacity:0,scale:.7},{opacity:1,scale:1.1,duration:.4,yoyo:true,repeat:3,immediateRender:false},0.5);
look(0.3,...L(1,540,900),1.0,1.2,'power2.inOut');
badgeIn(2.0);
say('#c1b',3.07);ring('#bl1',3.1,3);

/* S2 4.35–11.02 Benedict */
pairOut('#c1a','#c1b',4.35);
travel(4.38,2,{dur:.4,z:1.0});
blob(2,4.42);
say('#c2a',4.55);
popIn('#y2',4.6,'impact',.6);
popIn('#mk2',5.0,'pop',.5);
say('#c2b',6.34);
fly('#bk2',6.4,{from:{x:300,y:0,rotate:15,scale:.5},amp:6,snd:'page'});
unsay('#c2b',8.68);
say('#c2c',8.71);sfx('ding',8.8,.5);
look(4.45,...L(2,540,920),.95,.5,'power2.inOut');

/* S3 11.02–16.1 chapter 48 */
pairOut('#c2a','#c2c',11.02);
travel(11.05,3,{dur:.4,z:1.0});
blob(3,11.09);
say('#c3a',11.27);
popIn('#ch3',11.35,'page',.5);
say('#c3b',13.65);
tl.fromTo('#q3a',{opacity:0,y:30},{opacity:1,y:0,duration:.3,immediateRender:false},13.7);
tl.fromTo('#q3b',{opacity:0,scale:1.8},{opacity:1,scale:1,duration:.3,ease:'power3.in',immediateRender:false},14.2);sfx('impact',14.5,.8);shake(14.52,12,.3);
tl.fromTo('#q3c',{opacity:0,y:30},{opacity:1,y:0,duration:.3,immediateRender:false},14.8);
look(11.1,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 16.1–21.13 blocks */
pairOut('#c3a','#c3b',16.1);
travel(16.13,4,{dur:.4,z:1.0});
blob(4,16.17);
say('#c4a',16.36);
popIn('#t4',16.5,null);
say('#c4b',18.44);
blkIn('#b4a',18.44);blkIn('#b4b',19.19);blkIn('#b4c',20.35);
look(16.2,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 21.13–27.75 bell rang */
pairOut('#c4a','#c4b',21.13);
travel(21.16,5,{dur:.4,z:1.0});
blob(5,21.2);
say('#c5a',21.39);
tl.fromTo('#mk5',{opacity:0,y:50},{opacity:1,y:0,duration:.35,ease:'back.out(2)',immediateRender:false},21.5);
popIn('#hm5',21.7,'pop',.5);tl.to('#hm5',{rotation:-30,duration:.2,yoyo:true,repeat:5},21.9);
popIn('#bl5',22.4,null);ring('#bl5',22.5,4);
say('#c5b',23.03);
tl.to('#hm5',{y:120,rotation:80,opacity:.4,duration:.4,ease:'power2.in'},23.4);sfx('impact',23.8,.5);
unsay('#c5b',23.97);
say('#c5c',24.0);
tl.fromTo('#ar5',{opacity:0,x:-80},{opacity:1,x:0,duration:.3,immediateRender:false},26.0);
tl.to('#mk5',{x:300,duration:.8,ease:'power2.in'},26.1);sfx('whoosh',26.1,.6);
look(21.2,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 27.75–31.87 bell decided */
pairOut('#c5a','#c5c',27.75);
travel(27.78,6,{dur:.4,z:1.0});
blob(6,27.82);
say('#c6a',28.0);
popIn('#q6',28.1,'boing',.5);popIn('#q6b',28.4,'boing',.5);
say('#c6b',30.6);
tl.to(['#q6','#q6b'],{opacity:0,scale:.3,duration:.25},30.6);
popIn('#bl6',30.7,null);ring('#bl6',30.8,3);
look(27.85,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 31.87–37.0 your 3 blocks */
pairOut('#c6a','#c6b',31.87);
travel(31.9,7,{dur:.4,z:1.0});
blob(7,31.94);
say('#c7a',32.12);
popIn('#t7',32.2,null);
say('#c7b',33.15);
unsay('#c7b',34.9);
say('#c7c',34.93);
blkIn('#b7a',34.93);blkIn('#b7b',35.6);blkIn('#b7c',36.2);
look(31.95,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 37.0–42.2 alarm */
pairOut('#c7a','#c7c',37.0);
travel(37.03,8,{dur:.4,z:1.0});
blob(8,37.07);
say('#c8a',37.25);
fly('#ph8',37.35,{from:{x:0,y:300,rotate:-8,scale:.5},float:false,snd:'whoosh'});
say('#c8b',39.03);
tl.fromTo('#rw8',{opacity:0,scale:.7},{opacity:1,scale:1.1,duration:.3,yoyo:true,repeat:5,immediateRender:false},39.1);
tl.to('#ph8',{rotation:6,duration:.06,yoyo:true,repeat:15},39.1);sfx('ding',39.1,.7);sfx('ding',39.5,.7);
unsay('#c8b',40.62);
say('#c8c',40.65);
look(37.1,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 42.2–46.04 CTA */
pairOut('#c8a','#c8c',42.2);
tl.to('#badge',{opacity:0,y:-60,duration:.3},42.2);
look(42.2,...L(7,700,500),.3,.9,'power3.inOut');sfx('whooshbig',42.2,1);
tl.to('#hudShade',{opacity:1,duration:.5},42.25);
say('#h1',42.47);
blob(9,42.55);
fly('#logo9',42.75,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(42.85,...L(9,540,820),.8,1.1,'power3.inOut');
say('#h2',43.77,{st:.07});shake(44.5,10,.3);sfx('impact',44.55,.8);
breath(44.6,45.98,.74);
tl.to({},{duration:.01},DUR-.01);
