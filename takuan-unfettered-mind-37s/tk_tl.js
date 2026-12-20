tl.fromTo('#bgfx .mote',{y:0},{y:-900,rotate:'+=180',duration:DUR,ease:'none'},0);
tl.to('#bgfx .grid',{x:-120,y:120,duration:DUR,ease:'none'},0);
const badgeIn=at=>{tl.fromTo('#badge',{opacity:0,y:-80,scale:.7},{opacity:1,y:0,scale:1,duration:.45,ease:'back.out(2)',immediateRender:false},at);sfx('swoosh',at,.6);};
const pairOut=(a,b,at)=>{unsay(a,at);if(b)unsay(b,at);};
const popIn=(sel,at,snd='pop',g=.6)=>{tl.fromTo(sel,{opacity:0,scale:.3},{opacity:1,scale:1,duration:.3,ease:'back.out(3)',immediateRender:false},at);if(snd)sfx(snd,at,g);};
const stampIn=(sel,at,rot=-10)=>{tl.fromTo(sel,{opacity:0,scale:2.6,rotate:rot-15},{opacity:1,scale:1,rotate:rot,duration:.22,ease:'power4.in',immediateRender:false},at);sfx('impact',at+.22,1);shake(at+.24,20,.4);};
{const w=$('#ar5');for(let i=0;i<36;i++){const d=document.createElement('div');d.className='arm a5'+(i===9?' one':'');d.style.transform=`rotate(${i*10}deg)`;w.appendChild(d);}}

/* S1 0–4.4 hook */
{const [x,y]=home_(1);tl.set(C,{x,y:y-60,z:1.3},0);}
tl.fromTo('#sw1',{opacity:0,x:-700,rotate:-10},{opacity:1,x:0,rotate:0,duration:.25,ease:'power4.in',immediateRender:false},0);
sfx('slash',0.03,1);sfx('boom',0.25,1);shake(0.27,24,.5);blob(1,0.28);
tl.fromTo('#flash',{opacity:0},{opacity:.45,duration:.04,immediateRender:false},0.25);tl.to('#flash',{opacity:0,duration:.35},0.3);
say('#c1a',0.12);
popIn('#br1',0.6,'pop',.6);
tl.to('#br1',{scale:1.08,duration:.4,yoyo:true,repeat:3,ease:'sine.inOut'},1.0);
look(0.3,...L(1,540,880),1.0,1.2,'power2.inOut');
badgeIn(2.0);
say('#c1b',2.84);
stampIn('#ns1',2.9,-6);

/* S2 4.4–11.58 Takuan's letter */
pairOut('#c1a','#c1b',4.4);
travel(4.43,2,{dur:.4,z:1.0});
blob(2,4.47);
say('#c2a',4.65);
fly('#mk2',4.7,{from:{x:-250,y:0,rotate:-8,scale:.5},amp:5,snd:'whoosh'});
popIn('#tk2',5.1,'gong',.6);
say('#c2b',6.01);
popIn('#lt2',6.1,'page',.5);
unsay('#c2b',7.52);
say('#c2c',7.55);
fly('#sm2',7.6,{from:{x:250,y:0,rotate:8,scale:.5},amp:5,snd:'whoosh'});
tl.to('#lt2',{x:70,y:100,rotation:15,duration:.6,ease:'power2.inOut'},7.9);sfx('swish',7.9,.5);
popIn('#nm2',8.4,'pop',.4);
unsay('#c2c',9.6);
say('#c2d',9.62);
popIn('#sh2',9.7,'ding',.5);
look(4.5,...L(2,540,920),.95,.5,'power2.inOut');

/* S3 11.58–15.58 mind stops on sword */
pairOut('#c2a','#c2d',11.58);
travel(11.61,3,{dur:.4,z:1.0});
blob(3,11.65);
say('#c3a',11.83);
popIn('#ey3',11.9,'pop',.5);
fly('#sw3',12.1,{from:{x:400,y:0,rotate:0,scale:.6},float:false,snd:'slash'});
tl.to('#pu3',{attr:{cy:130},duration:.3},12.6);
tl.fromTo('#lk3',{opacity:0,y:-30},{opacity:1,y:0,duration:.25,yoyo:true,repeat:3,immediateRender:false},12.7);sfx('tick',12.7,.5);sfx('tick',13.2,.5);
say('#c3b',13.88);
tl.fromTo('#sl3',{opacity:0,scaleX:0},{opacity:1,scaleX:1,duration:.15,ease:'power4.in',immediateRender:false},13.9);sfx('slash',13.9,1);sfx('impact',14.05,1);shake(14.06,26,.4);
tl.fromTo('#flash',{opacity:0},{opacity:.5,duration:.04,immediateRender:false},14.05);tl.to('#flash',{opacity:0,duration:.3},14.1);
look(11.7,...L(3,540,920),.95,.5,'power2.inOut');

