const V=a=>new T.Vector3(...a);
function shotCam(i,t){const s=SH[i],e=i+1<SH.length?SH[i+1].t:DUR;const st=Math.max(0,s.t);let k=s.hold?ss(t,st,s.hold):cl((t-st)/(e-st),0,1.15);const f=s.f||36;return[V(s.p).lerp(V(s.p2||s.p),k),V(s.l).lerp(V(s.l2||s.l),k),lp(f,s.f2||f,k)];}
function camAt(t){let i=0;while(i+1<SH.length&&t>=SH[i+1].t)i++;const s=SH[i];let[p,l,fv]=shotCam(i,t);let yaw=0;
  if(i>0&&!s.whip&&!s.cut){const k=(t-s.t)/(s.d||.35);if(k<1){const[q,m]=shotCam(i-1,t);const e=k*k*(3-2*k);p=q.lerp(p,e);l=m.lerp(l,e);}}
  const wd=.17;if(s.whip&&t-s.t<wd){const k=1-(t-s.t)/wd;yaw=1.15*k*k;}
  if(i+1<SH.length&&SH[i+1].whip&&SH[i+1].t-t<wd){const k=1-(SH[i+1].t-t)/wd;yaw=-1.15*k*k;}
  const w=ss(t,0,1)*(1-ss(t,63.2,63.7));p.x+=Math.sin(t*1.3)*.02*w;p.y+=Math.sin(t*1.7+1)*.016*w;
  for(const q of SH)if(q.sh){const u=t-q.sh;if(u>=0&&u<.9&&t>=q.t-.01&&t<(SH[SH.indexOf(q)+1]?.t??DUR)){const a=.11*Math.exp(-u*5)*Math.min(1,p.distanceTo(l)/4);l.x+=Math.sin(u*70)*a;l.y+=Math.cos(u*83)*a;}}
  
  if(yaw){const d=l.clone().sub(p);d.applyAxisAngle(new T.Vector3(0,1,0),yaw);l=p.clone().add(d);}
  return{p,l,yaw,f:fv};}
