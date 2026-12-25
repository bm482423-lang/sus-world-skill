const V=a=>new T.Vector3(...a);
function shotCam(i,t){const s=SH[i],e=i+1<SH.length?SH[i+1].t:DUR;const st=Math.max(0,s.t);let k=s.hold?ss(t,st,s.hold):cl((t-st)/(e-st),0,1.15);const f=s.f||36;return[V(s.p).lerp(V(s.p2||s.p),k),V(s.l).lerp(V(s.l2||s.l),k),lp(f,s.f2||f,k)];}
function camAt(t){let i=0;while(i+1<SH.length&&t>=SH[i+1].t)i++;const s=SH[i];let[p,l,fv]=shotCam(i,t);let yaw=0;
  if(i>0&&!s.whip&&!s.cut){const k=(t-s.t)/(s.d||.35);if(k<1){const[q,m]=shotCam(i-1,t);const e=k*k*(3-2*k);p=q.lerp(p,e);l=m.lerp(l,e);}}
  const wd=.17;if(s.whip&&t-s.t<wd){const k=1-(t-s.t)/wd;yaw=1.15*k*k;}
  if(i+1<SH.length&&SH[i+1].whip&&SH[i+1].t-t<wd){const k=1-(SH[i+1].t-t)/wd;yaw=-1.15*k*k;}
  const w=ss(t,0,1)*(1-ss(t,63.9,64.4));p.x+=Math.sin(t*1.3)*.02*w;p.y+=Math.sin(t*1.7+1)*.016*w;
  for(const q of SH)if(q.sh){const u=t-q.sh;if(u>=0&&u<.9&&t>=q.t-.01&&t<(SH[SH.indexOf(q)+1]?.t??DUR)){const a=.11*Math.exp(-u*5)*Math.min(1,p.distanceTo(l)/4);l.x+=Math.sin(u*70)*a;l.y+=Math.cos(u*83)*a;}}
  
  if(yaw){const d=l.clone().sub(p);d.applyAxisAngle(new T.Vector3(0,1,0),yaw);l=p.clone().add(d);}
  return{p,l,yaw,f:fv};}
