import * as T from 'three';
import {drawChar,drawProp,santaHat,beard,CW,CH,INK} from './chars.js';
import {rnd} from './world.js';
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
function put(key,x,y,z,draw,sig,o={}){const b=board(key);b.used=1;
  const d=Math.hypot(cam.position.x-x,cam.position.z-z),px=(H/(2*Math.tan(cam.fov*Math.PI/360)*d))/400*(o.s||1);
  const q=px<.45?.45:px<.8?.8:px<1.3?1.3:px<2?2:2.9;
  if(!b.tex[q]){const c=document.createElement('canvas');c.width=Math.round(CW*q);c.height=Math.round(CH*q);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=4;b.tex[q]={c,t,g:c.getContext('2d')};}
  const u=b.tex[q];if(b.sig[q]!==sig){b.sig[q]=sig;u.g.setTransform(q,0,0,q,0,0);draw(u.g);u.t.needsUpdate=true;}
  b.mesh.material.map=u.t;b.mesh.customDepthMaterial.map=u.t;b.mesh.position.set(x,y,z);b.mesh.rotation.set(0,Math.atan2(cam.position.x-x,cam.position.z-z),0);if(o.rz)b.mesh.rotateZ(o.rz);b.mesh.scale.setScalar(o.s||1);if(o.flip)b.mesh.scale.x*=-1;b.mesh.material.color.set(o.tint||'#fff');b.mesh.visible=true;b.mesh.castShadow=o.cast!==false;
  b.sh.visible=o.gy!==undefined;if(o.gy!==undefined){b.sh.position.set(x,o.gy+.045,z-.02);const k=1/(1+Math.max(0,y-o.gy)*.8);b.sh.scale.set(k,k*.5,1);}}
let NOW=0,qT=0;
function C(who,key,x,y,z,s,gy,tint){let h=0;for(const c of key)h=(h*31+c.charCodeAt(0))%997;
  const bt=(NOW+h*.37)%(2.6+(h%5)*.3);const p={bob:Math.sin(NOW*4.2+h)*3.2,tilt:Math.sin(NOW*2.1+h)*.018,...s};if(bt<.12)p.blink=1;if(p.tiltAdd)p.tilt+=p.tiltAdd;
  // only animated parts redraw every frame
  const live=p.mouth==='talk'||p.mouth==='shout'||p.tear||p.sweat||JSON.stringify([s.aL,s.aR]).includes('bell');
  for(const k in p)if(typeof p[k]==='number')p[k]=Math.round(p[k]*500)/500;
  put(key,x,y,z,g=>drawChar(g,who,p,NOW),JSON.stringify(p)+(live?NOW.toFixed(3):''),{gy:gy??0,tint});}
