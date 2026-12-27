const V=a=>new T.Vector3(...a);
function shotCam(i,t){const s=SH[i],e=i+1<SH.length?SH[i+1].t:DUR;const st=Math.max(0,s.t);let k=s.hold?ss(t,st,s.hold):cl((t-st)/(e-st),0,1.15);const f=s.f||36;return[V(s.p).lerp(V(s.p2||s.p),k),V(s.l).lerp(V(s.l2||s.l),k),lp(f,s.f2||f,k)];}
function camAt(t){let i=0;while(i+1<SH.length&&t>=SH[i+1].t)i++;const s=SH[i];let[p,l,fv]=shotCam(i,t);let yaw=0;
  if(i>0&&!s.whip&&!s.cut){const k=(t-s.t)/(s.d||.35);if(k<1){const[q,m]=shotCam(i-1,t);const e=k*k*(3-2*k);p=q.lerp(p,e);l=m.lerp(l,e);}}
  const wd=.17;if(s.whip&&t-s.t<wd){const k=1-(t-s.t)/wd;yaw=1.15*k*k;}
  if(i+1<SH.length&&SH[i+1].whip&&SH[i+1].t-t<wd){const k=1-(SH[i+1].t-t)/wd;yaw=-1.15*k*k;}
  const w=ss(t,0,1)*(1-ss(t,LOOP-.4,LOOP));p.x+=Math.sin(t*1.3)*.02*w;p.y+=Math.sin(t*1.7+1)*.016*w;
  for(const q of SH)if(q.sh){const u=t-q.sh;if(u>=0&&u<.9&&t>=q.t-.01&&t<(SH[SH.indexOf(q)+1]?.t??DUR)){const a=.11*Math.exp(-u*5)*Math.min(1,p.distanceTo(l)/4);l.x+=Math.sin(u*70)*a;l.y+=Math.cos(u*83)*a;}}
  
  if(yaw){const d=l.clone().sub(p);d.applyAxisAngle(new T.Vector3(0,1,0),yaw);l=p.clone().add(d);}
  return{p,l,yaw,f:fv};}