/* S4 15.58–19.23 hands feet fear */
pairOut('#c3a','#c3b',15.58);
travel(15.61,4,{dur:.4,z:1.0});
blob(4,15.65);
say('#c4a',15.83);
popIn('#i4a',16.0,'pop',.5);popIn('#i4b',16.6,'pop',.5);popIn('#i4c',17.2,'boing',.6);
say('#c4b',18.04);
popIn('#x4',18.1,'slash',.8);shake(18.15,12,.3);
look(15.7,...L(4,540,920),.95,.5,'power2.inOut');

/* S5 19.23–27.54 thousand arms */
pairOut('#c4a','#c4b',19.23);
travel(19.26,5,{dur:.4,z:1.0});
blob(5,19.3);
say('#c5a',19.48);
tl.fromTo('.a5',{opacity:0,scaleY:0},{opacity:1,scaleY:1,duration:.25,stagger:.03,ease:'back.out(2)',immediateRender:false},19.6);
sfx('riser',19.6,.5);
popIn('#kj5',20.7,'gong',.6);
tl.to('#ar5',{rotation:20,duration:2,ease:'sine.inOut'},20.8);
say('#c5b',22.36);
tl.to('.one',{backgroundColor:'#FF3B30',scaleX:1.8,duration:.3},22.4);sfx('ding',22.4,.6);
unsay('#c5b',24.51);
say('#c5c',24.54);
tl.to('.a5:not(.one)',{backgroundColor:'#3A3F4B',duration:.4,stagger:.01},24.6);sfx('crumble',24.6,.6);
look(19.35,...L(5,540,920),.95,.5,'power2.inOut');

/* S6 27.54–31.03 stop nowhere */
pairOut('#c5a','#c5c',27.54);
travel(27.57,6,{dur:.4,z:1.0});
blob(6,27.61);
say('#c6a',27.79);
tl.fromTo('#kj6',{opacity:0,scale:1.6},{opacity:1,scale:1,duration:.3,ease:'power4.in',immediateRender:false},27.85);sfx('brush',27.85,.8);sfx('impact',28.15,.6);
popIn('#fg6',28.4,'pop',.5);
say('#c6b',29.48);
tl.fromTo('#gl6',{opacity:0,scale:.3},{opacity:1,scale:1.4,duration:.8,ease:'power2.out',immediateRender:false},29.5);sfx('riser',29.5,.5);
tl.to('#fg6',{color:'#E39B00',duration:.5},29.6);
look(27.65,...L(6,540,920),.95,.5,'power2.inOut');

/* S7 31.03–38.37 hard conversation */
pairOut('#c6a','#c6b',31.03);
travel(31.06,7,{dur:.4,z:1.0});
blob(7,31.1);
say('#c7a',31.28);
popIn('#p7a',31.4,'pop',.4);popIn('#p7b',31.6,'pop',.4);
popIn('#bb7',32.0,'blip',.6);
say('#c7b',33.44);
tl.fromTo('#wd7',{opacity:0,scale:2},{opacity:1,scale:1,duration:.2,ease:'power4.in',immediateRender:false},33.5);sfx('impact',33.7,.7);shake(33.72,12,.3);
tl.to('#p7a',{x:-15,duration:.06,yoyo:true,repeat:5},33.7);
unsay('#c7b',34.92);
say('#c7c',34.95);
tl.to('#wd7',{opacity:0,y:-80,scale:.5,duration:.6,ease:'power2.in'},35.2);sfx('swish',35.2,.5);
unsay('#c7c',36.5);
say('#c7d',36.54);
tl.fromTo('#wv7',{opacity:0,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0 0% 0 0)',duration:.8,immediateRender:false},36.6);sfx('swoosh',36.6,.5);
look(31.15,...L(7,540,920),.95,.5,'power2.inOut');

/* S8 38.37–42.2 CTA */
pairOut('#c7a','#c7d',38.37);
tl.to('#badge',{opacity:0,y:-60,duration:.3},38.37);
look(38.37,...L(7,700,500),.3,.9,'power3.inOut');sfx('whooshbig',38.37,1);
tl.to('#hudShade',{opacity:1,duration:.5},38.42);
say('#h1',38.62);
blob(8,38.7);
fly('#logo8',38.9,{from:{x:0,y:-300,rotate:-10,scale:.3},amp:12,snd:'gong'});
look(39.0,...L(8,540,820),.8,1.1,'power3.inOut');
say('#h2',39.93,{st:.07});shake(40.6,10,.3);sfx('impact',40.65,.8);
breath(40.7,42.1,.74);
tl.to({},{duration:.01},DUR-.01);
