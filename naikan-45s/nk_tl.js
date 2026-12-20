tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const pops=(sel,at,st=.12,snd='pop',g=.45)=>{$$(sel).forEach((el,i)=>popIn(el,at+i*st,snd,g));};
const stampIn=(sel,at,rot=-10)=>{tl.fromTo(sel,{opacity:0,scale:2.6,rotate:rot-15},{opacity:1,scale:1,rotate:rot,duration:.22,ease:'power4.in',immediateRender:false},at);sfx('impact',at+.22,1);shake(at+.24,20,.4);};
{const g=$('#hg9');for(let i=0;i<30;i++){const d=document.createElement('div');d.className='hs h9';d.style.left=(i%8)*82+'px';d.style.top=Math.floor(i/8)*72+'px';d.innerHTML='<svg viewBox="0 0 70 60" style="width:70px;height:60px"><use href="#hut"/></svg>';g.appendChild(d);}}

/* S1 0–4.2 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#tb1',{opacity:0,scale:3,rotate:-8},{opacity:1,scale:1,rotate:0,duration:.28,ease:'power4.in',immediateRender:false},0);
blurTween(tl,'#tb1',0,30,0,.3,VERT);
sfx('boom',0.27,1);shake(0.3,24,.5);blob(1,0.3);
tl.fromTo('#flash',{opacity:0},{opacity:.45,duration:.04,immediateRender:false},0.28);tl.to('#flash',{opacity:0,duration:.35},0.32);
say('#c1a',0.12);
say('#c1b',1.31);
tl.fromTo('#q1',{opacity:0,scale:2.4,rotate:-15},{opacity:1,scale:1,rotate:0,duration:.25,ease:'power4.in',immediateRender:false},1.5);sfx('impact',1.75,.9);shake(1.77,14,.3);
tl.to('#q1',{rotate:6,duration:.3,yoyo:true,repeat:3,ease:'sine.inOut'},2.2);
look(0.3,...L(1,540,900),1.0,1.2,'power2.inOut');
badgeIn(2.0);

/* S2 4.2–7.2 naikan */
pairOut('#c1a','#c1b',4.2);
travel(4.24,2,{dur:.4,z:1.05});
blob(2,4.28);
say('#c2a',4.38);
tl.fromTo('#kj2',{opacity:0,y:-60,scale:.6},{opacity:1,y:0,scale:1,duration:.5,ease:'back.out(2)',immediateRender:false},4.5);sfx('gong',4.55,.6);
tl.fromTo('#pr2',{opacity:0,y:30},{opacity:1,y:0,duration:.4,immediateRender:false},4.9);
say('#c2b',5.63);
tl.to('#kj2',{scale:1.06,duration:.2,yoyo:true,repeat:1},5.8);sfx('ding',5.8,.5);
look(4.3,...L(2,540,930),.95,.5,'power2.inOut');