function setCam(t){const c=camAt(t);cam.fov=c.f;cam.updateProjectionMatrix();cam.position.copy(c.p);cam.lookAt(c.l);cam.updateMatrixWorld();return c;}
function skyTex(stops){const c=document.createElement('canvas');c.width=540;c.height=960;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,960);stops.forEach(([a,b])=>q.addColorStop(a,b));g.fillStyle=q;g.fillRect(0,0,540,960);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;}
let words,skyW,loopImg;
window.init=async()=>{
  for(const f of['Lilita','Marker','Brush'])await document.fonts.load('40px '+f,'AÑ');words=await(await fetch('words.json')).json();
  wm=new Image();wm.src='wmark.png';await wm.decode();
  gl=document.createElement('canvas');R=new T.WebGLRenderer({canvas:gl,antialias:true,alpha:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
  scene=new T.Scene();cam=new T.PerspectiveCamera(36,W/H,.1,90);
  sun=new T.DirectionalLight('#fff',2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:13,bottom:-9,near:1,far:50});sun.shadow.bias=-.0008;sun.shadow.normalBias=.03;scene.add(sun,sun.target);
  hemi=new T.HemisphereLight('#fff3e2','#d8c4b0',1.7);scene.add(hemi);PL=zapSet(scene);
  skyW={n:skyTex([[0,'#0b0f3d'],[.3,'#1b2272'],[.55,'#3b3aa0'],[.75,'#7a57c0'],[1,'#c98ad0']]),d:skyTex([[0,'#3a2f8f'],[.35,'#a04fa8'],[.6,'#ff7f6b'],[1,'#ffd27a']]),m:skyTex([[0,'#4db8f0'],[.5,'#a5e0fa'],[1,'#ffeec2']])};out=document.createElement('canvas');out.width=W;out.height=H;o2=out.getContext('2d');return 1;};
const tmp=document.createElement('canvas');tmp.width=W/6;tmp.height=H/6;const tg=tmp.getContext('2d');
const ICON={};
function icon(k,p){const c=document.createElement('canvas');c.width=CW;c.height=CH;drawChar(c.getContext('2d'),k,p,.31);return c;}
const LUZ={n:['#dfe0ff',1.45,'#cfc8ff','#8a78b0',1.65],d:['#ffc08a',2.0,'#ffdcc8','#b07a86',1.6],m:['#fff2d8',2.4,'#f4f8ff','#e0c8a8',1.75],i:['#ffdcaa',1.7,'#ffe9cc','#b98a68',1.75]};
function env(t){const k=ST.sky||'n',L=LUZ[ST.in?(k==='m'?'m':'i'):k];scene.background=skyW[k];const X=cam.position.x;
  sun.color.set(L[0]);sun.intensity=L[1];hemi.color.set(L[2]);hemi.groundColor.set(L[3]);hemi.intensity=L[4];sun.position.set(X-4,ST.in?7:11,ST.in?9:11);sun.target.position.set(X,0,-.5);sun.target.updateMatrixWorld();}
function hideUnused(){for(const b of pool.values()){if(!b.used){b.mesh.visible=false;b.sh.visible=false;}b.used=0;}for(const b of zpool.values()){if(!b.used){b.m.visible=false;b.h.visible=false;}b.used=0;}}
function draw3d(T0_,g){const t=remap(T0_);NOW=t;const c=setCam(t);acts(t);env(t);hideUnused();R.render(scene,cam);g.drawImage(gl,0,0);return{c};}
const proj=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H];};
// ---------- overlays
const txt=(g,s,x,y,sz,col,lw=.2,rot=0,sc=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);g.font=`${sz}px Lilita`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*lw;g.shadowColor='rgba(0,0,0,.45)';g.shadowOffsetY=sz*.05;g.shadowBlur=6;g.strokeText(s,0,0);g.shadowColor='transparent';g.fillStyle=col;g.fillText(s,0,0);g.restore();};
function rich(g,parts,x,y,sz,sc=1){g.save();g.translate(x,y);g.scale(sc,sc);g.font=`${sz}px Lilita`;const w=parts.map(p=>g.measureText(p[0]).width),W0=w.reduce((a,b)=>a+b,0);let X=-W0/2;const xs=w.map(v=>{const c=X+v/2;X+=v;return c;});g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*.22;parts.forEach((p,i)=>g.strokeText(p[0],xs[i],0));parts.forEach((p,i)=>{g.fillStyle=p[1];g.fillText(p[0],xs[i],0);});g.restore();}
const COLW={caminando:'#ffd21f',puestos:'#ff5a4d',van:'#ffd21f',reyes:'#ffd21f',regalo:'#5cf08a',nada:'#ff5a4d',nacho:'#ffd21f',lu:'#ff8ac0',calle:'#ffd21f',nuevos:'#5fe8dc',arrastra:'#ff7a2e',vacía:'#9be0ff',chema:'#c9a0ff',gruñón:'#ff5a4d',embrujó:'#c98aff',descalzo:'#9be0ff',hoyo:'#ff7a2e',rojo:'#ff5a6e',rojos:'#ff5a6e',todos:'#ffd21f',pedazos:'#ff5a4d',suyos:'#ff5a6e',ventana:'#ffd21f',deja:'#5cf08a',montaña:'#5cf08a',uno:'#ffd21f',dejarlos:'#5cf08a',llevártelos:'#ff7a2e'};
const ftxt=(g,parts,y,sz,sc=1)=>{g.font=`${sz}px Lilita`;const w=parts.reduce((a,p)=>a+g.measureText(p[0]).width,0);rich(g,parts,W/2,y,Math.min(sz,sz*960/w),sc);};


