const V=a=>new T.Vector3(...a);
function shotCam(i,t){const s=SH[i],e=i+1<SH.length?SH[i+1].t:DUR;const st=Math.max(0,s.t);let k=s.hold?ss(t,st,s.hold):cl((t-st)/(e-st),0,1.15);const f=s.f||36;return[V(s.p).lerp(V(s.p2||s.p),k),V(s.l).lerp(V(s.l2||s.l),k),lp(f,s.f2||f,k)];}
function camAt(t){let i=0;while(i+1<SH.length&&t>=SH[i+1].t)i++;const s=SH[i];let[p,l,fv]=shotCam(i,t);let yaw=0;
  if(i>0&&!s.whip&&!s.cut){const k=(t-s.t)/(s.d||.35);if(k<1){const[q,m]=shotCam(i-1,t);const e=k*k*(3-2*k);p=q.lerp(p,e);l=m.lerp(l,e);}}
  const wd=.17;if(s.whip&&t-s.t<wd){const k=1-(t-s.t)/wd;yaw=1.15*k*k;}
  if(i+1<SH.length&&SH[i+1].whip&&SH[i+1].t-t<wd){const k=1-(SH[i+1].t-t)/wd;yaw=-1.15*k*k;}
  const w=ss(t,0,1)*(1-ss(t,63.9,64.5));if(s.fol){const y=fly(t)[1];p.y+=y*.8;l.y+=y*.96;}p.x+=Math.sin(t*1.3)*.02*w;p.y+=Math.sin(t*1.7+1)*.016*w;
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
  hemi=new T.HemisphereLight('#fff3e2','#d8c4b0',1.7);scene.add(hemi);PL=playaSet(scene);
  skyW=skyTex([[0,'#0b0f3d'],[.3,'#1b2272'],[.52,'#4a3aa0'],[.66,'#a357b0'],[.78,'#f08a8a'],[1,'#ffc27a']]);ICON.fut=icon('tomi',{eyes:'huge',mouth:'shout',brow:'sad',tear:1,capR:.13,capY:8,aL:[-150,330],aR:[150,330]});ICON.mt=icon('mateo',{eyes:'huge',mouth:'shout',brow:'up',aL:[-160,250],aR:[160,250]});
  out=document.createElement('canvas');out.width=W;out.height=H;o2=out.getContext('2d');makeBlur();return 1;};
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
const COLW={teléfono:'#ff5a4d',propia:'#ffd21f',voz:'#ffd21f',tú:'#4fe0cf',viene:'#ffd21f',diez:'#ffd21f',doce:'#ffd21f',helado:'#ff8ac0','¡plaf':'#ff8ac0',plaf:'#ff8ac0',volando:'#ff7a2e',cohete:'#ff5a4d',gigante:'#ff5a4d',suéltalo:'#ff5a4d',capucha:'#6cc0ff',vela:'#ffb02e',pasado:'#c58bff',mismas:'#ffd21f',susto:'#ff8ac0',ramón:'#ffb35a',accidente:'#ff5a4d',llamada:'#ffd21f',equivocado:'#4fe0cf',suelo:'#5cf08a',sonar:'#ff5a4d',contestar:'#4fe0cf',colgar:'#ff7ab8',él:'#4fe0cf',mudo:'#c58bff',feliz:'#ffd21f',año:'#ffd21f'};
const ftxt=(g,parts,y,sz,sc=1)=>{g.font=`${sz}px Lilita`;const w=parts.reduce((a,p)=>a+g.measureText(p[0]).width,0);rich(g,parts,W/2,y,Math.min(sz,sz*960/w),sc);};


