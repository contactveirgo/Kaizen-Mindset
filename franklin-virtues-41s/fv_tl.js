tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const DOTS=[[1,0],[3,1],[0,2],[2,2],[5,2],[4,3],[1,4],[6,5],[2,6],[5,6]];
{const w=$('#dt4');DOTS.forEach(([c,r])=>{const d=document.createElement('div');d.className='bd d4';d.style.left=(225+60*c-15)+'px';d.style.top=(172+55*r-15)+'px';w.appendChild(d);});}
{const w=$('#dd8');for(let i=0;i<6;i++){const d=document.createElement('div');d.className='bd d8';d.style.background='#F6F1E7';d.style.left=(40+i*62)+'px';d.style.top='20px';w.appendChild(d);}}

/* S1 0–4.25 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#rs1',{opacity:0,scale:2.4,rotate:-8},{opacity:1,scale:1,rotate:-4,duration:.28,ease:'power4.in',immediateRender:false},0);
blurTween(tl,'#rs1',0,30,0,.3,VERT);
sfx('boom',0.27,1);shake(0.3,24,.5);blob(1,0.3);
tl.fromTo('#flash',{opacity:0},{opacity:.45,duration:.04,immediateRender:false},0.28);tl.to('#flash',{opacity:0,duration:.35},0.32);
say('#c1a',0.12);
say('#c1b',1.4);
popIn('#x1',1.7,'slash',1);shake(1.75,16,.3);
look(0.3,...L(1,540,900),1.0,1.2,'power2.inOut');
badgeIn(2.2);
tl.to(['#rs1','#x1'],{x:-500,rotate:-30,opacity:0,duration:.4,ease:'power2.in'},2.6);sfx('whoosh',2.6,.6);
fly('#bf1',2.8,{from:{x:400,y:0,rotate:10,scale:.5},amp:8,snd:'pop'});
pairOut('#c1a','#c1b',2.74);
say('#c1c',2.76);

/* S2 4.25–11.93 13 virtues */
unsay('#c1c',4.25);
travel(4.28,2,{dur:.4,z:1.0});
blob(2,4.32);
say('#c2a',4.46);
tl.set('#n2',{opacity:1},4.6);count('#n2',4.6,1.0,v=>Math.round(13*v));sfx('riser',4.6,.4);sfx('impact',5.6,.7);
say('#c2b',7.34);
popIn('#v2a',7.34,'pop',.5);popIn('#v2b',8.13,'pop',.5);popIn('#v2c',9.2,'pop',.5);popIn('#v2d',10.15,'pop',.5);popIn('#v2e',10.9,'ding',.6);
look(4.35,...L(2,540,920),.95,.5,'power2.inOut');

