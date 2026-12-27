const V=a=>new T.Vector3(...a);
function shotCam(i,t){const s=SH[i],e=i+1<SH.length?SH[i+1].t:DUR;const st=Math.max(0,s.t);let k=s.hold?ss(t,st,s.hold):cl((t-st)/(e-st),0,1.15);const f=s.f||36;return[V(s.p).lerp(V(s.p2||s.p),k),V(s.l).lerp(V(s.l2||s.l),k),lp(f,s.f2||f,k)];}
function camAt(t){let i=0;while(i+1<SH.length&&t>=SH[i+1].t)i++;const s=SH[i];let[p,l,fv]=shotCam(i,t);let yaw=0;
  if(i>0&&!s.whip&&!s.cut){const k=(t-s.t)/(s.d||.35);if(k<1){const[q,m]=shotCam(i-1,t);const e=k*k*(3-2*k);p=q.lerp(p,e);l=m.lerp(l,e);}}
  const wd=.17;if(s.whip&&t-s.t<wd){const k=1-(t-s.t)/wd;yaw=1.15*k*k;}
  if(i+1<SH.length&&SH[i+1].whip&&SH[i+1].t-t<wd){const k=1-(SH[i+1].t-t)/wd;yaw=-1.15*k*k;}
  const w=ss(t,0,1)*(1-ss(t,71.2,71.6));p.x+=Math.sin(t*1.3)*.02*w;p.y+=Math.sin(t*1.7+1)*.016*w;
  for(const q of SH)if(q.sh){const u=t-q.sh;if(u>=0&&u<.9&&t>=q.t-.01&&t<(SH[SH.indexOf(q)+1]?.t??DUR)){const a=.11*Math.exp(-u*5)*Math.min(1,p.distanceTo(l)/4);l.x+=Math.sin(u*70)*a;l.y+=Math.cos(u*83)*a;}}
  
  if(yaw){const d=l.clone().sub(p);d.applyAxisAngle(new T.Vector3(0,1,0),yaw);l=p.clone().add(d);}
  return{p,l,yaw,f:fv};}
