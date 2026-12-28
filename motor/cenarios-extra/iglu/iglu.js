// Two places: a snowy park with an igloo and a wall of snow to draw on, and, at x TX, the inside of the igloo.
import * as T from 'three';
import {mk,mat,geo,NIEBLA} from './world.js';
import {sculta} from './sculta.js';
import {puf,nieve} from './efectos.js';
import {dibujos,hoja,revela,raya5,grano,ROJO} from './dibujos.js';
export const TX=40,IZ=-2.3; // inside; centre of the igloo
export const MX=4.4,MZ=.9; // wall of snow
export const HUECO=[MX-1.2,MX+.02,MX+1.22]; // places for drawings: the igloo, Lu perfect, Lu before
const S=n=>`sculta/${n}.glb`,W='#eaf1ff',h=(i,k=0)=>{const s=Math.sin(i*91.7+k*47.3+2.1)*43758.5453;return s-Math.floor(s);};
const PW=3.66,PH=1.5,PU=800; // drawing plane of the wall and pixels per unit
export const CAJA={lu:[HUECO[1],.86,1.02,1.34],solo:[HUECO[0],.84,1.16,1.3],feo:[HUECO[2],.80,.86,1.23]}; // centre x, y, width, height
const RAD=3.2,A0=-9,A1=80,YB=.28,YH=1.94,PX=820; // cylinder of the marks: angles from the back towards +x
export const arcoP=(u,y,r=RAD)=>{const a=(A0+u/(RAD*Math.PI/180))*Math.PI/180;return[TX+Math.sin(a)*r,y,-Math.cos(a)*r];}; // u: units along the wall
export const LARGO=RAD*(A1-A0)*Math.PI/180; // 4.97
// day marks: places of the groups of five
export const SITIO=[];for(let j=0;j<6;j++)for(let i=0;i<6;i++)SITIO.push([.10+i*.325+h(i,j)*.05,1.80-j*.30+h(i,j+9)*.04]);
for(let i=0;i<9;i++)SITIO.push([2.12+i*.325,1.82+h(i,4)*.05]);for(let i=0;i<9;i++)SITIO.push([2.12+i*.325,.06+h(i,6)*.04]);
export const NS=SITIO.length;
export const DIB=[[2.35,.98,.62],[2.98,.98,.66],[3.62,.98,.72],[4.40,1.17,.98]]; // u, height, width of each drawing on the ice
export function igluSet(scene){const A={},g=new T.Group();scene.add(g);scene.fog=new T.Fog('#a9c0ea',9,30);A.fog=scene.fog;
  const D=A.D=dibujos();
  // ---------- park
  const c=A.fuera=new T.Group();g.add(c);
  mk(c,new T.PlaneGeometry(90,60),W,0,0,-10,{r:[-Math.PI/2,0,0],w:0,cast:false});
  for(const[x,z,a,b]of[[-7,-13,6,2.2],[1,-16,8,3],[9,-14,7,2.4],[17,-13,7,2.6]])mk(c,geo('loma',()=>new T.IcosahedronGeometry(1,5)),'#c9d8f6',x,-.3,z,{s:[a,b,2.4],w:.03,cast:false});
  sculta(c,S('iglu'),0,0,IZ);A.muro=sculta(c,S('murol'),MX,0,MZ);
  for(const[x,z,s]of[[-3.6,-4.6,1.15],[3.4,-5.4,1.3],[7.6,-3.6,1.1],[-6.4,-3.4,1.3]])pino(c,x,z,s);
  sculta(c,S('farola'),-2.95,0,-.3,{s:1.15});sculta(c,S('cabana'),-6.2,0,-9.5,{s:1.25});sculta(c,S('cabana'),8.4,0,-9.8,{s:1.25});sculta(c,S('trineo'),2.0,0,.35,{s:.7,r:[0,.5,0]});
  // foot marks to the mouth
  for(let i=0;i<9;i++)mk(c,geo('hue',()=>new T.CircleGeometry(.1,14)),'#b4c6ea',(i%2?.12:-.12)+h(i)*.05,.012,.75+i*.42,{r:[-Math.PI/2,0,0],s:[.8,1.35,1],w:0,cast:false});
  const pl=(w,hh,cw,ch,mt)=>{const cv=hoja(cw,ch,()=>{}),tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;return{cv,g:cv.getContext('2d'),tx,m:new mt({map:tx,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})};};
  A.pz=pl(PW,PH,PW*PU,PH*PU,T.MeshBasicMaterial);const pm=new T.Mesh(new T.PlaneGeometry(PW,PH),A.pz.m);pm.position.set(MX,.05+PH/2,MZ+.172);c.add(pm);
  A.tapon=sculta(c,S('bloquen'),0,0,.42).g;A.nieve=nieve(c,{n:260,w:13,d:8,top:6});A.puf=puf(c,{c:'#f4f8ff',c2:'#cfe0ff'});
  A.ped=[...Array(16)].map((_,i)=>mk(c,geo('ped'+i%3,()=>new T.BoxGeometry(.2+.08*(i%3),.18,.2)),i%2?'#eef4ff':'#cfdffc',0,0,0,{w:.022}));
  // ---------- inside
  const o=A.dentro=new T.Group();o.position.set(TX,0,0);g.add(o);const q=sculta(o,S('cueva'));for(const k in q.part)q.part[k].castShadow=false;A.cierra=sculta(o,S('cuevat')).g;
  mk(o,new T.CircleGeometry(4.2,48),'#7fa6e0',0,0,0,{r:[-Math.PI/2,0,0],w:0,cast:false});
  for(let i=0;i<7;i++)mk(o,geo('lago'+i%2,()=>new T.CircleGeometry(.4+.25*(i%2),20)),'#93b9ee',(h(i)-.5)*4.4,.008+.001*i,-.2-h(i,1)*2.4,{r:[-Math.PI/2,0,0],s:[1.5,.7,1],w:0,cast:false});
  const dia=new T.Mesh(new T.PlaneGeometry(2.2,2.6),new T.MeshBasicMaterial({color:'#e8f2ff',fog:false}));dia.position.set(-Math.sin(.419)*3.95,1.2,-Math.cos(.419)*3.95);dia.rotation.y=.419;o.add(dia);A.dia=dia;
  A.mz=pl(1,1,Math.round(LARGO*PX),Math.round(YH*PX),T.MeshToonMaterial);
  // the marks can only be seen where the light is (mn: how much of the rest shows)
  A.ver={fa:{value:new T.Vector3()},fd:{value:new T.Vector3(0,0,-1)},fg:{value:0},mn:{value:0}};
  A.mz.m.onBeforeCompile=s=>{Object.assign(s.uniforms,A.ver);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wq;').replace('#include <begin_vertex>','#include <begin_vertex>\nwq=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 wq;uniform vec3 fa,fd;uniform float fg,mn;').replace('#include <map_fragment>','#include <map_fragment>\nfloat an=acos(clamp(dot(normalize(wq-fa),fd),-1.,1.));diffuseColor.a*=max(mn,fg>0.?1.-smoothstep(fg*.86,fg,an):0.);');};
  {const n=48,G=new T.BufferGeometry(),P=[],U=[],Nn=[],I=[];for(let i=0;i<=n;i++){const a=(A0+(A1-A0)*i/n)*Math.PI/180;for(const j of[0,1]){P.push(Math.sin(a)*RAD,YB+j*YH,-Math.cos(a)*RAD);U.push(i/n,j);Nn.push(-Math.sin(a),0,Math.cos(a));}if(i<n){const k=i*2;I.push(k,k+2,k+1,k+1,k+2,k+3);}}
    G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('uv',new T.Float32BufferAttribute(U,2));G.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));G.setIndex(I);A.mz.m.side=T.DoubleSide;const m=new T.Mesh(G,A.mz.m);m.receiveShadow=false;o.add(m);}
  A.foco=new T.SpotLight('#fff0c4',0,0,.23,.18,0);g.add(A.foco,A.foco.target);A.pt=new T.PointLight('#cfe4ff',0,9,1.0);g.add(A.pt);
  A.haz=new T.Mesh(new T.ConeGeometry(1,1,28,1,true).translate(0,-.5,0),new T.MeshBasicMaterial({color:'#ffe9a8',transparent:true,opacity:.13,depthWrite:false,side:T.DoubleSide,fog:false,blending:T.AdditiveBlending}));A.haz.renderOrder=4;g.add(A.haz);
  A.s1=A.s2='';return A;}