/* S3 11.93–17.2 little book */
pairOut('#c2a','#c2b',11.93);
travel(11.96,3,{dur:.4,z:1.0});
blob(3,12.0);
say('#c3a',12.18);
fly('#bk3',12.3,{from:{x:0,y:300,rotate:-8,scale:.5},float:false,snd:'page'});
say('#c3b',13.39);sfx('page',13.5,.5);
unsay('#c3b',14.96);
say('#c3c',14.99);
tl.to('#bk3',{scale:1.05,duration:.3,yoyo:true,repeat:1},15.1);sfx('tick2',15.1,.5);
look(12.05,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 17.2–20.13 black dots */
pairOut('#c3a','#c3c',17.2);
travel(17.23,4,{dur:.4,z:1.0});
blob(4,17.27);
popIn('#bk4',17.3,null);
say('#c4a',17.45);
popIn('#mn4',17.6,'blip',.5);
say('#c4b',18.18);
$$('.d4').forEach((el,i)=>{const at=18.4+i*.13;tl.fromTo(el,{opacity:0,scale:2.5},{opacity:1,scale:1,duration:.15,ease:'power3.in',immediateRender:false},at);sfx('tick',at+.15,.5);});
look(17.3,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 20.13–24.99 one virtue a week */
pairOut('#c4a','#c4b',20.13);
travel(20.16,5,{dur:.4,z:1.0});
blob(5,20.2);
say('#c5a',20.38);
tl.fromTo('#sp5',{opacity:0},{opacity:1,duration:.4,immediateRender:false},20.9);sfx('whooshbig',20.9,.5);
popIn('#w5',21.0,'ding',.7);
say('#c5b',23.1);
['#o5a','#o5b','#o5c'].forEach((s,i)=>popIn(s,23.2+i*.25,'blip',.4));
look(20.25,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 24.99–28.76 cycles */
pairOut('#c5a','#c5b',24.99);
travel(25.02,6,{dur:.4,z:1.0});
blob(6,25.06);
say('#c6a',25.24);
tl.set('#rg6',{opacity:1},25.3);draw('#rg6',25.3,1.0);sfx('riser',25.3,.4);
popIn('#w6',25.6,'pop',.6);
tl.to('#rg6',{rotation:360*2,duration:2.6,ease:'power1.inOut'},26.4);
say('#c6b',27.26);
popIn('#x6',27.4,'impact',.8);shake(27.45,12,.3);
look(25.1,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 28.76–34.2 better and happier */
pairOut('#c6a','#c6b',28.76);
travel(28.79,7,{dur:.4,z:1.0});
blob(7,28.83);
say('#c7a',29.01);
popIn('#q7',29.1,'pop',.5);
say('#c7b',30.82);
tl.fromTo('#q7a',{opacity:0,y:30},{opacity:1,y:0,duration:.3,immediateRender:false},31.0);
tl.fromTo('#q7b',{opacity:0,scale:1.6},{opacity:1,scale:1,duration:.3,ease:'back.out(2)',immediateRender:false},31.6);sfx('impact',31.7,.6);
tl.fromTo('#q7c',{opacity:0},{opacity:1,duration:.4,immediateRender:false},32.3);sfx('brush',32.3,.5);
look(28.85,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 34.2–40.97 your 2027 */
pairOut('#c7a','#c7b',34.2);
travel(34.23,8,{dur:.4,z:1.0});
blob(8,34.27);
say('#c8a',34.46);
popIn('#y8',34.55,'impact',.6);
popIn('#ls8',35.0,'page',.5);
tl.to('#ls8',{opacity:0,scale:.6,rotate:-15,duration:.35,ease:'power2.in'},36.4);sfx('crumble',36.4,.5);
say('#c8b',37.46);
popIn('#oh8',37.6,'ding',.7);
pairOut('#c8a','#c8b',39.18);
say('#c8c',39.21);
$$('.d8').forEach((el,i)=>{const at=39.4+i*.15;tl.fromTo(el,{opacity:0,scale:2},{opacity:1,scale:1,duration:.15,immediateRender:false},at);sfx('tick',at,.4);});
look(34.3,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 40.97–43.21 switch */
unsay('#c8c',40.97);
travel(41.0,9,{dur:.4,z:1.0});
blob(9,41.04);
say('#c9a',41.23);
popIn('#a9',41.3,'pop',.5);
tl.to('#a9',{rotationX:90,duration:.2,ease:'power2.in'},42.0);
tl.fromTo('#b9',{opacity:0,rotationX:-90},{opacity:1,rotationX:0,duration:.25,ease:'back.out(2)',immediateRender:false},42.2);sfx('swish',42.0,.6);sfx('ding',42.3,.6);
look(41.05,...L(9,540,920),.95,.5,'power2.inOut');

/* S10 43.21–47.08 CTA */
unsay('#c9a',43.21);
tl.to('#badge',{opacity:0,y:-60,duration:.3},43.21);
look(43.21,...L(8,700,500),.3,.9,'power3.inOut');sfx('whooshbig',43.21,1);
tl.to('#hudShade',{opacity:1,duration:.5},43.26);
say('#h1',43.47);
blob(10,43.6);
fly('#logo10',43.8,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(43.9,...L(10,540,820),.8,1.1,'power3.inOut');
say('#h2',44.75,{st:.07});shake(45.5,10,.3);sfx('impact',45.55,.8);
breath(45.6,47.0,.74);
tl.to({},{duration:.01},DUR-.01);
