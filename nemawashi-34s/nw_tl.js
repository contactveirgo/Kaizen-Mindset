tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const stampIn=(sel,at,rot=-10)=>{tl.fromTo(sel,{opacity:0,scale:2.6,rotate:rot-15},{opacity:1,scale:1,rotate:rot,duration:.22,ease:'power4.in',immediateRender:false},at);sfx('impact',at+.22,1);shake(at+.24,20,.4);};
{const w=$('#wk7');['WK<br>1','WK<br>2','WK<br>3','THE<br>ASK'].forEach((t,i)=>{const d=document.createElement('div');d.className='wk c7';d.style.left=(i*183)+'px';d.style.top='0px';d.innerHTML=t;if(i===3){d.style.background='#FFC23D';}w.appendChild(d);});}

/* S1 0–4.7 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#tb1',{opacity:0,scale:2.2,y:-150},{opacity:1,scale:1,y:0,duration:.28,ease:'power4.in',immediateRender:false},0);
blurTween(tl,'#tb1',0,30,0,.3,VERT);
sfx('boom',0.27,1);shake(0.3,24,.5);blob(1,0.3);
tl.fromTo('#flash',{opacity:0},{opacity:.45,duration:.04,immediateRender:false},0.28);tl.to('#flash',{opacity:0,duration:.35},0.32);
say('#c1a',0.12);
['#p1a','#p1b','#p1c'].forEach((p,i)=>{tl.fromTo(p,{opacity:0,y:80},{opacity:1,y:0,duration:.3,ease:'back.out(2)',immediateRender:false},0.45+i*.12);sfx('pop',0.45+i*.12,.4);});
popIn('#ex1',1.0,'boing',.6);tl.to('#ex1',{rotation:8,duration:.08,yoyo:true,repeat:5},1.3);
tl.to('#ex1',{opacity:0,scale:.3,duration:.2},2.1);
stampIn('#ns1',2.2,-6);
look(0.3,...L(1,540,880),1.0,1.2,'power2.inOut');
badgeIn(2.6);
say('#c1b',3.41);

/* S2 4.7–7.72 根回し */
pairOut('#c1a','#c1b',4.7);
travel(4.73,2,{dur:.4,z:1.0});
blob(2,4.77);
say('#c2a',4.94);
tl.fromTo('#kj2',{opacity:0,scale:1.6},{opacity:1,scale:1,duration:.3,ease:'power4.in',immediateRender:false},4.97);sfx('brush',4.97,.8);sfx('impact',5.27,.6);
popIn('#ro2',5.6,'pop',.5);
say('#c2b',6.24);
tl.to('#kj2',{y:-20,duration:.3,yoyo:true,repeat:1,ease:'sine.inOut'},6.3);
look(4.8,...L(2,540,920),.95,.5,'power2.inOut');

/* S3 7.72–14.27 tree */
pairOut('#c2a','#c2b',7.72);
travel(7.75,3,{dur:.4,z:1.0});
blob(3,7.79);
say('#c3a',7.97);
fly('#tr3',8.0,{from:{x:0,y:250,rotate:0,scale:.5},amp:4,snd:'whoosh'});
say('#c3b',9.2);
popIn('#sv3',9.4,'pop',.5);
unsay('#c3b',10.81);
say('#c3c',10.84);
tl.fromTo('#dg3',{opacity:0,scale:.6},{opacity:1,scale:1,duration:.5,immediateRender:false},10.9);
for(let i=0;i<4;i++){tl.to('#sv3',{y:40,rotation:-15,duration:.18,yoyo:true,repeat:1},11.0+i*.6);sfx('crumble',11.1+i*.6,.4);}
tl.to('#tr3',{y:-40,duration:1.0,ease:'power2.inOut'},13.2);sfx('riser',13.2,.4);
look(7.85,...L(3,540,940),.95,.5,'power2.inOut');

