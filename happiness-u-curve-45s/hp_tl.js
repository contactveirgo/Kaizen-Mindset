tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const stampIn=(sel,at,rot=-10)=>{tl.fromTo(sel,{opacity:0,scale:2.6,rotate:rot-15},{opacity:1,scale:1,rotate:rot,duration:.22,ease:'power4.in',immediateRender:false},at);sfx('impact',at+.22,1);shake(at+.24,20,.4);};
const bz=(t,a,b,c,d)=>{const u=1-t;return u*u*u*a+3*u*u*t*b+3*u*t*t*c+t*t*t*d;};
const cpt=s=>{ // s in 0..2 along the two curve halves -> [x,y] in svg coords
  if(s<=1)return [bz(s,70,200,280,380),bz(s,80,330,420,420)];const t=s-1;return [bz(t,380,480,560,670),bz(t,420,420,330,120)];};
const dotKF=(s0,s1,n)=>{const k=[];for(let i=0;i<=n;i++){const [x,y]=cpt(s0+(s1-s0)*i/n);k.push({x:190+x-23,y:300+y-23,duration:1/n});}return k;};

/* S1 0–4.75 hook 47 */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#n1',{opacity:0,scale:3,rotate:-10},{opacity:1,scale:1,rotate:0,duration:.28,ease:'power4.in',immediateRender:false},0);
blurTween(tl,'#n1',0,30,0,.3,VERT);
sfx('boom',0.27,1);shake(0.3,24,.5);blob(1,0.3);
tl.fromTo('#flash',{opacity:0},{opacity:.45,duration:.04,immediateRender:false},0.28);tl.to('#flash',{opacity:0,duration:.35},0.32);
say('#c1a',0.12);
say('#c1b',1.75);
popIn('#fc1',1.9,'boing',.6);
look(0.3,...L(1,540,900),1.0,1.2,'power2.inOut');
tl.to('#n1',{scale:1.12,duration:.15,yoyo:true,repeat:1},3.3);sfx('impact',3.3,.8);shake(3.32,14,.3);

/* S2 4.75–11.0 Blanchflower */
pairOut('#c1a','#c1b',4.75);
travel(4.78,2,{dur:.4,z:1.0});
blob(2,4.82);
say('#c2a',4.93);
tl.fromTo('#dl2',{opacity:0,y:-20},{opacity:1,y:0,duration:.3,immediateRender:false},5.0);sfx('tick2',5.0,.4);
popIn('#gl2',5.1,'pop',.6);tl.to('#gl2',{rotation:25,duration:5.5,ease:'none'},5.4);
say('#c2b',6.1);
pairOut('#c2a','#c2b',7.27);
say('#c2c',7.3);
say('#c2d',8.4);
tl.set('#n2',{opacity:1},8.4);count('#n2',8.4,1.2,v=>Math.round(132*v)+(v>.99?' COUNTRIES':''));sfx('riser',8.4,.4);sfx('impact',9.6,.8);
look(4.85,...L(2,540,920),.95,.5,'power2.inOut');

