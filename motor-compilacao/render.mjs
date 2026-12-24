// node render.mjs <c|p> k from to  : resumable, writes /tmp/fr/<c|p><k>/%05d.jpg
import {serve,open,save} from './srv.mjs';import fs from 'fs';
const [m,W,N]=[process.argv[2],+process.argv[3],+process.argv[4]];const pn=m==='p'?1:0;
const jobs=JSON.parse(fs.readFileSync('jobs.json'))[m]; // [[k,n],...]
const all=[];for(const[k,n]of jobs)for(let i=0;i<n;i++)all.push([k,i]);
const s=await serve();const{b,p}=await open(s);
const todo=all.filter((_,j)=>Math.floor(j/20)%N===W);
for(const[k,i]of todo){const d=`/tmp/fr/${m}${k}`;fs.mkdirSync(d,{recursive:true});const f=`${d}/${String(i).padStart(5,'0')}.jpg`;if(fs.existsSync(f)&&fs.statSync(f).size>1000)continue;save(await p.evaluate(([k,i,n])=>frame(k,i,n),[k,i,pn]),f+'.t');fs.renameSync(f+'.t',f);}
await b.close();s.close();
