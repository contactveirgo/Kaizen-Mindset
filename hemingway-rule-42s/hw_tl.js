tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const stampIn=(sel,at,rot=-10)=>{tl.fromTo(sel,{opacity:0,scale:2.6,rotate:rot-15},{opacity:1,scale:1,rotate:rot,duration:.22,ease:'power4.in',immediateRender:false},at);sfx('impact',at+.22,1);shake(at+.24,20,.4);};
{const w=$('#cal4');for(let i=0;i<14;i++){const d=document.createElement('div');d.className='dy c4';d.style.left=((i%7)*105)+'px';d.style.top=(Math.floor(i/7)*130)+'px';d.textContent='✓';w.appendChild(d);}}

/* S1 0–4.3 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#tw1',{opacity:0,scale:2.4,rotate:-8},{opacity:1,scale:1,rotate:0,duration:.28,ease:'power4.in',immediateRender:false},0);
blurTween(tl,'#tw1',0,30,0,.3,VERT);
sfx('boom',0.27,1);shake(0.3,24,.5);blob(1,0.3);
tl.fromTo('#flash',{opacity:0},{opacity:.45,duration:.04,immediateRender:false},0.28);tl.to('#flash',{opacity:0,duration:.35},0.32);
tl.fromTo('#pg1',{opacity:0,y:200},{opacity:1,y:0,duration:.6,ease:'power2.out',immediateRender:false},0.35);
for(let i=0;i<8;i++)sfx('click',0.5+i*.12,.5);
say('#c1a',0.12);
say('#c1b',1.6);
sfx('ding',2.0,.6);
look(0.3,...L(1,540,900),1.0,1.2,'power2.inOut');
badgeIn(2.2);
stampIn('#op1',3.16,-8);

/* S2 4.3–9.83 Esquire */
pairOut('#c1a','#c1b',4.3);
travel(4.33,2,{dur:.4,z:1.0});
blob(2,4.37);
say('#c2a',4.47);
fly('#mg2',4.6,{from:{x:-300,y:0,rotate:-15,scale:.5},amp:10,snd:'page'});
say('#c2b',7.03);
popIn('#mv2',7.4,'ding',.6);
look(4.4,...L(2,540,920),.95,.5,'power2.inOut');

