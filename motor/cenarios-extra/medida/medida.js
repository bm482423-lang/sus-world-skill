// Two places: a foggy winter street (Tomi's door, lamp, barrel) and, at x TX, the tailor's workshop at night.
import * as T from 'three';
import {mk,mat,geo,NIEBLA} from './world.js';
import {sculta} from './sculta.js';
import {puf} from './efectos.js';
export const TX=40,BX=2.75; // workshop, barrel
export const PU=[-.55,.12,.52]; // step of Tomi's door
export const FILA=[TX-1.75,TX-.75,TX+.25],MES=[TX-2.75,0,-.55]; // dummies (z -1.35) and table
const S=n=>`sculta/${n}.glb`,W='#eef3ff',h=(i,k=0)=>{const s=Math.sin(i*91.7+k*47.3+2.1)*43758.5453;return s-Math.floor(s);};
const lienzo=(w,H,f)=>{const c=document.createElement('canvas');c.width=w;c.height=H;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;};
// ---------- measuring tape: a ribbon from a to b that always faces the camera; numbers every 0.2
const CT=lienzo(256,2048,g=>{g.fillStyle='#ffd23a';g.fillRect(0,0,256,2048);g.fillStyle='#2b1d1a';for(let i=0;i<64;i++){const y=i*32,l=i%8===0?256:i%4===0?120:70;g.fillRect(0,y,l,i%8===0?9:7);}g.font='118px Lilita';g.textAlign='center';g.textBaseline='middle';for(let i=0;i<8;i++){g.save();g.translate(160,i*256+132);g.fillText(String(10*(8-i)),0,6);g.restore();}});
CT.wrapT=T.RepeatWrapping;
export function cinta(par){const n=28,G=()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array((n+1)*6),3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array((n+1)*4),2));const q=[];for(let i=0;i<n;i++)q.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);g.setIndex(q);return g;};
  const a=new T.Mesh(G(),new T.MeshBasicMaterial({map:CT,side:T.DoubleSide,fog:false})),b=new T.Mesh(G(),new T.MeshBasicMaterial({color:'#2b1d1a',side:T.DoubleSide,fog:false})),tip=mk(par,geo('tip',()=>new T.BoxGeometry(1,.34,.12)),'#c9d2e6',0,0,0,{w:.018});
  for(const m of[a,b]){m.frustumCulled=false;par.add(m);}
  const p=new T.Vector3(),q=new T.Vector3(),d=new T.Vector3(),v=new T.Vector3(),s=new T.Vector3();
  return(o,cam)=>{a.visible=b.visible=tip.visible=!!o;if(!o)return;const A=new T.Vector3(...o.a),B=new T.Vector3(...o.b),M=A.clone().lerp(B,.5).add(new T.Vector3(...(o.c||[0,0,0]))),w=o.w||.1;let L=0;
    const at=(k,r)=>r.copy(A).multiplyScalar((1-k)*(1-k)).addScaledVector(M,2*k*(1-k)).addScaledVector(B,k*k);
    for(const[m,ww,back]of[[a,w,0],[b,w+.036,.012]]){const P=m.geometry.attributes.position,U=m.geometry.attributes.uv;L=0;
      for(let i=0;i<=n;i++){const k=i/n;at(k,p);at(Math.min(1,k+.01),q);at(Math.max(0,k-.01),d);d.subVectors(q,d).normalize();if(i){at((i-1)/n,q);L+=q.distanceTo(p);}v.subVectors(cam.position,p).normalize();s.crossVectors(d,v).normalize();
        const e=back?(i===0?-.018:i===n?.018:0):0;p.addScaledVector(d,e).addScaledVector(v,-back);
        P.setXYZ(i*2,p.x-s.x*ww/2,p.y-s.y*ww/2,p.z-s.z*ww/2);P.setXYZ(i*2+1,p.x+s.x*ww/2,p.y+s.y*ww/2,p.z+s.z*ww/2);U.setXY(i*2,0,L/1.28);U.setXY(i*2+1,1,L/1.28);}
      P.needsUpdate=U.needsUpdate=true;}
    tip.visible=o.tip!==0;tip.scale.setScalar(w*1.25);tip.position.set(...(o.fin==='a'?o.a:o.b));tip.lookAt(cam.position);};}
