import * as T from 'three';
import {drawChar,drawProp,CW,CH,INK} from './chars.js';
import {rnd} from './world.js';
import {camp,stepCamp,trail,SEAT,CHAIR,CRATE,PILE} from './camp.js';
const W=1920,H=1080,FPS=30;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lp=(a,b,k)=>a+(b-a)*k;
const ss=(t,a,b)=>{const k=cl((t-a)/(b-a));return k*k*(3-2*k);};
const back=k=>{const c=1.9;k=cl(k);return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2);};
const pop=(t,a,d=.28)=>t<a?0:back((t-a)/d);
let R,scene,cam,A,moon,hemi,out,o2,gl,SG,wm;
const norm=w=>w.toLowerCase().replace(/["¡!¿?…,.:]/g,'');
let CU=[];// cue lookup per segment
const cue=(k,w,n=1)=>{const L=CU[k][w];if(!L||!L[n-1])throw new Error(`cue ${k} ${w} ${n}`);return L[n-1];};
// ---------- billboards
const pool=new Map(),plane=new T.PlaneGeometry(CW/400,CH/400);plane.translate(0,CH/800-15/400,0);
function put(key,x,y,z,draw,sig,o={}){if(!pool.has(key)){const mesh=new T.Mesh(plane,new T.MeshBasicMaterial({transparent:true,alphaTest:.02,toneMapped:false}));mesh.renderOrder=3;scene.add(mesh);pool.set(key,{mesh,tex:{},sig:{},used:0});}
  const b=pool.get(key);b.used=1;const d=Math.hypot(cam.position.x-x,cam.position.z-z),px=(H/(2*Math.tan(cam.fov*Math.PI/360)*d))/400*(o.s||1);const q=px<.4?.4:px<.62?.62:px<.95?.95:px<1.4?1.4:px<2?2:2.8;
  if(!b.tex[q]){const c=document.createElement('canvas');c.width=Math.round(CW*q);c.height=Math.round(CH*q);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=4;b.tex[q]={c,t,g:c.getContext('2d')};}
  const u=b.tex[q];if(b.sig[q]!==sig){b.sig[q]=sig;u.g.setTransform(q,0,0,q,0,0);draw(u.g);u.t.needsUpdate=true;}
  const m=b.mesh;m.material.map=u.t;m.position.set(x,y,z);m.rotation.set(0,Math.atan2(cam.position.x-x,cam.position.z-z),0);m.scale.setScalar(o.s||1);if(o.flip)m.scale.x*=-1;m.material.color.set(o.tint||'#fff');m.material.opacity=o.a??1;m.visible=(o.a??1)>.02;}
let NOW=0,LIT=1;const c1=new T.Color(),c2=new T.Color();
function C(who,key,p,s,o={}){let h=0;for(const c of key)h=(h*31+c.charCodeAt(0))%997;const bt=(NOW+h*.37)%(2.6+(h%5)*.3);const q={bob:Math.sin(NOW*3.4+h)*3,tilt:Math.sin(NOW*1.9+h)*.018,...s};if(bt<.12)q.blink=1;
  const live=q.mouth==='talk'||q.mouth==='shout'||q.tear||q.sweat;for(const k in q)if(typeof q[k]==='number')q[k]=Math.round(q[k]*300)/300;
  const flick=.965+.035*Math.sin(NOW*13+h);const tint='#'+c1.set('#7f93d8').lerp(c2.set('#ffe3c2'),cl(LIT)).multiplyScalar(flick).getHexString();
  put(key,p[0],p[1],p[2],g=>drawChar(g,who,q,NOW),JSON.stringify(q)+(live?NOW.toFixed(3):''),{tint:o.tint||tint,a:o.a,s:o.s,flip:o.flip});}
// ---------- cast shadows lying on the snow, away from the fire
const shp=new Map();const SGEO=(()=>{const g=new T.PlaneGeometry(1,1,1,8),p=g.attributes.position;for(let i=0;i<p.count;i++){const v=p.getY(i)+.5,x=p.getX(i);p.setXYZ(i,x*(1+v*.28),0,v);}return g;})();
function shadow(key,who,seat,s,o={}){if(!shp.has(key)){const c=document.createElement('canvas');c.width=CW;c.height=CH;const t=new T.CanvasTexture(c);t.anisotropy=8;const m=new T.Mesh(SGEO,new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,side:T.DoubleSide,color:'#1b2350'}));m.renderOrder=1;scene.add(m);shp.set(key,{m,t,c,g:c.getContext('2d'),used:0});}
  const b=shp.get(key);b.used=1;const g=b.g;g.globalCompositeOperation='source-over';drawChar(g,who,s,0);
  if(o.chair){g.fillStyle='#000';g.fillRect(206,380,22,440);g.fillRect(412,380,22,440);g.fillRect(206,560,228,30);}
  g.globalCompositeOperation='source-in';g.fillStyle='#fff';g.fillRect(0,0,CW,CH);g.globalCompositeOperation='source-over';b.t.needsUpdate=true;
  const[x,,z]=seat,a=Math.atan2(x,z),L=(o.len||3.7)*(1+.025*Math.sin(NOW*9+x)),w=(o.w||2.1);b.m.position.set(x+Math.sin(a)*(o.off??.1),.045,z+Math.cos(a)*(o.off??.1));b.m.rotation.set(0,a+(o.rot||0)+.02*Math.sin(NOW*7+x),0);b.m.scale.set(-w,1,L);b.m.material.opacity=(o.a??.62)*(.93+.07*Math.sin(NOW*11));b.m.visible=b.m.material.opacity>.02;}
