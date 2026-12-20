tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const pops=(sel,at,st=.12,snd='pop',g=.45)=>{$$(sel).forEach((el,i)=>popIn(el,at+i*st,snd,g));};
{const w=$('#cw6'),CC=['#F6F1E7','#FFC23D','#2EC4B6','#FF8FAB','#4D7CFE'];for(let i=0;i<36;i++){const d=document.createElement('div');d.className='cr c6';d.style.left=(i%12)*58+'px';d.style.top=Math.floor(i/12)*120+'px';d.style.color=CC[i%5];d.innerHTML='<svg viewBox="0 0 40 76" style="width:40px;height:76px"><use href="#mini"/></svg>';w.appendChild(d);}}
const SO='150 160';

/* S1 0–5.15 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#rd1',{opacity:0,scale:3,rotate:-8},{opacity:1,scale:1,rotate:0,duration:.28,ease:'power4.in',immediateRender:false},0);
blurTween(tl,'#rd1',0,30,0,.3,VERT);
sfx('boom',0.27,1);shake(0.3,24,.5);blob(1,0.3);
tl.fromTo('#flash',{opacity:0},{opacity:.45,duration:.04,immediateRender:false},0.28);tl.to('#flash',{opacity:0,duration:.35},0.32);
say('#c1a',0.12);
tl.set('#wv1',{opacity:1},0.6);tl.fromTo('#wv1',{scale:.8},{scale:1.08,duration:.4,yoyo:true,repeat:5,ease:'sine.inOut',immediateRender:false},0.6);
popIn('#us1',1.0,'pop',.5);
say('#c1b',1.6);
look(0.3,...L(1,540,860),1.0,1.2,'power2.inOut');
badgeIn(2.2);
pairOut('#c1a','#c1b',3.14);
say('#c1c',3.17);
popIn('#jp1',3.3,'ding',.7);tl.to('#us1',{opacity:.35,duration:.3},3.4);
tl.to('#jp1',{y:-20,duration:.2,yoyo:true,repeat:3},3.8);

/* S2 5.15–8.85 rajio taiso */
unsay('#c1c',5.15);
travel(5.18,2,{dur:.4,z:1.05});
blob(2,5.22);
say('#c2a',5.36);
tl.fromTo('#kj2',{opacity:0,y:-60,scale:.6},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},5.4);sfx('gong',5.45,.6);
tl.fromTo('#pr2',{opacity:0,y:30},{opacity:1,y:0,duration:.4,immediateRender:false},5.85);
say('#c2b',7.06);sfx('ding',7.1,.5);
look(5.25,...L(2,540,930),.95,.5,'power2.inOut');

