tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
{const w=$('#pt3');for(let i=0;i<14;i++){const d=document.createElement('div');d.className='petal p3';d.style.left=(60+((i*151)%680))+'px';d.style.top=((i*37)%120)+'px';w.appendChild(d);}}

/* S1 0–4.3 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
popIn('#sn1',0,null);
tl.fromTo('#kt1',{opacity:0,x:-700,rotate:-6},{opacity:1,x:0,rotate:0,duration:.3,ease:'power4.in',immediateRender:false},0);
sfx('slash',0.2,1);sfx('boom',0.3,1);shake(0.32,24,.5);blob(1,0.3);
tl.fromTo('#flash',{opacity:0},{opacity:.45,duration:.04,immediateRender:false},0.3);tl.to('#flash',{opacity:0,duration:.35},0.34);
say('#c1a',0.12);
say('#c1b',1.6);
tl.to('#sn1',{y:-40,duration:2.5,ease:'power1.out'},0.6);
look(0.3,...L(1,540,900),1.0,1.2,'power2.inOut');
badgeIn(2.2);
pairOut('#c1a','#c1b',2.76);
say('#c1c',2.78);
tl.to('#kt1',{rotate:-4,y:-10,duration:.3,yoyo:true,repeat:1},2.9);sfx('ding',2.95,.6);

/* S2 4.3–11.1 Hagakure */
unsay('#c1c',4.3);
travel(4.33,2,{dur:.4,z:1.0});
blob(2,4.37);
say('#c2a',4.46);
tl.fromTo('#kj2',{opacity:0,scale:1.6},{opacity:1,scale:1,duration:.35,ease:'power3.out',immediateRender:false},4.55);sfx('gong',4.6,.6);
popIn('#lf2',5.0,'swish',.4);tl.to('#lf2',{rotation:15,duration:1.5,yoyo:true,repeat:3,ease:'sine.inOut'},5.3);
say('#c2b',5.91);
pairOut('#c2a','#c2b',7.58);
say('#c2c',7.6);
tl.fromTo('#pr2',{opacity:0,y:20},{opacity:1,y:0,duration:.3,immediateRender:false},9.5);sfx('brush',9.5,.5);
say('#c2d',9.48);
look(4.4,...L(2,540,920),.95,.5,'power2.inOut');

