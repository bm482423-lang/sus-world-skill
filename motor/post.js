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
  await document.fonts.load('40px Lilita');words=await(await fetch('words.json')).json();
  wm=new Image();wm.src='wmark.png';await wm.decode();
  gl=document.createElement('canvas');R=new T.WebGLRenderer({canvas:gl,antialias:true,alpha:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
  scene=new T.Scene();cam=new T.PerspectiveCamera(36,W/H,.1,90);
  sun=new T.DirectionalLight('#fff',2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:13,bottom:-9,near:1,far:50});sun.shadow.bias=-.0008;sun.shadow.normalBias=.03;scene.add(sun,sun.target);
  hemi=new T.HemisphereLight('#fff3e2','#d8c4b0',1.7);scene.add(hemi);await loadSculta(...GLB);await loadKit(...KITS);PL=mirrorSet(scene);
  skyW=skyTex([[0,'#3f9be8'],[.45,'#8fd0f5'],[.75,'#d9f0fb'],[1,'#fff0cf']]);
  out=document.createElement('canvas');out.width=W;out.height=H;o2=out.getContext('2d');return 1;};
const tmp=document.createElement('canvas');tmp.width=W/6;tmp.height=H/6;const tg=tmp.getContext('2d');
function env(t){scene.background=skyW;const back=cam.getWorldDirection(new T.Vector3()).z>0;const d=calm(t)?0:ss(t,SKY,26)*(cam.position.z>-.3?1:0);
  sun.color.set('#ffe6b8').lerp(new T.Color('#b79aff'),d*.7);sun.intensity=lp(2.4,1.7,d);hemi.color.set('#fff3e2').lerp(new T.Color('#b9a6ff'),d*.6);hemi.intensity=lp(1.75,1.5,d);
  const s=back?-1:1;sun.position.set(6*s,11,8*s);sun.target.position.set(0,0,(cam.position.z>0?2.5:-4)*(back&&cam.position.z>-.3?1.8:1));sun.position.add(sun.target.position);sun.target.updateMatrixWorld();}
