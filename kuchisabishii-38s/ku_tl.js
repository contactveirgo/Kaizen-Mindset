tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const pops=(sel,at,st=.12,snd='pop',g=.45)=>{$$(sel).forEach((el,i)=>popIn(el,at+i*st,snd,g));};
const stampIn=(sel,at,rot=-10)=>{tl.fromTo(sel,{opacity:0,scale:2.6,rotate:rot-15},{opacity:1,scale:1,rotate:rot,duration:.22,ease:'power4.in',immediateRender:false},at);sfx('impact',at+.22,1);shake(at+.24,20,.4);};
{const w=$('#mmw5'),C2=['#FF3B30','#FFC23D','#2EC4B6','#4D7CFE','#2F8F5B','#C98B4B'];for(let i=0;i<24;i++){const d=document.createElement('div');d.className='mm m5';d.style.left=(20+(i%8)*48+((i>>3)%2)*20)+'px';d.style.top=(110-Math.floor(i/8)*36)+'px';d.style.background=C2[i%6];w.appendChild(d);}}

/* S1 0–4.25 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#fr1',{opacity:0,scale:3,rotate:-8},{opacity:1,scale:1,rotate:0,duration:.28,ease:'power4.in',immediateRender:false},0);
blurTween(tl,'#fr1',0,30,0,.3,VERT);
sfx('boom',0.27,1);shake(0.3,24,.5);blob(1,0.3);
tl.fromTo('#flash',{opacity:0},{opacity:.45,duration:.04,immediateRender:false},0.28);tl.to('#flash',{opacity:0,duration:.35},0.32);
say('#c1a',0.12);
say('#c1b',1.3);
tl.to('#fr1',{x:-12,duration:.06,yoyo:true,repeat:3},1.9);sfx('click',1.9,.7);
tl.fromTo('#lt1',{opacity:0},{opacity:1,duration:.3,immediateRender:false},2.0);sfx('ding',2.05,.5);
look(0.3,...L(1,540,900),1.0,1.2,'power2.inOut');
badgeIn(2.2);
pairOut('#c1a','#c1b',3.1);
say('#c1c',3.13);
tl.to('#lt1',{opacity:.4,duration:.15,yoyo:true,repeat:3},3.3);

/* S2 4.25–7.45 kuchisabishii */
unsay('#c1c',4.25);
travel(4.28,2,{dur:.4,z:1.05});
blob(2,4.32);
say('#c2a',4.42,{dur:.3});
tl.fromTo('#kj2',{opacity:0,y:-60,scale:.6},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},4.45);sfx('gong',4.5,.6);
tl.fromTo('#pr2',{opacity:0,y:30},{opacity:1,y:0,duration:.4,immediateRender:false},4.9);
say('#c2b',6.0);
tl.fromTo('#gl2',{opacity:0,y:20},{opacity:1,y:0,duration:.3,immediateRender:false},6.05);sfx('ding',6.1,.5);
look(4.35,...L(2,540,930),.95,.5,'power2.inOut');

