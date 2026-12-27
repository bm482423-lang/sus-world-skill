// Winter street with five houses in a row; Tomi's (x 0) is open: door on the left, kitchen behind the window.
import * as T from 'three';
import {cyl,sph,mk,mat,geo} from './world.js';
import {sculta} from './sculta.js';
import {nieve} from './efectos.js';
export const NX=-8.4,MX=-13.6,RX=-18.8,DX=-.55; // houses of Nacho, of a neighbour and of don Ramon; door offset
export const PT={t:[-1.75,.12,.52],n:[NX+DX,.12,.52],m:[MX+DX,.12,.52],r:[RX+DX,.12,.52]}; // bowls at the doors
export const MESA=[-.62,.8,-1.85],OLLA=[1.45,.92,-3.05];
const S=n=>`sculta/${n}.glb`,W='#f4f8ff',h=(i,k=0)=>{const s=Math.sin(i*91.7+k*47.3+2.1)*43758.5453;return s-Math.floor(s);};
function pino(p,x,z,s=1){const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(s);p.add(g);cyl(g,.14,.2,.9,'#7a4a34',0,.35,0,{n:10});
  [[1.0,1.25,1.2],[.8,1.1,1.95],[.55,.95,2.65]].forEach(([r,H,Y],i)=>{cyl(g,.02,r,H,i%2?'#2f9a72':'#278765',0,Y,0,{n:12});cyl(g,.02,r*.62,H*.56,W,0,Y+H*.235,0,{n:12,w:.012});});}
