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
function skyTex(stops){const c=document.createElement('canvas');c.width=540;c.height=960;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,960);stops.forEach(([a,b])=>q.addColorStop(a,b));g.fillStyle=q;g.fillRect(0,0,540,960);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;}
let words,skyW,loopFull;
window.init=async()=>{
  await document.fonts.load('40px Lilita');words=await(await fetch('words.json')).json();
  wm=new Image();wm.src='wmark.png';await wm.decode();
  gl=document.createElement('canvas');R=new T.WebGLRenderer({canvas:gl,antialias:true,alpha:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
  scene=new T.Scene();cam=new T.PerspectiveCamera(36,W/H,.1,90);
  sun=new T.DirectionalLight('#fff',2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:13,bottom:-9,near:1,far:50});sun.shadow.bias=-.0008;sun.shadow.normalBias=.03;scene.add(sun,sun.target);
  hemi=new T.HemisphereLight('#fff3e2','#d8c4b0',1.7);scene.add(hemi);await loadSculta(...GLB);await loadKit(...KITS);PL=montanaSet(scene);
  skyW={d:skyTex([[0,'#3f9be8'],[.5,'#8fd0f7'],[1,'#ffe9cf']]),g:skyTex([[0,'#6d7fa8'],[.55,'#9db0cf'],[1,'#d6dfec']]),t:skyTex([[0,'#3e4a78'],[.55,'#7386b4'],[1,'#b7c6e2']]),p:skyTex([[0,'#1c2350'],[.55,'#3f4d8c'],[1,'#7f8cc4']]),pd:skyTex([[0,'#6f8fc4'],[.55,'#a9c0dc'],[1,'#e8dcc8']]),f:skyTex([[0,'#ff9a5a'],[.45,'#ffc583'],[1,'#fff0c4']])};
  out=document.createElement('canvas');out.width=W;out.height=H;o2=out.getContext('2d');return 1;};
const tmp=document.createElement('canvas');tmp.width=W/6;tmp.height=H/6;const tg=tmp.getContext('2d');
const LUZ={d:['#fff0cf',2.1,'#eef4ff','#c4d2ee',1.75],g:['#dfe8fb',1.35,'#dbe5f8','#a9b6d4',1.75],t:['#c9d6f8',1.3,'#c6d3f2','#8f9cc6',1.7],p:['#aebdf0',1.15,'#a6b4e6','#6a76ac',1.55],pd:['#ffedd0',1.8,'#e6edfa','#bccae6',1.7],f:['#ffd79a',2.3,'#fff0dc','#e6cdb8',1.75]};
function env(t){const k=ST.sky,L=LUZ[k];scene.background=skyW[k];const X=cam.position.x,q=RAYO;sun.color.set(L[0]);sun.intensity=L[1]+q*3;hemi.color.set(L[2]);hemi.groundColor.set(L[3]);hemi.intensity=L[4]+q;sun.position.set(X-6,12,9);sun.target.position.set(X,0,-1);sun.target.updateMatrixWorld();}
function hideUnused(){for(const b of pool.values()){if(!b.used){b.mesh.visible=false;b.sh.visible=false;}b.used=0;}}
function draw3d(t,g){NOW=t;const c=setCam(t);if(OPT.mov)past(t);acts(t);env(t);hideUnused();paint(c);g.drawImage(gl,0,0);return{c};}
const proj=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H];};
// ---------- overlays
const fit=(g,s,sz,max=960)=>{g.font=`${sz}px Lilita`;return Math.min(sz,sz*max/g.measureText(s).width);}; // big text for TV, never wider than the frame
const txt=(g,s,x,y,sz,col,lw=.2,rot=0,sc=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);g.font=`${sz}px Lilita`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*lw;g.shadowColor='rgba(0,0,0,.45)';g.shadowOffsetY=sz*.05;g.shadowBlur=6;g.strokeText(s,0,0);g.shadowColor='transparent';g.fillStyle=col;g.fillText(s,0,0);g.restore();};
function rich(g,parts,x,y,sz,sc=1){g.save();g.translate(x,y);g.scale(sc,sc);g.font=`${sz}px Lilita`;const w=parts.map(p=>g.measureText(p[0]).width),W0=w.reduce((a,b)=>a+b,0);let X=-W0/2;const xs=w.map(v=>{const c=X+v/2;X+=v;return c;});g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*.22;parts.forEach((p,i)=>g.strokeText(p[0],xs[i],0));parts.forEach((p,i)=>{g.fillStyle=p[1];g.fillText(p[0],xs[i],0);});g.restore();}
const COLW={hola:'#ffe04a',montaña:'#9be0ff',ayuda:'#ffd21f',niño:'#ffb45a',atrapado:'#ff9a3e',arriba:'#ffd21f',tormenta:'#7fd0ff',avisar:'#ffd21f',ninguno:'#5cf08a',veintisiete:'#ffd21f',tarde:'#ffd21f',año:'#ffd21f',subió:'#ffd21f',sube:'#ff5a4d',sabía:'#ff5a4d',amigo:'#ffb45a',rota:'#ff9a3e',linterna:'#ffd21f',ramón:'#ffb35a',aquí:'#ffd21f',él:'#ffd21f',nadie:'#9be0ff',cayó:'#ff5a4d',bastón:'#ffb45a',subir:'#5cf08a',avisaste:'#ffd21f',perdón:'#9be0ff',juntos:'#5cf08a',llegamos:'#5cf08a',bien:'#5cf08a',ojo:'#ffd21f',gritas:'#ffd21f'};
const ftxt=(g,parts,y,sz,sc=1)=>{g.font=`${sz}px Lilita`;const w=parts.reduce((a,p)=>a+g.measureText(p[0]).width,0);rich(g,parts,W/2,y,Math.min(sz,sz*960/w),sc);};