const crossX=(g,x,y,r,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.lineCap='round';for(const[w,c]of[[r*.62,INK],[r*.36,'#ff3b30']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(-r,-r);g.lineTo(r,r);g.moveTo(r,-r);g.lineTo(-r,r);g.stroke();}g.restore();};
const tick=(g,x,y,r,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.lineCap=g.lineJoin='round';for(const[w,c]of[[r*.62,INK],[r*.36,'#58d66b']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(-r,0);g.lineTo(-r*.25,r*.75);g.lineTo(r*1.1,-r*.8);g.stroke();}g.restore();};
const ring=(g,x,y,rx,ry,k,c='#ffd21f',lw=20)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);for(const[w,q]of[[lw*1.7,INK],[lw,c]]){g.lineWidth=w;g.strokeStyle=q;g.beginPath();g.ellipse(0,0,rx,ry,0,0,7);g.stroke();}g.restore();};
const dim=(g,a,c='20,8,44')=>{if(a>0){g.fillStyle=`rgba(${c},${a})`;g.fillRect(0,0,W,H);}};

const FULL=[[44.61,48.5]],isFull=t=>FULL.some(([a,b])=>t>=a&&t<b);let BLUR;
function makeBlur(){cam.position.set(0,1.9,9);cam.lookAt(0,1.9,0);cam.updateMatrixWorld();stepPlaya(PL,0,{min:60,hook:1});env(0);hideUnused();R.render(scene,cam);BLUR=document.createElement('canvas');BLUR.width=W/4;BLUR.height=H/4;const b=BLUR.getContext('2d');b.filter='blur(7px) brightness(.5)';b.drawImage(gl,-10,-10,W/4+20,H/4+20);b.filter='none';}
// jagged balloon of the voice on the phone; tail points to (tx,ty)
function voz(g,x,y,r,e,tx,ty,t,f,loud=1){if(e<=0)return;const n=22,q=Math.floor(t*(loud?12:5)),R0=rnd(q+3);const P=[];for(let i=0;i<n*2;i++){const a=i/(n*2)*6.283,k=i%2?1.0:1.16+R0()*.1*loud;P.push([Math.cos(a)*r*k*1.05,Math.sin(a)*r*k]);}
  g.save();g.translate(x,y);g.scale(e,e);const a=Math.atan2(ty-y,tx-x),d=Math.hypot(tx-x,ty-y);g.lineJoin='round';
  const tail=()=>{g.beginPath();g.moveTo(Math.cos(a-.34)*r*.9,Math.sin(a-.34)*r*.9);g.lineTo(Math.cos(a)*d*.62+18*Math.sin(a),Math.sin(a)*d*.62-18*Math.cos(a));g.lineTo(Math.cos(a)*d*.6-20*Math.sin(a),Math.sin(a)*d*.6+20*Math.cos(a));g.lineTo(Math.cos(a)*d,Math.sin(a)*d);g.lineTo(Math.cos(a+.34)*r*.9,Math.sin(a+.34)*r*.9);g.closePath();};
  const star=()=>{g.beginPath();P.forEach(([a,b],i)=>g[i?'lineTo':'moveTo'](a,b));g.closePath();};
  g.strokeStyle=INK;g.lineWidth=26;tail();g.stroke();star();g.stroke();g.fillStyle='#fff';tail();g.fill();star();g.fill();g.beginPath();g.arc(0,0,r*.93,0,7);g.fillStyle='#2b2a78';g.fill();g.save();g.clip();f(g);g.restore();g.lineWidth=9;g.strokeStyle=INK;g.beginPath();g.arc(0,0,r*.93,0,7);g.stroke();g.restore();}