const item=(kind,x,y,z,rz,s=1)=>put('it_'+kind,x,y,z,g=>{g.clearRect(0,0,CW,CH);g.save();g.translate(320,660);g.lineJoin=g.lineCap='round';if(kind==='hat')santaHat(g,-20,120);if(kind==='beard')beard(g,0,-40);if(kind==='ball')drawProp(g,'ball',0,60,0);g.restore();},kind,{rz,s,cast:true});
// ---------- time: story time rt, world time wt (stopped while the plaza is frozen)
const FZ=2.22,W0=2.25,GO=26.45,ST2=31.36,RATE=.6,W1=W0+(ST2-GO)*RATE,TRIO=[50.93,52.93],WAKE=[54.32,55.84],LOOP=60.58;
const inR=(t,r)=>t>=r[0]&&t<r[1];
const FL=[[37.3,37.74,11.75],[37.74,38.16,7.0],[38.16,38.56,21.35]];
const remap=t=>{if(t<0)return t;for(const[a,b,s]of FL)if(t>=a&&t<b)return s+(t-a);return t;};
const isTrio=t=>inR(t,TRIO),isWake=t=>inR(t,WAKE);
const HK=-50,isHk=t=>t<-10;
const wtime=t=>isHk(t)?W0:isTrio(t)?t:isWake(t)?W0:t<FZ?t:t<GO?W0:t<ST2?W0+(t-GO)*RATE:t<LOOP?W1:t-DUR;
const coldAt=t=>isHk(t)?1:isTrio(t)?0:isWake(t)?1:t<GO?ss(t,FZ,FZ+.16):t<ST2?1-ss(t,GO,GO+.2):t<LOOP?ss(t,ST2,ST2+.16):0;
const frozenAt=t=>coldAt(t)>.5;
const bellY=t=>isWake(t)||isTrio(t)||t>=LOOP||t<28.3?8.4:t<ST2?lp(8.4,2.5,Math.pow((t-28.3)/(ST2-28.3),2)):2.5;
const leverA=t=>isWake(t)?.62:t<24.95?.62:t<25.2?lp(.62,-.62,back((t-24.95)/.25)):t<31.15?-.62:t<31.36?lp(-.62,.62,(t-31.15)/.21):.62;
const TINT='#a9bdf0',walk=(t,a,b,sp=13)=>t>a&&t<b?t*sp:0;
const N=[-.3,0,-.6],T0=[2.2,0,1.4],OM=[-1.17,0,-.52],LV=[1.78,0,-3.3],NX=[.66,0,-.3],BD=[1.28,0,1.62],T2=[1.9,0,1.3],T3=[.78,0,-.2];
function acts(t){const wt=wtime(t),tint=frozenAt(t)?TINT:'#ffffff';
  stepPlaza(PL,wt,t,{cam:cam.position,bellY:bellY(t),lever:leverA(t),dust:t>27.9&&t<ST2?(t-28.1):t>=ST2&&t<LOOP&&!isWake(t)&&!isTrio(t)?ST2-28.1:-1});
  PL.shade.visible=!isTrio(t);PL.bell.visible=!isTrio(t)&&!(t<2.8||t>=LOOP);PL.skate.visible=!isTrio(t);
  // townspeople live on world time
  const save=NOW;NOW=wt;const E=(w,k,x,y,z,s)=>C(w,k,x,y,z,{sun:1,...s},0,tint);const d=wt-W0;
  if(!(isHk(t)&&t-HK>1.6))E('lu','e0',3.55,Math.abs(Math.sin(wt*6))*.5,-1.3,{eyes:'happy',mouth:'grin',brow:'up',aL:[-170,250],aR:[170,250]});
  E('x3','e1',-2.7+d*.35,0,-2.7,{walk:wt*12,eyes:'happy',mouth:'grin',lx:.7,lean:.4,aL:[-150,400],aR:[150,380]});
  E('x2','e2',-3.0,0,.2,{eyes:'happy',mouth:'grin',lx:-.6,aL:[-150,330+Math.sin(wt*7)*25]});
  E('x4','e3',3.4+d*.3,0,-3.0,{walk:wt*8,eyes:'dot',mouth:'smile',lx:-.6});
  E('x1','e4',4.5,0,-3.3,{eyes:'dot',mouth:'talk',lx:-.5,aR:[150,360+Math.sin(wt*8)*30]});
  E('x5','e5',-2.0,0,-3.6+0,{eyes:'happy',mouth:'smile',lx:.4,aR:[150,280+Math.sin(wt*9)*20]});
  if(isTrio(t)){const q=Math.sin(t*9);
    C('nacho','nacho',.45,Math.abs(Math.sin(t*8))*.12,1.3,{eyes:'happy',mouth:'grin',brow:'up',aL:[-170,240+q*20],aR:[170,240-q*20]},0);
    C('mateo','mateo',1.32,Math.abs(Math.sin(t*8+1))*.16,1.35,{eyes:'happy',mouth:'grin',brow:'up',blush:1,aL:[-170,230-q*20],aR:[170,230+q*20]},0);
    C('tomi','tomi',2.2,Math.abs(Math.sin(t*8+2))*.12,1.3,{eyes:'happy',mouth:'grin',brow:'up',aL:[-170,250+q*20],aR:[170,250-q*20]},0);NOW=save;return;}
  // Nacho: happy, then he sees it coming
  {const sc=t>=ST2&&t<LOOP&&!isWake(t),tt=sc?ST2:t;let s={eyes:'happy',mouth:'grin',brow:'up',lx:.3,aR:[165,250+Math.sin(wt*9)*28],aL:[-112,560]};
   if((t>=GO&&t<LOOP&&!isWake(t))&&tt>28.35){s={eyes:tt<28.9?'dot':tt<29.35?'wide':'huge',ly:-.9*ss(tt,28.6,29.0),lx:0,brow:'up',mouth:tt<28.9?'smile':tt<29.35?'o':'O',aR:tt<29.4?[112,560]:[165,235],aL:tt<29.4?[-112,560]:[-165,235],sweat:0};}
   const dx=t>=21.2&&t<LOOP&&!isWake(t)?.0:0;C('nacho','nacho',N[0]+(pushing(t)?Math.sin(t*50)*.006:0)+dx,0,N[2],s,0,tint);}
  NOW=save;
  tomi(t,tint);if(isHk(t)){const u=t-HK;if(u>1.72){const k=(u-1.72)/1.3;C('viejo','viejo',lp(3.55,2.86,k),Math.abs(Math.sin(u*8))*.05,-.35,{hoodUp:1,eyes:'half',mouth:'flat',brow:'angry',lx:-.9,lean:-.7,walk:u*9,aL:[-120,540],aR:[110,540]},0,'#4a5088');}}else if(!(t<17.8||t>=LOOP))viejo(t);}
