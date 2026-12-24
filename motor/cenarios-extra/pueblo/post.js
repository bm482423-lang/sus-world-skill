const V=a=>new T.Vector3(...a);
function shotCam(i,t){const s=SH[i],e=i+1<SH.length?SH[i+1].t:DUR;const st=Math.max(0,s.t);let k=s.hold?ss(t,st,s.hold):cl((t-st)/(e-st),0,1.15);const f=s.f||36;return[V(s.p).lerp(V(s.p2||s.p),k),V(s.l).lerp(V(s.l2||s.l),k),lp(f,s.f2||f,k)];}
function camAt(t){let i=0;while(i+1<SH.length&&t>=SH[i+1].t)i++;const s=SH[i];let[p,l,fv]=shotCam(i,t);let yaw=0;
  if(i>0&&!s.whip&&!s.cut){const k=(t-s.t)/(s.d||.35);if(k<1){const[q,m]=shotCam(i-1,t);const e=k*k*(3-2*k);p=q.lerp(p,e);l=m.lerp(l,e);}}
  const wd=.17;if(s.whip&&t-s.t<wd){const k=1-(t-s.t)/wd;yaw=1.15*k*k;}
  if(i+1<SH.length&&SH[i+1].whip&&SH[i+1].t-t<wd){const k=1-(SH[i+1].t-t)/wd;yaw=-1.15*k*k;}
  const w=ss(t,0,1)*(1-ss(t,63.6,64.3));p.x+=Math.sin(t*1.3)*.02*w;p.y+=Math.sin(t*1.7+1)*.016*w;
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
  hemi=new T.HemisphereLight('#fff3e2','#d8c4b0',1.7);scene.add(hemi);PL=puebloSet(scene);
  skyW=skyTex([[0,'#0b0f3d'],[.3,'#1b2272'],[.52,'#4a3aa0'],[.66,'#a357b0'],[.78,'#f08a8a'],[1,'#ffc27a']]);out=document.createElement('canvas');out.width=W;out.height=H;o2=out.getContext('2d');return 1;};
const tmp=document.createElement('canvas');tmp.width=W/6;tmp.height=H/6;const tg=tmp.getContext('2d');
const ICON={};
function icon(k,p){const c=document.createElement('canvas');c.width=CW;c.height=CH;drawChar(c.getContext('2d'),k,p,.31);return c;}
function env(t){scene.background=skyW;const X=cam.position.x,d=new T.Vector3();cam.getWorldDirection(d);const back=d.z>0,z=back?7:0;
  sun.color.set('#ffdcb4');sun.intensity=1.75;hemi.color.set('#dccfff');hemi.groundColor.set('#b07a86');hemi.intensity=1.7;sun.position.set(X-5,11,z+(back?-10:10));sun.target.position.set(X,0,z);sun.target.updateMatrixWorld();}
function hideUnused(){for(const b of pool.values()){if(!b.used){b.mesh.visible=false;b.sh.visible=false;}b.used=0;}}
function draw3d(T0_,g){const t=remap(T0_);NOW=t;const c=setCam(t);acts(t);env(t);hideUnused();R.render(scene,cam);g.drawImage(gl,0,0);return{c};}
const proj=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H];};
// ---------- overlays
const txt=(g,s,x,y,sz,col,lw=.2,rot=0,sc=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);g.font=`${sz}px Lilita`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*lw;g.shadowColor='rgba(0,0,0,.45)';g.shadowOffsetY=sz*.05;g.shadowBlur=6;g.strokeText(s,0,0);g.shadowColor='transparent';g.fillStyle=col;g.fillText(s,0,0);g.restore();};
function rich(g,parts,x,y,sz,sc=1){g.save();g.translate(x,y);g.scale(sc,sc);g.font=`${sz}px Lilita`;const w=parts.map(p=>g.measureText(p[0]).width),W0=w.reduce((a,b)=>a+b,0);let X=-W0/2;const xs=w.map(v=>{const c=X+v/2;X+=v;return c;});g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*.22;parts.forEach((p,i)=>g.strokeText(p[0],xs[i],0));parts.forEach((p,i)=>{g.fillStyle=p[1];g.fillText(p[0],xs[i],0);});g.restore();}
const COLW={corriendo:'#ffd21f',panza:'#ff8ac0',viejo:'#ffd21f',paja:'#ffd65a',doce:'#ffd21f',malo:'#ff5a4d',pálido:'#9be0ff',necesita:'#ffd21f',quién:'#ffd21f',leche:'#9be0ff',moja:'#6cc0ff',cohete:'#ff7a2e',brazo:'#ff7a2e',arranca:'#ff5a4d',corazón:'#ff5a6e',pum:'#ff5a6e',fuego:'#ff7a2e',no:'#ff5a4d',vivo:'#5cf08a',confía:'#5cf08a',orejas:'#ff8ac0',miau:'#ff8ac0',gatito:'#ff8ac0',frío:'#9be0ff',quemarse:'#ff7a2e',él:'#ff8ac0',apaga:'#6cc0ff',queda:'#5cf08a',quemarlo:'#ff7a2e',guardarlo:'#5cf08a'};
const ftxt=(g,parts,y,sz,sc=1)=>{g.font=`${sz}px Lilita`;const w=parts.reduce((a,p)=>a+g.measureText(p[0]).width,0);rich(g,parts,W/2,y,Math.min(sz,sz*960/w),sc);};


