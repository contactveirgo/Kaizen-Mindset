tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const stampIn=(sel,at,rot=-10)=>{tl.fromTo(sel,{opacity:0,scale:2.6,rotate:rot-15},{opacity:1,scale:1,rotate:rot,duration:.22,ease:'power4.in',immediateRender:false},at);sfx('impact',at+.22,1);shake(at+.24,20,.4);};
{const w=$('#ht4');for(let i=0;i<12;i++){const d=document.createElement('div');d.className='ht h4';d.textContent='♥';d.style.left=(60+((i*131)%680))+'px';d.style.top=(40+((i*53)%120))+'px';w.appendChild(d);}}
{const w=$('#kw7'),CC=['#F6F1E7','#FFC23D','#2EC4B6','#FF8FAB','#4D7CFE'];for(let i=0;i<30;i++){const d=document.createElement('div');d.className='kd k7';d.style.left=(i%15)*46+'px';d.style.top=Math.floor(i/15)*110+'px';d.style.color=CC[i%5];d.innerHTML='<svg viewBox="0 0 40 76" style="width:36px;height:68px"><use href="#mini"/></svg>';w.appendChild(d);}}

/* S1 0–5.26 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#vn1',{opacity:0,scale:2.4,rotate:-20},{opacity:1,scale:1,rotate:0,duration:.28,ease:'power4.in',immediateRender:false},0);
blurTween(tl,'#vn1',0,30,0,.3,VERT);
sfx('boom',0.27,1);shake(0.3,24,.5);blob(1,0.3);
tl.fromTo('#flash',{opacity:0},{opacity:.45,duration:.04,immediateRender:false},0.28);tl.to('#flash',{opacity:0,duration:.35},0.32);
say('#c1a',0.12);
tl.to('#vn1',{rotation:30,duration:4,ease:'none'},0.4);
look(0.3,...L(1,540,900),1.0,1.2,'power2.inOut');
badgeIn(2.0);
unsay('#c1a',2.75);
say('#c1b',2.78);
say('#c1c',4.02);
stampIn('#nj1',4.05,-8);

/* S2 5.26–11.86 4 circles */
pairOut('#c1b','#c1c',5.26);
travel(5.29,2,{dur:.4,z:1.0});
blob(2,5.33);
say('#c2a',5.46);
say('#c2b',6.33);
[['#v2a',7.6],['#v2b',8.4],['#v2c',9.3],['#v2d',10.5]].forEach(([s,t])=>popIn(s,t,'pop',.6));
look(5.35,...L(2,540,920),.95,.5,'power2.inOut');