const loma=(g,x,z,a,b,c)=>mk(g,geo('loma',()=>new T.IcosahedronGeometry(1,4)),W,x,-.02,z,{s:[a,b,c],w:.02,cast:false});
// note pinned on a door, written by the monster
function nota(p,L,x,y,z,w,H,col='#4a2a9c'){const c=document.createElement('canvas');c.width=640;c.height=Math.round(640*H/w);const g=c.getContext('2d');g.fillStyle='#fff6da';g.fillRect(0,0,640,c.height);g.strokeStyle='#2b1d1a';g.lineWidth=20;g.strokeRect(10,10,620,c.height-20);g.fillStyle='#e2303a';g.beginPath();g.arc(320,52,20,0,7);g.fill();
  g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;L.forEach((l,i)=>{if(l==='<3'){const Y=c.height*.55,s=150;g.fillStyle='#ff3b5c';g.beginPath();g.moveTo(320,Y+s);g.bezierCurveTo(320-s*1.9,Y-s*.1,320-s*.9,Y-s*1.3,320,Y-s*.45);g.bezierCurveTo(320+s*.9,Y-s*1.3,320+s*1.9,Y-s*.1,320,Y+s);g.fill();return;}let f=(c.height-110)/L.length*.92;g.font=`${f}px Marker`;const m=g.measureText(l).width;if(m>560)f*=560/m;g.font=`${f}px Marker`;g.fillText(l,320,95+(c.height-120)*(i+.5)/L.length);});
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const q=new T.Mesh(new T.PlaneGeometry(w,H),new T.MeshBasicMaterial({map:t}));q.position.set(x,y,z);q.rotation.z=(h(x)-.5)*.12;p.add(q);return q;}
export function sopaSet(scene){const A={},g=new T.Group();scene.add(g);A.g=g;
  mk(g,new T.PlaneGeometry(110,60),W,-8,0,-10,{r:[-Math.PI/2,0,0],w:0,cast:false});
  mk(g,new T.PlaneGeometry(60,2.3),'#c4d2ee',-8,.012,4.1,{r:[-Math.PI/2,0,0],w:0,cast:false});
  for(let i=0;i<34;i++)mk(g,geo('lj'+i%3,()=>new T.PlaneGeometry(.75+(i%3)*.12,.5)),i%2?'#b2c2e4':'#d3def3',-26+i*1.15+h(i)*.3,.02,3.5+h(i,1)*1.2,{r:[-Math.PI/2,0,(h(i,2)-.5)*.3],w:0,cast:false});
  // Tomi's house
  const C=sculta(g,S('casat'));A.casa=C.part;for(const k in C.part)C.part[k].castShadow=false;A.fondo=sculta(g,S('fondoc'),0,.12,-4.2).g;A.fondo.traverse(m=>m.castShadow=false);
  A.hoja=sculta(g,S('puerta'),-2.25,.12,-.02).g;A.estufa=sculta(g,S('estufa'),1.55,.12,-3.25).g;const ol=sculta(g,S('olla'),OLLA[0],1.04,OLLA[2]);A.olla=ol.g;A.caldo=ol.part.sopa;
  A.mesa=sculta(g,S('mesa'),MESA[0],.12,MESA[2]).g;
  // neighbours
  A.not=[];const V=(x,c,p,t,s=1)=>{const v=sculta(g,S('vecina'),x,0,0,{s});v.part.muro.material=mat(c);v.part.puerta.material=mat(p);v.part.techo.material=mat(t);return v;};
  V(NX,'#f0836a','#2c7be5','#7a3a4a');V(MX,'#6fb8dc','#e2a01a','#45508c');V(RX,'#8cc474','#c9303c','#5a3a2a');V(6.6,'#c69ae0','#1f8a50','#4a3a6c');V(-24.2,'#f2c14a','#7a48c8','#6a3a3a');
  A.not.push(nota(g,['<3'],-1.40,1.45,.075,.5,.56),nota(g,['MÁS','AJO'],NX+DX,1.52,.17,.78,.72),nota(g,['MENOS','CEBOLLA'],MX+DX,1.52,.17,.84,.72),nota(g,['USTED','YA NO','COCINE'],RX+DX-.03,1.5,.17,.84,.98));
  // far row, trees, lamps
  [[-4,'#d98a6a','#2a8096'],[-12,'#7fa8d8','#e2303a'],[-20,'#e4b04a','#7a48c8'],[4,'#c65f74','#1f8a50'],[12,'#6aa884','#2c7be5']].forEach(([x,w,d],i)=>{const q=sculta(g,S('cabana'),x-1.2,0,-14-(i%2)*2,{s:1.5});q.part.muro.material=mat(w);q.part.puerta.material=mat(d);});
  for(const[x,z,s]of[[-5.9,-8.5,1.25],[-3.1,-9.5,1.5],[-11,-7.2,1.3],[-16.2,-7.4,1.4],[-21.5,-7,1.3],[4,-8,1.4],[9.8,-6,1.4],[-8,-19,2],[2,-20,2.2],[-26.5,-6,1.5],[-14,-21,2.2]])pino(g,x,z,s);
  for(const[x,z,a,b,c]of[[-5.6,-6.2,1.5,.35,.9],[-3.7,-.9,.55,.2,.4],[-5.7,-.4,.5,.22,.5],[-11,-.6,.75,.24,.5],[-16.2,-.6,.8,.22,.5],[4,-.7,.6,.26,.5],[2.4,.75,.8,.13,.3],[-21.4,-.4,.8,.24,.5]])loma(g,x,z,a,b,c);
  for(const x of[-5.35,-11.05,-16.3,-21.6,3.85])sculta(g,S('farola'),x,0,1.0);
  // things that move
  A.pl={};for(const k of['t','n','m','r','k','v'])A.pl[k]=sculta(g,S('plato'));
  A.sal=sculta(g,S('salero'));A.cu=sculta(g,S('cuchara')).g;A.pata=sculta(g,S('pata'));A.mc=Object.fromEntries(Object.entries(A.pata.part).map(([k,m])=>[k,m.material]));A.osc=mat('#2b2163');A.osg=mat('#6a5f9c');
  const gm=new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.42,depthWrite:false});A.vap=new T.InstancedMesh(new T.IcosahedronGeometry(1,2),gm,90);A.vap.frustumCulled=false;g.add(A.vap);
  A.gr=new T.InstancedMesh(new T.OctahedronGeometry(1,0),new T.MeshBasicMaterial({color:'#fff'}),46);A.gr.frustumCulled=false;g.add(A.gr);
  A.ch=mk(g,geo('charco',()=>new T.CircleGeometry(.5,30)),'#ff9a24',0,.03,0,{r:[-Math.PI/2,0,0],w:.02,cast:false});
  A.nv=nieve(g,{n:260,w:9,d:5,top:6});A.luz=new T.PointLight('#ffc070',0,9,1.2);A.luz.position.set(.3,2.6,-2);g.add(A.luz);
  // spill of light on the snow, under window and through the open door
  return A;}
