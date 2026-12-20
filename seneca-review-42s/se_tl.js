tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const pops=(sel,at,st=.12,snd='pop',g=.45)=>{$$(sel).forEach((el,i)=>popIn(el,at+i*st,snd,g));};
const stampIn=(sel,at,rot=-10)=>{tl.fromTo(sel,{opacity:0,scale:2.6,rotate:rot-15},{opacity:1,scale:1,rotate:rot,duration:.22,ease:'power4.in',immediateRender:false},at);sfx('impact',at+.22,1);shake(at+.24,20,.4);};

/* S1 0–3.9 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#lp1',{opacity:0,scale:3,rotate:-8},{opacity:1,scale:1,rotate:0,duration:.28,ease:'power4.in',immediateRender:false},0);
blurTween(tl,'#lp1',0,30,0,.3,VERT);
sfx('boom',0.27,1);shake(0.3,24,.5);blob(1,0.3);
tl.fromTo(['#fl1','#gl1'],{opacity:0},{opacity:1,duration:.2,immediateRender:false},0.3);
tl.to('#fl1',{scaleX:.85,scaleY:1.1,duration:.15,yoyo:true,repeat:5,ease:'sine.inOut'},0.5);
say('#c1a',0.12);
tl.to('#fl1',{scaleY:0,opacity:0,duration:.25,ease:'power2.in'},1.5);tl.to('#gl1',{opacity:0,duration:.4},1.55);sfx('swish',1.5,.6);
say('#c1b',2.0);
tl.fromTo('#gv1',{opacity:0,y:-300,rotate:-30},{opacity:1,y:0,rotate:0,duration:.25,ease:'power4.in',immediateRender:false},2.7);sfx('impact',2.95,1);shake(2.97,18,.35);
look(0.3,...L(1,540,900),1.0,1.2,'power2.inOut');
badgeIn(2.2);

/* S2 3.9–8.6 Rome */
pairOut('#c1a','#c1b',3.9);
travel(3.93,2,{dur:.4,z:1.0});
blob(2,3.97);
say('#c2a',4.07);
fly('#bs2',4.15,{from:{x:-300,y:0,rotate:-8,scale:.6},amp:5,snd:'whoosh'});
tl.fromTo('#sn2',{opacity:0},{opacity:1,duration:.3,immediateRender:false},4.6);
say('#c2b',6.43);
fly('#cr2',6.5,{from:{x:300,y:0,rotate:8,scale:.6},amp:5,snd:'gong'});
tl.fromTo('#nr2',{opacity:0},{opacity:1,duration:.3,immediateRender:false},6.9);
look(4.0,...L(2,540,920),.95,.5,'power2.inOut');