function pino(p,x,z,s){const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(s);p.add(g);mk(g,geo('tr',()=>new T.CylinderGeometry(.16,.22,1.4,12)),'#7a4a34',0,.7,0);
  for(const[r,hh,y]of[[1.15,1.5,1.5],[.92,1.3,2.35],[.62,1.1,3.1]]){mk(g,geo('pi'+r,()=>new T.CylinderGeometry(.02,r,hh,14)),'#2c7a68',0,y,0);mk(g,geo('pn'+r,()=>new T.CylinderGeometry(.02,r*.62,hh*.55,14)),'#f4f9ff',0,y+hh*.26,0,{w:.018});}}
const V=a=>new T.Vector3(...a);
// st: ta (inside), piz {lu,solo} 0..1, ray (number of day marks), dib (drawings shown 0..4), cerrado, dia, foco {a,b,k}, pt [x,y,z,k], tapon {x,z,r}|null, sn [time,k], rot (seconds since the plug broke)
export function stepIglu(A,t,st){
  const[n,f,c]=st.niebla;A.fog.near=n;A.fog.far=f;A.fog.color.set(c);NIEBLA.c.value.copy(A.fog.color);NIEBLA.n.value=n;NIEBLA.f.value=f;
  A.fuera.visible=!st.ta;A.dentro.visible=!!st.ta;const D=A.D;
  const p=st.piz||{lu:1,solo:0},k1=p.lu.toFixed(3)+p.solo.toFixed(3);
  if(!st.ta&&k1!==A.s1){A.s1=k1;const g=A.pz.g;g.clearRect(0,0,A.pz.cv.width,A.pz.cv.height);
    for(const[im,b,k]of[[D.feo[0],CAJA.feo,1],[D.lu,CAJA.lu,p.lu],[D.solo,CAJA.solo,p.solo]]){const[x,y,w,hh]=b;revela(g,im,(x-MX+PW/2-w/2)*PU,(PH+.05-y-hh/2)*PU,w*PU,hh*PU,k);}A.pz.tx.needsUpdate=true;}
  const N=Math.round(st.ray||0),k2=N+'|'+(st.dib??4);
  if(st.ta&&k2!==A.s2){A.s2=k2;const g=A.mz.g,H=A.mz.cv.height;g.clearRect(0,0,A.mz.cv.width,H);g.strokeStyle=g.fillStyle=ROJO;
    for(let i=0;i*5<N&&i<NS;i++)raya5(g,SITIO[i][0]*PX,H-(SITIO[i][1]-0)*PX+4,.21*PX,Math.min(5,N-i*5),15,i+1);
    DIB.forEach(([u,y,w],i)=>{if(i>=(st.dib??4))return;const im=i<3?D.feo[i]:D.lu,hh=w*im.height/im.width;g.drawImage(im,(u-w/2)*PX,H-(y-YB+hh/2)*PX,w*PX,hh*PX);
      if(i===3){g.font=`${.21*PX}px Marker`;g.textAlign='center';g.fillText('TOMI',(u+.02)*PX,H-(.03)*PX);}});
    A.mz.tx.needsUpdate=true;}
  A.cierra.visible=!!st.cerrado;A.dia.visible=!st.cerrado;
  const F=st.foco,on=st.ta&&F&&F.k>0;A.foco.intensity=on?F.k*2.6:0;A.haz.visible=!!on;
  A.ver.mn.value=st.mn||0;A.ver.fg.value=on?(F.an||.23):0;if(on){A.ver.fa.value.set(...F.a);A.ver.fd.value.copy(V(F.b).sub(V(F.a)).normalize());}
  if(on){const a=V(F.a),b=V(F.b),d=b.clone().sub(a),L=d.length();A.foco.position.copy(a);A.foco.target.position.copy(b);A.foco.target.updateMatrixWorld();A.foco.angle=F.an||.23;A.haz.position.copy(a);A.haz.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),d.clone().normalize());const r=Math.tan(F.an||.23)*L*.97;A.haz.scale.set(r,L*.985,r);A.haz.material.opacity=.12*F.k;}
  const q=st.ta&&st.pt||[0,0,0,0];A.pt.position.set(q[0],q[1],q[2]);A.pt.intensity=q[3];
  const tp=st.tapon;A.tapon.visible=!!tp;if(tp){A.tapon.position.set(tp.x,tp.y||0,tp.z);A.tapon.rotation.set(0,0,tp.r||0);}
  const sn=st.sn||[t,1];A.nieve(sn[0],st.nx||0,-1.6,st.ta?0:sn[1]);
  const u=st.rot??-1;A.puf(u,0,.7,.9,.68);A.ped.forEach((m,i)=>{m.visible=u>=0&&u<1.6;if(!m.visible)return;const a=i*2.4,v=1.5+h(i,2)*1.7,y=.9+h(i,1)*.7+(1.6+h(i,3)*2.4)*u-4.6*u*u;m.position.set(Math.cos(a)*v*u*1.1,Math.max(.09,y),.7+Math.abs(Math.sin(a))*v*u*.8);m.rotation.set(u*5+i,u*3,i);if(y<.09)m.rotation.set(0,i,0);});}
