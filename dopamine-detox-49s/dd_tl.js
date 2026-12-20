tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const stampIn=(sel,at,rot=-10)=>{tl.fromTo(sel,{opacity:0,scale:2.6,rotate:rot-15},{opacity:1,scale:1,rotate:rot,duration:.22,ease:'power4.in',immediateRender:false},at);sfx('impact',at+.22,1);shake(at+.24,20,.4);};
{const w=$('#dr3');for(let i=0;i<10;i++){const d=document.createElement('div');d.className='drop d3';d.style.left=(170+i*48)+'px';d.style.top=((i%2)*30)+'px';w.appendChild(d);}}

/* S1 0–5.3 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#dp1',{opacity:0,scale:3,rotate:-10},{opacity:1,scale:1,rotate:0,duration:.28,ease:'power4.in',immediateRender:false},0);
blurTween(tl,'#dp1',0,30,0,.3,VERT);
sfx('boom',0.27,1);shake(0.3,24,.5);blob(1,0.3);
tl.fromTo('#flash',{opacity:0},{opacity:.45,duration:.04,immediateRender:false},0.28);tl.to('#flash',{opacity:0,duration:.35},0.32);
popIn('#dx1',0.45,'pop',.6);
say('#c1a',0.12);
popIn('#x1',0.95,'slash',1);shake(1.0,16,.3);
look(0.3,...L(1,540,900),1.0,1.2,'power2.inOut');
say('#c1b',2.08);
badgeIn(2.2);

/* S2 5.3–12.85 viral 2019 */
pairOut('#c1a','#c1b',5.3);
travel(5.33,2,{dur:.4,z:1.0});
blob(2,5.37);
say('#c2a',5.49);
fly('#ph2',5.6,{from:{x:-300,y:0,rotate:-12,scale:.5},amp:10,snd:'whoosh'});
say('#c2b',6.75);sfx('riser',6.8,.4);
pairOut('#c2a','#c2b',8.4);
say('#c2c',8.43);
popIn('#e2a',8.6,'pop',.5);popIn('#x2a',9.3,'slash',.6);
say('#c2d',10.68);
popIn('#e2b',10.75,'pop',.5);popIn('#x2b',11.1,'slash',.6);
popIn('#e2c',11.5,'pop',.5);popIn('#x2c',11.85,'slash',.6);
look(5.4,...L(2,540,920),.95,.5,'power2.inOut');