/* S3 11.86–18.19 Zuzunaga */
pairOut('#c2a','#c2b',11.86);
travel(11.89,3,{dur:.4,z:1.0});
blob(3,11.93);
say('#c3a',12.11);
popIn('#pd3',12.3,'pop',.6);
say('#c3b',15.16);
popIn('#y3',16.63,'ding',.6);
look(11.95,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 18.19–24.25 word swap */
pairOut('#c3a','#c3b',18.19);
travel(18.22,4,{dur:.4,z:1.0});
blob(4,18.26);
say('#c4a',18.44);
popIn('#pw4',18.6,'pop',.6);
say('#c4b',19.7);
pairOut('#c4a','#c4b',21.13);
say('#c4c',21.16);
tl.fromTo('#ps4',{opacity:1,scaleX:0},{scaleX:1,duration:.35,ease:'power2.in',immediateRender:false},21.3);sfx('slash',21.3,.8);
tl.fromTo('#ig4',{opacity:0,scale:2},{opacity:1,scale:1,duration:.25,ease:'power3.in',immediateRender:false},21.8);sfx('impact',22.05,.8);
say('#c4d',22.93);
$$('.h4').forEach((el,i)=>{const at=23.0+i*.07;tl.fromTo(el,{opacity:0,y:40,scale:.3},{opacity:1,y:-60,scale:1,duration:.6,ease:'power2.out',immediateRender:false},at);if(i%3==0)sfx('blip',at,.4);});
look(18.3,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 24.25–29.03 real ikigai */
pairOut('#c4c','#c4d',24.25);
travel(24.28,5,{dur:.4,z:1.0});
blob(5,24.32);
say('#c5a',24.5);
tl.fromTo('#kj5',{opacity:0,scale:1.6},{opacity:1,scale:1,duration:.35,ease:'power3.out',immediateRender:false},24.6);sfx('gong',24.65,.6);
say('#c5b',25.25);
unsay('#c5b',26.88);
say('#c5c',26.91);
tl.fromTo('#sn5',{opacity:0,y:80},{opacity:1,y:0,duration:.7,ease:'power2.out',immediateRender:false},27.0);sfx('riser',27.0,.4);
tl.fromTo('#pr5',{opacity:0,y:20},{opacity:1,y:0,duration:.3,immediateRender:false},27.3);
look(24.35,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 29.03–34.12 small things */
pairOut('#c5a','#c5c',29.03);
travel(29.06,6,{dur:.4,z:1.0});
blob(6,29.1);
say('#c6a',29.28);
popIn('#cf6',29.4,'pop',.6);popIn('#l6a',29.5,null);
popIn('#gd6',30.44,'pop',.6);popIn('#l6b',30.5,null);
tl.fromTo('#gk6',{opacity:0,y:60},{opacity:1,y:0,duration:.35,ease:'back.out(2)',immediateRender:false},31.3);sfx('pop',31.3,.6);popIn('#l6c',31.35,null);
say('#c6b',32.26);
popIn('#z6',32.5,'ding',.7);
look(29.1,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 34.12–43.25 study */
pairOut('#c6a','#c6b',34.12);
travel(34.15,7,{dur:.4,z:1.0});
blob(7,34.19);
say('#c7a',34.37);
say('#c7b',35.38);
tl.set('#n7',{opacity:1},35.5);count('#n7',35.5,1.3,v=>(Math.round(43391*v)).toLocaleString('en-US'));sfx('riser',35.5,.4);sfx('impact',36.8,.7);
$$('.k7').forEach((el,i)=>{const at=35.6+i*.03;tl.fromTo(el,{opacity:0,y:30},{opacity:1,y:0,duration:.2,immediateRender:false},at);if(i%8==0)sfx('tick',at,.35);});
tl.fromTo('#yr7',{opacity:0},{opacity:1,duration:.3,immediateRender:false},37.4);
pairOut('#c7a','#c7b',38.94);
say('#c7c',38.97);
say('#c7d',40.45);
tl.to('.k7',{opacity:.3,duration:.4,stagger:{each:.02,from:'random'}},40.6);sfx('crumble',40.6,.5);
look(34.2,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 43.25–48.1 three small things */
pairOut('#c7c','#c7d',43.25);
travel(43.28,8,{dur:.4,z:1.0});
blob(8,43.32);
say('#c8a',43.5);
popIn('#np8',43.6,'page',.5);
say('#c8b',45.12);
$$('.ln8').forEach((el,i)=>{tl.fromTo(el,{opacity:1,scaleX:0},{scaleX:1,duration:.5,ease:'power1.inOut',immediateRender:false},45.3+i*.6);sfx('brush',45.3+i*.6,.5);});
look(43.35,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 48.1–51.35 CTA */
pairOut('#c8a','#c8b',48.1);
tl.to('#badge',{opacity:0,y:-60,duration:.3},48.1);
look(48.1,...L(7,700,500),.3,.9,'power3.inOut');sfx('whooshbig',48.1,1);
tl.to('#hudShade',{opacity:1,duration:.5},48.15);
say('#h1',48.36);
blob(9,48.45);
fly('#logo9',48.65,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(48.75,...L(9,540,820),.8,1.1,'power3.inOut');
say('#h2',49.63,{st:.07});shake(50.4,10,.3);sfx('impact',50.45,.8);
breath(50.5,51.3,.74);
tl.to({},{duration:.01},DUR-.01);