const sitS=(o={})=>({sit:1,eyes:'dot',mouth:'flat',brow:'',...o});
// ---------- moods
const MOOD={
 calm:t=>({eyes:'dot',mouth:'smile',brow:'up'}),
 listen:t=>({eyes:'dot',mouth:'flat',brow:'up'}),
 laugh:t=>({eyes:'happy',mouth:'grin',brow:'up',tilt:Math.sin(t*17)*.05,bob:Math.abs(Math.sin(t*11))*-9,aL:[-120,470],aR:[120,470]}),
 gasp:t=>({eyes:'huge',mouth:'O',brow:'up',aL:[-122,350,.7],aR:[122,350,.7]}),
 think:t=>({eyes:'dot',mouth:'smirk',brow:'skew',aR:[70,392]}),
 happy:t=>({eyes:'happy',mouth:'smile',brow:'up'}),
 scared:t=>({eyes:'wide',mouth:'wavy',brow:'sad',sweat:1,hx:Math.sin(t*46)*1.6,aL:[-105,470],aR:[105,470]}),
 sad:t=>({eyes:'wet',mouth:'frown',brow:'sad'}),
 warm:t=>({eyes:'wet',mouth:'smile',brow:'up'}),
 talk:t=>({eyes:'dot',mouth:'talk',brow:'up'}),
 shout:t=>({eyes:'squint',mouth:'shout',brow:'angry',aL:[-185,250+Math.sin(t*26)*16],aR:[185,250+Math.cos(t*26)*16]}),
};
const KID=['mateo','lu','tomi','nacho'];const look={mateo:.85,lu:.8,tomi:-.8,nacho:-.85};
function kids(t,M,o={}){for(const k of KID){if(o.skip===k)continue;const m=M[k]||M.all||'listen';const s=typeof m==='string'?MOOD[m](t):m;C(k,k,SEAT[k],sitS({lx:look[k],...s}),{a:o.a?.[k]??o.a?.all});}}
// ---------- story state
let PUFF=[];
const steam=(t,a=1)=>{for(let i=0;i<10;i++){const q=(t*.45+i*.31)%1,m=i%5;PUFF.push([CRATE[0]-.5+m*.27+Math.sin(t*2+i)*.05,.9+q*.75,CRATE[2]+.1,.18+q*.34,(1-q)*.42*a]);}};
const breath=(t,x,y,z,dx=0,dz=0,a=1)=>{const T0=2.0,u=(t%T0)/T0;for(let i=0;i<7;i++){const q=cl(u*1.5-i*.05);if(q<=0||q>=1)continue;PUFF.push([x+dx*q*(1+i*.12)+Math.sin(i*4)*.07,y+q*.32+Math.cos(i*3)*.06,z+dz*q*(1+i*.12),.14+q*.42,Math.sin(q*3.14)*.34*a,'#eaf1ff']);}};
const LEFT=[7,6,5,4,3,2,1,0];
const OLDW={old:[CHAIR[0],0,CHAIR[2]]};
const PANEL={p:[0,2.05,9.1],l:[0,1.42,0]};
const SHOTS=[];
function build(){const c=cue;const near=(k,d=2.9,x={lu:.5,tomi:-.5,mateo:.3,nacho:-.3}[k],y=1.45,l=1.28)=>({p:[SEAT[k][0]+x,y,SEAT[k][2]+d],l:[SEAT[k][0]+x*.35,l,SEAT[k][2]]});
  const mv=(s,dz=.45)=>({...s,p2:[s.p[0]*.985,s.p[1],s.p[2]-dz]});
  const end=t=>({t,...PANEL,p:[0,2.3,11.2],p2:PANEL.p,l2:PANEL.l,whip:1,ease:1});
  const toss=[{t:-1,p:[.9,1.75,5.4],l:[-.55,.55,.3],p2:[.5,1.65,4.7],l2:[-.2,.7,.2]}];
  SHOTS[0]=[{t:-1,p:[-1.1,5.9,10.6],l:[-.7,.2,2.3],p2:[-.9,5.4,10.2],l2:[-.8,.3,2.6]},
   {t:c(0,'nieve')-.1,p:[-2.4,4.9,8.9],l:[-1.75,.0,4.0],p2:[-2.0,4.4,8.0],l2:[-1.7,0,4.0],d:.5},
   {t:c(0,'sombra',2),cut:1,p:[1.3,1.6,6.6],l:[-1.0,.6,2.6],p2:[.7,1.5,5.9],l2:[-1.1,.55,2.8]},
   {t:c(0,'de',2),whip:1,...mv(near('lu',2.7))},{t:c(0,'nadie'),whip:1,p:[3.2,1.7,4.2],l:[3.45,1.2,-.5],p2:[3.35,1.65,3.7]},
   {t:c(0,'porque'),cut:1,p:[.9,1.9,5.6],l:[-.3,.8,0],p2:[.4,1.8,5.0]},{t:c(0,'por'),p:[-1.6,1.5,4.3],l:[-1.35,.35,.8],p2:[-1.65,1.35,3.7],d:.4},
   {t:c(0,'y',2),cut:1,p:[-4.2,1.9,6.4],l:[-.9,.65,2.6],p2:[-3.4,1.7,5.7],l2:[-.95,.7,2.6]},end(c(0,'primera')-.25)];
  SHOTS[1]=[...toss,{t:c(1,'tomi')-.05,whip:1,...mv(near('tomi',2.7))},{t:c(1,'las')-.05,cut:1,p:[1.9,1.75,3.9],l:[1.52,.62,1.4],p2:[1.8,1.75,3.4]},{t:c(1,'llevan'),p:[1.5,2.35,2.75],l:[1.53,.6,1.42],p2:[1.52,2.2,2.6],d:.4},{t:c(1,'y'),cut:1,p:[.6,2.5,9.9],l:[.1,1.0,-.3],p2:[.5,2.4,9.4]},{t:c(1,'otra')-.05,whip:1,...mv(near('lu',2.4),.3),sh:c(1,'otra')+.05},end(c(1,'el')-.25)];
  SHOTS[2]=[...toss,{t:c(2,'nacho')-.05,whip:1,...mv(near('nacho',2.8,-.3))},{t:c(2,'huellas')-.1,cut:1,p:[-1.6,2.5,.6],l:[1.6,.0,6.8],p2:[-1.3,2.3,1.0],l2:[2.4,.0,8.2]},{t:c(2,'llegan')-.05,cut:1,p:[3.4,3.1,8.6],l:[1.6,.0,6.2],p2:[2.2,2.4,6.9],l2:[-.6,.25,2.9]},{t:c(2,'una'),cut:1,p:[1.6,1.5,6.0],l:[1.1,.0,4.6],p2:[1.45,1.4,5.7]},{t:c(2,'y'),cut:1,p:[.4,2.5,9.9],l:[0,1.0,-.3],p2:[.3,2.4,9.4]},end(c(2,'tercera')-.25)];
  SHOTS[3]=[...toss,{t:c(3,'quién')-.1,whip:1,...mv(near('lu',2.6),.2)},{t:c(3,'yo')-.04,cut:1,...mv(near('tomi',2.5),.15)},{t:c(3,'yo',2)-.04,cut:1,...mv(near('nacho',2.5,-.25),.15)},{t:c(3,'pensé')-.04,cut:1,...mv(near('mateo',2.5),.15)},{t:c(3,'tú'),cut:1,p:[.5,2.5,9.9],l:[0,1.0,-.2],p2:[.4,2.4,9.5],sh:c(3,'tú')},end(c(3,'cuarta')-.25)];
  SHOTS[4]=[...toss,{t:c(4,'la')-.05,cut:1,p:[-2.6,5.0,8.2],l:[-1.75,.0,3.9],p2:[-2.5,4.6,7.7],sh:c(4,'movió')+.05},{t:c(4,'ahora'),cut:1,p:[1.1,1.9,7.4],l:[-1.6,.2,3.7],p2:[.6,1.8,6.9]},{t:c(4,'algo',2)-.05,cut:1,p:[-2.3,3.9,7.0],l:[-2.1,.0,4.3],p2:[-2.3,3.4,6.4]},{t:c(4,'visera')-.12,whip:1,...mv(near('tomi',2.2),.35)},end(c(4,'quinta')-.2)];
  SHOTS[5]=[...toss,{t:c(5,'mateo')-.05,whip:1,...mv(near('mateo',2.7),.3)},{t:c(5,'alguien')-.05,p:[-3.7,1.42,2.1],l:[-3.87,1.33,.15],p2:[-3.75,1.4,1.85],d:.3},{t:c(5,'silencio')-.08,cut:1,p:[.2,6.4,7.4],l:[0,.2,.2],p2:[.2,7.0,7.9]},{t:c(5,'ninguno'),cut:1,p:[3.3,1.6,3.5],l:[3.5,1.2,-.5],p2:[3.35,1.58,3.2]},end(c(5,'sexta')-.25)];
  SHOTS[6]=[...toss,{t:c(6,'hace')-.05,cut:1,p:[-.8,1.2,8.8],l:[.4,2.7,-3],p2:[-.4,1.3,8.2]},{t:c(6,'pero')-.05,cut:1,p:[-3.2,1.6,3.7],l:[-3.5,1.25,-.5],p2:[-3.3,1.55,3.2]},{t:c(6,'solo')-.05,whip:1,p:[-3.5,1.7,5.2],l:[-.85,1.0,2.5],p2:[-3.0,1.6,4.6]},end(c(6,'séptima')-.25)];
  const O=CHAIR,oc=(d=2.0,x=.35)=>({p:[O[0]+x,1.5,O[2]-d],l:[O[0]+x*.3,1.28,O[2]]});
  SHOTS[7]=[...toss,{t:c(7,'el',2)-.05,p:[1.0,1.6,4.7],l:[0,.65,0],p2:[.8,1.5,3.9],d:.5},{t:c(7,'y')-.05,cut:1,p:[-2.6,4.6,8.0],l:[-1.7,.0,3.8],p2:[-2.4,4.0,7.2]},
   {t:c(7,'lu')-.05,cut:1,...mv(near('lu',2.7),.3)},{t:c(7,'el',3)-.04,cut:1,p:[1.7,2.2,3.3],l:[1.53,.6,1.42],p2:[1.65,2.1,3.1]},{t:c(7,'las',2)-.04,cut:1,p:[2.8,2.7,7.4],l:[1.0,.0,5.2],p2:[2.5,2.5,7.0]},{t:c(7,'el',4)-.04,cut:1,p:[-3.4,1.7,5.0],l:[-.85,1.0,2.5],p2:[-3.2,1.65,4.8]},
   {t:c(7,'chicos')-.08,cut:1,...mv(near('lu',2.3),.35)},{t:c(7,'somos')-.05,cut:1,p:[.3,2.4,10.2],l:[0,1.05,-.3],p2:[.2,2.3,9.2],sh:c(7,'somos')},{t:c(7,'entonces')-.05,cut:1,p:[-2.6,1.5,2.0],l:[-2.95,1.3,-1.35],p2:[-2.9,1.4,.25],l2:[-3.0,1.33,-1.35]},
   {t:c(7,'yo')-.55,cut:1,p:[-.6,1.6,-1.3],l:[-.9,1.2,2.4],p2:[-.75,1.55,-.7]},{t:c(7,'yo',3),p:[.2,1.7,-.3],l:[-.7,1.1,2.4],p2:[.3,1.7,-.4],d:.5},{t:c(7,'estamos')-.05,cut:1,...mv(near('mateo',2.3),.2)},{t:c(7,'no',3)-.06,cut:1,...mv(oc(2.0),-.25)},
   {t:c(7,'vengo')-.05,cut:1,p:[1.6,2.6,9.6],l:[-.2,1.0,.6],p2:[-.6,2.4,9.0]},{t:c(7,'porque')-.05,cut:1,p:[.8,2.4,9.6],l:[0,1.05,-.4],p2:[.7,2.3,9.0]},
   {t:c(7,'tomi')-.05,cut:1,...mv(near('tomi',2.5),.2)},{t:c(7,'una')-.05,cut:1,p:[O[0]+.45,1.35,O[2]-1.55],l:[O[0]+.38,.98,O[2]],p2:[O[0]+.45,1.3,O[2]-1.35]},{t:c(7,'igual')-.05,cut:1,...mv(near('tomi',2.1),.1)},{t:c(7,'eres')-.05,p:[2.7,1.4,.6],l:[2.95,1.35,-1.35],p2:[2.75,1.4,.3],d:.4},
   {t:c(7,'sí')-.08,cut:1,p:[O[0]+.1,1.45,O[2]-1.9],l:[O[0],1.3,O[2]],p2:[O[0]+.05,1.45,O[2]-1.55]},{t:c(7,'el',8)-.05,cut:1,p:[.8,1.3,3.4],l:[0,.45,0],p2:[.7,1.2,3.0]},{t:c(7,'y',4)-.05,cut:1,p:[.8,2.3,9.7],l:[0,1.05,-.4],p2:[.7,2.2,9.1]},
   {t:c(7,'cuenta')-.05,cut:1,...mv(near('nacho',2.4,-.2),.2),sh:c(7,'cuenta')},{t:c(7,'ya')-.05,cut:1,...mv(oc(1.9),-.15)},{t:c(7,'entonces',2)-.05,cut:1,p:[-.35,1.55,-1.0],l:[-.45,1.15,2.4],p2:[-.4,1.5,-.6]},{t:c(7,'pues')-.05,p:[.15,1.42,.35],l:[.12,1.3,2.35],p2:[.12,1.42,.55],d:.35},{t:c(7,'llámanos')+.5,p:[-.45,1.6,-1.2],l:[-.45,1.15,2.4],p2:[-.45,1.65,-1.8],d:.7},
   {t:c(7,'un',2)-.35,cut:1,p:[1.0,2.6,9.8],l:[.3,1.1,0],p2:[1.5,2.3,8.6]},{t:c(7,'y',6)-.05,cut:1,p:[.2,1.7,3.6],l:[3.2,1.0,8.4],p2:[.5,1.65,4.0]},{t:c(7,'que',7)-.06,cut:1,p:[2.6,1.65,3.9],l:[3.0,1.2,7.2],p2:[2.6,1.6,4.1]},
   {t:c(7,'nos',2)-.05,cut:1,p:[-.6,2.2,10.0],l:[0,1.05,-.3],p2:[.2,2.2,9.5]},{t:c(7,'y',7)-.05,p:[0,8.6,9.0],l:[0,.1,-.9],p2:[0,10.0,7.6],l2:[0,.1,-1.4],d:1.7},{t:c(7,'cuatro',2)-.1,p:[0,10.8,6.6],l:[0,0,-1.5],p2:[0,11.6,7.0],l2:[0,0,-1.5],d:.8},
   {t:c(7,'y',8)-.15,cut:1,p:[2.6,1.5,1.4],l:[2.95,1.3,-1.35],p2:[2.7,1.48,.9]},{t:c(7,'llamar',2)-.1,p:[0,2.1,10.0],l:[0,1.75,-.3],p2:[0,2.1,9.7],d:.8},{t:c(7,'palabra')+.8,p:[0,3.0,11.4],l:[0,1.9,0],p2:[0,3.3,12.6],l2:[0,2.3,0],d:1.6}];
  SHOTS.forEach(s=>s.sort((a,b)=>a.t-b.t));}
