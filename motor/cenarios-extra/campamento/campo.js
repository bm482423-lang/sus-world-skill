// One place: a winter camp by a frozen lake. From right to left: rocks (x 5.3), block of ice (1.9), campfire (-.9), tent (-4.2)
import * as T from 'three';
import {mk,mat,geo,NIEBLA} from './world.js';
import {sculta} from './sculta.js';
import {humo,chispas,puf} from './efectos.js';
import {llama} from './chars.js';
const S=n=>`sculta/${n}.glb`,h=(i,k=0)=>{const s=Math.sin(i*91.7+k*47.3+2.1)*43758.5453;return s-Math.floor(s);};
export const ROCA=5.3,HIELO=1.9,FUEGO=-.9,TIENDA=-4.2;
const tela=(w,H)=>{const c=document.createElement('canvas');c.width=w;c.height=H;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return{c,g:c.getContext('2d'),t};};
export function campoSet(scene){const A={},g=new T.Group();scene.add(g);scene.fog=new T.Fog('#8a96c2',7,26);A.fog=scene.fog;
  mk(g,new T.PlaneGeometry(120,60),'#dfe8fa',0,0,-6,{r:[-Math.PI/2,0,0],w:0,cast:false});
  // the lake: flat ice with pale cracks, a snowy edge
  mk(g,new T.CircleGeometry(1,60),'#8fc3e8',0,.015,-11,{r:[-Math.PI/2,0,0],s:[15,6.2,1],w:0,cast:false});mk(g,new T.CircleGeometry(1,60),'#a9d6f2',-1,.02,-11.4,{r:[-Math.PI/2,0,0],s:[11,4.2,1],w:0,cast:false});
  for(let i=0;i<13;i++)mk(g,new T.PlaneGeometry(1,1),'#e6f5ff',(h(i)-.5)*20,.03,-8-h(i,1)*6,{r:[-Math.PI/2,0,h(i,2)*2-1],s:[1.2+h(i,3)*2.2,.05,1],w:0,cast:false});
  for(let i=0;i<34;i++){const a=i/34*Math.PI*2,m=mk(g,geo('mon',()=>new T.IcosahedronGeometry(1,3)),'#f1f6ff',Math.cos(a)*15.2,-.12,-11+Math.sin(a)*6.4,{w:0,cast:false});m.scale.set(1.5+h(i),.32+h(i,1)*.2,.8);}
  // soft snow mounds in the camp
  for(let i=0;i<26;i++){const m=mk(g,geo('mon',()=>new T.IcosahedronGeometry(1,3)),i%2?'#edf3ff':'#d6e1f7',(h(i,5)-.5)*20,-.12,-2.4-h(i,6)*2.2,{w:0,cast:false});m.scale.set(.9+h(i,7)*1.2,.22+h(i,8)*.16,.6);}
  // mountains behind the lake
  for(let i=0;i<9;i++){const x=-20+i*5+h(i)*2,H=6+h(i,1)*4.5,z=-21-h(i,2)*3;mk(g,new T.ConeGeometry(H*.72,H,6),['#7587bd','#6a7cb4','#8291c4'][i%3],x,H/2-.3,z,{w:0,cast:false,r:[0,h(i,3)*3,0]});mk(g,new T.ConeGeometry(H*.26,H*.36,6),'#eef4ff',x,H*.82-.28,z+.02,{w:0,cast:false,r:[0,h(i,3)*3,0]});}
  for(const[x,z,s]of[[-7.6,-3.6,1.25],[-6.2,-5.0,1.0],[-2.3,-4.3,.95],[.4,-5.2,1.1],[3.6,-3.9,1.15],[4.9,-5.1,1.0],[7.4,-3.2,1.35],[8.8,-4.6,1.1],[-9.6,-4.6,1.2],[10.6,-3.4,1.2]])sculta(g,S('pino'),x,0,z,{s,r:[0,x,0]});
  sculta(g,S('rocas'),ROCA,0,.1,{s:1.0});sculta(g,S('rocas'),ROCA+1.5,0,-1.4,{s:1.15,r:[0,1,0]});
  A.bloque=sculta(g,S('bloque'),HIELO,0,-.55).g;A.egg=mk(g,geo('egg',()=>new T.SphereGeometry(1,28,20)),'#fdf6e3',HIELO,1.08,-.41,{s:[.2,.26,.2]});for(const[x,y]of[[-.4,.3],[.45,.1],[.1,.65],[.05,-.1]]){const m=mk(A.egg,geo('mota',()=>new T.SphereGeometry(1,14,10)),'#7cc48a',x,y,Math.sqrt(Math.max(0,1-x*x-y*y))-.08,{w:0,cast:false});m.scale.set(.15,.12,.12);}
  const f=sculta(g,S('fogata'),FUEGO,0,-.35);A.brasa=f.part.glass_brasa;A.br=[A.brasa.material,mat('#2a2434')];
  const L=tela(300,360);A.ll=L;A.fl=new T.Mesh(new T.PlaneGeometry(1.25,1.5),new T.MeshBasicMaterial({map:L.t,transparent:true,fog:false,depthWrite:false}));A.fl.position.set(FUEGO,.86,-.22);A.fl.renderOrder=2;g.add(A.fl);
  A.luzF=new T.PointLight('#ff9a3c',0,9,1.0);A.luzF.position.set(FUEGO,1.0,.75);g.add(A.luzF);A.chis=chispas(g);A.hum=humo(g,{dark:'#8d93b8',light:'#c3cbe6'});
  // tent with a cloth door that shows a shadow
  const t=sculta(g,S('tienda'),TIENDA,0,-.9,{s:1.15});A.lona=t.part.glass_lona;A.lOff=mat('#c96f22');A.lOn=mat('#ffa033',.72);sculta(g,S('saco'),TIENDA,.05,-.95);
  const D=tela(560,440);A.pd=D;const tri=new T.BufferGeometry();tri.setAttribute('position',new T.BufferAttribute(new Float32Array([-1.46,.05,0,1.46,.05,0,0,2.26,0]),3));tri.setAttribute('uv',new T.BufferAttribute(new Float32Array([0,0,1,0,.5,1]),2));
  A.door=new T.Mesh(tri,new T.MeshBasicMaterial({map:D.t,side:T.DoubleSide}));A.door.position.set(TIENDA,0,.56);g.add(A.door);
  A.luzT=new T.PointLight('#ffb24d',0,6,1.0);A.luzT.position.set(TIENDA+.1,1.25,.1);g.add(A.luzT);
  // tracks with three toes, from the rocks towards the fire
  A.hue=[...Array(15)].map((_,i)=>{const q=new T.Group();for(const a of[-.55,0,.55])mk(q,geo('dedo',()=>new T.CircleGeometry(1,14)),'#6d86c4',Math.sin(a)*.075,.02,-Math.cos(a)*.075,{r:[-Math.PI/2,0,-a],s:[.026,.075,1],w:0,cast:false});q.position.set(ROCA-1.0-i*.2,.012,1.15+(i%2?.09:-.09)+Math.sin(i*.6)*.12);q.rotation.y=1.45;q.scale.setScalar(1.25);g.add(q);return q;});
  const nt=tela(256,128);{const G=nt.g,r=G.createRadialGradient(128,64,4,128,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(255,255,255,0)');G.setTransform(2,0,0,1,-128,0);G.fillStyle=r;G.fillRect(0,0,256,128);}
  A.bru=[...Array(11)].map((_,i)=>{const m=new T.Mesh(new T.PlaneGeometry(8,2.2),new T.MeshBasicMaterial({map:nt.t,color:'#d5def6',transparent:true,opacity:.4,depthWrite:false,fog:false}));m.renderOrder=-1;g.add(m);return m;});
  A.est=[...Array(60)].map((_,i)=>{const m=new T.Mesh(geo('est',()=>new T.CircleGeometry(.075,8)),new T.MeshBasicMaterial({color:'#fff',fog:false,transparent:true,opacity:0}));m.position.set((h(i,11)-.5)*34,9+h(i,12)*11,-29);m.scale.setScalar(.5+h(i,13));g.add(m);return m;});
  A.luz=new T.PointLight('#ffc070',0,9,1.1);g.add(A.luz);A.puf=puf(g,{c:'#f2f6ff',c2:'#dfe9ff'});return A;}
// st: niebla [near, far, colour, banks], fuego 0..1, apagado (seconds since the snow hit), egg, lona 0..1, puerta 0 closed..1 open, sombra 0..1, hue 0..15, luz [x,y,z,k], est stars 0..1, puf
export function stepCampo(A,t,st,cam){
  const[n,f,c,b=0]=st.niebla;A.fog.near=n;A.fog.far=f;A.fog.color.set(c);NIEBLA.c.value.copy(A.fog.color);NIEBLA.n.value=n;NIEBLA.f.value=f;
  A.bru.forEach((m,i)=>{const x=((h(i)*24+t*(.24+.12*h(i,1)))%24)-12;m.visible=b>0;m.position.set(x,.5+h(i,2)*.8,-3.4-i*.55);m.material.opacity=b*.62*Math.min(1,(12-Math.abs(x))/2);m.material.color.set(st.colb||'#e4eafa');});
  A.est.forEach((m,i)=>{m.material.opacity=(st.est||0)*(.55+.45*Math.sin(t*(1+h(i)*2)+i));});
  const k=st.fuego||0,w=.9+.1*Math.sin(t*13)*Math.sin(t*7.3);A.fl.visible=k>.02;A.brasa.material=k>.02?A.br[0]:A.br[1];
  if(k>.02){const g=A.ll.g;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,300,360);llama(g,96,318,.95,t+.7);llama(g,204,318,.95,t+1.9);llama(g,150,326,1.55,t);A.ll.t.needsUpdate=true;A.fl.quaternion.copy(cam.quaternion);A.fl.scale.set(.7+.3*k,k,1);A.fl.position.y=.12+.74*k;}
  A.luzF.intensity=k*w*(st.fk??7);A.chis(t,FUEGO,.6,-.2,k*.7);A.hum(t,FUEGO,.35,-.3,{k:st.humo||0,h:3.4,s:.34,wind:-.4});
  A.egg.visible=!!st.egg;A.lona.material=(st.lona||0)>.5?A.lOn:A.lOff;A.luzT.intensity=(st.lona||0)*5;
  const p=st.puerta||0;A.door.visible=p<.98;A.door.scale.x=1-p;A.door.position.x=TIENDA-1.4*p;
  if(p<.98){const g=A.pd.g,W=560,H=440,on=st.lona||0,G=g.createRadialGradient(280,300,30,280,300,320);G.addColorStop(0,on>.5?'#fff0a8':'#b8641e');G.addColorStop(1,on>.5?'#ff9a2a':'#a35214');g.fillStyle=G;g.fillRect(0,0,W,H);
    if(st.sombra>0){const q=1+.05*Math.sin(t*2.4),y=330+8*Math.sin(t*2.4);g.fillStyle=`rgba(58,20,34,${.86*st.sombra})`;for(let i=0;i<15;i++){const a=Math.PI*.93+i/14*Math.PI*1.14;g.beginPath();g.arc(280+Math.cos(a)*92*q,y+Math.sin(a)*92*q,36,0,7);g.fill();}g.beginPath();g.arc(280,y,96*q,0,7);g.fill();g.fillRect(190,y+30,180,120);}
    g.strokeStyle='#7a3a12';g.lineWidth=7;g.beginPath();g.moveTo(280,0);g.lineTo(280,H);g.stroke();A.pd.t.needsUpdate=true;}
  A.hue.forEach((q,i)=>{q.visible=i<(st.hue||0);});
  const L=st.luz||[0,0,0,0];A.luz.position.set(L[0],L[1],L[2]);A.luz.intensity=L[3];
  if(st.puf)A.puf(...st.puf);else A.puf(-1,0,0,0);}
