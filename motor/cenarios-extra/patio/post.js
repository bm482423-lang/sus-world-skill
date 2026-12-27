const V=a=>new T.Vector3(...a);
function shotCam(i,t){const s=SH[i],e=i+1<SH.length?SH[i+1].t:DUR;const st=Math.max(0,s.t);let k=s.hold?ss(t,st,s.hold):cl((t-st)/(e-st),0,1.15);const f=s.f||36;return[V(s.p).lerp(V(s.p2||s.p),k),V(s.l).lerp(V(s.l2||s.l),k),lp(f,s.f2||f,k)];}
function camAt(t){let i=0;while(i+1<SH.length&&t>=SH[i+1].t)i++;const s=SH[i];let[p,l,fv]=shotCam(i,t);let yaw=0;
  if(i>0&&!s.whip&&!s.cut){const k=(t-s.t)/(s.d||.35);if(k<1){const[q,m]=shotCam(i-1,t);const e=k*k*(3-2*k);p=q.lerp(p,e);l=m.lerp(l,e);}}
  const wd=.17;if(s.whip&&t-s.t<wd){const k=1-(t-s.t)/wd;yaw=1.15*k*k;}
  if(i+1<SH.length&&SH[i+1].whip&&SH[i+1].t-t<wd){const k=1-(SH[i+1].t-t)/wd;yaw=-1.15*k*k;}
  const w=inR(t,58.45,60.23)?0:ss(t,0,1);p.x+=Math.sin(t*1.3)*.02*w;p.y+=Math.sin(t*1.7+1)*.016*w;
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
  hemi=new T.HemisphereLight('#fff3e2','#d8c4b0',1.7);scene.add(hemi);PL=patioSet(scene);
  skyW=skyTex([[0,'#120b3a'],[.35,'#2c1a66'],[.62,'#6b2f86'],[.82,'#c2527f'],[1,'#f09a6a']]);ICON.tomi=icon('tomi');
  out=document.createElement('canvas');out.width=W;out.height=H;o2=out.getContext('2d');makePhotos();return 1;};
const tmp=document.createElement('canvas');tmp.width=W/6;tmp.height=H/6;const tg=tmp.getContext('2d');
const ICON={};
function icon(k){const c=document.createElement('canvas');c.width=CW;c.height=CH;drawChar(c.getContext('2d'),k,{eyes:k==='r10'?'happy':'dot',mouth:'smile',brow:'up',blush:1},0);return c;}
function env(t){scene.background=skyW;const X=cam.position.x,d=new T.Vector3();cam.getWorldDirection(d);const back=d.z>0,z=back?7:0;
  sun.color.set('#ffdcb4');sun.intensity=1.75;hemi.color.set('#dccfff');hemi.groundColor.set('#b07a86');hemi.intensity=1.7;sun.position.set(X-5,11,z+(back?-10:10));sun.target.position.set(X,0,z);sun.target.updateMatrixWorld();}
function hideUnused(){for(const b of pool.values()){if(!b.used){b.mesh.visible=false;b.sh.visible=false;}b.used=0;}}
function draw3d(t,g){NOW=t;const c=setCam(t);acts(t);env(t);hideUnused();R.render(scene,cam);g.drawImage(gl,0,0);return{c};}
const proj=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H];};
// ---------- overlays
const txt=(g,s,x,y,sz,col,lw=.2,rot=0,sc=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);g.font=`${sz}px Lilita`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*lw;g.shadowColor='rgba(0,0,0,.45)';g.shadowOffsetY=sz*.05;g.shadowBlur=6;g.strokeText(s,0,0);g.shadowColor='transparent';g.fillStyle=col;g.fillText(s,0,0);g.restore();};
function rich(g,parts,x,y,sz,sc=1){g.save();g.translate(x,y);g.scale(sc,sc);g.font=`${sz}px Lilita`;const w=parts.map(p=>g.measureText(p[0]).width),W0=w.reduce((a,b)=>a+b,0);let X=-W0/2;const xs=w.map(v=>{const c=X+v/2;X+=v;return c;});g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*.22;parts.forEach((p,i)=>g.strokeText(p[0],xs[i],0));parts.forEach((p,i)=>{g.fillStyle=p[1];g.fillText(p[0],xs[i],0);});g.restore();}
const COLW={sale:'#ff4b3e',foto:'#fff',medio:'#ffd21f','2027':'#ffd21f','2028':'#c58bff',nada:'#ff4b3e',próximo:'#c58bff',está:'#ff4b3e',peor:'#ff4b3e',llorando:'#6cc7ff',romperla:'#ff3b30',mamá:'#4fe0cf',bebé:'#8fd3ff',dientes:'#ffd21f',tomi:'#ffd21f',ninguna:'#ff4b3e',tomarla:'#4fe0cf',sombra:'#b48cff',gorra:'#3ddc6e',él:'#ffd21f',tomó:'#ffd21f',tú:'#4fe0cf',felicidad:'#ffd21f',borra:'#ff4b3e',siempre:'#ff4b3e',tus:'#ff7ab8',salir:'#ff7ab8',cámara:'#ffb35a',vacío:'#ff4b3e'};
const ftxt=(g,parts,y,sz,sc=1)=>{g.font=`${sz}px Lilita`;const w=parts.reduce((a,p)=>a+g.measureText(p[0]).width,0);rich(g,parts,W/2,y,Math.min(sz,sz*960/w),sc);};