const pushing=t=>(t>20.75&&t<25.3)||(t>41.2&&t<46.6&&!isTrio(t));
function tomi(t,tint){let p=T0,s={eyes:'dot',mouth:'flat',brow:'up'},tn;
  const base={eyes:'wide',mouth:'o',brow:'up',lx:-.1,aL:[-122,356,.7],aR:[122,356,.7],tilt:0};
  if(isHk(t)){const u=t-HK;s=u<1.62?{eyes:'huge',mouth:'O',brow:'up',lx:Math.sin((u-.4)*8)*.95,aL:[-160,300+Math.sin(u*20)*20],aR:[160,300-Math.sin(u*20)*20],sq:.14*Math.exp(-(u-.4)*7)*Math.cos((u-.4)*30)}:{eyes:'wide',mouth:'wavy',brow:'sad',lx:-.85,sweat:1,aL:[-100,430],aR:[100,430]};}
  else if(isWake(t)){const u=t-WAKE[0];const on=u>.62;s=on?{eyes:u<.85?'line':'huge',mouth:u<.85?'flat':'O',brow:'up',lx:u>1.0?-.5:0,sq:.1*Math.exp(-(u-.62)*8)*Math.cos((u-.62)*30)}:{eyes:'dot',mouth:'smile',brow:'up',bob:0,tilt:0,blink:0,aR:[150,300]};if(!on)tn=TINT;}
  else if(t>=LOOP||t<.62){s={...base,bob:Math.sin((t>=LOOP?t-DUR:t)*4)*3};const u=t>=LOOP?t-DUR:t;if((u>.24&&u<.36)||(u>.5&&u<.62))s.eyes='line';}
  else if(t<2.8){s={eyes:t<.74?'line':t<FZ?'dot':'huge',mouth:t<FZ?'smile':'O',brow:'up',lx:t<FZ?-.6:Math.sin((t-FZ)*14)*.8,aL:t<FZ?[-112,560]:[-150,330],aR:t<FZ?[112,560]:[150,330],sq:t>FZ?.12*Math.exp(-(t-FZ)*8)*Math.cos((t-FZ)*30):0};}
  else if(t<4.55){const k=ss(t,3.3,3.55)*(1-.25*Math.abs(Math.sin((t-3.5)*9))*(t>3.55?1:0));s={eyes:t<3.6?'wide':'huge',mouth:t<3.6?'o':'wavy',brow:'skew',lx:-.9,lean:-.25,aL:[lp(-120,-205,k),lp(560,265,k)]};}
  else if(t<7.5){p=T0;s={eyes:'wide',ly:-1,mouth:'o',brow:'up'};}
  else if(t<12.3){p=NX;s={eyes:sw(t,[[7.5,'dot'],[9.2,'wide'],[10.9,'huge'],[11.4,'wide']]),mouth:sw(t,[[7.5,'talk'],[8.1,'o'],[9.2,'wavy']]),brow:t<9.2?'up':'sad',lx:-.85,ly:t>11?.6:0,lean:-.3,aL:t<9.5?[-160,250+Math.sin(t*17)*42]:[-110,440],sweat:t>10};}
  else if(t<19.03){p=BD;const pull=t>14.75&&t<16.95,sh=pull?Math.sin(t*66)*6:0;
    if(t<14.15)s={eyes:t<13?'dot':'wide',mouth:t<13?'o':'frown',brow:t<13?'skew':'sad',lx:t<12.9?Math.sin(t*9)*.9:0,ly:t<12.9?0:1,aL:t<12.9?[-150,420]:0,aR:t<12.9?[150,420]:0};
    else if(t<16.95){const k=ss(t,14.15,14.6);s={sq:.2*k,eyes:pull?'squint':'dot',mouth:pull?(t>15.7?'grin':'zip'):'flat',brow:'angry',ly:.8,aL:[-150,lp(580,600,k)],aR:[150,lp(580,600,k)],hx:sh,red:.8*ss(t,14.8,16.3),sweat:pull,tilt:Math.sin(t*50)*.02};}
    else s={eyes:t<18.15?'wide':'huge',mouth:t<18.15?'flat':'o',brow:'up',lx:t<17.7?.0:t<18.15?-.9:.95,sweat:1,red:.25*(1-ss(t,17,17.6)),aL:[-100,430],aR:[100,430]};}
  else if(t<23.15){p=T2;s={eyes:t<22.7?'huge':'angry',mouth:t<22.7?'O':'frown',brow:t<22.7?'up':'angry',lx:-.9,red:.5*ss(t,22.6,23),aL:t<22.7?[-122,335,.7]:[-120,520],aR:t<22.7?[122,335,.7]:[120,520]};}
  else if(t<32){const k=ss(t,23.15,24.3);p=[lp(T2[0]+.3,LV[0],k),Math.abs(Math.sin(t*16))*.08*(k<1?1:0),lp(T2[2],LV[2],k)];
    if(k<1)s={walk:t*22,eyes:'angry',mouth:'grin',brow:'angry',lx:-.4,aL:[-160,400+Math.sin(t*20)*50],aR:[160,400-Math.sin(t*20)*50]};
    else if(t<25.6){const q=t<24.95?0:cl((t-24.95)/.22);s={eyes:t<24.95?'angry':'squint',mouth:t<24.95?'flat':'zip',brow:'angry',lx:-.9,lean:lp(-.4,.3,q),aL:[lp(-275,-150,q),lp(330,365,q)],aR:[lp(-190,-60,q),lp(400,420,q)]};}
    else if(t<30.7)s={eyes:'wide',mouth:'o',brow:'up',lx:-.8,aL:[-150,365]};
    else{const q=cl((t-31.15)/.2);s={eyes:t<31.36?'squint':'huge',mouth:t<31.36?'shout':'wavy',brow:'angry',lx:-.9,lean:lp(.3,-.5,q),aL:[lp(-150,-275,q),lp(365,330,q)],aR:[lp(-60,-190,q),lp(420,400,q)],sweat:1,red:.3};}}
  else if(t<36.5){p=LV;s={eyes:t<32.4?'wide':'huge',mouth:t<33.8?'o':'O',brow:'up',lx:-.4,ly:-.3-.7*ss(t,31.95,32.4),sweat:1,aL:t<33.8?[-105,520]:[-122,335,.7],aR:t<33.8?[105,520]:[122,335,.7],hy:-6*ss(t,31.95,32.4)};}
  else{const k=ss(t,36.5,39.0);p=[lp(1.3,T3[0],k),0,lp(-1.4,T3[2],k)];s={walk:k<1?t*10:0,eyes:'wet',mouth:'frown',brow:'sad',lx:-.9};
    if(t>46.65)s={eyes:t<49.6?'wide':'huge',mouth:t<49.82?'o':t<50.6?'shout':'O',brow:'up',lx:-.9,ly:t<48.1?1:t<49.6?.5:0,aL:t>49.6?[-122,335,.7]:0,aR:t>49.6?[122,335,.7]:0,sq:-.12*Math.exp(-Math.max(0,t-49.65)*6)*(t>49.65?1:0)};
    if(t>52.9)s={eyes:'wet',mouth:t<57.4?'cry':'frown',brow:'sad',lx:-.9,tear:1};
    if(t>57.3)s={eyes:sw(t,[[57.3,'wide'],[58.3,'wet'],[59.05,'wide']]),mouth:'wavy',brow:'sad',lx:sw(t,[[57.3,0],[58.3,-.95],[59.05,.95],[59.8,0]]),sweat:1,aL:[-105,430],aR:[105,430]};}
  C('tomi','tomi',...p,s,0,tn);}