// ---------- the two pages: what Tomi loses, the man wins
function paginas(){return lienzo(1400,900,g=>{g.fillStyle='#fbeec8';g.fillRect(0,0,1400,900);g.strokeStyle='rgba(120,150,210,.45)';g.lineWidth=4;for(let y=200;y<880;y+=86){g.beginPath();g.moveTo(30,y);g.lineTo(1370,y);g.stroke();}
  const s=g.createLinearGradient(600,0,800,0);s.addColorStop(0,'rgba(90,50,40,0)');s.addColorStop(.5,'rgba(90,50,40,.55)');s.addColorStop(1,'rgba(90,50,40,0)');g.fillStyle=s;g.fillRect(600,0,200,900);
  g.textAlign='center';g.textBaseline='middle';g.lineCap=g.lineJoin='round';
  for(const[x,t,c,L,d]of[[350,'TOMI','#1f58b8',[132,124,116,108],-1],[1050,'YO','#b3202c',[231,239,247,255],1]]){g.fillStyle=c;g.font='190px Marker';g.fillText(t,x,118);
    g.font='150px Marker';L.forEach((n,i)=>{g.fillStyle='#33222a';g.fillText(n,x-70,310+i*158);});
    g.strokeStyle=c;g.lineWidth=30;const a=d>0?830:262,b=d>0?262:830,X=x+215;g.beginPath();g.moveTo(X,a);g.lineTo(X,b);g.moveTo(X-62,b-d*-72);g.lineTo(X,b);g.lineTo(X+62,b-d*-72);g.stroke();}});}
