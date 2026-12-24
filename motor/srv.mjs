import http from 'http';import fs from 'fs';import path from 'path';
const T={'.html':'text/html','.js':'text/javascript','.woff2':'font/woff2','.png':'image/png','.json':'application/json'};
export const serve=p=>new Promise(r=>{const s=http.createServer((q,a)=>{const f=path.join(process.cwd(),decodeURIComponent(q.url.split('?')[0]));if(!fs.existsSync(f)){a.writeHead(404);return a.end();}a.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(a);}).listen(p,'127.0.0.1',()=>r(s));});
import {chromium} from 'playwright-core';
export const open=async(port,page,onlog=1)=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:400,height:400}});if(onlog){p.on('console',m=>console.log('LOG',m.text().slice(0,400)));p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,600)));}await p.goto(`http://127.0.0.1:${port}/${page}`);return{b,p};};
export const save=(u,f)=>fs.writeFileSync(f,Buffer.from(u.split(',')[1],'base64'));
