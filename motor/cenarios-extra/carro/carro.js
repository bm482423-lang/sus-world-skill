// One place: a small foggy square with the prize car. The boot faces the camera at z 0; the lid opens on its own hinge.
import * as T from 'three';
import {mk,mat,geo,sign,cyl,tree,NIEBLA} from './world.js';
import {sculta} from './sculta.js';
import {puf} from './efectos.js';
import {manoCarro} from './chars.js';
const S=n=>`sculta/${n}.glb`,h=(i,k=0)=>{const s=Math.sin(i*91.7+k*47.3+2.1)*43758.5453;return s-Math.floor(s);};
const lienzo=(w,H,f)=>{const c=document.createElement('canvas');c.width=w;c.height=H;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;};
export const TAPA=[0,1.31,-.90],BOCA=[0,.8,-.45]; // hinge of the lid, inside of the boot
export function carroSet(scene){const A={},g=new T.Group();scene.add(g);scene.fog=new T.Fog('#8a96c2',7,26);A.fog=scene.fog;
  mk(g,new T.PlaneGeometry(90,60),'#aebbdc',0,0,-10,{r:[-Math.PI/2,0,0],w:0,cast:false});
  for(let i=0;i<13;i++)for(let j=0;j<9;j++)mk(g,geo('losa',()=>new T.PlaneGeometry(1.3,1.3)),['#a2b0d6','#b9c5e4','#abb8da'][Math.floor(h(i,j)*3)],-8.4+i*1.4,.012,3.6-j*1.4,{r:[-Math.PI/2,0,0],w:0,cast:false});
  mk(g,new T.CircleGeometry(3.0,48),'#d8566a',0,.02,-1.4,{r:[-Math.PI/2,0,0],s:[1,1.15,1],w:0,cast:false});
  A.vid=[];[[0,'#d98a78','#2f9a62','#5a3a5c'],[-5.6,'#7a9cc8','#c98a2a','#45508c'],[5.6,'#8fae86','#b0404c','#4a3a4c'],[11.2,'#a88cc8','#2f7d8a','#4a3a6c'],[-11.2,'#c8a868','#6a48a8','#6a3a3a']].forEach(([x,m,p,t])=>{const v=sculta(g,S('vecina'),x,0,-9.5,{s:1.15});v.part.muro.material=mat(m);v.part.puerta.material=mat(p);v.part.techo.material=mat(t);A.vid.push(v.part.glass_v);});
  A.vl=A.vid[0].material;A.vo=mat('#39406e');
  A.far=[-3.5,3.5].map(x=>sculta(g,S('farola'),x,0,-3.2,{s:1.45}).part.glass_luz);
  for(const[x,z,s]of[[-5.4,-5.6,1],[5.6,-5.8,1.1],[-8,-4,1.1],[8.4,-4.4,1]])tree(g,x,z,s,1);
  // the car, in a group that shakes
  const c=A.carro=new T.Group();g.add(c);sculta(c,S('carro'));A.tapa=sculta(c,S('carrot'),...TAPA).g;sculta(c,S('mono'),0,1.99,-1.55,{s:.95});
  sculta(g,S('portico'),0,0,-2.3);const L=sign(g,'EL QUE NO LO SUELTE\n¡GANA EL CARRO!',4.2,.84,'#1f58b8','#fff',0,3.25,-2.24,{w:0,border:'#ffd23e'});L.castShadow=false;
  // three days of waiting: folding chair and paper cups
  sculta(g,S('silla'),2.0,0,.05,{r:[0,-.5,0],s:1.1});
  for(const[x,z,r]of[[1.72,.95,0],[1.9,.75,0],[1.55,1.12,1],[2.05,1.05,0],[1.62,.7,1]]){const v=new T.Group();v.position.set(x,r?.07:0,z);if(r)v.rotation.z=1.5;g.add(v);cyl(v,.075,.055,.18,'#fff',0,.09,0,{w:.014});cyl(v,.078,.07,.06,'#e2703a',0,.1,0,{w:0});}
  const nt=lienzo(256,128,g=>{const r=g.createRadialGradient(128,64,4,128,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(255,255,255,0)');g.setTransform(2,0,0,1,-128,0);g.fillStyle=r;g.fillRect(0,0,256,128);});
  A.bru=[...Array(8)].map((_,i)=>{const m=new T.Mesh(new T.PlaneGeometry(8,2.4),new T.MeshBasicMaterial({map:nt,color:'#d5def6',transparent:true,opacity:.4,depthWrite:false,fog:false}));m.renderOrder=-1;g.add(m);return m;});
  // cold breath that comes out of the open boot
  A.hal=[...Array(7)].map(()=>{const m=new T.Mesh(new T.PlaneGeometry(1,.6),new T.MeshBasicMaterial({map:nt,color:'#9fd8ff',transparent:true,opacity:0,depthWrite:false,fog:false}));m.renderOrder=3;g.add(m);return m;});
  // big hand for the close-up
  const mc=document.createElement('canvas');mc.width=1100;mc.height=800;A.mc=mc;A.mt=new T.CanvasTexture(mc);A.mt.colorSpace=T.SRGBColorSpace;A.mano=new T.Mesh(new T.PlaneGeometry(1.1,.8),new T.MeshBasicMaterial({map:A.mt,transparent:true,fog:false,depthTest:false}));A.mano.renderOrder=6;g.add(A.mano);
  A.luz=new T.PointLight('#ffc070',0,9,1.1);g.add(A.luz);A.frio=new T.PointLight('#7fd0ff',0,4,1.2);A.frio.position.set(0,1.1,-.1);g.add(A.frio);
  A.puf=puf(g,{c:'#cfd6f4'});return A;}
// st: niebla [near, far, colour, banks 0..1], ab lid 0..1, gol shake -1..1, luz [x,y,z,k], frio 0..1, oscuro, mano {p,s,o}, puf [u,x,y,z,s]
export function stepCarro(A,t,st,cam){
  const[n,f,c,b=0]=st.niebla;A.fog.near=n;A.fog.far=f;A.fog.color.set(c);NIEBLA.c.value.copy(A.fog.color);NIEBLA.n.value=n;NIEBLA.f.value=f;
  A.bru.forEach((m,i)=>{const x=((h(i)*18+t*(.22+.1*h(i,1)))%18)-9;m.visible=b>0;m.position.set(x,.45+h(i,2)*.9,-4.6-i*.6);m.material.opacity=b*.7*Math.min(1,(9-Math.abs(x))/2);m.material.color.set(st.noche?'#33488f':'#e4eafa');});
  for(const m of A.vid)m.material=st.oscuro?A.vo:A.vl;
  const q=st.gol||0;A.carro.position.y=Math.abs(q)*.035;A.carro.rotation.z=q*.012;A.tapa.rotation.x=-(st.ab||0)*1.12-Math.abs(q)*.075;
  const L=st.luz||[0,0,0,0];A.luz.position.set(L[0],L[1],L[2]);A.luz.intensity=L[3];A.frio.intensity=(st.frio||0)*3.2;
  A.hal.forEach((m,i)=>{const u=(t*.35+i/7)%1,k=st.frio||0;m.visible=k>0;m.position.set(-.7+h(i)*1.4,.92-u*.35,.12+u*.5);m.scale.setScalar(.6+u*.9);m.material.opacity=k*.34*Math.sin(u*Math.PI);});
  A.mano.visible=!!st.mano;if(st.mano){manoCarro(A.mc.getContext('2d'),st.mano,t);A.mt.needsUpdate=true;A.mano.position.set(...st.mano.p);A.mano.quaternion.copy(cam.quaternion);A.mano.scale.setScalar(st.mano.s||1);A.mano.material.color.set(st.mano.tint||'#fff');}
  if(st.puf)A.puf(...st.puf);else A.puf(-1,0,0,0);}
