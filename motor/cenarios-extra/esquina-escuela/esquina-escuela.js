// School street corner: sidewalk (z<.95), road and crossing towards the camera, traffic light over x 0. Three house fronts at x DX.
import * as T from 'three';
import {box,cyl,sph,mk,mat,sign,geo} from './world.js';
import {sculta} from './sculta.js';
import {kit} from './kit.js';
import {lluvia,puf} from './efectos.js';
export const DX=60;
const S=n=>`sculta/${n}.glb`,flat=(g,w,d,c,x,y,z)=>mk(g,geo(`p${w},${d}`,()=>new T.PlaneGeometry(w,d)),c,x,y,z,{r:[-Math.PI/2,0,0],w:0,cast:false});
export function esquinaSet(scene){const g=new T.Group();scene.add(g);const A={g};
  // ground
  box(g,60,.4,8,'#e9dcc6',0,-.2,-3.05,{w:0,cast:false});box(g,60,.3,.22,'#fff4dc',0,-.13,1.02,{w:.014,cast:false});
  for(let i=-14;i<=14;i++)box(g,.03,.012,4.6,'#cdbb9d',i*1.3+.6,.003,-1.3,{w:0,cast:false});for(const z of[-.5,-2.1])box(g,40,.012,.03,'#cdbb9d',0,.003,z,{w:0,cast:false});
  flat(g,60,14,'#8a8fa8',0,-.12,8);A.road=flat(g,60,.12,'#ffd94a',0,-.112,6.9);
  for(let i=0;i<8;i++)flat(g,4.4,.46,'#fffdf6',0,-.108,1.62+i*.86);
  flat(g,60,20,'#93c96a',0,-.02,-16);
  // school
  sculta(g,S('escuela'),0,0,-4.3);A.cartel=sign(g,'ESCUELA',2.3,.44,'#2f8f9b','#fff',0,3.32,-4.42+.16,{border:'#fff'});
  for(const q of[-1,1])for(let i=0;i<4;i++)sculta(g,S('reja'),q*(6.05+i*3)+(q<0?0:0),0,-3.9);
  sculta(g,S('banco'),3.15,0,-1.25);A.caja=sculta(g,S('caja'),3.3,.49,-1.3,{s:1.05}).g;
  // background
  for(const[id,x,z,ry]of[['building-b',-9.5,-9,0],['building-d',-14.5,-9,0],['building-f',9.5,-9,0],['building-a',14.5,-9,0],['building-h',19.5,-9,0],['building-g',-19.5,-9,0],['building-c',-5.5,-12,0],['building-e',5.5,-12,0]])kit(g,'kaykit-city/'+id,x,-.2,z,{s:2.45,ry});
  for(const[id,x,z,s]of[['tree-oak',-7.4,-5.4,2.2],['tree-default',7.3,-5.5,2.3],['tree-fat',-11,-5.6,2.3],['tree-oak',11.5,-5.6,2.4],['tree-default',-15,-5.8,2.3]])kit(g,'kenney-nature/'+id,x,0,z,{s});
  kit(g,'kaykit-city/firehydrant',-3.75,0,.3,{s:2.7});kit(g,'kaykit-city/bush-a',-5.2,0,-3.1,{s:2.5});kit(g,'kaykit-city/bush-b',5.2,0,-3.1,{s:2.5});
  A.cars=[['taxi',-9,3.4],['sedan',10,3.4]].map(([id,x,z],i)=>{const c=kit(g,'kenney-cars/'+id,x,-.12,z,{s:.92,ry:i?-Math.PI/2:Math.PI/2});return c;});
  A.cl=[];for(let i=0;i<9;i++){const c=new T.Group();for(let j=0;j<4;j++)mk(c,geo('fcl'+(j%2),()=>new T.IcosahedronGeometry(1+(j%2)*.5,3)),new T.MeshBasicMaterial({color:'#fff'}),j*1.35-2,(j%2)*.4,0,{w:0,cast:false,recv:false});c.position.set(-34+i*13,13+(i*37%6),-40);c.scale.setScalar(1.3);g.add(c);A.cl.push(c);}
  // traffic light: head at x 0, bottom at 3.9
  const L={r:['#5a1a1a','#ff3b30'],a:['#5a451a','#ffc02a'],v:['#174a28','#3cff74']};A.lm={};for(const k in L)A.lm[k]=new T.MeshBasicMaterial({color:L[k][0]});A.LC=L;
  {const q=sculta(g,S('semaforo'),-2.4,0,-.05,{s:1.2,mats:{luz_roja:A.lm.r,luz_ambar:A.lm.a,luz_verde:A.lm.v}});A.sem=q.g;A.cab=['cuerpo','viseras','luz_roja','luz_ambar','luz_verde','colgador'].map(k=>q.part[k]);}
  const cv=document.createElement('canvas');cv.width=cv.height=128;{const q=cv.getContext('2d'),r=q.createRadialGradient(64,64,6,64,64,64);r.addColorStop(0,'rgba(255,255,255,.95)');r.addColorStop(.3,'rgba(255,255,255,.45)');r.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=r;q.fillRect(0,0,128,128);}
  A.gl=mk(g,new T.PlaneGeometry(1.7,1.7),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}),0,0,.45,{w:0,cast:false,recv:false});
  A.lona=sculta(g,S('lona')).g;A.lf=sculta(g,S('lona_f')).g;A.ls=sculta(g,S('lona_s')).g;
  A.som=mk(g,new T.CircleGeometry(1,40),new T.MeshBasicMaterial({color:'#2a1a4a',transparent:true,opacity:.4,depthWrite:false}),0,.03,.3,{r:[-Math.PI/2,0,0],w:0,cast:false,recv:false});
  // umbrella and pram
  A.um=sculta(g,S('paraguas')).g;A.uc=sculta(g,S('paraguas_c')).g;A.um.rotation.order=A.uc.rotation.order='ZXY';A.carro=sculta(g,S('carrito'),0,0,0,{s:1.05}).g;
  // three doors
  const D=new T.Group();D.position.x=DX;g.add(D);A.pt=[];[['#ff9d7e','#2c7be5'],['#8fd6c4','#e2303a'],['#ffd36b','#7a48c8']].forEach(([w,d],i)=>{const x=i*7;const h=sculta(D,S('casa'),x,0,0);h.part.muro.material=mat(w);const p=sculta(D,S('puerta'),x-.5,.16,-.02);p.part.hoja.material=mat(d);A.pt.push(p.g);
    for(const q of[-1,1])box(D,1.7,3.4,.5,['#f5c9a0','#c7b2ea','#a8d8f0'][(i+(q>0?1:0))%3],x+q*2.65,1.7,-.5,{w:.02,cast:false});});
  box(D,40,.4,9,'#e9dcc6',7,-.2,4,{w:0,cast:false});for(let i=0;i<26;i++)box(D,.03,.012,8,'#cdbb9d',-6+i*1.3,.003,4,{w:0,cast:false});
  A.ll=lluvia(g,{n:620,w:9,d:11});A.pu=puf(g,{c:'#dfeaff',c2:'#ffd23e'});return A;}
