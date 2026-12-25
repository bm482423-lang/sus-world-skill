const V=a=>new T.Vector3(...a);
function shotCam(i,t){const s=SH[i],e=i+1<SH.length?SH[i+1].t:DUR;const st=Math.max(0,s.t);let k=s.hold?ss(t,st,s.hold):cl((t-st)/(e-st),0,1.15);const f=s.f||36;return[V(s.p).lerp(V(s.p2||s.p),k),V(s.l).lerp(V(s.l2||s.l),k),lp(f,s.f2||f,k)];}
function camAt(t){let i=0;while(i+1<SH.length&&t>=SH[i+1].t)i++;const s=SH[i];let[p,l,fv]=shotCam(i,t);let yaw=0;
  if(i>0&&!s.whip&&!s.cut){const k=(t-s.t)/(s.d||.35);if(k<1){const[q,m]=shotCam(i-1,t);const e=k*k*(3-2*k);p=q.lerp(p,e);l=m.lerp(l,e);}}
  const wd=.17;if(s.whip&&t-s.t<wd){const k=1-(t-s.t)/wd;yaw=1.15*k*k;}
  if(i+1<SH.length&&SH[i+1].whip&&SH[i+1].t-t<wd){const k=1-(SH[i+1].t-t)/wd;yaw=-1.15*k*k;}
  const w=ss(t,0,1)*(1-ss(t,63.2,63.34));p.x+=Math.sin(t*1.3)*.02*w;p.y+=Math.sin(t*1.7+1)*.016*w;
  for(const q of SH)if(q.sh){const u=t-q.sh;if(u>=0&&u<.9&&t>=q.t-.01&&t<(SH[SH.indexOf(q)+1]?.t??DUR)){const a=.11*Math.exp(-u*5)*Math.min(1,p.distanceTo(l)/4);l.x+=Math.sin(u*70)*a;l.y+=Math.cos(u*83)*a;}}
  
  if(yaw){const d=l.clone().sub(p);d.applyAxisAngle(new T.Vector3(0,1,0),yaw);l=p.clone().add(d);}
  return{p,l,yaw,f:fv};}