function viejo(t){let p=OM,s={eyes:'half',mouth:'flat',brow:'sad',lx:.8,hoodUp:1};const talk=(a,b)=>t>a&&t<b;
  const push=(sp=1)=>{const g=Math.sin(t*3.6*sp);return{lean:.95+g*.12,eyes:g>.2?'squint':'half',mouth:g>.2?'zip':'flat',brow:'sad',lx:.8,aL:[232,440],aR:[238,520],sweat:1,hx:Math.sin(t*45)*(g>.2?4:0),walk:g>.2?1.0:.55,armBack:''};};
  if(isWake(t)){const u=t-WAKE[0];p=[1.36,0,1.25];s={hoodUp:0,eyes:'wet',mouth:u>1?'smile':'frown',brow:'sad',lx:.9,lean:.35,aR:[lp(120,205,ss(u,.25,.6)),lp(560,440,ss(u,.25,.6))],tear:1};C('viejo','viejo',...p,s,0);return;}
  if(t<19.03){const k=(t-17.8)/1.25;p=[lp(3.4,1.2,k),Math.abs(Math.sin(t*7))*.04,-2.3];s={...s,walk:t*8,lean:-.5,lx:-.9};}
  else if(t<20.6){const k=cl((t-19.05)/1.3);p=[lp(-2.15,OM[0],k),Math.abs(Math.sin(t*7))*.04*(k<1?1:0),OM[2]];s={...s,walk:k<1?t*8:0,lean:.6,eyes:'half'};}
  else if(t<25.3)s={...s,...push(1.4)};
  else if(t<GO)s={...s,eyes:'huge',mouth:'shout',brow:'up',lx:.5,aL:[-200,260+Math.sin(t*30)*18],aR:[200,260+Math.cos(t*30)*18],sq:-.1*Math.exp(-(t-25.6)*5)};
  else if(t<ST2){const sh=t>30.02;s={...s,eyes:sh?'huge':'wide',ly:t>28.3&&!sh?-1:0,mouth:sh?'shout':'O',brow:'up',lx:.6,aL:sh?[-190,220+Math.sin(t*30)*18]:[-140,330],aR:sh?[205,240+Math.cos(t*30)*18]:[215,430],sweat:1};}
  else if(t<36.5)s={...s,eyes:t<33?'squint':'wide',mouth:'wavy',brow:'sad',lx:.7,sq:.08+.03*Math.sin(t*6),lean:.4,aR:[215,430],aL:[-105,470],sweat:1};
  else if(t<39.35)s={...s,eyes:'wet',mouth:'frown',brow:'sad',lx:.85,lean:.35,aR:[222,430],tear:t>38.5};
  else if(t<41.2)s={...s,eyes:'half',mouth:'talk',brow:'sad',lx:.85,aL:t<40.4?[-170,300]:0,aR:[210,430]};
  else if(t<46.65)s={...s,...push(1),mouth:talk(42.95,46.4)&&t%1.2<.7?'talk':'zip'};
  else{const h=1-back(cl((t-50.15)/.3))*1;const hu=t<50.15?1:Math.max(0,h);s={eyes:t<50.1?'half':'wet',mouth:t<50.1?'flat':'smile',brow:'sad',lx:.85,hoodUp:hu,tear:t>50.6,aL:t>50.0&&t<50.7?[-150,200]:0,aR:t>50&&t<50.7?[150,200]:[205,440]};
    if(t>52.9){const k=ss(t,53.0,53.5);p=[OM[0],-.09*k,OM[2]];s={hoodUp:0,sit:k>.5,sq:.1*k,eyes:t>56?'half':'wet',mouth:talk(52.95,54.35)?'talk':'frown',brow:'sad',lx:.9,tear:t<56,lean:.2,aR:[205,460],aL:[-105,560],hy:10*k};}}
  C('viejo','viejo',...p,s,0);}
