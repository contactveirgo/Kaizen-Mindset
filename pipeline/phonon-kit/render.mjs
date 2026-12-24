// node render.mjs <code> <worker> <nworkers>: 2x (2160x3840) stills at 1200/23 fps, plus sfx_<code>.json
import {createRequire} from 'module';const puppeteer=createRequire('/home/user/w/package.json')('puppeteer-core');import {mkdirSync,writeFileSync} from 'fs';
const [c,wi,wn]=process.argv.slice(2);const W=+wi,NW=+wn,FPS=1200/23,D='/home/user/w/v/';mkdirSync(D+'fr_'+c,{recursive:true});
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});
const p=await b.newPage();await p.setViewport({width:1080,height:1920,deviceScaleFactor:2});await p.goto(`file://${D}index_${c}.html?clean=1`);await p.waitForFunction('window.OPENER&&window.OPENER.ready',{timeout:30000});
if(NW===0){writeFileSync(`${D}sfx_${c}.json`,JSON.stringify(await p.evaluate(()=>OPENER.SFX)));await b.close();process.exit();}
const N=Math.round(await p.evaluate(()=>OPENER.DURATION)*FPS);
for(let i=W;i<N;i+=NW){await p.evaluate(async t=>{OPENER.seek(t);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},i/FPS);
 await p.screenshot({path:`${D}fr_${c}/f${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:100,optimizeForSpeed:true});if(W===0&&i%200<NW)console.log(new Date().toISOString().slice(11,19),i,'/',N);}
await b.close();
