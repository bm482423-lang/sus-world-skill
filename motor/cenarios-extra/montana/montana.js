// Snowy village under a mountain (x 0), the climb (x SUB), the summit (x CIM) and the way down on a sled (x BAJ).
import * as T from 'three';
import {box,cyl,sph,mk,mat,sign,geo} from './world.js';
import {sculta} from './sculta.js';
import {kit} from './kit.js';
import {nieve,puf,rayo} from './efectos.js';
export const SUB=120,CIM=200,BAJ=290,GX=-9.4,PEN=.5,CUE=.4,PICO=[0,13.6,-36];
const S=n=>`sculta/${n}.glb`,W='#f4f8ff',h=(i,k=0)=>{const s=Math.sin(i*91.7+k*47.3+2.1)*43758.5453;return s-Math.floor(s);};
// Mountain with a jagged snow cap. Vertex colours, flat faces.
function monte(g,x,y,z,r,H,seed=1,o={}){
  const N=26,M=9,P=[],hh=(i,j)=>h(((i%N)+N)%N+j*31,seed);
  const pt=(i,j)=>{const k=j/M,a=i/N*6.283,R=r*(1-Math.pow(k,.86))*(1+.24*(hh(i,j)-.5)*(j&&j<M?1:0))+.05;return[Math.cos(a)*R,H*k+(j&&j<M?(hh(i,j+50)-.5)*H*.05:0),Math.sin(a)*R*.72];};
  const pos=[],col=[],roca=new T.Color(o.c||'#7f8fc0'),roca2=new T.Color(o.c2||'#93a3d2'),nv=new T.Color(W);
  for(let j=0;j<M;j++)for(let i=0;i<N;i++){const A=pt(i,j),B=pt(i+1,j),C=pt(i+1,j+1),D=pt(i,j+1);
    for(const[u,v,w,q]of[[A,D,B,0],[B,D,C,1]]){pos.push(...u,...v,...w);const lim=(o.nieve??.5)+(i%2?.13:-.07)+(hh(i,90)-.5)*.12,c=(j+q*.4)/M>lim?nv:hh(i,j+q)>.5?roca:roca2;for(let t=0;t<3;t++)col.push(c.r,c.g,c.b);}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(pos,3));G.setAttribute('color',new T.Float32BufferAttribute(col,3));G.computeVertexNormals();
  const sn=new Float32Array(pos.length);for(let i=0;i<pos.length;i+=3){const l=Math.hypot(pos[i],r*.4,pos[i+2]);sn[i]=pos[i]/l;sn[i+1]=r*.4/l;sn[i+2]=pos[i+2]/l;}G.setAttribute('sn',new T.BufferAttribute(sn,3));
  return mk(g,G,new T.MeshToonMaterial({vertexColors:true,gradientMap:mat('#ffffff').gradientMap,side:T.DoubleSide}),x,y,z,{w:.06,cast:false,recv:false});}
function pino(p,x,y,z,s=1){const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);cyl(g,.14,.2,.9,'#7a4a34',0,.35,0,{n:10});
  [[1.0,1.25,1.2],[.8,1.1,1.95],[.55,.95,2.65]].forEach(([r,H,Y],i)=>{cyl(g,.02,r,H,i%2?'#2f9a72':'#278765',0,Y,0,{n:12});cyl(g,.02,r*.62,H*.56,W,0,Y+H*.235,0,{n:12,w:.012});});return g;}
