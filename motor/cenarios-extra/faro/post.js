const V=a=>new T.Vector3(...a);
function shotCam(i,t){const s=SH[i],e=i+1<SH.length?SH[i+1].t:DUR;const st=Math.max(0,s.t);let k=s.hold?ss(t,st,s.hold):cl((t-st)/(e-st),0,1.15);const f=s.f||36;return[V(s.p).lerp(V(s.p2||s.p),k),V(s.l).lerp(V(s.l2||s.l),k),lp(f,s.f2||f,k)];}
function camAt(t){let i=0;while(i+1<SH.length&&t>=SH[i+1].t)i++;const s=SH[i];let[p,l,fv]=shotCam(i,t);let yaw=0;
  if(i>0&&!s.whip&&!s.cut){const k=(t-s.t)/(s.d||.35);if(k<1){const[q,m]=shotCam(i-1,t);const e=k*k*(3-2*k);p=q.lerp(p,e);l=m.lerp(l,e);}}
  const wd=.17;if(s.whip&&t-s.t<wd){const k=1-(t-s.t)/wd;yaw=1.15*k*k;}
  if(i+1<SH.length&&SH[i+1].whip&&SH[i+1].t-t<wd){const k=1-(SH[i+1].t-t)/wd;yaw=-1.15*k*k;}
  const w=ss(t,0,1)*(1-ss(t,62.5,62.98));p.x+=Math.sin(t*1.3)*.02*w;p.y+=Math.sin(t*1.7+1)*.016*w;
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
  hemi=new T.HemisphereLight('#fff3e2','#d8c4b0',1.7);scene.add(hemi);PL=faroSet(scene);
  skyW={n:skyTex([[0,'#0b0f3d'],[.3,'#1b2272'],[.55,'#3b3aa0'],[.75,'#7a57c0'],[1,'#c98ad0']]),d:skyTex([[0,'#3a2f8f'],[.35,'#a04fa8'],[.6,'#ff7f6b'],[1,'#ffd27a']]),m:skyTex([[0,'#4db8f0'],[.5,'#a5e0fa'],[1,'#ffeec2']])};out=document.createElement('canvas');out.width=W;out.height=H;o2=out.getContext('2d');return 1;};
const tmp=document.createElement('canvas');tmp.width=W/6;tmp.height=H/6;const tg=tmp.getContext('2d');
const ICON={};
function icon(k,p){const c=document.createElement('canvas');c.width=CW;c.height=CH;drawChar(c.getContext('2d'),k,p,.31);return c;}
const LUZ={n:['#c8d2ff',1.1,'#b8c0ff','#5a5a90',1.35],d:['#ffc08a',2.0,'#ffdcc8','#b07a86',1.6],m:['#fff2d8',2.35,'#eaf6ff','#e8cfa8',1.75],i:['#ffdcaa',1.7,'#ffe9cc','#b98a68',1.75]};
function env(t){const k=ST.sky||'n',L=LUZ[ST.in?(k==='m'?'m':'i'):k];scene.background=skyW[k];const X=cam.position.x;
  sun.color.set(L[0]);sun.intensity=L[1];hemi.color.set(L[2]);hemi.groundColor.set(L[3]);hemi.intensity=L[4];sun.position.set(X-4,ST.in?7:11,ST.in?9:11);sun.target.position.set(X,0,-.5);sun.target.updateMatrixWorld();}