const O=new T.Object3D(),V=new T.Vector3();
// st: door 0..1, bowls {key:{p,full,rz,s}}, pata {p,a,dark}, sal {p,rz,s}, cu {p,r}, vap [[x,y,z,k]], gr {x,y,z,u0}, notas, charco [x,z,k], nev, luz, fondo
export function stepSopa(A,t,st,cam){
  A.hoja.rotation.y=(st.door||0)*1.75;A.fondo.visible=st.fondo!==0;A.estufa.visible=A.olla.visible=st.fondo!==0;
  for(const k in A.pl){const q=A.pl[k],b=st.bowls?.[k];q.g.visible=!!b;if(!b)continue;q.g.position.set(...b.p);q.g.rotation.set(b.rx||0,0,b.rz||0);q.g.scale.setScalar(b.s||1.25);for(const n of['sopa','zan','verde','papa'])q.part[n].visible=!!b.full;}
  const P=st.pata;A.pata.g.visible=!!P;if(P){A.pata.g.position.set(...P.p);V.set(...P.p).multiplyScalar(2).sub(new T.Vector3(...P.a));A.pata.g.up.set(...(P.up||[0,1,0]));A.pata.g.lookAt(V);A.pata.g.scale.setScalar(P.s||1);for(const k in A.pata.part)A.pata.part[k].material=P.dark?(k==='garras'?A.osg:A.osc):A.mc[k];}
  A.sal.g.visible=!!st.sal;if(st.sal){A.sal.g.position.set(...st.sal.p);A.sal.g.rotation.set(0,.2,st.sal.rz||0);A.sal.g.scale.setScalar(st.sal.s||1.1);}
  A.cu.visible=!!st.cu;if(st.cu){A.cu.position.set(...st.cu.p);A.cu.rotation.set(...st.cu.r);A.cu.scale.setScalar(st.cu.s||1);}
  A.not.forEach(n=>n.visible=!!st.notas);
  const v=st.vap||[];A.vap.count=v.length*9;v.forEach(([x,y,z,k=1],j)=>{for(let i=0;i<9;i++){const u=(t*.42+i/9+j*.31)%1;O.position.set(x+Math.sin(t*1.6+i*2.1+u*4)*.07*(1+u),y+.12+u*.95*k,z+Math.cos(i*2.3)*.05);O.rotation.set(0,0,0);O.scale.setScalar(k*(.035+.1*u)*Math.sin(Math.PI*Math.min(1,u*1.02))+1e-4);O.updateMatrix();A.vap.setMatrixAt(j*9+i,O.matrix);}});A.vap.instanceMatrix.needsUpdate=true;
  const G=st.gr;A.gr.visible=!!G;if(G){for(let i=0;i<46;i++){const u=(t-G.t0)-i*.02,k=u>0&&u<.5?1:0;O.position.set(G.p[0]+(h(i)-.5)*.16,G.p[1]-u*u*2.6-u*.15,G.p[2]+(h(i,1)-.5)*.12);O.rotation.set(i,i*2,0);O.scale.setScalar(k*(.014+.01*h(i,2))+1e-5);O.updateMatrix();A.gr.setMatrixAt(i,O.matrix);}A.gr.instanceMatrix.needsUpdate=true;}
  A.ch.visible=!!st.charco;if(st.charco){A.ch.position.set(st.charco[0],.03,st.charco[1]);A.ch.scale.set(st.charco[2]*1.3+.01,st.charco[2]*.8+.01,1);}
  A.nv(t,cam.position.x,3.4,st.nev||0);A.luz.intensity=st.luz||0;}
