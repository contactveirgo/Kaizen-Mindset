import {createRequire} from 'module';const puppeteer=createRequire('/home/user/w/package.json')('puppeteer-core');
const times=process.argv.slice(2).map(Number);
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});
const p=await b.newPage();await p.setViewport({width:1080,height:1920});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file:///home/user/w/index.html?clean=1');
await p.waitForFunction('window.OPENER&&window.OPENER.ready',{timeout:30000});
for(const t of times){await p.evaluate(async t=>{OPENER.seek(t);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},t);
 await p.screenshot({path:`/home/user/w/snap/s${t.toFixed(1)}.png`});}
console.log(JSON.stringify(await p.evaluate(()=>OPENER.SFX.length)),errs.join('\n'));await b.close();
