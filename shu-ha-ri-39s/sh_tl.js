tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
{const w=$('#fp3');for(let i=0;i<8;i++){const d=document.createElement('div');d.className='ft f3';d.style.left=(80+i*80)+'px';d.style.top=(i%2?20:70)+'px';w.appendChild(d);}}

/* S1 0–5.4 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#st1',{opacity:0,scale:2.4,rotate:-8},{opacity:1,scale:1,rotate:0,duration:.28,ease:'power4.in',immediateRender:false},0);
blurTween(tl,'#st1',0,30,0,.3,VERT);
sfx('boom',0.27,1);shake(0.3,24,.5);blob(1,0.3);
tl.fromTo('#flash',{opacity:0},{opacity:.45,duration:.04,immediateRender:false},0.28);tl.to('#flash',{opacity:0,duration:.35},0.32);
say('#c1a',0.12);
tl.fromTo('#k1',{opacity:0,y:-200},{opacity:1,y:280,duration:.5,ease:'bounce.out',immediateRender:false},0.6);sfx('boing',0.9,.5);
look(0.3,...L(1,540,900),1.0,1.2,'power2.inOut');
badgeIn(2.2);
say('#c1b',3.45);
tl.to('#k1',{x:-260,y:600,rotate:-90,opacity:0,duration:.7,ease:'power2.in'},3.7);sfx('whoosh',3.7,.6);sfx('impact',4.35,.6);

/* S2 5.4–10.92 守破離 */
pairOut('#c1a','#c1b',5.4);
travel(5.43,2,{dur:.4,z:1.0});
blob(2,5.47);
say('#c2a',5.6);
tl.fromTo('#kj2',{opacity:0,scale:1.6},{opacity:1,scale:1,duration:.35,ease:'power3.out',immediateRender:false},5.7);sfx('gong',5.75,.6);
tl.fromTo('#pr2',{opacity:0,y:20},{opacity:1,y:0,duration:.3,immediateRender:false},6.5);
say('#c2b',7.45);sfx('brush',7.5,.5);
look(5.5,...L(2,540,920),.95,.5,'power2.inOut');

/* S3 10.92–16.19 Shu */
pairOut('#c2a','#c2b',10.92);
travel(10.95,3,{dur:.4,z:1.0});
blob(3,10.99);
say('#c3a',11.17);
tl.fromTo('#kj3',{opacity:0,scale:1.6},{opacity:1,scale:1,duration:.3,ease:'power3.out',immediateRender:false},11.25);sfx('impact',11.4,.6);
$$('.f3').forEach((el,i)=>tl.fromTo(el,{opacity:0},{opacity:1,duration:.15,immediateRender:false},11.6+i*.06));
say('#c3b',12.16);
tl.fromTo('#k3',{opacity:0},{opacity:1,duration:.2,immediateRender:false},12.3);
for(let i=0;i<8;i++){tl.to('#k3',{x:80+i*80-70,duration:.32,ease:'power1.inOut'},12.5+i*.4);sfx('tick',12.7+i*.4,.4);}
unsay('#c3b',13.83);
say('#c3c',13.86);
look(11.0,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 16.19–20.45 Ha */
pairOut('#c3a','#c3c',16.19);
travel(16.22,4,{dur:.4,z:1.0});
blob(4,16.26);
say('#c4a',16.44);
tl.fromTo('#kj4',{opacity:0,scale:1.6},{opacity:1,scale:1,duration:.3,ease:'power3.out',immediateRender:false},16.5);sfx('slash',16.6,.8);
tl.set('#pa4',{opacity:1},17.4);draw('#pa4',17.4,1.4);sfx('swoosh',17.6,.6);
say('#c4b',17.35);
look(16.3,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 20.45–24.14 Ri */
pairOut('#c4a','#c4b',20.45);
travel(20.48,5,{dur:.4,z:1.0});
blob(5,20.52);
say('#c5a',20.7);
tl.fromTo('#kj5',{opacity:0,scale:1.6},{opacity:1,scale:1,duration:.3,ease:'power3.out',immediateRender:false},20.75);sfx('gong',20.8,.5);
say('#c5b',21.67);
tl.set('#pa5',{opacity:1},21.8);draw('#pa5',21.8,1.5);sfx('riser',21.8,.4);sfx('ding',23.3,.6);
look(20.55,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 24.14–29.63 trap */
pairOut('#c5a','#c5b',24.14);
travel(24.17,6,{dur:.4,z:1.0});
blob(6,24.21);
say('#c6a',24.39);
popIn('#sn6',24.5,'pop',.5);tl.to('#sn6',{x:40,duration:3,ease:'none'},24.8);
say('#c6b',25.33);
popIn('#ex6',26.0,'pop',.5);
unsay('#c6b',27.64);
say('#c6c',27.67);
tl.fromTo('#k6',{opacity:0,x:-200},{opacity:1,x:0,duration:.4,immediateRender:false},27.8);
tl.to('#k6',{x:150,opacity:0,duration:.4,ease:'power2.in'},28.5);sfx('whoosh',28.5,.6);sfx('click',28.95,.6);
look(24.25,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 29.63–32.95 can't break */
pairOut('#c6a','#c6c',29.63);
travel(29.66,7,{dur:.4,z:1.0});
blob(7,29.7);
say('#c7a',29.88);
fly('#bk7',30.0,{from:{x:0,y:300,rotate:-8,scale:.5},amp:6,snd:'page'});
say('#c7b',31.2);sfx('impact',31.3,.7);
look(29.75,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 32.95–38.7 one teacher */
pairOut('#c7a','#c7b',32.95);
travel(32.98,8,{dur:.4,z:1.0});
blob(8,33.02);
say('#c8a',33.2);
tl.fromTo('#t8',{opacity:0,y:50},{opacity:1,y:0,duration:.35,ease:'back.out(2)',immediateRender:false},34.3);sfx('pop',34.3,.5);
tl.fromTo('#s8',{opacity:0,y:50},{opacity:1,y:0,duration:.35,ease:'back.out(2)',immediateRender:false},34.5);
say('#c8b',34.29);
popIn('#pg8',35.2,'page',.5);
unsay('#c8b',36.25);
say('#c8c',36.3);
popIn('#ex8',36.6,'ding',.6);
look(33.05,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 38.7–40.5 later */
pairOut('#c8a','#c8c',38.7);
travel(38.73,9,{dur:.35,z:1.0});
blob(9,38.77);
say('#c9a',38.95);
popIn('#cl9',39.0,'tick2',.6);tl.to('#hn9',{rotation:360,svgOrigin:'150 150',duration:1.3,ease:'power1.inOut'},39.2);
look(38.8,...L(9,540,920),.95,.4,'power2.inOut');

/* S10 40.5–44.32 CTA */
unsay('#c9a',40.5);
tl.to('#badge',{opacity:0,y:-60,duration:.3},40.5);
look(40.5,...L(8,700,500),.3,.9,'power3.inOut');sfx('whooshbig',40.5,1);
tl.to('#hudShade',{opacity:1,duration:.5},40.55);
say('#h1',40.75);
blob(10,40.85);
fly('#logo10',41.05,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(41.15,...L(10,540,820),.8,1.1,'power3.inOut');
say('#h2',42.05,{st:.07});shake(42.8,10,.3);sfx('impact',42.85,.8);
breath(42.9,44.25,.74);
tl.to({},{duration:.01},DUR-.01);