/* S3 8.85–17.1 MetLife */
pairOut('#c2a','#c2b',8.85);
travel(8.88,3,{dur:.4,z:1.0});
blob(3,8.92);
say('#c3a',9.11);
popIn('#y3',9.25,'impact',.7);
say('#c3b',10.52);
fly('#tw3',10.6,{from:{x:0,y:400,rotate:0,scale:.7},float:false,snd:'whoosh'});
tl.fromTo('#ml3',{opacity:0,x:40},{opacity:1,x:0,duration:.3,immediateRender:false},11.0);sfx('tick2',11.0,.5);
pairOut('#c3a','#c3b',13.4);
say('#c3c',13.43);
popIn('#rd3',13.6,'pop',.6);
tl.to('#rd3',{scale:1.06,duration:.25,yoyo:true,repeat:5,ease:'sine.inOut'},14.0);
say('#c3d',15.4);
tl.fromTo('#ny3',{opacity:0},{opacity:1,duration:.3,immediateRender:false},15.45);sfx('ding',15.5,.5);
look(8.95,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 17.1–22.35 brought it home */
pairOut('#c3c','#c3d',17.1);
travel(17.13,4,{dur:.4,z:1.0});
blob(4,17.17);
say('#c4a',17.35);
popIn('#us4',17.5,'pop',.5);
tl.fromTo('#wk4',{opacity:0,y:60},{opacity:1,y:0,duration:.4,ease:'back.out(2)',immediateRender:false},17.8);sfx('swoosh',17.8,.5);
say('#c4b',20.66);
draw('#arc4',20.7,.7);sfx('whooshbig',20.7,.5);
popIn('#jp4',21.3,'ding',.7);
look(17.2,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 22.35–27.7 1928 */
pairOut('#c4a','#c4b',22.35);
travel(22.38,5,{dur:.4,z:1.0});
blob(5,22.42);
say('#c5a',22.6);
tl.fromTo('#y5',{opacity:0,scale:2.4},{opacity:1,scale:1,duration:.25,ease:'power4.in',immediateRender:false},23.6);sfx('impact',23.85,.9);shake(23.87,12,.3);
say('#c5b',25.6);
tl.fromTo('#sn5',{opacity:0,y:120},{opacity:1,y:0,duration:.8,ease:'power2.out',immediateRender:false},25.65);sfx('riser',25.65,.4);
tl.fromTo('#ev5',{opacity:0},{opacity:1,duration:.3,immediateRender:false},26.3);
look(22.45,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 27.7–32.6 27 million */
pairOut('#c5a','#c5b',27.7);
travel(27.73,6,{dur:.4,z:1.0});
blob(6,27.77);
say('#c6a',28.46);
tl.set('#n6',{opacity:1},28.5);count('#n6',28.5,1.4,v=>Math.round(27000000*v).toLocaleString('en-US'));sfx('riser',28.5,.4);sfx('impact',29.9,.8);
$$('.c6').forEach((el,i)=>{const at=28.6+i*.035;tl.fromTo(el,{opacity:0,y:30},{opacity:1,y:0,duration:.2,immediateRender:false},at);if(i%6==0)sfx('tick',at,.35);});
say('#c6b',30.91);
tl.to('.c6',{y:-16,duration:.2,yoyo:true,repeat:1,stagger:.02},31.0);
look(27.8,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 32.6–39.2 13 moves */
pairOut('#c6a','#c6b',32.6);
travel(32.63,7,{dur:.4,z:1.0});
blob(7,32.67);
say('#c7a',32.87);
popIn('#n7',33.0,'pop',.6);tl.fromTo('#m7',{opacity:0},{opacity:1,duration:.3,immediateRender:false},33.1);popIn('#t7',33.6,'tick2',.6);
tl.fromTo('#fg7',{opacity:0,y:60},{opacity:1,y:0,duration:.4,ease:'back.out(2)',immediateRender:false},33.2);
say('#c7b',35.41,{st:.3});
tl.to('#al7',{rotation:110,svgOrigin:SO,duration:.3,yoyo:true,repeat:3,ease:'sine.inOut'},35.45);tl.to('#ar7',{rotation:-110,svgOrigin:SO,duration:.3,yoyo:true,repeat:3,ease:'sine.inOut'},35.45);[35.45,35.75,36.05,36.35].forEach(t=>sfx('swish',t,.35));
tl.to('#tor7',{rotation:18,svgOrigin:'150 320',duration:.35,yoyo:true,repeat:1,ease:'sine.inOut'},36.6);sfx('swoosh',36.6,.4);
pairOut('#c7a','#c7b',37.25);
say('#c7c',37.28,{st:.3});
tl.to('#fg7',{scaleX:.7,duration:.3,yoyo:true,repeat:1,ease:'sine.inOut'},37.35);sfx('whoosh',37.35,.4);
tl.to('#fg7',{scale:1.08,duration:.5,yoyo:true,repeat:1,ease:'sine.inOut'},38.0);
look(32.7,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 39.2–44.05 no gym */
pairOut('#c7c',null,39.2);
travel(39.23,8,{dur:.4,z:1.0});
blob(8,39.27);
say('#c8a',39.46,{st:.25});
popIn('#db8',39.6,'slash',.7);
say('#c8b',41.23);
fly('#sc8',41.3,{from:{x:-300,y:0,rotate:0,scale:.6},float:false,snd:'whoosh'});
fly('#of8',41.7,{from:{x:300,y:0,rotate:0,scale:.6},float:false,snd:'whoosh'});
look(39.3,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 44.05–47.3 stiff back */
pairOut('#c8a','#c8b',44.05);
travel(44.08,9,{dur:.4,z:1.0});
blob(9,44.12);
say('#c9a',44.27);
tl.fromTo('#bk9',{opacity:0},{opacity:1,duration:.3,immediateRender:false},44.4);
tl.to('#zap9',{opacity:1,duration:.05,yoyo:true,repeat:6},44.9);sfx('impact',44.95,.6);
say('#c9b',45.7);
fly('#sk9',45.75,{from:{x:-300,y:0,rotate:-10,scale:.6},float:false,snd:'pop'});
look(44.15,...L(9,540,920),.95,.5,'power2.inOut');

/* S10 47.3–50.75 tomorrow */
pairOut('#c9a','#c9b',47.3);
travel(47.33,10,{dur:.4,z:1.0});
blob(10,47.37);
say('#c10a',47.53);
popIn('#tm10',47.65,'click',.7);
say('#c10b',48.89,{st:.2});
tl.fromTo('#tt10',{opacity:0},{opacity:1,duration:.3,immediateRender:false},48.95);
tl.to('#sw10',{rotation:360,svgOrigin:'170 180',duration:1.6,ease:'none'},49.0);[49.2,49.6,50.0].forEach(t=>sfx('tick',t,.4));
look(47.4,...L(10,540,920),.95,.5,'power2.inOut');

/* S11 50.75–54.5 CTA */
pairOut('#c10a','#c10b',50.75);
tl.to('#badge',{opacity:0,y:-60,duration:.3},50.75);
look(50.75,...L(9,700,500),.3,.9,'power3.inOut');sfx('whooshbig',50.75,1);
tl.to('#hudShade',{opacity:1,duration:.5},50.8);
say('#h1',50.93);
blob(11,51.05);
fly('#logo11',51.25,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(51.35,...L(11,540,820),.8,1.1,'power3.inOut');
say('#h2',52.23,{st:.07});shake(53.0,10,.3);sfx('impact',53.05,.8);
breath(53.1,54.45,.74);
tl.to({},{duration:.01},DUR-.01);