/* S3 9.83–13.55 quote */
pairOut('#c2a','#c2b',9.83);
travel(9.86,3,{dur:.4,z:1.0});
blob(3,9.9);
popIn('#q3',10.0,'pop',.6);
say('#c3a',10.08);
tl.fromTo('#q3a',{opacity:0,y:30},{opacity:1,y:0,duration:.3,immediateRender:false},10.2);
tl.fromTo('#q3b',{opacity:0,scale:1.6},{opacity:1,scale:1,duration:.3,ease:'back.out(2)',immediateRender:false},10.8);sfx('impact',10.9,.6);
say('#c3b',11.47);
tl.fromTo('#q3c',{opacity:0},{opacity:1,duration:.4,immediateRender:false},12.0);sfx('brush',12.0,.5);
look(9.95,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 13.55–16.6 never stuck */
pairOut('#c3a','#c3b',13.55);
travel(13.58,4,{dur:.4,z:1.0});
blob(4,13.62);
say('#c4a',13.8);
$$('.c4').forEach((el,i)=>{const at=13.9+i*.08;tl.fromTo(el,{opacity:0,y:30},{opacity:1,y:0,duration:.2,ease:'back.out(2)',immediateRender:false},at);tl.to(el,{backgroundColor:'#3FAF6A',color:'#F6F1E7',duration:.12},at+.12);if(i%2==0)sfx('tick',at,.4);});
say('#c4b',15.21);
popIn('#ns4',15.3,'impact',.8);
look(13.65,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 16.6–22.7 the trap */
pairOut('#c4a','#c4b',16.6);
travel(16.63,5,{dur:.4,z:1.0});
blob(5,16.67);
say('#c5a',16.84);
popIn('#bt5',17.0,'pop',.6);
say('#c5b',18.31);
tl.to('#bf5',{scaleY:.03,backgroundColor:'#FF3B30',duration:1.4,ease:'power1.in'},18.4);sfx('riser',18.4,.4);sfx('crumble',19.7,.5);
unsay('#c5b',20.11);
say('#c5c',20.14);
fly('#bp5',20.2,{from:{x:300,y:0,rotate:10,scale:.5},float:false,snd:'page'});
tl.to('#bp5 rect:nth-child(2)',{opacity:0,duration:.01,yoyo:true,repeat:5,repeatDelay:.25},20.6);
look(16.7,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 22.7–28.2 juice left */
pairOut('#c5a','#c5c',22.7);
travel(22.73,6,{dur:.4,z:1.0});
blob(6,22.77);
say('#c6a',22.95);
popIn('#bt6',23.1,'ding',.6);
say('#c6b',24.97);
fly('#sr6',25.1,{from:{x:0,y:200,rotate:0,scale:.5},amp:6,snd:'riser'});
tl.fromTo('#ar6',{opacity:0,x:-100},{opacity:1,x:0,duration:.4,ease:'power2.out',immediateRender:false},26.3);sfx('whoosh',26.3,.6);
look(22.8,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 28.2–34.6 Zeigarnik */
pairOut('#c6a','#c6b',28.2);
travel(28.23,7,{dur:.4,z:1.0});
blob(7,28.27);
say('#c7a',28.46);
popIn('#br7',28.6,'pop',.6);
popIn('#lp7',29.4,'boing',.5);tl.to('#lp7',{rotation:360,duration:5,ease:'none'},29.7);
say('#c7b',30.69);
popIn('#zg7',30.9,'ding',.5);
pairOut('#c7a','#c7b',32.18);
say('#c7c',32.21);
say('#c7d',33.0);
tl.to('#br7',{scale:1.06,duration:.25,yoyo:true,repeat:3},33.0);
look(28.3,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 34.6–40.1 try it */
pairOut('#c7c','#c7d',34.6);
travel(34.63,8,{dur:.4,z:1.0});
blob(8,34.67);
say('#c8a',34.89);
popIn('#pb8',35.0,null);
say('#c8b',35.95);
tl.to('#pf8',{scaleX:.7,duration:1.2,ease:'power2.out'},36.1);sfx('riser',36.1,.4);
tl.set('#pc8',{opacity:1},36.1);count('#pc8',36.1,1.2,v=>Math.round(70*v)+'%');sfx('impact',37.3,.6);
unsay('#c8b',38.25);
say('#c8c',38.28);
fly('#nt8',38.4,{from:{x:-200,y:200,rotate:-20,scale:.5},amp:6,snd:'page'});
look(34.7,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 40.1–44.3 pick up */
pairOut('#c8a','#c8c',40.1);
travel(40.13,9,{dur:.4,z:1.0});
blob(9,40.17);
say('#c9a',40.35);
popIn('#pb9',40.5,'pop',.5);
tl.fromTo('#k9',{opacity:0,y:-60},{opacity:1,y:0,duration:.35,ease:'bounce.out',immediateRender:false},41.0);
say('#c9b',42.33);
tl.to('#pf9',{scaleX:1,duration:1.2,ease:'power2.inOut'},42.5);sfx('riser',42.5,.4);sfx('ding',43.7,.7);
look(40.2,...L(9,540,920),.95,.5,'power2.inOut');

/* S10 44.3–48.14 CTA */
pairOut('#c9a','#c9b',44.3);
tl.to('#badge',{opacity:0,y:-60,duration:.3},44.3);
look(44.3,...L(8,700,500),.3,.9,'power3.inOut');sfx('whooshbig',44.3,1);
tl.to('#hudShade',{opacity:1,duration:.5},44.35);
say('#h1',44.53);
blob(10,44.65);
fly('#logo10',44.85,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(44.95,...L(10,540,820),.8,1.1,'power3.inOut');
say('#h2',45.81,{st:.07});shake(46.6,10,.3);sfx('impact',46.65,.8);
breath(46.7,48.08,.74);
tl.to({},{duration:.01},DUR-.01);