const crossX=(g,x,y,r,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.lineCap='round';for(const[w,c]of[[r*.62,INK],[r*.36,'#ff3b30']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(-r,-r);g.lineTo(r,r);g.moveTo(r,-r);g.lineTo(-r,r);g.stroke();}g.restore();};
const tick=(g,x,y,r,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.lineCap=g.lineJoin='round';for(const[w,c]of[[r*.62,INK],[r*.36,'#58d66b']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(-r,0);g.lineTo(-r*.25,r*.75);g.lineTo(r*1.1,-r*.8);g.stroke();}g.restore();};
const ring=(g,x,y,rx,ry,k,c='#ffd21f',lw=20)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);for(const[w,q]of[[lw*1.7,INK],[lw,c]]){g.lineWidth=w;g.strokeStyle=q;g.beginPath();g.ellipse(0,0,rx,ry,0,0,7);g.stroke();}g.restore();};
const dim=(g,a,c='20,8,44')=>{if(a>0){g.fillStyle=`rgba(${c},${a})`;g.fillRect(0,0,W,H);}};

const chip=(g,s,x,y,e,c='#fff',bg='#8f2230',sz=92,rot=0)=>{if(e<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(e,e);g.font=`${sz}px Lilita`;const w=g.measureText(s).width+sz*.7,h=sz*1.45;g.beginPath();g.roundRect(-w/2,-h/2,w,h,h*.3);g.fillStyle=bg;g.fill();g.lineWidth=13;g.strokeStyle=INK;g.stroke();g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,sz*.06);g.restore();};
const arrow=(g,x,y,L,rot,c,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.lineCap=g.lineJoin='round';for(const[w,q]of[[84,INK],[50,c]]){g.lineWidth=w;g.strokeStyle=q;g.beginPath();g.moveTo(0,-L/2);g.lineTo(0,L/2-6);g.moveTo(-78,L/2-84);g.lineTo(0,L/2);g.lineTo(78,L/2-84);g.stroke();}g.restore();};
const marco=(g,t,s)=>{g.lineWidth=26;g.strokeStyle='rgba(255,246,218,.95)';g.strokeRect(13,13,W-26,H-26);const q=g.createRadialGradient(W/2,H/2,620,W/2,H/2,1150);q.addColorStop(0,'rgba(40,16,70,0)');q.addColorStop(1,'rgba(40,16,70,.6)');g.fillStyle=q;g.fillRect(0,0,W,H);chip(g,s,300,330,1,'#2b1d1a','#ffe04a',74,-.04);};
function overlay(g,t){
  const imp=(a,d,col)=>{const u=t-a;if(u<0||u>d)return;const r=rnd(Math.floor(u*FPS)+7);g.save();g.translate(W/2,H*.42);g.fillStyle=col;g.globalAlpha=1-u/d;for(let i=0;i<44;i++){const q=r()*6.283,w=.008+r()*.016,r0=560+r()*260;g.beginPath();g.moveTo(Math.cos(q)*r0,Math.sin(q)*r0);g.lineTo(Math.cos(q-w)*1500,Math.sin(q-w)*1500);g.lineTo(Math.cos(q+w)*1500,Math.sin(q+w)*1500);g.fill();}g.restore();};
  const belly=()=>proj(AX,.61,-.38);
  if(inR(t,4.0,4.75)){const x=lp(3.4,7.2,(t-3.29)/1.46),[a,b]=proj(x,.62,.45);ring(g,a,b,235,205,pop(t,4.05),'#ff8ac0',22);}
  if(inR(t,4.75,10.03))marco(g,t,'31 DE DICIEMBRE');
  if(inR(t,8.0,8.71))chip(g,'12:00',W/2,520,pop(t,8.02),'#fff','#c2183c',150,-.03);
  if(inR(t,20.85,21.34)){const[a,b]=proj(20.1,.6,.42);tick(g,a+190,b-150,64,pop(t,20.88,.2));ring(g,a,b,205,175,pop(t,20.85),'#5cf08a',20);}
  if(inR(t,29.62,31.05)){const[a,b]=belly(),q=beat(t);for(const z of BEATS){const u=t-z;if(u>0&&u<.5){g.save();g.globalAlpha=1-u/.5;g.lineWidth=20*(1-u);g.strokeStyle='#ff5a6e';g.beginPath();g.arc(a+20,b,150+u*900,0,7);g.stroke();g.restore();}}if(t>=29.7){g.save();g.translate(a+40,b-430);const k=.8+q*.4;g.scale(k,k);corazon(g,120);g.restore();}}
  if(inR(t,42.55,43.65)){const k=pop(t,42.6,.2);g.save();g.translate(W/2,470);g.scale(k,k);corazon(g,190);g.restore();crossX(g,W/2,470,125,pop(t,43.05,.2));}
  if(inR(t,44.62,46.95))marco(g,t,'UNA HORA ANTES');
  if(inR(t,46.95,50.32))marco(g,t,t<48.86?'¿EL FUEGO?':t<49.36?'LA LECHE':t<49.84?'EL AGUA':'EL BRAZO');
  if(inR(t,51.0,52.4))chip(g,'12:00',W/2,330,pop(t,51.05),'#fff','#c2183c',150,-.03);
  if(inR(t,56.84,57.3)){const u=t-56.84,A=proj(-.2,1.1,.9),B=proj(-.95,1.5,.35);const r=rnd(5);for(let i=0;i<46;i++){const d=r()*.16,v=(u-d)/.17,j=(r()-.5),q=(r()-.5),z=r();if(v<0)continue;let x,y;if(v<1){x=lp(A[0],B[0],v)+j*120*v;y=lp(A[1],B[1],v)-Math.sin(v*Math.PI)*110+q*110*v;}else{x=B[0]+j*(120+(v-1)*420);y=B[1]+q*110-(v-1)*160*z+(v-1)*(v-1)*260;}g.beginPath();g.ellipse(x,y,14+z*26,12+z*20,0,0,7);g.fillStyle=i%3?'#6cc7ff':'#e4f7ff';g.fill();g.lineWidth=7;g.strokeStyle=INK;g.stroke();}}
  if(inR(t,63.08,64.2))chip(g,'UN AÑO DESPUÉS',W/2,330,pop(t,63.1)*(1-ss(t,64.0,64.2)),'#2b1d1a','#ffe04a',100,-.03);
  imp(1.25,.45,'#fff');imp(2.6,.35,'#ffd23e');imp(17.4,.35,'#fff');imp(22.86,.45,'#ffb35a');imp(24.57,.5,'#ff5a4d');imp(31.4,.45,'#ff8ac0');imp(35.53,.45,'#fff');imp(41.78,.45,'#ff8ac0');imp(57.0,.4,'#9be0ff');
  const fl=(a,d,m)=>{const u=t-a;if(u>=0&&u<d){g.fillStyle=`rgba(255,250,235,${m*(1-u/d)})`;g.fillRect(0,0,W,H);}};fl(22.85,.25,.8);for(const a of[4.75,10.03,44.62,46.95,48.86,49.36,49.84,50.32,63.08])fl(a,.18,.75);
  if(inR(t,59.9,63.08)){const m=ss(t,59.9,60.1)*(1-ss(t,62.95,63.08));g.save();g.globalAlpha=m;const q=g.createLinearGradient(0,0,0,900);q.addColorStop(0,'rgba(20,8,44,.8)');q.addColorStop(.75,'rgba(20,8,44,.5)');q.addColorStop(1,'rgba(20,8,44,0)');g.fillStyle=q;g.fillRect(0,0,W,900);ftxt(g,[['¿Y tú qué harías?','#fff']],352,104,cl(pop(t,59.92),0,1.2));const a=pop(t,60.86),o=pop(t,61.36),b=pop(t,61.46);if(a>0)txt(g,'QUEMARLO',W/2,484,144,'#ff7a2e',.22,-.02,a);if(o>0)txt(g,'o',W/2,584,74,'#fff',.22,0,o);if(b>0)txt(g,'GUARDARLO',W/2,688,144,'#5cf08a',.22,.02,b);g.restore();}
  const title=()=>{const q=g.createLinearGradient(0,0,0,760);q.addColorStop(0,'rgba(20,8,44,.85)');q.addColorStop(.7,'rgba(20,8,44,.5)');q.addColorStop(1,'rgba(20,8,44,0)');g.fillStyle=q;g.fillRect(0,0,W,760);ftxt(g,[['Y quién','#fff']],345,118);ftxt(g,[['DESPERTÓ','#ffd21f']],474,176);ftxt(g,[['al muñeco','#fff']],606,118);};
  const ta=t<2?1-ss(t,1.1,1.23):ss(t,64.25,64.5);if(ta>0){g.save();g.globalAlpha=ta;title();g.restore();}
  g.globalAlpha=1;g.drawImage(wm,860,140);
  if(CAPOFF)return;
  let i=-1;for(let k=0;k<words.length;k++)if(t>=words[k][1]-.02)i=k;
  if(i>=0&&t>.08&&!(t>DUR-.2)){const[w,a,b]=words[i];const nx=words[i+1]?words[i+1][1]:DUR;if(t<Math.max(b+.35,Math.min(nx,b+.4))||nx-b<.4){const key=w.toLowerCase().replace(/["¡!¿?…,.:]/g,'');const col=COLW[key]||'#fff';const loud=/^["¡¿]*([A-ZÁÉÍÓÚÑ]{2,}|20\d\d)/.test(w);const u=t-a;const sc=lp(.8,1,back(cl((u+.03)/.13)));txt(g,w.replace(/"/g,''),W/2+(loud?Math.sin(t*80)*7*Math.exp(-u*2):0),capY(t),loud?146:100,col,.22,loud?Math.sin(t*60)*.025*Math.exp(-u*2):0,sc);}}
}
let CAPOFF=0,loopFull;
const capY=t=>inR(t,57.68,58.05)?1760:inR(t,8.71,10.03)?1235:inR(t,29.6,31.05)||inR(t,40.05,42.55)?1560:t>59.9||t<2.17?1560:1450;
const sm=document.createElement('canvas');sm.width=W;sm.height=H;const sg=sm.getContext('2d');
const glow=(g,src)=>{tg.globalAlpha=1;tg.filter='blur(5px) brightness(1.02)';tg.drawImage(src,0,0,tmp.width,tmp.height);tg.filter='none';g.save();g.globalCompositeOperation='screen';g.globalAlpha=.13;g.drawImage(tmp,0,0,W,H);g.restore();};
window.frame=(i,q=.93)=>{const t=i/FPS,g=o2;g.globalAlpha=1;const LX=6/FPS;
  if(t>=DUR-LX-.001&&!loopFull){draw3d(0,g);glow(g,out);overlay(g,0);loopFull=document.createElement('canvas');loopFull.width=W;loopFull.height=H;loopFull.getContext('2d').drawImage(out,0,0);}
  draw3d(t,g);glow(g,out);
  overlay(g,t);if(loopFull&&t>=DUR-LX-.001){g.globalAlpha=cl((t-(DUR-LX)+1/FPS)/LX);g.drawImage(loopFull,0,0);g.globalAlpha=1;}
  return out.toDataURL('image/jpeg',q);};