/* S3 7.2–15.35 Yoshimoto */
pairOut('#c2a','#c2b',7.2);
travel(7.24,3,{dur:.4,z:1.0});
blob(3,7.28);
say('#c3a',7.44);
popIn('#y3',7.6,'impact',.7);
say('#c3b',8.74);
fly('#bm3',8.9,{from:{x:-300,y:0,rotate:-8,scale:.6},amp:6,snd:'whoosh'});
popIn('#am3',9.6,'pop',.5);
fly('#mk3',10.1,{from:{x:300,y:0,rotate:8,scale:.6},amp:6,snd:'whoosh'});
pairOut('#c3a','#c3b',12.24);
say('#c3c',12.28);sfx('ding',12.4,.6);
say('#c3d',13.16);
look(7.3,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 15.35–21.2 dark */
pairOut('#c3c','#c3d',15.34);
travel(15.38,4,{dur:.4,z:1.0});
blob(4,15.42);
say('#c4a',15.57);
tl.fromTo('#sit4',{opacity:0},{opacity:1,duration:.8,immediateRender:false},15.7);sfx('riser',15.7,.35);
say('#c4b',17.3);
tl.fromTo('#d4',{opacity:0},{opacity:1,duration:.5,immediateRender:false},17.4);sfx('tick',17.5,.5);sfx('tick',17.8,.5);sfx('tick',18.1,.5);
pairOut('#c4a','#c4b',18.44);
say('#c4c',18.47,{st:.33});
{const ic=$$('.ic4');[18.5,19.5,20.3].forEach((at,i)=>{tl.fromTo(ic[i],{opacity:0,scale:.4},{opacity:1,scale:1,duration:.22,ease:'back.out(2)',immediateRender:false},at);
  tl.fromTo(ic[i].querySelector('.xx'),{opacity:0,scale:1.8},{opacity:1,scale:1,duration:.15,ease:'power4.in',immediateRender:false},at+.25);sfx('slash',at+.3,.7);});}
look(15.45,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 21.2–24.7 upgrade */
unsay('#c4c',21.18);
travel(21.22,5,{dur:.4,z:1.0});
blob(5,21.26);
say('#c5a',21.43);
tl.fromTo('#sit5',{opacity:0,y:40},{opacity:1,y:0,duration:.4,ease:'back.out(2)',immediateRender:false},21.4);
fly('#rf5',21.9,{from:{x:-200,y:0,rotate:0,scale:.5},float:false,snd:'ding'});
say('#c5b',23.22);
popIn('#sf5',23.3,'pop',.5);
tl.to('#sf5',{y:500,rotate:25,opacity:0,duration:.7,ease:'power2.in'},23.9);sfx('crumble',23.95,.7);
look(21.3,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 24.7–28.85 one person */
pairOut('#c5a','#c5b',24.7);
travel(24.74,6,{dur:.4,z:1.0});
blob(6,24.78);
say('#c6a',24.89);
say('#c6b',25.9,{st:.5});
pops('.pc6',25.9,.5,'pop',.55);
pairOut('#c6a','#c6b',27.62);
say('#c6c',27.66,{dur:.3});
{const p=$$('.pc6');tl.to([p[0],p[1]],{opacity:.3,scale:.9,duration:.3},27.75);tl.to(p[2],{scale:1.12,duration:.3,ease:'back.out(2)'},27.75);sfx('ding',27.8,.6);}
look(24.8,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 28.85–35.0 questions */
unsay('#c6c',28.84);
travel(28.88,7,{dur:.4,z:1.0});
blob(7,28.92);
{const q=$$('.q7');
 say('#c7a',29.01);tl.fromTo(q[0],{opacity:0,y:300,rotate:-8},{opacity:1,y:0,rotate:0,duration:.4,ease:'back.out(2)',immediateRender:false},29.1);sfx('page',29.1,.7);
 say('#c7b',31.11);tl.fromTo(q[1],{opacity:0,y:300},{opacity:1,y:0,duration:.4,ease:'back.out(2)',immediateRender:false},31.15);sfx('page',31.15,.7);
 pairOut('#c7a','#c7b',32.9);
 say('#c7c',32.93);tl.fromTo(q[2],{opacity:0,y:300,rotate:8},{opacity:1,y:0,rotate:0,duration:.4,ease:'back.out(2)',immediateRender:false},32.97);sfx('page',32.97,.7);
 tl.to(q[2],{x:-8,duration:.05,yoyo:true,repeat:5},33.6);sfx('impact',33.6,.6);}
look(28.95,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 35.0–38.45 missing */
unsay('#c7c',35.0);
travel(35.04,8,{dur:.4,z:1.0});
blob(8,35.08);
say('#c8a',35.25);
fly('#q8',35.4,{from:{x:0,y:300,rotate:-6,scale:.5},amp:6,snd:'whoosh'});
say('#c8b',36.52);
stampIn('#sk8',37.2,-8);
tl.to('#q8',{opacity:.45,duration:.3},37.45);
look(35.1,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 38.45–43.65 centers + prisons */
pairOut('#c8a','#c8b',38.44);
tl.to('#sk8',{opacity:0,duration:.2},38.4);
travel(38.48,9,{dur:.4,z:1.0});
blob(9,38.52);
say('#c9a',39.12);
tl.set('#n9',{opacity:1},39.2);count('#n9',39.2,1.2,v=>'~'+Math.round(30*v));
$$('.h9').forEach((el,i)=>{const at=39.2+i*.04;tl.fromTo(el,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.2,ease:'back.out(3)',immediateRender:false},at);if(i%5==0)sfx('tick',at,.4);});
sfx('ding',40.45,.6);
say('#c9b',41.68);
tl.to(['#hg9','#n9'],{opacity:0,duration:.25},41.6);
tl.fromTo('#pr9',{opacity:0,y:-500},{opacity:1,y:0,duration:.3,ease:'power4.in',immediateRender:false},41.75);sfx('impact',42.05,1);shake(42.07,18,.35);
look(38.55,...L(9,540,920),.95,.5,'power2.inOut');

/* S10 43.65–47.8 tonight */
pairOut('#c9a','#c9b',43.64);
travel(43.68,10,{dur:.4,z:1.0});
blob(10,43.72);
say('#c10a',43.82);
popIn('#tm10',44.0,'click',.7);
say('#c10b',44.54);
tl.fromTo('#tt10',{opacity:0},{opacity:1,duration:.3,immediateRender:false},44.6);
tl.to('#sw10',{rotation:360,svgOrigin:'170 180',duration:2.5,ease:'none'},44.6);
popIn('#p10',45.4,'pop',.5);
pairOut('#c10a','#c10b',46.2);
say('#c10c',46.24);sfx('ding',46.9,.6);
look(43.75,...L(10,540,920),.95,.5,'power2.inOut');

/* S11 47.8–51.5 CTA */
unsay('#c10c',47.78);
tl.to('#badge',{opacity:0,y:-60,duration:.3},47.78);
look(47.78,...L(9,700,500),.3,.9,'power3.inOut');sfx('whooshbig',47.78,1);
tl.to('#hudShade',{opacity:1,duration:.5},47.83);
say('#h1',47.95);
blob(11,48.1);
fly('#logo11',48.3,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(48.4,...L(11,540,820),.8,1.1,'power3.inOut');
say('#h2',49.25,{st:.07});shake(50.1,10,.3);sfx('impact',50.15,.8);
breath(50.3,51.45,.74);
tl.to({},{duration:.01},DUR-.01);