/* S3 12.85–17.95 starve the brain */
pairOut('#c2c','#c2d',12.85);
travel(12.88,3,{dur:.4,z:1.0});
blob(3,12.92);
popIn('#br3',13.0,'pop',.6);
say('#c3a',13.9);
$$('.d3').forEach((el,i)=>{const at=13.0+i*.05;tl.fromTo(el,{opacity:0,y:-300},{opacity:1,y:0,duration:.35,ease:'bounce.out',immediateRender:false},at);});
$$('.d3').forEach((el,i)=>{const at=14.4+i*.08;tl.to(el,{y:160,opacity:0,duration:.4,ease:'power2.in'},at);if(i%3==0)sfx('blip',at,.4);});
tl.to('#br3',{scale:.9,filter:'saturate(.3)',duration:.6},14.6);
say('#c3b',15.72);
tl.to('#br3',{scale:1.1,filter:'saturate(1.4)',duration:.4,ease:'back.out(3)'},15.9);sfx('ding',15.9,.7);
look(12.95,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 17.95–22.2 not how it works */
pairOut('#c3a','#c3b',17.95);
travel(17.98,4,{dur:.4,z:1.0});
blob(4,18.02);
say('#c4a',18.2);
popIn('#mt4',18.3,'pop',.6);
tl.fromTo('#ml4',{opacity:0},{opacity:1,duration:.3,immediateRender:false},19.0);
stampIn('#my4',19.5,-8);
say('#c4b',20.2);
tl.to('#mt4',{y:-12,duration:.15,yoyo:true,repeat:3},20.9);
look(18.05,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 22.2–27.95 Sepah */
pairOut('#c4a','#c4b',22.2);
travel(22.23,5,{dur:.4,z:1.0});
blob(5,22.27);
say('#c5a',22.46);
tl.fromTo('#dr5',{opacity:0,y:60},{opacity:1,y:0,duration:.4,ease:'back.out(2)',immediateRender:false},22.6);sfx('pop',22.6,.5);
say('#c5b',23.91);
fly('#cb5',24.0,{from:{x:300,y:0,rotate:10,scale:.5},amp:8,snd:'whoosh'});
unsay('#c5b',26.23);
say('#c5c',26.26);
popIn('#sm5',26.9,'ding',.6);
look(22.3,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 27.95–31.95 cut the cues */
pairOut('#c5a','#c5c',27.95);
travel(27.98,6,{dur:.4,z:1.0});
blob(6,28.02);
say('#c6a',28.21);
popIn('#bl6',28.3,'ding',.6);tl.to('#bl6',{rotation:12,duration:.08,yoyo:true,repeat:7},28.6);
tl.fromTo('#tr6',{opacity:0},{opacity:1,duration:.3,immediateRender:false},28.9);
say('#c6b',29.62);
fly('#sc6',29.9,{from:{x:300,y:200,rotate:40,scale:.4},float:false,snd:'swoosh'});
tl.to('#tr6',{opacity:0,scaleX:.2,duration:.3},30.6);sfx('slash',30.6,.9);shake(30.62,14,.3);
tl.to('#bl6',{opacity:.3,duration:.4},30.7);
look(28.05,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 31.95–36.9 one habit */
pairOut('#c6a','#c6b',31.95);
travel(31.98,7,{dur:.4,z:1.0});
blob(7,32.02);
say('#c7a',32.22);
popIn('#ph7',32.35,'pop',.6);
say('#c7b',33.9);
popIn('#mn7',34.0,'blip',.5);
unsay('#c7b',35.48);
say('#c7c',35.51);
fly('#ca7',35.9,{from:{x:300,y:0,rotate:10,scale:.5},amp:8,snd:'whoosh'});
look(32.05,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 36.9–41.3 harder to start */
pairOut('#c7a','#c7c',36.9);
travel(36.93,8,{dur:.4,z:1.0});
blob(8,36.97);
say('#c8a',37.18);
popIn('#do8',37.3,'pop',.6);popIn('#pp8',37.5,null);
say('#c8b',38.52);
tl.to('#pp8',{x:-140,duration:.4,ease:'power2.in'},38.7);tl.to('#pp8',{opacity:0,duration:.1},39.05);sfx('swoosh',38.7,.6);sfx('click',39.1,.7);
unsay('#c8b',39.88);
say('#c8c',39.91);
popIn('#lk8',40.0,'click',.8);
look(37.0,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 41.3–49.75 small doses */
pairOut('#c8a','#c8c',41.3);
travel(41.33,9,{dur:.4,z:1.0});
blob(9,41.37);
say('#c9a',41.54);
[['#d9a',43.21],['#d9b',45.37],['#d9c',46.68],['#d9d',48.53]].forEach(([s,t])=>{tl.fromTo(s,{opacity:0,x:-200},{opacity:1,x:0,duration:.35,ease:'back.out(1.8)',immediateRender:false},t);sfx('pop',t,.6);});
look(41.4,...L(9,540,920),.95,.5,'power2.inOut');

/* S10 49.75–52.85 control */
unsay('#c9a',49.75);
travel(49.78,10,{dur:.4,z:1.0});
blob(10,49.82);
say('#c10a',49.98);
popIn('#sw10',50.1,'pop',.6);
say('#c10b',51.23);
tl.to('#kn10',{x:260,backgroundColor:'#2EC4B6',duration:.3,ease:'back.out(2)'},51.4);sfx('click',51.4,.9);
tl.fromTo('#cn10',{opacity:0,y:30},{opacity:1,y:0,duration:.3,immediateRender:false},51.7);sfx('ding',51.7,.6);
look(49.85,...L(10,540,920),.95,.5,'power2.inOut');

/* S11 52.85–56.08 CTA */
pairOut('#c10a','#c10b',52.85);
tl.to('#badge',{opacity:0,y:-60,duration:.3},52.85);
look(52.85,...L(9,700,500),.3,.9,'power3.inOut');sfx('whooshbig',52.85,1);
tl.to('#hudShade',{opacity:1,duration:.5},52.9);
say('#h1',53.1);
blob(11,53.2);
fly('#logo11',53.4,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(53.5,...L(11,540,820),.8,1.1,'power3.inOut');
say('#h2',54.36,{st:.07});shake(55.1,10,.3);sfx('impact',55.15,.8);
breath(55.2,56.0,.74);
tl.to({},{duration:.01},DUR-.01);