// ---------- photos
const PN=1600;let PHO,OLDP=[],BLUR,PXY,THUMB,PHOS;
function snap(size,scn){ // renders the square the photographer sees at PCAM
  cam.fov=PCAM.f;cam.updateProjectionMatrix();cam.position.set(...PCAM.p);cam.lookAt(...PCAM.l);cam.updateMatrixWorld();NOW=.3;scn();env(0);hideUnused();
  const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d'),k=size/W,n=k>1?2:1;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(k>1)cam.setViewOffset(W*k,H*k,i*(W*k-W),(H*k-W*k)/2+j*(W*k-W)-(H-W)/2,W,H);cam.updateProjectionMatrix();R.render(scene,cam);const sx=i*(W*k-W),sy=j*(W*k-W);if(k>1)x.drawImage(gl,0,(H-W)/2,W,W,sx,sy,W,W);else x.drawImage(gl,0,(H-W)/2,W,W,0,0,size,size);}
  cam.clearViewOffset();cam.updateProjectionMatrix();
  x.globalCompositeOperation='soft-light';x.fillStyle='rgba(255,214,150,.35)';x.fillRect(0,0,size,size);x.globalCompositeOperation='source-over';const q=x.createRadialGradient(size/2,size/2,size*.42,size/2,size/2,size*.74);q.addColorStop(0,'rgba(60,20,40,0)');q.addColorStop(1,'rgba(60,20,40,.42)');x.fillStyle=q;x.fillRect(0,0,size,size);return c;}
