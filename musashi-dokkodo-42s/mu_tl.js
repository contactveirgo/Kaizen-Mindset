tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const stampIn=(sel,at,rot=-10)=>{tl.fromTo(sel,{opacity:0,scale:2.6,rotate:rot-15},{opacity:1,scale:1,rotate:rot,duration:.22,ease:'power4.in',immediateRender:false},at);sfx('impact',at+.22,1);shake(at+.24,20,.4);};
const cardIn=(sel,at)=>{tl.fromTo(sel,{opacity:0,x:-260,rotate:-6},{opacity:1,x:0,rotate:0,duration:.35,ease:'back.out(1.8)',immediateRender:false},at);sfx('slash',at,.7);};
{const w=$('#g4');for(let i=0;i<21;i++){const d=document.createElement('div');d.className='cell c4';d.style.left=((i%7)*100)+'px';d.style.top=(Math.floor(i/7)*130)+'px';d.textContent=i+1;w.appendChild(d);}}

/* S1 0–5.85 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.set('#sw1a',{rotate:-28,transformOrigin:'50% 50%'},0);tl.set('#sw1b',{rotate:28,scaleX:-1,transformOrigin:'50% 50%'},0);
tl.fromTo('#sw1a',{opacity:0,x:-500},{opacity:1,x:0,duration:.25,ease:'power4.in',immediateRender:false},0);
tl.fromTo('#sw1b',{opacity:0,x:500},{opacity:1,x:0,duration:.25,ease:'power4.in',immediateRender:false},0);
sfx('slash',0.05,1);sfx('boom',0.25,1);shake(0.27,24,.5);blob(1,0.28);
tl.fromTo('#flash',{opacity:0},{opacity:.5,duration:.04,immediateRender:false},0.25);tl.to('#flash',{opacity:0,duration:.35},0.3);
say('#c1a',0.12);
tl.set('#n1',{opacity:1},0.4);count('#n1',0.4,1.4,v=>Math.round(60*v)+(v>=1?'+':''));sfx('riser',0.4,.5);sfx('impact',1.8,.8);
look(0.3,...L(1,540,880),1.0,1.2,'power2.inOut');
stampIn('#nl1',2.0,-6);
badgeIn(2.4);
say('#c1b',2.6);
tl.to('#n1',{opacity:0,scale:.6,duration:.2},3.6);
tl.set('#n1',{opacity:1,scale:1,color:'#FFC23D'},3.85);tl.fromTo('#n1',{scale:2.2},{scale:1,duration:.25,ease:'power4.in',immediateRender:false},3.85);tl.call(()=>{$('#n1').textContent='21 RULES'},null,3.85);tl.call(()=>{$('#n1').textContent='0'},null,3.84);
sfx('impact',4.1,.9);shake(4.12,14,.3);

/* S2 5.85–15.33 Musashi, 1645 */
pairOut('#c1a','#c1b',5.85);
travel(5.88,2,{dur:.4,z:1.0});
blob(2,5.92);
say('#c2a',6.02);
fly('#ms2',6.05,{from:{x:0,y:300,rotate:0,scale:.6},amp:6,snd:'whoosh'});
popIn('#nm2',6.5,'gong',.6);
say('#c2b',7.92);
tl.to('#ms2',{rotation:-4,duration:.12,yoyo:true,repeat:3},8.0);sfx('slash',8.0,.6);
pairOut('#c2a','#c2b',10.07);
say('#c2c',10.1);
tl.fromTo('#yr2',{opacity:0,scale:1.8},{opacity:1,scale:1,duration:.25,ease:'power3.in',immediateRender:false},10.15);sfx('impact',10.4,.7);
say('#c2d',13.22);
fly('#sc2',13.3,{from:{x:300,y:0,rotate:20,scale:.4},amp:6,snd:'page'});
look(5.95,...L(2,540,900),.95,.5,'power2.inOut');