/* S4 14.27–21.62 Toyota 1-on-1 */
pairOut('#c3a','#c3c',14.27);
travel(14.3,4,{dur:.4,z:1.0});
blob(4,14.34);
say('#c4a',14.52);
popIn('#ty4',14.6,'impact',.6);
popIn('#dc4',15.1,'page',.5);
['#q4a','#q4b','#q4c','#q4d'].forEach((p,i)=>popIn(p,15.4+i*.15,'pop',.4));
say('#c4b',16.83);
tl.to('#ty4',{opacity:0,duration:.3},18.6);
unsay('#c4b',18.91);
say('#c4c',18.94);
[['#l4a','#q4a',18.94],['#l4b','#q4b',19.45],['#l4c','#q4c',19.95],['#l4d','#q4d',20.48]].forEach(([l,q,t])=>{tl.set(l,{opacity:1},t);tl.fromTo(l,{strokeDashoffset:340},{strokeDashoffset:0,duration:.35,immediateRender:false},t);tl.to(q,{scale:1.25,duration:.15,yoyo:true,repeat:1},t+.2);sfx('blip',t,.6);});
look(14.38,...L(4,540,960),.95,.5,'power2.inOut');

/* S5 21.62–26.7 worries, fix, yes */
pairOut('#c4a','#c4c',21.62);
travel(21.65,5,{dur:.4,z:1.0});
blob(5,21.69);
say('#c5a',21.87);
popIn('#dc5',21.9,'page',.5);
['#w5a','#w5b','#w5c'].forEach((w,i)=>popIn(w,22.1+i*.2,'boing',.4));
say('#c5b',23.0);
fly('#pn5',23.05,{from:{x:250,y:0,rotate:30,scale:.4},float:false,snd:'swish'});
tl.to('#pn5',{x:-60,y:30,duration:.15,yoyo:true,repeat:5},23.4);sfx('brush',23.4,.5);
tl.to(['#w5a','#w5b','#w5c'],{opacity:0,scale:.2,duration:.25,stagger:.1},23.6);
unsay('#c5b',24.19);
say('#c5c',24.22);
tl.to('#pn5',{opacity:0,duration:.2},24.3);
stampIn('#ys5',24.4,-10);sfx('ding',24.7,.6);
look(21.72,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 26.7–30.88 raise */
pairOut('#c5a','#c5c',26.7);
travel(26.73,6,{dur:.4,z:1.0});
blob(6,26.77);
say('#c6a',26.96);
popIn('#dl6',27.0,'blip',.6);
tl.fromTo('#ar6',{opacity:0,y:80},{opacity:1,y:0,duration:.4,ease:'back.out(2)',immediateRender:false},27.3);sfx('riser',27.3,.4);
say('#c6b',28.48);
fly('#rv6',28.5,{from:{x:0,y:250,rotate:8,scale:.4},float:false,snd:'whoosh'});
popIn('#x6',29.2,'slash',.8);shake(29.25,12,.3);
look(26.8,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 30.88–34.77 weeks before, proof */
pairOut('#c6a','#c6b',30.88);
travel(30.91,7,{dur:.4,z:1.0});
blob(7,30.95);
say('#c7a',31.13);
tl.fromTo('.c7',{opacity:0,y:60},{opacity:1,y:0,duration:.25,stagger:.18,ease:'back.out(2)',immediateRender:false},31.2);
for(let i=0;i<4;i++)sfx('tick',31.2+i*.18,.5);
tl.fromTo('#ar7',{opacity:0,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0 0% 0 0)',duration:.8,immediateRender:false},31.9);sfx('swoosh',31.9,.5);
say('#c7b',33.01);
fly('#pf7',33.05,{from:{x:0,y:250,rotate:-8,scale:.4},amp:6,snd:'impact'});
look(30.98,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 34.77–38.58 CTA */
pairOut('#c7a','#c7b',34.77);
tl.to('#badge',{opacity:0,y:-60,duration:.3},34.77);
look(34.77,...L(7,700,500),.3,.9,'power3.inOut');sfx('whooshbig',34.77,1);
tl.to('#hudShade',{opacity:1,duration:.5},34.82);
say('#h1',35.02);
blob(8,35.1);
fly('#logo8',35.3,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(35.4,...L(8,540,820),.8,1.1,'power3.inOut');
say('#h2',36.3,{st:.07});shake(37.0,10,.3);sfx('impact',37.05,.8);
breath(37.1,38.5,.74);
tl.to({},{duration:.01},DUR-.01);