function fogged(k,wob=0){const c=document.createElement('canvas');c.width=c.height=800;const x=c.getContext('2d');x.drawImage(PHO,0,0,800,800);fog(x,800,k,wob);return c;}
function fog(x,s,k,t=0){if(k>=1)return;x.save();x.globalAlpha=1-k;const[cx,cy]=PXY.mid;for(const[a,b,r]of[[0,-.16,.12],[-.045,-.12,.12],[.045,-.12,.12],[-.055,-.03,.115],[.055,-.03,.115],[-.05,.05,.1],[.05,.05,.1],[0,.12,.115],[0,.2,.1]]){const X=(cx+a+Math.sin(t*1.7+a*40+b*30)*.004)*s,Y=(cy+b)*s,g=x.createRadialGradient(X,Y,r*s*.55,X,Y,r*s);g.addColorStop(0,'rgba(233,222,196,1)');g.addColorStop(1,'rgba(233,222,196,0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,r*s,0,7);x.fill();}x.restore();}
function polar(img,cap){const c=document.createElement('canvas');c.width=360;c.height=430;const x=c.getContext('2d');x.fillStyle='#fffdf6';x.fillRect(0,0,360,430);x.drawImage(img,20,20,320,320);x.fillStyle='#3a2a50';x.font='58px Marker';x.textAlign='center';x.textBaseline='middle';x.fillText(cap,180,388);return c;}
function makePhotos(){
  const uv=(x,y,z)=>{const[a,b]=proj(x,y,z);return[a/W,(b-(H-W)/2)/W];};
  QM=1.5;PHO=snap(PN,()=>sceneFut(.3));QM=1;cam.position.set(...PCAM.p);cam.lookAt(...PCAM.l);cam.updateMatrixWorld();
  PXY={mid:uv(0,1.05,.1),na:uv(-1,1.3,0),lu:uv(1,1.3,0),ma:uv(0,1.5,.1),ban:uv(0,2.92,-3.55),sh:uv(0,.03,1.9),shc:uv(-.22,.03,1.4)};
  {const pt=[];const add=(a,b)=>pt.push(uv((a/640-.5)*2.3,.03,3.95-3.4+b/1536*6.8));const bz=(p0,p1,p2,p3)=>{for(let i=0;i<=14;i++){const s=i/14,m=1-s;add(m*m*m*p0[0]+3*m*m*s*p1[0]+3*m*s*s*p2[0]+s*s*s*p3[0],m*m*m*p0[1]+3*m*m*s*p1[1]+3*m*s*s*p2[1]+s*s*s*p3[1]);}};
    bz([474,330],[480,60],[160,60],[170,250]);bz([170,250],[60,240],[0,300],[6,352]);bz([6,352],[70,366],[300,350],[474,330]);CAPUV=pt;}
  for(let i=0;i<10;i++)OLDP.push(snap(620,()=>sceneOld(i)));
  THUMB=fogged(0);PHOS=fogged(1);FOTO.img=THUMB;
  PL.prints.forEach(([m,p],i)=>{const c=polar(i<10?OLDP[i]:PHO,String(2017+i+(i>9?1:0)));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;p.material.map=t;p.material.toneMapped=false;p.material.needsUpdate=true;});
  // soft backdrop for the photo close-ups
  cam.position.set(0,2,8.6);cam.lookAt(0,1.6,0);cam.updateMatrixWorld();stepPatio(PL,0,{year:0,sh:'',prints:0,fw:[]});env(0);hideUnused();R.render(scene,cam);BLUR=document.createElement('canvas');BLUR.width=W/4;BLUR.height=H/4;const b=BLUR.getContext('2d');b.filter='blur(7px) brightness(.62)';b.drawImage(gl,-10,-10,W/4+20,H/4+20);b.filter='none';}
// polaroid: z zooms on a point (u,v) of the picture, which stays at the middle of the screen
function pol(g,img,o={}){const{x=W/2,y=850,w=900,rot=0,k=1,t=0,cap,hands=1}=o;const iw=w,m=w*.065,fh=w*1.26+m;g.save();g.translate(x,y);g.rotate(rot);g.scale(o.sc??1,o.sc??1);
  const z=o.z||1,u=o.u??.5,v=o.v??.5;const zz=cl((z-1)/.6);g.scale(z,z);g.translate(-(u-.5)*iw*zz,-(v-.5)*iw*zz);
  g.save();g.shadowColor='rgba(10,4,24,.55)';g.shadowBlur=50;g.shadowOffsetY=24;g.fillStyle='#fffdf6';g.beginPath();g.roundRect(-iw/2-m,-iw/2-m,iw+2*m,fh,14);g.fill();g.restore();g.lineWidth=13/z;g.strokeStyle=INK;g.beginPath();g.roundRect(-iw/2-m,-iw/2-m,iw+2*m,fh,14);g.stroke();
  g.drawImage(img,-iw/2,-iw/2,iw,iw);if(k<1){g.save();g.beginPath();g.rect(-iw/2,-iw/2,iw,iw);g.clip();g.translate(-iw/2,-iw/2);fog(g,iw,k,t);g.restore();}
  if(o.in){g.save();g.translate(-iw/2,-iw/2);o.in(g,iw,z);g.restore();}
  g.lineWidth=5/z;g.strokeStyle='rgba(43,29,26,.55)';g.strokeRect(-iw/2,-iw/2,iw,iw);if(cap){g.fillStyle='#3a2a50';g.font=`${w*.15}px Marker`;g.textAlign='center';g.textBaseline='middle';g.fillText(cap,0,iw/2+w*.12);}
  if(hands)for(const s of[-1,1]){const X=s*(iw/2+m*.55),Y=iw*.36;g.lineCap='round';g.strokeStyle=INK;g.lineWidth=46;g.beginPath();g.moveTo(X+s*210,Y+330);g.lineTo(X+s*22,Y+22);g.stroke();g.fillStyle=INK;g.beginPath();g.arc(X,Y,50,0,7);g.fill();}
  g.restore();}
const crossX=(g,x,y,r,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.lineCap='round';for(const[w,c]of[[r*.62,INK],[r*.36,'#ff3b30']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(-r,-r);g.lineTo(r,r);g.moveTo(r,-r);g.lineTo(-r,r);g.stroke();}g.restore();};
const tick=(g,x,y,r,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.lineCap=g.lineJoin='round';for(const[w,c]of[[r*.62,INK],[r*.36,'#58d66b']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(-r,0);g.lineTo(-r*.25,r*.75);g.lineTo(r*1.1,-r*.8);g.stroke();}g.restore();};
const ring=(g,x,y,rx,ry,k,c='#ffd21f',lw=20)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);for(const[w,q]of[[lw*1.7,INK],[lw,c]]){g.lineWidth=w;g.strokeStyle=q;g.beginPath();g.ellipse(0,0,rx,ry,0,0,7);g.stroke();}g.restore();};
const dim=(g,a,c='20,8,44')=>{if(a>0){g.fillStyle=`rgba(${c},${a})`;g.fillRect(0,0,W,H);}};
// dashed outline of a boy with a cap: the empty place
function gap(g,x,y,s,t,col='#ffd21f'){g.save();g.translate(x,y);g.scale(s,s);g.setLineDash([34,24]);g.lineDashOffset=-t*60;g.lineCap='round';for(const[w,c]of[[26,INK],[13,col]]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.arc(0,-150,150,-.35,Math.PI+.35);g.stroke();g.beginPath();g.moveTo(-190,-205);g.quadraticCurveTo(-150,-360,0,-362);g.quadraticCurveTo(150,-360,142,-215);g.quadraticCurveTo(-60,-240,-190,-205);g.stroke();g.beginPath();g.moveTo(-60,6);g.bezierCurveTo(-110,70,-108,210,-84,232);g.lineTo(84,232);g.bezierCurveTo(108,210,110,70,60,6);g.stroke();}g.restore();}
const bubble=(g,x,y,e,t,f)=>{if(e<=0)return;const r=172;g.save();g.translate(x,y+Math.sin(t*3)*7);g.scale(e,e);g.fillStyle='#fff';g.strokeStyle=INK;g.lineWidth=15;for(const[a,b,q]of[[-120,195,30],[-158,252,18]]){g.beginPath();g.arc(a,b,q,0,7);g.stroke();g.fill();}g.beginPath();g.arc(0,0,r,0,7);g.stroke();g.fill();g.save();g.beginPath();g.arc(0,0,r-6,0,7);g.clip();f(g);g.restore();g.restore();};
const capWire=(g,iw)=>{};
function overlay(g,t){
  const D=(...a)=>pol(g,PHO,{t,...a[0]});
  const imp=(a,d,col)=>{const u=t-a;if(u<0||u>d)return;const r=rnd(Math.floor(u*FPS)+7);g.save();g.translate(W/2,H*.42);g.fillStyle=col;g.globalAlpha=1-u/d;for(let i=0;i<44;i++){const q=r()*6.283,w=.008+r()*.016,r0=560+r()*260;g.beginPath();g.moveTo(Math.cos(q)*r0,Math.sin(q)*r0);g.lineTo(Math.cos(q-w)*1500,Math.sin(q-w)*1500);g.lineTo(Math.cos(q+w)*1500,Math.sin(q+w)*1500);g.fill();}g.restore();};
  if(isFull(t)){g.drawImage(BLUR,0,0,W,H);}
  if(t<1.02){const k=ss(t,.62,1.02);D({x:lp(735,W/2,k),y:lp(1290,850,k),w:lp(400,900,k),rot:lp(.1,0,k),k:0,hands:0,in:(q,iw)=>gap(q,PXY.mid[0]*iw,PXY.mid[1]*iw+iw*.02,iw/1420,t)});if(k<.2){const X=560,Y=1500;g.fillStyle=INK;g.beginPath();g.arc(X,Y,34,0,7);g.fill();}}
  if(inR(t,1.02,4.1)){const s=t<3.62?1:0,z=lp(1,1.06,ss(t,1.02,2)) ;const K1=ss(t,3.62,3.85);D({k:0,z:lp(z,1.75,K1),u:PXY.mid[0],v:PXY.mid[1],rot:Math.sin(t*1.6)*.012,in:(q,iw,zz)=>{const n=PXY.na,l=PXY.lu;gap(q,PXY.mid[0]*iw,PXY.mid[1]*iw+iw*.02,iw/1420*(1+.05*Math.sin(t*9)),t,t>1.42||t<1.02?'#ff4b3e':'#ffd21f');
      if(t<3.7){ring(q,n[0]*iw,(n[1]+.0)*iw,iw*.115,iw*.17,t>2.04?pop(t,2.04):0,'#58d66b',13);ring(q,l[0]*iw,l[1]*iw,iw*.115,iw*.17,t>2.8?pop(t,2.8):0,'#58d66b',13);}}});
    if(inR(t,1.42,2.02))crossX(g,W/2,350,90,pop(t,1.44,.2));if(t>3.73)txt(g,'?',W/2,330,260,'#ffd21f',.16,.08*Math.sin(t*7),pop(t,3.75));}
  if(inR(t,12.22,12.96)){D({k:0,sc:1+.12*Math.exp(-(t-12.22)*9),rot:-.03,in:(q,iw)=>gap(q,PXY.mid[0]*iw,PXY.mid[1]*iw+iw*.02,iw/1420,t,'#ff4b3e')});crossX(g,W/2,330,100,pop(t,12.3,.2));}
  if(inR(t,14.31,16.45)&&t>15.37)ring(g,W/2,proj(0,2.92,-3.5)[1],500,165,pop(t,15.4),'#ffd21f');
  if(inR(t,16.45,18.49)){const k=ss(t,16.8,17.25);D({k:0,z:lp(1,2.0,k),u:PXY.ban[0],v:PXY.ban[1],in:(q,iw)=>{if(t>17.2)ring(q,PXY.ban[0]*iw,PXY.ban[1]*iw,iw*.262,iw*.098,pop(t,17.25),'#c58bff',10);}});}
  if(inR(t,18.49,21.8)){dim(g,.6*ss(t,18.49,18.7));const e=pop(t,18.52),q=ss(t,19.0,20.0);g.save();g.translate(W/2,860);g.scale(1.75*e,1.75*e);g.rotate(Math.sin(t*2.5)*.02);camara(g,q*.98,fogImg());g.restore();
    const card=(y,a,s,c)=>{const k=pop(t,a);if(k<=0)return;g.save();g.translate(W/2,y);g.scale(k,k);g.beginPath();g.roundRect(-400,-88,800,176,44);g.fillStyle='#fff';g.fill();g.lineWidth=15;g.strokeStyle=INK;g.stroke();g.font='88px Lilita';g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(s,-62,6);g.restore();};
    if(t<20.25){card(410,19.6,'FOTO DE HOY','#6b6078');crossX(g,835,410,58,pop(t,19.95,.2));}else{card(410,20.8,'PRÓXIMO AÑO','#7a35c9');tick(g,862,405,46,pop(t,21.25,.2));}}
  if(inR(t,6.08,8.57))bubble(g,790,560,pop(t,6.1),t,q=>{const k=ss(t,6.14,6.85),y=lp(-160,190,k);q.save();q.beginPath();q.rect(-200,y,400,400);q.clip();q.drawImage(ICON.tomi,-150,-140,300,300*CH/CW);q.restore();q.save();q.beginPath();q.rect(-200,-200,400,y+200);q.clip();gap(q,0,40,.46,t,'#ff4b3e');q.restore();
    if(k<1){q.save();q.translate(Math.sin(t*38)*95,y);q.rotate(-.35);q.lineWidth=11;q.strokeStyle=INK;q.beginPath();q.roundRect(-62,-34,124,68,14);q.fillStyle='#ff8fb0';q.fill();q.stroke();q.fillStyle='#4a8fe0';q.beginPath();q.roundRect(-62,-34,50,68,14);q.fill();q.stroke();q.restore();}});
  if(inR(t,22.1,23.8))bubble(g,770,430,pop(t,22.12),t,q=>{q.save();q.globalAlpha=t>22.9?lp(1,.12,ss(t,22.95,23.2)):1;q.drawImage(ICON.tomi,-150,-140,300,300*CH/CW);q.restore();if(t>23.05)gap(q,0,40,.46,t,'#ff4b3e');});
  if(inR(t,23.8,29.28)){const k=ss(t,25.45,27.75),z=t<27.6?lp(1,1.12,ss(t,24.6,27)):lp(1.12,2.35,ss(t,27.6,28.3));D({k,z,u:PXY.ma[0],v:PXY.ma[1],rot:t<24.9?Math.sin(t*40)*.006:0,in:(q,iw)=>{if(t<26.3)gap(q,PXY.mid[0]*iw,PXY.mid[1]*iw+iw*.02,iw/1420,t);
      if(t>28.2){const m=PXY.ma;for(const s of[-1,1]){const u=((t*1.2+(s>0?.5:0))%1);q.save();q.translate((m[0]+s*.037)*iw,(m[1]+.0+u*.09)*iw);q.globalAlpha=Math.min(1,(1-u)*3);q.beginPath();q.moveTo(0,-13);q.bezierCurveTo(11,2,8,11,0,11);q.bezierCurveTo(-8,11,-11,2,0,-13);q.fillStyle='#6cc7ff';q.fill();q.lineWidth=3.5;q.strokeStyle=INK;q.stroke();q.restore();}}}});if(t>28.28)dim(g,.14,'10,20,70');}
  if(inR(t,29.88,31.41)){const a=pop(t,29.95),b=pop(t,30.75);for(const[x,e]of[[300,a],[780,b]]){if(e<=0)continue;g.save();g.translate(x,390);g.scale(e,e);g.beginPath();g.arc(0,0,180,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=15;g.strokeStyle=INK;g.stroke();if(x<500){g.scale(.8,.8);camara(g);}else{g.rotate(.06);g.lineWidth=11;g.beginPath();g.roundRect(-92,-112,184,222,8);g.fill();g.stroke();g.drawImage(PHOS,-78,-98,156,156);}g.restore();}crossX(g,300,390,105,pop(t,30.3,.2));crossX(g,780,390,105,pop(t,31.0,.2));if(b>0)txt(g,'=',540,390,170,'#fff',.22,0,b);}
  // the old photos
  if(inR(t,37.28,40.63)){const L=[[37.28,0],[37.62,1],[38.01,5],[39.0,2],[39.2,3],[39.41,4],[39.6,6],[39.75,7],[39.86,8],[40.1,9]];let q=0;for(let i=0;i<L.length;i++)if(t>=L[i][0])q=i;const u=t-L[q][0],i=L[q][1];for(let b=Math.max(0,q-3);b<q;b++)pol(g,OLDP[L[b][1]],{rot:[-.13,.1,-.07,.12][b%4],cap:String(2017+L[b][1]),hands:0,w:860});
    const e=1-Math.pow(1-cl(u/.16),3);pol(g,OLDP[i],{rot:lp(.3,[.03,-.04,.03,-.02][q%4],e),x:lp(1500,W/2,e),cap:String(2017+i),hands:0,w:860,sc:1+.04*cl(u/.6)});}
  if(inR(t,40.63,42.45)){for(let i=0;i<10;i++){const e=pop(t,40.64+i*.03),row=i<3?0:i<6?1:i<9?2:3,c=i<9?i%3:1;if(row===3)continue;pol(g,OLDP[i<8?i:9],{x:210+c*330,y:360+row*385,w:262,rot:[.04,-.05,.03,-.03,.05,-.04,.03,-.05,.04][i],cap:String(2017+(i<8?i:9)),hands:0,sc:e});const k=pop(t,41.8+i*.035,.18);crossX(g,210+c*330+92,360+row*385-92,34,k);}
    if(t<41.8)txt(g,'¿MAMÁ?',W/2,750,220,'#4fe0cf',.2,-.05,pop(t,40.95));}
  // the shadow
  if(inR(t,46.2,50.86)){const k=ss(t,46.6,47.3),k2=ss(t,49.45,50.0);const S=PXY.shc;D({z:lp(lp(1,1.9,k),2.25,k2),u:lp(.5,S[0],k),v:lp(.5,S[1],k),in:(q,iw)=>{if(t>47.5&&t<49.5)ring(q,S[0]*iw,S[1]*iw,iw*.19,iw*.1,pop(t,47.55),'#b48cff',9);if(t>50.05)capLine(q,iw,pop(t,50.07),t);}});}
  if(inR(t,50.86,51.39)){pol(g,PHO,{x:W/2,y:480,w:430,z:1,hands:0,sc:pop(t,50.88),in:(q,iw)=>capLine(q,iw,1,t)});}
  if(inR(t,51.39,52.62)){const S=PXY.shc;D({in:(q,iw)=>{capLine(q,iw,1,t);},rot:Math.sin(t*1.5)*.01});}
  if(inR(t,53.71,55.0)){dim(g,.35*(1-ss(t,54.6,55)));txt(g,'1 AÑO',W/2,330,190,'#fff',.2,-.02,pop(t,53.75));txt(g,'DESPUÉS',W/2,500,150,'#ffd21f',.2,-.02,pop(t,54.0));}
  if(inR(t,59.72,60.23)){const k=ss(t,59.78,60.1);g.drawImage(BLUR,0,0,W,H);D({w:lp(1080,860,k),y:lp(960,850,k),hands:0,rot:lp(0,-.03,k)});}
  for(const a of[1.42,12.22,17.2,41.8,50.09,52.97])imp(a,.4,'#fff');imp(28.28,.5,'#6cc7ff');imp(33.03,.5,'#ff3b30');imp(39.86,.4,'#ffd23e');imp(59.42,.4,'#ffd23e');
  const fl=(a,d,m)=>{const u=t-a;if(u>=0&&u<d){g.fillStyle=`rgba(255,250,235,${m*(1-u/d)})`;g.fillRect(0,0,W,H);}};for(const a of FL)fl(a,.42,1);for(const a of[4.1,37.28,53.71])fl(a,.2,.8);
  if(inR(t,60.23,63.64)){const m=ss(t,60.23,60.5);const q=g.createLinearGradient(0,0,0,860);q.addColorStop(0,`rgba(20,8,44,${.75*m})`);q.addColorStop(.75,`rgba(20,8,44,${.5*m})`);q.addColorStop(1,'rgba(20,8,44,0)');g.fillStyle=q;g.fillRect(0,0,W,860);ftxt(g,[['¿Quién nunca sale','#fff']],366,112,cl(pop(t,60.27),0,1.2));ftxt(g,[['en ','#fff'],['TUS','#ff7ab8'],[' fotos?','#fff']],494,132,cl(pop(t,60.95),0,1.2));if(t>61.8){ftxt(g,[['Mándaselo a quien','#ffd21f']],650,104,cl(pop(t,61.84),0,1.2));ftxt(g,[['siempre las ','#ffd21f'],['TOMA','#4fe0cf']],770,116,cl(pop(t,62.55),0,1.2));}}
  const title=()=>{const q=g.createLinearGradient(0,0,0,760);q.addColorStop(0,'rgba(20,8,44,.8)');q.addColorStop(.7,'rgba(20,8,44,.5)');q.addColorStop(1,'rgba(20,8,44,0)');g.fillStyle=q;g.fillRect(0,0,W,760);ftxt(g,[['Y quién falta','#fff']],392,132);ftxt(g,[['en la ','#fff'],['FOTO','#ffd21f']],524,160);ftxt(g,[['de Año Nuevo','#fff']],648,112);};
  if(t<1.02){g.save();g.globalAlpha=1-ss(t,.8,1);title();g.restore();}
  // loop: back to the shadow, then a polaroid opens on the first frame
  if(t>=63.64){const S=PXY.shc,k=ss(t,63.7,64.2);D({z:lp(1,1.7,k),u:lp(.5,S[0],k),v:lp(.5,S[1],k),hands:1,in:(q,iw)=>{if(t>64.2)ring(q,S[0]*iw,S[1]*iw,iw*.19,iw*.1,pop(t,64.22),'#b48cff',9);}});}
  if(t>=LOOP&&loopImg){const k=cl((t-LOOP)/(DUR-LOOP-1/FPS)),e=Math.pow(k,1.7),w=lp(60,W,e),h=w*H/W,m=lp(12,46,k);g.save();g.translate(W/2,H/2);g.rotate(lp(-.35,0,ss(k,0,.9)));g.beginPath();g.roundRect(-w/2-m-9,-h/2-m-9,w+2*m+18,h+m*4+18,16);g.fillStyle=INK;g.fill();g.beginPath();g.roundRect(-w/2-m,-h/2-m,w+2*m,h+m*4,10);g.fillStyle='#fffdf6';g.fill();g.drawImage(loopFull,-w/2,-h/2,w,h);g.restore();if(k>=.999)g.drawImage(loopFull,0,0);}
  g.globalAlpha=1;if(!(t>=LOOP&&t>DUR-1.5/FPS))g.drawImage(wm,860,140);
  if(CAPOFF)return;
  let i=-1;for(let k=0;k<words.length;k++)if(t>=words[k][1]-.02)i=k;
  if(i>=0&&t>.08&&!(t>DUR-.2)){const[w,a,b]=words[i];const nx=words[i+1]?words[i+1][1]:DUR;if(t<Math.max(b+.35,Math.min(nx,b+.4))||nx-b<.4){const key=w.toLowerCase().replace(/["¡!¿?…,.:]/g,'');const col=((key==='siempre'||key==='sale')&&t>60)?'#fff':w==='TOMA.'?'#4fe0cf':COLW[key]||'#fff';const loud=/^["¡¿]*([A-ZÁÉÍÓÚÑ]{2,}|20\d\d)/.test(w);const u=t-a;const sc=lp(.8,1,back(cl((u+.03)/.13)));txt(g,w.replace(/"/g,''),W/2+(loud?Math.sin(t*80)*7*Math.exp(-u*2):0),bigP(t)?1610:1330,loud?146:100,col,.22,loud?Math.sin(t*60)*.025*Math.exp(-u*2):0,sc);}}
}
let CAPOFF=0,loopFull;
const fogImg=()=>THUMB;
// glowing outline of the cap in the shadow
function capLine(q,iw,k,t){if(k<=0)return;const P=CAPUV;q.save();q.lineJoin=q.lineCap='round';const p=()=>{q.beginPath();P.forEach(([a,b],i)=>q[i?'lineTo':'moveTo'](a*iw,b*iw));q.closePath();};p();q.globalAlpha=.55+.25*Math.sin(t*10);q.fillStyle='#0b9444';q.fill();q.globalAlpha=1;for(const[w,c]of[[.017,INK],[.0085,'#3ddc6e']]){p();q.lineWidth=iw*w*cl(k,0,1.2);q.strokeStyle=c;q.stroke();}q.restore();}
let CAPUV=[];
const bigP=t=>(isFull(t)&&t<63.64)||inR(t,.62,1.02)||inR(t,6.08,8.57)||inR(t,18.49,21.8)||inR(t,59.72,60.23)||inR(t,53.71,56.39)||inR(t,60.23,63.64)||inR(t,21.8,23.8)||inR(t,29.28,34.9)||inR(t,50.86,51.39);
const sm=document.createElement('canvas');sm.width=W;sm.height=H;const sg=sm.getContext('2d');
const glow=(g,src)=>{tg.globalAlpha=1;tg.filter='blur(5px) brightness(1.02)';tg.drawImage(src,0,0,tmp.width,tmp.height);tg.filter='none';g.save();g.globalCompositeOperation='screen';g.globalAlpha=.13;g.drawImage(tmp,0,0,W,H);g.restore();};
window.frame=(i,q=.93)=>{const t=i/FPS,g=o2;g.globalAlpha=1;
  if(t>=LOOP&&!loopFull){draw3d(0,g);glow(g,out);overlay(g,0);loopImg=loopFull=document.createElement('canvas');loopFull.width=W;loopFull.height=H;loopFull.getContext('2d').drawImage(out,0,0);}
  const F=isFull(t);const I=F?{c:{yaw:0}}:draw3d(t,g);
  if(I.c.yaw){const a=camAt(t-.5/FPS).yaw,b=camAt(t+.5/FPS).yaw;let d=Math.min(700,Math.abs(b-a)*W/(2*Math.tan(18*Math.PI/180)*W/H)*.9);if(Math.abs(b-a)>1)d=700;for(let k=0;k<6;k++){d/=2;sg.globalAlpha=1;sg.drawImage(out,0,0);g.globalAlpha=.5;g.drawImage(sm,k%2?d:-d,0);g.globalAlpha=1;}}
  if(!F)glow(g,out);overlay(g,t);return out.toDataURL('image/jpeg',q);};