function setCam(t){const c=camAt(t);cam.fov=c.f;cam.updateProjectionMatrix();cam.position.copy(c.p);cam.lookAt(c.l);cam.updateMatrixWorld();return c;}
let words,skyC,skyT,skyK='',loopFull;
window.init=async()=>{
  await document.fonts.load('40px Lilita');await document.fonts.load('40px Marker','MÁS');words=await(await fetch('words.json')).json();
  wm=new Image();wm.src='wmark.png';await wm.decode();
  gl=document.createElement('canvas');R=new T.WebGLRenderer({canvas:gl,antialias:true,alpha:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
  scene=new T.Scene();cam=new T.PerspectiveCamera(36,W/H,.1,90);
  sun=new T.DirectionalLight('#fff',2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:13,bottom:-9,near:1,far:50});sun.shadow.bias=-.0008;sun.shadow.normalBias=.03;scene.add(sun,sun.target);
  hemi=new T.HemisphereLight('#fff3e2','#d8c4b0',1.7);scene.add(hemi);await loadSculta(...GLB);await loadKit(...KITS);PL=medidaSet(scene);
  skyC=document.createElement('canvas');skyC.width=8;skyC.height=960;skyT=new T.CanvasTexture(skyC);skyT.colorSpace=T.SRGBColorSpace;scene.background=skyT;
  out=document.createElement('canvas');out.width=W;out.height=H;o2=out.getContext('2d');return 1;};
const tmp=document.createElement('canvas');tmp.width=W/6;tmp.height=H/6;const tg=tmp.getContext('2d');
// light: [sun, strength, sky side, ground side, strength]; d foggy dawn, n night in the workshop, m clear morning
const LUZ={d:['#c4ccff',.85,'#a5b2ea','#6670aa',1.12],n:['#8fa2ff',.5,'#7482d8','#423f80',.95],m:['#ffeed2',1.75,'#dfe8ff','#b4c0e0',1.6],i:['#fff',1,'#fff','#fff',1],in:['#fff',1,'#fff','#fff',1]};
const CIELO={d:['#2a3368','#5a679f','#7885b6'],n:['#0b0f33','#141a48','#1d2558'],m:['#7fa6d8','#b4cae8','#c8d6ee']};
const cA=new T.Color(),cB=new T.Color(),mzc=(a,b,k)=>cA.set(a).lerp(cB.set(b),k);
function env(t){const[a,b,k]=ST.sky,q=k.toFixed(2)+a+b;
  if(q!==skyK){skyK=q;const g=skyC.getContext('2d'),G=g.createLinearGradient(0,0,0,960);CIELO[a].forEach((c,i)=>G.addColorStop([0,.55,1][i],'#'+mzc(c,CIELO[b][i],k).getHexString()));g.fillStyle=G;g.fillRect(0,0,8,960);skyT.needsUpdate=true;}
  const A=LUZ[a],B=LUZ[b],I=LUZ[ST.inn||b==='n'||a==='n'||a==='a'?'in':'i'],j=ST.int||0,N=(x,y,z)=>lp(lp(x,y,k),z,j),Q=(o,x,y,z)=>o.copy(mzc(x,y,k)).lerp(cB.set(z),j);
  Q(sun.color,A[0],B[0],I[0]);sun.intensity=N(A[1],B[1],I[1]);Q(hemi.color,A[2],B[2],I[2]);Q(hemi.groundColor,A[3],B[3],I[3]);hemi.intensity=N(A[4],B[4],I[4]);
  const X=cam.position.x;sun.position.set(X+(ST.inn?3:-5),12,ST.inn?-10:9);sun.target.position.set(X,0,-1);sun.target.updateMatrixWorld();}
function hideUnused(){for(const b of pool.values()){if(!b.used){b.mesh.visible=false;b.sh.visible=false;}b.used=0;}}
function draw3d(t,g){NOW=t;const c=setCam(t);if(OPT.mov)past(t);acts(t);env(t);hideUnused();paint(c);g.drawImage(gl,0,0);return{c};}
const proj=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H];};
// ---------- overlays
const fit=(g,s,sz,max=960)=>{g.font=`${sz}px Lilita`;return Math.min(sz,sz*max/g.measureText(s).width);}; // big text for TV, never wider than the frame
const txt=(g,s,x,y,sz,col,lw=.2,rot=0,sc=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);g.font=`${sz}px Lilita`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*lw;g.shadowColor='rgba(0,0,0,.45)';g.shadowOffsetY=sz*.05;g.shadowBlur=6;g.strokeText(s,0,0);g.shadowColor='transparent';g.fillStyle=col;g.fillText(s,0,0);g.restore();};
function rich(g,parts,x,y,sz,sc=1){g.save();g.translate(x,y);g.scale(sc,sc);g.font=`${sz}px Lilita`;const w=parts.map(p=>g.measureText(p[0]).width),W0=w.reduce((a,b)=>a+b,0);let X=-W0/2;const xs=w.map(v=>{const c=X+v/2;X+=v;return c;});g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*.22;parts.forEach((p,i)=>g.strokeText(p[0],xs[i],0));parts.forEach((p,i)=>{g.fillStyle=p[1];g.fillText(p[0],xs[i],0);});g.restore();}
const COLW={mide:'#ffd21f',qué:'#ff5a4d',habla:'#9bb8ff',número:'#ffd21f',puntitas:'#5cf08a',alto:'#ffd21f',pálido:'#9be0ff',ataúd:'#ff5a4d',esconde:'#ffb45a',barril:'#ffb45a',vacía:'#9bb8ff',cinta:'#ffd21f',cabeza:'#ff5a4d',noche:'#9bb8ff',taller:'#ffb45a',cuaderno:'#ffd21f',puerta:'#ff5a4d',quieto:'#9be0ff',maniquíes:'#ffb45a',uno:'#ffd21f',dos:'#ffd21f',tres:'#ffd21f',cuatro:'#ff5a4d',abierto:'#ffd21f',roba:'#ff5a4d',altura:'#ffd21f',él:'#5cf08a',encoge:'#5cf08a',sombrero:'#ffb45a',tamaño:'#5cf08a',abajo:'#ff5a4d'};
const ftxt=(g,parts,y,sz,sc=1)=>{g.font=`${sz}px Lilita`;const w=parts.reduce((a,p)=>a+g.measureText(p[0]).width,0);rich(g,parts,W/2,y,Math.min(sz,sz*960/w),sc);};


const dim=(g,a,c='20,8,44')=>{if(a>0){g.fillStyle=`rgba(${c},${a})`;g.fillRect(0,0,W,H);}};