const crossX=(g,x,y,r,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.lineCap='round';for(const[w,c]of[[r*.62,INK],[r*.36,'#ff3b30']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(-r,-r);g.lineTo(r,r);g.moveTo(r,-r);g.lineTo(-r,r);g.stroke();}g.restore();};
const tick=(g,x,y,r,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.lineCap=g.lineJoin='round';for(const[w,c]of[[r*.62,INK],[r*.36,'#58d66b']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(-r,0);g.lineTo(-r*.25,r*.75);g.lineTo(r*1.1,-r*.8);g.stroke();}g.restore();};
const ring=(g,x,y,rx,ry,k,c='#ffd21f',lw=20)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);for(const[w,q]of[[lw*1.7,INK],[lw,c]]){g.lineWidth=w;g.strokeStyle=q;g.beginPath();g.ellipse(0,0,rx,ry,0,0,7);g.stroke();}g.restore();};
const dim=(g,a,c='20,8,44')=>{if(a>0){g.fillStyle=`rgba(${c},${a})`;g.fillRect(0,0,W,H);}};

const chip=(g,s,x,y,e,c='#fff',bg='#8f2230',sz=92,rot=0)=>{if(e<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(e,e);g.font=`${sz}px Lilita`;const w=g.measureText(s).width+sz*.7,h=sz*1.45;g.beginPath();g.roundRect(-w/2,-h/2,w,h,h*.3);g.fillStyle=bg;g.fill();g.lineWidth=13;g.strokeStyle=INK;g.stroke();g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,sz*.06);g.restore();};
const arrow=(g,x,y,L,rot,c,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.lineCap=g.lineJoin='round';for(const[w,q]of[[84,INK],[50,c]]){g.lineWidth=w;g.strokeStyle=q;g.beginPath();g.moveTo(0,-L/2);g.lineTo(0,L/2-6);g.moveTo(-78,L/2-84);g.lineTo(0,L/2);g.lineTo(78,L/2-84);g.stroke();}g.restore();};
const marco=(g,t,s)=>{g.lineWidth=26;g.strokeStyle='rgba(255,246,218,.95)';g.strokeRect(13,13,W-26,H-26);const q=g.createRadialGradient(W/2,H/2,620,W/2,H/2,1150);q.addColorStop(0,'rgba(40,16,70,0)');q.addColorStop(1,'rgba(40,16,70,.6)');g.fillStyle=q;g.fillRect(0,0,W,H);chip(g,s,s.length>10?390:300,330,1,'#2b1d1a','#ffe04a',74,-.04);};
function overlay(g,t){
  const imp=(a,d,col)=>{const u=t-a;if(u<0||u>d)return;const r=rnd(Math.floor(u*FPS)+7);g.save();g.translate(W/2,H*.42);g.fillStyle=col;g.globalAlpha=1-u/d;for(let i=0;i<44;i++){const q=r()*6.283,w=.008+r()*.016,r0=560+r()*260;g.beginPath();g.moveTo(Math.cos(q)*r0,Math.sin(q)*r0);g.lineTo(Math.cos(q-w)*1500,Math.sin(q-w)*1500);g.lineTo(Math.cos(q+w)*1500,Math.sin(q+w)*1500);g.fill();}g.restore();};
  const Zi=(k,x,y,s,rot=0)=>{if(s<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(s/2,s/2);g.drawImage(ztex(k).image,-360,-300);g.restore();};
  const caja=(x,y,s)=>{if(s<=0)return;g.save();g.translate(x,y);g.scale(s,s);regalo2d(g,'#2c7be5','#ffd23e');g.restore();};
  const card=(k,x,y,w,h,lab,bg,e,rot,sc)=>{if(e<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(e,e);g.beginPath();g.roundRect(-w/2,-h/2,w,h,40);g.fillStyle='#fff6da';g.fill();g.lineWidth=16;g.strokeStyle=INK;g.stroke();g.beginPath();g.roundRect(-w/2+24,-h/2+24,w-48,h-48,26);g.fillStyle=bg;g.fill();g.drawImage(ztex(k).image,-360*sc,-300*sc+(lab?26:0),720*sc,600*sc);if(lab)chip(g,lab,0,-h/2+18,1,'#2b1d1a','#ffe04a',64);g.restore();};
  if(inR(t,2.74,3.34)){const[a,b]=proj(-.2,.03,.75);ring(g,a,b,215,95,pop(t,2.78),'#ffd21f',20);}
  if(inR(t,5.28,8.97))marco(g,t,'ESA TARDE');
  if(inR(t,5.73,7.44)){const k=pop(t,6.5);if(k>0){arrow(g,540,640,200,-Math.PI/2,'#ffd21f',k);Zi('tomiH',250,650,.95*k,-.05);caja(850,660,1.5*k);}}
  if(inR(t,8.29,8.97))crossX(g,W/2,1255,95,pop(t,8.32,.2));
  if(inR(t,13.81,14.26)){const[a,b]=proj(WX[3],1.2,-.5);ring(g,a,b,230,150,pop(t,13.84),'#5fe8dc',20);}
  if(inR(t,22.03,23.77))marco(g,t,'DE DÍA');
  if(inR(t,28.79,30.0)||inR(t,30,31.39)){dim(g,.55);card('tomiH',W/2,560,820,560,'EN LA TARDE','#ffb27a',pop(t,28.82),-.02,.72);card('tomiP',W/2,1165,820,560,'AHORA','#8f86e0',pop(t,30.02),.02,.72);if(t>31.07)ring(g,W/2+70,1240,110,90,pop(t,31.1),'#ff5a6e',18);}
  if(inR(t,31.39,33.01)){dim(g,.55);card('nachoP',W/2,560,820,560,'NACHO','#8f86e0',pop(t,31.42),-.02,.72);card('luP',W/2,1165,820,560,'LU','#8f86e0',pop(t,32.6),.02,.72);}
  if(inR(t,33.01,33.61)){dim(g,.55);['tomiP','nachoP','luP','g1P','g2P','g3P','g4P','g5P'].forEach((k,i)=>card(k,i%2?800:280,400+Math.floor(i/2)*320,480,300,'','#8f86e0',pop(t,33.02+i*.035,.2),(i%3-1)*.03,.4));}
  if(inR(t,36.72,37.67)){marco(g,t,'DE DÍA');const[a,b]=proj(CX+.95,.05,.95);ring(g,a,b,250,120,pop(t,36.95),'#ffd21f',22);}
  if(inR(t,37.67,41.52))marco(g,t,'UNA HORA ANTES');
  if(inR(t,47.28,48.3)){const k=pop(t,47.3);g.save();g.translate(770,430);g.scale(k,k);for(const[x,y,r]of[[-190,330,20],[-150,270,34]]){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=12;g.strokeStyle=INK;g.stroke();}g.beginPath();g.ellipse(0,0,255,215,0,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=14;g.stroke();g.beginPath();g.rect(-105,-120,210,190);g.fillStyle='#ffcf7d';g.fill();g.stroke();g.beginPath();g.moveTo(0,-120);g.lineTo(0,70);g.stroke();g.beginPath();g.roundRect(-140,64,280,34,8);g.fillStyle='#fff3df';g.fill();g.stroke();crossX(g,0,0,72,pop(t,47.8,.2));g.restore();}
  imp(.05,.4,'#fff');imp(2.78,.35,'#fff');imp(9.1,.35,'#fff');imp(10.3,.35,'#ff8ac0');imp(15.1,.3,'#fff');imp(16.23,.6,'#ffb35a');imp(24.11,.5,'#c98aff');imp(33.01,.4,'#ffd23e');imp(43.0,.6,'#ffd23e');imp(52.7,.6,'#fff');imp(58.85,.6,'#ff8a9a');
  const fl=(a,d,m)=>{const u=t-a;if(u>=0&&u<d){g.fillStyle=`rgba(255,250,235,${m*(1-u/d)})`;g.fillRect(0,0,W,H);}};for(const a of[4.15,5.28,8.97,22.03,23.77,36.72,37.67,41.52,50.94,63.11])fl(a,.18,.75);
  if(inR(t,59.6,63.11)){const m=ss(t,59.6,59.8)*(1-ss(t,62.98,63.11));g.save();g.globalAlpha=m;const q=g.createLinearGradient(0,0,0,900);q.addColorStop(0,'rgba(20,8,44,.8)');q.addColorStop(.75,'rgba(20,8,44,.5)');q.addColorStop(1,'rgba(20,8,44,0)');g.fillStyle=q;g.fillRect(0,0,W,900);ftxt(g,[['¿Y tú, con los tuyos?','#fff']],352,104,cl(pop(t,59.62),0,1.2));const a=pop(t,60.75),o=pop(t,61.3),b=pop(t,61.36);if(a>0)txt(g,'DEJARLOS',W/2,484,144,'#5cf08a',.22,-.02,a);if(o>0)txt(g,'o',W/2,584,74,'#fff',.22,0,o);if(b>0)txt(g,'LLEVÁRTELOS',W/2,688,136,'#ff9a3e',.22,.02,b);g.restore();}
  const title=()=>{const q=g.createLinearGradient(0,0,0,760);q.addColorStop(0,'rgba(20,8,44,.85)');q.addColorStop(.7,'rgba(20,8,44,.5)');q.addColorStop(1,'rgba(20,8,44,0)');g.fillStyle=q;g.fillRect(0,0,W,760);ftxt(g,[['Y si tus','#fff']],345,118);ftxt(g,[['ZAPATOS','#ffd21f']],474,186);ftxt(g,[['se fueran sin ti','#fff']],606,118);};
  const ta=t<2?1-ss(t,1.7,1.9):ss(t,63.75,64.0);if(ta>0){g.save();g.globalAlpha=ta;title();g.restore();}
  g.globalAlpha=1;g.drawImage(wm,860,140);
  if(CAPOFF)return;
  let i=-1;for(let k=0;k<words.length;k++)if(t>=words[k][1]-.02)i=k;
  if(i>=0&&t>.08&&!inR(t,59.6,62.2)&&!(t>DUR-.2)){const[w,a,b]=words[i];const nx=words[i+1]?words[i+1][1]:DUR;if(t<Math.max(b+.35,Math.min(nx,b+.4))||nx-b<.4){const key=w.toLowerCase().replace(/["¡!¿?…,.:]/g,'');const col=COLW[key]||'#fff';const loud=/^["¡¿]*([A-ZÁÉÍÓÚÑ]{2,}|20\d\d)/.test(w);const u=t-a;const sc=lp(.8,1,back(cl((u+.03)/.13)));txt(g,w.replace(/"/g,''),W/2+(loud?Math.sin(t*80)*7*Math.exp(-u*2):0),capY(t),loud?146:100,col,.22,loud?Math.sin(t*60)*.025*Math.exp(-u*2):0,sc);}}
}
let CAPOFF=0,loopFull;
const capY=t=>t>59.6||t<1.97?1560:inR(t,28.79,33.61)?1600:1450;
const sm=document.createElement('canvas');sm.width=W;sm.height=H;const sg=sm.getContext('2d');
const glow=(g,src)=>{tg.globalAlpha=1;tg.filter='blur(5px) brightness(1.02)';tg.drawImage(src,0,0,tmp.width,tmp.height);tg.filter='none';g.save();g.globalCompositeOperation='screen';g.globalAlpha=.13;g.drawImage(tmp,0,0,W,H);g.restore();};
window.frame=(i,q=.93)=>{const t=i/FPS,g=o2;g.globalAlpha=1;const LX=6/FPS;
  if(t>=DUR-LX-.001&&!loopFull){draw3d(0,g);glow(g,out);overlay(g,0);loopFull=document.createElement('canvas');loopFull.width=W;loopFull.height=H;loopFull.getContext('2d').drawImage(out,0,0);}
  draw3d(t,g);glow(g,out);
  overlay(g,t);if(loopFull&&t>=DUR-LX-.001){g.globalAlpha=cl((t-(DUR-LX)+1/FPS)/LX);g.drawImage(loopFull,0,0);g.globalAlpha=1;}
  return out.toDataURL('image/jpeg',q);};