function setCam(t){const c=camAt(t);cam.fov=c.f;cam.updateProjectionMatrix();cam.position.copy(c.p);cam.lookAt(c.l);cam.updateMatrixWorld();return c;}
function skyTex(stops){const c=document.createElement('canvas');c.width=540;c.height=960;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,960);stops.forEach(([a,b])=>q.addColorStop(a,b));g.fillStyle=q;g.fillRect(0,0,540,960);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;}
let words,skyW,skyG,skyF,loopImg;
window.init=async()=>{
  for(const f of['Lilita','Marker','Brush'])await document.fonts.load('40px '+f,'AÑ');words=await(await fetch('words.json')).json();
  wm=new Image();wm.src='wmark.png';await wm.decode();
  gl=document.createElement('canvas');R=new T.WebGLRenderer({canvas:gl,antialias:true,alpha:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
  scene=new T.Scene();cam=new T.PerspectiveCamera(36,W/H,.1,90);
  sun=new T.DirectionalLight('#fff',2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:13,bottom:-9,near:1,far:50});sun.shadow.bias=-.0008;sun.shadow.normalBias=.03;scene.add(sun,sun.target);
  hemi=new T.HemisphereLight('#fff3e2','#d8c4b0',1.7);scene.add(hemi);PL=panSet(scene);
  skyW=skyTex([[0,'#1f3f8f'],[.3,'#3f78c0'],[.52,'#f0a0a8'],[.7,'#ffc58a'],[1,'#ffe0a8']]);skyG=skyTex([[0,'#050a24'],[.45,'#12265a'],[.75,'#1f5a86'],[1,'#3fa0a8']]);skyF=skyTex([[0,'#6a4a90'],[.5,'#e58aa0'],[1,'#ffe0a8']]);out=document.createElement('canvas');out.width=W;out.height=H;o2=out.getContext('2d');return 1;};
const tmp=document.createElement('canvas');tmp.width=W/6;tmp.height=H/6;const tg=tmp.getContext('2d');
const ICON={};
function icon(k,p){const c=document.createElement('canvas');c.width=CW;c.height=CH;drawChar(c.getContext('2d'),k,p,.31);return c;}
function env(t){const G=ST.gh;scene.background=G?skyG:inR(t,27.7,34.13)||inR(t,44.45,48.7)?skyF:skyW;const X=cam.position.x;
  sun.color.set(G?'#8fb4ff':'#ffe2bd');sun.intensity=G?.75:2.0;hemi.color.set(G?'#5f7fe0':'#ffeef2');hemi.groundColor.set(G?'#1a2a60':'#c99a90');hemi.intensity=G?.95:1.65;sun.position.set(X-4.5,10,9);sun.target.position.set(X,0,0);sun.target.updateMatrixWorld();}
function hideUnused(){for(const b of pool.values()){if(!b.used){b.mesh.visible=false;b.sh.visible=false;}b.used=0;}}
function draw3d(T0_,g){const t=remap(T0_);NOW=t;const c=setCam(t);acts(t);env(t);hideUnused();R.render(scene,cam);g.drawImage(gl,0,0);return{c};}
const proj=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H];};
// ---------- overlays
const txt=(g,s,x,y,sz,col,lw=.2,rot=0,sc=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);g.font=`${sz}px Lilita`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*lw;g.shadowColor='rgba(0,0,0,.45)';g.shadowOffsetY=sz*.05;g.shadowBlur=6;g.strokeText(s,0,0);g.shadowColor='transparent';g.fillStyle=col;g.fillText(s,0,0);g.restore();};
function rich(g,parts,x,y,sz,sc=1){g.save();g.translate(x,y);g.scale(sc,sc);g.font=`${sz}px Lilita`;const w=parts.map(p=>g.measureText(p[0]).width),W0=w.reduce((a,b)=>a+b,0);let X=-W0/2;const xs=w.map(v=>{const c=X+v/2;X+=v;return c;});g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*.22;parts.forEach((p,i)=>g.strokeText(p[0],xs[i],0));parts.forEach((p,i)=>{g.fillStyle=p[1];g.fillText(p[0],xs[i],0);});g.restore();}
const COLW={muñequito:'#ffd21f',desaparece:'#9be0ff',nada:'#9be0ff',dámelo:'#ffd21f',vuelve:'#5cf08a',pálido:'#9be0ff',rosca:'#ffb35a',reciba:'#5cf08a',sola:'#ff5a4d',pasado:'#ffd21f',año:'#ffd21f',desaparecido:'#9be0ff',cerezas:'#ff4a66',lu:'#ffd21f',verla:'#9be0ff',también:'#9be0ff',gritándoles:'#ff5a4d',ayuda:'#ff5a4d',tamales:'#ffd65a',dinero:'#5cf08a',pena:'#ff8ac0',tomi:'#5cf08a',todos:'#5cf08a',desaparecer:'#9be0ff',quedarte:'#5cf08a'};
const ftxt=(g,parts,y,sz,sc=1)=>{g.font=`${sz}px Lilita`;const w=parts.reduce((a,p)=>a+g.measureText(p[0]).width,0);rich(g,parts,W/2,y,Math.min(sz,sz*960/w),sc);};


const crossX=(g,x,y,r,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.lineCap='round';for(const[w,c]of[[r*.62,INK],[r*.36,'#ff3b30']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(-r,-r);g.lineTo(r,r);g.moveTo(r,-r);g.lineTo(-r,r);g.stroke();}g.restore();};
const tick=(g,x,y,r,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.lineCap=g.lineJoin='round';for(const[w,c]of[[r*.62,INK],[r*.36,'#58d66b']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(-r,0);g.lineTo(-r*.25,r*.75);g.lineTo(r*1.1,-r*.8);g.stroke();}g.restore();};
const ring=(g,x,y,rx,ry,k,c='#ffd21f',lw=20)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);for(const[w,q]of[[lw*1.7,INK],[lw,c]]){g.lineWidth=w;g.strokeStyle=q;g.beginPath();g.ellipse(0,0,rx,ry,0,0,7);g.stroke();}g.restore();};
const dim=(g,a,c='20,8,44')=>{if(a>0){g.fillStyle=`rgba(${c},${a})`;g.fillRect(0,0,W,H);}};

