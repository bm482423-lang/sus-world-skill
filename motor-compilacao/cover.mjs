import {serve,open,save} from './srv.mjs';const s=await serve();const{b,p}=await open(s);save(await p.evaluate(()=>cover()),'capa_full.png');await b.close();s.close();
