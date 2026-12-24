import {serve,open,save} from './srv.mjs';import fs from 'fs';
// args: k:t or pk:t
const s=await serve();const{b,p}=await open(s);fs.mkdirSync('st',{recursive:true});
for(const a of process.argv.slice(2)){const pn=a[0]==='p'?1:0;const[k,t]=a.replace('p','').split(':').map(Number);const d=Date.now();save(await p.evaluate(([k,i,n])=>frame(k,i,n),[k,Math.round(t*(pn?15:30)),pn]),`st/${a.replace(':','_')}.jpg`);if(a===process.argv[2]||a===process.argv.at(-1))console.log(a,Date.now()-d,'ms');}
await b.close();s.close();