function setCam(t){const c=camAt(t);cam.fov=c.f;cam.updateProjectionMatrix();cam.position.copy(c.p);cam.lookAt(c.l);cam.updateMatrixWorld();return c;}
function skyTex(stops){const c=document.createElement('canvas');c.width=540;c.height=960;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,960);stops.forEach(([a,b])=>q.addColorStop(a,b));g.fillStyle=q;g.fillRect(0,0,540,960);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;}
let words,skyN,skyD,loopImg;
window.init=async()=>{
  for(const f of['Lilita','Marker','Brush'])await document.fonts.load('40px '+f,'AÑ');words=await(await fetch('words.json')).json();
  wm=new Image();wm.src='wmark.png';await wm.decode();
  gl=document.createElement('canvas');R=new T.WebGLRenderer({canvas:gl,antialias:true,alpha:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
  scene=new T.Scene();cam=new T.PerspectiveCamera(36,W/H,.1,90);
  sun=new T.DirectionalLight('#fff',2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:13,bottom:-9,near:1,far:50});sun.shadow.bias=-.0008;sun.shadow.normalBias=.03;scene.add(sun,sun.target);
  hemi=new T.HemisphereLight('#fff3e2','#d8c4b0',1.7);scene.add(hemi);PL=reyesSet(scene);
  skyN=skyTex([[0,'#0a1145'],[.35,'#1d2b86'],[.6,'#4340a8'],[.8,'#8a56b8'],[1,'#d97fae']]);skyD=skyTex([[0,'#58b7ee'],[.4,'#a6dcf5'],[.65,'#ffe3b0'],[1,'#ffb58a']]);out=document.createElement('canvas');out.width=W;out.height=H;o2=out.getContext('2d');return 1;};
const tmp=document.createElement('canvas');tmp.width=W/6;tmp.height=H/6;const tg=tmp.getContext('2d');
const ICON={};
function icon(k,p){const c=document.createElement('canvas');c.width=CW;c.height=CH;drawChar(c.getContext('2d'),k,p,.31);return c;}
function env(t){const D=ST.dawn,X=cam.position.x;scene.background=D?skyD:skyN;
  sun.color.set(D?'#fff0cf':'#ffe2c0');sun.intensity=D?2.3:1.75;hemi.color.set(D?'#ffffff':'#d8d2ff');hemi.groundColor.set(D?'#e8c9a8':'#a884b0');hemi.intensity=D?1.8:1.75;sun.position.set(X-5,11,10);sun.target.position.set(X,0,0);sun.target.updateMatrixWorld();}
function hideUnused(){for(const b of pool.values()){if(!b.used){b.mesh.visible=false;b.sh.visible=false;}b.used=0;}}
function draw3d(T0_,g){const t=remap(T0_);NOW=t;const c=setCam(t);acts(t);env(t);hideUnused();R.render(scene,cam);g.drawImage(gl,0,0);return{c};}
const proj=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H];};
// ---------- overlays
const txt=(g,s,x,y,sz,col,lw=.2,rot=0,sc=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);g.font=`${sz}px Lilita`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*lw;g.shadowColor='rgba(0,0,0,.45)';g.shadowOffsetY=sz*.05;g.shadowBlur=6;g.strokeText(s,0,0);g.shadowColor='transparent';g.fillStyle=col;g.fillText(s,0,0);g.restore();};
function rich(g,parts,x,y,sz,sc=1){g.save();g.translate(x,y);g.scale(sc,sc);g.font=`${sz}px Lilita`;const w=parts.map(p=>g.measureText(p[0]).width),W0=w.reduce((a,b)=>a+b,0);let X=-W0/2;const xs=w.map(v=>{const c=X+v/2;X+=v;return c;});g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*.22;parts.forEach((p,i)=>g.strokeText(p[0],xs[i],0));parts.forEach((p,i)=>{g.fillStyle=p[1];g.fillText(p[0],xs[i],0);});g.restore();}
const COLW={piedra:'#ff5a4d',vuela:'#5cd0ff',reyes:'#ffd21f',mentira:'#ff5a4d',pesa:'#ff5a4d',pelo:'#ffd21f',pum:'#ff5a4d',rojo:'#ff5a4d',menos:'#ff9a3c',grande:'#ffd21f',cae:'#ff5a4d',otra:'#ff5a4d',año:'#ffd21f',nada:'#ff5a4d',lágrima:'#6cc0ff',rompió:'#ff5a4d',vacíos:'#9be0ff',lu:'#ffd21f',bici:'#ff8ac0',verdad:'#5cf08a',dos:'#ffd21f',muy:'#ff9a3c'};
const ftxt=(g,parts,y,sz,sc=1)=>{g.font=`${sz}px Lilita`;const w=parts.reduce((a,p)=>a+g.measureText(p[0]).width,0);rich(g,parts,W/2,y,Math.min(sz,sz*960/w),sc);};


const crossX=(g,x,y,r,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.lineCap='round';for(const[w,c]of[[r*.62,INK],[r*.36,'#ff3b30']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(-r,-r);g.lineTo(r,r);g.moveTo(r,-r);g.lineTo(-r,r);g.stroke();}g.restore();};
const tick=(g,x,y,r,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.lineCap=g.lineJoin='round';for(const[w,c]of[[r*.62,INK],[r*.36,'#58d66b']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(-r,0);g.lineTo(-r*.25,r*.75);g.lineTo(r*1.1,-r*.8);g.stroke();}g.restore();};
const ring=(g,x,y,rx,ry,k,c='#ffd21f',lw=20)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);for(const[w,q]of[[lw*1.7,INK],[lw,c]]){g.lineWidth=w;g.strokeStyle=q;g.beginPath();g.ellipse(0,0,rx,ry,0,0,7);g.stroke();}g.restore();};
const dim=(g,a,c='20,8,44')=>{if(a>0){g.fillStyle=`rgba(${c},${a})`;g.fillRect(0,0,W,H);}};