export function medidaSet(scene){const A={},g=new T.Group();scene.add(g);scene.fog=new T.Fog('#8a96c2',5,20);A.fog=scene.fog;
  // ---------- street
  const c=A.calle=new T.Group();g.add(c);
  mk(c,new T.PlaneGeometry(90,60),W,0,0,-10,{r:[-Math.PI/2,0,0],w:0,cast:false});
  mk(c,new T.PlaneGeometry(60,2.6),'#aebbdc',0,.012,3.9,{r:[-Math.PI/2,0,0],w:0,cast:false});
  for(let i=0;i<30;i++)mk(c,geo('lj'+i%3,()=>new T.PlaneGeometry(.75+(i%3)*.12,.5)),i%2?'#9aaad2':'#c0cbe8',-16+i*1.15+h(i)*.3,.02,3.2+h(i,1)*1.4,{r:[-Math.PI/2,0,(h(i,2)-.5)*.3],w:0,cast:false});
  A.vid=[];const V=(x,m,p,t,s=1)=>{const v=sculta(c,S('vecina'),x,0,0,{s});v.part.muro.material=mat(m);v.part.puerta.material=mat(p);v.part.techo.material=mat(t);A.vid.push(v.part.glass_v);return v;};
  V(0,'#d98a78','#2f9a62','#5a3a5c');V(-5.4,'#7a9cc8','#c98a2a','#45508c');V(5.7,'#8fae86','#b0404c','#4a3a4c');V(11.2,'#a88cc8','#2f7d8a','#4a3a6c');V(-10.8,'#c8a868','#6a48a8','#6a3a3a');
  [[-7,'#8a7a9a'],[0.5,'#7f90b8'],[8,'#9a8a90']].forEach(([x,w],i)=>{const q=sculta(c,S('cabana'),x,0,-13,{s:1.5});q.part.muro.material=mat(w);});
  A.far=[-2.05,3.62,7.9].map(x=>sculta(c,S('farola'),x,0,.95,{s:1.28}).part.glass_luz);
  A.bar=sculta(c,S('barril'),BX,0,1.9).g;mk(c,geo('loma',()=>new T.IcosahedronGeometry(1,4)),W,BX+.75,-.02,1.65,{s:[.7,.24,.42],w:.02,cast:false});mk(c,geo('loma',()=>0),W,-2.9,-.02,-.5,{s:[.8,.3,.5],w:.02,cast:false});
  A.vl=A.vid[0].material;A.vo=mat('#39406e');
  // slow banks of fog
  const nt=lienzo(256,128,g=>{const r=g.createRadialGradient(128,64,4,128,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(255,255,255,0)');g.setTransform(2,0,0,1,-128,0);g.fillStyle=r;g.fillRect(0,0,256,128);});
  A.bru=[...Array(9)].map((_,i)=>{const m=new T.Mesh(new T.PlaneGeometry(7,2.6),new T.MeshBasicMaterial({map:nt,color:'#b4bfe2',transparent:true,opacity:.4,depthWrite:false,fog:false}));m.renderOrder=i<6?-1:5;c.add(m);return m;});
  // ---------- workshop
  const o=A.taller=new T.Group();o.position.set(TX,0,-4);g.add(o);const q=sculta(o,S('taller'));for(const k in q.part)q.part[k].castShadow=false;A.noche=q.part.glass_noche;
  mk(o,new T.PlaneGeometry(8.4,9),'#6a4a4c',0,0,3.4,{r:[-Math.PI/2,0,0],w:0,cast:false});for(let i=0;i<20;i++)mk(o,geo('tabla',()=>new T.PlaneGeometry(.028,9)),'#432c38',-4.1+i*.43,.006,3.4,{r:[-Math.PI/2,0,0],w:0,cast:false});
  const fuera=new T.Mesh(new T.PlaneGeometry(4,4),new T.MeshBasicMaterial({map:lienzo(8,256,g=>{const r=g.createLinearGradient(0,0,0,256);r.addColorStop(0,'#33489a');r.addColorStop(.6,'#7f9be0');r.addColorStop(1,'#c4d4fb');g.fillStyle=r;g.fillRect(0,0,8,256);}),fog:false}));fuera.position.set(2.0,1.6,-1.7);o.add(fuera);
  A.hoja=sculta(o,S('puerta'),1.49,0,.06,{s:1.05}).g;A.hoja.scale.y=1.255;
  A.man=FILA.map((x,i)=>{const m=sculta(g,S('maniqui'),x,0,-1.35);m.part.torso.material=mat(['#8d3a52','#2f7a7c','#b98a3c'][i]);return m.g;});
  sculta(g,S('perchero'),TX+2.45,0,-1.75);sculta(g,S('mesat'),MES[0],0,MES[2]);A.lamp=sculta(g,S('lampara'),TX-1.4,2.55,-.5);
  A.lib=sculta(g,S('libro')).g;const ab=A.ab=sculta(g,S('libroab')).g;const pg=new T.Mesh(new T.PlaneGeometry(.985,.655),new T.MeshBasicMaterial({map:paginas(),fog:false}));pg.rotation.x=-Math.PI/2;pg.position.y=.0725;ab.add(pg);
  A.luz=new T.PointLight('#ffc070',0,9,1.1);g.add(A.luz);A.luna=new T.PointLight('#8fb0ff',0,7,1.2);A.luna.position.set(TX+2.0,1.7,-3.4);g.add(A.luna);
  A.cin=cinta(g);A.puf=puf(g,{c:'#cfd6f4'});return A;}
// st: niebla [near, far, colour, banks 0..1], ta (in the workshop), door 0..1, cin, lib {p,r}, ab {p,r,s}, luz [x,y,z,k], luna, puf [u,x,y,z,s]
export function stepMedida(A,t,st,cam){
  const[n,f,c,b=0]=st.niebla;A.fog.near=n;A.fog.far=f;A.fog.color.set(c);NIEBLA.c.value.copy(A.fog.color);NIEBLA.n.value=n;NIEBLA.f.value=f;
  A.calle.visible=!st.ta;A.taller.visible=!!st.ta;for(const m of A.man)m.visible=!!st.ta;
  A.bru.forEach((m,i)=>{const z=i<6?-1.2-i*1.7:2.9,x=cam.position.x+((h(i)*14+t*(.22+.1*h(i,1)))%14)-7;m.visible=!st.ta&&b>0;m.position.set(x,.35+h(i,2)*.9*(i<6?1:.1),z);m.material.opacity=b*(i<6?.75:.42)*Math.min(1,(7-Math.abs(x-cam.position.x))/2);});
  for(const m of A.vid)m.material=st.oscuro?A.vo:A.vl;
  A.hoja.rotation.y=-(st.door||0)*1.5;A.cin(st.cin,cam);
  A.lib.visible=!!st.lib;if(st.lib){A.lib.position.set(...st.lib.p);A.lib.rotation.set(...(st.lib.r||[0,0,0]));A.lib.scale.setScalar(1.15);}
  A.ab.visible=!!st.ab;if(st.ab){A.ab.position.set(...st.ab.p);A.ab.rotation.set(...(st.ab.r||[0,0,0]));A.ab.scale.setScalar(st.ab.s||1);}
  const L=st.luz||[0,0,0,0];A.luz.position.set(L[0],L[1],L[2]);A.luz.intensity=L[3];A.luna.intensity=st.luna||0;
  if(st.puf)A.puf(...st.puf);else A.puf(-1,0,0,0);}
