// node snap.mjs <code> <t...>  -> one contact sheet of stills
import {createRequire} from 'module';const puppeteer=createRequire('/home/user/w/package.json')('puppeteer-core');import {execSync} from 'child_process';
const [c,...ts]=process.argv.slice(2);const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});
const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log('LOG',m.text()));
await p.setViewport({width:1080,height:1920,deviceScaleFactor:.35});await p.goto(`file:///home/user/w/v/index_${c}.html?clean=1`);await p.waitForFunction('window.OPENER&&window.OPENER.ready',{timeout:20000});
execSync(`rm -f /tmp/snap/${c}_*.jpg`);let i=0;
for(const t of ts.map(Number)){await p.evaluate(async t=>{OPENER.seek(t);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},t);await p.screenshot({path:`/tmp/snap/${c}_${String(i++).padStart(2,'0')}.jpg`,type:'jpeg',quality:85});}
await b.close();execSync(`ffmpeg -y -loglevel error -framerate 1 -i /tmp/snap/${c}_%02d.jpg -vf tile=${Math.min(6,ts.length)}x${Math.ceil(ts.length/6)} -frames:v 1 /tmp/snap/sheet_${c}.jpg`);