/* S3 11.1–17.07 each morning */
pairOut('#c2c','#c2d',11.1);
travel(11.13,3,{dur:.4,z:1.0});
blob(3,11.17);
say('#c3a',11.35);
tl.fromTo('#ms3',{opacity:0,y:80},{opacity:1,y:0,duration:.8,ease:'power2.out',immediateRender:false},11.4);sfx('riser',11.4,.3);
popIn('#sm3',11.7,'pop',.5);
say('#c3b',12.9);
$$('.p3').forEach((el,i)=>{const at=13.0+i*.12;tl.fromTo(el,{opacity:0,y:0,x:0,rotate:0},{opacity:1,y:520+(i%4)*40,x:((i%5)-2)*50,rotate:360,duration:2.6,ease:'none',immediateRender:false},at);tl.to(el,{opacity:0,duration:.4},at+2.4);});
sfx('swish',13.0,.4);
pairOut('#c3a','#c3b',14.6);
say('#c3c',14.64);
say('#c3d',15.55);
tl.to('#ms3',{y:-60,scale:1.15,duration:1.2,ease:'power2.out'},15.6);sfx('ding',15.7,.6);
look(11.2,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 17.07–20.83 freedom */
pairOut('#c3c','#c3d',17.07);
travel(17.1,4,{dur:.4,z:1.0});
blob(4,17.14);
say('#c4a',17.32);
popIn('#ch4',17.5,'pop',.5);
say('#c4b',19.45);
tl.to('#ch4',{scaleX:1.08,duration:.15},19.5);sfx('impact',19.6,.8);shake(19.62,14,.3);
fly('#bd4',19.65,{from:{x:0,y:200,rotate:0,scale:.3},amp:14,snd:'whoosh'});
tl.to('#bd4',{y:-120,duration:1.1,ease:'power1.out'},19.95);
look(17.15,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 20.83–24.36 dark? research */
pairOut('#c4a','#c4b',20.83);
travel(20.86,5,{dur:.4,z:1.0});
blob(5,20.9);
say('#c5a',21.08);
popIn('#cd5',21.15,'boom',.4);
say('#c5b',22.06);
fly('#fl5',22.15,{from:{x:300,y:0,rotate:15,scale:.5},amp:8,snd:'blip'});
tl.to('#cd5',{opacity:.25,duration:.5},22.4);
look(20.9,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 24.36–30.84 2011 study */
pairOut('#c5a','#c5b',24.36);
travel(24.39,6,{dur:.4,z:1.0});
blob(6,24.43);
say('#c6a',24.61);
popIn('#y6',24.7,'impact',.7);
say('#c6b',26.05);
tl.fromTo('#k6',{opacity:0,y:50},{opacity:1,y:0,duration:.35,ease:'back.out(2)',immediateRender:false},26.1);
popIn('#hb6',26.6,'blip',.5);
unsay('#c6b',28.6);
say('#c6c',28.63);
tl.fromTo('#gb6',{opacity:0,scaleY:0},{opacity:1,scaleY:1,duration:.7,ease:'back.out(1.5)',immediateRender:false},28.7);sfx('riser',28.7,.5);sfx('impact',29.4,.7);
tl.fromTo('#gl6',{opacity:0},{opacity:1,duration:.3,immediateRender:false},28.8);
look(24.45,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 30.84–34.7 abstract: no change */
pairOut('#c6a','#c6c',30.84);
travel(30.87,7,{dur:.4,z:1.0});
blob(7,30.91);
say('#c7a',31.09);
tl.fromTo('#va7',{opacity:0,scaleY:0},{opacity:1,scaleY:1,duration:.5,immediateRender:false},31.2);tl.fromTo('#la7',{opacity:0},{opacity:1,duration:.3,immediateRender:false},31.25);sfx('pop',31.2,.5);
tl.fromTo('#ab7',{opacity:0,scaleY:0},{opacity:1,scaleY:1,duration:.5,immediateRender:false},32.2);tl.fromTo('#lb7',{opacity:0},{opacity:1,duration:.3,immediateRender:false},32.25);sfx('pop',32.2,.5);
say('#c7b',33.54,{dur:.3});sfx('impact',33.6,.8);shake(33.62,12,.3);
tl.to('#ab7',{x:10,duration:.06,yoyo:true,repeat:5},33.6);
look(30.95,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 34.7–37.91 end of year */
pairOut('#c7a','#c7b',34.7);
travel(34.73,8,{dur:.4,z:1.0});
blob(8,34.77);
say('#c8a',34.95);
fly('#cl8',35.0,{from:{x:0,y:300,rotate:-10,scale:.5},amp:8,snd:'page'});
say('#c8b',35.98);sfx('ding',36.1,.6);
look(34.8,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 37.91–44.09 the question */
pairOut('#c8a','#c8b',37.91);
travel(37.94,9,{dur:.4,z:1.0});
blob(9,37.98);
say('#c9a',38.16);
popIn('#qm9',38.2,'boing',.6);
say('#c9b',39.15);
tl.to('#qm9',{opacity:0,scale:.5,duration:.3},40.6);
fly('#ls9',40.7,{from:{x:0,y:300,rotate:0,scale:.5},float:false,snd:'page'});
pairOut('#c9a','#c9b',42.45);
say('#c9c',42.47);
popIn('#ck9',42.8,'ding',.8);
look(38.0,...L(9,540,920),.95,.5,'power2.inOut');

/* S10 44.09–47.91 CTA */
unsay('#c9c',44.09);
tl.to('#badge',{opacity:0,y:-60,duration:.3},44.09);
look(44.09,...L(8,700,500),.3,.9,'power3.inOut');sfx('whooshbig',44.09,1);
tl.to('#hudShade',{opacity:1,duration:.5},44.14);
say('#h1',44.34);
blob(10,44.45);
fly('#logo10',44.65,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(44.75,...L(10,540,820),.8,1.1,'power3.inOut');
say('#h2',45.64,{st:.07});shake(46.4,10,.3);sfx('impact',46.45,.8);
breath(46.5,47.85,.74);
tl.to({},{duration:.01},DUR-.01);
