const V=a=>new T.Vector3(...a);
function shotCam(i,t){const s=SH[i],e=i+1<SH.length?SH[i+1].t:DUR;const st=Math.max(0,s.t);let k=s.hold?ss(t,st,s.hold):cl((t-st)/(e-st),0,1.15);const f=s.f||36;return[V(s.p).lerp(V(s.p2||s.p),k),V(s.l).lerp(V(s.l2||s.l),k),lp(f,s.f2||f,k)];}
function camAt(t){let i=0;while(i+1<SH.length&&t>=SH[i+1].t)i++;const s=SH[i];let[p,l,fv]=shotCam(i,t);let yaw=0;
  if(i>0&&!s.whip&&!s.cut){const k=(t-s.t)/(s.d||.35);if(k<1){const[q,m]=shotCam(i-1,t);const e=k*k*(3-2*k);p=q.lerp(p,e);l=m.lerp(l,e);}}
  const wd=.17;if(s.whip&&t-s.t<wd){const k=1-(t-s.t)/wd;yaw=1.15*k*k;}
  if(i+1<SH.length&&SH[i+1].whip&&SH[i+1].t-t<wd){const k=1-(SH[i+1].t-t)/wd;yaw=-1.15*k*k;}
  const w=ss(t,0,1)*(1-ss(t,63.7,64.35));p.x+=Math.sin(t*1.3)*.02*w;p.y+=Math.sin(t*1.7+1)*.016*w;
  for(const q of SH)if(q.sh){const u=t-q.sh;if(u>=0&&u<.9&&t>=q.t-.01&&t<(SH[SH.indexOf(q)+1]?.t??DUR)){const a=.11*Math.exp(-u*5)*Math.min(1,p.distanceTo(l)/4);l.x+=Math.sin(u*70)*a;l.y+=Math.cos(u*83)*a;}}
  
  if(yaw){const d=l.clone().sub(p);d.applyAxisAngle(new T.Vector3(0,1,0),yaw);l=p.clone().add(d);}
  return{p,l,yaw,f:fv};}