function setCam(t){const c=camAt(t);cam.fov=c.f;cam.updateProjectionMatrix();cam.position.copy(c.p);cam.lookAt(c.l);cam.updateMatrixWorld();return c;}
function skyTex(stops){const c=document.createElement('canvas');c.width=540;c.height=960;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,960);stops.forEach(([a,b])=>q.addColorStop(a,b));g.fillStyle=q;g.fillRect(0,0,540,960);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;}
let words,skyW,loopFull;
window.init=async()=>{
  await document.fonts.load('40px Lilita');words=await(await fetch('words.json')).json();
  wm=new Image();wm.src='wmark.png';await wm.decode();
  gl=document.createElement('canvas');R=new T.WebGLRenderer({canvas:gl,antialias:true,alpha:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
  scene=new T.Scene();cam=new T.PerspectiveCamera(36,W/H,.1,90);
  sun=new T.DirectionalLight('#fff',2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:13,bottom:-9,near:1,far:50});sun.shadow.bias=-.0008;sun.shadow.normalBias=.03;scene.add(sun,sun.target);
  hemi=new T.HemisphereLight('#fff3e2','#d8c4b0',1.7);scene.add(hemi);await loadSculta(...GLB);await loadKit(...KITS);PL=esquinaSet(scene);
  skyW={d:skyTex([[0,'#2f8fe6'],[.45,'#7cc8f6'],[.75,'#cfeefb'],[1,'#fff0cf']]),r:skyTex([[0,'#4a5878'],[.5,'#7688a8'],[1,'#a9b8cc']]),m:skyTex([[0,'#4db8f0'],[.5,'#a5e0fa'],[1,'#ffe6b0']])};
  out=document.createElement('canvas');out.width=W;out.height=H;o2=out.getContext('2d');return 1;};
const tmp=document.createElement('canvas');tmp.width=W/6;tmp.height=H/6;const tg=tmp.getContext('2d');
const LUZ={d:['#fff0c8',2.5,'#fff3e2','#d8c4b0',1.75],r:['#b8c8ea',1.25,'#c4d2ee','#7f86a0',1.6],m:['#ffe2ac',2.55,'#fff0dc','#e8cfa8',1.75]};
function env(t){const k=ST.sky,L=LUZ[k];scene.background=skyW[k];const X=cam.position.x;sun.color.set(L[0]);sun.intensity=L[1];hemi.color.set(L[2]);hemi.groundColor.set(L[3]);hemi.intensity=L[4];sun.position.set(X-5,12,9);sun.target.position.set(X,0,-.5);sun.target.updateMatrixWorld();}
function hideUnused(){for(const b of pool.values()){if(!b.used){b.mesh.visible=false;b.sh.visible=false;}b.used=0;}}
function draw3d(t,g){NOW=t;const c=setCam(t);if(OPT.mov)past(t);acts(t);env(t);hideUnused();paint(c);g.drawImage(gl,0,0);return{c};}
const proj=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H];};
// ---------- overlays
const fit=(g,s,sz,max=960)=>{g.font=`${sz}px Lilita`;return Math.min(sz,sz*max/g.measureText(s).width);}; // big text for TV, never wider than the frame
const txt=(g,s,x,y,sz,col,lw=.2,rot=0,sc=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);g.font=`${sz}px Lilita`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*lw;g.shadowColor='rgba(0,0,0,.45)';g.shadowOffsetY=sz*.05;g.shadowBlur=6;g.strokeText(s,0,0);g.shadowColor='transparent';g.fillStyle=col;g.fillText(s,0,0);g.restore();};
function rich(g,parts,x,y,sz,sc=1){g.save();g.translate(x,y);g.scale(sc,sc);g.font=`${sz}px Lilita`;const w=parts.map(p=>g.measureText(p[0]).width),W0=w.reduce((a,b)=>a+b,0);let X=-W0/2;const xs=w.map(v=>{const c=X+v/2;X+=v;return c;});g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*.22;parts.forEach((p,i)=>g.strokeText(p[0],xs[i],0));parts.forEach((p,i)=>{g.fillStyle=p[1];g.fillText(p[0],xs[i],0);});g.restore();}
const COLW={sol:'#ffe04a',paraguas:'#ff5a4d',perrito:'#ffb45a',bebé:'#ff9ac0',más:'#ffd21f',necesita:'#ffd21f',lluvia:'#7fd0ff',llovía:'#7fd0ff',llueve:'#7fd0ff',protege:'#ffd21f',arriba:'#ffd21f',enorme:'#ff9a3e',lona:'#7fb8ff',cruje:'#ff9a3e',caer:'#ff3b30',debajo:'#ff9a3e',empuja:'#ffd21f',semáforo:'#ffc02a',luz:'#ff5a4d',último:'#ffd21f',nadie:'#9be0ff',gota:'#7fd0ff',mojada:'#5fd0ff',nunca:'#ffd21f',está:'#5cf08a',puerta:'#ffb45a',verde:'#3cff74',ella:'#ffd21f',solo:'#ffd21f'};
const ftxt=(g,parts,y,sz,sc=1)=>{g.font=`${sz}px Lilita`;const w=parts.reduce((a,p)=>a+g.measureText(p[0]).width,0);rich(g,parts,W/2,y,Math.min(sz,sz*960/w),sc);};


const dim=(g,a,c='20,8,44')=>{if(a>0){g.fillStyle=`rgba(${c},${a})`;g.fillRect(0,0,W,H);}};

