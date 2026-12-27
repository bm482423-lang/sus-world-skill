import * as T from 'three';
import {drawChar,drawProp,santaHat,beard,CW,CH,INK} from './chars.js';
import {rnd} from './world.js';
import {loadSculta,sculta} from './sculta.js';
import {makeFx} from './fx.js';
import {loadKit,kit} from './kit.js';
import {makePasos} from './pasos.js';
import {clockPlaza,stepPlaza} from './clock.js';
const W=1080,H=1920,FPS=30,NF=1854,DUR=NF/FPS;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lp=(a,b,k)=>a+(b-a)*k;
const ss=(t,a,b)=>{const k=cl((t-a)/(b-a));return k*k*(3-2*k);};
const back=k=>{const c=1.9;k=cl(k);return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2);};
const pop=(t,a,d=.28)=>t<a?0:back((t-a)/d);
const sw=(t,L)=>{let v=L[0][1];for(const[a,b]of L)if(t>=a)v=b;return v;};
const kf=(t,L)=>{if(t<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(t<L[i][0]){const a=L[i-1],b=L[i],k=ss(t,a[0],b[0]);return Array.isArray(a[1])?a[1].map((v,j)=>typeof v==='number'&&typeof b[1][j]==='number'?lp(v,b[1][j],k):b[1][j]):lp(a[1],b[1],k);}return L.at(-1)[1];};
const hop=(t,a,b,p,q,h)=>{const k=cl((t-a)/(b-a));return[lp(p[0],q[0],k),lp(p[1],q[1],k)+Math.sin(k*Math.PI)*h,lp(p[2],q[2],k)];};
let R,scene,cam,PL,sun,hemi,out,o2,gl,words,wm;
// ---------- billboards
const pool=new Map(),plane=new T.PlaneGeometry(CW/400,CH/400);plane.translate(0,CH/800-15/400,0);
function board(key){if(!pool.has(key)){const m=new T.MeshBasicMaterial({transparent:true,alphaTest:.04,toneMapped:false});const mesh=new T.Mesh(plane,m);mesh.castShadow=true;mesh.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,alphaTest:.5});scene.add(mesh);
  const sh=new T.Mesh(new T.CircleGeometry(.42,24),new T.MeshBasicMaterial({color:'#1c1838',transparent:true,opacity:.28,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.scale.y=.5;scene.add(sh);
  pool.set(key,{mesh,sh,tex:{},sig:{},used:0});}return pool.get(key);}
function put(key,x,y,z,draw,sig,o={}){if(DRY)return;const b=board(key);b.used=1;
  const d=Math.hypot(cam.position.x-x,cam.position.z-z),px=(H/(2*Math.tan(cam.fov*Math.PI/360)*d))/400*(o.s||1);
  const q=px<.45?.45:px<.8?.8:px<1.3?1.3:px<2?2:2.9;
  if(!b.tex[q]){const c=document.createElement('canvas');c.width=Math.round(CW*q);c.height=Math.round(CH*q);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=4;b.tex[q]={c,t,g:c.getContext('2d')};}
  const u=b.tex[q];if(b.sig[q]!==sig){b.sig[q]=sig;u.g.setTransform(q,0,0,q,0,0);draw(u.g);u.t.needsUpdate=true;}
  b.mesh.material.map=u.t;b.mesh.customDepthMaterial.map=u.t;b.mesh.position.set(x,y,z);b.mesh.rotation.set(0,Math.atan2(cam.position.x-x,cam.position.z-z),0);if(o.rz)b.mesh.rotateZ(o.rz);b.mesh.scale.setScalar(o.s||1);if(o.flip)b.mesh.scale.x*=-1;b.mesh.material.color.set(o.tint||'#fff');b.mesh.visible=true;b.mesh.castShadow=o.cast!==false;
  b.sh.visible=o.gy!==undefined;if(o.gy!==undefined){b.sh.position.set(x,o.gy+.045,z-.02);const k=1/(1+Math.max(0,y-o.gy)*.8)*(o.s<.6?o.s*1.2:1);b.sh.scale.set(k,k*.5,1);}}
let NOW=0,qT=0;
function C(who,key,x,y,z,s,gy,tint){let h=0;for(const c of key)h=(h*31+c.charCodeAt(0))%997;
  const bt=(NOW+h*.37)%(2.6+(h%5)*.3);const p={bob:Math.sin(NOW*4.2+h)*3.2,tilt:Math.sin(NOW*2.1+h)*.018,...s};if(bt<.12)p.blink=1;if(p.tiltAdd)p.tilt+=p.tiltAdd;
  // only animated parts redraw every frame
  const live=p.mouth==='talk'||p.mouth==='shout'||p.tear||p.sweat||JSON.stringify([s.aL,s.aR]).includes('bell');
  if(DRY){(HIST[key]??=[]).push({t:NOW,p});return;}if(OPT.mov)alive(key,p);
  for(const k in p)if(typeof p[k]==='number')p[k]=Math.round(p[k]*500)/500;
  put(key,x,y,z,g=>drawChar(g,who,p,NOW),JSON.stringify(p)+(live?NOW.toFixed(3):''),{gy:gy??0,tint});}
const item=(kind,x,y,z,rz,s=1)=>put('it_'+kind,x,y,z,g=>{g.clearRect(0,0,CW,CH);g.save();g.translate(320,660);g.lineJoin=g.lineCap='round';if(kind==='hat')santaHat(g,-20,120);if(kind==='beard')beard(g,0,-40);if(kind==='ball')drawProp(g,'ball',0,60,0);g.restore();},kind,{rz,s,cast:true});