function acts(k,t,panel){const c=cue;PUFF=[];LIT=1;let S={fire:1,flare:0,li:44,left:LEFT[k],thrown:1,mugs:5};
  let older=0;
  if(k>0&&!panel){S.thrown=cl((t-.05)/.5);S.flare=t>.55?Math.exp(-(t-.55)*2.6):0;}
  if(k===0){S.left=7;const q=c(0,'primer');S.left=6;S.thrown=cl((t-q)/.5);S.flare=t>q+.5?Math.exp(-(t-q-.5)*2.2):0;}else S.left=Math.max(0,7-k-1);
  if(k===7){S.left=0;S.thrown=1;}
  // counts shown: story k+1 burns one log
  const shS=sitS({mouth:'none',aL:[-112,560],aR:[112,560]});let shO={chair:1};
  const cap=k>4||(k===4&&(panel||t>c(4,'ahora')));if(cap)shS.aR=[178,430,.32,'cap'];
  if(k===4&&!panel){const m=c(4,'movió');const j=ss(t,m,m+.22);shO.rot=lp(0,.26,j);shO.len=lp(3.7,4.0,j);if(t<c(4,'ahora')&&t>m)shS.aR=[lp(112,178,ss(t,m,m+.3)),lp(560,430,ss(t,m,m+.3))];}else if(k>4||(k===4&&panel)){shO.rot=.26;shO.len=4.0;}
  if(k===6&&!panel&&t>c(6,'sale',2)-.05){breath(t-c(6,'sale',2)+.1,CHAIR[0]-.25,1.42,CHAIR[2]+.2,-.7,.35);}
  steam(t);
  if(panel){const M={};const ev=RX[k];for(const q of KID){const i=KID.indexOf(q);const seq=['calm','listen','think','happy','listen'];let m=seq[(Math.floor((t+i*1.7)/3.4)+i*2)%5];for(const[a,b]of ev){const d=t-a-i*.07;if(d>0&&d<2.3)m=b;}const s={...MOOD[m](t)};s.ly=-.45;M[q]={lx:look[q],...s};}
    kids(t,M);shadow('sh','ramon',CHAIR,shS,shO);return S;}
  if(k===0){const d=c(0,'de',2),n=c(0,'nadie'),r=c(0,'primer');const m=t<d?'scared':t<n?null:t<r?'scared':'calm';
    kids(t,m?{all:m}:{lu:{...MOOD.talk(t),brow:'sad',lx:.6,ly:.3,aR:[178,470]},all:'scared'});}
  if(k===1){const m=c(1,'mira'),o=c(1,'otra'),e=c(1,'el');kids(t,t<m?{tomi:'laugh',all:'happy'}:t<o?{tomi:{eyes:'wide',mouth:'o',brow:'up',lx:-.7,ly:.9},all:{eyes:'wide',mouth:'flat',brow:'sad',ly:.6}}:t<e?{lu:'shout',all:'gasp'}:{all:'calm'});}
  if(k===2){const h=c(2,'huellas'),y=c(2,'y');kids(t,t<h?{nacho:{eyes:'wide',mouth:'o',brow:'up',lx:-.4,ly:1,lean:-.3},all:'listen'}:t<y?{all:'scared'}:t<c(2,'tercera')?{mateo:{...MOOD.scared(t),lx:-.9},lu:{...MOOD.scared(t),lx:.9},tomi:{...MOOD.scared(t),lx:.9},nacho:'gasp'}:{all:'listen'});}
  if(k===3){const a=c(3,'quién'),b=c(3,'yo'),d=c(3,'yo',2),e=c(3,'pensé'),f=c(3,'tú'),g=c(3,'cuarta');kids(t,{lu:t>a&&t<b?{...MOOD.talk(t),brow:'skew'}:t>f&&t<g?'gasp':'listen',tomi:t>b&&t<d?{eyes:'wide',mouth:'talk',brow:'up',lx:0,tilt:Math.sin(t*12)*.09,aL:[-150,470],aR:[150,470]}:t>f&&t<g?'gasp':'listen',nacho:t>d&&t<e?{eyes:'dot',mouth:'talk',brow:'sad',lx:0,tilt:Math.sin(t*12)*.09,aL:[-140,500],aR:[140,500]}:t>f&&t<g?'gasp':'listen',mateo:t>e&&t<f?{eyes:'wide',mouth:'talk',brow:'sad',lx:.9,aR:[185,440]}:t>f&&t<g?'gasp':'listen'});}
  if(k===4){const v=c(4,'visera')-.12,q=c(4,'quinta')-.1;kids(t,t>v&&t<q?{tomi:{eyes:'huge',mouth:'o',brow:'up',lx:0,ly:-.8,aR:[158,128,1.5]},all:'gasp'}:t<v&&t>.6?{all:'scared'}:{all:'listen'});}
  if(k===5){const a=c(5,'alguien'),s=c(5,'silencio'),q=c(5,'sexta')-.2;kids(t,t<a?{mateo:{eyes:'half',mouth:'flat',brow:'sad',lx:.3,ly:.5},all:'listen'}:t<s?{mateo:{...MOOD.talk(t),brow:'sad',lx:.4},all:'listen'}:t<q?{tomi:{...MOOD.scared(t),aR:[80,392]},all:'scared'}:{all:'listen'});}
  if(k===6){kids(t,t<c(6,'séptima')-.2?{all:'scared'}:{all:'listen'});}
  if(k<7){shadow('sh','ramon',CHAIR,shS,shO);return S;}
  // ===== the last story
  const ap=c(7,'apaga'),yo=c(7,'yo'),so=c(7,'somos'),en=c(7,'entonces'),bo=c(7,'borrarse'),e2=c(7,'entonces',2),pu=c(7,'pues'),ll=c(7,'llámanos'),es=c(7,'esa'),un=c(7,'un',2)-.35,nos=c(7,'nos',2)-.05,sb=c(7,'cuatro',2);
  S.left=0;S.thrown=1;
  if(t>=un){S.mugs=4;S.nochair=1;S.flare=.15;const seat=(q)=>SEAT[q];const sit=t>=nos;const ta=t>c(7,'llamar',2)-.1,outro=t>c(7,'palabra')+.8;
    if(!sit){C('tviejo2','tv2',SEAT.tomi,sitS(t>c(7,'y',6)?{eyes:'happy',mouth:'grin',brow:'up',lx:.5}:{eyes:'half',mouth:'smile',brow:'up',lx:-.6,aL:[-150,430,.3,'mug']}));shadow('s2','tomi',SEAT.tomi,sitS(),{a:.55});
      if(t>c(7,'y',6)-.05){const w=c(7,'y',6),q=cl((t-w)/(nos-w));const P=[['nviejo','ov1',.02],['luvieja','ov2',.0],['viejo','ov3',-.03]];const base=.36+q*.2;
        P.forEach(([who,key],i)=>{const[x,z]=trail(base);const px=x+(i-1)*1.05,pz=z+(i%2)*.35;const qa=t>c(7,'que',7)&&t<c(7,'que',8),qb=t>=c(7,'que',8);
          let s={walk:t*8+i,eyes:'half',mouth:'flat',brow:'angry',lx:i===0?.9:i===2?-.9:0};if(i===0){if(qa||!qb&&Math.sin(t*5)>0)s={...s,mouth:'shout',eyes:'squint',aR:[225,400]};else s={...s,eyes:'wide',mouth:'frown'};}if(i===2){if(qb)s={...s,mouth:'shout',eyes:'squint',aL:[-190,250+Math.sin(t*24)*18],aR:[190,250+Math.cos(t*24)*18]};else s={...s,mouth:'talk',aL:[-160,430]};}if(i===1)s={walk:t*8,eyes:'happy',mouth:'grin',brow:'up',tilt:Math.sin(t*9)*.05};
          C(who,key,[px,Math.abs(Math.sin(t*8+i))*.04,pz],s);});}}
    else{const up=t>sb-.3&&t<c(7,'y',8);const j=t>nos&&t<nos+1.9?'grin':'smile';const sh=ss(t,sb-.55,sb+.25);
      const mk=(q,s)=>sitS({lx:look[q],...s});
      C('tviejo2','tv2',SEAT.tomi,t>c(7,'y',8)-.15&&!ta?sitS({lx:0,eyes:'wet',mouth:'talk',brow:'up'}):mk('tomi',{eyes:'happy',mouth:j,brow:'up',lx:ta?0:-.8,aL:[-150,430,.3,'mug']}));
      C('nviejo','ov1',SEAT.nacho,mk('nacho',{eyes:'happy',mouth:j,brow:'up',aL:[-150,430,.3,'mug'],tilt:Math.sin(t*8)*.04}));C('luvieja','ov2',SEAT.lu,mk('lu',{eyes:'happy',mouth:j,brow:'up',aR:[150,430,.3,'mug']}));C('viejo','ov3',SEAT.mateo,mk('mateo',{eyes:'happy',mouth:j,brow:'up',aR:[150,430,.3,'mug'],tilt:Math.sin(t*7+1)*.04}));
      S.mugs=0;const wv=q=>sitS({mouth:'none',aL:[-165,lp(560,235,sh)+Math.sin(t*6+q)*16*sh],aR:[165,lp(560,235,sh)-Math.sin(t*6+q)*16*sh]});KID.forEach((q,i)=>shadow('s'+(i+3),q,SEAT[q],wv(i),{a:.68*ss(t,nos+.2,nos+.9),len:lp(2.6,3.7,sh)}));}
    return S;}
  S.fire=t<ap-.5?1:lp(1,.3,ss(t,ap-.5,ap+.5));if(t>c(7,'fuego',3)-.1)S.fire=lp(.3,.12,ss(t,c(7,'fuego',3),c(7,'muere')+.5));if(t>e2)S.fire=lp(.12,.05,ss(t,e2,ll+1));
  LIT=lp(.18,1,cl((S.fire-.05)/.95));if(t>yo)LIT=Math.max(LIT,.5);S.li=44*lp(.28,1,cl(S.fire));if(t<1)S.flare=t>.55?Math.exp(-(t-.55)*2.6):0;S.thrown=cl((t-.05)/.5);if(S.thrown>=1)S.left=0;
  const rs=c(7,'respira')-.2;shO.len=4.0*(1+(t>rs&&t<yo?.09*Math.sin((t-rs)*4.2):0));shO.w=2.1*(1+(t>rs&&t<yo?.07*Math.sin((t-rs)*4.2):0));shadow('sh','ramon',CHAIR,shS,shO);
  if(t>rs-.2&&t<yo-.6)breath(t-rs,CHAIR[0]-.25,1.42,CHAIR[2]+.2,-.7,.35);
  // the old man
  const oa=ss(t,yo-.12,yo+.35);if(oa>0&&t<un){const hold={aR:[150,470,.32,'cap']};let s={eyes:'dot',mouth:'smile',brow:'sad',lx:.25,...hold};const tk=(a,b)=>t>a&&t<b;
    if(t<c(7,'estamos'))s={...s,mouth:'talk',eyes:'half'};if(tk(c(7,'no',3)-.06,c(7,'vengo')))s={...s,mouth:'talk',eyes:'wet'};if(tk(c(7,'vengo'),c(7,'tomi')))s={...s,mouth:'talk',lx:0};if(tk(c(7,'una')-.1,c(7,'igual')))s={...s,ly:.9,aR:[120,lp(470,450,1),.32,'cap']};
    if(tk(c(7,'sí')-.1,c(7,'el',8)))s={...s,eyes:'wet',mouth:'talk',lx:0,tear:1};if(tk(c(7,'ya')-.1,e2))s={...s,eyes:'wet',mouth:'frown',brow:'sad',ly:.7,lx:0,tear:1};if(t>e2)s={...s,eyes:'wet',mouth:t>ll+.4?'smile':'frown',lx:t>ll+.9?0:.85,tear:t>ll};
    C('tviejo','tv',CHAIR,sitS(s),{a:oa});if(t<c(7,'estamos'))breath(t-yo,CHAIR[0]+.2,1.2,CHAIR[2]-.25,.35,-.4,.7);}
  // the kids fade like a memory
  let a=1;if(t>so&&t<yo)a=t<en?.62+.18*Math.sin(t*15):lp(.62,.85,ss(t,en,en+1));else if(t>=yo&&t<c(7,'y',4))a=.92;else if(t>=c(7,'y',4))a=lp(.92,.42,ss(t,c(7,'y',4),bo+.3))+.06*Math.sin(t*9);if(t>es-.5)a=0;const gone=1-ss(t,ll+.55,ll+1.35);
  const face=t<c(7,'lu')?{all:'scared'}:t<so?{lu:t>c(7,'chicos')-.1?{...MOOD.talk(t),eyes:'wet',brow:'sad'}:'think',all:'scared'}:t<en?{nacho:{eyes:'huge',mouth:'O',brow:'up',lx:0,ly:1,aL:[-120,400],aR:[120,400]},all:'gasp'}:t<yo?{lu:t>c(7,'y',2)-.05?{eyes:'wide',mouth:'talk',brow:'sad',lx:0,ly:0}:{eyes:'dot',mouth:'flat',brow:'skew',lx:lp(.8,0,ss(t,en+.6,en+2.4)),ly:0},all:'scared'}
   :t<c(7,'no',3)?{mateo:t>c(7,'estamos')-.05&&t<c(7,'pregunta',2)?{...MOOD.talk(t),eyes:'wet',brow:'sad',lx:.3}:MOOD.sad(t),all:'gasp'}:t<c(7,'tomi')?{all:'warm'}:t<c(7,'igual')?{tomi:{eyes:'wide',mouth:'o',brow:'up',lx:-.6,ly:.5},all:'warm'}:t<c(7,'eres')?{tomi:{eyes:'wide',mouth:'o',brow:'up',lx:0,ly:-.7,aR:[158,128,1.5]},all:'warm'}:t<c(7,'sí')?{tomi:{eyes:'huge',mouth:t>c(7,'yo',4)?'talk':'o',brow:'up',lx:-.2},all:'gasp'}:t<c(7,'cuenta')?{nacho:{eyes:'huge',mouth:'O',brow:'up',lx:0,ly:1,aL:[-120,400],aR:[120,400]},all:t>c(7,'y',4)?'sad':'warm'}:t<c(7,'ya')?{nacho:'shout',all:'sad'}:{all:'warm'};
  const near=t>=e2-.05;kids(t,face,{a:{all:a*gone},skip:near?'tomi':0});
  if(near&&t<es){const w=ss(t,e2-.1,e2+.9);C('tomi','tomi',[lp(1.35,.18,w),0,2.25],{walk:w<1?t*13:0,eyes:t>pu?'wet':'dot',mouth:t>pu&&t<ll+.95?'talk':'smile',brow:t>pu?'up':'sad',lx:-.85,aL:t>ll-.1?[-205,430]:[-112,570]},{a:.88*gone});
    if(t>ll+.5)for(let i=0;i<12;i++){const q=cl((t-ll-.5-i*.03)/1.1);if(q>0&&q<1)PUFF.push([.18+Math.sin(i*2.4)*.45*(1+q),.5+(i%5)*.35+q*.9,2.2+Math.cos(i*3)*.2,.14+.1*(i%3),(1-q)*.9,'#ffe9a8']);}}
  if(t>bo-.6&&t<e2)KID.forEach((q,j)=>{for(let i=0;i<5;i++){const u=(t*.7+i*.21+j*.13)%1;PUFF.push([SEAT[q][0]+Math.sin(i*2.6+j)*.5,.6+u*1.7,SEAT[q][2]+.2,.13,(1-u)*.8,'#ffe9a8']);}});
  return S;}