const dim=(g,a,c='20,8,44')=>{if(a>0){g.fillStyle=`rgba(${c},${a})`;g.fillRect(0,0,W,H);}};

const chip=(g,s,x,y,e,c='#fff',bg='#8f2230',sz=92,rot=0)=>{if(e<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(e,e);g.font=`${sz}px Lilita`;const w=g.measureText(s).width+sz*.7,h=sz*1.45;g.beginPath();g.roundRect(-w/2,-h/2,w,h,h*.3);g.fillStyle=bg;g.fill();g.lineWidth=13;g.strokeStyle=INK;g.stroke();g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,sz*.06);g.restore();};
const arrow=(g,x,y,L,rot,c,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.lineCap=g.lineJoin='round';for(const[w,q]of[[84,INK],[50,c]]){g.lineWidth=w;g.strokeStyle=q;g.beginPath();g.moveTo(0,-L/2);g.lineTo(0,L/2-6);g.moveTo(-78,L/2-84);g.lineTo(0,L/2);g.lineTo(78,L/2-84);g.stroke();}g.restore();};
// the mountain speaks in these moments: its balloon replaces the caption
const MUDA=[[3.98,5.05],[14.45,17.22],[35.7,37.18],[43.0,43.98],[44.88,46.68]];
function globo(g,x,y,a,b,e,L,t,to){if(e<=0)return;to=to||proj(PICO[0]+1.5,PICO[1]-3.2,PICO[2]+3);const n=26,q=rnd(Math.floor(t*10)+3),P=[];for(let i=0;i<n*2;i++){const w=i/(n*2)*6.283,k=i%2?1:1.13+q()*.08;P.push([Math.cos(w)*a*k,Math.sin(w)*b*k]);}
  g.save();g.translate(x,y);g.scale(e,e);g.lineJoin='round';const tx=to[0]-x,ty=to[1]-y,w=Math.atan2(ty/b,tx/a),d=.26;const cola=()=>{g.beginPath();g.moveTo(Math.cos(w-d)*a*.92,Math.sin(w-d)*b*.92);g.lineTo(tx,ty);g.lineTo(Math.cos(w+d)*a*.92,Math.sin(w+d)*b*.92);g.closePath();},st=()=>{g.beginPath();P.forEach(([u,v],i)=>g[i?'lineTo':'moveTo'](u,v));g.closePath();};
  g.strokeStyle=INK;g.lineWidth=26;cola();g.stroke();st();g.stroke();g.fillStyle='#fff';cola();g.fill();st();g.fill();
  const S=L.map(l=>{g.font=`${l[2]}px Lilita`;return Math.min(l[2],l[2]*a*1.72/g.measureText(l[0]).width);}),T0=S.reduce((u,v)=>u+v*1.02,0);let Y=-T0/2;g.textAlign='center';g.textBaseline='middle';L.forEach((l,i)=>{g.font=`${S[i]}px Lilita`;g.fillStyle=l[1];g.fillText(l[0],Math.sin(t*60+i)*3,Y+S[i]*.55);Y+=S[i]*1.02;});g.restore();}
