tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const stampIn=(sel,at,rot=-10)=>{tl.fromTo(sel,{opacity:0,scale:2.6,rotate:rot-15},{opacity:1,scale:1,rotate:rot,duration:.22,ease:'power4.in',immediateRender:false},at);sfx('impact',at+.22,1);shake(at+.24,20,.4);};
{const w=$('#kw5'),CC=['#F6F1E7','#FFC23D','#2EC4B6','#FF8FAB','#4D7CFE'];for(let i=0;i<45;i++){const d=document.createElement('div');d.className='kd k5';d.style.left=(i%15)*46+'px';d.style.top=Math.floor(i/15)*110+'px';d.style.color=CC[i%5];d.innerHTML='<svg viewBox="0 0 40 76" style="width:36px;height:68px"><use href="#mini"/></svg>';w.appendChild(d);}}

/* S1 0–6.6 hook + not so fast */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#m1',{opacity:0,scale:3,rotate:-10},{opacity:1,scale:1,rotate:0,duration:.28,ease:'power4.in',immediateRender:false},0);
blurTween(tl,'#m1',0,30,0,.3,VERT);
sfx('boom',0.27,1);shake(0.3,24,.5);blob(1,0.3);
tl.fromTo('#flash',{opacity:0},{opacity:.45,duration:.04,immediateRender:false},0.28);tl.to('#flash',{opacity:0,duration:.35},0.32);
popIn('#pl1',0.4,'pop',.5);
say('#c1a',0.12);
say('#c1b',1.37);
tl.fromTo('#eq1',{opacity:0,y:30},{opacity:1,y:0,duration:.35,immediateRender:false},1.6);sfx('ding',1.7,.6);
look(0.3,...L(1,540,900),1.0,1.2,'power2.inOut');
badgeIn(2.0);
pairOut('#c1a','#c1b',3.86);
say('#c2a',3.89);
say('#c2b',5.37,{dur:.3});
stampIn('#ns1',5.4,-8);
tl.to('#eq1',{opacity:.3,duration:.3},5.7);

/* S2 6.6–13.0 the test */
pairOut('#c2a','#c2b',6.6);
tl.to('#ns1',{opacity:0,duration:.2},6.55);
travel(6.65,2,{dur:.4,z:1.0});
blob(2,6.69);
say('#c3a',6.87);
popIn('#tb2',7.0,null);
tl.fromTo('#kd2',{opacity:0,x:-200},{opacity:1,x:0,duration:.45,ease:'back.out(1.6)',immediateRender:false},7.1);sfx('swoosh',7.1,.5);
say('#c3b',8.72);
popIn('#m2a',8.8,'pop',.6);tl.fromTo('#nw2',{opacity:0},{opacity:1,duration:.3,immediateRender:false},8.9);
pairOut('#c3a','#c3b',11.18);
say('#c3c',11.21);
tl.fromTo('#wt2',{opacity:0},{opacity:1,duration:.3,immediateRender:false},11.25);sfx('tick2',11.3,.5);
popIn('#m2b',12.0,'pop',.6);popIn('#m2c',12.2,'pop',.6);
look(6.7,...L(2,540,920),.95,.5,'power2.inOut');