function setCam(t){const c=camAt(t);cam.fov=c.f;cam.updateProjectionMatrix();cam.position.copy(c.p);cam.lookAt(c.l);cam.updateMatrixWorld();return c;}
function skyTex(stops){const c=document.createElement('canvas');c.width=540;c.height=960;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,960);stops.forEach(([a,b])=>q.addColorStop(a,b));g.fillStyle=q;g.fillRect(0,0,540,960);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;}
let words,skyW,skyN,skyD,loopImg;
window.init=async()=>{
  for(const f of['Lilita','Marker','Brush'])await document.fonts.load('40px '+f,'AÑ');words=await(await fetch('words.json')).json();
  wm=new Image();wm.src='wmark.png';await wm.decode();
  gl=document.createElement('canvas');R=new T.WebGLRenderer({canvas:gl,antialias:true,alpha:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
  scene=new T.Scene();cam=new T.PerspectiveCamera(36,W/H,.1,90);
  sun=new T.DirectionalLight('#fff',2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:13,bottom:-9,near:1,far:50});sun.shadow.bias=-.0008;sun.shadow.normalBias=.03;scene.add(sun,sun.target);
  hemi=new T.HemisphereLight('#fff3e2','#d8c4b0',1.7);scene.add(hemi);PL=cerroSet(scene);
  skyW=skyTex([[0,'#0b1040'],[.35,'#1a2270'],[.6,'#353092'],[.8,'#5a3fa2'],[1,'#8a52a8']]);skyN=skyTex([[0,'#070a2a'],[.4,'#10164c'],[.7,'#201f66'],[1,'#3a2c78']]);skyD=skyTex([[0,'#5fb4ea'],[.35,'#a8d8f2'],[.6,'#ffe3b0'],[.8,'#ffb98a'],[1,'#ff9a8a']]);out=document.createElement('canvas');out.width=W;out.height=H;o2=out.getContext('2d');return 1;};
const tmp=document.createElement('canvas');tmp.width=W/6;tmp.height=H/6;const tg=tmp.getContext('2d');
const ICON={};
function icon(k,p){const c=document.createElement('canvas');c.width=CW;c.height=CH;drawChar(c.getContext('2d'),k,p,.31);return c;}
function env(t){const L=cl(ST.star??1),D=ST.day,X=cam.position.x;scene.background=D?skyD:L<.12?skyN:skyW;
  const inn=X>55&&X<65||X>175;const a=inn?1.25:lp(.78,1.35,L);sun.color.set(D?'#ffe2b8':L>.3?'#ffe0a8':'#b9c4ff');sun.intensity=D?2.1:a*1.15;hemi.color.set(D?'#fff3e2':'#c9ccff');hemi.groundColor.set(D?'#e0b090':'#7a6aa8');hemi.intensity=D?1.8:a*1.25;sun.position.set(X-4,10,9);sun.target.position.set(X,0,-1);sun.target.updateMatrixWorld();
  const k=D?1:inn?.94:lp(.76,1,L);DIMC=new T.Color(k*lp(.93,1,D?1:L),k*lp(.95,1,D?1:L),Math.min(1,k*1.08));for(const b of pool.values())if(b.used)b.mesh.material.color.copy(DIMC);}
let DIMC;
function hideUnused(){for(const b of pool.values()){if(!b.used){b.mesh.visible=false;b.sh.visible=false;}b.used=0;}}
function draw3d(T0_,g){const t=remap(T0_);NOW=t;const c=setCam(t);acts(t);env(t);hideUnused();R.render(scene,cam);g.drawImage(gl,0,0);return{c};}
const proj=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H];};
// ---------- overlays
const txt=(g,s,x,y,sz,col,lw=.2,rot=0,sc=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);g.font=`${sz}px Lilita`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*lw;g.shadowColor='rgba(0,0,0,.45)';g.shadowOffsetY=sz*.05;g.shadowBlur=6;g.strokeText(s,0,0);g.shadowColor='transparent';g.fillStyle=col;g.fillText(s,0,0);g.restore();};
function rich(g,parts,x,y,sz,sc=1){g.save();g.translate(x,y);g.scale(sc,sc);g.font=`${sz}px Lilita`;const w=parts.map(p=>g.measureText(p[0]).width),W0=w.reduce((a,b)=>a+b,0);let X=-W0/2;const xs=w.map(v=>{const c=X+v/2;X+=v;return c;});g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*.22;parts.forEach((p,i)=>g.strokeText(p[0],xs[i],0));parts.forEach((p,i)=>{g.fillStyle=p[1];g.fillText(p[0],xs[i],0);});g.restore();}
const COLW={reyes:'#ffd21f',magos:'#ffd21f',estrella:'#ffe04a',apaga:'#6cc0ff',apagó:'#6cc0ff',camellos:'#f0b35a',regalos:'#ff5a6e',regalo:'#ff5a6e',débil:'#9be0ff',tiembla:'#9be0ff',nube:'#c9ccff',detrás:'#ffd21f',cielo:'#6cc0ff',cerro:'#ff9d4a',grave:'#ff5a4d',dormido:'#c79bff',manivela:'#ff7a2e',lata:'#c9cfdf',ramón:'#ff9d4a',enciendo:'#ffe04a',brilla:'#ffe04a',sesenta:'#ffd21f',despierto:'#ffd21f',yo:'#5cf08a',nunca:'#ffe04a',sí:'#5cf08a',caballito:'#ff9d4a',nueve:'#ffd21f',subir:'#ffe04a',dormir:'#c79bff'};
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
  const fl=(a,d,m,c='255,250,235')=>{const u=t-a;if(u>=0&&u<d){g.fillStyle=`rgba(${c},${m*(1-u/d)})`;g.fillRect(0,0,W,H);}};
  if(inR(t,3.82,4.99))chip(g,'5 DE ENERO',W/2,420,pop(t,3.88),'#2b1d1a','#ffe04a',118,-.03);
  if(inR(t,9.51,10.64)){const k=pop(t,9.6);g.save();g.translate(W/2,430);g.scale(k,k);regalo(g,0,130,1.15,'#e2453c');g.restore();crossX(g,W/2,430,120,pop(t,10.0,.2));}
  if(inR(t,14.48,16.54)){const R0=470;g.save();g.beginPath();g.rect(0,0,W,H);g.moveTo(W/2+R0,850);g.arc(W/2,850,R0,0,7,true);g.fillStyle='#0c0a1e';g.fill();g.lineWidth=34;g.strokeStyle='#7a4a24';g.beginPath();g.arc(W/2,850,R0+8,0,7);g.stroke();g.lineWidth=10;g.strokeStyle='#ffcf2e';g.beginPath();g.arc(W/2,850,R0-12,0,7);g.stroke();g.restore();}
  if(inR(t,18.8,19.59)){const[a,b]=proj(0,12.2,-39);arrow(g,a+230,b+40,250,1.45,'#ff9d4a',pop(t,18.85));}
  if(inR(t,21.63,24.39)){marco(g,t,'NOCHE DE REYES');if(t>22.9&&t<23.35){const[a,b]=proj(240.18,.45,.95);tick(g,a,b-190,70,pop(t,22.9,.2));}if(t>23.35){const[a,b]=proj(239.4,1.5,-1.2);['Z','Z','Z'].forEach((z,i)=>txt(g,z,a+60+i*85,b-60-i*100,90+i*34,'#c79bff',.2,.15,pop(t,23.42+i*.17)));}}
  if(inR(t,32.56,38.87))marco(g,t,'HACE 60 AÑOS');
  if(inR(t,38.87,41.84)){const n=Math.min(60,Math.round(lp(1,60,cl((t-38.87)/2.3))));marco(g,t,'NOCHE '+n);}
  if(inR(t,41.84,43.15)){const[a,b]=proj(180.1,.02,.7);const k=pop(t,42.0);g.save();g.setLineDash([26,20]);g.lineWidth=12;g.strokeStyle='rgba(255,246,218,'+cl(k)+')';g.strokeRect(a-110,b-230,220,220);g.restore();txt(g,'0',a,b-115,170,'#ff5a4d',.2,0,pop(t,42.5));}
  if(inR(t,48.15,49.0)){const[a,b]=proj(...PL.home);ring(g,a,b,150,130,pop(t,48.2),'#5cf08a',20);chip(g,'SU CAMA',a,b-230,pop(t,48.35),'#2b1d1a','#5cf08a',84,-.03);}
  if(inR(t,54.4,55.1)){const[a,b]=proj(59.5,.05,1.1);g.save();g.setLineDash([26,20]);g.lineWidth=12;g.strokeStyle='rgba(90,40,30,.9)';g.strokeRect(a-110,b-220,220,220);g.restore();crossX(g,a,b-110,60,pop(t,54.5,.2));}
  if(inR(t,59.06,59.66))marco(g,t,'9 AÑOS');
  imp(2.46,.4,'#9be0ff');imp(15.95,.45,'#ffe04a');imp(16.6,.4,'#fff');imp(28.7,.4,'#fff');imp(38.35,.45,'#ffe04a');imp(46.42,.4,'#6cc0ff');imp(52.1,.6,'#ffe04a');imp(57.1,.4,'#ffd21f');
  fl(52.06,.45,.95);fl(38.33,.25,.6);for(const a of[21.63,24.39,32.56,38.87,41.84,54.16,59.06,59.66,63.29])fl(a,.18,.75);
  if(inR(t,60.11,63.29)){const m=ss(t,60.11,60.3)*(1-ss(t,63.15,63.29));g.save();g.globalAlpha=m;const q=g.createLinearGradient(0,0,0,900);q.addColorStop(0,'rgba(20,8,44,.8)');q.addColorStop(.75,'rgba(20,8,44,.5)');q.addColorStop(1,'rgba(20,8,44,0)');g.fillStyle=q;g.fillRect(0,0,W,900);ftxt(g,[['¿Y tú, esa noche?','#fff']],352,104,cl(pop(t,60.13),0,1.2));const a=pop(t,61.26),o=pop(t,61.56),b=pop(t,61.64);if(a>0)txt(g,'SUBIR',W/2,484,160,'#ffe04a',.22,-.02,a);if(o>0)txt(g,'o',W/2,590,74,'#fff',.22,0,o);if(b>0)txt(g,'DORMIR',W/2,700,160,'#c79bff',.22,.02,b);g.restore();}
  const title=()=>{const q=g.createLinearGradient(0,0,0,760);q.addColorStop(0,'rgba(20,8,44,.85)');q.addColorStop(.7,'rgba(20,8,44,.5)');q.addColorStop(1,'rgba(20,8,44,0)');g.fillStyle=q;g.fillRect(0,0,W,760);ftxt(g,[['Y quién','#fff']],330,112);ftxt(g,[['APAGÓ','#ffd21f']],456,186);ftxt(g,[['la estrella','#fff']],590,112);};
  const ta=t<2?1-ss(t,1.68,1.82):ss(t,64.1,64.38);if(ta>0){g.save();g.globalAlpha=ta;title();g.restore();}
  g.globalAlpha=1;g.drawImage(wm,860,140);
  if(CAPOFF)return;
  let i=-1;for(let k=0;k<words.length;k++)if(t>=words[k][1]-.02)i=k;
  if(i>=0&&t>.08&&!(t>DUR-.2)){const[w,a,b]=words[i];const nx=words[i+1]?words[i+1][1]:DUR;if(t<Math.max(b+.35,Math.min(nx,b+.4))||nx-b<.4){const key=w.toLowerCase().replace(/["¡!¿?…,.:]/g,'');const col=COLW[key]||'#fff';const loud=/^["¡¿]*([A-ZÁÉÍÓÚÑ]{2,}|20\d\d)/.test(w);const u=t-a;const sc=lp(.8,1,back(cl((u+.03)/.13)));txt(g,w.replace(/"/g,''),W/2+(loud?Math.sin(t*80)*7*Math.exp(-u*2):0),capY(t),loud?146:100,col,.22,loud?Math.sin(t*60)*.025*Math.exp(-u*2):0,sc);}}
}
let CAPOFF=0,loopFull;
const capY=t=>inR(t,14.48,16.54)?1500:inR(t,1.82,2.98)||inR(t,4.99,8.33)||inR(t,24.39,25.14)||inR(t,31.62,32.56)||inR(t,35.28,38.87)||inR(t,46.1,46.89)||inR(t,52.06,54.16)?1740:inR(t,60.11,63.29)?1770:t>60.11||t<1.82?1660:1480;
const sm=document.createElement('canvas');sm.width=W;sm.height=H;const sg=sm.getContext('2d');
const glow=(g,src)=>{tg.globalAlpha=1;tg.filter='blur(5px) brightness(1.02)';tg.drawImage(src,0,0,tmp.width,tmp.height);tg.filter='none';g.save();g.globalCompositeOperation='screen';g.globalAlpha=.13;g.drawImage(tmp,0,0,W,H);g.restore();};
window.frame=(i,q=.93)=>{const t=i/FPS,g=o2;g.globalAlpha=1;const LX=6/FPS;
  if(t>=DUR-LX-.001&&!loopFull){draw3d(0,g);glow(g,out);overlay(g,0);loopFull=document.createElement('canvas');loopFull.width=W;loopFull.height=H;loopFull.getContext('2d').drawImage(out,0,0);}
  draw3d(t,g);glow(g,out);
  overlay(g,t);if(loopFull&&t>=DUR-LX-.001){g.globalAlpha=cl((t-(DUR-LX)+1/FPS)/LX);g.drawImage(loopFull,0,0);g.globalAlpha=1;}
  return out.toDataURL('image/jpeg',q);};