// reactions of the listeners, in each video's own time
const RX=[[[5.7,'gasp'],[15.5,'think'],[32.8,'laugh'],[43,'gasp'],[52.4,'laugh'],[54.6,'laugh']],[[3.2,'laugh'],[29.4,'laugh'],[38.2,'gasp'],[41.4,'laugh'],[49,'gasp'],[53,'laugh']],[[6.4,'gasp'],[22,'laugh'],[32.3,'think'],[42.6,'gasp'],[50.2,'laugh'],[56,'laugh']],[[3.9,'gasp'],[23,'scared'],[27,'gasp'],[33,'think'],[40.4,'happy'],[45.3,'laugh']],[[8,'gasp'],[14.6,'laugh'],[28.3,'laugh'],[36,'gasp'],[45,'happy'],[51,'laugh']],[[5.6,'gasp'],[25.2,'laugh'],[36.4,'gasp'],[42.2,'gasp'],[50.6,'laugh'],[54.3,'laugh']],[[3.8,'think'],[14.6,'laugh'],[27.2,'happy'],[38.6,'gasp'],[44.8,'gasp'],[51.6,'laugh'],[56.2,'laugh']]];
const TITLE=['LA PIZZA QUE DESAPARECE','EL PENAL DE LAS EMPANADAS','LA ABUELA GAMER','LOS DESEOS ROBADOS','EL CAMBIO DE MÁS','EL PERRO CON TRES NOMBRES','LOS CALCETINES'];
// ---------- camera
const V=a=>new T.Vector3(...a);
function shotCam(L,i,t,dur){const s=L[i],e=i+1<L.length?L[i+1].t:dur,a=Math.max(0,s.t);let k=cl((t-a)/(e-a),0,1.1);if(s.ease)k=1-Math.pow(1-cl((t-a)/1.6),3);return[V(s.p).lerp(V(s.p2||s.p),k),V(s.l).lerp(V(s.l2||s.l),k)];}
function camAt(k,t,panel){if(panel){return{p:V(PANEL.p),l:V(PANEL.l),yaw:0};}
  const L=SHOTS[k],dur=SG[k].nf/FPS;let i=0;while(i+1<L.length&&t>=L[i+1].t)i++;const s=L[i];let[p,l]=shotCam(L,i,t,dur);let yaw=0;
  if(i>0&&!s.whip&&!s.cut){const q=(t-s.t)/(s.d||.35);if(q<1){const[a,b]=shotCam(L,i-1,t,dur);const e=q*q*(3-2*q);p=a.lerp(p,e);l=b.lerp(l,e);}}
  const wd=.17;if(s.whip&&t-s.t<wd){const q=1-(t-s.t)/wd;yaw=1.0*q*q;}if(i+1<L.length&&L[i+1].whip&&L[i+1].t-t<wd){const q=1-(L[i+1].t-t)/wd;yaw=-1.0*q*q;}
  const w=s.ease?0:1;p.x+=Math.sin(t*1.3)*.025*w;p.y+=Math.sin(t*1.7+1)*.02*w;for(const q of L)if(q.sh){const u=t-q.sh;if(u>=0&&u<.8){const a=.11*Math.exp(-u*5);l.x+=Math.sin(u*70)*a;l.y+=Math.cos(u*83)*a;}}
  if(yaw){const d=l.clone().sub(p);d.applyAxisAngle(new T.Vector3(0,1,0),yaw);l=p.clone().add(d);}return{p,l,yaw};}