function hideUnused(){for(const b of pool.values()){if(!b.used){b.mesh.visible=false;b.sh.visible=false;}b.used=0;}}
function draw3d(T0_,g){const t=remap(T0_);NOW=t;const c=setCam(t);acts(t);env(t);hideUnused();R.render(scene,cam);g.drawImage(gl,0,0);return{c};}
const proj=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H];};
// ---------- overlays
const txt=(g,s,x,y,sz,col,lw=.2,rot=0,sc=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);g.font=`${sz}px Lilita`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*lw;g.shadowColor='rgba(0,0,0,.45)';g.shadowOffsetY=sz*.05;g.shadowBlur=6;g.strokeText(s,0,0);g.shadowColor='transparent';g.fillStyle=col;g.fillText(s,0,0);g.restore();};
function rich(g,parts,x,y,sz,sc=1){g.save();g.translate(x,y);g.scale(sc,sc);g.font=`${sz}px Lilita`;const w=parts.map(p=>g.measureText(p[0]).width),W0=w.reduce((a,b)=>a+b,0);let X=-W0/2;const xs=w.map(v=>{const c=X+v/2;X+=v;return c;});g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*.22;parts.forEach((p,i)=>g.strokeText(p[0],xs[i],0));parts.forEach((p,i)=>{g.fillStyle=p[1];g.fillText(p[0],xs[i],0);});g.restore();}
const COLW={mano:'#ffd21f',quién:'#5fe8dc',reyes:'#ffd21f',desaparece:'#ff7a2e',vacía:'#9be0ff',mojada:'#5fd0ff',estrella:'#ff8a4a',mar:'#5fd0ff',otra:'#ffd21f',dónde:'#5fe8dc',olas:'#5fd0ff',luz:'#ffe04a',vayas:'#ff5a4d',solo:'#9be0ff',ola:'#5fd0ff',deshace:'#ff7a2e',suéltala:'#ff5a4d',volver:'#ff5a4d',entero:'#5cf08a',faro:'#ffe04a',tomi:'#ffd21f',amigo:'#ff5a6e',él:'#ffd21f',pueblo:'#5cf08a',llena:'#5cf08a',entrar:'#5cf08a',cerrarla:'#ff9a3e'};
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
  const abierta=(x,y,s,col,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(s*k,s*k);g.lineJoin='round';g.lineWidth=13;g.strokeStyle=INK;g.beginPath();g.moveTo(-120,-60);g.lineTo(-92,-104);g.lineTo(92,-104);g.lineTo(120,-60);g.closePath();g.fillStyle='#8a5a34';g.fill();g.stroke();g.restore();return()=>{g.save();g.translate(x,y);g.scale(s*k,s*k);g.lineJoin='round';g.lineWidth=13;g.strokeStyle=INK;g.beginPath();g.rect(-120,-60,240,170);g.fillStyle=col;g.fill();g.fillStyle='#ffd23e';g.fillRect(-22,-60,44,170);g.beginPath();g.rect(-120,-60,240,170);g.stroke();g.restore();};};
  // drops
  const gotas=(x,y,n,k)=>{for(let i=0;i<n;i++){const q=(t*1.3+i*.29)%1,X=x+((i*83)%k)-k/2,Y=y+q*q*330;g.save();g.translate(X,Y);g.globalAlpha=1-q*q;g.beginPath();g.moveTo(0,-26);g.bezierCurveTo(20,2,15,20,0,20);g.bezierCurveTo(-15,20,-20,2,0,-26);g.fillStyle='#7fd0ff';g.fill();g.lineWidth=7;g.strokeStyle=INK;g.stroke();g.restore();}};
  if(inR(t,2.7,3.54))txt(g,'?',250,610,300,'#ffd21f',.2,-.12+Math.sin(t*9)*.05,pop(t,2.78));
  if(inR(t,10.6,13.24)){const[a,b]=proj(BX,t<11.34?.95:1.12,0);gotas(a,b,t<11.34?5:7,t<11.34?190:420);}
  if(inR(t,12.44,13.24)){const[a,b]=proj(BX+.08,1.67,0);ring(g,a,b,125,120,pop(t,12.46),'#ffd21f',20);}
  if(inR(t,16.43,18.52)){dim(g,.62);const k1=pop(t,16.46),k2=pop(t,17.72),u=cl((t-16.72)/.42),v=t>18.02?back((t-18.02)/.35):0;const f1=abierta(W/2,640,2.2,'#e0263a',k1);
    if(u<1&&k1>.5){g.save();g.translate(W/2,lp(230,600,u*u));g.rotate(u*2);roscaPedazo(g,1.25);g.restore();}if(f1)f1();chip(g,'ENTRA',W/2-350,400,pop(t,16.6),'#fff','#e0263a',74,-.06);
    if(t>17.2){const m=pop(t,17.25);for(let i=0;i<3;i++){const q=(t*2.2+i/3)%1;g.globalAlpha=Math.sin(q*Math.PI);arrow(g,W/2,925+q*90,60,0,'#ffd21f',m*.62);g.globalAlpha=1;}}
    const f2=abierta(W/2,1330,2.2,'#2c7be5',k2);if(v>0){g.save();g.translate(W/2,lp(1300,1050,v));g.rotate(-.2);roscaPedazo(g,1.25);g.restore();}if(f2)f2();chip(g,'SALE',W/2+350,1110,pop(t,18.0),'#fff','#2c7be5',74,.06);}
  if(inR(t,19.45,20.5)){const[a,b]=proj(BX,.95,0);for(let i=0;i<3;i++){const q=((t-19.45)*1.5+i/3)%1;g.save();g.globalAlpha=Math.sin(q*Math.PI)*.95;g.translate(a,b-60-q*250);g.lineCap='round';for(const[w,c]of[[34,INK],[18,'#5fd0ff']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();for(let x=-150;x<=150;x+=10)g.lineTo(x,Math.sin(x*.045+t*6)*20);g.stroke();}g.restore();}}
  if(inR(t,20.5,22.64)||inR(t,50.38,50.8)){const on=inR(t,50.38,50.8)?1:LUZF(t);if(on>.1){const[a,b]=proj(4.2,6.05,-32);const[c,d]=proj(BX,.9,0);ring(g,a,b,118,118,on,'#ffe04a',12);ring(g,c,d,250,170,on,'#ffe04a',12);}}
  if(inR(t,23.5,23.8)){const[a,b]=proj(.24,1.4,.1);g.save();g.translate(a,b);g.rotate(t*2);g.scale(pop(t,23.5,.12),pop(t,23.5,.12));g.beginPath();for(let i=0;i<20;i++){const q=i*Math.PI/10,z=i%2?70:150;g.lineTo(Math.cos(q)*z,Math.sin(q)*z);}g.closePath();g.fillStyle='#ffe04a';g.fill();g.lineWidth=13;g.strokeStyle=INK;g.stroke();g.restore();}
  if(ST.gota)gotas(W/2+40,980,8,620);
  // the wave falls on the camera
  if(inR(t,28.98,29.62)){const u=(t-28.98)/.64,y=u<.35?lp(-H*.9,H*.35,ss(u,0,.35)):lp(H*.35,H*1.6,ss(u,.35,1));const R=rnd(5);g.save();g.beginPath();const E=[];for(let x=-60;x<=W+60;x+=90)E.push([x,y+Math.sin(x*.01+t*12)*60]);const T0=y-H*1.05;g.moveTo(-60,T0);E.forEach(([x,Y])=>g.lineTo(x,Y));g.lineTo(W+60,T0);g.closePath();const q=g.createLinearGradient(0,T0,0,y);q.addColorStop(0,'rgba(120,214,245,.0)');q.addColorStop(.35,'rgba(60,180,232,.9)');q.addColorStop(1,'rgba(31,143,208,.97)');g.fillStyle=q;g.fill();for(const[w,c]of[[24,INK],[0,'#fff']])for(const[x,Y]of E){const r=70+((x*7)%31+31)%31;g.beginPath();g.arc(x,Y,r+w/2,0,7);g.fillStyle=c;g.fill();}for(let i=0;i<26;i++){g.beginPath();g.arc(R()*W,y+60+R()*520*u+80,10+R()*22,0,7);g.fillStyle='#dff4ff';g.fill();g.lineWidth=7;g.strokeStyle=INK;g.stroke();}g.restore();}
  if(inR(t,38.72,39.1)){const[a,b]=proj(BX,.35,0),u=(t-38.72)/.38;for(let i=0;i<16;i++){const q=-Math.PI*(.08+.84*i/15),d=(180+((i*67)%5)*70)*(1-Math.pow(1-u,2));g.globalAlpha=1-u*.7;g.beginPath();g.arc(a+Math.cos(q)*d,b+Math.sin(q)*d+u*u*160,26*(1-u*.5),0,7);g.fillStyle=i%3?'#8fdcff':'#fff';g.fill();g.lineWidth=8;g.strokeStyle=INK;g.stroke();g.globalAlpha=1;}}
  if(inR(t,40.4,40.84))chip(g,'MAR',W/2,520,pop(t,40.42),'#fff','#2c6fd6',150,-.04);
  if(inR(t,42.59,46.49))marco(g,t,'ESA MAÑANA');
  if(inR(t,45.98,46.49))chip(g,'TOMI',800,560,pop(t,46.0),'#2b1d1a','#ffe04a',96,.06);
  if(inR(t,49.94,51.25))marco(g,t,'LAS PISTAS');
  if(inR(t,54.8,56.22))marco(g,t,'ANTES');
  imp(.04,.4,'#fff');imp(1.84,.45,'#ffd23e');imp(6.18,.4,'#fff');imp(10.52,.35,'#7fd0ff');imp(23.52,.3,'#ffe04a');imp(30.68,.4,'#7fd0ff');imp(34.23,.5,'#ff7a5a');imp(38.72,.5,'#8fdcff');imp(45.0,.45,'#ffd23e');imp(52.0,.5,'#ffd23e');imp(59.0,.5,'#fff');
  if(inR(t,51.25,52.46)){const u=ss(t,51.25,51.5);g.save();g.globalAlpha=.22*u;g.globalCompositeOperation='screen';g.translate(W/2,H*.5);g.rotate(t*.35);g.fillStyle='#ffe04a';for(let i=0;i<14;i++){const q=i*Math.PI/7;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(q)*1500,Math.sin(q)*1500);g.lineTo(Math.cos(q+.22)*1500,Math.sin(q+.22)*1500);g.fill();}g.restore();}
  const fl=(a,d,m)=>{const u=t-a;if(u>=0&&u<d){g.fillStyle=`rgba(255,250,235,${m*(1-u/d)})`;g.fillRect(0,0,W,H);}};for(const a of[39.1,42.59,46.49,49.94,50.38,50.8,51.25,54.8,58.08,62.98])fl(a,.18,.75);
  if(inR(t,59.97,62.98)){const m=ss(t,59.97,60.15)*(1-ss(t,62.86,62.98));g.save();g.globalAlpha=m;const q=g.createLinearGradient(0,0,0,900);q.addColorStop(0,'rgba(10,20,60,.8)');q.addColorStop(.75,'rgba(10,20,60,.5)');q.addColorStop(1,'rgba(10,20,60,0)');g.fillStyle=q;g.fillRect(0,0,W,900);ftxt(g,[['¿Y tú qué harías?','#fff']],352,108,cl(pop(t,59.99),0,1.2));const a=pop(t,60.86),o=pop(t,61.24),b=pop(t,61.36);if(a>0)txt(g,'ENTRAR',W/2,486,150,'#5cf08a',.22,-.02,a);if(o>0)txt(g,'o',W/2,588,74,'#fff',.22,0,o);if(b>0)txt(g,'CERRARLA',W/2,694,150,'#ff9a3e',.22,.02,b);g.restore();}
  const title=()=>{const q=g.createLinearGradient(0,0,0,800);q.addColorStop(0,'rgba(10,20,60,.82)');q.addColorStop(.7,'rgba(10,20,60,.45)');q.addColorStop(1,'rgba(10,20,60,0)');g.fillStyle=q;g.fillRect(0,0,W,800);ftxt(g,[['Y si de tu regalo','#fff']],325,112);ftxt(g,[['de Reyes saliera una','#fff']],446,100);ftxt(g,[['MANO','#ffd21f']],610,230);};
  const ta=t<2?1-ss(t,1.55,1.75):ss(t,63.1,63.4);if(ta>0){g.save();g.globalAlpha=ta;title();g.restore();}
  g.globalAlpha=1;g.drawImage(wm,860,140);
  if(CAPOFF)return;
  let i=-1;for(let k=0;k<words.length;k++)if(t>=words[k][1]-.02)i=k;
  if(i>=0&&t>.08&&!inR(t,59.97,61.9)&&!(t>DUR-.2)){const[w,a,b]=words[i];const nx=words[i+1]?words[i+1][1]:DUR;if(t<Math.max(b+.35,Math.min(nx,b+.4))||nx-b<.4){const key=w.toLowerCase().replace(/["¡!¿?…,.:]/g,'');const col=COLW[key]||'#fff';const loud=/^["¡¿]*([A-ZÁÉÍÓÚÑ]{2,}|20\d\d)/.test(w);const u=t-a;const sc=lp(.8,1,back(cl((u+.03)/.13)));txt(g,w.replace(/"/g,''),W/2+(loud?Math.sin(t*80)*7*Math.exp(-u*2):0),capY(t),loud?146:100,col,.22,loud?Math.sin(t*60)*.025*Math.exp(-u*2):0,sc);}}
}
let CAPOFF=0,loopFull;
const capY=t=>t>62.98||t<.62?1600:inR(t,16.43,18.52)?1640:inR(t,46.49,49.94)||inR(t,29.5,31.39)?1640:1500;
const sm=document.createElement('canvas');sm.width=W;sm.height=H;const sg=sm.getContext('2d');
const glow=(g,src)=>{tg.globalAlpha=1;tg.filter='blur(5px) brightness(1.02)';tg.drawImage(src,0,0,tmp.width,tmp.height);tg.filter='none';g.save();g.globalCompositeOperation='screen';g.globalAlpha=.13;g.drawImage(tmp,0,0,W,H);g.restore();};
window.frame=(i,q=.93)=>{const t=i/FPS,g=o2;g.globalAlpha=1;const LX=6/FPS;
  if(t>=DUR-LX-.001&&!loopFull){draw3d(0,g);glow(g,out);overlay(g,0);loopFull=document.createElement('canvas');loopFull.width=W;loopFull.height=H;loopFull.getContext('2d').drawImage(out,0,0);}
  draw3d(t,g);glow(g,out);
  overlay(g,t);if(loopFull&&t>=DUR-LX-.001){g.globalAlpha=cl((t-(DUR-LX)+1/FPS)/LX);g.drawImage(loopFull,0,0);g.globalAlpha=1;}
  return out.toDataURL('image/jpeg',q);};
