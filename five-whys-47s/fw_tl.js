tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const chainIn=(els,times)=>els.forEach((el,i)=>{tl.fromTo(el,{opacity:0,x:-200},{opacity:1,x:0,duration:.35,ease:'back.out(1.8)',immediateRender:false},times[i]);sfx(i==els.length-1?'impact':'pop',times[i],i==els.length-1?.8:.5);});

/* S1 0–5.58 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
$$('.w1').forEach((el,i)=>{const at=i*.2;tl.fromTo(el,{opacity:0,scale:2.5,y:-60},{opacity:1,scale:1,y:0,duration:.2,ease:'power4.in',immediateRender:false},at);sfx(i==4?'boom':'impact',at+.2,i==4?1:.5);});
shake(1.0,20,.4);blob(1,0.3);
tl.fromTo('#flash',{opacity:0},{opacity:.45,duration:.04,immediateRender:false},0.98);tl.to('#flash',{opacity:0,duration:.35},1.02);
say('#c1a',0.12);
look(0.3,...L(1,540,900),1.0,1.2,'power2.inOut');
badgeIn(2.0);
say('#c1b',2.64);
tl.to('.w1',{x:'random(-20,20)',rotate:'random(-8,8)',duration:.3,stagger:.05},3.0);

/* S2 5.58–13.96 Ohno */
pairOut('#c1a','#c1b',5.58);
travel(5.61,2,{dur:.4,z:1.0});
blob(2,5.65);
say('#c2a',5.78);
tl.fromTo('#oh2',{opacity:0,y:60},{opacity:1,y:0,duration:.4,ease:'back.out(2)',immediateRender:false},5.9);sfx('pop',5.9,.5);
say('#c2b',7.0);
popIn('#gr2',7.1,'click',.6);tl.to('#gr2',{rotation:180,duration:6,ease:'none'},7.4);
tl.fromTo('#tps2',{opacity:0,y:20},{opacity:1,y:0,duration:.3,immediateRender:false},7.6);
pairOut('#c2a','#c2b',8.68);
say('#c2c',8.7);
say('#c2d',11.34);sfx('ding',11.4,.6);
look(5.65,...L(2,540,920),.95,.5,'power2.inOut');

/* S3 13.96–24.93 the machine */
pairOut('#c2c','#c2d',13.96);
travel(13.99,3,{dur:.4,z:1.0});
blob(3,14.03);
say('#c3a',14.21);
sfx('crumble',14.5,.5);
say('#c3b',16.61);
chainIn($$('.c3'),[17.36,18.9,19.6,20.3,21.5]);
pairOut('#c3a',null,18.43);
say('#c3c',18.46);
unsay('#c3b',21.36);
say('#c3d',21.39);
tl.to('.c3:last-child',{scale:1.08,duration:.2,yoyo:true,repeat:3},22.0);
look(14.05,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 24.93–29.13 fuse vs strainer */
pairOut('#c3c','#c3d',24.93);
travel(24.96,4,{dur:.4,z:1.0});
blob(4,25.0);
say('#c4a',25.18);
popIn('#fu4',25.3,'pop',.5);
popIn('#x4',26.2,'slash',.8);
say('#c4b',27.12);
fly('#sr4',27.2,{from:{x:300,y:0,rotate:30,scale:.5},amp:6,snd:'whoosh'});
popIn('#ok4',27.9,'ding',.7);
look(25.0,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 29.13–32.47 gym */
pairOut('#c4a','#c4b',29.13);
travel(29.16,5,{dur:.4,z:1.0});
blob(5,29.2);
say('#c5a',29.38);
popIn('#db5',29.5,'pop',.5);
say('#c5b',30.52);
tl.to('#db5',{opacity:.45,duration:.5},30.6);
unsay('#c5b',31.46);
say('#c5c',31.49);
popIn('#zz5',31.6,'boing',.6);
look(29.2,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 32.47–40.04 your why chain */
pairOut('#c5a','#c5c',32.47);
travel(32.5,6,{dur:.4,z:1.0});
blob(6,32.54);
chainIn($$('.c6'),[32.6,33.4,35.0,36.9,39.0]);
say('#c6a',32.72);
say('#c6b',34.66);
pairOut('#c6a','#c6b',36.25);
say('#c6c',36.28);
say('#c6d',38.73);
look(32.55,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 40.04–44.8 phone outside */
pairOut('#c6c','#c6d',40.04);
travel(40.07,7,{dur:.4,z:1.0});
blob(7,40.11);
say('#c7a',40.29);
popIn('#dr7',40.4,'pop',.5);
say('#c7b',42.21);
fly('#ph7',42.3,{from:{x:-300,y:0,rotate:-10,scale:.5},amp:4,snd:'whoosh'});
tl.fromTo('#cb7',{opacity:0},{opacity:1,duration:.3,immediateRender:false},42.8);sfx('click',42.9,.7);
look(40.15,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 44.8–49.85 ask why */
pairOut('#c7a','#c7b',44.8);
travel(44.83,8,{dur:.4,z:1.0});
blob(8,44.87);
say('#c8a',45.05);
popIn('#w8',45.2,'impact',.7);
say('#c8b',47.71);
pairOut('#c8a','#c8b',48.64);
say('#c8c',48.66);
popIn('#x8',48.8,'impact',.9);shake(48.85,14,.3);
look(44.9,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 49.85–53.67 CTA */
unsay('#c8c',49.85);
tl.to('#badge',{opacity:0,y:-60,duration:.3},49.85);
look(49.85,...L(7,700,500),.3,.9,'power3.inOut');sfx('whooshbig',49.85,1);
tl.to('#hudShade',{opacity:1,duration:.5},49.9);
say('#h1',50.1);
blob(9,50.2);
fly('#logo9',50.4,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(50.5,...L(9,540,820),.8,1.1,'power3.inOut');
say('#h2',51.4,{st:.07});shake(52.2,10,.3);sfx('impact',52.25,.8);
breath(52.3,53.6,.74);
tl.to({},{duration:.01},DUR-.01);