/* S3 7.45–10.75 lonely mouth */
pairOut('#c2a','#c2b',7.45);
travel(7.48,3,{dur:.4,z:1.0});
blob(3,7.52);
say('#c3a',7.69);
fly('#mo3',7.75,{from:{x:0,y:200,rotate:-8,scale:.4},amp:8,snd:'pop'});
stampIn('#nh3',7.9,-6);
say('#c3b',8.48);
tl.to('#nh3',{opacity:0,duration:.25},8.6);
popIn('#dt3',8.9,'blip',.5);
tl.to('#mo3',{scaleY:.7,duration:.18,yoyo:true,repeat:5,ease:'sine.inOut'},9.2);[9.2,9.56,9.92].forEach(t=>sfx('tick',t,.4));
look(7.55,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 10.75–19.65 Maastricht */
pairOut('#c3a','#c3b',10.75);
travel(10.78,4,{dur:.4,z:1.0});
blob(4,10.82);
say('#c4a',10.96);
popIn('#un4',11.1,'impact',.6);
say('#c4b',12.9);
pairOut('#c4a','#c4b',13.86);
say('#c4c',13.89);
fly('#tv4',13.95,{from:{x:0,y:300,rotate:0,scale:.5},float:false,snd:'whoosh'});
tl.fromTo('#hr4',{opacity:0},{opacity:1,duration:.3,immediateRender:false},14.6);sfx('tick2',14.6,.5);
say('#c4d',16.73);
popIn('#rp4',17.0,'swish',.7);tl.to('#rp4',{rotation:720,duration:2.2,ease:'none'},17.2);
tl.to('#tv4',{opacity:.6,duration:.3},17.3);
look(10.85,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 19.65–23.75 M&Ms */
pairOut('#c4c','#c4d',19.65);
travel(19.68,5,{dur:.4,z:1.0});
blob(5,19.72);
say('#c5a',19.9);
fly('#bw5',19.95,{from:{x:0,y:300,rotate:0,scale:.5},float:false,snd:'pop'});
$$('.m5').forEach((el,i)=>{tl.fromTo(el,{opacity:0,y:-300},{opacity:1,y:0,duration:.25,ease:'bounce.out',immediateRender:false},20.2+i*.03);if(i%6==0)sfx('tick',20.4+i*.03,.4);});
popIn('#bf5',21.0,'pop',.5);
say('#c5b',21.92);
$$('.m5').reverse().forEach((el,i)=>{const at=22.1+i*.05;tl.to(el,{y:-260,x:'+=60',scale:.3,opacity:0,duration:.25,ease:'power2.in'},at);if(i%4==0)sfx('click',at,.35);});
look(19.75,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 23.75–28.8 escape */
pairOut('#c5a','#c5b',23.75);
travel(23.78,6,{dur:.4,z:1.0});
blob(6,23.82);
say('#c6a',23.97);
popIn('#bx6',24.1,'page',.6);
say('#c6b',25.52);
tl.fromTo('#rn6',{opacity:0,x:-300},{opacity:1,x:0,duration:.5,ease:'power2.out',immediateRender:false},25.7);sfx('whoosh',25.7,.7);
tl.to('#bx6',{scale:.9,opacity:.6,duration:.3},25.9);
pairOut('#c6a','#c6b',27.28);
say('#c6c',27.31);sfx('impact',27.5,.7);shake(27.52,10,.25);
look(23.85,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 28.8–33.85 hungry or bored */
unsay('#c6c',28.8);
travel(28.83,7,{dur:.4,z:1.0});
blob(7,28.87);
say('#c7a',29.0);
fly('#fr7',29.1,{from:{x:0,y:-300,rotate:0,scale:.5},float:false,snd:'pop'});
say('#c7b',30.3);
pairOut('#c7a','#c7b',31.53);
say('#c7c',31.56,{st:.3});
popIn('#b7a',31.7,'blip',.7);popIn('#b7b',32.5,'blip',.7);
tl.to('#b7b',{scale:1.1,duration:.15,yoyo:true,repeat:3},33.0);sfx('ding',33.0,.6);
look(28.9,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 33.85–39.25 feed your mind */
unsay('#c7c',33.85);
travel(33.88,8,{dur:.4,z:1.0});
blob(8,33.92);
say('#c8a',34.05);
say('#c8b',35.99,{st:.5});
{const ic=$$('.ic8');[35.99,37.0,38.05].forEach((at,i)=>{tl.fromTo(ic[i],{opacity:0,y:200,scale:.4},{opacity:1,y:0,scale:1,duration:.35,ease:'back.out(2)',immediateRender:false},at);sfx('pop',at,.6);});}
tl.to('.ic8',{y:-14,duration:.25,yoyo:true,repeat:1,stagger:.1},38.6);
look(33.95,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 39.3–43.1 CTA */
pairOut('#c8a','#c8b',39.3);
tl.to('#badge',{opacity:0,y:-60,duration:.3},39.3);
look(39.3,...L(7,700,500),.3,.9,'power3.inOut');sfx('whooshbig',39.3,1);
tl.to('#hudShade',{opacity:1,duration:.5},39.35);
say('#h1',39.56);
blob(9,39.7);
fly('#logo9',39.9,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(40.0,...L(9,540,820),.8,1.1,'power3.inOut');
say('#h2',40.84,{st:.07});shake(41.7,10,.3);sfx('impact',41.75,.8);
breath(41.8,43.05,.74);
tl.to({},{duration:.01},DUR-.01);