const chip=(g,s,x,y,e,c='#fff',bg='#8f2230',sz=92,rot=0)=>{if(e<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(e,e);g.font=`${sz}px Lilita`;const w=g.measureText(s).width+sz*.7,h=sz*1.45;g.beginPath();g.roundRect(-w/2,-h/2,w,h,h*.3);g.fillStyle=bg;g.fill();g.lineWidth=13;g.strokeStyle=INK;g.stroke();g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,sz*.06);g.restore();};
const arrow=(g,x,y,L,rot,c,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.lineCap=g.lineJoin='round';for(const[w,q]of[[84,INK],[50,c]]){g.lineWidth=w;g.strokeStyle=q;g.beginPath();g.moveTo(0,-L/2);g.lineTo(0,L/2-6);g.moveTo(-78,L/2-84);g.lineTo(0,L/2);g.lineTo(78,L/2-84);g.stroke();}g.restore();};
const marco=(g,s)=>{g.save();g.globalCompositeOperation='saturation';g.globalAlpha=.4;g.fillStyle='#7f8794';g.fillRect(0,0,W,H);g.restore();g.lineWidth=26;g.strokeStyle='rgba(235,246,255,.95)';g.strokeRect(13,13,W-26,H-26);chip(g,s,330,330,1,'#fff','#2f5fa8',74,-.04);};
function overlay(g,t){
  const imp=(a,d,col)=>{const u=t-a;if(u<0||u>d)return;const r=rnd(Math.floor(u*FPS)+7);g.save();g.translate(W/2,H*.42);g.fillStyle=col;g.globalAlpha=1-u/d;for(let i=0;i<44;i++){const q=r()*6.283,w=.008+r()*.016,r0=560+r()*260;g.beginPath();g.moveTo(Math.cos(q)*r0,Math.sin(q)*r0);g.lineTo(Math.cos(q-w)*1500,Math.sin(q-w)*1500);g.lineTo(Math.cos(q+w)*1500,Math.sin(q+w)*1500);g.fill();}g.restore();};
  const fl=(a,d,m)=>{const u=t-a;if(u>=0&&u<d){g.fillStyle=`rgba(255,250,235,${m*(1-u/d)})`;g.fillRect(0,0,W,H);}};
  if(inR(t,7.09,22.6))chip(g,'ESTA MAÑANA',330,330,t<7.5?0:t<8.1?pop(t,7.5):t<9.6?1:t<9.8?1-(t-9.6)/.2:0,'#fff','#2f5fa8',74,-.04);
  if(inR(t,53.1,54.42)&&t>53.35)marco(g,'ESTA MAÑANA');
  if(inR(t,24.75,25.74)){const[a,b]=proj(-.35,2.55,1.5);txt(g,'?',a,b,300,'#ffd21f',.2,.1+Math.sin(t*8)*.06,pop(t,24.75));}
  if(inR(t,33.6,35.05)){const[a,b]=proj(0,.62,.3);arrow(g,a,b-90+Math.sin(t*12)*22,190,0,'#ff3b30',pop(t,33.6)*.85);}
  if(inR(t,41.1,41.86)){const[a,b]=proj(0,4.944,.35);const u=(t-41.1)/.7;g.save();g.globalAlpha=1-u;g.lineWidth=26*(1-u)+4;g.strokeStyle='#ff6a5a';g.beginPath();g.arc(a,b,90+u*330,0,7);g.stroke();g.restore();}
  if(inR(t,61.5,62.22)){const[a,b]=proj(0,4.128,.35);const u=(t-61.5)/.72;g.save();g.globalAlpha=1-u;g.lineWidth=26*(1-u)+4;g.strokeStyle='#5cff8a';g.beginPath();g.arc(a,b,90+u*330,0,7);g.stroke();g.restore();}
  if(inR(t,49.0,51.02)){const[a,b]=proj(1.5,1.1,.5),[,b2]=proj(1.5,.03,.6);for(let i=0;i<4;i++){const q=((t-49)*1.0+i*.25)%1,x=a+[-46,40,-30,54][i],y=lp(b,b2,q*q);if(t-49<i*.25)continue;g.save();g.translate(x,y);g.scale(.8,.8);g.beginPath();g.moveTo(0,-26);g.bezierCurveTo(22,4,16,22,0,22);g.bezierCurveTo(-16,22,-22,4,0,-26);g.fillStyle='#6cc7ff';g.fill();g.lineWidth=7;g.strokeStyle=INK;g.stroke();g.restore();}}
  if(inR(t,46.7,47.42)){chip(g,'ÚLTIMO DÍA',W/2,470,pop(t,46.7),'#2b1d1a','#ffe04a',104,-.03);}
  imp(.04,.35,'#fff');imp(9.12,.4,'#fff');imp(31.98,.5,'#ff7a5a');imp(36.2,.35,'#ffd23e');imp(61.5,.4,'#8affb0');imp(65.88,.45,'#ffd23e');
  for(const a of[22.6,41.86,57.38,58.18,58.92,54.42,59.66,LOOP])fl(a,.16,.7);
  // personal question, then the line that asks to send it
  if(inR(t,66.88,LOOP)){const m=ss(t,66.88,67.05)*(1-ss(t,LOOP-.12,LOOP));g.save();g.globalAlpha=m;const q=g.createLinearGradient(0,0,0,980);q.addColorStop(0,'rgba(10,20,60,.82)');q.addColorStop(.75,'rgba(10,20,60,.5)');q.addColorStop(1,'rgba(10,20,60,0)');g.fillStyle=q;g.fillRect(0,0,W,980);
    if(t<69.27){const a=cl(pop(t,66.92),0,1.1),b=cl(pop(t,67.72),0,1.1),c=cl(pop(t,68.5),0,1.1);if(a>0)ftxt(g,[['¿A quién deberías','#fff']],345,116,a);if(b>0)ftxt(g,[['preguntarle hoy','#fff']],480,116,b);if(c>0)ftxt(g,[['CÓMO ESTÁ?','#5cf08a']],650,168,c);}
    else{const a=cl(pop(t,69.3),0,1.1),b=cl(pop(t,69.95),0,1.1),c=cl(pop(t,70.6),0,1.1);if(a>0)ftxt(g,[['Mándaselo a','#fff']],345,128,a);if(b>0)ftxt(g,[['quien siempre','#fff']],485,128,b);if(c>0)ftxt(g,[['TE HACE REÍR','#ffd21f']],650,156,c);}g.restore();}
  const title=()=>{const q=g.createLinearGradient(0,0,0,800);q.addColorStop(0,'rgba(10,20,60,.82)');q.addColorStop(.7,'rgba(10,20,60,.45)');q.addColorStop(1,'rgba(10,20,60,0)');g.fillStyle=q;g.fillRect(0,0,W,800);ftxt(g,[['Y quién necesita un','#fff']],318,104);ftxt(g,[['PARAGUAS','#ffd21f']],470,200);ftxt(g,[['en pleno sol','#fff']],612,112);};
  const ta=t<2?1-ss(t,1.45,1.6):ss(t,71.75,72.05);if(ta>0){g.save();g.globalAlpha=ta;title();g.restore();}
  g.globalAlpha=1;g.drawImage(wm,860,140);
  let i=-1;for(let k=0;k<words.length;k++)if(t>=words[k][1]-.02)i=k;
  if(i>=0&&t>.08&&!inR(t,66.88,LOOP)&&!(t>DUR-.2)){const[w,a,b]=words[i];const nx=words[i+1]?words[i+1][1]:DUR;if(t<Math.max(b+.35,Math.min(nx,b+.4))||nx-b<.4){const key=w.toLowerCase().replace(/["¡!¿?…,.:]/g,'');const col=COLW[key]||'#fff';const loud=/^["¡¿]*([A-ZÁÉÍÓÚÑ]{2,}|20\d\d)/.test(w);const u=t-a;const sc=lp(.8,1,back(cl((u+.03)/.13)));txt(g,w.replace(/"/g,''),W/2+(loud?Math.sin(t*80)*7*Math.exp(-u*2):0),capY(t),fit(g,w.replace(/"/g,''),loud?170:124),col,.22,loud?Math.sin(t*60)*.025*Math.exp(-u*2):0,sc);}}
}
const capY=t=>t>LOOP||t<1.6?1690:inR(t,1.6,3.07)||inR(t,15.6,17.88)||inR(t,62.22,63.27)?1640:inR(t,43.6,45.98)?1750:inR(t,59.66,62.22)?1130:1500;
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