const fut=(g,r,t)=>{const k=r/205,j=Math.sin(t*52)*4;g.save();g.translate(j,0);g.scale(k,k);g.drawImage(ICON.fut,-CW/2,-262);g.restore();};
const mtFly=(g,r,t)=>{const k=r/330;g.fillStyle='#24307c';g.fillRect(-r,-r,2*r,2*r);g.fillStyle='#fff';for(let i=0;i<9;i++){const y=((i*97+t*900)%(2.4*r))-1.2*r;g.fillRect(-r+((i*73)%(2*r)),y,5,60);}g.save();g.translate(Math.sin(t*40)*5,Math.cos(t*31)*6);g.scale(k,k);g.rotate(.12);g.save();g.translate(0,-120);g.scale(1.25,1.25);cohete2d(g,1,t);g.restore();g.drawImage(ICON.mt,-CW/2*.95,-210,CW*.95,CH*.95);g.restore();};
const heladoCae=(g,r,t)=>{const k=r/150,u=((t-10.6)%.55)/.55;g.save();g.scale(k,k);drawProp(g,'cono0',-10,-20,0);ell2(g,20+u*18,-60+u*150,36,33,'#ff8ac0');g.restore();};
const ell2=(g,x,y,a,b,c)=>{g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fillStyle=c;g.fill();g.lineWidth=9;g.strokeStyle=INK;g.stroke();};
const chip=(g,s,x,y,e,c='#fff',bg='#8f2230',sz=92,rot=0)=>{if(e<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(e,e);g.font=`${sz}px Lilita`;const w=g.measureText(s).width+sz*.7,h=sz*1.45;g.beginPath();g.roundRect(-w/2,-h/2,w,h,h*.3);g.fillStyle=bg;g.fill();g.lineWidth=13;g.strokeStyle=INK;g.stroke();g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,sz*.06);g.restore();};
const arrow=(g,x,y,L,rot,c,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.lineCap=g.lineJoin='round';for(const[w,q]of[[84,INK],[50,c]]){g.lineWidth=w;g.strokeStyle=q;g.beginPath();g.moveTo(0,-L/2);g.lineTo(0,L/2-6);g.moveTo(-78,L/2-84);g.lineTo(0,L/2);g.lineTo(78,L/2-84);g.stroke();}g.restore();};
const cabinaTel=(g,k,t)=>{g.save();g.scale(k,k);g.rotate(Math.sin(t*38)*.07);g.lineJoin='round';g.lineWidth=12;g.strokeStyle=INK;g.beginPath();g.roundRect(-92,-66,184,150,34);g.fillStyle='#d9202b';g.fill();g.stroke();g.beginPath();g.arc(0,16,46,0,7);g.fillStyle='#fff6da';g.fill();g.stroke();for(let i=0;i<8;i++){const a=i*.785;g.beginPath();g.arc(Math.cos(a)*28,16+Math.sin(a)*28,6,0,7);g.fillStyle=INK;g.fill();}g.save();g.translate(0,-88);g.rotate(Math.PI/2);drawProp(g,'tel0',0,0,0);g.restore();g.restore();};
const card=(g,y,e,s,c,f)=>{if(e<=0)return;g.save();g.translate(W/2,y);g.scale(e,e);g.beginPath();g.roundRect(-430,-190,860,380,60);g.fillStyle='#fff';g.fill();g.lineWidth=17;g.strokeStyle=INK;g.stroke();g.save();g.translate(-262,0);g.beginPath();g.arc(0,0,146,0,7);g.fillStyle='#2b2a78';g.fill();g.lineWidth=11;g.stroke();g.save();g.clip();f(g);g.restore();g.restore();g.font='100px Lilita';const w=g.measureText(s).width;g.font=`${Math.min(100,100*500/w)}px Lilita`;g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(s,156,6);g.restore();};
const marco=(g,t,s)=>{g.lineWidth=26;g.strokeStyle='rgba(255,246,218,.95)';g.strokeRect(13,13,W-26,H-26);const q=g.createRadialGradient(W/2,H/2,620,W/2,H/2,1150);q.addColorStop(0,'rgba(40,16,70,0)');q.addColorStop(1,'rgba(40,16,70,.6)');g.fillStyle=q;g.fillRect(0,0,W,H);chip(g,s,300,330,1,'#2b1d1a','#ffe04a',74,-.04);};
function overlay(g,t){
  const imp=(a,d,col)=>{const u=t-a;if(u<0||u>d)return;const r=rnd(Math.floor(u*FPS)+7);g.save();g.translate(W/2,H*.42);g.fillStyle=col;g.globalAlpha=1-u/d;for(let i=0;i<44;i++){const q=r()*6.283,w=.008+r()*.016,r0=560+r()*260;g.beginPath();g.moveTo(Math.cos(q)*r0,Math.sin(q)*r0);g.lineTo(Math.cos(q-w)*1500,Math.sin(q-w)*1500);g.lineTo(Math.cos(q+w)*1500,Math.sin(q+w)*1500);g.fill();}g.restore();};
  const ear=()=>proj(PT[0]-157/400*K-.1,(765-300)/400*K,PT[2]+.03);
  const T1=()=>{const[a,b]=ear();voz(g,B0[0],B0[1],B0[2],t>60?pop(t,64.12,.3):1,a,b,t,q=>fut(q,B0[2],t));};
  if(isFull(t))g.drawImage(BLUR,0,0,W,H);
  if(t<3.04||t>64.1)T1();
  if(inR(t,3.04,5.44)){const[a,b]=ear();voz(g,300,420,215,1+.1*Math.exp(-(t-3.04)*6),a,b,t,q=>fut(q,215,t));if(t>3.85)chip(g,'2027',735,430,pop(t,4.6),'#2b1d1a','#ffe04a',150,.05);}
  if(inR(t,5.44,7.0))chip(g,'31 DE DICIEMBRE',W/2,330,pop(t,5.55),'#fff','#c2183c',92,-.02);
  if(inR(t,7.0,8.6))chip(g,'11:50',W/2,330,pop(t,7.1),'#2b1d1a','#ffe04a',150,-.03);
  if(inR(t,10.4,11.36)){const[a,b]=ear();voz(g,300,420,205,pop(t,10.42,.2),a,b,t,q=>heladoCae(q,205,t));}
  if(inR(t,11.72,12.5))txt(g,'¡PLAF!',W/2,560,250,'#ff8ac0',.2,-.08,pop(t,11.76,.2));
  if(inR(t,13.27,16.38)&&t<15.2){const[a,b]=ear();voz(g,330,440,250,pop(t,13.3,.25),a,b,t,q=>{if(t<14.6)q.drawImage(ICON.mt,-CW/2*1.15,-300,CW*1.15,CH*1.15);else mtFly(q,250,t);});}
  if(inR(t,16.38,17.95))chip(g,'MATEO',W/2,330,pop(t,16.6),'#fff','#2f7de0',110,-.03);
  if(inR(t,23.95,25.12)){const[a,b]=proj(8.05,1.62,0);ring(g,a,b+20,150,110,pop(t,23.97),'#ffd21f',18);txt(g,'¡CLIC!',W/2,400,190,'#ffd21f',.2,-.06,pop(t,23.97,.2));}
  if(inR(t,25.75,26.24)){const[a,b]=proj(VELA[0],.45,VELA[2]);ring(g,a,b,190,170,pop(t,25.78),'#ff5a4d',22);}
  if(inR(t,28.05,29.0))chip(g,'12:00',W/2,330,pop(t,28.3),'#fff','#c2183c',160,-.03);
  if(inR(t,29.0,30.9)){const k=pop(t,29.95);chip(g,'12:00',285,360,pop(t,29.55),'#fff','#c2183c',120);arrow(g,540,360,150,-Math.PI/2,'#c58bff',k);chip(g,'11:50',800,360,pop(t,30.2),'#2b1d1a','#ffe04a',120);}
  if(isSplit(t)){const k=t<40?ss(t,34.0,34.2):1;g.fillStyle=INK;g.fillRect(0,942,W,36);g.fillStyle='#fff6da';g.fillRect(0,951,W,18);
    chip(g,'12:00',205,255,k,'#fff','#c2183c',96,-.03);chip(g,'11:50',205,1690,k,'#2b1d1a','#ffe04a',96,-.03);
    if(inR(t,38.4,39.6)){const e=pop(t,38.45);chip(g,'"¡Soy TÚ!"',178,430,e,'#2b1d1a','#fff',62,-.05);chip(g,'"¡Soy TÚ!"',178,1390,pop(t,38.7),'#2b1d1a','#fff',62,-.05);}}
  if(inR(t,39.6,42.95))marco(g,t,'11:50');
  if(inR(t,40.2,41.38))txt(g,'¡SUSTO!',W/2,520,170,'#ff8ac0',.2,-.05,pop(t,40.95,.2));
  if(inR(t,42.95,44.61)&&t>43.8){const[a,b]=proj(PAD[0]-1.0,1.35,-.3);ring(g,a,b,205,235,pop(t,43.87),'#ffd21f',20);}
  if(isFull(t)){const f=ss(t,46.45,46.95);card(g,470,pop(t,44.63),'ACCIDENTE','#d9202b',q=>mtFly(q,146,t));card(g,1190,pop(t,45.1),'LLAMADA','#b87a00',q=>{q.fillStyle='#ffe9ae';q.fillRect(-150,-150,300,300);q.translate(0,20);cabinaTel(q,1.05,t);});
    arrow(g,W/2,830,230,Math.PI*f,f<.5?'#b9b2c6':'#ff3b30',pop(t,44.9)*(1+.14*Math.exp(-Math.max(0,t-46.95)*6)*(t>46.95?1:0)));if(t<46.4)crossX(g,W/2,830,100,pop(t,45.3,.2));}
  if(inR(t,54.85,56.28))chip(g,'12:00',W/2,330,pop(t,54.95),'#fff','#c2183c',130,-.03);
  if(inR(t,52.55,53.6)){const r=rnd(Math.floor(t*FPS));sg.globalAlpha=1;sg.drawImage(out,0,0);for(let i=0;i<9;i++){const y=(((t*1900+i*260)%(H+200))-100)|0,h=20+r()*60;g.drawImage(sm,0,Math.max(0,y),W,h,(r()-.5)*90,Math.max(0,y),W,h);}g.fillStyle='rgba(70,120,255,.16)';g.fillRect(0,0,W,H);g.fillStyle='rgba(0,0,0,.16)';for(let y=0;y<H;y+=9)g.fillRect(0,y,W,3);
    for(const[w,c]of[[34,INK],[0,'#fff']])for(const x of[-105,30]){g.beginPath();g.moveTo(W/2+x+100,400);g.lineTo(W/2+x-20,480);g.lineTo(W/2+x+100,560);g.closePath();if(w){g.lineJoin='round';g.lineWidth=w;g.strokeStyle=c;g.stroke();}else{g.fillStyle=c;g.fill();}}chip(g,'11:50',W/2,690,pop(t,52.75),'#2b1d1a','#ffe04a',120);}
  for(const a of[17.98,19.68,23.95])imp(a,.4,'#fff');imp(2.22,.4,'#ffd23e');imp(27.1,.5,'#ffb35a');imp(47.65,.5,'#ff3b30');imp(60.22,.4,'#ffd23e');
  const fl=(a,d,m)=>{const u=t-a;if(u>=0&&u<d){g.fillStyle=`rgba(255,250,235,${m*(1-u/d)})`;g.fillRect(0,0,W,H);}};fl(26.6,.35,.9);for(const a of[39.6,41.38,42.95,53.6])fl(a,.2,.8);fl(57.84,.3,.6);
  if(inR(t,60.69,63.72)){const m=ss(t,60.69,60.95)*(1-ss(t,63.55,63.72));g.save();g.globalAlpha=m;const q=g.createLinearGradient(0,0,0,900);q.addColorStop(0,'rgba(20,8,44,.8)');q.addColorStop(.75,'rgba(20,8,44,.5)');q.addColorStop(1,'rgba(20,8,44,0)');g.fillStyle=q;g.fillRect(0,0,W,900);ftxt(g,[['¿Y tú qué harías?','#fff']],352,104,cl(pop(t,60.72),0,1.2));const a=pop(t,61.52),o=pop(t,62.1),b=pop(t,62.2);if(a>0)txt(g,'CONTESTAR',W/2,484,144,'#4fe0cf',.22,-.02,a);if(o>0)txt(g,'o',W/2,584,74,'#fff',.22,0,o);if(b>0)txt(g,'COLGAR',W/2,688,144,'#ff7ab8',.22,.02,b);g.restore();}
  const title=()=>{const q=g.createLinearGradient(0,0,0,760);q.addColorStop(0,'rgba(20,8,44,.85)');q.addColorStop(.7,'rgba(20,8,44,.5)');q.addColorStop(1,'rgba(20,8,44,0)');g.fillStyle=q;g.fillRect(0,0,W,760);ftxt(g,[['Y quién te ','#fff'],['LLAMA','#ffd21f']],372,150);ftxt(g,[['desde el año','#fff']],508,120);ftxt(g,[['que viene','#fff']],630,120);};
  const ta=t<2?1-ss(t,1.5,1.75):ss(t,64.2,64.45);if(ta>0){g.save();g.globalAlpha=ta;title();g.restore();}
  g.globalAlpha=1;g.drawImage(wm,860,140);
  if(CAPOFF)return;
  let i=-1;for(let k=0;k<words.length;k++)if(t>=words[k][1]-.02)i=k;
  if(inR(t,11.72,12.4))return;if(i>=0&&t>.08&&!(t>DUR-.2)){const[w,a,b]=words[i];const nx=words[i+1]?words[i+1][1]:DUR;if(t<Math.max(b+.35,Math.min(nx,b+.4))||nx-b<.4){const key=w.toLowerCase().replace(/["¡!¿?…,.:]/g,'');const col=COLW[key]||'#fff';const loud=/^["¡¿]*([A-ZÁÉÍÓÚÑ]{2,}|20\d\d)/.test(w);const u=t-a;const sc=lp(.8,1,back(cl((u+.03)/.13)));txt(g,w.replace(/"/g,''),W/2+(loud?Math.sin(t*80)*7*Math.exp(-u*2):0),capY(t),loud?146:100,col,.22,loud?Math.sin(t*60)*.025*Math.exp(-u*2):0,sc);}}
}
const B0=[245,925,190];
let CAPOFF=0,loopFull;
const capY=t=>isSplit(t)?960:isFull(t)?1540:t<5.44||t>63.72||inR(t,32.32,34.0)||inR(t,8.6,11.72)||inR(t,12.5,16.38)||inR(t,48.5,51.9)||inR(t,53.6,54.78)||inR(t,23.35,26.24)||inR(t,60.69,63.72)?1500:1400;
const sm=document.createElement('canvas');sm.width=W;sm.height=H;const sg=sm.getContext('2d');
const glow=(g,src)=>{tg.globalAlpha=1;tg.filter='blur(5px) brightness(1.02)';tg.drawImage(src,0,0,tmp.width,tmp.height);tg.filter='none';g.save();g.globalCompositeOperation='screen';g.globalAlpha=.13;g.drawImage(tmp,0,0,W,H);g.restore();};
window.frame=(i,q=.93)=>{const t=i/FPS,g=o2;g.globalAlpha=1;const LX=6/FPS;
  if(t>=DUR-LX-.001&&!loopFull){draw3d(0,g);glow(g,out);overlay(g,0);loopFull=document.createElement('canvas');loopFull.width=W;loopFull.height=H;loopFull.getContext('2d').drawImage(out,0,0);}
  if(isSplit(t)){SIDE=1;draw3d(t,sg);g.drawImage(sm,0,480,W,960,0,0,W,960);SIDE=2;draw3d(t,sg);g.drawImage(sm,0,480,W,960,0,960,W,960);SIDE=0;glow(g,out);}
  else if(!isFull(t)){draw3d(t,g);glow(g,out);}
  overlay(g,t);if(loopFull&&t>=DUR-LX-.001){g.globalAlpha=cl((t-(DUR-LX)+1/FPS)/LX);g.drawImage(loopFull,0,0);g.globalAlpha=1;}
  return out.toDataURL('image/jpeg',q);};
