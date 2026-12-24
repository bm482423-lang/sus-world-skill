const V=a=>new T.Vector3(...a);
function shotCam(i,t){const s=SH[i],e=i+1<SH.length?SH[i+1].t:DUR;const st=Math.max(0,s.t);let k=cl((t-st)/(e-st),0,1.15);return[V(s.p).lerp(V(s.p2||s.p),k),V(s.l).lerp(V(s.l2||s.l),k)];}
function camAt(t){let i=0;while(i+1<SH.length&&t>=SH[i+1].t)i++;const s=SH[i];let[p,l]=shotCam(i,t);let yaw=0;
  if(i>0&&!s.whip&&!s.cut){const k=(t-s.t)/(s.d||.35);if(k<1){const[q,m]=shotCam(i-1,t);const e=k*k*(3-2*k);p=q.lerp(p,e);l=m.lerp(l,e);}}
  const wd=.17;if(s.whip&&t-s.t<wd){const k=1-(t-s.t)/wd;yaw=1.15*k*k;}
  if(i+1<SH.length&&SH[i+1].whip&&SH[i+1].t-t<wd){const k=1-(SH[i+1].t-t)/wd;yaw=-1.15*k*k;}
  const w=ss(t,0,1);p.x+=Math.sin(t*1.3)*.02*w;p.y+=Math.sin(t*1.7+1)*.016*w;
  for(const q of SH)if(q.sh){const u=t-q.sh;if(u>=0&&u<.9&&t>=q.t-.01&&t<(SH[SH.indexOf(q)+1]?.t??DUR)){const a=(q.sh===BOOM||q.sh===SKY||q.sh===CRAC?.24:.11)*Math.exp(-u*5)*Math.min(1,p.distanceTo(l)/4);l.x+=Math.sin(u*70)*a;l.y+=Math.cos(u*83)*a;}}
  if((t>24.9&&t<26.92)){l.x+=Math.sin(t*47)*.03;l.y+=Math.cos(t*53)*.03;}
  if(yaw){const d=l.clone().sub(p);d.applyAxisAngle(new T.Vector3(0,1,0),yaw);l=p.clone().add(d);}
  return{p,l,yaw,dof:s.dof||0};}
