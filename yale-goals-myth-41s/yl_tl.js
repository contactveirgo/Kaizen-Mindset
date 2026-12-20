tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const stampIn=(sel,at,rot=-10)=>{tl.fromTo(sel,{opacity:0,scale:2.6,rotate:rot-15},{opacity:1,scale:1,rotate:rot,duration:.22,ease:'power4.in',immediateRender:false},at);sfx('impact',at+.22,1);shake(at+.24,20,.4);};
{const w=$('#gd2');for(let i=0;i<100;i++){const d=document.createElement('div');d.className='dt d2'+(i<3?' g2':'');d.style.left=((i%10)*60+10)+'px';d.style.top=(Math.floor(i/10)*60+10)+'px';if(i<3)d.style.background='#FFC23D';w.appendChild(d);}}

/* S1 0–4.65 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#fd1',{opacity:0,scale:2.4,rotate:-8},{opacity:1,scale:1,rotate:0,duration:.28,ease:'power4.in',immediateRender:false},0);
blurTween(tl,'#fd1',0,30,0,.3,VERT);
sfx('boom',0.27,1);shake(0.3,24,.5);blob(1,0.3);
tl.fromTo('#flash',{opacity:0},{opacity:.45,duration:.04,immediateRender:false},0.28);tl.to('#flash',{opacity:0,duration:.35},0.32);
say('#c1a',0.12);
look(0.3,...L(1,540,900),1.0,1.2,'power2.inOut');
badgeIn(2.0);
say('#c1b',2.29);
stampIn('#nf1',2.4,-8);

/* S2 4.65–13.27 3% vs 97% */
pairOut('#c1a','#c1b',4.65);
travel(4.68,2,{dur:.4,z:1.0});
blob(2,4.72);
say('#c2a',4.85);
$$('.d2').forEach((el,i)=>{const at=5.0+i*.012;tl.fromTo(el,{opacity:0,scale:0},{opacity:1,scale:1,duration:.15,immediateRender:false},at);if(i%20==0)sfx('tick',at,.3);});
say('#c2b',7.23);
tl.to('.g2',{scale:1.6,duration:.25,yoyo:true,repeat:3},7.4);sfx('ding',7.4,.6);
tl.fromTo('#p2a',{opacity:0,y:20},{opacity:1,y:0,duration:.3,immediateRender:false},7.5);
pairOut('#c2a','#c2b',9.94);
say('#c2c',9.97);
tl.to('.d2:not(.g2)',{opacity:.25,duration:.4},10.2);
tl.to('.g2',{scale:2.2,duration:.5,ease:'back.out(3)'},10.4);sfx('impact',10.5,.8);
say('#c2d',11.4);
look(4.75,...L(2,540,920),.95,.5,'power2.inOut');