/* S3 11.0–14.3 a U */
pairOut('#c2c','#c2d',11.0);
travel(11.03,3,{dur:.4,z:1.0});
blob(3,11.07);
say('#c3a',11.16);
tl.set('#u3',{opacity:1},11.5);draw('#u3',11.5,1.6);sfx('swoosh',11.5,.6);
say('#c3b',13.37,{dur:.3});sfx('impact',13.45,.9);shake(13.47,16,.35);
tl.to('#u3',{scale:1.08,duration:.15,yoyo:true,repeat:1},13.4);
look(11.1,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 14.3–24.0 the curve */
pairOut('#c3a','#c3b',14.3);
travel(14.33,4,{dur:.4,z:1.0});
blob(4,14.37);
popIn('#ax4',14.45,null);
say('#c4a',14.46);
tl.set('#cv4',{opacity:1},14.8);draw('#cv4',14.8,4.0);
{const [x,y]=cpt(0);tl.set('#dt4',{x:190+x-23,y:300+y-23},0);}
popIn('#dt4',14.8,'pop',.5);popIn('#a4a',14.9,'tick',.4);
say('#c4b',16.32);
tl.to('#dt4',{keyframes:dotKF(0,1,10),ease:'none',duration:2.6},16.2);sfx('whoosh',16.3,.4);
pairOut('#c4a','#c4b',18.62);
say('#c4c',18.65);
popIn('#a4b',19.0,'ding',.6);sfx('impact',19.0,.6);tl.to('#dt4',{scale:1.5,duration:.2,yoyo:true,repeat:3},19.0);
say('#c4d',20.3);
tl.fromTo('#a4d',{opacity:0,y:20},{opacity:1,y:0,duration:.3,immediateRender:false},21.86);sfx('pop',21.86,.5);
tl.to('#dt4',{keyframes:dotKF(1,2,10),ease:'none',duration:1.8},22.1);popIn('#a4c',22.5,'tick',.4);sfx('riser',22.1,.4);
look(14.4,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 24.0–28.7 held up */
pairOut('#c4c','#c4d',23.95);
travel(23.98,5,{dur:.4,z:1.0});
blob(5,24.02);
say('#c5a',24.13);
say('#c5b',24.75);
fly('#ed5',25.0,{from:{x:-300,y:0,rotate:-10,scale:.5},amp:8,snd:'whoosh'});
fly('#jb5',25.4,{from:{x:300,y:0,rotate:10,scale:.5},amp:8,snd:'whoosh'});
popIn('#k5a',26.3,'ding',.5);popIn('#k5b',26.7,'ding',.5);
tl.fromTo('#u5',{opacity:0,scale:.5},{opacity:1,scale:1,duration:.35,ease:'back.out(2)',immediateRender:false},27.6);sfx('impact',27.7,.7);
look(24.05,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 28.7–34.85 as big as losing a job */
pairOut('#c5a','#c5b',28.7);
travel(28.73,6,{dur:.4,z:1.0});
blob(6,28.77);
say('#c6a',28.82);
tl.fromTo('#ba6',{opacity:0,scaleY:0},{opacity:1,scaleY:1,duration:.6,ease:'power2.out',immediateRender:false},29.0);sfx('pop',29.0,.5);
tl.fromTo('#la6',{opacity:0},{opacity:1,duration:.3,immediateRender:false},29.1);
say('#c6b',30.07);
tl.fromTo('#bb6',{opacity:0,scaleY:0},{opacity:1,scaleY:1,duration:.6,ease:'power2.out',immediateRender:false},31.2);sfx('pop',31.2,.5);
tl.fromTo('#lb6',{opacity:0},{opacity:1,duration:.3,immediateRender:false},33.24);sfx('tick2',33.24,.5);
popIn('#eq6',33.5,'ding',.7);
unsay('#c6b',33.2);
say('#c6c',33.24);
look(28.8,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 34.85–39.5 it climbs */
pairOut('#c6a','#c6c',34.85);
travel(34.88,7,{dur:.4,z:1.0});
blob(7,34.92);
say('#c7a',34.94);
popIn('#cv7',35.1,null);
say('#c7b',36.98);
tl.fromTo('#cr7',{opacity:1,clipPath:'inset(0 100% 0 44%)'},{clipPath:'inset(0 0% 0 44%)',duration:1.4,ease:'power2.inOut',immediateRender:false},37.2);sfx('riser',37.2,.5);
fly('#ar7',38.3,{from:{x:0,y:200,rotate:0,scale:.6},amp:12,snd:'whooshbig'});
look(34.95,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 39.5–44.5 bottom of the U */
pairOut('#c7a','#c7b',39.5);
travel(39.53,8,{dur:.4,z:1.0});
blob(8,39.57);
say('#c8a',39.64);
popIn('#u8',39.8,null);
tl.fromTo('#k8',{opacity:0,y:-200},{opacity:1,y:0,duration:.5,ease:'bounce.out',immediateRender:false},40.0);sfx('boing',40.3,.6);
say('#c8b',41.62);
stampIn('#nb8',41.7,-8);
unsay('#c8b',42.6);
tl.to('#nb8',{opacity:0,duration:.2},42.6);
say('#c8c',42.64);
tl.to('#k8',{y:-20,duration:.2,yoyo:true,repeat:3},43.0);
look(39.6,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 44.5–47.15 only way is up */
pairOut('#c8a','#c8c',44.5);
travel(44.53,9,{dur:.4,z:1.0});
blob(9,44.57);
say('#c9a',44.62);
popIn('#st9',44.75,null);
tl.fromTo('#k9',{opacity:0},{opacity:1,duration:.2,immediateRender:false},44.9);
say('#c9b',45.55);
tl.to('#k9',{keyframes:[{x:150,y:-120,duration:.3},{x:300,y:-240,duration:.3},{x:450,y:-360,duration:.3}],ease:'power1.inOut'},45.7);
sfx('tick',45.85,.5);sfx('tick',46.15,.5);sfx('tick',46.45,.5);sfx('ding',46.6,.6);
look(44.6,...L(9,540,920),.95,.5,'power2.inOut');

/* S10 47.15–51.27 CTA */
pairOut('#c9a','#c9b',47.15);
look(47.15,...L(8,700,500),.3,.9,'power3.inOut');sfx('whooshbig',47.15,1);
tl.to('#hudShade',{opacity:1,duration:.5},47.2);
say('#h1',47.3);
blob(10,47.4);
fly('#logo10',47.6,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(47.7,...L(10,540,820),.8,1.1,'power3.inOut');
say('#h2',48.59,{st:.07});shake(49.6,10,.3);sfx('impact',49.65,.8);
breath(49.8,51.2,.74);
tl.to({},{duration:.01},DUR-.01);