// ---------- camera
const CLOSE={p:[2.22,1.36,4.25],l:[2.2,1.42,1.4]};
const SH=[
 {t:-1,...CLOSE,p2:CLOSE.p,dof:7},
 {t:.62,p:[1.2,2.0,12.4],l:[.85,1.85,0],p2:[1.1,2.0,11.4],d:.85,sh:FZ},
 {t:2.8,cut:1,p:[1.85,1.8,6.1],l:[1.8,1.6,1.5],p2:[1.8,1.75,5.3],l2:[1.8,1.5,1.5]},
 {t:4.46,cut:1,p:[2.6,1.5,.9],l:[.25,7.3,-4.4],p2:[2.4,1.7,.5],l2:[0,7.6,-4.4]},
 {t:5.8,p:[2.2,2.6,.2],l:[0,10.4,-5.4],p2:[2.0,3.0,-.1],l2:[0,11.3,-5.4],d:.6},
 {t:7.5,whip:1,p:[.25,1.7,4.9],l:[.2,1.5,-.5],p2:[.2,1.65,4.3]},
 {t:9.68,cut:1,p:[-.25,1.65,2.6],l:[-.28,1.5,-.6],p2:[-.28,1.6,1.9],dof:5},
 {t:10.88,p:[.0,4.5,4.6],l:[-.4,.6,-.6],p2:[-.2,4.7,4.3],l2:[-.5,.45,-.6],d:.5},
 {t:12.3,whip:1,p:[1.35,1.75,6.3],l:[1.3,1.2,1.8],p2:[1.3,1.6,5.6]},
 {t:13.0,p:[1.35,1.6,4.9],l:[1.28,1.0,1.95],p2:[1.3,1.4,4.5],d:.4},
 {t:14.15,p:[1.3,1.35,5.6],l:[1.28,1.15,1.7],p2:[1.28,1.3,4.7],d:.4,sh:16.5},
 {t:17.05,p:[1.55,1.6,4.6],l:[1.55,1.52,1.6],p2:[1.6,1.6,4.0],d:.45,dof:4},
 {t:19.03,whip:1,p:[-1.6,1.6,5.0],l:[-1.6,1.4,-.5],p2:[-1.15,1.55,4.0],l2:[-1.05,1.4,-.5],sh:19.25},
 {t:20.75,p:[-.75,1.3,3.9],l:[-.75,1.25,-.55],p2:[-.75,1.3,3.4],d:.4},
 {t:22.15,cut:1,p:[1.9,1.6,3.9],l:[1.9,1.28,1.3],p2:[1.9,1.5,3.0],l2:[1.9,1.22,1.3],dof:5},
 {t:23.12,cut:1,p:[3.0,1.9,5.2],l:[1.8,1.4,-1.5],p2:[2.1,1.8,1.4],l2:[1.5,1.4,-3.5]},
 {t:24.45,p:[1.75,1.65,.4],l:[1.56,1.32,-3.4],p2:[1.65,1.6,-.1],d:.35,sh:25.08},
 {t:25.45,cut:1,p:[-1.05,1.6,2.5],l:[-1.1,1.33,-.5],p2:[-1.1,1.6,1.8],sh:25.65},
 {t:26.4,cut:1,p:[.9,1.9,9.4],l:[.5,1.8,-.5],p2:[.6,1.9,8.6],sh:GO},
 {t:28.2,p:[-.35,1.15,3.6],l:[-.35,1.62,-.6],p2:[-.32,1.05,2.9],l2:[-.32,1.42,-.6],d:.4},
 {t:30.0,cut:1,p:[-1.1,1.6,2.6],l:[-1.15,1.33,-.5],p2:[-1.12,1.6,1.9],sh:30.1},
 {t:30.72,cut:1,p:[1.7,1.65,.3],l:[1.56,1.32,-3.4],p2:[1.65,1.6,-.4],sh:31.36},
 {t:31.92,p:[1.8,1.25,-1.0],l:[1.76,1.42,-3.3],p2:[1.8,1.1,-1.2],l2:[1.76,1.42,-3.3],d:.3,dof:4},
 {t:32.85,cut:1,p:[.2,1.0,5.6],l:[-.45,1.0,-.6],p2:[.25,.95,6.0],l2:[-.7,3.5,-.6]},
 {t:33.8,p:[.35,.8,10.2],l:[-.25,2.75,-.6],p2:[.3,.8,9.3],d:.22,sh:33.95},
 {t:35.1,cut:1,p:[.25,.35,2.1],l:[-.55,2.0,-.6],p2:[.15,.35,1.7],l2:[-.6,2.1,-.6]},
 {t:36.42,cut:1,p:[-.7,1.5,5.0],l:[-.7,1.4,-.5],p2:[-.7,1.5,4.3]},
 {t:38.56,p:[-1.0,1.6,3.2],l:[-.95,1.45,-.5],p2:[-1.0,1.6,2.5],d:.05,dof:4},
 {t:39.4,p:[-.25,1.65,6.8],l:[-.2,1.5,-.5],p2:[-.25,1.6,6.3],d:.5},
 {t:41.25,cut:1,p:[-.75,1.25,3.6],l:[-.75,1.25,-.55],p2:[-.75,1.25,3.0]},
 {t:42.98,cut:1,p:[-.6,1.35,1.5],l:[-.68,.12,-.5],p2:[-.5,1.25,1.3]},
 {t:44.4,cut:1,p:[-.7,1.7,-1.2],l:[-.75,1.75,-4.3],p2:[0,1.7,-1.6],l2:[-.05,1.75,-4.3]},
 {t:45.7,cut:1,p:[1.2,1.5,10.5],l:[-.1,2.0,-.6],p2:[1.0,1.5,9.8]},
 {t:46.65,cut:1,p:[.7,1.65,2.8],l:[.76,1.5,-.2],p2:[.72,1.62,2.5],dof:5},
 {t:47.3,cut:1,p:[-1.05,.55,1.3],l:[-1.15,.18,-.5],p2:[-1.05,.5,1.1]},
 {t:48.25,p:[-1.05,.9,1.7],l:[-1.15,.6,-.5],p2:[-1.08,.95,1.6],l2:[-1.15,.72,-.5],d:.45},
 {t:49.6,cut:1,p:[.74,1.65,2.0],l:[.78,1.33,-.2],p2:[.76,1.62,1.75],dof:6,sh:49.75},
 {t:50.08,cut:1,p:[-1.12,1.65,2.3],l:[-1.15,1.3,-.5],p2:[-1.14,1.62,1.95],dof:4},
 {t:TRIO[0],whip:1,p:[1.35,1.6,8.8],l:[1.32,1.4,1.3],p2:[1.32,1.55,7.9]},
 {t:TRIO[1],whip:1,p:[-.2,1.4,6.7],l:[-.2,1.45,-.4],p2:[-.25,1.35,6.2]},
 {t:53.55,p:[-1.1,1.45,2.6],l:[-1.12,1.28,-.5],p2:[-1.12,1.42,2.1],d:.45,dof:4},
 {t:WAKE[0],whip:1,p:[1.78,1.6,5.6],l:[1.8,1.38,1.3],p2:[1.82,1.55,5.1]},
 {t:WAKE[1],whip:1,p:[.2,2.25,5.0],l:[.02,.85,-.5],p2:[.2,2.2,4.6],l2:[.06,.8,-.5]},
 {t:57.35,p:[.1,1.2,8.6],l:[-.15,2.35,-.5],p2:[.05,1.2,7.7],l2:[-.15,2.25,-.5],d:.5},
 {t:LOOP,whip:1,p:[2.22,1.42,4.9],l:CLOSE.l,p2:CLOSE.p,dof:7},
];