/* S3 15.33–18.63 Dokkodo */
pairOut('#c2c','#c2d',15.33);
travel(15.36,3,{dur:.4,z:1.0});
blob(3,15.4);
say('#c3a',15.58);
tl.fromTo('#dk3',{opacity:0,scale:1.6},{opacity:1,scale:1,duration:.3,ease:'power4.in',immediateRender:false},15.6);sfx('brush',15.6,.8);sfx('impact',15.9,.6);
popIn('#dt3',16.2,'pop',.5);
say('#c3b',16.9);
tl.fromTo('#k3',{opacity:0,x:-200},{opacity:1,x:0,duration:1.4,ease:'none',immediateRender:false},16.95);sfx('swish',16.95,.5);
look(15.45,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 18.63–22.51 21 rules */
pairOut('#c3a','#c3b',18.63);
travel(18.66,4,{dur:.4,z:1.0});
blob(4,18.7);
say('#c4a',18.88);
tl.fromTo('.c4',{opacity:0,scale:.3},{opacity:1,scale:1,duration:.2,stagger:.04,ease:'back.out(3)',immediateRender:false},18.95);
for(let i=0;i<7;i++)sfx('tick',18.95+i*.12,.5);
popIn('#r4',19.8,'ding',.5);
say('#c4b',19.92);
tl.to('.c4',{backgroundColor:'#3A3F4B',color:'#6B7180',duration:.3,stagger:.02},20.4);sfx('crumble',20.4,.5);
look(18.75,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 22.51–28.57 three rules */
pairOut('#c4a','#c4b',22.51);
travel(22.54,5,{dur:.4,z:1.0});
blob(5,22.58);
say('#c5a',22.76);
cardIn('#r5a',22.8);
say('#c5b',24.35);cardIn('#r5b',24.4);
unsay('#c5b',25.67);
say('#c5c',25.7);cardIn('#r5c',25.75);
tl.to(['#r5a','#r5b','#r5c'],{scale:1.05,duration:.15,yoyo:true,repeat:1,stagger:.1},27.0);sfx('pop',27.0,.4);
look(22.6,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 28.57–33.75 lightly / deeply */
pairOut('#c5a','#c5c',28.57);
travel(28.6,6,{dur:.4,z:1.0});
blob(6,28.64);
say('#c6a',28.82);
fly('#bm6',28.9,{from:{x:0,y:200,rotate:0,scale:.6},float:false,snd:'whoosh'});
pairOut('#c6a',null,30.79);
say('#c6b',30.82);
popIn('#k6',30.9,'boing',.5);
tl.fromTo('#bm6',{rotation:0},{rotation:-8,duration:.4,ease:'power2.out'},31.1);
tl.to('#k6',{y:-60,duration:.4,ease:'power2.out'},31.1);
say('#c6c',32.26);
popIn('#gl6',32.3,'impact',.6);
tl.to('#bm6',{rotation:10,duration:.4,ease:'back.out(2)'},32.4);
tl.to('#k6',{y:-125,duration:.4,ease:'back.out(2)'},32.4);
tl.to('#gl6',{rotation:40,duration:1.4,ease:'none'},32.5);
look(28.7,...L(6,540,940),.95,.5,'power2.inOut');

/* S7 33.75–40.59 try it */
pairOut('#c6b','#c6c',33.75);
travel(33.78,7,{dur:.4,z:1.0});
blob(7,33.82);
say('#c7a',34.0);
say('#c7b',35.49);
popIn('#cb7',35.55,'boing',.6);tl.to('#cb7',{x:10,duration:.06,yoyo:true,repeat:7},35.9);
unsay('#c7b',37.79);
say('#c7c',37.82);
popIn('#x7',37.9,'slash',.8);shake(37.95,12,.3);
tl.to(['#cb7','#x7'],{opacity:.25,duration:.3},38.6);
fly('#ac7',38.55,{from:{x:0,y:250,rotate:-6,scale:.4},amp:6,snd:'ding'});
look(33.85,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 40.59–44.32 last days */
pairOut('#c7a','#c7c',40.59);
travel(40.62,8,{dur:.4,z:1.0});
blob(8,40.66);
say('#c8a',40.84);
tl.fromTo('#sw8',{opacity:0,y:-200,rotate:-20},{opacity:1,y:0,rotate:0,duration:.4,ease:'bounce.out',immediateRender:false},40.9);sfx('impact',41.1,.6);
say('#c8b',42.44);
fly('#sc8',42.5,{from:{x:0,y:-300,rotate:-10,scale:.4},amp:6,snd:'page'});
look(40.7,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 44.32–48.18 CTA */
pairOut('#c8a','#c8b',44.32);
tl.to('#badge',{opacity:0,y:-60,duration:.3},44.32);
look(44.32,...L(8,700,500),.3,.9,'power3.inOut');sfx('whooshbig',44.32,1);
tl.to('#hudShade',{opacity:1,duration:.5},44.37);
say('#h1',44.57);
blob(9,44.65);
fly('#logo9',44.85,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(44.95,...L(9,540,820),.8,1.1,'power3.inOut');
say('#h2',45.85,{st:.07});shake(46.6,10,.3);sfx('impact',46.65,.8);
breath(46.7,48.1,.74);
tl.to({},{duration:.01},DUR-.01);
