tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const stampIn=(sel,at,rot=-10)=>{tl.fromTo(sel,{opacity:0,scale:2.6,rotate:rot-15},{opacity:1,scale:1,rotate:rot,duration:.22,ease:'power4.in',immediateRender:false},at);sfx('impact',at+.22,1);shake(at+.24,20,.4);};
{const w=$('#bk7');[[0,400],[170,400],[340,400],[85,290],[255,290],[170,180]].forEach(([x,y],i)=>{const d=document.createElement('div');d.className='blk b7';d.style.left=x+'px';d.style.top=y+'px';w.appendChild(d);});}

/* S1 0–6.27 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#car1',{opacity:0,x:-900},{opacity:1,x:0,duration:.3,ease:'power4.out',immediateRender:false},0);
sfx('whooshbig',0,1);sfx('impact',0.3,.8);shake(0.32,20,.4);blob(1,0.3);
tl.fromTo('#flash',{opacity:0},{opacity:.4,duration:.04,immediateRender:false},0.3);tl.to('#flash',{opacity:0,duration:.35},0.34);
say('#c1a',0.12);
say('#c1b',1.63);
tl.set('#age1',{opacity:1},1.7);count('#age1',1.7,.9,v=>Math.round(61*v));sfx('riser',1.7,.4);sfx('impact',2.6,.7);
stampIn('#yr1',2.75,-6);
look(0.3,...L(1,540,880),1.0,1.2,'power2.inOut');
pairOut('#c1a','#c1b',3.54);
say('#c1c',3.57);
tl.to('#car1',{x:900,opacity:0,duration:.5,ease:'power3.in'},3.9);sfx('whoosh',3.9,.6);
say('#c1d',4.6);

/* S2 6.27–13.3 Jaques 1965 */
pairOut('#c1c','#c1d',6.27);
travel(6.3,2,{dur:.4,z:1.0});
blob(2,6.34);
say('#c2a',6.42);
fly('#jr2',6.5,{from:{x:-300,y:0,rotate:-15,scale:.5},amp:6,snd:'page'});
popIn('#y2',7.0,'impact',.6);
say('#c2b',7.91);
unsay('#c2b',10.97);
say('#c2c',11.0);
fly('#pl2',11.1,{from:{x:250,y:0,rotate:30,scale:.4},amp:8,snd:'pop'});
look(6.38,...L(2,540,900),.95,.5,'power2.inOut');

/* S3 13.3–19.52 Mozart, Raphael */
pairOut('#c2a','#c2c',13.3);
travel(13.33,3,{dur:.4,z:1.0});
blob(3,13.37);
say('#c3a',13.55);
fly('#f3a',13.6,{from:{x:-250,y:0,rotate:-12,scale:.5},amp:4,snd:'pop'});
fly('#f3b',14.3,{from:{x:250,y:0,rotate:12,scale:.5},amp:4,snd:'pop'});
say('#c3b',15.68);
tl.to(['#f3a','#f3b'],{filter:'grayscale(1) brightness(.6)',duration:.4},15.7);sfx('gong',15.7,.5);
unsay('#c3b',17.24);
say('#c3c',17.27);
tl.fromTo('#ar3',{opacity:0,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0 0% 0 0)',duration:.6,immediateRender:false},17.3);sfx('swoosh',17.3,.6);
look(13.4,...L(3,540,900),.95,.5,'power2.inOut');

/* S4 19.52–25.35 not cars, time */
pairOut('#c3a','#c3c',19.52);
travel(19.55,4,{dur:.4,z:1.0});
blob(4,19.59);
say('#c4a',19.77);
tl.fromTo('#car4',{opacity:0,x:-300},{opacity:1,x:0,duration:.35,ease:'power3.out',immediateRender:false},19.8);sfx('whoosh',19.8,.6);
popIn('#x4',20.8,'slash',.8);shake(20.85,12,.3);
tl.to(['#car4','#x4'],{opacity:.25,duration:.3},22.3);
say('#c4b',22.56);
fly('#hg4',22.6,{from:{x:0,y:250,rotate:0,scale:.5},float:false,snd:'whoosh'});
tl.fromTo('#st4',{scaleY:1,transformOrigin:'50% 100%'},{scaleY:.15,duration:2.4,ease:'none',immediateRender:false},22.9);
tl.fromTo('#sb4',{scaleY:.3,transformOrigin:'50% 100%'},{scaleY:1,duration:2.4,ease:'none',immediateRender:false},22.9);
for(let i=0;i<5;i++)sfx('tick',23.0+i*.5,.4);
look(19.6,...L(4,540,900),.95,.5,'power2.inOut');

/* S5 25.35–29.79 deeper */
pairOut('#c4a','#c4b',25.35);
travel(25.38,5,{dur:.4,z:1.0});
blob(5,25.42);
say('#c5a',25.6);
popIn('#cv5b',25.7,'brush',.6);
say('#c5b',27.3);
tl.to('#cv5b',{opacity:0,y:-60,rotation:-8,duration:.35},27.3);sfx('page',27.3,.5);
fly('#cv5',27.4,{from:{x:0,y:200,rotate:0,scale:.6},amp:4,snd:'ding'});
look(25.45,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 29.79–39.8 survey */
pairOut('#c5a','#c5b',29.79);
travel(29.82,6,{dur:.4,z:1.0});
blob(6,29.86);
say('#c6a',30.04);
['#m6a','#m6b','#m6c','#m6d'].forEach((m,i)=>popIn(m,30.2+i*.15,'pop',.4));
say('#c6b',32.14);
tl.to(['#m6b','#m6c','#m6d'],{opacity:.3,duration:.3},32.4);
tl.to('#m6a',{color:'#FFC23D',scale:1.15,duration:.3},32.4);sfx('ding',32.4,.6);
popIn('#q6',32.6,'impact',.6);
pairOut('#c6a','#c6b',36.72);
say('#c6c',36.75);
['#e6a','#e6b','#e6c'].forEach((e,i)=>popIn(e,37.0+i*.3,'blip',.5));
say('#c6d',38.83);
tl.to('#q6',{opacity:0,duration:.3},38.8);
look(29.9,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 39.8–45.48 build */
pairOut('#c6c','#c6d',39.8);
travel(39.83,7,{dur:.4,z:1.0});
blob(7,39.87);
say('#c7a',40.05);
popIn('#car7',40.2,'whoosh',.5);

tl.to('#car7',{x:400,opacity:0,duration:.5,ease:'power3.in'},41.3);sfx('whoosh',41.3,.6);
say('#c7b',42.19);
tl.fromTo('.b7',{opacity:0,y:-300},{opacity:1,y:0,duration:.3,stagger:.3,ease:'bounce.out',immediateRender:false},42.3);
for(let i=0;i<6;i++)sfx('click',42.5+i*.3,.6);
unsay('#c7b',44.25);
say('#c7c',44.28);
tl.to('.b7',{y:-20,duration:.15,yoyo:true,repeat:1,stagger:.05},44.3);sfx('ding',44.3,.6);
look(39.9,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 45.48–49.69 CTA */
pairOut('#c7a','#c7c',45.48);
look(45.48,...L(7,700,500),.3,.9,'power3.inOut');sfx('whooshbig',45.48,1);
tl.to('#hudShade',{opacity:1,duration:.5},45.53);
say('#h1',45.73);
blob(8,45.8);
fly('#logo8',46.0,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(46.1,...L(8,540,820),.8,1.1,'power3.inOut');
say('#h2',47.02,{st:.06});shake(47.8,10,.3);sfx('impact',47.85,.8);
breath(47.9,49.6,.74);
tl.to({},{duration:.01},DUR-.01);