const hookCam=u=>{const a=V([2.22,1.36,4.25]),al=V([2.2,1.42,1.4]);if(u<1.62){const k=1-Math.pow(1-cl((u-.4)/.42),3),d=cl((u-.4)/1.2);const p=a.lerp(V([1.15,1.9,10.9-.9*d]),k),l=al.lerp(V([1.08,1.8,0]),k);const q=u-.4;l.x+=Math.sin(q*70)*.1*Math.exp(-q*6);l.y+=Math.cos(q*83)*.1*Math.exp(-q*6);return{p,l,yaw:0,dof:0};}
  const k=(u-1.62)/1.35;return{p:V([2.5,1.65,6.4]).lerp(V([2.52,1.6,5.6]),k),l:V([2.55,1.45,1]),yaw:0,dof:0};};

const V=a=>new T.Vector3(...a);
function shotCam(i,t){const s=SH[i],e=i+1<SH.length?SH[i+1].t:DUR;let k=cl((t-s.t)/(e-s.t),0,1.15);if(i===SH.length-1)k=ss(t,s.t,e);if(i===0)k=0;return[V(s.p).lerp(V(s.p2||s.p),k),V(s.l).lerp(V(s.l2||s.l),k)];}
function camAt(t){let i=0;while(i+1<SH.length&&t>=SH[i+1].t)i++;const s=SH[i];let[p,l]=shotCam(i,t);let yaw=0;
  if(i>0&&!s.whip&&!s.cut){const k=(t-s.t)/(s.d||.35);if(k<1){const[q,m]=shotCam(i-1,t);const e=k*k*(3-2*k);p=q.lerp(p,e);l=m.lerp(l,e);}}
  const wd=.17;if(s.whip&&t-s.t<wd){const k=1-(t-s.t)/wd;yaw=1.15*k*k;}
  if(i+1<SH.length&&SH[i+1].whip&&SH[i+1].t-t<wd){const k=1-(SH[i+1].t-t)/wd;yaw=-1.15*k*k;}
  // living camera + shakes
  const w=i===0||i===SH.length-1?0:1;p.x+=Math.sin(t*1.3)*.025*w;p.y+=Math.sin(t*1.7+1)*.02*w;
  for(const q of SH)if(q.sh){const st=q.sh,u=t-st;if(u>=0&&u<.8){const a=.13*Math.exp(-u*5);l.x+=Math.sin(u*70)*a;l.y+=Math.cos(u*83)*a;}}
  if(yaw){const d=l.clone().sub(p);d.applyAxisAngle(new T.Vector3(0,1,0),yaw);l=p.clone().add(d);}
  
  return{p,l,yaw,dof:yaw?0:(s.dof||0)*(s.whip||s.cut||i===0?1:ss(t,s.t+.1,s.t+(s.d||.35)))};}