function skyTex(){const c=document.createElement('canvas');c.width=960;c.height=540;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,540);[[0,'#0f1640'],[.45,'#26337a'],[.8,'#4a5cb0'],[1,'#6d7fcf']].forEach(([a,b])=>q.addColorStop(a,b));g.fillStyle=q;g.fillRect(0,0,960,540);const r=rnd(5);for(let i=0;i<150;i++){g.fillStyle=`rgba(255,255,255,${.35+r()*.6})`;g.beginPath();g.arc(r()*960,r()*330,.6+r()*1.1,0,7);g.fill();}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;}
window.init=async()=>{await document.fonts.load('40px Lilita');SG=await(await fetch('segs.json')).json();CU=SG.map(s=>{const m={};for(const[w,t]of s.words)(m[norm(w)]??=[]).push(t);return m;});
  wm=new Image();wm.src='wmark.png';await wm.decode();build();
  gl=document.createElement('canvas');R=new T.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
  scene=new T.Scene();cam=new T.PerspectiveCamera(32,W/H,.1,90);scene.background=skyTex();scene.fog=new T.Fog('#33418c',14,34);
  moon=new T.DirectionalLight('#9fb4ff',.75);moon.position.set(7,12,-6);moon.castShadow=true;moon.shadow.mapSize.set(1024,1024);Object.assign(moon.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:40});moon.shadow.bias=-.001;moon.shadow.normalBias=.03;moon.shadow.autoUpdate=false;moon.shadow.needsUpdate=true;scene.add(moon,moon.target);
  hemi=new T.HemisphereLight('#8fa4ff','#4a4a86',1.25);scene.add(hemi);A=camp(scene);
  out=document.createElement('canvas');out.width=W;out.height=H;o2=out.getContext('2d');return SG.map(s=>s.nf);};