const chip=(g,s,x,y,e,c='#fff',bg='#8f2230',sz=92,rot=0)=>{if(e<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(e,e);g.font=`${sz}px Lilita`;const w=g.measureText(s).width+sz*.7,h=sz*1.45;g.beginPath();g.roundRect(-w/2,-h/2,w,h,h*.3);g.fillStyle=bg;g.fill();g.lineWidth=13;g.strokeStyle=INK;g.stroke();g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,sz*.06);g.restore();};
const arrow=(g,x,y,L,rot,c,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.lineCap=g.lineJoin='round';for(const[w,q]of[[84,INK],[50,c]]){g.lineWidth=w;g.strokeStyle=q;g.beginPath();g.moveTo(0,-L/2);g.lineTo(0,L/2-6);g.moveTo(-78,L/2-84);g.lineTo(0,L/2);g.lineTo(78,L/2-84);g.stroke();}g.restore();};
const marco=(g,t,s)=>{g.lineWidth=26;g.strokeStyle='rgba(255,246,218,.95)';g.strokeRect(13,13,W-26,H-26);const q=g.createRadialGradient(W/2,H/2,620,W/2,H/2,1150);q.addColorStop(0,'rgba(40,16,70,0)');q.addColorStop(1,'rgba(40,16,70,.6)');g.fillStyle=q;g.fillRect(0,0,W,H);chip(g,s,300,330,1,'#2b1d1a','#ffe04a',74,-.04);};
const starP=(g,r)=>{g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?r*.36:r;g.lineTo(Math.cos(a)*q,Math.sin(a)*q);}g.closePath();};
const ICO={};const ico=(k,f)=>{if(!ICO[k]){const c=document.createElement('canvas');c.width=CW;c.height=CH;f(c.getContext('2d'));ICO[k]=c;}return ICO[k];};
const card=(g,im,s,x,y,k,col)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.beginPath();g.roundRect(-225,-240,450,480,44);g.fillStyle='#fff6e4';g.fill();g.lineWidth=15;g.strokeStyle=INK;g.stroke();g.drawImage(im,-150,-232,300,394);g.beginPath();g.roundRect(-225,138,450,102,[0,0,44,44]);g.fillStyle=col;g.fill();g.stroke();g.fillStyle='#fff';g.font='54px Lilita';g.textAlign='center';g.textBaseline='middle';g.lineWidth=11;g.lineJoin='round';g.strokeText(s,0,192);g.fillText(s,0,192);g.restore();};
function overlay(g,t){
  const imp=(a,d,col)=>{const u=t-a;if(u<0||u>d)return;const r=rnd(Math.floor(u*FPS)+7);g.save();g.translate(W/2,H*.42);g.fillStyle=col;g.globalAlpha=1-u/d;for(let i=0;i<44;i++){const q=r()*6.283,w=.008+r()*.016,r0=560+r()*260;g.beginPath();g.moveTo(Math.cos(q)*r0,Math.sin(q)*r0);g.lineTo(Math.cos(q-w)*1500,Math.sin(q-w)*1500);g.lineTo(Math.cos(q+w)*1500,Math.sin(q+w)*1500);g.fill();}g.restore();};
  for(const[a,x,y]of POOF){const u=(t-a)/.6;if(u<0||u>=1)continue;const[X,Y]=proj(x,y,-.3);for(let i=0;i<14;i++){const q=i*2.4,d=(110+(i%4)*85)*(1-Math.pow(1-u,3))+60;g.save();g.translate(X+Math.cos(q)*d,Y+Math.sin(q)*d*1.25);g.rotate(u*2+i);starP(g,(30+(i%3)*17)*(1-u)+4);g.fillStyle=['#fff','#ffd23e','#9be0ff'][i%3];g.fill();g.lineWidth=7;g.strokeStyle=INK;g.stroke();g.restore();}}
  if(inR(t,12.0,15.55)){const o=1-ss(t,15.4,15.55);card(g,ico('a',c=>silueta(c,0,'#6cc0ff')),'LO ESCONDES',285,480,pop(t,12.2)*o,'#3f7fe0');card(g,ico('b',c=>drawChar(c,'nacho',{eyes:'happy',mouth:'grin',brow:'up',aL:[-140,330],aR:[140,330]},0)),'TE LO RECIBEN',795,480,pop(t,14.05)*o,'#2fa35a');}
  if(inR(t,19.55,21.3)){const[a,b]=proj(-.95,TOP+.32,.95);arrow(g,a,b-190+Math.sin(t*9)*14,170,0,'#ffd21f',pop(t,19.75));chip(g,'ESTE AÑO',a+110,b-370,pop(t,19.65),'#2b1d1a','#ffe04a',92,-.03);}
  if(inR(t,21.3,22.85)){const[a,b]=proj(-.95,TOP+.32,.95);chip(g,'ESTE AÑO',a+30,b-190,1,'#2b1d1a','#ffe04a',62,-.03);const[c,d]=proj(.95,TOP+.25,.95),k=pop(t,21.4);txt(g,'?',c,d,230,'#ff5a4d',.2,Math.sin(t*8)*.12,k);chip(g,'AÑO PASADO',c-45,d-240,pop(t,22.1),'#fff','#c2183c',62,.03);}
  if(inR(t,22.85,24.83)){const k=ss(t,23.4,24.3);const q=g.createRadialGradient(W/2,H*.48,300,W/2,H*.48,1100);q.addColorStop(0,'rgba(10,10,50,0)');q.addColorStop(1,`rgba(10,10,50,${.75*k})`);g.fillStyle=q;g.fillRect(0,0,W,H);}
  if(inR(t,26.08,27.7))CHERRY.forEach((i,n)=>{const v=new T.Vector3(PL.balls[i].x,.19,PL.balls[i].z);PL.rosca.localToWorld(v);const[a,b]=proj(v.x,v.y,v.z);if(SB.some(q=>q[0]===i))return;ring(g,a,b,58,46,pop(t,26.2+n*.14,.2),'#ff4a66',16);});
  if(inR(t,27.7,34.13))marco(g,t,'ANTES');
  if(inR(t,32.6,34.13)){const k=pop(t,32.7),x=W/2+10,y=560,u=ss(t,33.2,33.5);g.save();g.translate(x,y);g.scale(k,k);for(const s of[-1,1]){g.save();g.rotate(s*.16*u);g.translate(s*26*u,0);g.beginPath();g.rect(s<0?-400:0,-300,400,700);g.clip();corazon(g,120,'#ff5a7a');g.restore();}g.restore();}
  if(inR(t,40.62,41.86)){const n=t<41.03?0:t<41.44?1:2;chip(g,['MARZO','JULIO','OCTUBRE'][n],W/2,430,1,'#fff','#3f7fe0',130,[-.04,.04,-.03][n]);}
  if(inR(t,44.45,48.7)){marco(g,t,'HACE UN AÑO');if(inR(t,45.5,46.55)){const[a,b]=proj(XR+.3,2.0,0);chip(g,'$ $ $',a+60,b-120,pop(t,45.6),'#ffd21f','#8f2230',92,-.05);}if(inR(t,46.55,47.72))chip(g,'$ 0',W/2,520,pop(t,47.0),'#fff','#c2183c',150,.04);}
  if(ST&&ST.gh){const q=g.createRadialGradient(W/2,H*.45,430,W/2,H*.45,1150);q.addColorStop(0,'rgba(8,20,70,0)');q.addColorStop(1,'rgba(4,10,40,.72)');g.fillStyle=q;g.fillRect(0,0,W,H);}
  if(inR(t,37.95,38.6)){const u=(t-37.95)/.65;g.save();g.globalAlpha=1-u;for(let i=0;i<4;i++){g.beginPath();g.arc(W/2,H*.45,60+(u*1500-i*170>0?u*1500-i*170:0),0,7);g.lineWidth=34*(1-u)+4;g.strokeStyle='#b8f4ff';g.stroke();}g.restore();}
  imp(2.3,.45,'#fff');imp(7.28,.45,'#ffd23e');imp(18.7,.35,'#fff');imp(37.6,.4,'#9be0ff');imp(43.6,.7,'#ff8a7a');imp(50.95,.5,'#ffd23e');imp(56.95,.5,'#ffd23e');
  const fl=(a,d,m,c='255,250,235')=>{const u=t-a;if(u>=0&&u<d){g.fillStyle=`rgba(${c},${m*(1-u/d)})`;g.fillRect(0,0,W,H);}};for(const a of[27.7,34.13,44.45,48.7,50.54,63.5])fl(a,.18,.75);fl(37.95,.3,.9,'150,230,255');for(const a of[40.62,41.03,41.44,41.86])fl(a,.1,.5,'150,230,255');
  if(inR(t,60.05,63.5)){const m=ss(t,60.05,60.25)*(1-ss(t,63.4,63.5));g.save();g.globalAlpha=m;const q=g.createLinearGradient(0,0,0,900);q.addColorStop(0,'rgba(20,8,44,.85)');q.addColorStop(.75,'rgba(20,8,44,.55)');q.addColorStop(1,'rgba(20,8,44,0)');g.fillStyle=q;g.fillRect(0,0,W,900);ftxt(g,[['¿Y tú qué harías?','#fff']],352,104,cl(pop(t,60.1),0,1.2));const a=pop(t,60.94),o=pop(t,61.56),b=pop(t,61.7);if(a>0)txt(g,'DESAPARECER',W/2,484,140,'#9be0ff',.22,-.02,a);if(o>0)txt(g,'o',W/2,584,74,'#fff',.22,0,o);if(b>0)txt(g,'QUEDARTE',W/2,688,144,'#5cf08a',.22,.02,b);g.restore();}
  const title=()=>{const q=g.createLinearGradient(0,0,0,800);q.addColorStop(0,'rgba(20,8,44,.85)');q.addColorStop(.7,'rgba(20,8,44,.5)');q.addColorStop(1,'rgba(20,8,44,0)');g.fillStyle=q;g.fillRect(0,0,W,800);ftxt(g,[['Y quién','#fff']],372,112);ftxt(g,[['DESAPARECE','#ffd21f']],500,170);ftxt(g,[['al partir la rosca','#fff']],625,104);};
  const ta=t<2?1-ss(t,1.03,1.15):ss(t,64.2,64.5);if(ta>0){g.save();g.globalAlpha=ta;title();g.restore();}
  g.globalAlpha=1;g.drawImage(wm,860,140);
  if(CAPOFF)return;
  let i=-1;for(let k=0;k<words.length;k++)if(t>=words[k][1]-.02)i=k;
  if(i>=0&&t>.08&&!(t>DUR-.2)){const[w,a,b]=words[i];const nx=words[i+1]?words[i+1][1]:DUR;if(t<Math.max(b+.35,Math.min(nx,b+.4))||nx-b<.4){const key=w.toLowerCase().replace(/["¡!¿?…,.:]/g,'');const col=COLW[key]||'#fff';const loud=/^["¡¿]*([A-ZÁÉÍÓÚÑ]{2,}|20\d\d)/.test(w);const u=t-a;const sc=lp(.8,1,back(cl((u+.03)/.13)));txt(g,w.replace(/"/g,''),W/2+(loud?Math.sin(t*80)*7*Math.exp(-u*2):0),capY(t),loud?146:100,col,.22,loud?Math.sin(t*60)*.025*Math.exp(-u*2):0,sc);}}
}
let CAPOFF=0,loopFull;
const capY=t=>t<1.15||t>60||inR(t,1.15,1.95)?1600:inR(t,19.4,21.3)||inR(t,26.08,27.7)?1560:1480;
const sm=document.createElement('canvas');sm.width=W;sm.height=H;const sg=sm.getContext('2d');
const glow=(g,src)=>{tg.globalAlpha=1;tg.filter='blur(5px) brightness(1.02)';tg.drawImage(src,0,0,tmp.width,tmp.height);tg.filter='none';g.save();g.globalCompositeOperation='screen';g.globalAlpha=.13;g.drawImage(tmp,0,0,W,H);g.restore();};
window.frame=(i,q=.93)=>{const t=i/FPS,g=o2;g.globalAlpha=1;const LX=6/FPS;
  if(t>=DUR-LX-.001&&!loopFull){draw3d(0,g);glow(g,out);overlay(g,0);loopFull=document.createElement('canvas');loopFull.width=W;loopFull.height=H;loopFull.getContext('2d').drawImage(out,0,0);}
  draw3d(t,g);glow(g,out);
  overlay(g,t);if(loopFull&&t>=DUR-LX-.001){g.globalAlpha=cl((t-(DUR-LX)+1/FPS)/LX);g.drawImage(loopFull,0,0);g.globalAlpha=1;}
  return out.toDataURL('image/jpeg',q);};
