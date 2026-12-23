import {createRequire} from 'module';const puppeteer=createRequire('/home/user/w/package.json')('puppeteer-core');
const ts=process.argv.slice(2).map(Number);
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});
const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log('LOG',m.text()));
await p.setViewport({width:1080,height:1920,deviceScaleFactor:.5});
await p.goto('file:///home/user/w/hb/index.html?clean=1');
await p.waitForFunction('window.OPENER&&window.OPENER.ready',{timeout:30000});
for(const t of ts){await p.evaluate(async t=>{OPENER.seek(t);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},t);
 await p.screenshot({path:`/tmp/snap/s_${t.toFixed(2)}.jpg`,type:'jpeg',quality:70});}
console.log('dur',await p.evaluate(()=>OPENER.DURATION));await b.close();
