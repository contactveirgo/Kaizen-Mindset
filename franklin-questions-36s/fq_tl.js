tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};

/* S1 0–4.9 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#q1a',{opacity:0,scale:3,rotate:-20},{opacity:1,scale:1,rotate:-10,duration:.28,ease:'power4.in',immediateRender:false},0);
blurTween(tl,'#q1a',0,30,0,.3,VERT);
sfx('boom',0.27,1);shake(0.3,24,.5);blob(1,0.3);
tl.fromTo('#flash',{opacity:0},{opacity:.45,duration:.04,immediateRender:false},0.28);tl.to('#flash',{opacity:0,duration:.35},0.32);
tl.fromTo('#q1b',{opacity:0,scale:3,rotate:20},{opacity:1,scale:1,rotate:10,duration:.28,ease:'power4.in',immediateRender:false},0.55);sfx('impact',0.83,.8);
say('#c1a',0.12);
say('#c1b',1.8);
look(0.3,...L(1,540,900),1.0,1.2,'power2.inOut');
badgeIn(2.2);
pairOut('#c1a','#c1b',2.8);
say('#c1c',2.84);
fly('#bf1',2.9,{from:{x:0,y:300,rotate:0,scale:.5},amp:8,snd:'whoosh'});

/* S2 4.9–11.13 schedule */
unsay('#c1c',4.9);
travel(4.93,2,{dur:.4,z:1.0});
blob(2,4.97);
say('#c2a',5.12);
fly('#sc2',5.2,{from:{x:0,y:300,rotate:-8,scale:.5},float:false,snd:'page'});
say('#c2b',6.61);
pairOut('#c2a','#c2b',8.5);
say('#c2c',8.53);
popIn('#qa2',8.9,'pop',.6);popIn('#qb2',9.3,'pop',.6);
say('#c2d',9.5);sfx('ding',9.6,.6);
look(5.0,...L(2,540,920),.95,.5,'power2.inOut');

/* S3 11.13–14.31 morning */
pairOut('#c2c','#c2d',11.13);
travel(11.16,3,{dur:.4,z:1.0});
blob(3,11.2);
say('#c3a',11.38);
tl.fromTo('#sn3',{opacity:0,y:100},{opacity:1,y:0,duration:.7,ease:'power2.out',immediateRender:false},11.4);sfx('riser',11.4,.4);
say('#c3b',12.57);
fly('#qq3',12.6,{from:{x:0,y:200,rotate:0,scale:.6},float:false,snd:'pop'});
look(11.25,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 14.31–17.37 night */
pairOut('#c3a','#c3b',14.31);
travel(14.34,4,{dur:.4,z:1.0});
blob(4,14.38);
say('#c4a',14.56);
popIn('#mn4',14.65,'blip',.5);
say('#c4b',15.78);
fly('#qq4',15.8,{from:{x:0,y:200,rotate:0,scale:.6},float:false,snd:'pop'});
look(14.4,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 17.37–21.35 aim + check */
pairOut('#c4a','#c4b',17.37);
travel(17.4,5,{dur:.4,z:1.0});
blob(5,17.44);
popIn('#tg5',17.6,'pop',.6);
say('#c5a',18.14);
tl.fromTo('#ar5',{opacity:0,x:300},{opacity:1,x:0,duration:.3,ease:'power3.in',immediateRender:false},18.5);sfx('whoosh',18.5,.6);sfx('impact',18.8,.8);shake(18.82,10,.25);
say('#c5b',19.8);
popIn('#ck5',19.9,'ding',.7);
look(17.45,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 21.35–24.79 7 days */
pairOut('#c5a','#c5b',21.35);
travel(21.38,6,{dur:.4,z:1.0});
blob(6,21.42);
say('#c6a',21.6);
popIn('#t6',21.7,'impact',.6);
say('#c6b',22.51);
$$('.d6').forEach((el,i)=>{const at=22.6+i*.14;tl.fromTo(el,{opacity:0,y:40},{opacity:1,y:0,duration:.25,ease:'back.out(2)',immediateRender:false},at);sfx('tick',at,.45);});
look(21.45,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 24.79–30.0 how */
pairOut('#c6a','#c6b',24.79);
travel(24.82,7,{dur:.4,z:1.0});
blob(7,24.86);
say('#c7a',25.04);
popIn('#np7',25.1,'page',.5);
tl.fromTo('#la7',{opacity:1,scaleX:0},{scaleX:1,duration:.9,ease:'power1.inOut',immediateRender:false},25.8);sfx('brush',25.8,.6);
say('#c7b',27.89);
tl.fromTo('#lb7',{opacity:1,scaleX:0},{scaleX:1,duration:.9,ease:'power1.inOut',immediateRender:false},28.2);sfx('brush',28.2,.6);
look(24.9,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 30.0–36.75 write it down, small counts */
pairOut('#c7a','#c7b',30.0);
travel(30.03,8,{dur:.4,z:1.0});
blob(8,30.07);
say('#c8a',30.25);
fly('#ph8',30.3,{from:{x:300,y:0,rotate:12,scale:.5},amp:6,snd:'whoosh'});
say('#c8b',31.06);
pairOut('#c8a','#c8b',32.7);
say('#c8c',32.73);
popIn('#s8a',33.6,'pop',.6);popIn('#s8b',34.55,'pop',.6);popIn('#s8c',35.65,'ding',.7);
look(30.1,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 36.75–38.25 comment */
unsay('#c8c',36.75);
travel(36.78,9,{dur:.35,z:1.0});
blob(9,36.82);
say('#c9a',37.0,{dur:.3});
tl.fromTo('#bu9',{opacity:0,scale:.3,rotate:-10},{opacity:1,scale:1,rotate:0,duration:.35,ease:'back.out(2.5)',immediateRender:false},37.02);sfx('pop',37.02,.8);sfx('ding',37.4,.7);
look(36.85,...L(9,540,920),.95,.4,'power2.inOut');

/* S10 38.25–41.93 CTA */
unsay('#c9a',38.25);
tl.to('#badge',{opacity:0,y:-60,duration:.3},38.25);
look(38.25,...L(8,700,500),.3,.9,'power3.inOut');sfx('whooshbig',38.25,1);
tl.to('#hudShade',{opacity:1,duration:.5},38.3);
say('#h1',38.5);
blob(10,38.6);
fly('#logo10',38.8,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(38.9,...L(10,540,820),.8,1.1,'power3.inOut');
say('#h2',39.76,{st:.07});shake(40.5,10,.3);sfx('impact',40.55,.8);
breath(40.6,41.88,.74);
tl.to({},{duration:.01},DUR-.01);
