tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const stampIn=(sel,at,rot=-10)=>{tl.fromTo(sel,{opacity:0,scale:2.6,rotate:rot-15},{opacity:1,scale:1,rotate:rot,duration:.22,ease:'power4.in',immediateRender:false},at);sfx('impact',at+.22,1);shake(at+.24,20,.4);};
{const w=$('#wk8');for(let i=0;i<7;i++){const d=document.createElement('div');d.className='dy d8';d.style.left=(i*105)+'px';d.style.top='40px';d.textContent=i+1;w.appendChild(d);}}
{const w=$('#ph9');for(let i=0;i<26;i++){const d=document.createElement('div');d.className='pt p9';d.style.left=(260+((i*137)%300))+'px';d.style.top=(260+((i*71)%220))+'px';w.appendChild(d);}}

/* S1 0–5.15 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#tr1',{opacity:0,scale:2.4,rotate:-8},{opacity:1,scale:1,rotate:0,duration:.28,ease:'power4.in',immediateRender:false},0);
blurTween(tl,'#tr1',0,30,0,.3,VERT);
sfx('boom',0.27,1);shake(0.3,24,.5);blob(1,0.3);
tl.fromTo('#flash',{opacity:0},{opacity:.45,duration:.04,immediateRender:false},0.28);tl.to('#flash',{opacity:0,duration:.35},0.32);
say('#c1a',0.12);
tl.fromTo('#wk1',{opacity:0,x:-120},{opacity:1,x:0,duration:1.2,ease:'power1.out',immediateRender:false},0.6);
say('#c1b',1.75);
fly('#rx1',1.85,{from:{x:300,y:-200,rotate:30,scale:.3},amp:10,snd:'whoosh'});sfx('ding',2.1,.6);
look(0.3,...L(1,540,900),1.0,1.2,'power2.inOut');
badgeIn(2.2);
pairOut('#c1a','#c1b',2.82);
say('#c1c',2.84);

/* S2 5.15–8.2 森林浴 */
unsay('#c1c',5.15);
travel(5.18,2,{dur:.4,z:1.0});
blob(2,5.22);
say('#c2a',5.28);
tl.fromTo('#kj2',{opacity:0,scale:1.6},{opacity:1,scale:1,duration:.35,ease:'power3.out',immediateRender:false},5.35);sfx('gong',5.4,.6);
tl.fromTo('#pr2',{opacity:0,y:20},{opacity:1,y:0,duration:.3,immediateRender:false},5.9);
say('#c2b',6.86);sfx('brush',6.9,.6);
look(5.25,...L(2,540,920),.95,.5,'power2.inOut');