const loma=(g,x,z,a,b,c)=>mk(g,geo('loma',()=>new T.IcosahedronGeometry(1,4)),W,x,-.02,z,{s:[a,b,c],w:.02,cast:false});
const nube=(c,n,o={})=>{const g=new T.Group();for(let j=0;j<n;j++)mk(g,geo('nb'+(j%3),()=>new T.IcosahedronGeometry(1+(j%3)*.32,3)),o.m||new T.MeshBasicMaterial({color:c}),j*1.3-n*.65,(j%2)*.45+(j%3)*.2,-(j%2)*.3,{w:o.w??0,cast:false,recv:false});return g;};
const cartel=(p,txt,w,H,x,y,z,o={})=>{const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*H/w);const g=c.getContext('2d');g.fillStyle=o.bg;g.fillRect(0,0,c.width,c.height);const L=txt.split('\n');let f=c.height/L.length*.8;g.font=`${f}px Lilita`;const m=Math.max(...L.map(l=>g.measureText(l).width));if(m>c.width-60)f*=(c.width-60)/m;g.font=`${f}px Lilita`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=o.fg||'#fff';L.forEach((l,i)=>g.fillText(l,c.width/2,c.height*(i+.5)/L.length+f*.05));
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const q=new T.Mesh(new T.PlaneGeometry(w,H),new T.MeshBasicMaterial({map:t}));q.position.set(x,y,z);p.add(q);return q;};
export function montanaSet(scene){const A={};
  // ---------- village
  const g=new T.Group();scene.add(g);A.g=g;
  mk(g,new T.PlaneGeometry(70,70),W,0,0,-12,{r:[-Math.PI/2,0,0],w:0,cast:false});
  for(const q of[-1.05,-.35,.35,1.05])mk(g,new T.PlaneGeometry(.1,26),'#c9d9f2',q*1.5,.012,2,{r:[-Math.PI/2,0,0],w:0,cast:false});
  for(const[x,z,a,b,c]of[[-5.6,-5.4,1.6,.5,.9],[5.3,-7.6,1.8,.6,1],[-3.6,-9,1.7,.5,.8],[3.8,-10,2,.6,1],[8.6,-4.5,1.6,.55,.9],[-13,-4,2,.7,1.1],[-3.7,-2.4,.8,.26,.5],[3.4,-1.8,.7,.22,.45]])loma(g,x,z,a,b,c);
  A.monte=monte(g,...[PICO[0],-.6,PICO[2]],17,14.4,3);monte(g,-19,-.6,-44,13,9.5,5);monte(g,18,-.6,-45,14,10.5,8);
  const ar=sculta(g,S('arco'),0,0,-6);A.ar=ar.g;A.b27=cartel(ar.g,'CARRERA 2027',4.6,.76,0,3.45,.08,{bg:'#1f5cb8'});A.b26=cartel(ar.g,'CARRERA 2026',4.6,.76,0,3.45,.081,{bg:'#1f5cb8'});
  sculta(g,S('puesto'),4.9,0,-3.4,{r:[0,-.28,0]});cartel(g,'CHOCOLATE',1.9,.34,4.78,.5,-2.86,{bg:'#8f2230',fg:'#fff6da'}).rotation.y=-.28;
  for(const[x,z,ry,w,d]of[[-6.2,-12,.16,'#e8854a','#2a8096'],[6.6,-13,-.16,'#5b9bd1','#e2303a'],[-12.4,-11,.3,'#e4b04a','#7a48c8'],[12.6,-11,-.3,'#c65f74','#1f8a50']]){const q=sculta(g,S('cabana'),x,0,z,{r:[0,ry,0],s:1.15});q.part.muro.material=mat(w);q.part.puerta.material=mat(d);}
  for(const[x,z,s]of[[-3.7,-13,1.25],[3.4,-14.5,1.3],[-9.2,-13.5,1.4],[9.8,-14,1.5],[-15.5,-9,1.4],[16,-9,1.4],[8.2,-8.5,1.1],[-13.6,-6.4,1.2]])pino(g,x,0,z,s);
  for(const q of[-1,1])for(let i=0;i<3;i++){const x=q*2.9,z=-3.6+i*2;cyl(g,.035,.035,1.7,'#fff',x,.85,z,{n:10,w:.018});mk(g,geo('ban',()=>new T.ConeGeometry(.26,.62,3,1).rotateZ(-Math.PI/2).scale(1,1,.12)),['#e2303a','#ffd23e','#2c7be5'][i],x+.33,1.42,z,{w:.018});}
  // trail gate
  const P=sculta(g,S('porton'),GX,0,-1);cartel(P.g,'PROHIBIDO\nSUBIR',1.7,.54,0,1.78,.16,{bg:'#c9262c'});for(const q of[-1,1])for(let i=0;i<3;i++)kit(g,'kenney-nature/fence-simple',GX+q*(2.6+i*2.05),0,-1.05,{s:2.1});
  for(let i=0;i<5;i++)loma(g,GX+Math.sin(i*1.3)*.6,-3-i*2,1.3-.1*i,.12,.8);pino(g,GX-2.6,0,-3.4,1.15);pino(g,GX+2.7,0,-4.2,1.25);monte(g,GX-4,-.6,-30,13,12,11);
  // ---------- climb: the ground is y = PEN * (x - SUB)
  const s=new T.Group();s.position.x=SUB;scene.add(s);const an=Math.atan(PEN);mk(s,new T.BoxGeometry(60,.6,9),W,Math.sin(an)*.3,-Math.cos(an)*.3,-1.6,{r:[0,0,an],cast:false,w:.03});
  for(const[x,z,k]of[[-5,-4,1.1],[-1.6,-4.6,1.3],[2.2,-4.2,1.1],[5.6,-4.7,1.35],[9,-4,1.1]])pino(s,x,PEN*x-.25,z,k);for(const[x,z,k]of[[-3.2,-3,.6],[3.6,-3.2,.7],[.6,-2.9,.45]])sculta(s,S('rocas'),x,PEN*x-.12,z,{s:k,r:[0,0,an*.6]});
  monte(s,-9,-13,-32,15,14,21);monte(s,9,-11,-38,17,17,22);
  // ---------- summit
  const c=new T.Group();c.position.x=CIM;scene.add(c);A.cim=c;
  {const G=new T.CylinderGeometry(5.6,8.4,5,18,3).toNonIndexed();const p=G.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y<2.4){const a=Math.round(Math.atan2(p.getZ(i),p.getX(i))*50);const k=1+.16*(h(a,Math.round(y*9))-.5);p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k);}}G.computeVertexNormals();G.setAttribute('sn',G.attributes.normal.clone());mk(c,G,'#8d9ccb',0,-2.56,-1.2,{cast:false,w:0});mk(c,new T.CylinderGeometry(5.62,5.9,.3,18),W,0,-.15,-1.2,{cast:false,w:.03});}
  A.arbol=sculta(c,S('arbolseco'),-1.25,0,-1.3,{s:1.05}).g;sculta(c,S('rocas'),2.35,0,-2.1,{s:1.05});sculta(c,S('rocas'),-3.6,0,-1.9,{s:.8,r:[0,.7,0]});sculta(c,S('rocas'),4.3,0,-.6,{s:.7,r:[0,-.5,0]});
  for(const[x,z,a,b,d]of[[1.2,-3.6,1.5,.4,.8],[-1.5,-3.9,1.8,.5,.8],[3.6,.4,.8,.2,.5],[-2.9,.3,.8,.2,.5]])loma(c,x,z,a,b,d);
  monte(c,-13,-14,-34,14,13.5,31);monte(c,3,-15,-40,17,15,32);monte(c,18,-14,-36,13,13,33);
  A.mar=[];for(let i=0;i<7;i++){const n=nube('#e6eefc',7);n.position.set(-24+i*8,-4.6-(i%2)*.8,-16-(i%3)*3);n.scale.setScalar(1.7);c.add(n);A.mar.push(n);}
  // ---------- way down: the ground is y = -CUE * z
  const b=new T.Group();b.position.x=BAJ;scene.add(b);const ac=Math.atan(CUE);mk(b,new T.BoxGeometry(60,.6,110),W,0,-.3*Math.cos(ac),-.3*Math.sin(ac)-30,{r:[ac,0,0],cast:false,w:0}).position.set(0,-.3*Math.cos(ac)+30*CUE,-.3*Math.sin(ac)-30);
  A.pb=[];for(let i=0;i<16;i++){const k=i%2?1:-1;A.pb.push([pino(b,k*(2.7+h(i,3)*4.5),0,0,.95+h(i,4)*.5),i*3.2]);}for(let i=0;i<6;i++)A.pb.push([sculta(b,S('rocas'),(i%2?1:-1)*(2.0+h(i,6)*1.2),0,0,{s:.55}).g,i*8.3+2]);
  A.rs=[];for(let i=0;i<14;i++)A.rs.push(sph(b,.2,W,0,0,0,{w:.016,cast:false}));
  // ---------- things that move
  const G0=new T.Group();scene.add(G0);A.t=sculta(G0,S('trineo')).g;A.t.rotation.order='YXZ';A.t2=['#2c7be5','#1f9e5a','#ffb020','#8e44ad','#ff6fae'].map(q=>{const r=sculta(G0,S('trineo'));r.part.tablas.material=mat(q);return r.g;});
  A.tg=sculta(G0,S('taza')).g;A.tz=[0,1,2].map(()=>sculta(G0,S('taza')).g);
  A.li=sculta(G0,S('linterna')).g;A.lr=sculta(G0,S('linterna_r')).g;cartel(A.lr,'RAMÓN',.34,.115,0,.075,.186,{bg:'#fff2cf',fg:'#5a2f1a'});A.tapan=sph(A.lr,.19,W,0,.09,.12,{w:.012});
  const cv=document.createElement('canvas');cv.width=cv.height=128;{const q=cv.getContext('2d'),r=q.createRadialGradient(64,64,6,64,64,64);r.addColorStop(0,'rgba(255,230,140,.95)');r.addColorStop(.3,'rgba(255,205,90,.42)');r.addColorStop(1,'rgba(255,190,60,0)');q.fillStyle=r;q.fillRect(0,0,128,128);}
  A.gl=mk(G0,new T.PlaneGeometry(2.6,2.6),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}),0,0,0,{w:0,cast:false,recv:false});
  A.on=[];for(let i=0;i<4;i++){const m=new T.Mesh(new T.RingGeometry(.86,1,56),new T.MeshBasicMaterial({color:'#fff',transparent:true,depthWrite:false,side:T.DoubleSide}));G0.add(m);A.on.push(m);}
  A.to=[];const mo=[mat('#5f688c'),mat('#6f789c')];for(let i=0;i<7;i++){const n=nube('',6,{m:mo[i%2],w:.05});n.scale.setScalar(1.55);g.add(n);A.to.push(n);}
  A.cl=[];for(let i=0;i<8;i++){const n=nube('#fff',4);n.position.set(-34+i*10,16+(i*37%5),-48);n.scale.setScalar(1.2);g.add(n);A.cl.push(n);}
  A.ni=nieve(G0,{n:460,w:12,d:11,top:9});A.pu=puf(G0,{c:'#ffffff',c2:'#bfe2ff'});A.cf=puf(G0,{n:0,m:46,c:'#ffe27a',c2:'#ff5a7a'});A.cf2=puf(G0,{n:0,m:40,c:'#ffe27a',c2:'#ffd23e'});A.ra=rayo(G0);return A;}
