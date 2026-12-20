tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
{const w=$('#kw6'),CC=['#F6F1E7','#FFC23D','#2EC4B6','#FF8FAB','#4D7CFE'];for(let i=0;i<32;i++){const d=document.createElement('div');d.className='kd k6';d.style.left=(i%16)*42+'px';d.style.top=Math.floor(i/16)*110+'px';d.style.color=CC[i%5];d.innerHTML='<svg viewBox="0 0 40 76" style="width:36px;height:68px"><use href="#mini"/></svg>';w.appendChild(d);}}
{const w=$('#cw8');for(let i=0;i<7;i++){const d=document.createElement('div');d.className='dy d8';d.style.left=(i*105)+'px';d.style.top='40px';d.textContent=i==3?'–':'✓';w.appendChild(d);}}

/* S1 0–5.2 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#cp1',{opacity:0,scale:3,rotate:-10},{opacity:1,scale:1,rotate:0,duration:.28,ease:'power4.in',immediateRender:false},0);
blurTween(tl,'#cp1',0,30,0,.3,VERT);
sfx('boom',0.27,1);shake(0.3,24,.5);blob(1,0.3);
tl.fromTo('#flash',{opacity:0},{opacity:.45,duration:.04,immediateRender:false},0.28);tl.to('#flash',{opacity:0,duration:.35},0.32);
say('#c1a',0.12);
popIn('#x1',1.5,'slash',1);shake(1.55,16,.3);
say('#c1b',1.5);
look(0.3,...L(1,540,900),1.0,1.2,'power2.inOut');
badgeIn(2.2);
pairOut('#c1a','#c1b',2.8);
say('#c1c',2.82);
fly('#sc1',3.3,{from:{x:300,y:0,rotate:20,scale:.5},amp:6,snd:'swish'});

/* S2 5.2–11.0 Maltz */
pairOut('#c1c',null,5.2);
travel(5.23,2,{dur:.4,z:1.0});
blob(2,5.27);
say('#c2a',5.43);
fly('#bk2',5.6,{from:{x:0,y:300,rotate:-8,scale:.5},amp:6,snd:'page'});
say('#c2b',6.66);sfx('ding',6.8,.5);
look(5.3,...L(2,540,920),.95,.5,'power2.inOut');