/* S3 13.0–19.8 the story */
unsay('#c3c',13.0);
travel(13.03,3,{dur:.4,z:1.0});
blob(3,13.07);
say('#c4a',13.25);
popIn('#gr3',13.35,'pop',.4);
tl.set('#ln3',{opacity:1},14.4);draw('#ln3',14.4,1.0);sfx('riser',14.4,.4);
say('#c4b',14.6);
pairOut('#c4a','#c4b',15.82);
say('#c4c',15.85);
popIn('#cp3',16.0,'ding',.6);
say('#c4d',17.31);
tl.fromTo('#ws3',{opacity:0,y:30},{opacity:1,y:0,duration:.3,immediateRender:false},17.5);sfx('impact',17.6,.6);
look(13.1,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 19.8–23.7 the catch */
pairOut('#c4c','#c4d',19.8);
travel(19.83,4,{dur:.4,z:1.0});
blob(4,19.87);
say('#c5a',20.01);
fly('#ca4',20.1,{from:{x:0,y:300,rotate:0,scale:.6},float:false,snd:'whoosh'});
say('#c5b',21.87);
fly('#mg4',21.95,{from:{x:200,y:-200,rotate:20,scale:.4},amp:10,snd:'pop'});
tl.fromTo('#cl4',{opacity:0},{opacity:1,duration:.3,immediateRender:false},22.2);sfx('tick2',22.2,.5);
look(19.9,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 23.7–30.55 2018: 900+ kids */
pairOut('#c5a','#c5b',23.7);
travel(23.73,5,{dur:.4,z:1.0});
blob(5,23.77);
say('#c6a',23.95);
say('#c6b',25.09);
pairOut('#c6a','#c6b',27.14);
say('#c6c',27.17);
tl.set('#n5',{opacity:1},27.2);count('#n5',27.2,1.3,v=>Math.round(900*v)+(v>.99?'+':''));sfx('riser',27.2,.4);sfx('impact',28.5,.8);
$$('.k5').forEach((el,i)=>{const at=24.2+i*.04;tl.fromTo(el,{opacity:0,y:30},{opacity:1,y:0,duration:.2,immediateRender:false},at);if(i%6==0)sfx('tick',at,.35);});
tl.fromTo('#kw5',{scale:.9},{scale:1,duration:2.5,ease:'none',immediateRender:false},24.2);
say('#c6d',28.7);
tl.to('.k5',{y:-14,duration:.2,yoyo:true,repeat:1,stagger:.015},29.2);
look(23.8,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 30.55–38.7 bars */
pairOut('#c6c','#c6d',30.55);
travel(30.58,6,{dur:.4,z:1.0});
blob(6,30.62);
say('#c7a',30.8);
tl.fromTo('#ba6',{opacity:0,scaleY:0},{opacity:1,scaleY:1,duration:.6,ease:'power2.out',immediateRender:false},31.0);sfx('pop',31.0,.5);
tl.fromTo('#la6',{opacity:0},{opacity:1,duration:.3,immediateRender:false},31.1);
tl.fromTo('#bb6',{opacity:0,scaleY:0},{opacity:1,scaleY:1,duration:.6,ease:'power2.out',immediateRender:false},31.8);sfx('pop',31.8,.5);
tl.fromTo('#lb6',{opacity:0},{opacity:1,duration:.3,immediateRender:false},31.9);popIn('#h6',32.4,'ding',.5);
say('#c7b',33.18);
pairOut('#c7a','#c7b',36.57);
say('#c7c',36.6);
tl.to('#bb6',{scaleY:1/3,duration:.6,ease:'power3.in'},36.8);tl.to('#h6',{y:170,duration:.6,ease:'power3.in'},36.8);sfx('crumble',36.8,.6);tl.call(()=>{$('#h6').textContent='⅙'},null,37.2);tl.call(()=>{$('#h6').textContent='½'},null,37.19);sfx('impact',37.4,.8);shake(37.42,12,.3);
look(30.65,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 38.7–42.95 magic vs life */
unsay('#c7c',38.7);
travel(38.73,7,{dur:.4,z:1.0});
blob(7,38.77);
say('#c8a',38.96);
popIn('#wd7',39.1,'slash',.8);
say('#c8b',40.6);
fly('#hm7',40.7,{from:{x:300,y:0,rotate:8,scale:.5},amp:6,snd:'whoosh'});
look(38.8,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 42.95–48.15 not destiny */
pairOut('#c8a','#c8b',42.95);
travel(42.98,8,{dur:.4,z:1.0});
blob(8,43.02);
say('#c9a',43.18);
tl.fromTo('#k8',{opacity:0,y:60},{opacity:1,y:0,duration:.4,ease:'back.out(2)',immediateRender:false},43.3);sfx('pop',43.3,.5);
say('#c9b',44.56);
stampIn('#nd8',44.7,-8);
pairOut('#c9a','#c9b',46.52);
tl.to('#nd8',{opacity:0,duration:.2},46.5);
say('#c9c',46.55);
tl.fromTo('#rg8',{opacity:0,scale:.4},{opacity:1,scale:1,duration:.5,ease:'back.out(1.6)',immediateRender:false},46.7);sfx('swish',46.7,.6);
tl.to('#rg8',{rotation:90,duration:1.4,ease:'none'},47.0);
look(43.05,...L(8,540,920),.95,.5,'power2.inOut');

/* S9 48.15–52.85 change environment */
unsay('#c9c',48.15);
travel(48.18,9,{dur:.4,z:1.0});
blob(9,48.22);
say('#c10a',48.39);
popIn('#m9',48.5,'pop',.6);
say('#c10b',49.32);
fly('#dr9',49.4,{from:{x:300,y:0,rotate:0,scale:.6},float:false,snd:'whoosh'});
pairOut('#c10a','#c10b',50.65);
say('#c10c',50.68);
tl.fromTo('#hd9',{opacity:0,x:-100},{opacity:1,x:0,duration:.3,immediateRender:false},50.9);
tl.to('#hd9',{x:120,duration:.4,ease:'power2.in'},51.25);
tl.to('#m9',{x:380,y:-40,rotate:200,scale:.6,duration:.5,ease:'power2.in'},51.45);tl.to('#m9',{opacity:0,duration:.1},51.95);sfx('whoosh',51.45,.6);sfx('impact',51.95,.7);
look(48.25,...L(9,540,920),.95,.5,'power2.inOut');

/* S10 52.85–56.05 CTA */
unsay('#c10c',52.85);
tl.to('#badge',{opacity:0,y:-60,duration:.3},52.85);
look(52.85,...L(8,700,500),.3,.9,'power3.inOut');sfx('whooshbig',52.85,1);
tl.to('#hudShade',{opacity:1,duration:.5},52.9);
say('#h1',53.08);
blob(10,53.2);
fly('#logo10',53.4,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(53.5,...L(10,540,820),.8,1.1,'power3.inOut');
say('#h2',54.34,{st:.07});shake(55.1,10,.3);sfx('impact',55.15,.8);
breath(55.2,56.0,.74);
tl.to({},{duration:.01},DUR-.01);