export function stepMontana(A,t,S,cam){
  const pl=(o,p)=>{o.visible=!!p;if(p){o.position.set(p[0],p[1],p[2]);o.rotation.set(p[4]||0,p[3]||0,p[5]||0);o.scale.setScalar(p[6]||1);}};
  const X=cam.position.x;A.ar.visible=!S.noar;A.b26.visible=!!S.b26;A.b27.visible=!S.b26;pl(A.t,S.tr);A.t2.forEach((o,i)=>pl(o,S.t2?.[i]));pl(A.tg,S.tg);A.tz.forEach((o,i)=>pl(o,S.tz?.[i]));
  pl(A.li,S.li);pl(A.lr,S.lr);A.tapan.scale.setScalar(Math.max(.001,S.tapa??1));A.gl.visible=!!S.li&&!S.off;if(S.li)A.gl.position.set(S.li[0],S.li[1]+.27*(S.li[6]||1),S.li[2]+.2);
  // rings of the voice: S.on=[t0,x,y,z,size,speed]
  A.on.forEach((m,i)=>{const o=S.on;const u=o?(t-o[0])*(o[5]||1)-i*.22:-1,L=1.1;m.visible=u>0&&u<L;if(m.visible){m.position.set(o[1],o[2],o[3]);m.scale.setScalar(o[4]*(.12+u/L));m.material.opacity=.95*(1-u/L);m.lookAt(cam.position);}});
  if(S.ida!==undefined)A.on.forEach((m,i)=>{const u=(t-S.ida)/.75-i*.18;m.visible=u>0&&u<1;if(m.visible){m.position.set(0,1.2+u*9,-1-u*28);m.scale.setScalar(.5+u*3.2);m.material.opacity=1-u*.6;m.lookAt(cam.position);}});
  const k=S.tor||0;A.to.forEach((n,i)=>{n.visible=k>0;const d=i%2?1:-1;n.position.set(d*(26*(1-k)+[1,4.6,2.4,8,6,11,9.5][i]),10.6+[1.6,.2,3.2,1.4,-.6,3,.6][i],-29-(i%3)*1.2);});
  A.cl.forEach((n,i)=>{n.visible=!k&&S.sky!=='g';n.position.x=-34+i*10+t*.15;});A.mar.forEach((n,i)=>n.position.x=-24+i*8+Math.sin(t*.4+i)*.6);
  if(S.baja!==undefined){const u=S.baja*15;A.pb.forEach(([o,z0])=>{const z=8-((z0+u)%51);o.position.z=z;o.position.y=-CUE*z-.08;});A.rs.forEach((m,i)=>{const v=(t*2.6+i/14)%1,d=i%2?1:-1;m.position.set(d*(.5+v*1.1),.05+Math.sin(v*3.14)*.7,.5-v*2.2);m.scale.setScalar(.35+.75*v*(1-v)*3);});}
  A.ni(t*(S.vi||1),X,cam.position.z-8.8,S.nev||0);
  A.pu(S.pu?t-S.pu[0]:-1,...(S.pu||[0,0,0,0]).slice(1,4),S.pu?.[4]||1);A.cf(S.cf?t-S.cf[0]:-1,...(S.cf||[0,0,0,0]).slice(1,4),S.cf?.[4]||1);A.cf2(S.cf?t-S.cf[0]-.12:-1,(S.cf?.[1]||0)+.3,(S.cf?.[2]||0)-.5,S.cf?.[3]||0,(S.cf?.[4]||1)*1.2);return A.ra(t,S.ray||[],2.5,13.5,-28);}