const chip=(g,s,x,y,e,c='#fff',bg='#8f2230',sz=92,rot=0)=>{if(e<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(e,e);g.font=`${sz}px Lilita`;const w=g.measureText(s).width+sz*.7,h=sz*1.45;g.beginPath();g.roundRect(-w/2,-h/2,w,h,h*.3);g.fillStyle=bg;g.fill();g.lineWidth=13;g.strokeStyle=INK;g.stroke();g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,sz*.06);g.restore();};
const arrow=(g,x,y,L,rot,c,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.lineCap=g.lineJoin='round';for(const[w,q]of[[84,INK],[50,c]]){g.lineWidth=w;g.strokeStyle=q;g.beginPath();g.moveTo(0,-L/2);g.lineTo(0,L/2-6);g.moveTo(-78,L/2-84);g.lineTo(0,L/2);g.lineTo(78,L/2-84);g.stroke();}g.restore();};
const marco=(g,t,s)=>{g.lineWidth=26;g.strokeStyle='rgba(255,246,218,.95)';g.strokeRect(13,13,W-26,H-26);const q=g.createRadialGradient(W/2,H/2,620,W/2,H/2,1150);q.addColorStop(0,'rgba(40,16,70,0)');q.addColorStop(1,'rgba(40,16,70,.6)');g.fillStyle=q;g.fillRect(0,0,W,H);chip(g,s,300,330,1,'#2b1d1a','#ffe04a',74,-.04);};
// the letter, full screen. o: {y,s,rot,l1,l2,l3 states}
const hw=(g,s,x,y,sz,c,k=1)=>{if(k<=0)return 0;g.save();g.font=`${sz}px Marker`;g.textAlign='left';g.textBaseline='alphabetic';const w=g.measureText(s).width;g.beginPath();g.rect(x-10,y-sz*1.2,(w+20)*k,sz*1.7);g.clip();g.fillStyle=c;g.fillText(s,x,y);g.restore();return w*k;};
const wd=(g,s,sz)=>{g.font=`${sz}px Marker`;return g.measureText(s).width;};
const raya=(g,x0,x1,y,k,c='#e2141f',lw=20)=>{if(k<=0)return;g.save();g.lineCap='round';g.lineWidth=lw;g.strokeStyle=c;g.beginPath();g.moveTo(x0,y);const n=8;for(let i=1;i<=n*k;i++)g.lineTo(lp(x0,x1,i/n),y+(i%2?-9:7));g.stroke();g.restore();};
const AZ='#2f5fc4',VE='#0b8a45',YB=[500,800,1110];
function carta(g,t,f){const k=back(cl((t-f.a)/.22)),z=1+(t-f.a)*.03;dim(g,.62*cl((t-f.a)/.12),'16,10,50');g.save();g.translate(W/2,880+(1-k)*900);g.rotate((f.rot??-.025)+Math.sin(t*1.7)*.008);g.scale(z*(f.s||1),z*(f.s||1));g.translate(-W/2,-880);
  g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=30;g.shadowOffsetY=18;g.beginPath();g.roundRect(80,250,920,1010,22);g.fillStyle='#fffaf0';g.fill();g.shadowColor='transparent';g.lineWidth=16;g.strokeStyle=INK;g.stroke();g.lineWidth=5;g.strokeStyle='#bcd3ea';for(const y of YB){g.beginPath();g.moveTo(120,y+34);g.lineTo(960,y+34);g.stroke();}
  g.fillStyle='#e2141f';g.font='58px Marker';g.textAlign='center';g.fillText('Queridos Reyes:',W/2,340);
  f.d(g,t);g.restore();}
