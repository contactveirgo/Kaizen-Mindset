import {createRequire} from 'module';const puppeteer=createRequire('/home/user/w/package.json')('puppeteer-core');
import {mkdirSync,writeFileSync} from 'fs';
const [wi,wn]=process.argv.slice(2).map(Number);const FPS=1200/23;
mkdirSync('/home/user/w/hb/frames',{recursive:true});
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});
const p=await b.newPage();await p.setViewport({width:1080,height:1920,deviceScaleFactor:2});
await p.goto('file:///home/user/w/hb/index.html?clean=1');
await p.waitForFunction('window.OPENER&&window.OPENER.ready',{timeout:30000});
const D=await p.evaluate(()=>OPENER.DURATION);const N=Math.round(D*FPS);
if(wi===0)writeFileSync('/home/user/w/hb/sfx_r.json',JSON.stringify(await p.evaluate(()=>OPENER.SFX)));
for(let i=wi;i<N;i+=wn){await p.evaluate(async t=>{OPENER.seek(t);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},i/FPS);
 await p.screenshot({path:`/home/user/w/hb/frames/f${String(i).padStart(5,'0')}.png`,type:'png'});
 if(i%250<wn&&wi===0)console.log(i,'/',N);}
await b.close();