function hideUnused(){for(const b of pool.values()){if(!b.used){b.mesh.visible=false;b.sh.visible=false;}b.used=0;}}
function draw3d(t,g){NOW=t;const c=setCam(t);if(OPT.mov)past(t);acts(t);env(t);hideUnused();paint(c);g.drawImage(gl,0,0);return{c};}
const proj=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H];};
// ---------- overlays
const fit=(g,s,sz,max=960)=>{g.font=`${sz}px Lilita`;return Math.min(sz,sz*max/g.measureText(s).width);}; // big text for TV, never wider than the frame
const txt=(g,s,x,y,sz,col,lw=.2,rot=0,sc=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);g.font=`${sz}px Lilita`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*lw;g.shadowColor='rgba(0,0,0,.45)';g.shadowOffsetY=sz*.05;g.shadowBlur=6;g.strokeText(s,0,0);g.shadowColor='transparent';g.fillStyle=col;g.fillText(s,0,0);g.restore();};
function rich(g,parts,x,y,sz,sc=1){g.save();g.translate(x,y);g.scale(sc,sc);g.font=`${sz}px Lilita`;const w=parts.map(p=>g.measureText(p[0]).width),W0=w.reduce((a,b)=>a+b,0);let X=-W0/2;const xs=w.map(v=>{const c=X+v/2;X+=v;return c;});g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*.22;parts.forEach((p,i)=>g.strokeText(p[0],xs[i],0));parts.forEach((p,i)=>{g.fillStyle=p[1];g.fillText(p[0],xs[i],0);});g.restore();}
const COLW={grita:'#ff3b30',vidrio:'#7fd0ff',nacho:'#ffd21f',espejo:'#7fd0ff',aparece:'#ff3b30',bola:'#ffd21f',demolición:'#ffd21f',nada:'#ffd21f',crac:'#ff3b30',cielo:'#7fd0ff',sacarlos:'#58d66b',hueco:'#ffd21f',mano:'#ffd21f',rápido:'#ff3b30',uno:'#ff3b30',pedazos:'#ff3b30',empuja:'#ffd21f',letreros:'#ffd21f',bien:'#58d66b',revés:'#ff3b30',reloj:'#ffd21f',camiseta:'#ffd21f',todo:'#ff3b30',reflejo:'#c79bff',él:'#ff3b30',año:'#ffd21f',último:'#ffd21f',juntos:'#58d66b',abraza:'#58d66b',estalla:'#ff3b30',salvarlo:'#4db4ff',salvarte:'#ff3b30'};
const ftxt=(g,parts,y,sz,sc=1)=>{g.font=`${sz}px Lilita`;const w=parts.reduce((a,p)=>a+g.measureText(p[0]).width,0);rich(g,parts,W/2,y,Math.min(sz,sz*960/w),sc);};
function overlay(g,t){
  if(isAgo(t)){g.save();g.globalCompositeOperation='saturation';g.globalAlpha=.62;g.fillStyle='#7f8794';g.fillRect(0,0,W,H);g.restore();g.fillStyle='rgba(60,80,150,.16)';g.fillRect(0,0,W,H);}
  if(isFB2(t)){g.save();g.globalCompositeOperation='soft-light';g.globalAlpha=.35;g.fillStyle='#ffb347';g.fillRect(0,0,W,H);g.restore();const q=g.createRadialGradient(W/2,H*.45,H*.25,W/2,H*.45,H*.62);q.addColorStop(0,'rgba(255,240,200,0)');q.addColorStop(1,'rgba(255,238,200,.38)');g.fillStyle=q;g.fillRect(0,0,W,H);}
  const dk=ss(t,38.3,39.2)*(1-ss(t,40.45,40.6))*.55+ss(t,8.5,9.4)*(1-ss(t,12.3,12.5))*.3;if(dk>.01){const q=g.createRadialGradient(W/2,H*.44,H*.16,W/2,H*.44,H*.62);q.addColorStop(0,'rgba(8,8,40,0)');q.addColorStop(1,`rgba(8,8,40,${dk})`);g.fillStyle=q;g.fillRect(0,0,W,H);}
  const imp=(a,d,col)=>{const u=t-a;if(u<0||u>d)return;const r=rnd(Math.floor(u*FPS)+7);g.save();g.translate(W/2,H*.42);g.fillStyle=col;g.globalAlpha=1-u/d;for(let i=0;i<44;i++){const q=r()*6.283,w=.008+r()*.016,r0=560+r()*260;g.beginPath();g.moveTo(Math.cos(q)*r0,Math.sin(q)*r0);g.lineTo(Math.cos(q-w)*1500,Math.sin(q-w)*1500);g.lineTo(Math.cos(q+w)*1500,Math.sin(q+w)*1500);g.fill();}g.restore();};
  imp(1.6,.8,'#ff3b30');imp(CRAC,.6,'#fff');imp(HOLE,.4,'#fff');imp(PUSH,.55,'#fff');imp(39.76,.75,'#fff');imp(BOOM,.6,'#fff');
  const fl=(a,d,m)=>{const u=t-a;if(u>=0&&u<d){g.fillStyle=`rgba(255,255,255,${m*(1-u/d)})`;g.fillRect(0,0,W,H);}};fl(CRAC,.16,.8);fl(SKY,.22,.85);fl(HOLE,.12,.6);fl(PUSH+.5,.3,.7);for(const a of[FB[0],35.62,36.42,37.36,FB2[0]])fl(a,.16,.85);fl(39.76,.14,.6);fl(BOOM,.24,.95);
  if(t>7.1&&t<8.42){const[a,b]=proj(.42,1.42,-.4);const k=pop(t,7.12);txt(g,'?',a,b,300,'#ff3b30',.13,Math.sin(t*6)*.08,k);}
  if(t>51.42&&t<LOOP-.02){ftxt(g,[['¿Tú qué harías?','#fff']],322,92,cl(pop(t,51.45),0,1.2));const a=pop(t,52.4),o=pop(t,53.12),b=pop(t,53.22);if(a>0)txt(g,'SALVARLO',W/2,446,116,'#4db4ff',.22,-.02,a);if(o>0)txt(g,'o',W/2,540,74,'#fff',.22,0,o);if(b>0)txt(g,'SALVARTE',W/2,636,116,'#ff3b30',.22,.02,b);}
  // last piece of the mirror: frame 0 lives inside it, and it grows until it is the first frame again
  if(t>=LOOP+.1){const k=cl((t-LOOP-.1)/(DUR-LOOP-.1-1/FPS));const e=(k<.9?.15*Math.pow(1/.15,Math.pow(k/.9,1.15)):lp(1,2.3,(k-.9)/.1))*back(cl(k*7)),c=Math.min(1,e*1.0),m=ss(k,.12,.9),cx=lp(590,W/2,m),cy=lp(980,H/2,m),rot=lp(-.5,0,m);
    const P=new Path2D();[[-.62,-.50],[-.02,-.97],[.62,-.72],[.96,-.06],[.60,.62],[-.10,.97],[-.93,.42]].forEach(([x,y],i)=>P[i?'lineTo':'moveTo'](x*W/2*e,y*H/2*e));P.closePath();
    g.save();g.translate(cx,cy);g.rotate(rot);g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=30;g.shadowOffsetY=18;g.fillStyle='#bfe8ff';g.fill(P);g.restore();g.save();g.clip(P);g.drawImage(loopImg,-W/2*c,-H/2*c,W*c,H*c);const s=1-ss(k,.5,.9);if(s>0){g.fillStyle=`rgba(210,240,255,${.2*s})`;g.fillRect(-W,-H,W*2,H*2);g.fillStyle=`rgba(255,255,255,${.35*s})`;g.beginPath();g.moveTo(e*60,-H*e);g.lineTo(e*300,-H*e);g.lineTo(-e*180,H*e);g.lineTo(-e*420,H*e);g.fill();}g.restore();
    g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=22;g.stroke(P);g.strokeStyle='#eafaff';g.lineWidth=8;g.stroke(P);g.restore();}
  const tq=t<2.3?1-ss(t,2.1,2.3):ss(t,DUR-.17,DUR-.04);if(tq>0){g.globalAlpha=tq;ftxt(g,[['Y quién está','#fff']],312,112);ftxt(g,[['detrás del ','#fff'],['ESPEJO','#ffd21f']],430,112);g.globalAlpha=1;}
  g.globalAlpha=1;g.drawImage(wm,860,140);
  let i=-1;for(let k=0;k<words.length;k++)if(t>=words[k][1]-.02)i=k;
  if(i>=0){const[w,a,b]=words[i];const nx=words[i+1]?words[i+1][1]:DUR;if(t<Math.max(b+.35,Math.min(nx,b+.4))||nx-b<.4){const key=w.toLowerCase().replace(/["¡!¿?…,.:]/g,'');const col=COLW[key]||'#fff';const loud=['GRITA','CRAC','CIELO','ÉL.','UNO!'].some(s=>w.includes(s));const u=t-a;const sc=lp(.8,1,back(cl((u+.03)/.13)));txt(g,w.replace(/"/g,''),W/2+(loud?Math.sin(t*80)*7*Math.exp(-u*2):0),1290,fit(g,w.replace(/"/g,''),loud?170:124),col,.22,loud?Math.sin(t*60)*.025*Math.exp(-u*2):0,sc);}}
}
const sm=document.createElement('canvas');sm.width=W;sm.height=H;const sg=sm.getContext('2d');
const glow=(g,src)=>{tg.globalAlpha=1;tg.filter='blur(5px) brightness(1.02)';tg.drawImage(src,0,0,tmp.width,tmp.height);tg.filter='none';g.save();g.globalCompositeOperation='screen';g.globalAlpha=.13;g.drawImage(tmp,0,0,W,H);g.restore();};
// transition into the shot that starts at s.t: from the last picture of the shot before
let PASO;const PREV={};const pasoAt=t=>{for(const s of SH)if(s.tr&&t>=s.t-1e-6&&t<s.t+(s.td||.7))return{s,k:cl((t-s.t+1/FPS)/(s.td||.7))};};
window.frame=(i,q=.93,opt)=>{if(opt)Object.assign(OPT,opt);const t=i/FPS,g=o2;g.globalAlpha=1;
  if(t>=LOOP&&!loopImg){draw3d(0,g);glow(g,out);loopImg=document.createElement('canvas');loopImg.width=W;loopImg.height=H;loopImg.getContext('2d').drawImage(out,0,0);}
  const P=pasoAt(t);if(P&&PREV.s!==P.s){draw3d(P.s.t-1/FPS,g);PREV.s=P.s;PREV.c??=document.createElement('canvas');PREV.c.width=W;PREV.c.height=H;PREV.c.getContext('2d').drawImage(out,0,0);}
  const I=draw3d(t,g);if(P){PASO??=makePasos(R,W,H);PASO(P.s.tr,P.k,PREV.c,out);g.drawImage(gl,0,0);}
  if(I.c.yaw){const a=camAt(t-.5/FPS).yaw,b=camAt(t+.5/FPS).yaw;let d=Math.min(700,Math.abs(b-a)*W/(2*Math.tan(18*Math.PI/180)*W/H)*.9);if(Math.abs(b-a)>1)d=700;for(let k=0;k<6;k++){d/=2;sg.globalAlpha=1;sg.drawImage(out,0,0);g.globalAlpha=.5;g.drawImage(sm,k%2?d:-d,0);g.globalAlpha=1;}}
  glow(g,out);overlay(g,t);return out.toDataURL('image/jpeg',q);};
