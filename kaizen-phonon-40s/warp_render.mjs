// Render an existing bang-motion page against a new voice-over by time-warping its timeline.
// usage: node warp_render.mjs <index.html> <map.json> <outdir> <worker> <nworkers>
// map.json: {"knots":[[new_t, old_t],...], "dur_new": D}
import {createRequire} from 'module';const puppeteer=createRequire('/home/user/w/package.json')('puppeteer-core');
import {mkdirSync,readFileSync,writeFileSync} from 'fs';
const [page,mapf,out,wi,wn]=process.argv.slice(2);const W=+wi,N=+wn;const FPS=1200/23;
const M=JSON.parse(readFileSync(mapf));const K=M.knots;
const f=t=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<=K[i][0]){const [a,b]=K[i-1],[c,d]=K[i];return b+(d-b)*(t-a)/((c-a)||1);}return K[K.length-1][1];};
mkdirSync(out,{recursive:true});
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});
const p=await b.newPage();await p.setViewport({width:1080,height:1920,deviceScaleFactor:+(process.env.DSF||2)});
await p.goto('file://'+page+'?clean=1');await p.waitForFunction('window.OPENER&&window.OPENER.ready',{timeout:30000});
if(W===0)writeFileSync(out+'/../sfx_old.json',JSON.stringify(await p.evaluate(()=>OPENER.SFX)));
const n=Math.round(M.dur_new*FPS);const only=process.env.ONLY?process.env.ONLY.split(',').map(Number):null;
const list=only?only.map(t=>Math.round(t*FPS)):[...Array(n).keys()].filter(i=>i%N===W);
for(const i of list){await p.evaluate(async t=>{OPENER.seek(t);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},f(i/FPS));
 await p.screenshot({path:`${out}/f${String(i).padStart(5,'0')}.${only?'jpg':'png'}`,type:only?'jpeg':'png'});if(W===0&&i%400<N)console.log(i,'/',n);}
await b.close();