function setCam(t){const c=camAt(t);cam.position.copy(c.p);cam.lookAt(c.l);cam.updateMatrixWorld();return c;}
function skyTex(stops){const c=document.createElement('canvas');c.width=540;c.height=960;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,960);stops.forEach(([a,b])=>q.addColorStop(a,b));g.fillStyle=q;g.fillRect(0,0,540,960);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;}
let words,skyW,loopImg;
window.init=async()=>{
  for(const f of['Lilita','Marker','Brush'])await document.fonts.load('40px '+f,'AÑ');words=await(await fetch('words.json')).json();
  wm=new Image();wm.src='wmark.png';await wm.decode();
  gl=document.createElement('canvas');R=new T.WebGLRenderer({canvas:gl,antialias:true,alpha:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
  scene=new T.Scene();cam=new T.PerspectiveCamera(36,W/H,.1,90);
  sun=new T.DirectionalLight('#fff',2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:13,bottom:-9,near:1,far:50});sun.shadow.bias=-.0008;sun.shadow.normalBias=.03;scene.add(sun,sun.target);
  hemi=new T.HemisphereLight('#fff3e2','#d8c4b0',1.7);scene.add(hemi);PL=esquinaSet(scene);
  skyW=skyTex([[0,'#3b2f86'],[.3,'#8a4a9c'],[.55,'#f0705e'],[.8,'#ffb255'],[1,'#ffd98a']]);for(const k of['r60','r50','r40','r30','r20','r10'])ICON[k]=icon(k);
  out=document.createElement('canvas');out.width=W;out.height=H;o2=out.getContext('2d');return 1;};
const tmp=document.createElement('canvas');tmp.width=W/6;tmp.height=H/6;const tg=tmp.getContext('2d');
const ICON={};
function icon(k){const c=document.createElement('canvas');c.width=CW;c.height=CH;drawChar(c.getContext('2d'),k,{eyes:k==='r10'?'happy':'dot',mouth:'smile',brow:'up',blush:1},0);return c;}
function env(t){scene.background=skyW;const m=MINI(t),X=m?MXX:cam.position.x;
  sun.color.set('#ffd9a8');sun.intensity=2.1;hemi.color.set('#fff0ea');hemi.groundColor.set('#e0a0a8');hemi.intensity=1.75;sun.position.set(-6,m?14:10,9);sun.target.position.set(X,0,m?-2:-1);sun.position.add(sun.target.position);sun.target.updateMatrixWorld();}
function hideUnused(){for(const b of pool.values()){if(!b.used){b.mesh.visible=false;b.sh.visible=false;}b.used=0;}}
function draw3d(t,g){NOW=t;const c=setCam(t);acts(t);env(t);hideUnused();R.render(scene,cam);g.drawImage(gl,0,0);return{c};}
const proj=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H];};
// ---------- overlays
const txt=(g,s,x,y,sz,col,lw=.2,rot=0,sc=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);g.font=`${sz}px Lilita`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*lw;g.shadowColor='rgba(0,0,0,.45)';g.shadowOffsetY=sz*.05;g.shadowBlur=6;g.strokeText(s,0,0);g.shadowColor='transparent';g.fillStyle=col;g.fillText(s,0,0);g.restore();};
function rich(g,parts,x,y,sz,sc=1){g.save();g.translate(x,y);g.scale(sc,sc);g.font=`${sz}px Lilita`;const w=parts.map(p=>g.measureText(p[0]).width),W0=w.reduce((a,b)=>a+b,0);let X=-W0/2;const xs=w.map(v=>{const c=X+v/2;X+=v;return c;});g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*.22;parts.forEach((p,i)=>g.strokeText(p[0],xs[i],0));parts.forEach((p,i)=>{g.fillStyle=p[1];g.fillText(p[0],xs[i],0);});g.restore();}
const COLW={rosa:'#ff7ab8',maleta:'#ffd21f',joven:'#ff5a9e',creer:'#fff',detiene:'#ffd21f',vuelta:'#ffd21f',vueltas:'#ffd21f',viajas:'#4db4ff',atrás:'#ff3b30',menos:'#ff3b30',vienes:'#ff7ab8',ahorita:'#ff9a1f',cincuenta:'#ffd21f',cuarenta:'#ff9a1f',treinta:'#ff9a1f',veinte:'#ff3b30',niña:'#ff5a9e',perder:'#ff3b30',tarde:'#ff3b30',corre:'#ffd21f',él:'#ff9a1f',vida:'#ff7ab8',ahora:'#58d66b',derecho:'#58d66b',viajar:'#4db4ff',esperar:'#ff5a4d',ella:'#ff7ab8'};
const ftxt=(g,parts,y,sz,sc=1)=>{g.font=`${sz}px Lilita`;const w=parts.reduce((a,p)=>a+g.measureText(p[0]).width,0);rich(g,parts,W/2,y,Math.min(sz,sz*960/w),sc);};
function overlay(g,t){
  if(isFB(t)){g.save();g.globalCompositeOperation='saturation';g.globalAlpha=.35;g.fillStyle='#8a8494';g.fillRect(0,0,W,H);g.restore();const q=g.createRadialGradient(W/2,H*.45,H*.25,W/2,H*.45,H*.62);q.addColorStop(0,'rgba(255,230,190,0)');q.addColorStop(1,'rgba(255,225,190,.55)');g.fillStyle=q;g.fillRect(0,0,W,H);}
  const imp=(a,d,col)=>{const u=t-a;if(u<0||u>d)return;const r=rnd(Math.floor(u*FPS)+7);g.save();g.translate(W/2,H*.42);g.fillStyle=col;g.globalAlpha=1-u/d;for(let i=0;i<44;i++){const q=r()*6.283,w=.008+r()*.016,r0=560+r()*260;g.beginPath();g.moveTo(Math.cos(q)*r0,Math.sin(q)*r0);g.lineTo(Math.cos(q-w)*1500,Math.sin(q-w)*1500);g.lineTo(Math.cos(q+w)*1500,Math.sin(q+w)*1500);g.fill();}g.restore();};
  for(const[a]of POOF)imp(a+.02,.4,'#fff');imp(36.4,.6,'#fff');imp(26.24,.45,'#ff7ab8');imp(27.05,.7,'#ff3b30');imp(56.87,.45,'#ffe27a');
  const fl=(a,d,m)=>{const u=t-a;if(u>=0&&u<d){g.fillStyle=`rgba(255,245,225,${m*(1-u/d)})`;g.fillRect(0,0,W,H);}};for(const a of[12.23,13.86,44.52,48.35])fl(a,.18,.85);for(const[a]of POOF)fl(a,.12,.45);
  // years after each lap
  for(const[a,x,z,n]of POOF){const nx=n===20||n===60&&a<1?.95:n===30&&a<40?1.1:1.0;const d=a<1?1.4:a>53?.56:a===13.33?.52:a===22.8?.79:a===33.04?.57:nx;if(t<a||t>a+d)continue;if(a<1){if(t<1.77){const[X,Y]=proj(x,0,z);txt(g,'70',X-0,1560,0.01,'#fff');}}const k=pop(t,a+.03,.22);const X=a<1?250:540,Y=a<1?1480:470;txt(g,n+(a<1?' años':''),X,Y+ (a<1?0:0),a<1?110:270,a>53?'#58d66b':'#ffd21f',.18,-.04,k);if(a>1)txt(g,'AÑOS',X,Y+175,90,'#fff',.22,-.04,k);}
  // rule card over the miniature
  if(inR(t,13.86,15.93)){const a=pop(t,13.9),b=pop(t,14.62);if(a>0)txt(g,'1 VUELTA',W/2,380,170,'#ffd21f',.2,-.02,a);if(b>0)txt(g,'= 10 AÑOS MENOS',W/2,560,112,'#ff5a4d',.22,0,b);}
  if(inR(t,11.6,12.23)){txt(g,'¡VIAJAS!',W/2,400,190,'#4db4ff',.2,-.03,pop(t,11.65));}
  if(inR(t,6.0,7.4)){const[a,b]=proj(lp(1.25,2.45,(t-5.94)/1.46)+.1,1.95,1);txt(g,'?',a,Math.max(b,430),280,'#ffd21f',.14,.12+Math.sin(t*6)*.08,pop(t,6.0));}
  // what he imagines
  if(inR(t,24.8,27.91)){[[24.86,'r30',250,'30'],[25.6,'r20',540,'20'],[26.22,'r10',830,'10']].forEach(([a,k,x,n],i)=>{let e=pop(t,a);if(e<=0)return;const last=i===2,go=last?ss(t,27.0,27.7):0;const s=last&&t<27.03?1.12:1;g.save();g.translate(x,470);g.scale(e*s,e*s);g.beginPath();g.arc(0,0,138,0,7);g.fillStyle=last?'#ffe1ee':'#fff';g.fill();g.lineWidth=14;g.strokeStyle=INK;g.stroke();g.save();g.clip();const h=last?250:330;g.globalAlpha=1-go;g.drawImage(ICON[k],-h*CW/CH/2,-h*.5+6+(last?24:0),h*CW/CH,h);g.restore();if(go>.4)txt(g,'?',0,4,200,'#ff3b30',.14,0,pop(t,27.32));g.restore();txt(g,n,x,640,92,last?'#ff3b30':'#ffd21f',.24,0,e);});
    for(const[y,r]of[[735,17],[785,11]]){g.beginPath();g.arc(W/2,y,r,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=9;g.strokeStyle=INK;g.stroke();}}
  // the same question all her life
  if(inR(t,44.52,48.35))[[-1.75,44.6,.6],[-.9,45.72,.35],[-.05,46.55,.6],[.8,47.15,.35],[1.65,47.42,.6]].forEach(([x,a,z],i)=>{const e=pop(t,a+.08);if(e<=0)return;const[X,Y]=proj(x,1.86,z),d=cam.position.z-z,s=3.4/d*1.15;g.save();g.translate(X,Y-(i%2)*70*s);g.scale(e*s,e*s);g.beginPath();g.roundRect(-190,-75,380,140,60);g.moveTo(-20,60);g.lineTo(0,110);g.lineTo(40,60);g.fillStyle='#fff';g.strokeStyle=INK;g.lineWidth=14;g.stroke();g.fill();g.font='92px Lilita';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#e0457f';g.fillText('¿Vienes?',0,-2);g.restore();});
  if(inR(t,40.3,41.5)){g.fillStyle=`rgba(40,14,30,${.72*cl((t-40.3)/.12)})`;g.fillRect(0,0,W,H);maleta(g,t-40.3,t);}
  if(t>60&&t<LOOP+.6){const m=ss(t,60,60.3);const q=g.createLinearGradient(0,0,0,860);q.addColorStop(0,`rgba(40,14,60,${.75*m})`);q.addColorStop(.75,`rgba(40,14,60,${.5*m})`);q.addColorStop(1,'rgba(40,14,60,0)');g.fillStyle=q;g.fillRect(0,0,W,860);ftxt(g,[['¿Y tú qué harías?','#fff']],322,92,cl(pop(t,60.08),0,1.2));const a=pop(t,60.88),o=pop(t,61.2),b=pop(t,61.39);if(a>0)txt(g,'VIAJAR',W/2,446,130,'#4db4ff',.22,-.02,a);if(o>0)txt(g,'o',W/2,545,74,'#fff',.22,0,o);if(b>0)txt(g,'ESPERAR',W/2,646,130,'#ff5a4d',.22,.02,b);}
  const title=()=>{const q=g.createLinearGradient(0,0,0,760);q.addColorStop(0,'rgba(40,14,60,.75)');q.addColorStop(.7,'rgba(40,14,60,.5)');q.addColorStop(1,'rgba(40,14,60,0)');g.fillStyle=q;g.fillRect(0,0,W,760);ftxt(g,[['Y si una ','#fff'],['MALETA','#ffd21f']],352,140);ftxt(g,[['te quitara','#fff']],486,120);ftxt(g,[['diez años','#ff7ab8']],614,140);};
  const tq=t<1.77?1:0;if(tq>0)title();
  // loop: the suitcase opens as a window on the first frame
  if(t>=LOOP&&loopImg){const k=cl((t-LOOP)/(DUR-LOOP-1/FPS)),z=.05+3.3*Math.pow(k,2.2);const P=m=>{g.beginPath();const w=(420*z+m),h=(400*z+m);g.roundRect(-w,-h,2*w,2*h,Math.min(w,h)*.14);};
    g.save();g.translate(W/2,H*.48);g.rotate(Math.sin(t*9)*.07*(1-k));g.save();g.lineWidth=70*Math.min(1.6,z*2)+20;g.strokeStyle=INK;g.beginPath();g.roundRect(-130*z,-560*z,260*z,220*z,50*z);g.stroke();g.lineWidth=40*Math.min(1.6,z*2);g.strokeStyle='#5a2f1a';g.stroke();g.restore();
    P(78);g.fillStyle=INK;g.fill();P(62);g.fillStyle='#9a5a30';g.fill();P(16);g.fillStyle=INK;g.fill();P(0);g.clip();g.rotate(-Math.sin(t*9)*.07*(1-k));g.drawImage(loopImg,-W/2,-H*.48);g.translate(-W/2,-H*.48);title();g.restore();}
  g.globalAlpha=1;g.drawImage(wm,860,140);
  let i=-1;for(let k=0;k<words.length;k++)if(t>=words[k][1]-.02)i=k;
  if(i>=0&&t>.08&&!(t>DUR-.2)){const[w,a,b]=words[i];const nx=words[i+1]?words[i+1][1]:DUR;if(t<Math.max(b+.35,Math.min(nx,b+.4))||nx-b<.4){const key=w.toLowerCase().replace(/["¡!¿?…,.:]/g,'');const col=COLW[key]||'#fff';const loud=['JOVEN','ATRÁS','¡Cincuenta','¡Cuarenta','NIÑA','PERDER','¡Veinte','¡VEINTE','¡Treinta','CORRE','ÉL','VIDA','AHORA'].some(s=>w.includes(s));const u=t-a;const sc=lp(.8,1,back(cl((u+.03)/.13)));txt(g,w.replace(/"/g,''),W/2+(loud?Math.sin(t*80)*7*Math.exp(-u*2):0),1290,loud?146:100,col,.22,loud?Math.sin(t*60)*.025*Math.exp(-u*2):0,sc);}}
}
const sm=document.createElement('canvas');sm.width=W;sm.height=H;const sg=sm.getContext('2d');
const glow=(g,src)=>{tg.globalAlpha=1;tg.filter='blur(5px) brightness(1.02)';tg.drawImage(src,0,0,tmp.width,tmp.height);tg.filter='none';g.save();g.globalCompositeOperation='screen';g.globalAlpha=.13;g.drawImage(tmp,0,0,W,H);g.restore();};
window.frame=(i,q=.93)=>{const t=i/FPS,g=o2;g.globalAlpha=1;
  if(t>=LOOP&&!loopImg){draw3d(0,g);glow(g,out);loopImg=document.createElement('canvas');loopImg.width=W;loopImg.height=H;loopImg.getContext('2d').drawImage(out,0,0);}
  const I=draw3d(t,g);
  if(I.c.yaw){const a=camAt(t-.5/FPS).yaw,b=camAt(t+.5/FPS).yaw;let d=Math.min(700,Math.abs(b-a)*W/(2*Math.tan(18*Math.PI/180)*W/H)*.9);if(Math.abs(b-a)>1)d=700;for(let k=0;k<6;k++){d/=2;sg.globalAlpha=1;sg.drawImage(out,0,0);g.globalAlpha=.5;g.drawImage(sm,k%2?d:-d,0);g.globalAlpha=1;}}
  glow(g,out);overlay(g,t);return out.toDataURL('image/jpeg',q);};