/* S3 8.6–11.55 On Anger */
pairOut('#c2a','#c2b',8.6);
travel(8.63,3,{dur:.4,z:1.0});
blob(3,8.67);
say('#c3a',8.86);
tl.fromTo('#sc3',{opacity:0,scaleY:.1},{opacity:1,scaleY:1,duration:.5,ease:'back.out(1.6)',immediateRender:false},8.95);sfx('page',8.95,.8);
say('#c3b',10.03);
tl.to('#sc3',{rotate:-3,duration:.2,yoyo:true,repeat:1},10.3);sfx('tick2',10.3,.5);
look(8.7,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 11.55–16.6 night replay */
pairOut('#c3a','#c3b',11.55);
travel(11.58,4,{dur:.4,z:1.0});
blob(4,11.62);
say('#c4a',11.76);
popIn('#lp4',11.85,'pop',.4);popIn('#mn4',12.1,'ding',.4);
say('#c4b',13.12);
tl.fromTo('#sh4',{opacity:0,y:20},{opacity:1,y:0,duration:.4,immediateRender:false},13.2);
pairOut('#c4a','#c4b',14.72);
say('#c4c',14.75);
tl.set('#tl4',{opacity:1},14.85);draw('#tl4',14.85,.4);
$$('#tlw4 .dot').forEach((el,i)=>popIn(el,14.95+i*.1,i%2?'tick':null,.4));
tl.fromTo(['#am4','#pm4'],{opacity:0},{opacity:1,duration:.3,immediateRender:false},15.0);
tl.set('#ph4',{opacity:1},15.4);tl.to('#ph4',{x:716,duration:.9,ease:'power1.inOut'},15.4);sfx('whoosh',15.4,.4);
look(11.65,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 16.6–20.35 every word */
pairOut('#c4c',null,16.6);
travel(16.63,5,{dur:.4,z:1.0});
blob(5,16.67);
say('#c5a',16.82,{st:.32});
{const ic=$$('.ic5');popIn(ic[0],16.9,'pop',.6);popIn(ic[1],17.55,'pop',.6);
 say('#c5b',18.45);popIn(ic[2],18.5,'ding',.7);tl.to(ic[2],{scale:1.15,duration:.2,yoyo:true,repeat:3},19.0);}
look(16.7,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 20.35–26.6 Sextius */
pairOut('#c5a','#c5b',20.35);
travel(20.38,6,{dur:.4,z:1.0});
blob(6,20.42);
say('#c6a',20.58);
fly('#bs6',20.7,{from:{x:-300,y:0,rotate:-8,scale:.6},amp:5,snd:'whoosh'});
say('#c6b',22.86,{dur:.3});
tl.fromTo('#sx6',{opacity:0},{opacity:1,duration:.3,immediateRender:false},22.9);sfx('ding',22.95,.6);
pairOut('#c6a','#c6b',23.82);
say('#c6c',23.84);
tl.fromTo('#q6',{opacity:0,scale:2.4,rotate:-15},{opacity:1,scale:1,rotate:0,duration:.25,ease:'power4.in',immediateRender:false},24.0);sfx('impact',24.25,.9);shake(24.27,12,.3);
look(20.45,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 26.6–31.7 questions */
unsay('#c6c',26.6);
travel(26.63,7,{dur:.4,z:1.0});
blob(7,26.67);
{const q=$$('.q7');
 say('#c7a',26.82);tl.fromTo(q[0],{opacity:0,y:300,rotate:-8},{opacity:1,y:0,rotate:0,duration:.4,ease:'back.out(2)',immediateRender:false},26.9);sfx('page',26.9,.7);
 say('#c7b',28.59);tl.fromTo(q[1],{opacity:0,y:300},{opacity:1,y:0,duration:.4,ease:'back.out(2)',immediateRender:false},28.65);sfx('page',28.65,.7);
 pairOut('#c7a','#c7b',30.08);
 say('#c7c',30.12);tl.fromTo(q[2],{opacity:0,y:300,rotate:8},{opacity:1,y:0,rotate:0,duration:.4,ease:'back.out(2)',immediateRender:false},30.15);sfx('page',30.15,.7);
 tl.to(q,{y:-16,duration:.2,yoyo:true,repeat:1,stagger:.1},30.8);sfx('ding',30.9,.6);}
look(26.7,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 31.7–38.5 forgive */
unsay('#c7c',31.7);
travel(31.73,8,{dur:.4,z:1.0});
blob(8,31.77);
say('#c8a',31.93);
say('#c8b',33.06);
popIn('#gv8',33.2,'slash',.8);
pairOut('#c8a','#c8b',34.98);
say('#c8c',35.01);
fly('#ht8',35.1,{from:{x:0,y:-300,rotate:-10,scale:.4},amp:8,snd:'ding'});
say('#c8d',36.38);
tl.fromTo('#wn8',{opacity:0,scale:2.2},{opacity:1,scale:1,duration:.22,ease:'power4.in',immediateRender:false},36.6);sfx('impact',36.82,.8);shake(36.84,10,.25);
look(31.8,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 38.5–43.1 tonight */
pairOut('#c8c','#c8d',38.5);
travel(38.53,9,{dur:.4,z:1.0});
blob(9,38.57);
say('#c9a',38.72);
fly('#bd9',38.8,{from:{x:0,y:300,rotate:0,scale:.6},float:false,snd:'whoosh'});
popIn('#sw9',39.3,'pop',.5);
say('#c9b',39.47,{st:.18});
tl.to('#kn9',{attr:{y:118},duration:.12},39.6);sfx('click',39.6,.9);tl.fromTo('#dk9',{opacity:0},{opacity:1,duration:.2,immediateRender:false},39.65);
pairOut('#c9a','#c9b',41.44);
say('#c9c',41.47);sfx('ding',41.8,.5);
look(38.6,...L(9,540,920),.95,.5,'power2.inOut');

/* S10 43.1–45.0 sleep */
unsay('#c9c',43.1);
travel(43.13,10,{dur:.4,z:1.0});
blob(10,43.17);
say('#c10a',43.29,{st:.12});
fly('#mn10',43.3,{from:{x:0,y:200,rotate:-20,scale:.4},amp:6,snd:'swoosh'});
$$('.zz').forEach((el,i)=>{tl.fromTo(el,{opacity:0,y:30},{opacity:1,y:0,duration:.3,immediateRender:false},43.7+i*.25);sfx('blip',43.7+i*.25,.3);});
look(43.2,...L(10,540,920),.95,.4,'power2.inOut');

/* S11 45.0–48.8 CTA */
unsay('#c10a',45.0);
tl.to('#badge',{opacity:0,y:-60,duration:.3},45.0);
look(45.0,...L(9,700,500),.3,.9,'power3.inOut');sfx('whooshbig',45.0,1);
tl.to('#hudShade',{opacity:1,duration:.5},45.05);
say('#h1',45.21);
blob(11,45.35);
fly('#logo11',45.55,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(45.65,...L(11,540,820),.8,1.1,'power3.inOut');
say('#h2',46.49,{st:.07});shake(47.3,10,.3);sfx('impact',47.35,.8);
breath(47.4,48.75,.74);
tl.to({},{duration:.01},DUR-.01);
