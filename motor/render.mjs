// node render.mjs PORT WORKER N [from to] : resumable, frames to /tmp/fr
import {serve,open,save} from './srv.mjs';import fs from 'fs';
const [port,w,n,a=0,b=1688]=process.argv.slice(2).map(Number);const s=await serve(port);const{b:B,p}=await open(port,'main.html',0);await p.evaluate(()=>init());fs.mkdirSync('/tmp/fr',{recursive:true});
for(let i=a;i<b;i++){if(Math.floor(i/12)%n!==w)continue;const f=`/tmp/fr/${String(i).padStart(5,'0')}.jpg`;if(fs.existsSync(f)&&fs.statSync(f).size>1000)continue;save(await p.evaluate(i=>frame(i,.95),i),f+'.t');fs.renameSync(f+'.t',f);}
await B.close();s.close();