function setCam(t){const c=isHk(t)?hookCam(t-HK):camAt(t);cam.position.copy(c.p);cam.lookAt(c.l);cam.updateMatrixWorld();return c;}
function skyTex(stops,stars){const c=document.createElement('canvas');c.width=540;c.height=960;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,960);stops.forEach(([a,b])=>q.addColorStop(a,b));g.fillStyle=q;g.fillRect(0,0,540,960);if(stars){const r=rnd(5);for(let i=0;i<90;i++){g.fillStyle=`rgba(255,255,255,${.35+r()*.6})`;g.beginPath();g.arc(r()*540,r()*430,.8+r()*1.5,0,7);g.fill();}}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;}
let allW,hookW,skyW,skyC;const cA=new T.Color(),cB=new T.Color();
window.init=async()=>{
  await document.fonts.load('40px Lilita');allW=(await(await fetch('words.json')).json()).slice(14);hookW=await(await fetch('hook.json')).json();
  wm=new Image();wm.src='wmark.png';await wm.decode();
  gl=document.createElement('canvas');R=new T.WebGLRenderer({canvas:gl,antialias:true,alpha:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
  scene=new T.Scene();cam=new T.PerspectiveCamera(36,W/H,.1,90);
  sun=new T.DirectionalLight('#fff',2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-9,right:9,top:12,bottom:-7,near:1,far:44});sun.shadow.bias=-.0008;sun.shadow.normalBias=.03;scene.add(sun,sun.target);
  hemi=new T.HemisphereLight('#fff','#889',1.5);scene.add(hemi);PL=clockPlaza(scene);
  skyW=skyTex([[0,'#3f9be8'],[.45,'#9fd6f7'],[.75,'#ffe3b0'],[1,'#ffc98a']]);skyC=skyTex([[0,'#2c3a78'],[.5,'#6f86c9'],[1,'#c3d0f2']]);
  out=document.createElement('canvas');out.width=W;out.height=H;o2=out.getContext('2d');return 1;};
const tmp=document.createElement('canvas');tmp.width=W/6;tmp.height=H/6;const tg=tmp.getContext('2d');
function env(t){const k=coldAt(t);scene.background=k>.5?skyC:skyW;
  sun.color.copy(cA.set('#ffe2ad')).lerp(cB.set('#b9c9ff'),k);sun.intensity=lp(2.5,1.5,k);hemi.color.copy(cA.set('#fff3e2')).lerp(cB.set('#a9b9ff'),k);hemi.groundColor.copy(cA.set('#e8c9a0')).lerp(cB.set('#6f78b8'),k);hemi.intensity=lp(1.65,1.6,k);
  sun.position.set(6.5,10,8);sun.target.position.set(0,0,-1);sun.target.updateMatrixWorld();}
function hideUnused(){for(const b of pool.values()){if(!b.used){b.mesh.visible=false;b.sh.visible=false;}b.used=0;}}
function draw3d(t,g){const rt=remap(t);NOW=rt;const c=setCam(rt);NOW=rt>=LOOP?rt-DUR:rt;acts(rt);env(rt);hideUnused();
  if(c.dof>.5){const vis=[...pool.values()];const fg=vis.filter(b=>b.mesh.visible);
    const near=fg.filter(b=>b.mesh.position.distanceTo(cam.position)<cam.position.distanceTo(c.l)+1.0);near.forEach(b=>b.mesh.visible=false);
    R.render(scene,cam);g.save();g.filter=`blur(${c.dof}px)`;g.drawImage(gl,-14,-14,W+28,H+28);g.restore();
    near.forEach(b=>b.mesh.visible=true);const hid=[[PL.g,true]];const bg=scene.background;scene.background=null;PL.g.visible=false;vis.filter(b=>!near.includes(b)).forEach(b=>{hid.push([b.mesh,b.mesh.visible]);b.mesh.visible=false;});vis.forEach(b=>{hid.push([b.sh,b.sh.visible]);b.sh.visible=false;});
    R.setClearColor(0,0);R.shadowMap.autoUpdate=false;R.render(scene,cam);R.shadowMap.autoUpdate=true;g.drawImage(gl,0,0);hid.forEach(([o,v])=>o.visible=v);scene.background=bg;
  }else{R.render(scene,cam);g.drawImage(gl,0,0);}
  return{c,rt,cold:coldAt(rt)};}

const proj=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H];};
// ---------- overlays
const txt=(g,s,x,y,sz,col,lw=.2,rot=0,sc=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);g.font=`${sz}px Lilita`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*lw;g.shadowColor='rgba(0,0,0,.45)';g.shadowOffsetY=sz*.05;g.shadowBlur=6;g.strokeText(s,0,0);g.shadowColor='transparent';g.fillStyle=col;g.fillText(s,0,0);g.restore();};
function rich(g,parts,x,y,sz,sc=1){g.save();g.translate(x,y);g.scale(sc,sc);g.font=`${sz}px Lilita`;const w=parts.map(p=>g.measureText(p[0]).width),W0=w.reduce((a,b)=>a+b,0);let X=-W0/2;const xs=w.map(v=>{const c=X+v/2;X+=v;return c;});g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*.22;parts.forEach((p,i)=>g.strokeText(p[0],xs[i],0));parts.forEach((p,i)=>{g.fillStyle=p[1];g.fillText(p[0],xs[i],0);});g.restore();}
function burst(g,x,y,s,label,t,a,b){if(t<a||t>b)return;const k=pop(t,a,.25)*(1-ss(t,b-.15,b));if(k<=.01)return;g.save();g.translate(x,y);g.scale(k*s,k*s);g.rotate(-.1+Math.sin(t*9)*.02);g.beginPath();for(let i=0;i<36;i++){const q=i/36*6.283,r=i%2?1:1.2;g.lineTo(Math.cos(q)*300*r,Math.sin(q)*150*r);}g.closePath();g.fillStyle='#e2141f';g.fill();g.lineWidth=16;g.strokeStyle='#17121f';g.stroke();g.restore();txt(g,label,x,y,104*s,'#fff',.18,-.1,k);}
const COLW={'congela':'#7fd0ff','campana':'#ffd21f','sombra':'#c79bff','mateo':'#29d3ee','patineta':'#29d3ee','montaña':'#ffd21f','viejo':'#ffd21f','llevar':'#ff3b30','nooo':'#ff3b30','párala':'#ff3b30','palanca':'#ff3b30','vuelve':'#58d66b','arriba':'#ff3b30','salvando':'#58d66b','cuarenta':'#ffd21f','años':'#ffd21f','desperté':'#58d66b','metro':'#ffd21f','quedarte':'#4db4ff','huir':'#ff3b30','congelado':'#7fd0ff','zapatos':'#ff7ad1','sudadera':'#29d3ee','diez':'#ffd21f','congelaron':'#7fd0ff','alguien':'#ffd21f','más':'#ffd21f','pasos':'#ffd21f','cinco':'#ffd21f'};
const ftxt=(g,parts,y,sz,sc=1)=>{g.font=`${sz}px Lilita`;const w=parts.reduce((a,p)=>a+g.measureText(p[0]).width,0);rich(g,parts,W/2,y,Math.min(sz,sz*980/w),sc);};
function overlay(g,t,I,hk){const{rt,cold}=I;const words=hk?hookW:allW;
  if(cold>.01){const q=g.createRadialGradient(W/2,H*.45,H*.2,W/2,H*.45,H*.66);q.addColorStop(0,'rgba(20,30,90,0)');q.addColorStop(1,`rgba(14,20,70,${.38*cold})`);g.fillStyle=q;g.fillRect(0,0,W,H);}
  const dk=ss(t,17.1,17.6)*(1-ss(t,18.9,19.03))*.5+ss(t,46.6,47)*(1-ss(t,49.55,49.62))*.3;if(dk>.01){const q=g.createRadialGradient(W/2,H*.44,H*.16,W/2,H*.44,H*.6);q.addColorStop(0,'rgba(8,8,40,0)');q.addColorStop(1,`rgba(8,8,40,${dk})`);g.fillStyle=q;g.fillRect(0,0,W,H);}
  const imp=(a,d,col)=>{const u=t-a;if(u<0||u>d)return;const r=rnd(Math.floor(u*FPS)+7);g.save();g.translate(W/2,H*.42);g.fillStyle=col;g.globalAlpha=1-u/d;for(let i=0;i<44;i++){const q=r()*6.283,w=.008+r()*.016,r0=560+r()*260;g.beginPath();g.moveTo(Math.cos(q)*r0,Math.sin(q)*r0);g.lineTo(Math.cos(q-w)*1500,Math.sin(q-w)*1500);g.lineTo(Math.cos(q+w)*1500,Math.sin(q+w)*1500);g.fill();}g.restore();};
  imp(19.2,.4,'#fff');imp(25.63,.75,'#ff3b30');imp(30.07,.6,'#ff3b30');imp(33.95,.9,'#fff');imp(49.75,.4,'#fff');
  // freeze / unfreeze rings and flashes
  const ring=(a,c1,c2)=>{const u=(t-a)/.5;if(u<0||u>1)return;const r=u*1700;g.save();g.globalAlpha=(1-u);g.lineWidth=150*(1-u)+20;g.strokeStyle=c1;g.beginPath();g.arc(W/2,H*.5,r,0,7);g.stroke();g.lineWidth=26;g.strokeStyle=c2;g.beginPath();g.arc(W/2,H*.5,r+60,0,7);g.stroke();g.restore();};
  ring(hk?.4:FZ,'#9fdcff','#fff');ring(GO,'#ffd27a','#fff');ring(ST2,'#9fdcff','#fff');ring(WAKE[0]+.62,'#ffd27a','#fff');
  const fl=(a,d,m)=>{const u=t-a;if(u>=0&&u<d){g.fillStyle=`rgba(255,255,255,${m*(1-u/d)})`;g.fillRect(0,0,W,H);}};fl(hk?.4:FZ,.18,.75);fl(GO,.2,.7);fl(ST2,.16,.6);for(const[a]of FL)fl(a,.14,.85);fl(38.56,.14,.7);
  // measuring line: one metre to go
  if(t>56.1&&t<57.35){const k=ss(t,56.15,56.7);const a=proj(N[0]+.05,.06,-.05),b=proj(lp(N[0]+.05,.66,k),.06,-.05);g.save();g.lineCap='round';for(const[w,c]of[[26,'#17121f'],[12,'#ffd21f']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.moveTo(a[0],a[1]-26);g.lineTo(a[0],a[1]+26);g.moveTo(b[0],b[1]-26);g.lineTo(b[0],b[1]+26);g.stroke();}g.restore();const m=pop(t,56.55);if(m>0)txt(g,'1 METRO',(a[0]+b[0])/2+20,a[1]+82,74,'#ffd21f',.22,0,m);}
  const lt=t>=LOOP?t-DUR:t;
  if(hk||lt<2.1||t>=LOOP){const q=hk?1:1-ss(lt,1.9,2.1);if(q>0){g.globalAlpha=q;ftxt(g,[['Y si ','#fff'],['TODOS','#ffd21f'],[' se','#fff']],318,112);ftxt(g,[['congelaran menos tú','#fff']],432,112);g.globalAlpha=1;}}
  if(t>57.45&&t<LOOP-.05){ftxt(g,[['¿Tú qué harías?','#fff']],322,92,cl(pop(t,57.45),0,1.2));const a=pop(t,58.36),o=pop(t,58.95),b=pop(t,59.08);if(a>0)txt(g,'QUEDARTE',W/2-170,452,104,'#4db4ff',.22,-.03,a);if(o>0)txt(g,'o',W/2+140,452,84,'#fff',.22,0,o);if(b>0)txt(g,'HUIR',W/2+300,452,104,'#ff3b30',.22,.03,b);}
  g.globalAlpha=1;g.drawImage(wm,860,140);
  let i=-1;for(let k=0;k<words.length;k++)if(t>=words[k][1]-.02)i=k;
  if(i>=0){const[w,a,b]=words[i];const nx=words[i+1]?words[i+1][1]:DUR;if(t<Math.max(b+.35,Math.min(nx,b+.4))||nx-b<.4){const key=w.toLowerCase().replace(/["¡!¿?…,.:]/g,'');const col=COLW[key]||'#fff';const loud=['LLEVAR','NOOO','PÁRALA','MATEO!'].some(s=>w.includes(s));const u=t-a;const sc=lp(.8,1,back(cl((u+.03)/.13)));txt(g,w.replace(/"/g,''),W/2+(loud?Math.sin(t*80)*7:0),1256,loud?150:96,col,.22,loud?Math.sin(t*60)*.025:0,sc);}}
}
const sm=document.createElement('canvas');sm.width=W;sm.height=H;const sg=sm.getContext('2d');
// new cut: 89 hook frames, then the old timeline from frame 134 (offset 45). Final film = 1809 frames.
window.frame=(i,q=.93)=>{const hk=i<89,t=(hk?i:i+45)/FPS,g=o2;g.globalAlpha=1;const I=draw3d(hk&&t>=.4?HK+t:t,g);
  if(I.c.yaw){const a=camAt(remap(t-.5/FPS)).yaw,b=camAt(remap(t+.5/FPS)).yaw;let d=Math.min(700,Math.abs(b-a)*W/(2*Math.tan(18*Math.PI/180)*W/H)*.9);if(Math.abs(b-a)>1)d=700;for(let k=0;k<6;k++){d/=2;sg.globalAlpha=1;sg.drawImage(out,0,0);g.globalAlpha=.5;g.drawImage(sm,k%2?d:-d,0);g.globalAlpha=1;}}
  tg.globalAlpha=1;tg.filter='blur(5px) brightness(1.02)';tg.drawImage(out,0,0,tmp.width,tmp.height);tg.filter='none';g.save();g.globalCompositeOperation='screen';g.globalAlpha=lp(.13,.2,I.cold);g.drawImage(tmp,0,0,W,H);g.restore();
  overlay(g,t,I,hk);return out.toDataURL('image/jpeg',q);};

