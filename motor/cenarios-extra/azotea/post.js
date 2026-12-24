const V=a=>new T.Vector3(...a);
function shotCam(i,t){const s=SH[i],e=i+1<SH.length?SH[i+1].t:DUR;const st=Math.max(0,s.t);let k=cl((t-st)/(e-st),0,1.15);return[V(s.p).lerp(V(s.p2||s.p),k),V(s.l).lerp(V(s.l2||s.l),k)];}
function camAt(t){let i=0;while(i+1<SH.length&&t>=SH[i+1].t)i++;const s=SH[i];let[p,l]=shotCam(i,t);let yaw=0;
  if(i>0&&!s.whip&&!s.cut){const k=(t-s.t)/(s.d||.35);if(k<1){const[q,m]=shotCam(i-1,t);const e=k*k*(3-2*k);p=q.lerp(p,e);l=m.lerp(l,e);}}
  const wd=.17;if(s.whip&&t-s.t<wd){const k=1-(t-s.t)/wd;yaw=1.15*k*k;}
  if(i+1<SH.length&&SH[i+1].whip&&SH[i+1].t-t<wd){const k=1-(SH[i+1].t-t)/wd;yaw=-1.15*k*k;}
  const w=ss(t,0,1);p.x+=Math.sin(t*1.3)*.02*w;p.y+=Math.sin(t*1.7+1)*.016*w;
  for(const q of SH)if(q.sh){const u=t-q.sh;if(u>=0&&u<.9&&t>=q.t-.01&&t<(SH[SH.indexOf(q)+1]?.t??DUR)){const a=(q.sh===CASA?.26:.11)*Math.exp(-u*5)*Math.min(1,p.distanceTo(l)/4);l.x+=Math.sin(u*70)*a;l.y+=Math.cos(u*83)*a;}}
  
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
  hemi=new T.HemisphereLight('#fff3e2','#d8c4b0',1.7);scene.add(hemi);PL=azoteaSet(scene);
  skyW=skyTex([[0,'#120b3a'],[.35,'#2c1a66'],[.62,'#6b2f86'],[.82,'#c2527f'],[1,'#f09a6a']]);ICON.tomi=icon('tomi');
  out=document.createElement('canvas');out.width=W;out.height=H;o2=out.getContext('2d');return 1;};
const tmp=document.createElement('canvas');tmp.width=W/6;tmp.height=H/6;const tg=tmp.getContext('2d');
const ICON={};
function icon(k){const c=document.createElement('canvas');c.width=CW;c.height=CH;drawChar(c.getContext('2d'),k,{eyes:k==='r10'?'happy':'dot',mouth:'smile',brow:'up',blush:1},0);return c;}
function env(t){scene.background=skyW;const X=cam.position.x;
  sun.color.set('#ffe0c0');sun.intensity=1.7;hemi.color.set('#d8ccff');hemi.groundColor.set('#a06a90');hemi.intensity=1.65;sun.position.set(X-5,11,8);sun.target.position.set(X,0,-2);sun.target.updateMatrixWorld();}
