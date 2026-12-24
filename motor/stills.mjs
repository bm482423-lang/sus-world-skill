import {serve,open,save} from './srv.mjs';import fs from 'fs';
const [port,...ts]=process.argv.slice(2);const s=await serve(+port);const{b,p}=await open(port,'main.html');await p.evaluate(()=>init());fs.mkdirSync('st',{recursive:true});
for(const t of ts){const a=Date.now();save(await p.evaluate(i=>frame(i),Math.round(t*30)),`st/${(+t).toFixed(2).padStart(5,'0')}.jpg`);console.log(t,Date.now()-a,'ms');}
await b.close();s.close();