const L1='QUIERO UNA BICI',L3='LU NO QUIERE NADA';
const linea2=(g,k=1)=>{hw(g,'ME PORTÉ',130,YB[1],98,AZ);const x=172+wd(g,'ME PORTÉ',98);if(k<0){hw(g,'BIEN',x,YB[1],98,AZ);return x;}hw(g,'BIEN',x,YB[1],98,'#9fb0d6');raya(g,x-6,x+wd(g,'BIEN',98)+8,YB[1]-34,1);hw(g,'más o menos',x-235,YB[1]+118,80,'#e2141f',k);return x;};
const mano=(g,x,y,r=70)=>{g.save();g.strokeStyle=INK;g.lineWidth=62;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+90,y+240,x+40,y+760);g.stroke();g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=INK;g.fill();g.restore();};
const pen=(g,x,y,k=2)=>{g.save();g.translate(x,y);g.rotate(.55);lapiz(g,k);g.restore();};
const pesa=(g,x,y,k,s)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.lineJoin='round';g.lineWidth=16;g.strokeStyle=INK;g.beginPath();g.arc(0,-150,62,0,7);g.lineWidth=60;g.stroke();g.strokeStyle='#5a6078';g.lineWidth=30;g.stroke();g.beginPath();g.moveTo(-150,-110);g.lineTo(150,-110);g.lineTo(220,150);g.lineTo(-220,150);g.closePath();g.fillStyle='#5a6078';g.fill();g.lineWidth=18;g.strokeStyle=INK;g.stroke();g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.moveTo(-135,-92);g.lineTo(-80,-92);g.lineTo(-130,132);g.lineTo(-196,132);g.fill();txt(g,s,0,30,s.length>4?76:120,'#ffd21f',.2);g.restore();};
const globoTxt=(g,x,y,k,s)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.lineWidth=14;g.strokeStyle=INK;g.fillStyle='#fff';g.beginPath();g.roundRect(-230,-110,460,200,70);g.fill();g.stroke();g.beginPath();g.moveTo(20,84);g.lineTo(70,170);g.lineTo(90,80);g.fillStyle='#fff';g.fill();g.stroke();g.fillRect(16,66,80,20);g.fillStyle='#e2141f';g.font='110px Lilita';g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,-6);g.restore();};
function overlay(g,t){
  const imp=(a,d,col)=>{const u=t-a;if(u<0||u>d)return;const r=rnd(Math.floor(u*FPS)+7);g.save();g.translate(W/2,H*.42);g.fillStyle=col;g.globalAlpha=1-u/d;for(let i=0;i<44;i++){const q=r()*6.283,w=.008+r()*.016,r0=560+r()*260;g.beginPath();g.moveTo(Math.cos(q)*r0,Math.sin(q)*r0);g.lineTo(Math.cos(q-w)*1500,Math.sin(q-w)*1500);g.lineTo(Math.cos(q+w)*1500,Math.sin(q+w)*1500);g.fill();}g.restore();};
  const luT=t=>{const[a,b]=proj(LX_-.12,.72,.3);return[a,b];};
  if(inR(t,8.2,10.35)){const y=9.74;const[a,b]=proj(-6.35,1.28+(t>y?-Math.pow((t-y)*3.1,2)*1.2:0),.62);if(t>8.96&&b<1900){g.save();g.translate(a,b);g.rotate(-.1);const k=pop(t,8.96,.2);g.scale(k,k);g.lineWidth=12;g.strokeStyle='#e2141f';g.fillStyle='rgba(255,250,240,.94)';g.beginPath();g.roundRect(-225,-62,450,124,18);g.fill();g.stroke();g.fillStyle='#e2141f';g.font='96px Lilita';g.textAlign='center';g.textBaseline='middle';g.fillText('MENTIRA',0,6);g.restore();}
    if(t>9.74)pesa(g,W/2,lp(-300,900,Math.min(1,Math.pow((t-9.74)/.2,2))),1.35,'1 TON');}
  if(inR(t,10.39,12.5)){const k=pop(t,10.9);if(k>0){g.save();g.translate(W/2-150,360);g.rotate(-.04);g.scale(k,k);paper(g,'pelo',560,290);g.restore();}}
  if(inR(t,15.65,18.17))carta(g,t,{a:15.65,d:(g,t)=>{hw(g,L1,130,YB[0],86,AZ);const k=cl((t-17.05)/.75);if(t<16.95){linea2(g,-1);const x=172+wd(g,'ME PORTÉ',98);raya(g,x-6,x+wd(g,'BIEN',98)+8,YB[1]-34,cl((t-16.45)/.4));pen(g,x+wd(g,'BIEN',98)*cl((t-16.45)/.4),YB[1]-30);}else{const x=linea2(g,k);pen(g,x-235+wd(g,'más o menos',80)*k,YB[1]+118);}hw(g,L3,130,YB[2]+30,76,AZ);mano(g,130+wd(g,'LU NO QUIERE ',76)+wd(g,'NADA',76)/2,YB[2]+4,wd(g,'NADA',76)/2+8);}});
  if(inR(t,27.0,28.31))carta(g,t,{a:27.0,d:(g,t)=>{hw(g,L1,130,YB[0],86,AZ);linea2(g);hw(g,L3,130,YB[2]+30,76,AZ);mano(g,130+wd(g,'LU NO QUIERE ',76)+wd(g,'NADA',76)/2,YB[2]+4,wd(g,'NADA',76)/2+8);ring(g,W/2-30,YB[0]-30,430,82,pop(t,27.2),'#ffd21f',18);tick(g,200,YB[0]+100,50,pop(t,27.95,.2));}});
  if(inR(t,28.31,29.87))marco(g,t,'HACE UN AÑO');
  if(inR(t,29.87,32.62))carta(g,t,{a:29.87,s:1+.14*ss(t,31,32),d:(g,t)=>{hw(g,L1,130,YB[0],86,AZ);tick(g,200,YB[0]+100,50,1);linea2(g);tick(g,200,YB[1]+100,50,pop(t,30.1,.2));const m=ss(t,30.75,31.15);hw(g,L3,130,YB[2]+30,76,AZ);if(m<1)mano(g,130+wd(g,'LU NO QUIERE ',76)+wd(g,'NADA',76)/2+m*600,YB[2]+4+m*600,wd(g,'NADA',76)/2+8);ring(g,W/2-10,YB[2]+4,448,84,pop(t,31.25),'#ff3b30',20);}});
  if(inR(t,35.8,40.25))marco(g,t,'EL AÑO PASADO');
  if(inR(t,37.24,37.8)){const u=t-37.24,[a,b]=proj(-6.92,2.05,.35),r=rnd(13);for(let i=0;i<15;i++){const q=r()*6.28,v=300+r()*620,x=a+Math.cos(q)*v*u*(1.6-u),y=b+Math.sin(q)*v*u*(1.6-u)+900*u*u,s=22+r()*30;g.save();g.translate(x,y);g.rotate(q+u*9);g.beginPath();g.moveTo(-s,0);g.quadraticCurveTo(0,-s,s,-s*.2);g.lineTo(s*.2,s*.8);g.closePath();g.fillStyle='#e2141f';g.fill();g.lineWidth=8;g.strokeStyle=INK;g.stroke();g.restore();}}
  if(inR(t,39.4,40.2)){const[a,b]=proj(HX-.95,1.5,HZ+.55);ring(g,a,b,175,130,pop(t,39.45),'#9be0ff',18);}
  if(inR(t,41.95,42.75)){marco(g,t,'EL GLOBO ROTO');const[a,b]=proj(1.55-.14,.56,.35);ring(g,a,b,120,130,pop(t,42.05,.2),'#ff3b30',18);}
  if(inR(t,42.75,43.5)){marco(g,t,'LA GRIETA');}
  if(inR(t,44.4,45.55)){marco(g,t,'ESA TARDE');const[a,b]=proj(BENCH[0]+.45,1.9,BENCH[2]);globoTxt(g,a-60,b-60,pop(t,44.5,.2),'¡NADA!');}
  if(inR(t,45.55,49.05))carta(g,t,{a:45.55,d:(g,t)=>{const e=cl((t-48.05)/.8);g.save();g.globalAlpha=1-.86*e;hw(g,L1,130,YB[0],86,AZ);g.restore();linea2(g);hw(g,L3,130,YB[2]+30,76,AZ);
    if(t<47.4){const q=Math.max(0,t-45.6),P=[[880,560],[900,930],[200,935],[880,1210]],i=Math.min(3,Math.floor(q/.42)),n=Math.min(3,i+1),u=cl((q/.42-i-.45)/.5);pen(g,lp(P[i][0],P[n][0],u),lp(P[i][1],P[n][1],u));}
    else{const x=130+e*wd(g,L1,86)*.94;const j=Math.sin(t*42)*34;g.save();g.translate(x+j,YB[0]-24);g.rotate(3.4);g.translate(0,500);lapiz(g,2);g.restore();const r=rnd(3);for(let i=0;i<14*e;i++){g.fillStyle='#ff8ac0';g.beginPath();g.ellipse(130+r()*760*e,YB[0]+20+r()*46,11,6,r()*3,0,7);g.fill();}}}});
  if(inR(t,50.31,51.67))carta(g,t,{a:50.31,d:(g,t)=>{g.save();g.globalAlpha=.14;hw(g,L1,130,YB[0],86,AZ);g.restore();const s='QUE NO ME OLVIDEN',k=cl((t-50.5)/.62),w=wd(g,s,80);hw(g,s,130,YB[0]-2,80,VE,k);linea2(g);hw(g,L3,130,YB[2]+30,76,AZ);const a=wd(g,'LU ',76),b=wd(g,'NO',76),c=wd(g,'LU NO QUIERE ',76),d=wd(g,'NADA',76),r1=cl((t-51.18)/.12),r2=cl((t-51.34)/.14);raya(g,130+a-6,130+a+b+6,YB[2]+10,r1,'#0b8a45',24);raya(g,130+c-6,130+c+d+6,YB[2]+10,r2,'#0b8a45',24);
    if(t<51.14)pen(g,130+w*k,YB[0]);else pen(g,130+(r2>0?c+d*r2:a+b*r1),YB[2]+10);}});
  if(inR(t,55.9,56.95)){[-.52,.3].forEach((x,i)=>{const[a,b]=proj(HX-.6+x,1.05,HZ+1.35);arrow(g,a,b-190+Math.sin(t*9)*12,150,0,i?'#5cd0ff':'#ffd21f',pop(t,55.94+i*.16,.2));txt(g,String(i+1),a,b-330,130,i?'#5cd0ff':'#ffd21f',.22,0,pop(t,55.94+i*.16,.2));});}
  if(inR(t,60.72,62.42))chip(g,'UN AÑO DESPUÉS',W/2,360,pop(t,60.76),'#2b1d1a','#ffe04a',100,-.03);
  if(inR(t,62.42,63.34))carta(g,t,{a:62.36,d:(g,t)=>{const k=cl((t-62.5)/.3),q=cl((t-63.1)/.2);hw(g,'ME PORTÉ',130,YB[1]-40,112,AZ,k);hw(g,'MUY BIEN',130,YB[1]+110,150,'#e2141f',q);if(q>.98)pesa(g,W/2,-200,0,'');pen(g,130+(q>0?wd(g,'MUY BIEN',150)*q:wd(g,'ME PORTÉ',112)*k),q>0?YB[1]+110:YB[1]-40);}});
  imp(2.2,.45,'#fff');imp(9.92,.35,'#ff5a4d');imp(12.53,.45,'#ffd23e');imp(24.87,.45,'#fff');imp(37.25,.4,'#fff');imp(43.9,.5,'#ffd23e');imp(63.36,.25,'#fff');
  const fl=(a,d,m)=>{const u=t-a;if(u>=0&&u<d){g.fillStyle=`rgba(255,250,235,${m*(1-u/d)})`;g.fillRect(0,0,W,H);}};for(const a of[28.31,35.8,37.85,40.25,41.95,42.75,43.5,44.4,45.55,53.33,60.72])fl(a,.18,.75);fl(63.34,.14,.6);
  if(inR(t,56.95,60.72)){const m=ss(t,56.95,57.15)*(1-ss(t,60.6,60.72));g.save();g.globalAlpha=m;const q=g.createLinearGradient(0,0,0,900);q.addColorStop(0,'rgba(20,8,44,.8)');q.addColorStop(.75,'rgba(20,8,44,.5)');q.addColorStop(1,'rgba(20,8,44,0)');g.fillStyle=q;g.fillRect(0,0,W,900);ftxt(g,[['Si algo te duele…','#fff']],352,104,cl(pop(t,57.42),0,1.2));const a=pop(t,58.43),o=pop(t,58.93),b=pop(t,59.0);if(a>0)txt(g,'DECIRLO',W/2,484,150,'#5cf08a',.22,-.02,a);if(o>0)txt(g,'o',W/2,584,74,'#fff',.22,0,o);if(b>0)txt(g,'CALLARLO',W/2,688,150,'#ff8ac0',.22,.02,b);g.restore();}
  const title=()=>{const q=g.createLinearGradient(0,0,0,760);q.addColorStop(0,'rgba(20,8,44,.85)');q.addColorStop(.7,'rgba(20,8,44,.5)');q.addColorStop(1,'rgba(20,8,44,0)');g.fillStyle=q;g.fillRect(0,0,W,760);ftxt(g,[['Y si tu carta','#fff']],345,104);ftxt(g,[['a los ','#fff'],['REYES','#ffd21f']],462,146);ftxt(g,[['pesara una ','#fff'],['TONELADA','#ff5a4d']],590,118);};
  const ta=t<2?1-ss(t,.77,.87):ss(t,63.4,63.55);if(ta>0){g.save();g.globalAlpha=ta;title();g.restore();}
  g.globalAlpha=1;g.drawImage(wm,860,140);
  if(CAPOFF)return;
  let i=-1;for(let k=0;k<words.length;k++)if(t>=words[k][1]-.02)i=k;
  if(i>=0&&t>.08&&!(t>DUR-.2)){const[w,a,b]=words[i];const nx=words[i+1]?words[i+1][1]:DUR;if(t<Math.max(b+.35,Math.min(nx,b+.4))||nx-b<.4){const key=w.toLowerCase().replace(/["¡!¿?…,.:]/g,'');const col=COLW[key]||'#fff';const loud=/^["¡¿]*([A-ZÁÉÍÓÚÑ]{2,}|20\d\d)/.test(w);const u=t-a;const sc=lp(.8,1,back(cl((u+.03)/.13)));txt(g,w.replace(/"/g,''),W/2+(loud?Math.sin(t*80)*7*Math.exp(-u*2):0),capY(t),loud?146:100,col,.22,loud?Math.sin(t*60)*.025*Math.exp(-u*2):0,sc);}}
}
let CAPOFF=0,loopFull;
const capY=t=>inR(t,56.95,60.72)||t<.87||t>63.34?1650:inR(t,15.65,18.17)||inR(t,27,28.31)||inR(t,29.87,32.62)||inR(t,45.55,49.05)||inR(t,50.31,51.67)||inR(t,62.42,63.34)?1490:inR(t,34.68,35.8)||inR(t,14.6,15.65)?1560:inR(t,7.18,8.2)?1700:inR(t,52.5,53.33)?1770:1500;
const sm=document.createElement('canvas');sm.width=W;sm.height=H;const sg=sm.getContext('2d');
const glow=(g,src)=>{tg.globalAlpha=1;tg.filter='blur(5px) brightness(1.02)';tg.drawImage(src,0,0,tmp.width,tmp.height);tg.filter='none';g.save();g.globalCompositeOperation='screen';g.globalAlpha=.13;g.drawImage(tmp,0,0,W,H);g.restore();};
window.frame=(i,q=.93)=>{const t=i/FPS,g=o2;g.globalAlpha=1;const LX=6/FPS;
  if(t>=DUR-LX-.001&&!loopFull){draw3d(0,g);glow(g,out);overlay(g,0);loopFull=document.createElement('canvas');loopFull.width=W;loopFull.height=H;loopFull.getContext('2d').drawImage(out,0,0);}
  draw3d(t,g);glow(g,out);
  overlay(g,t);if(loopFull&&t>=DUR-LX-.001){g.globalAlpha=cl((t-(DUR-LX)+1/FPS)/LX);g.drawImage(loopFull,0,0);g.globalAlpha=1;}
  return out.toDataURL('image/jpeg',q);};