export function stepEsquina(A,t,S,cam){
  const pl=(o,p)=>{o.visible=!!p;if(p){o.position.set(p[0],p[1],p[2]);o.rotation.set(p[4]||0,p[5]||0,p[3]||0);if(p[6])o.scale.setScalar(p[6]);}};
  A.cab.forEach(m=>m.visible=!S.lona);pl(A.um,S.um);pl(A.uc,S.uc);pl(A.lona,S.lona);pl(A.lf,S.lf);pl(A.ls,S.ls);pl(A.carro,S.carro);
  for(const k in A.lm)A.lm[k].color.set(A.LC[k][S.luz===k?1:0]);A.gl.visible=!!S.luz&&!S.lona;if(S.luz){A.gl.position.y={r:4.944,a:4.536,v:4.128}[S.luz];A.gl.material.color.set(A.LC[S.luz][1]);}
  A.som.visible=S.som>0;if(S.som>0){A.som.scale.set(S.som,S.som*.62,1);}
  A.pt.forEach((p,i)=>p.rotation.y=S.pt?.[i]||0);A.cars.forEach((c,i)=>{c.visible=!S.nocar;});
  A.cl.forEach((c,i)=>{c.visible=S.sky!=='r';c.position.x=-34+i*13+t*.12;});
  A.ll(t,cam.position.x,Math.min(1,cam.position.z-5.5),S.rain||0,cam);A.pu(S.pu?t-S.pu[0]:-1,...(S.pu||[0,0,0,0]).slice(1,4),S.pu?.[4]||1);}