function hideUnused(){for(const b of pool.values()){if(!b.used){b.mesh.visible=false;b.sh.visible=false;}b.used=0;}}
function draw3d(t,g){NOW=t;const c=setCam(t);acts(t);env(t);hideUnused();R.render(scene,cam);g.drawImage(gl,0,0);return{c};}
const proj=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H];};
// ---------- overlays
const txt=(g,s,x,y,sz,col,lw=.2,rot=0,sc=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);g.font=`${sz}px Lilita`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*lw;g.shadowColor='rgba(0,0,0,.45)';g.shadowOffsetY=sz*.05;g.shadowBlur=6;g.strokeText(s,0,0);g.shadowColor='transparent';g.fillStyle=col;g.fillText(s,0,0);g.restore();};
function rich(g,parts,x,y,sz,sc=1){g.save();g.translate(x,y);g.scale(sc,sc);g.font=`${sz}px Lilita`;const w=parts.map(p=>g.measureText(p[0]).width),W0=w.reduce((a,b)=>a+b,0);let X=-W0/2;const xs=w.map(v=>{const c=X+v/2;X+=v;return c;});g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#17121f';g.lineWidth=sz*.22;parts.forEach((p,i)=>g.strokeText(p[0],xs[i],0));parts.forEach((p,i)=>{g.fillStyle=p[1];g.fillText(p[0],xs[i],0);});g.restore();}
const COLW={uva:'#a8e85a',uvas:'#a8e85a',bici:'#ff4b3e',él:'#ffd21f',deseo:'#ffd21f',corona:'#ffd21f',nada:'#ff4b3e',balón:'#4db4ff',pum:'#ff9a1f',puuum:'#ff3b30',nacho:'#ff4b3e',diez:'#ff4b3e',también:'#ffd21f',quita:'#ff3b30',perro:'#ffb35a',boca:'#fff',despidiera:'#6cc7ff',sabía:'#ffd21f',cómo:'#ffd21f',once:'#a8e85a',una:'#fff',mío:'#ff7ab8',mitad:'#ffd21f',torta:'#ffb35a',otro:'#58d66b',última:'#ffd21f',campanada:'#ffd21f',campanadas:'#ffd21f',vuelve:'#58d66b',vuelva:'#58d66b',pedir:'#ff7ab8',dar:'#58d66b',árbol:'#58d66b',pelo:'#ffb35a'};
const ftxt=(g,parts,y,sz,sc=1)=>{g.font=`${sz}px Lilita`;const w=parts.reduce((a,p)=>a+g.measureText(p[0]).width,0);rich(g,parts,W/2,y,Math.min(sz,sz*960/w),sc);};

const crossX=(g,x,y,r,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.lineCap='round';for(const[w,c]of[[r*.62,INK],[r*.36,'#ff3b30']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(-r,-r);g.lineTo(r,r);g.moveTo(r,-r);g.lineTo(-r,r);g.stroke();}g.restore();};
const tick=(g,x,y,r,k)=>{if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.lineCap=g.lineJoin='round';for(const[w,c]of[[r*.62,INK],[r*.36,'#58d66b']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(-r,0);g.lineTo(-r*.25,r*.75);g.lineTo(r*1.1,-r*.8);g.stroke();}g.restore();};
function ico(g,k,t){g.save();g.lineJoin=g.lineCap='round';g.strokeStyle=INK;g.lineWidth=13;const F=c=>{g.fillStyle=c;g.fill();g.stroke();};
  if(k==='corona'){g.beginPath();g.moveTo(-92,60);g.lineTo(-104,-54);g.lineTo(-46,-4);g.lineTo(0,-82);g.lineTo(46,-4);g.lineTo(104,-54);g.lineTo(92,60);g.closePath();F('#ffd23e');for(const[x,y,c]of[[-104,-60,'#ff4b3e'],[0,-90,'#4aa8ff'],[104,-60,'#ff4b3e']]){g.beginPath();g.arc(x,y,15,0,7);F(c);}}
  if(k==='pelo'){g.beginPath();g.moveTo(-104,70);g.bezierCurveTo(-150,-70,-60,-120,10,-104);g.bezierCurveTo(100,-124,140,-30,104,70);g.bezierCurveTo(90,10,60,-14,20,-20);g.bezierCurveTo(-30,-4,-80,-10,-104,70);F('#5e2f1a');}
  if(k==='balon'){g.beginPath();g.arc(0,0,88,0,7);F('#fff8ec');g.fillStyle=INK;for(let i=0;i<5;i++){const a=i*1.257-1.57;g.beginPath();g.arc(Math.cos(a)*68,Math.sin(a)*68,19,0,7);g.fill();}g.beginPath();g.arc(0,0,27,0,7);g.fill();}
  if(k==='casa'){g.beginPath();g.rect(-20,40,40,66);F('#7a4a24');g.beginPath();g.rect(-78,-36,156,84);F('#c98a4c');g.beginPath();g.moveTo(-104,-30);g.lineTo(0,-108);g.lineTo(104,-30);g.closePath();F('#e2141f');g.beginPath();g.rect(-20,-10,40,56);F('#5a2f1a');}
  if(k==='perro'){g.scale(.66,.66);perro(g,0,150,t,{eyes:'dot',tongue:1});}
  if(k==='tomi'){g.drawImage(ICON.tomi,-150,-140,300,300*CH/CW);}
  g.restore();}
function bubble(g,x,y,k,e,t,o={}){if(e<=0)return;const r=o.r||172;g.save();g.translate(x,y+Math.sin(t*3)*7);g.scale(e,e);g.fillStyle='#fff';g.strokeStyle=INK;g.lineWidth=15;const d=o.d??1;for(const[a,b,q]of[[-120*d,195,30],[-158*d,252,18]]){g.beginPath();g.arc(a,b,q,0,7);g.stroke();g.fill();}
  g.beginPath();g.arc(0,0,r,0,7);g.stroke();g.fill();g.save();g.beginPath();g.arc(0,0,r-6,0,7);g.clip();const s=o.s||1.12;g.scale(s,s);ico(g,k,t);g.restore();g.restore();}
function bigPlate(g,n,t,e,y=880,gap){g.save();g.translate(W/2,y);g.scale(e,e);g.lineJoin='round';g.strokeStyle=INK;g.lineWidth=20;g.beginPath();g.ellipse(0,0,445,430,0,0,7);g.fillStyle='#fff';g.fill();g.stroke();g.beginPath();g.ellipse(0,0,345,332,0,0,7);g.fillStyle='#e3ecf8';g.fill();g.lineWidth=7;g.strokeStyle='#b7c6dd';g.stroke();
  for(let i=0;i<12;i++){const a=i/12*6.283-1.5708,x=Math.cos(a)*250,yy=Math.sin(a)*240;if(i<n)uva(g,x,yy,50);else if(gap||n===1){g.setLineDash([16,13]);g.lineWidth=8;g.strokeStyle='#8fa3c0';g.beginPath();g.arc(x,yy,46,0,7);g.stroke();g.setLineDash([]);}}g.restore();}
const dim=(g,a,c='20,8,44')=>{if(a>0){g.fillStyle=`rgba(${c},${a})`;g.fillRect(0,0,W,H);}};
function overlay(g,t){
  if(isFB(t)){g.save();g.globalCompositeOperation='saturation';g.globalAlpha=.3;g.fillStyle='#8a8494';g.fillRect(0,0,W,H);g.restore();const q=g.createRadialGradient(W/2,H*.45,H*.25,W/2,H*.45,H*.62);q.addColorStop(0,'rgba(255,230,190,0)');q.addColorStop(1,'rgba(255,225,190,.6)');g.fillStyle=q;g.fillRect(0,0,W,H);}
  const imp=(a,d,col)=>{const u=t-a;if(u<0||u>d)return;const r=rnd(Math.floor(u*FPS)+7);g.save();g.translate(W/2,H*.42);g.fillStyle=col;g.globalAlpha=1-u/d;for(let i=0;i<44;i++){const q=r()*6.283,w=.008+r()*.016,r0=560+r()*260;g.beginPath();g.moveTo(Math.cos(q)*r0,Math.sin(q)*r0);g.lineTo(Math.cos(q-w)*1500,Math.sin(q-w)*1500);g.lineTo(Math.cos(q+w)*1500,Math.sin(q+w)*1500);g.fill();}g.restore();};
  for(const a of[BICI,PUM,24.45,37.1,BACK+1.02])imp(a,.45,'#fff');imp(CASA,.7,'#ffd23e');imp(26.04,.5,'#ff3b30');imp(53.16,.5,'#58d66b');
  const fl=(a,d,m)=>{const u=t-a;if(u>=0&&u<d){g.fillStyle=`rgba(255,245,225,${m*(1-u/d)})`;g.fillRect(0,0,W,H);}};for(const a of[25.17,26.97,42.86,44.6,45.08,47.05])fl(a,.18,.85);for(const a of[HERO,BICI,PUM,CASA])fl(a,.12,.5);
  if(t<HERO){const u=t*3%1;g.save();g.strokeStyle='rgba(255,255,255,.75)';g.lineCap='round';g.lineWidth=9;for(let i=0;i<5;i++){const x=640+i*92,y=790+((i*67+u*90)%110);g.beginPath();g.moveTo(x,y);g.lineTo(x,y+70+(i%2)*40);g.stroke();}g.restore();}
  if(inR(t,3.1,4.26))txt(g,'?',540,470,300,'#ffd21f',.14,.1+Math.sin(t*6)*.08,pop(t,3.12));
  if(inR(t,5.12,6.3))txt(g,'12',W/2,420,300,'#ffd21f',.16,-.04,pop(t,5.2));
  // one grape, one wish
  if(inR(t,6.3,8.49)){dim(g,.62*ss(t,6.3,6.5));bigPlate(g,12,t,cl(pop(t,6.32),0,1.1));if(t>7.2){txt(g,'1 UVA',W/2,250,190,'#a8e85a',.18,-.02,pop(t,7.22));txt(g,'= 1 DESEO',W/2,420,140,'#ffd21f',.2,0,pop(t,7.8));}}
  if(inR(t,8.8,9.97)){bubble(g,750,440,'corona',pop(t,8.85),t);crossX(g,750,440,120,pop(t,9.6,.2));}
  if(inR(t,10.2,11.63)){bubble(g,750,440,'pelo',pop(t,10.35),t);crossX(g,750,440,120,pop(t,11.14,.2));}
  if(inR(t,12.1,12.62))bubble(g,750,440,'balon',pop(t,12.2),t);
  if(inR(t,13.6,14.4))bubble(g,750,440,'casa',pop(t,13.7),t);
  // grapes left
  if(inR(t,14.4,16.3)){let n=9-TOYS.filter(q=>t>=q[5]).length;n=Math.max(1,n);uva(g,130,420,62);txt(g,'x'+n,290,425,150,'#fff',.2,0,1+.25*Math.max(0,1-((t-15.08)%.12)/.12)*(t>15.1&&t<16.05?1:0));}
  if(inR(t,20.71,21.2)){const k=pop(t,20.71);g.save();g.strokeStyle='#ffd21f';g.lineWidth=22;const[a,b]=proj(-2.25,.66,.15);g.beginPath();g.arc(a,b,lp(520,330,cl(k)),0,7);g.stroke();g.restore();}
  if(inR(t,26.97,28.4)){dim(g,.62);bigPlate(g,1,t,cl(pop(t,27.0),0,1.1));}
  if(inR(t,28.7,31.55)){const k=pop(t,28.75);if(t<30.95){bubble(g,760,420,'nada',k,t);txt(g,'♥',760,425+Math.sin(t*3)*7,230,'#ff4b6e',.1,0,k*(1+.08*Math.sin(t*9)));}else bubble(g,760,420,'perro',lp(.8,1,cl(pop(t,30.95),0,1.2)),t,{s:1.2});}
  if(inR(t,38.14,38.97))txt(g,'?',820,470,300,'#ffd21f',.14,.1+Math.sin(t*6)*.08,pop(t,38.16));
  if(inR(t,38.97,41.7)){dim(g,.62);bigPlate(g,11,t,cl(pop(t,39.0),0,1.1),880,1);txt(g,'NACHO',W/2,300,150,'#ff4b3e',.2,-.02,pop(t,39.1));txt(g,'11',W/2,880,250,'#a8e85a',.16,0,pop(t,39.95));if(t>40.78){const a=11/12*6.283-1.5708,k=pop(t,40.8);g.save();g.translate(W/2+Math.cos(a)*250,880+Math.sin(a)*240);g.scale(k,k);g.strokeStyle='#ff3b30';g.lineWidth=20;g.beginPath();g.arc(0,0,82+Math.sin(t*12)*5,0,7);g.stroke();g.restore();}}
  if(inR(t,43.45,44.6)){bubble(g,770,430,'tomi',pop(t,43.5),t,{s:1.05});txt(g,'♥',925,300,120,'#ff4b6e',.14,.15,pop(t,43.8));}
  // the rule, in full
  if(inR(t,47.25,49.82)){dim(g,.35);const row=(y,a,b,ic,lab,c)=>{const k=pop(t,a);if(k<=0)return;g.save();g.translate(W/2,y);g.scale(k,k);g.beginPath();g.roundRect(-465,-125,930,250,50);g.fillStyle='#fff';g.fill();g.lineWidth=15;g.strokeStyle=INK;g.stroke();g.save();g.translate(-340,0);g.scale(.88,.88);g.beginPath();g.rect(-150,-128,300,256);g.clip();ico(g,ic,t);g.restore();g.font='104px Lilita';g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(lab,20,6);g.restore();};
    row(400,47.45,0,'corona','PARA MÍ','#6b6078');crossX(g,890,400,68,pop(t,47.95,.2));row(700,48.3,0,'tomi','PARA OTRO','#1f9a4a');tick(g,900,700,66,pop(t,49.23,.2));}
  if(inR(t,57.95,59.6)){const k=pop(t,58.0);dim(g,.3*ss(t,57.95,58.15));for(const[x,n]of[[285,0],[795,1]]){g.save();g.translate(x,470);g.scale(k*1.02,k*1.02);g.beginPath();g.ellipse(0,0,225,215,0,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=15;g.strokeStyle=INK;g.stroke();for(let i=0;i<5;i++){const a=i/5*6.283-1.57;uva(g,Math.cos(a)*132,Math.sin(a)*126,42);}g.save();if(n)g.scale(-1,1);uva(g,12,0,46,1);g.restore();g.restore();}txt(g,'5½',285,760,120,'#a8e85a',.2,0,pop(t,58.45));txt(g,'5½',795,760,120,'#a8e85a',.2,0,pop(t,59.0));}
  if(t>59.6&&t<DUR){const m=ss(t,59.6,59.9);const q=g.createLinearGradient(0,0,0,860);q.addColorStop(0,`rgba(20,8,44,${.75*m})`);q.addColorStop(.75,`rgba(20,8,44,${.5*m})`);q.addColorStop(1,'rgba(20,8,44,0)');g.fillStyle=q;g.fillRect(0,0,W,860);ftxt(g,[['¿Y tú, con la última uva?','#fff']],322,92,cl(pop(t,59.68),0,1.2));const a=pop(t,60.94),o=pop(t,61.28),b=pop(t,61.42);if(a>0)txt(g,'PEDIR',W/2,446,140,'#ff7ab8',.22,-.02,a);if(o>0)txt(g,'o',W/2,545,74,'#fff',.22,0,o);if(b>0)txt(g,'DAR',W/2,646,140,'#58d66b',.22,.02,b);}
  const title=()=>{const q=g.createLinearGradient(0,0,0,760);q.addColorStop(0,'rgba(20,8,44,.78)');q.addColorStop(.7,'rgba(20,8,44,.5)');q.addColorStop(1,'rgba(20,8,44,0)');g.fillStyle=q;g.fillRect(0,0,W,760);ftxt(g,[['Y si una ','#fff'],['UVA','#a8e85a']],392,150);ftxt(g,[['te cumpliera','#fff']],517,110);ftxt(g,[['cualquier deseo','#ffd21f']],628,116);};
  if(t<HERO)title();
  // loop: a grape opens as a window on the first frame
  if(t>=LOOP&&loopImg){const k=cl((t-LOOP)/(DUR-LOOP-1/FPS)),z=20+1900*Math.pow(k,2.3);g.save();g.translate(W/2,H*.5);const el=m=>{g.beginPath();g.ellipse(0,0,z+m,(z+m)*1.1,0,0,7);};g.save();g.lineWidth=46;g.lineCap='round';g.strokeStyle=INK;g.beginPath();g.moveTo(0,-z*1.1-40);g.quadraticCurveTo(10,-z*1.1-110,60,-z*1.1-140);g.stroke();g.lineWidth=22;g.strokeStyle='#7a4a24';g.stroke();g.restore();el(74);g.fillStyle=INK;g.fill();el(56);g.fillStyle='#8fd14a';g.fill();el(14);g.fillStyle=INK;g.fill();el(0);g.clip();g.translate(-W/2,-H*.5);g.drawImage(loopImg,0,0);title();g.restore();}
  g.globalAlpha=1;g.drawImage(wm,860,140);
  let i=-1;for(let k=0;k<words.length;k++)if(t>=words[k][1]-.02)i=k;
  if(i>=0&&t>.08&&!(t>DUR-.2)){const[w,a,b]=words[i];const nx=words[i+1]?words[i+1][1]:DUR;if(t<Math.max(b+.35,Math.min(nx,b+.4))||nx-b<.4){const key=w.toLowerCase().replace(/["¡!¿?…,.:]/g,'');const col=w==='UNA.'?'#ff4b3e':COLW[key]||'#fff';const loud=/^["¡¿]*[A-ZÁÉÍÓÚÑ]{2,}/.test(w);const u=t-a;const sc=lp(.8,1,back(cl((u+.03)/.13)));txt(g,w.replace(/"/g,''),W/2+(loud?Math.sin(t*80)*7*Math.exp(-u*2):0),bigP(t)?1440:1290,loud?146:100,col,.22,loud?Math.sin(t*60)*.025*Math.exp(-u*2):0,sc);}}
}
const bigP=t=>inR(t,6.3,8.49)||inR(t,26.97,28.4)||inR(t,38.97,41.7);
const sm=document.createElement('canvas');sm.width=W;sm.height=H;const sg=sm.getContext('2d');
const glow=(g,src)=>{tg.globalAlpha=1;tg.filter='blur(5px) brightness(1.02)';tg.drawImage(src,0,0,tmp.width,tmp.height);tg.filter='none';g.save();g.globalCompositeOperation='screen';g.globalAlpha=.13;g.drawImage(tmp,0,0,W,H);g.restore();};
window.frame=(i,q=.93)=>{const t=i/FPS,g=o2;g.globalAlpha=1;
  if(t>=LOOP&&!loopImg){draw3d(0,g);glow(g,out);loopImg=document.createElement('canvas');loopImg.width=W;loopImg.height=H;loopImg.getContext('2d').drawImage(out,0,0);}
  const I=draw3d(t,g);
  if(I.c.yaw){const a=camAt(t-.5/FPS).yaw,b=camAt(t+.5/FPS).yaw;let d=Math.min(700,Math.abs(b-a)*W/(2*Math.tan(18*Math.PI/180)*W/H)*.9);if(Math.abs(b-a)>1)d=700;for(let k=0;k<6;k++){d/=2;sg.globalAlpha=1;sg.drawImage(out,0,0);g.globalAlpha=.5;g.drawImage(sm,k%2?d:-d,0);g.globalAlpha=1;}}
  glow(g,out);overlay(g,t);return out.toDataURL('image/jpeg',q);};