const tmp=document.createElement('canvas');tmp.width=W/6;tmp.height=H/6;const tg=tmp.getContext('2d');
function draw3d(k,t,g,panel){NOW=t+k*7;const c=camAt(k,t,panel);cam.position.copy(c.p);cam.lookAt(c.l);cam.updateMatrixWorld();
  const S=acts(k,t,panel);S.puffs=PUFF;hemi.intensity=lp(.95,1.25,cl(LIT));A.chair.visible=!S.nochair;stepCamp(A,NOW,S,cam);
  for(const b of pool.values()){if(!b.used)b.mesh.visible=false;b.used=0;}for(const b of shp.values()){if(!b.used)b.m.visible=false;b.used=0;}
  R.render(scene,cam);g.drawImage(gl,0,0);return{c,S};}
// ---------- overlays
const txt=(g,s,x,y,sz,col,lw=.2,rot=0,sc=1,al='center')=>{if(sc<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);g.font=`${sz}px Lilita`;g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*lw;g.shadowColor='rgba(0,0,0,.45)';g.shadowOffsetY=sz*.05;g.shadowBlur=6;g.strokeText(s,0,0);g.shadowColor='transparent';g.fillStyle=col;g.fillText(s,0,0);g.restore();};
const COL={siete:'#ffd21f',seis:'#ffd21f',cinco:'#ffd21f',cuatro:'#ffd21f',tres:'#ffd21f',dos:'#ffd21f',último:'#ff3b30',sombra:'#c79bff',sombras:'#c79bff',hablar:'#ff3b30',vacía:'#7fd0ff',huellas:'#7fd0ff',movió:'#ff3b30',visera:'#58d66b',verde:'#58d66b',respira:'#ff3b30',fantasma:'#c79bff',nosotros:'#ff3b30',somos:'#ff3b30',recuerdo:'#ffd21f',llámanos:'#58d66b',borrarse:'#7fd0ff',cuenta:'#ff3b30',otra:'#ff3b30',brócoli:'#58d66b',pizza:'#ffd21f',llamar:'#58d66b',esperar:'#ff3b30',yo:'#ffd21f',esto:'#ffd21f',sola:'#ff3b30'};
function hud(g,n,burn,al=1){g.save();g.globalAlpha=al;for(let i=0;i<7;i++){const x=70+i*62,y=66;const on=i<n;g.save();g.translate(x,y);g.rotate(-.5);g.beginPath();g.roundRect(-27,-12,54,24,9);g.fillStyle=on?'#b5713a':'rgba(20,16,40,.55)';g.fill();g.lineWidth=6;g.strokeStyle='#17121f';g.stroke();if(on){g.beginPath();g.ellipse(23,0,6,11,0,0,7);g.fillStyle='#f0c98d';g.fill();g.lineWidth=4;g.stroke();}g.restore();if(i===n&&burn>0){g.save();g.translate(x,y-4);g.scale(burn,burn);for(const[r,c]of[[26,'#ff5a1f'],[16,'#ffd43a']]){g.beginPath();g.moveTo(0,-r*1.7);g.quadraticCurveTo(r*1.3,-r*.1,0,r*.7);g.quadraticCurveTo(-r*1.3,-r*.1,0,-r*1.7);g.fillStyle=c;g.fill();}g.restore();}}g.restore();}
function wrap(s){const w=s.split(' ');if(w.length<3)return[s];let b=1,d=99;for(let i=1;i<w.length;i++){const q=Math.abs(w.slice(0,i).join(' ').length-w.slice(i).join(' ').length);if(q<d){d=q;b=i;}}return[w.slice(0,b).join(' '),w.slice(b).join(' ')];}
// phone call: a comic page
function comic(g,t){const c=cue,a=c(7,'esa')-.12,b=c(7,'un',2)-.35;if(t<a||t>=b)return;const k=ss(t,a,a+.3);g.save();g.globalAlpha=k;g.fillStyle='#17121f';g.fillRect(0,0,W,H);
  const cell=(x,y,w,h,bg,who,s,sc,ox,oy,p,lab)=>{if(p<=0)return;g.save();g.translate(x+w/2,y+h/2);g.scale(p,p);g.beginPath();g.roundRect(-w/2,-h/2,w,h,22);g.fillStyle=bg;g.fill();g.save();g.clip();g.globalAlpha=.16;g.fillStyle='#fff';for(let i=-9;i<10;i++){g.save();g.rotate(.5);g.fillRect(i*90+(t*30)%90,-900,38,1800);g.restore();}g.globalAlpha=1;const cv=cell[who]??=(()=>{const q=document.createElement('canvas');q.width=CW*1.6;q.height=CH*1.6;return q;})();const cg=cv.getContext('2d');cg.setTransform(1.6,0,0,1.6,0,0);drawChar(cg,who,s,t);g.drawImage(cv,-CW*sc/2+ox,oy,CW*sc,CH*sc);if(lab>0){for(let i=0;i<3;i++){g.beginPath();g.arc(w*.30,-h*.28,26+i*22,-1.2,.4);g.lineWidth=9;g.strokeStyle=`rgba(255,255,255,${lab*(1-i*.25)})`;g.stroke();}}g.restore();g.lineWidth=12;g.strokeStyle='#17121f';g.beginPath();g.roundRect(-w/2,-h/2,w,h,22);g.stroke();g.restore();};
  const num=[c(7,'marqué'),c(7,'tres')+.1,c(7,'números')+.15],ans=[c(7,'marcaba')+.1,c(7,'cuarenta'),c(7,'años',2)];
  const sm=t>ans[2]+.25;cell(24,24,860,1032,'#34408f','tviejo',{eyes:sm?'wet':'half',mouth:sm?'smile':t>ans[0]?'talk':'flat',brow:'sad',lx:.6,tear:sm,aR:[150,300,.6,'phone'],bob:Math.sin(t*4)*3},1.45,0,-540,pop(t,a,.3),0);
  [['luvieja','#c2577a'],['nviejo','#2f8f62'],['viejo','#c9822e']].forEach(([w,bg],i)=>{const on=t>ans[i];cell(908,24+i*348,988,336,bg,w,on?{eyes:t>ans[i]+.35?'wet':'huge',mouth:t>ans[i]+.35?'grin':'o',brow:'up',lx:-.5,tear:t>ans[i]+.45,aR:[150,300,.6,'phone'],bob:0}:{eyes:'half',mouth:'flat',brow:'',lx:.7,bob:0},1.0,-60,-296,pop(t,num[i],.26),on?0:.5+.5*Math.sin(t*22));});
  g.restore();}
