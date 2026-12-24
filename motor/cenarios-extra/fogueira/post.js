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
  hemi=new T.HemisphereLight('#fff3e2','#d8c4b0',1.7);scene.add(hemi);PL=fogataSet(scene);
  skyW=skyTex([[0,'#0d0b2e'],[.4,'#251c5c'],[.72,'#5a3486'],[1,'#a04c86']]);
  out=document.createElement('canvas');out.width=W;out.height=H;o2=out.getContext('2d');return 1;};
const tmp=document.createElement('canvas');tmp.width=W/6;tmp.height=H/6;const tg=tmp.getContext('2d');
function env(t){scene.background=skyW;const f=t>ONE+.3?.35*Math.max(0,...[54,54.6,55.5,56.5,57.5,58.6,59.8].map(a=>t<a?0:Math.exp(-(t-a)*4))):0;
  sun.color.set('#b9b4ff');sun.intensity=1.15+f*2;hemi.color.set('#c9c2ff');hemi.groundColor.set('#8a6a7a');hemi.intensity=1.35+f;sun.position.set(-5,11,7);sun.target.position.set(0,0,-1.5);sun.position.add(sun.target.position);sun.target.updateMatrixWorld();}
function hideUnused(){for(const b of pool.values()){if(!b.used){b.mesh.visible=false;b.sh.visible=false;}b.used=0;}}
function draw3d(t,g){NOW=t;const c=setCam(t);acts(t);env(t);hideUnused();R.render(scene,cam);g.drawImage(gl,0,0);return{c};}
const proj=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H];};
// ---------- overlays
const txt=(g,s,x,y,sz,col,lw=.2,rot=0,sc=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);g.font=`${sz}px Lilita`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*lw;g.shadowColor='rgba(0,0,0,.45)';g.shadowOffsetY=sz*.05;g.shadowBlur=6;g.strokeText(s,0,0);g.shadowColor='transparent';g.fillStyle=col;g.fillText(s,0,0);g.restore();};
function rich(g,parts,x,y,sz,sc=1){g.save();g.translate(x,y);g.scale(sc,sc);g.font=`${sz}px Lilita`;const w=parts.map(p=>g.measureText(p[0]).width),W0=w.reduce((a,b)=>a+b,0);let X=-W0/2;const xs=w.map(v=>{const c=X+v/2;X+=v;return c;});g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*.22;parts.forEach((p,i)=>g.strokeText(p[0],xs[i],0));parts.forEach((p,i)=>{g.fillStyle=p[1];g.fillText(p[0],xs[i],0);});g.restore();}
const COLW={tomi:'#ffd21f',eres:'#ffd21f',conoce:'#ff3b30',última:'#ffd21f',fogata:'#ff9a1f',regla:'#ffd21f',fuego:'#ff7a1f',olvidas:'#ff3b30',papel:'#ffd21f',lu:'#c77dff',propósito:'#ff3b30',suerte:'#58d66b',mañana:'#ffd21f',maleta:'#ffd21f',nadie:'#ff3b30',verde:'#3fe07a',duele:'#7fd0ff',olvidó:'#ff3b30',diez:'#ffd21f',nueve:'#ff9a1f',ocho:'#ff3b30',cenizas:'#ff9a1f',propia:'#3fe07a',letra:'#3fe07a',mudo:'#ff3b30',suya:'#3fe07a',quemó:'#ff7a1f',triste:'#7fd0ff',nombre:'#c77dff',extrañarlo:'#58d66b',extrañarla:'#58d66b',tres:'#ffd21f',dos:'#ff9a1f',uno:'#ff3b30',rompe:'#ffd21f',olvidar:'#4db4ff',extrañar:'#ff5a4d'};
const ftxt=(g,parts,y,sz,sc=1)=>{g.font=`${sz}px Lilita`;const w=parts.reduce((a,p)=>a+g.measureText(p[0]).width,0);rich(g,parts,W/2,y,Math.min(sz,sz*960/w),sc);};
const BIG=[[20.24,20.9,'tomi',-.05],[34.76,35.25,'lu',.05],[43.95,45.4,'mudo',-.04]];
function overlay(g,t){
  { // warm light of the fire on everything around it
    const v=new T.Vector3(0,1,-1.4).applyMatrix4(cam.matrixWorldInverse);if(v.z<-.5){const[x,y]=proj(0,1.0,-1.4);const r=1500/Math.max(1.6,-v.z)*(1+.05*Math.sin(t*13)+flareOf(t)*.5);g.save();g.globalCompositeOperation='screen';const q=g.createRadialGradient(x,y,r*.1,x,y,r*1.6);q.addColorStop(0,`rgba(255,140,50,${.34+flareOf(t)*.25})`);q.addColorStop(1,'rgba(255,110,40,0)');g.fillStyle=q;g.fillRect(0,0,W,H);g.restore();}}
  if(isFB(t)){g.save();g.globalCompositeOperation='saturation';g.globalAlpha=.55;g.fillStyle='#7f8794';g.fillRect(0,0,W,H);g.restore();const q=g.createRadialGradient(W/2,H*.45,H*.25,W/2,H*.45,H*.62);q.addColorStop(0,'rgba(255,230,190,0)');q.addColorStop(1,'rgba(255,225,190,.5)');g.fillStyle=q;g.fillRect(0,0,W,H);}
  const imp=(a,d,col)=>{const u=t-a;if(u<0||u>d)return;const r=rnd(Math.floor(u*FPS)+7);g.save();g.translate(W/2,H*.42);g.fillStyle=col;g.globalAlpha=1-u/d;for(let i=0;i<44;i++){const q=r()*6.283,w=.008+r()*.016,r0=560+r()*260;g.beginPath();g.moveTo(Math.cos(q)*r0,Math.sin(q)*r0);g.lineTo(Math.cos(q-w)*1500,Math.sin(q-w)*1500);g.lineTo(Math.cos(q+w)*1500,Math.sin(q+w)*1500);g.fill();}g.restore();};
  imp(5.78,.55,'#ff3b30');imp(42.74,.5,'#fff');
  const fl=(a,d,m)=>{const u=t-a;if(u>=0&&u<d){g.fillStyle=`rgba(255,245,225,${m*(1-u/d)})`;g.fillRect(0,0,W,H);}};for(const a of[20.9,22.2,46.42,49.7,51.95])fl(a,.18,.85);fl(ONE+.32,.25,.75);
  for(const[a,b,k,rot]of BIG)if(t>=a&&t<b){const u=t-a,e=back(cl(u/.2));g.fillStyle=`rgba(12,6,30,${.62*cl(u/.12)})`;g.fillRect(0,0,W,H);g.save();g.translate(W/2+Math.sin(t*70)*10*Math.exp(-u*7),800);g.rotate(rot+(1-e)*.5+Math.sin(t*2)*.01);const s=lp(.3,1,e)*(1+u*.05);g.scale(s,s);g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=40;g.shadowOffsetY=24;paper(g,k,880,600);g.restore();}
  for(const[a,b,k]of BIG)imp(a+.04,.45,'#fff');
  if(inR(t,1.75,2.62)){const[a,b]=proj(LP[0]+.52,1.78,LP[2]);txt(g,'?',Math.min(a,900),Math.max(b,470),260,'#ffd21f',.14,.12+Math.sin(t*6)*.08,pop(t,1.78));}
  if(inR(t,15.3,16.02)){const[a,b]=proj(1.9,1.85,-.75);txt(g,'?',Math.min(a,900),Math.max(b,470),240,'#ffd21f',.14,.12+Math.sin(t*6)*.08,pop(t,15.32));}
  if(inR(t,25.4,26.25)){const[a,b]=proj(-.28,1.8,-.25);txt(g,'?',Math.min(a,900),Math.max(b,470),240,'#ffd21f',.14,.12+Math.sin(t*6)*.08,pop(t,25.42));}
  if(t>58.5&&t<LOOP+.5){{const q=g.createLinearGradient(0,0,0,860);const m=ss(t,58.5,58.8);q.addColorStop(0,`rgba(12,8,40,${.8*m})`);q.addColorStop(.75,`rgba(12,8,40,${.6*m})`);q.addColorStop(1,'rgba(12,8,40,0)');g.fillStyle=q;g.fillRect(0,0,W,860);}ftxt(g,[['¿Y tú qué harías?','#fff']],322,92,cl(pop(t,58.55),0,1.2));const a=pop(t,59.5),o=pop(t,60.1),b=pop(t,60.2);if(a>0)txt(g,'OLVIDAR',W/2,446,120,'#4db4ff',.22,-.02,a);if(o>0)txt(g,'o',W/2,540,74,'#fff',.22,0,o);if(b>0)txt(g,'EXTRAÑAR',W/2,636,120,'#ff5a4d',.22,.02,b);}
  const title=()=>{const q=g.createLinearGradient(0,0,0,760);q.addColorStop(0,'rgba(12,8,40,.75)');q.addColorStop(.7,'rgba(12,8,40,.5)');q.addColorStop(1,'rgba(12,8,40,0)');g.fillStyle=q;g.fillRect(0,0,W,760);ftxt(g,[['Y si tu mejor amiga','#fff']],362,104);ftxt(g,[['te ','#fff'],['OLVIDARA','#ffd21f']],486,146);ftxt(g,[['en Año Nuevo','#fff']],606,104);};
  const tq=t<1.62?1:0;if(tq>0)title();
  // loop: a hole burns through the picture and shows the first frame again
  if(t>=LOOP&&loopImg){const k=cl((t-LOOP)/(DUR-LOOP-1/FPS)),r=1250*Math.pow(k,1.7)+20*cl(k*20);
    const P=m=>{g.beginPath();for(let i=0;i<=90;i++){const a=i/90*6.283;const q=(r+m)*(1+.07*Math.sin(a*5+t*2)+.05*Math.sin(a*11-t*3)+.03*Math.sin(a*23+1));g[i?'lineTo':'moveTo'](W/2+Math.cos(a)*q,H*.46+Math.sin(a)*q*1.05);}g.closePath();};
    g.save();g.fillStyle='rgba(30,12,8,.55)';P(70);g.fill();g.fillStyle='#1c0d0a';P(44);g.fill();g.shadowColor='#ff7a1f';g.shadowBlur=40;g.fillStyle='#ff6a1a';P(22);g.fill();g.shadowBlur=0;g.fillStyle='#ffd76a';P(9);g.fill();P(0);g.clip();g.drawImage(loopImg,0,0);title();g.restore();}
  g.globalAlpha=1;g.drawImage(wm,860,140);
  if(inR(t,20.24,20.9)||inR(t,34.76,35.25))return;
  let i=-1;for(let k=0;k<words.length;k++)if(t>=words[k][1]-.02)i=k;
  if(i>=0&&t>.08&&!(t>DUR-.2)){const[w,a,b]=words[i];const nx=words[i+1]?words[i+1][1]:DUR;if(t<Math.max(b+.35,Math.min(nx,b+.4))||nx-b<.4){const key=w.toLowerCase().replace(/["¡!¿?…,.:]/g,'');const col=COLW[key]||'#fff';const loud=['CONOCE','OLVIDAS','PROPÓSITO','¡Diez','¡Nueve','¡Ocho','PROPIA','MUDO','¡Tres','¡Dos','¡Uno'].some(s=>w.includes(s));const u=t-a;const sc=lp(.8,1,back(cl((u+.03)/.13)));txt(g,w.replace(/"/g,''),W/2+(loud?Math.sin(t*80)*7*Math.exp(-u*2):0),1290,loud?146:100,col,.22,loud?Math.sin(t*60)*.025*Math.exp(-u*2):0,sc);}}
}
const sm=document.createElement('canvas');sm.width=W;sm.height=H;const sg=sm.getContext('2d');
const glow=(g,src)=>{tg.globalAlpha=1;tg.filter='blur(5px) brightness(1.02)';tg.drawImage(src,0,0,tmp.width,tmp.height);tg.filter='none';g.save();g.globalCompositeOperation='screen';g.globalAlpha=.13;g.drawImage(tmp,0,0,W,H);g.restore();};
window.frame=(i,q=.93)=>{const t=i/FPS,g=o2;g.globalAlpha=1;
  if(t>=LOOP&&!loopImg){draw3d(0,g);glow(g,out);loopImg=document.createElement('canvas');loopImg.width=W;loopImg.height=H;loopImg.getContext('2d').drawImage(out,0,0);}
  const I=draw3d(t,g);
  if(I.c.yaw){const a=camAt(t-.5/FPS).yaw,b=camAt(t+.5/FPS).yaw;let d=Math.min(700,Math.abs(b-a)*W/(2*Math.tan(18*Math.PI/180)*W/H)*.9);if(Math.abs(b-a)>1)d=700;for(let k=0;k<6;k++){d/=2;sg.globalAlpha=1;sg.drawImage(out,0,0);g.globalAlpha=.5;g.drawImage(sm,k%2?d:-d,0);g.globalAlpha=1;}}
  glow(g,out);overlay(g,t);return out.toDataURL('image/jpeg',q);};