const chip=(g,s,x,y,e,c='#fff',bg='#8f2230',sz=92,rot=0)=>{if(e<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(e,e);g.font=`${sz}px Lilita`;const w=g.measureText(s).width+sz*.7,h=sz*1.45;g.beginPath();g.roundRect(-w/2,-h/2,w,h,h*.3);g.fillStyle=bg;g.fill();g.lineWidth=13;g.strokeStyle=INK;g.stroke();g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,sz*.06);g.restore();};
const arrow=(g,x,y,L,rot,c,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.lineCap=g.lineJoin='round';for(const[w,q]of[[84,INK],[50,c]]){g.lineWidth=w;g.strokeStyle=q;g.beginPath();g.moveTo(0,-L/2);g.lineTo(0,L/2-6);g.moveTo(-78,L/2-84);g.lineTo(0,L/2);g.lineTo(78,L/2-84);g.stroke();}g.restore();};
function overlay(g,t){
  // personal question, then the line that asks to send it
  const velo=(h,k)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,`rgba(14,14,48,${.9*k})`);q.addColorStop(.72,`rgba(14,14,48,${.55*k})`);q.addColorStop(1,'rgba(14,14,48,0)');g.fillStyle=q;g.fillRect(0,0,W,h);};
  if(inR(t,PREG,LOOP)){const m=ss(t,PREG+.02,PREG+.3)*(1-ss(t,LOOP-.12,LOOP));g.save();g.globalAlpha=m;velo(900,1);
    if(t<71.0){const a=cl(pop(t,69.0),0,1.1),b=cl(pop(t,69.75),0,1.1),c=cl(pop(t,70.3),0,1.1);if(a>0)ftxt(g,[['¿Quién de tu casa','#fff']],400,132,a);if(b>0)ftxt(g,[['ya es ','#fff'],['más ALTO','#ffd21f']],558,170,b);if(c>0)ftxt(g,[['que tú?','#fff']],720,140,c);}
    else{const a=cl(pop(t,71.1),0,1.1),b=cl(pop(t,71.6),0,1.1),c=cl(pop(t,72.25),0,1.1);if(b>0)ftxt(g,[['más BAJITO','#5cf08a']],560,190,b);if(c>0)ftxt(g,[['de tu grupo','#fff']],728,140,c);if(a>0)ftxt(g,[['Mándaselo al','#fff']],400,134,a);}g.restore();}
  const title=()=>{velo(860,.95);ftxt(g,[['MIDE','#ffd21f']],560,265);ftxt(g,[['Y quién te','#fff']],380,130);ftxt(g,[['cada mañana','#fff']],738,130);};
  const ta=t<3?1-ss(t,2.2,2.4):ss(t,74.0,74.3);if(ta>0){g.save();g.globalAlpha=ta;title();g.restore();}
  g.globalAlpha=1;g.drawImage(wm,860,140);
  let i=-1;for(let k=0;k<words.length;k++)if(t>=words[k][1]-.02)i=k;
  if(i>=0&&t>.08&&!inR(t,PREG,LOOP)&&!(t>DUR-.2)){const[w,a,b]=words[i];const nx=words[i+1]?words[i+1][1]:DUR;if(t<Math.max(b+.35,Math.min(nx,b+.4))||nx-b<.4){const key=w.toLowerCase().replace(/["¡!¿?…,.:]/g,'');const col=COLW[key]||'#fff';const loud=/^["¡¿]*([A-ZÁÉÍÓÚÑ]{2,}|20\d\d)/.test(w);const u=t-a;const sc=lp(.8,1,back(cl((u+.03)/.13)));txt(g,w.replace(/"/g,''),W/2+(loud?Math.sin(t*80)*7*Math.exp(-u*2):0),capY(t),fit(g,w.replace(/"/g,''),loud?170:124),col,.22,loud?Math.sin(t*60)*.025*Math.exp(-u*2):0,sc);}}
}
const capY=t=>inR(t,66.45,67.4)?1150:1610; // off the small man's face
const sm=document.createElement('canvas');sm.width=W;sm.height=H;const sg=sm.getContext('2d');
const glow=(g,src)=>{tg.globalAlpha=1;tg.filter='blur(5px) brightness(1.02)';tg.drawImage(src,0,0,tmp.width,tmp.height);tg.filter='none';g.save();g.globalCompositeOperation='screen';g.globalAlpha=.13;g.drawImage(tmp,0,0,W,H);g.restore();};
// transition into the shot that starts at s.t: from the last picture of the shot before
let PASO;const PREV={};const pasoAt=t=>{for(const s of SH)if(s.tr&&t>=s.t-1e-6&&t<s.t+(s.td||.7))return{s,k:cl((t-s.t+1/FPS)/(s.td||.7))};};
window.frame=(i,q=.93,opt)=>{if(opt)Object.assign(OPT,opt);const t=i/FPS,g=o2;g.globalAlpha=1;
  const LX=6/FPS;if(t>=DUR-LX-.001&&!loopFull){draw3d(0,g);glow(g,out);overlay(g,0);loopFull=document.createElement('canvas');loopFull.width=W;loopFull.height=H;loopFull.getContext('2d').drawImage(out,0,0);}
  const P=pasoAt(t);if(P&&PREV.s!==P.s){draw3d(P.s.t-1/FPS,g);PREV.s=P.s;PREV.c??=document.createElement('canvas');PREV.c.width=W;PREV.c.height=H;PREV.c.getContext('2d').drawImage(out,0,0);}
  const I=draw3d(t,g);if(P){PASO??=makePasos(R,W,H);PASO(P.s.tr,P.k,PREV.c,out);g.drawImage(gl,0,0);}
  if(I.c.yaw){const a=camAt(t-.5/FPS).yaw,b=camAt(t+.5/FPS).yaw;let d=Math.min(700,Math.abs(b-a)*W/(2*Math.tan(18*Math.PI/180)*W/H)*.9);if(Math.abs(b-a)>1)d=700;for(let k=0;k<6;k++){d/=2;sg.globalAlpha=1;sg.drawImage(out,0,0);g.globalAlpha=.5;g.drawImage(sm,k%2?d:-d,0);g.globalAlpha=1;}}
  glow(g,out);overlay(g,t);if(loopFull&&t>=DUR-LX-.001){g.globalAlpha=cl((t-(DUR-LX)+1/FPS)/LX);g.drawImage(loopFull,0,0);g.globalAlpha=1;}
  return out.toDataURL('image/jpeg',q);};