function overlay(g,k,t,I,panel){const c=cue;
  // vignette
  const q=g.createRadialGradient(W/2,H*.5,H*.45,W/2,H*.5,H*1.05);q.addColorStop(0,'rgba(8,8,40,0)');q.addColorStop(1,`rgba(8,8,40,${lp(.62,.42,cl(LIT))})`);g.fillStyle=q;g.fillRect(0,0,W,H);
  if(panel){hud(g,6-k,1);const L=wrap(TITLE[k]);const sz=Math.min(64,64*430/Math.max(...L.map(s=>{g.font='64px Lilita';return g.measureText(s).width;})));txt(g,`HISTORIA ${k+1}`,262,160,46,'#fff',.22);L.forEach((s,i)=>txt(g,s,262,222+i*sz*1.05,sz,'#ffd21f',.2));return;}
  const T0=k<7?c(k,['primera','el','tercera','cuarta','quinta','sexta','séptima'][k])-.2:1e9;
  if(k===7)comic(g,t);
  if(!(k===7&&t>c(7,'esa')-.4)){const thr=k===0?c(0,'primer')+.5:.55;const n=t<thr?7-k:6-k;const show=k===0?ss(t,c(0,'quedan')-.2,c(0,'quedan')+.1):k===7?1-ss(t,c(7,'y')-.5,c(7,'y')):1;if(show>0)hud(g,k===7?(t<thr?0:0):n,t<thr?0:pop(t,thr),show);}
  if(k===0){const b=c(0,'siete');const u=pop(t,b)*(1-ss(t,b+.75,b+.95));if(u>0)txt(g,'7',W/2,H*.42,420,'#ffd21f',.12,-.05,u);}
  if(k===1){const b=c(1,'cinco');for(let i=0;i<5;i++){const u=pop(t,b+i*.13,.2);if(t<c(1,'y')-.02&&u>0){const v=new T.Vector3();A.mugs[i].getWorldPosition(v);v.y+=.4;v.project(cam);txt(g,String(i+1),(v.x+1)/2*W,(1-v.y)/2*H,92,'#ffd21f',.2,0,u);}}}
  if(k<7&&t>T0){const u=pop(t,T0+.12,.3);const L=wrap(TITLE[k]);const sz=Math.min(150,150*1500/Math.max(...L.map(s=>{g.font='150px Lilita';return g.measureText(s).width;})));txt(g,`HISTORIA ${k+1}`,W/2,190,92,'#fff',.2,0,u);L.forEach((s,i)=>txt(g,s,W/2,315+i*sz*1.03,sz,'#ffd21f',.17,0,pop(t,T0+.24+i*.08,.3)));}
  // the four shadows
  if(k===7){const b=c(7,'llamar',2),z=c(7,'palabra')+1.2;if(t>b-.1&&t<z){txt(g,'¿Tú qué harías?',W/2,150,96,'#fff',.2,0,pop(t,b-.1));txt(g,'LLAMAR',W/2-330,300,150,'#58d66b',.18,-.03,pop(t,b));txt(g,'o',W/2+20,300,110,'#fff',.2,0,pop(t,c(7,'o')));txt(g,'ESPERAR',W/2+390,300,150,'#ff3b30',.18,.03,pop(t,c(7,'esperar')));}
    if(t>=z){txt(g,'¿Cuál fue tu historia favorita?',W/2,130,104,'#fff',.18,0,pop(t,z));txt(g,'Comenta del 1 al 7',W/2,250,84,'#ffd21f',.2,0,pop(t,z+.25));}
    const e=SG[7].nf/FPS;const f=ss(t,e-1,e-.05);if(f>0){g.fillStyle=`rgba(8,8,30,${f})`;g.fillRect(0,0,W,H);}
    const y=c(7,'yo');const d=(1-ss(t,y-.12,y+.3))*ss(t,y-.62,y-.5);if(d>0){g.fillStyle=`rgba(6,7,28,${d*.8})`;g.fillRect(0,0,W,H);}
    const un=c(7,'un',2)-.35;const w=1-ss(t,un,un+.5);if(t>=un&&w>0){g.fillStyle=`rgba(255,246,225,${w})`;g.fillRect(0,0,W,H);}}
  g.globalAlpha=.9;g.drawImage(wm,W-wm.width*.8-34,30,wm.width*.8,wm.height*.8);g.globalAlpha=1;
  const Ws=SG[k].words;let i=-1;for(let j=0;j<Ws.length;j++)if(t>=Ws[j][1]-.02)i=j;
  if(i>=0){const[w,a]=Ws[i];const nx=Ws[i+1]?Ws[i+1][1]:SG[k].vend;if(t<Math.min(Math.max(nx,a+.3),a+1.15)){const loud=w===w.toUpperCase()&&/[A-ZÁÉÍÓÚ]{2}/.test(w)||w==='YO.';const u=t-a;const col=COL[norm(w)]&&(loud||!['yo','cinco','cuatro','tres','otra','cuenta','llamar'].includes(norm(w)))?COL[norm(w)]:'#fff';txt(g,w,W/2,960,loud?150:112,col,.2,0,lp(.8,1,back(cl((u+.03)/.13))));}}
}
const sm=document.createElement('canvas');sm.width=W;sm.height=H;const sg=sm.getContext('2d');
window.frame=(k,i,panel=0,q=.93)=>{const t=i/(panel?15:FPS),g=o2;g.globalAlpha=1;const I=draw3d(k,t,g,panel);
  if(I.c.yaw){const a=camAt(k,t-.5/FPS).yaw,b=camAt(k,t+.5/FPS).yaw;let d=Math.min(700,Math.abs(b-a)*H/(2*Math.tan(16*Math.PI/180))*.9);if(Math.abs(b-a)>1)d=700;for(let j=0;j<6;j++){d/=2;sg.globalAlpha=1;sg.drawImage(out,0,0);g.globalAlpha=.5;g.drawImage(sm,j%2?d:-d,0);g.globalAlpha=1;}}
  tg.filter='blur(5px) brightness(1.02)';tg.drawImage(out,0,0,tmp.width,tmp.height);tg.filter='none';g.save();g.globalCompositeOperation='screen';g.globalAlpha=.22;g.drawImage(tmp,0,0,W,H);g.restore();
  overlay(g,k,t,I,panel);return out.toDataURL('image/jpeg',q);};
