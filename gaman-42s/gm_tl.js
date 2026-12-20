tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(2)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const riseIn=(sel,at,snd='swish',g=.5)=>{tl.fromTo(sel,{opacity:0,y:60},{opacity:1,y:0,duration:.45,ease:'power2.out',immediateRender:false},at);if(snd)sfx(snd,at,g);};
{const w=$('#bk2');for(let i=0;i<8;i++){const d=document.createElement('div');d.className='bk b2';d.style.left=((i%4)*195)+'px';d.style.top=(Math.floor(i/4)*110)+'px';w.appendChild(d);}}

/* S1 0–5.46 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#fn1',{opacity:0,scale:1.6},{opacity:1,scale:1,duration:.3,ease:'power4.in',immediateRender:false},0);
sfx('boom',0.28,.8);shake(0.3,16,.4);blob(1,0.3);
say('#c1a',0.12);
say('#c1b',1.62);
tl.fromTo('#bd1',{opacity:0,scale:.4,y:40},{opacity:1,scale:1,y:0,duration:.6,ease:'back.out(1.6)',immediateRender:false},1.7);sfx('ding',1.75,.6);
tl.to('#fn1',{opacity:.35,duration:.6},1.8);
look(0.3,...L(1,540,880),1.0,1.2,'power2.inOut');
badgeIn(2.4);
unsay('#c1b',3.7);
say('#c1c',3.73);
riseIn('#kj1',3.8,'brush',.7);

/* S2 5.46–12.83 1942, 120,000 */
pairOut('#c1a','#c1c',5.46);
travel(5.49,2,{dur:.4,z:1.0});
blob(2,5.53);
say('#c2a',5.69);
riseIn('#y2',5.75,'impact',.5);
tl.fromTo('.b2',{opacity:0,y:40},{opacity:1,y:0,duration:.3,stagger:.12,ease:'power2.out',immediateRender:false},6.1);
for(let i=0;i<4;i++)sfx('tick',6.1+i*.24,.4);
say('#c2b',7.13);
tl.set('#n2',{opacity:1},7.2);count('#n2',7.2,1.6,v=>(Math.round(120*v))+(v>=1?',000':''));sfx('riser',7.2,.4);sfx('impact',8.8,.6);
look(5.56,...L(2,540,900),.95,.5,'power2.inOut');

/* S3 12.83–17.67 citizens, suitcase */
pairOut('#c2a','#c2b',12.83);
travel(12.86,3,{dur:.4,z:1.0});
blob(3,12.9);
say('#c3a',13.08);
riseIn('#fl3',13.2,'swish',.5);
tl.to('#fl3',{skewY:4,duration:.5,yoyo:true,repeat:3,ease:'sine.inOut'},13.7);
say('#c3b',15.34);
riseIn('#sc3',15.4,'page',.5);
look(12.95,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 17.67–24.1 scrap to beauty */
pairOut('#c3a','#c3b',17.67);
travel(17.7,4,{dur:.4,z:1.0});
blob(4,17.74);
say('#c4a',17.92);
riseIn('#cr4',18.0,'page',.5);riseIn('#sh4',19.0,'click',.5);
say('#c4b',20.94);
popIn('#bd4',21.0,'brush',.6);popIn('#ch4',21.6,'click',.5);
unsay('#c4b',22.22);
say('#c4c',22.26);
popIn('#br4',22.3,'ding',.6);
tl.to(['#cr4','#sh4'],{opacity:.35,duration:.4},22.8);
look(17.78,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 24.1–28.06 gaman */
pairOut('#c4a','#c4c',24.1);
travel(24.13,5,{dur:.4,z:1.0});
blob(5,24.17);
say('#c5a',24.35);
tl.fromTo('#kj5',{opacity:0,scale:1.3},{opacity:1,scale:1,duration:.5,ease:'power3.out',immediateRender:false},24.4);sfx('brush',24.4,.8);sfx('gong',24.6,.5);
say('#c5b',26.31);
riseIn('#gm5',26.35,'swish',.4);
look(24.2,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 28.06–32.83 small things */
pairOut('#c5a','#c5b',28.06);
travel(28.09,6,{dur:.4,z:1.0});
blob(6,28.13);
say('#c6a',28.34);
riseIn('#s6a',28.4,'click',.5);
say('#c6b',29.22);
riseIn('#s6b',29.3,'click',.5);
unsay('#c6b',30.78);
say('#c6c',30.81);
riseIn('#s6c',30.9,'ding',.6);
tl.to(['#s6a','#s6b'],{opacity:.4,duration:.3},31.2);
look(28.18,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 32.83–38.76 Smithsonian */
pairOut('#c6a','#c6c',32.83);
travel(32.86,7,{dur:.4,z:1.0});
blob(7,32.9);
say('#c7a',33.08);
riseIn('#yr7',33.1,'impact',.4);
riseIn('#ms7',33.3,'whoosh',.5);
say('#c7b',34.37);
popIn('#fr7',34.5,'page',.5);
unsay('#c7b',36.26);
say('#c7c',36.29);
tl.to('#fr7',{scale:1.08,duration:.6,ease:'sine.inOut',yoyo:true,repeat:1},36.4);sfx('ding',36.4,.5);
look(32.95,...L(7,540,940),.95,.5,'power2.inOut');

/* S8 38.76–44.42 your hard stretch */
pairOut('#c7a','#c7c',38.76);
travel(38.79,8,{dur:.4,z:1.0});
blob(8,38.83);
say('#c8a',39.01);
tl.fromTo('#rd8',{opacity:0,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0 0% 0 0)',duration:.8,immediateRender:false},39.05);sfx('swoosh',39.05,.5);
riseIn('#k8',39.4,'pop',.4);
tl.to('#k8',{x:120,y:-180,duration:2.4,ease:'none'},39.9);
say('#c8b',40.76);
unsay('#c8b',42.37);
say('#c8c',42.4);
popIn('#bd8',42.5,'ding',.6);
look(38.88,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 44.42–48.26 CTA */
pairOut('#c8a','#c8c',44.42);
tl.to('#badge',{opacity:0,y:-60,duration:.3},44.42);
look(44.42,...L(8,700,500),.3,.9,'power3.inOut');sfx('whooshbig',44.42,1);
tl.to('#hudShade',{opacity:1,duration:.5},44.47);
say('#h1',44.7);
blob(9,44.78);
fly('#logo9',44.98,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(45.08,...L(9,540,820),.8,1.1,'power3.inOut');
say('#h2',45.98,{st:.07});shake(46.7,10,.3);sfx('impact',46.75,.8);
breath(46.8,48.2,.74);
tl.to({},{duration:.01},DUR-.01);