/* S3 11.0–15.68 new face */
pairOut('#c2a','#c2b',11.0);
travel(11.03,3,{dur:.4,z:1.0});
blob(3,11.07);
say('#c3a',11.24);
popIn('#mr3',11.35,'pop',.6);
popIn('#d3',12.3,'tick2',.6);
say('#c3b',13.93);
tl.to('#mr3',{scale:1.05,duration:.2,yoyo:true,repeat:1},14.1);sfx('swish',14.1,.5);
look(11.1,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 15.68–21.4 minimum dropped */
pairOut('#c3a','#c3b',15.68);
travel(15.71,4,{dur:.4,z:1.0});
blob(4,15.75);
say('#c4a',15.93);
tl.fromTo('#w4a',{opacity:0,y:30},{opacity:1,y:0,duration:.3,immediateRender:false},16.0);
tl.fromTo('#w4b',{opacity:0,y:30},{opacity:1,y:0,duration:.3,immediateRender:false},16.4);sfx('brush',16.0,.5);
say('#c4b',18.47);
unsay('#c4b',19.52);
say('#c4c',19.55);
tl.fromTo('#st4',{opacity:1,scaleX:0},{scaleX:1,duration:.4,ease:'power2.in',immediateRender:false},19.6);sfx('slash',19.6,.8);
tl.to(['#w4a','#st4'],{opacity:0,y:-40,duration:.3},20.1);
tl.to('#w4b',{opacity:0,duration:.2},20.1);
tl.fromTo('#w4c',{opacity:0,scale:2},{opacity:1,scale:1,duration:.25,ease:'power3.in',immediateRender:false},20.2);sfx('impact',20.45,.9);shake(20.47,14,.3);
look(15.75,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 21.4–26.66 UCL */
pairOut('#c4a','#c4c',21.4);
travel(21.43,5,{dur:.4,z:1.0});
blob(5,21.47);
say('#c5a',21.65);
popIn('#y5',21.75,'impact',.6);
fly('#uc5',22.94,{from:{x:0,y:300,rotate:0,scale:.5},float:false,snd:'whoosh'});
tl.fromTo('#ul5',{opacity:0},{opacity:1,duration:.4,immediateRender:false},23.5);
say('#c5b',25.43);sfx('ding',25.5,.6);
look(21.5,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 26.66–32.9 96 people */
pairOut('#c5a','#c5b',26.66);
travel(26.69,6,{dur:.4,z:1.0});
blob(6,26.73);
say('#c6a',26.91);
tl.set('#n6',{opacity:1},27.0);count('#n6',27.0,1.0,v=>Math.round(96*v));sfx('riser',27.0,.4);sfx('impact',28.0,.7);
$$('.k6').forEach((el,i)=>{const at=27.1+i*.03;tl.fromTo(el,{opacity:0,y:30},{opacity:1,y:0,duration:.2,immediateRender:false},at);if(i%8==0)sfx('tick',at,.35);});
say('#c6b',29.4);
popIn('#h6a',29.5,'pop',.6);popIn('#h6b',31.06,'pop',.6);
look(26.75,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 32.9–39.91 66 days */
pairOut('#c6a','#c6b',32.9);
travel(32.93,7,{dur:.4,z:1.0});
blob(7,32.97);
say('#c7a',33.15);
tl.set('#n7',{opacity:1},33.3);count('#n7',33.3,1.6,v=>Math.round(66*v));sfx('riser',33.3,.5);sfx('impact',34.9,.9);shake(34.92,12,.3);
tl.fromTo('#dl7',{opacity:0},{opacity:1,duration:.3,immediateRender:false},34.95);
say('#c7b',36.35);
tl.fromTo('#rb7',{opacity:1,scaleX:0},{scaleX:1,duration:1.2,ease:'power2.inOut',immediateRender:false},36.4);sfx('swoosh',36.4,.6);
popIn('#r7a',36.45,'tick',.5);popIn('#r7b',36.8,'tick',.5);popIn('#r7c',37.5,'impact',.7);
look(33.0,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 39.91–41.9 missed day */
pairOut('#c7a','#c7b',39.91);
travel(39.94,8,{dur:.35,z:1.0});
blob(8,39.98);
say('#c8a',40.16);
$$('.d8').forEach((el,i)=>{const at=40.2+i*.12;tl.fromTo(el,{opacity:0,y:30},{opacity:1,y:0,duration:.2,ease:'back.out(2)',immediateRender:false},at);if(i!=3)tl.to(el,{backgroundColor:'#3FAF6A',color:'#F6F1E7',duration:.12},at+.12);sfx(i==3?'boing':'tick',at,.45);});
look(40.0,...L(8,540,920),.95,.4,'power2.inOut');

/* S9 41.9–46.93 day 22 */
unsay('#c8a',41.9);
travel(41.93,9,{dur:.4,z:1.0});
blob(9,41.97);
say('#c9a',42.15);
tl.fromTo('#tr9',{opacity:0},{opacity:1,duration:.3,immediateRender:false},42.2);
tl.fromTo('#tf9',{opacity:1,scaleX:0},{scaleX:1,duration:.8,ease:'power2.out',immediateRender:false},42.4);
popIn('#k9',43.0,'pop',.5);popIn('#l9a',43.1,null);popIn('#l9b',43.2,'tick',.4);
say('#c9b',44.25);
unsay('#c9b',45.22);
say('#c9c',45.26);
tl.to('#k9',{y:-30,duration:.2,yoyo:true,repeat:3},45.4);sfx('ding',45.4,.7);
look(42.0,...L(9,540,920),.95,.5,'power2.inOut');

/* S10 46.93–50.17 CTA */
pairOut('#c9a','#c9c',46.93);
tl.to('#badge',{opacity:0,y:-60,duration:.3},46.93);
look(46.93,...L(8,700,500),.3,.9,'power3.inOut');sfx('whooshbig',46.93,1);
tl.to('#hudShade',{opacity:1,duration:.5},46.98);
say('#h1',47.19);
blob(10,47.3);
fly('#logo10',47.5,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(47.6,...L(10,540,820),.8,1.1,'power3.inOut');
say('#h2',48.45,{st:.07});shake(49.2,10,.3);sfx('impact',49.25,.8);
breath(49.3,50.1,.74);
tl.to({},{duration:.01},DUR-.01);