// ---------- cover: four scared faces around one shadow
window.cover=()=>{const t=.4;NOW=3;cam.position.set(-1.35,7.2,8.6);cam.lookAt(-1.45,.2,3.6);cam.updateMatrixWorld();PUFF=[];LIT=1;
  steam(t);const s=sitS({mouth:'none',aL:[-112,560],aR:[178,430,.32,'cap']});shadow('sh','ramon',CHAIR,s,{chair:1,len:3.5,w:2.7,a:1});
  stepCamp(A,NOW,{fire:1.15,flare:.3,li:44,left:7,thrown:1,mugs:5,puffs:PUFF},cam);for(const b of pool.values()){if(!b.used)b.mesh.visible=false;b.used=0;}R.render(scene,cam);
  const g=o2;g.globalAlpha=1;g.drawImage(gl,0,0);const q=g.createRadialGradient(W/2,H*.62,H*.3,W/2,H*.6,H*1.1);q.addColorStop(0,'rgba(8,8,40,0)');q.addColorStop(1,'rgba(8,8,40,.8)');g.fillStyle=q;g.fillRect(0,0,W,H);
  const face=(who,x,y,sc,rot,s)=>{const c=document.createElement('canvas');c.width=CW*sc;c.height=CH*sc;const k=c.getContext('2d');k.scale(sc,sc);drawChar(k,who,{bob:0,...s},t);g.save();g.translate(x,y);g.rotate(rot);g.shadowColor='rgba(255,150,40,.75)';g.shadowBlur=34;g.drawImage(c,-CW*sc/2,-296*sc);g.restore();};
  const sc={eyes:'huge',mouth:'O',brow:'up',sweat:1};
  face('mateo',270,690,1.95,.06,{...sc,lx:.9,ly:.5});face('tomi',1660,690,1.95,-.06,{...sc,lx:-.9,ly:.5});
  txt(g,'7 HISTORIAS',W/2,120,190,'#ffd21f',.2,-.015);txt(g,'¿DE QUIÉN ES?',W/2,995,120,'#fff',.22,.012);
  return out.toDataURL('image/png');};