const visto=(g,x,y,r,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.lineCap=g.lineJoin='round';for(const[w,c]of[[r*1.0,INK],[r*.56,'#4be07a']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(-r,0);g.lineTo(-r*.25,r*.75);g.lineTo(r*1.1,-r*.8);g.stroke();}g.restore();};
const corazon=(g,x,y,k,r)=>{if(k<=0)return;g.save();g.translate(x,y+r*r*60);g.scale(k,k);g.lineJoin='round';const Z=[[0,-60],[34,-14],[-26,34],[22,84],[0,150]];for(const d of[-1,1]){g.save();g.translate(d*r*58,0);g.rotate(d*r*.2);g.beginPath();g.moveTo(0,-60);if(d<0)g.bezierCurveTo(-40,-150,-190,-130,-170,-10);else g.bezierCurveTo(40,-150,190,-130,170,-10);g.bezierCurveTo(d*160,60,d*60,110,0,150);for(let i=3;i>=0;i--)g.lineTo(Z[i][0]*(r>0?1:0),Z[i][1]);g.closePath();g.fillStyle='#ff4a5e';if(r>0||d<0||1){g.lineWidth=20;g.strokeStyle=INK;if(r>0)g.stroke();}g.fill();g.restore();}if(!(r>0)){g.fillStyle='#ff4a5e';g.strokeStyle=INK;g.beginPath();g.moveTo(0,-60);g.bezierCurveTo(-40,-150,-190,-130,-170,-10);g.bezierCurveTo(-160,60,-60,110,0,150);g.bezierCurveTo(60,110,160,60,170,-10);g.bezierCurveTo(190,-130,40,-150,0,-60);g.closePath();g.lineWidth=20;g.stroke();g.fill();}g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.ellipse(-104-r*58,-62,22,32,.6,0,7);g.fill();g.restore();};
const lineas=(g,t)=>{const r=rnd(Math.floor(t*FPS/2)+9);g.save();g.translate(W/2,H*.47);g.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<30;i++){const q=r()*6.283,w=.006+r()*.012,z=690+r()*240;g.beginPath();g.moveTo(Math.cos(q)*z,Math.sin(q)*z);g.lineTo(Math.cos(q-w)*1500,Math.sin(q-w)*1500);g.lineTo(Math.cos(q+w)*1500,Math.sin(q+w)*1500);g.fill();}g.restore();};
const marco=(g,s,y2)=>{g.save();g.globalCompositeOperation='saturation';g.globalAlpha=.4;g.fillStyle='#7f8794';g.fillRect(0,0,W,H);g.restore();g.lineWidth=26;g.strokeStyle='rgba(235,246,255,.95)';g.strokeRect(13,13,W-26,H-26);chip(g,s,360,y2?250:300,1,'#fff','#2f5fa8',74,-.04);};
function overlay(g,t){
  const imp=(a,d,col)=>{const u=t-a;if(u<0||u>d)return;const r=rnd(Math.floor(u*FPS)+7);g.save();g.translate(W/2,H*.42);g.fillStyle=col;g.globalAlpha=1-u/d;for(let i=0;i<44;i++){const q=r()*6.283,w=.008+r()*.016,r0=560+r()*260;g.beginPath();g.moveTo(Math.cos(q)*r0,Math.sin(q)*r0);g.lineTo(Math.cos(q-w)*1500,Math.sin(q-w)*1500);g.lineTo(Math.cos(q+w)*1500,Math.sin(q+w)*1500);g.fill();}g.restore();};
  const fl=(a,d,m)=>{const u=t-a;if(u>=0&&u<d){g.fillStyle=`rgba(255,250,235,${m*(1-u/d)})`;g.fillRect(0,0,W,H);}};
  if(ST.nev>.55&&!inR(t,LOOP,99)){const k=(ST.nev-.4)*.42,q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,`rgba(214,226,248,${k*.5})`);q.addColorStop(.5,'rgba(214,226,248,0)');q.addColorStop(1,`rgba(232,240,255,${k})`);g.fillStyle=q;g.fillRect(0,0,W,H);g.strokeStyle='rgba(255,255,255,.5)';g.lineCap='round';for(let i=0;i<26;i++){const r=rnd(i*13+5),v=1500+r()*1300,x=((r()*1500+t*v)%1500)-200,y=r()*H+x*.18-150;g.lineWidth=3+r()*5;g.beginPath();g.moveTo(x,y);g.lineTo(x+70+r()*90,y+16+r()*18);g.stroke();}}
  // voice of the mountain: the words ARE the caption while it speaks
  if(inR(t,3.98,5.05))globo(g,540,470,400,250,pop(t,3.99,.22),[['¡AYUDA!','#e2141f',200]],t);
  if(inR(t,5.35,6.75)){const[a,b]=proj(PICO[0],PICO[1]-.4,PICO[2]);const k=pop(t,5.9);arrow(g,a+0,b-170+Math.sin(t*12)*22,190,0,'#ff3b30',k*.95);}
  if(inR(t,10.45,13.2)){const L=[[-1.2,1.62,.3],[-.42,1.6,.45],[.4,1.62,.45],[1.18,1.5,.3],[-.82,2.3,-.75],[0,2.25,-.75],[.82,2.27,-.75]];L.forEach(([x,y,z],i)=>{const[a,b]=proj(x,y,z);const s=t>=11.98+i*.05;if(!s)txt(g,String(i+1),a,b-52,118,'#ffd21f',.22,0,pop(t,10.5+i*.16,.2));else visto(g,a,b-50,34,pop(t,11.98+i*.05,.2));});if(t>12.2)chip(g,'7 DE 7',W/2,300,pop(t,12.22),'#fff','#1f9e5a',130,-.03);}
  if(inR(t,14.45,17.22))globo(g,540,500,475,330,pop(t,14.46,.25),t<15.7?[['¡BIENVENIDOS','#1f3f9a',124],['A LA CARRERA','#1f3f9a',118]]:[['A LA CARRERA','#1f3f9a',118],['¡2026!','#e2141f',230]],t);
  if(inR(t,17.6,18.7)){const[a,b]=proj(1.22,3.45,-5.9),k=pop(t,17.7);g.save();g.translate(a,b);g.scale(k,k);for(const[w,q]of[[40,INK],[22,'#ffd21f']]){g.lineWidth=w;g.strokeStyle=q;g.beginPath();g.ellipse(0,0,186,104,-.04,0,7);g.stroke();}g.restore();}
  if(inR(t,18.9,21.7)){const a=pop(t,19.0),b=pop(t,20.3),k=ss(t,20.0,20.6);chip(g,'2026',250,420,a,'#fff','#2f5fa8',128,-.03);if(k>0){g.save();g.lineCap='round';for(const[w,q]of[[46,INK],[24,'#fff']]){g.lineWidth=w;g.strokeStyle=q;g.beginPath();g.moveTo(430,420);g.lineTo(430+k*170,420);g.stroke();g.beginPath();g.moveTo(430+k*170-46,372);g.lineTo(430+k*170+6,420);g.lineTo(430+k*170-46,468);g.stroke();}g.restore();}chip(g,'2027',830,420,b,'#2b1d1a','#ffe04a',128,.03);if(t>20.9)chip(g,'1 AÑO TARDE',W/2,640,pop(t,20.95),'#fff','#c2183c',118,-.02);else if(a>0)chip(g,'¡HOLA!',250,610,pop(t,19.4),'#1f3f9a','#fff',92,.04);}
  if(inR(t,22.0,23.98))marco(g,'HACE UN AÑO');if(inR(t,23.0,23.98))globo(g,600,640,300,185,pop(t,23.02,.22),[['¡AYUDA!','#e2141f',145]],t,proj(CIM+1.6,.9,-2));
  if(inR(t,31.7,33.7)){const u=t-32.6,k=pop(t,31.75)*(1+.05*Math.sin(t*9));corazon(g,W/2,400,k,cl(u/.35));}
  if(inR(t,35.7,37.18))globo(g,560,440,470,270,pop(t,35.71,.22),[['¡ME GUSTA','#1f3f9a',132],['LA MAESTRA!','#ff4f9a',150]],t,[260,900]);
  if(inR(t,43.0,43.98))globo(g,540,450,400,245,pop(t,43.01,.2),[['¡AYUDA!','#e2141f',200]],t,[820,860]);
  if(inR(t,44.88,46.68))globo(g,540,400,470,275,pop(t,44.9,.2),t<45.86?[['¡AGUANTA,','#1f3f9a',140],['TOMI!','#e2141f',205]]:[['¡YA VOY!','#1f3f9a',205]],t,[860,820]);
  if(inR(t,47.0,49.72)||inR(t,51.0,53.86))marco(g,'HACE UN AÑO');if(inR(t,49.72,51))marco(g,'HACE UN AÑO',1);
  if(t>=53.55&&t<53.86)dim(g,ss(t,53.55,53.84),'10,14,40');if(inR(t,53.86,54.3))dim(g,1-ss(t,53.86,54.3),'10,14,40');
  if(inR(t,54.1,55.0))chip(g,'HOY',W/2,330,pop(t,54.12),'#2b1d1a','#ffe04a',130,-.03);
  if(inR(t,61.98,63.0))lineas(g,t);
  imp(.95,.35,'#fff');imp(4.02,.45,'#fff');imp(12.0,.4,'#8affb0');imp(14.48,.4,'#fff');imp(35.72,.4,'#fff');imp(43.02,.4,'#fff');imp(44.92,.4,'#fff');imp(47.86,.4,'#ffd23e');imp(53.4,.45,'#ff7a5a');imp(64.95,.45,'#ffd23e');
  for(const a of[7.36,7.86,10.32,40.9,59.88,63.0,LOOP])fl(a,.16,.7);
  // personal question, then the line that asks to send it
  if(inR(t,66.1,LOOP)){const m=ss(t,66.1,66.3)*(1-ss(t,LOOP-.12,LOOP));g.save();g.globalAlpha=m;const q=g.createLinearGradient(0,0,0,900);q.addColorStop(0,'rgba(10,20,60,.85)');q.addColorStop(.75,'rgba(10,20,60,.55)');q.addColorStop(1,'rgba(10,20,60,0)');g.fillStyle=q;g.fillRect(0,0,W,900);
    if(t<68.52){const a=cl(pop(t,66.14),0,1.1),b=cl(pop(t,66.95),0,1.1),c=cl(pop(t,67.68),0,1.1);if(a>0)ftxt(g,[['¿Quién de tu casa','#fff']],330,128,a);if(b>0)ftxt(g,[['nunca avisa que','#fff']],475,130,b);if(c>0)ftxt(g,[['LLEGÓ BIEN?','#5cf08a']],640,172,c);}
    else{const a=cl(pop(t,68.56),0,1.1),b=cl(pop(t,69.12),0,1.1),c=cl(pop(t,69.7),0,1.1);if(a>0)ftxt(g,[['Mándaselo a','#fff']],330,134,a);if(b>0)ftxt(g,[['quien te espera','#fff']],475,134,b);if(c>0)ftxt(g,[['DESPIERTO','#ffd21f']],640,178,c);}g.restore();}
  const title=()=>{const q=g.createLinearGradient(0,0,0,800);q.addColorStop(0,'rgba(10,20,60,.82)');q.addColorStop(.7,'rgba(10,20,60,.45)');q.addColorStop(1,'rgba(10,20,60,0)');g.fillStyle=q;g.fillRect(0,0,W,800);ftxt(g,[['Y quién pide','#fff']],310,124);ftxt(g,[['AYUDA','#ffd21f']],485,270);ftxt(g,[['desde la montaña','#fff']],655,116);};
  const ta=t<2?1-ss(t,1.4,1.55):ss(t,71.75,72.05);if(ta>0){g.save();g.globalAlpha=ta;title();g.restore();}
  g.globalAlpha=1;g.drawImage(wm,860,140);
  let i=-1;for(let k=0;k<words.length;k++)if(t>=words[k][1]-.02)i=k;
  if(i>=0&&t>.08&&!inR(t,66.1,LOOP)&&!MUDA.some(([a,b])=>t>=a&&t<b)&&!(t>DUR-.2)){const[w,a,b]=words[i];const nx=words[i+1]?words[i+1][1]:DUR;if(t<Math.max(b+.35,Math.min(nx,b+.4))||nx-b<.4){const key=w.toLowerCase().replace(/["¡!¿?…,.:]/g,'');const col=COLW[key]||'#fff';const loud=/^["¡¿]*([A-ZÁÉÍÓÚÑ]{2,}|20\d\d)/.test(w);const u=t-a;const sc=lp(.8,1,back(cl((u+.03)/.13)));txt(g,w.replace(/"/g,''),W/2+(loud?Math.sin(t*80)*7*Math.exp(-u*2):0),capY(t),fit(g,w.replace(/"/g,''),loud?170:124),col,.22,loud?Math.sin(t*60)*.025*Math.exp(-u*2):0,sc);}}
}
const capY=t=>t>LOOP||t<1.55?1690:inR(t,1.55,2.58)?1700:inR(t,5.05,8.15)?1090:inR(t,8.15,10.32)?1640:inR(t,38.3,40.9)?500:inR(t,13.24,14.45)?1205:inR(t,17.22,18.7)?1115:inR(t,18.7,21.74)?1650:inR(t,43.98,46.9)?1710:1560;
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
