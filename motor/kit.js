// Ready-made CC0 models (KayKit, Kenney, Tiny Treats) in the look of the engine: toon colours and ink outline.
// For the background and secondary things; the main plane is Sculta. Files come from kits.sh.
import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {smooth,mk,mat} from './world.js';
const cache=new Map(),mats=new Map();
const flt=a=>{const o=new Float32Array(a.count*a.itemSize);for(let i=0;i<a.count;i++)for(let k=0;k<a.itemSize;k++)o[i*a.itemSize+k]=a.getComponent(i,k);return new T.BufferAttribute(o,a.itemSize);};
function toon(set,a){const k=[set,a.name,a.color.getHexString(),!!a.map].join();if(!mats.has(k))mats.set(k,new T.MeshToonMaterial({map:a.map,color:a.color,gradientMap:mat('#ffffff').gradientMap,transparent:a.transparent,opacity:a.opacity}));return mats.get(k);}
// Load once, before the set is built (post.js does it with KITS): 'kaykit-city/bench'
export async function loadKit(...ids){await Promise.all([...new Set(ids)].map(async id=>{
  if(cache.has(id))return;const s=(await new GLTFLoader().loadAsync(`kits/${id}.glb`)).scene,L=[];s.updateMatrixWorld(true);
  s.traverse(m=>{if(!m.isMesh)return;const g=new T.BufferGeometry(),A=m.geometry.attributes;for(const k of['position','normal','uv'])if(A[k])g.setAttribute(k,flt(A[k]));if(m.geometry.index)g.setIndex(m.geometry.index);
    L.push([smooth(g.applyMatrix4(m.matrixWorld)),toon(id.split('/')[0],m.material)]);});
  cache.set(id,L);}));}
// Place one: o.s scale, o.ry turn, o.w outline. Returns the group, to move it.
export function kit(par,id,x=0,y=0,z=0,o={}){const L=cache.get(id);if(!L)throw new Error('loadKit first: '+id);
  const g=new T.Group();g.position.set(x,y,z);g.rotation.y=o.ry||0;g.scale.setScalar(o.s||1);par.add(g);for(const[geo,m]of L)mk(g,geo,m,0,0,0,{w:o.w??.024,cast:o.cast});return g;}
