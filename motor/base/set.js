// Example of a set: one function that builds it, one that moves it. Main plane = Sculta; world.js only for the far background.
import * as T from 'three';
import {mk,mat,geo,sph,cyl,box,NIEBLA} from './world.js';
import {sculta} from './sculta.js';
import {humo,puf} from './efectos.js';
const S=n=>`sculta/${n}.glb`;
export function crearSet(scene){const A={},g=new T.Group();scene.add(g);A.fog=scene.fog=new T.Fog('#b9c9ee',9,34);
  mk(g,new T.PlaneGeometry(120,60),'#8fcf7a',0,0,-6,{r:[-Math.PI/2,0,0],w:0,cast:false});
  for(let i=0;i<7;i++)mk(g,new T.ConeGeometry(5,7,6),['#7587bd','#6a7cb4'][i%2],-18+i*6,3.2,-22,{w:0,cast:false,r:[0,i,0]});
  for(const[x,z,s]of[[-5,-4,1.2],[4.6,-4.5,1.1],[7,-3.4,1.3]])sculta(g,S('pino'),x,0,z,{s});
  A.casa=sculta(g,S('tienda'),3.3,0,-1.2,{s:1.15});          // .g = group, .part.<name> = a part to light up or move
  A.luz=new T.PointLight('#ffc070',0,9,1.1);g.add(A.luz);A.hum=humo(g,{dark:'#8d93b8',light:'#c3cbe6'});A.puf=puf(g,{});
  return A;}
export function stepSet(A,t,st,cam){
  const[n,f,c]=st.niebla;A.fog.near=n;A.fog.far=f;A.fog.color.set(c);NIEBLA.c.value.copy(A.fog.color);NIEBLA.n.value=n;NIEBLA.f.value=f;
  const L=st.luz||[0,0,0,0];A.luz.position.set(L[0],L[1],L[2]);A.luz.intensity=L[3];
  A.hum(t,3.3,1.9,-1.2,{k:st.humo||0,h:2,s:.25,wind:-.3});if(st.puf)A.puf(...st.puf);else A.puf(-1,0,0,0);}
