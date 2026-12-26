// Objects made with Sculta (.glb) in the look of the engine: flat toon colours and ink outline.
import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {mk,mat,smooth} from './world.js';
const cache=new Map();
// Load every .glb once, before the first frame: await loadSculta('faro.glb',...)
export async function loadSculta(...urls){await Promise.all(urls.map(async u=>{if(cache.has(u))return;const s=(await new GLTFLoader().loadAsync(u)).scene,L=[];s.updateMatrixWorld(true);
  s.traverse(m=>{if(!m.isMesh)return;let n=m.name,p=m;while(!n&&p.parent){p=p.parent;n=p.name;}
    const g=m.geometry.clone().applyMatrix4(m.matrixWorld);
    L.push({n,g:smooth(g),c:'#'+m.material.color.getHexString()});});
  cache.set(u,L);}));}
// Place one: returns {g, part}. o.mats={lamp:material} swaps a part's material, o.w outline, o.r rotation, o.s scale.
// Names: glass* glows and has no outline, thin_* has a thin outline.
export function sculta(par,url,x=0,y=0,z=0,o={}){const L=cache.get(url);if(!L)throw new Error('loadSculta first: '+url);const g=new T.Group(),part={};g.position.set(x,y,z);if(o.r)g.rotation.set(...o.r);if(o.s)g.scale.setScalar(o.s);par.add(g);
  for(const{n,g:geo,c}of L){const own=o.mats?.[n],gl=/^glass/.test(n);part[n]=mk(g,geo,own||mat(c,gl?.5:0),0,0,0,{w:own||gl?0:/^thin_/.test(n)?.011:o.w??.026,cast:!own,recv:!own});}
  return{g,part};}
