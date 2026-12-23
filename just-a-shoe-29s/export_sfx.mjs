import {createRequire} from 'module';const puppeteer=createRequire('/home/user/w/package.json')('puppeteer-core');import {writeFileSync} from 'fs';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--allow-file-access-from-files']});
const p=await b.newPage();await p.goto('file:///home/user/w/hb/index.html?clean=1');await p.waitForFunction('window.OPENER&&window.OPENER.ready');
writeFileSync('/home/user/w/hb/sfx.json',JSON.stringify(await p.evaluate(()=>OPENER.SFX)));await b.close();