/* S3 8.2–13.2 1982 */
pairOut('#c2a','#c2b',8.2);
travel(8.23,3,{dur:.4,z:1.0});
blob(3,8.27);
say('#c3a',8.36);
popIn('#y3',8.5,'impact',.7);
fly('#fa3',9.8,{from:{x:0,y:300,rotate:0,scale:.6},float:false,snd:'whoosh'});
say('#c3b',10.9);
tl.fromTo('#hp3',{opacity:0,scale:.5},{opacity:1,scale:1,duration:.3,ease:'back.out(2)',immediateRender:false},11.8);sfx('ding',11.8,.6);
look(8.3,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 13.2–19.1 no hiking, 5 senses */
pairOut('#c3a','#c3b',13.2);
travel(13.23,4,{dur:.4,z:1.0});
blob(4,13.27);
say('#c4a',13.35);
popIn('#db4',13.45,'pop',.5);popIn('#bt4',14.25,'pop',.5);
popIn('#x4a',13.9,'slash',.7);popIn('#x4b',14.7,'slash',.7);
say('#c4b',15.35);
tl.fromTo('#wk4',{opacity:0,x:-150},{opacity:1,x:0,duration:1.6,ease:'none',immediateRender:false},15.4);
['#s4a','#s4b','#s4c','#s4d','#s4e'].forEach((s,i)=>popIn(s,16.6+i*.3,'blip',.5));
look(13.3,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 19.1–26.35 Qing Li */
pairOut('#c4a','#c4b',19.1);
travel(19.13,5,{dur:.4,z:1.0});
blob(5,19.17);
say('#c5a',19.25);
tl.fromTo('#dr5',{opacity:0,y:60},{opacity:1,y:0,duration:.4,ease:'back.out(2)',immediateRender:false},19.4);sfx('pop',19.4,.5);
say('#c5b',20.49);
pairOut('#c5a','#c5b',22.05);
say('#c5c',22.09);
fly('#cl5',22.3,{from:{x:300,y:0,rotate:10,scale:.5},float:false,snd:'whoosh'});
tl.to('#cl5',{opacity:0,y:-80,duration:.3},24.8);
say('#c5d',24.96);
popIn('#vl5',25.0,'blip',.7);
look(19.2,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 26.35–33.6 NK cells */
pairOut('#c5c','#c5d',26.35);
travel(26.38,6,{dur:.4,z:1.0});
blob(6,26.42);
say('#c6a',26.5);
popIn('#nk6',26.6,'pop',.6);tl.to('#nk6',{rotation:180,duration:7,ease:'none'},26.9);
say('#c6b',27.93);
popIn('#vr6',28.0,'boing',.5);
pairOut('#c6a','#c6b',30.28);
say('#c6c',30.3);
tl.to('#nk6',{x:180,duration:.35,ease:'power3.in'},30.5);tl.to('#vr6',{scale:0,opacity:0,duration:.25},30.85);sfx('impact',30.85,.8);shake(30.87,12,.3);
tl.to('#nk6',{x:0,duration:.4},31.2);
popIn('#up6',30.6,'riser',.4);
say('#c6d',31.51);
tl.fromTo('#sb6',{opacity:0,scaleY:0},{opacity:1,scaleY:1,duration:.4,immediateRender:false},31.55);tl.fromTo('#sl6',{opacity:0},{opacity:1,duration:.3,immediateRender:false},31.6);
tl.to('#sb6',{scaleY:.35,duration:.6,ease:'power3.in'},32.2);sfx('crumble',32.2,.5);sfx('impact',32.8,.6);
look(26.45,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 33.6–36.6 city */
pairOut('#c6c','#c6d',33.6);
travel(33.63,7,{dur:.4,z:1.0});
blob(7,33.67);
say('#c7a',33.84);
fly('#ct7',33.9,{from:{x:0,y:300,rotate:0,scale:.6},float:false,snd:'whoosh'});
say('#c7b',35.43,{dur:.3});
stampIn('#nc7',35.45,-8);
look(33.7,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 36.6–40.0 a week */
pairOut('#c7a','#c7b',36.6);
travel(36.63,8,{dur:.4,z:1.0});
blob(8,36.67);
say('#c8a',36.82);
$$('.d8').forEach((el,i)=>{const at=37.1+i*.22;tl.fromTo(el,{opacity:0,y:30},{opacity:1,y:0,duration:.25,ease:'back.out(2)',immediateRender:false},at);tl.to(el,{backgroundColor:'#3FAF6A',color:'#F6F1E7',duration:.15},at+.15);sfx('tick',at,.45);});
say('#c8b',38.75);
tl.fromTo('#d8',{opacity:0,scale:.5},{opacity:1,scale:1,duration:.35,ease:'back.out(2)',immediateRender:false},38.8);sfx('ding',38.85,.6);
look(36.7,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 40.0–44.8 phytoncides */
pairOut('#c8a','#c8b',40.0);
travel(40.03,9,{dur:.4,z:1.0});
blob(9,40.07);
say('#c9a',40.23);
popIn('#tr9',40.3,'pop',.6);
$$('.p9').forEach((el,i)=>{const at=40.9+i*.12;tl.fromTo(el,{opacity:0,y:0,x:0},{opacity:1,y:-160-(i%5)*40,x:((i%7)-3)*60,duration:2.2,ease:'power1.out',immediateRender:false},at);tl.to(el,{opacity:0,duration:.5},at+2.2);if(i%5==0)sfx('blip',at,.3);});
say('#c9b',42.35);sfx('swish',42.4,.5);
look(40.1,...L(9,540,920),.95,.5,'power2.inOut');

/* S10 44.8–51.55 try it */
pairOut('#c9a','#c9b',44.8);
travel(44.83,10,{dur:.4,z:1.0});
blob(10,44.87);
say('#c10a',45.0);
fly('#pk10',45.2,{from:{x:-300,y:0,rotate:-10,scale:.5},amp:8,snd:'whoosh'});
say('#c10b',46.28);
pairOut('#c10a','#c10b',48.22);
say('#c10c',48.25);
popIn('#ph10',48.35,'pop',.5);popIn('#pc10',48.4,null);
tl.to('#ph10',{y:230,duration:.45,ease:'power2.in'},48.9);tl.to('#ph10',{opacity:0,duration:.1},49.3);sfx('swoosh',48.9,.6);
say('#c10d',49.56);
tl.set('#tm10',{opacity:1},49.7);count('#tm10',49.7,1.5,v=>{const m=Math.round(20*v);return m+':00';});sfx('riser',49.7,.4);sfx('ding',51.2,.7);
look(44.9,...L(10,540,920),.95,.5,'power2.inOut');

/* S11 51.55–55.31 CTA */
pairOut('#c10c','#c10d',51.55);
tl.to('#badge',{opacity:0,y:-60,duration:.3},51.55);
look(51.55,...L(9,700,500),.3,.9,'power3.inOut');sfx('whooshbig',51.55,1);
tl.to('#hudShade',{opacity:1,duration:.5},51.6);
say('#h1',51.73);
blob(11,51.85);
fly('#logo11',52.05,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(52.15,...L(11,540,820),.8,1.1,'power3.inOut');
say('#h2',53.04,{st:.07});shake(53.8,10,.3);sfx('impact',53.85,.8);
breath(53.9,55.25,.74);
tl.to({},{duration:.01},DUR-.01);