/* S3 13.27–19.25 repeated, not found */
pairOut('#c2c','#c2d',13.27);
travel(13.3,3,{dur:.4,z:1.0});
blob(3,13.34);
say('#c3a',13.52);
popIn('#mc3',13.6,'pop',.6);
say('#c3b',15.65);
fly('#sh3',15.7,{from:{x:300,y:0,rotate:0,scale:.6},float:false,snd:'whoosh'});
popIn('#mg3',16.2,'blip',.5);tl.to('#mg3',{x:-200,y:200,duration:1.0,ease:'sine.inOut',yoyo:true,repeat:1},16.5);
unsay('#c3b',17.17);
say('#c3c',17.2);
popIn('#qm3',17.4,'boing',.6);
look(13.35,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 19.25–25.3 Matthews */
pairOut('#c3a','#c3c',19.25);
travel(19.28,4,{dur:.4,z:1.0});
blob(4,19.32);
say('#c4a',19.5);
tl.fromTo('#gm4',{opacity:0,y:60},{opacity:1,y:0,duration:.4,ease:'back.out(2)',immediateRender:false},19.6);sfx('pop',19.6,.5);
say('#c4b',21.0);
fly('#cb4',21.1,{from:{x:300,y:0,rotate:10,scale:.5},amp:6,snd:'whoosh'});
unsay('#c4b',22.46);
say('#c4c',22.49);
tl.set('#n4',{opacity:1},23.37);count('#n4',23.37,1.0,v=>Math.round(149*v)+' PEOPLE');sfx('riser',23.37,.4);sfx('impact',24.4,.6);
look(19.35,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 25.3–29.28 5 groups */
pairOut('#c4a','#c4c',25.3);
travel(25.33,5,{dur:.4,z:1.0});
blob(5,25.37);
say('#c5a',25.54);
['#b5a','#b5b','#b5c','#b5d'].forEach((s,i)=>{tl.fromTo(s,{opacity:0,scaleY:0},{opacity:1,scaleY:1,duration:.45,ease:'power2.out',immediateRender:false},25.7+i*.3);sfx('pop',25.7+i*.3,.4);});
say('#c5b',27.15);
tl.fromTo('#b5e',{opacity:0,scaleY:0},{opacity:1,scaleY:1,duration:.6,ease:'back.out(1.6)',immediateRender:false},27.4);sfx('riser',27.4,.4);sfx('impact',28.0,.8);
popIn('#cr5',28.1,'ding',.7);
look(25.4,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 29.28–33.75 weekly report */
pairOut('#c5a','#c5b',29.28);
travel(29.31,6,{dur:.4,z:1.0});
blob(6,29.35);
say('#c6a',29.53);
popIn('#nt6',29.6,'page',.5);
say('#c6b',31.05);
tl.fromTo('#ar6',{opacity:0,x:-60},{opacity:1,x:0,duration:.3,immediateRender:false},31.3);sfx('whoosh',31.3,.5);
tl.fromTo('#fr6',{opacity:0,y:60},{opacity:1,y:0,duration:.4,ease:'back.out(2)',immediateRender:false},31.6);sfx('pop',31.6,.5);
popIn('#wk6',32.4,'ding',.6);
look(29.4,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 33.75–38.52 +78% */
pairOut('#c6a','#c6b',33.75);
travel(33.78,7,{dur:.4,z:1.0});
blob(7,33.82);
say('#c7a',34.0);
tl.fromTo('#ba7',{opacity:0,scaleY:0},{opacity:1,scaleY:1,duration:.5,immediateRender:false},34.2);tl.fromTo('#la7',{opacity:0},{opacity:1,duration:.3,immediateRender:false},34.25);sfx('pop',34.2,.5);
tl.fromTo('#bb7',{opacity:0,scaleY:0},{opacity:1,scaleY:1,duration:.7,ease:'back.out(1.5)',immediateRender:false},34.7);tl.fromTo('#lb7',{opacity:0},{opacity:1,duration:.3,immediateRender:false},34.75);sfx('riser',34.7,.4);
popIn('#pc7',35.4,'impact',.8);shake(35.45,12,.3);
say('#c7b',36.2);
look(33.85,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 38.52–43.6 Friday */
pairOut('#c7a','#c7b',38.52);
travel(38.55,8,{dur:.4,z:1.0});
blob(8,38.59);
say('#c8a',38.77);
fly('#ph8',38.9,{from:{x:0,y:300,rotate:-8,scale:.5},float:false,snd:'whoosh'});
say('#c8b',40.28);
popIn('#m8a',40.6,'blip',.7);
unsay('#c8b',41.25);
say('#c8c',41.28);
popIn('#m8b',41.8,'blip',.7);
popIn('#fr8',42.2,'ding',.6);
look(38.6,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 43.6–46.88 CTA */
pairOut('#c8a','#c8c',43.6);
tl.to('#badge',{opacity:0,y:-60,duration:.3},43.6);
look(43.6,...L(7,700,500),.3,.9,'power3.inOut');sfx('whooshbig',43.6,1);
tl.to('#hudShade',{opacity:1,duration:.5},43.65);
say('#h1',43.9);
blob(9,44.0);
fly('#logo9',44.2,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(44.3,...L(9,540,820),.8,1.1,'power3.inOut');
say('#h2',45.16,{st:.07});shake(45.9,10,.3);sfx('impact',45.95,.8);
breath(46.0,46.82,.74);
tl.to({},{duration:.01},DUR-.01);
