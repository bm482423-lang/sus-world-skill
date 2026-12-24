// Street with a giant mirror in the wall at z=0. Real world: z<0. Mirror world: same street with scale.z=-1 (so every sign is truly reversed).
import * as T from 'three';
import {box,cyl,sph,tor,mk,mat,sign,rnd,building,tree,smooth,geo} from './world.js';
export const OP={x:1.3,y0:.18,y1:3.5};
function street(par,real){const g=new T.Group();if(!real)g.scale.z=-1;par.add(g);const R=rnd(61),A={g,blds:[],tiles:[]};
  const nc={cast:false};
  box(g,44,.2,30,'#d9c7a0',0,-.13,-15.1,{w:0,cast:false});
  const tm=[mat('#e6d2a6'),mat('#efdcb4'),mat('#dcc594')];const tg=new T.BoxGeometry(1.12,.06,1.12);
  for(let i=-9;i<=9;i++)for(let j=0;j<4;j++){const t=new T.Mesh(tg,tm[Math.floor(R()*3)]);t.position.set(i*1.18,-.012,-.62-j*1.18);t.receiveShadow=true;g.add(t);A.tiles.push([t,R(),R()]);}
  box(g,44,.14,.24,'#f4ead2',0,.0,-4.95,{w:.02,cast:false});box(g,44,.05,4.3,'#7d819c',0,-.02,-7.2,{w:0,cast:false});
  for(let i=-8;i<=8;i++)box(g,1.1,.02,.16,'#fff3c4',i*2.2,.02,-7.2,{w:0,cast:false});
  for(let i=0;i<5;i++)box(g,.42,.02,3.6,'#f7f7fb',-1.7+i*.85,.025,-7.2,{w:0,cast:false});
  box(g,44,.14,.24,'#f4ead2',0,0,-9.45,{w:.02,cast:false});
  const wg=new T.Group();g.add(wg);A.wall=wg;
  // ---- antique shop wall with the opening (front faces -z)
  const F=-.15,wc='#7b3f63',W=(w,h,c,x,y,o={})=>box(wg,w,h,.3,c,x,y,F,{cast:false,...o});
  W(2.3,7.6,wc,-(OP.x+1.15),3.8);W(2.3,7.6,wc,OP.x+1.15,3.8);W(OP.x*2,7.6-OP.y1,wc,0,(7.6+OP.y1)/2,{w:0});W(OP.x*2,OP.y0,wc,0,OP.y0/2,{w:0});
  box(wg,7.3,.3,.6,'#ffe9bd',0,7.6,-.2,nc);
  // golden frame
  const gz=-.36,gc='#f0b429',g2='#c98516';
  for(const s of[-1,1]){box(wg,.26,OP.y1-OP.y0+.4,.16,gc,s*(OP.x+.1),(OP.y0+OP.y1)/2,gz,nc);box(wg,.07,OP.y1-OP.y0+.1,.2,g2,s*(OP.x+.1),(OP.y0+OP.y1)/2,gz-.01,{cast:false,w:0});for(const y of[OP.y0,OP.y1]){sph(wg,.23,gc,s*(OP.x+.1),y,gz-.02,nc);sph(wg,.1,'#ffe07a',s*(OP.x+.1),y,gz-.22,{cast:false,w:.014});}}
  for(const y of[OP.y0,OP.y1]){box(wg,OP.x*2,.24,.16,gc,0,y,gz,nc);box(wg,OP.x*2,.07,.2,g2,0,y,gz-.01,{cast:false,w:0});}
  sph(wg,.3,gc,0,OP.y1+.2,gz-.02,nc);for(const s of[-1,1]){sph(wg,.2,gc,s*.36,OP.y1+.14,gz,nc);sph(wg,.14,gc,s*.62,OP.y1+.1,gz,nc);}
  sign(wg,'ANTIGÜEDADES',3.7,.72,'#2f1f4a','#ffd95a',0,4.75,-.38,{r:[0,Math.PI,0],border:'#ffd95a',cast:false});
  for(const s of[-1,1]){box(wg,1.1,1.5,.08,'#fff1d0',s*2.55,1.95,-.34,nc);box(wg,.92,1.3,.1,'#8fd0ea',s*2.55,1.95,-.35,{w:0,cast:false});cyl(wg,.16,.1,.44,s>0?'#e2141f':'#1f8f8a',s*2.55,1.55,-.42,{cast:false,w:.018});box(wg,1.2,.12,.3,'#fff1d0',s*2.55,1.17,-.42,nc);
    cyl(wg,.05,.05,.4,'#3a4163',s*3.0,3.5,-.5,{r:[1.2,0,0],cast:false,w:.016});sph(wg,.18,'#fff0b0',s*3.0,3.42,-.72,{cast:false,e:.5});}
  // neighbours on the same wall
  const nb=(x0,x1,c,h,t,sc)=>{const w=x1-x0,x=(x0+x1)/2;box(wg,w,h,.3,c,x,h/2,F,nc);box(wg,w+.1,.26,.5,'#fff',x,h,-.2,nc);const n=Math.round(w/1.5);for(let i=0;i<n;i++)for(let j=0;j<Math.floor((h-3.6)/1.5);j++){const X=x0+(i+.5)*w/n,Y=3.9+j*1.5;box(wg,.76,1,.08,'#fff4dc',X,Y,-.33,{w:.018,cast:false});box(wg,.58,.82,.1,'#9fd4f2',X,Y,-.34,{w:0,cast:false});}
    box(wg,w*.7,1.5,.1,'#bfe6f5',x-.2,1.35,-.33,nc);sign(wg,t,w*.8,.55,sc,'#fff',x,2.75,-.36,{r:[0,Math.PI,0],cast:false});};
  nb(-9,-3.65,'#5fa08c',6.6,'ZAPATOS','#24584a');nb(3.65,9,'#e4a94a',8.4,'LIBROS','#8a4a12');nb(-15,-9,'#c65f74',8.2,'RADIO','#5b1f35');nb(9,15,'#5b9bd1',6.8,'PELUCHES','#1d3f6b');
  // ---- opposite side
  const shop=(x,w,h,c,t,sc,aw,extra)=>{const b=new T.Group();b.position.set(x,0,-12.6);g.add(b);building(b,0,0,w,h,c,0,R,0);
    box(b,w*.86,1.5,.1,'#bfe6f5',0,1.05,1.03,nc);box(b,.1,1.5,.14,'#fff4dc',-w*.15,1.05,1.05,{w:0,cast:false});box(b,w*.9,.26,.2,'#fff4dc',0,.16,1.06,nc);
    const n=8;for(let i=0;i<n;i++)box(b,w*.9/n,.08,1.0,i%2?'#fff':aw,-w*.45+(i+.5)*w*.9/n,2.02,1.42,{r:[.45,0,0],w:.018});sign(b,t,w*.86,.72,sc,'#fff',0,2.72,1.12,{w:.022,border:'#fff'});if(extra)extra(b);A.blds.push([b,R(),R(),x]);return b;};
  shop(-10.9,5,6.4,'#9a77c4','CINE','#3b2466','#7d4fc0');shop(-5.45,5.2,6.2,'#e8794a','PANADERÍA','#9c3b14','#e2141f');shop(0,5.2,5.6,'#4f97d3','JUGUETES','#e2141f','#ffc91f',b=>{for(let i=0;i<4;i++)sph(b,.2,['#ffc91f','#e2141f','#47d16c','#ff7ad1'][i],-1.4+i*.95,.58,1.16,{w:.016,cast:false});});
  shop(5.45,5.2,6.6,'#6aa884','FLORES','#1c6e47','#ff7ad1');shop(10.9,5,6,'#e4b04a','CAFÉ','#6b3d12','#0b9444');
  for(const s of[-1,1])for(let k=0;k<3;k++){const b=new T.Group();b.position.set(s*(15.5+k*.2),0,-2.5-k*4.6);g.add(b);building(b,0,0,4.4,6+R()*3,['#d9925c','#4d8fa8','#c65f74'][k],-s*Math.PI/2,R,0);A.blds.push([b,R(),R(),s*15]);}
  for(const[x,z,s]of[[-3.3,-10.4,.85],[3.6,-10.5,.95],[-7.9,-10.3,.9],[8.2,-10.4,.9]]){const t=tree(g,x,z,s,0);A.blds.push([t,R(),R(),x]);}
  // street clock (its hands also run backwards in the mirror)
  const K=new T.Group();K.position.set(1.95,0,-10.2);g.add(K);A.clock=K;cyl(K,.07,.11,3.1,'#2f3b63',0,1.55,0,{w:.022});cyl(K,.24,.28,.2,'#2f3b63',0,.1,0);
  const cf=new T.Group();cf.position.set(0,3.55,0);K.add(cf);cyl(cf,.62,.62,.26,'#ffd23e',0,0,0,{r:[Math.PI/2,0,0],n:36});
  {const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='#fffaf0';x.beginPath();x.arc(256,256,256,0,7);x.fill();x.fillStyle='#2b1d1a';x.font='104px Lilita';x.textAlign='center';x.textBaseline='middle';for(let i=1;i<=12;i++){const a=i/12*6.283;x.save();if(i%3)x.font='54px Lilita';else x.font='104px Lilita';x.fillText(i,256+Math.sin(a)*192,262-Math.cos(a)*192);x.restore();}
   const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.CircleGeometry(.53,40),new T.MeshBasicMaterial({map:t}));m.position.z=.135;cf.add(m);}
  const hand=(l,w,c)=>{const p=new T.Group();p.position.z=.16;cf.add(p);box(p,w,l,.03,c,0,l/2-.04,0,{w:0,cast:false});return p;};A.hh=hand(.27,.065,'#2b1d1a');A.mh=hand(.4,.05,'#2b1d1a');A.sh=hand(.44,.022,'#e2141f');
  A.blds.push([K,.35,.6,1.95]);
  // lamps, bench, hydrant, car
  for(const[x,z]of[[-5.6,-4.4],[5.6,-4.4],[-1.9,-10.0]]){cyl(g,.06,.09,3.4,'#3a4163',x,1.7,z);sph(g,.24,'#fff3c4',x,3.55,z);cyl(g,.09,.26,.18,'#3a4163',x,3.8,z);}
  {const h=new T.Group();h.position.set(-3.5,0,-4.2);g.add(h);cyl(h,.17,.2,.62,'#e2141f',0,.31,0);sph(h,.17,'#e2141f',0,.64,0);cyl(h,.07,.07,.52,'#ffd23e',0,.42,0,{r:[0,0,Math.PI/2],w:.018});A.blds.push([h,.2,.5,-3.5]);}
  {const c=new T.Group();c.position.set(-5.6,0,-8.4);g.add(c);box(c,2.6,.6,1.2,'#ff6b4a',0,.55,0);box(c,1.5,.55,1.08,'#ff6b4a',-.1,1.1,0);box(c,1.3,.4,1.12,'#bfe6f5',-.1,1.1,0,{w:0});for(const x of[-.8,.8])for(const z of[-.6,.6])cyl(c,.27,.27,.16,'#2b2f45',x,.27,z,{r:[Math.PI/2,0,0]});for(const z of[-.35,.35])sph(c,.11,'#fff3c4',1.3,.6,z,{w:.016});A.blds.push([c,.1,.9,-5.6]);}
  for(const q of A.blds){q[0].userData.p=q[0].position.clone();q[0].userData.r=q[0].rotation.clone();}
  return A;}
export function mirrorSet(scene){const g=new T.Group();scene.add(g);const A={g,real:street(g,1),mir:street(g,0)};const R=rnd(17);
  // wrecking ball (real world only)
  const B=new T.Group();g.add(B);A.ball=B;sph(B,.95,'#444a63',0,0,0,{w:.04});tor(B,.95,.07,'#ffc91f',0,0,0,{r:[Math.PI/2,0,0],w:.016});cyl(B,.3,.42,.3,'#6f7684',0,1.0,0);
  A.links=[];for(let i=0;i<34;i++)A.links.push(tor(B,.15,.05,'#8a92a3',0,1.3+i*.24,0,{r:[0,i%2?Math.PI/2:0,0],w:.016,cast:false}));
  // glass
  const c=document.createElement('canvas');c.width=780;c.height=996;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const h=OP.y1-OP.y0;
  const gl=new T.Mesh(new T.PlaneGeometry(OP.x*2,h),new T.MeshBasicMaterial({map:t,transparent:true,side:T.DoubleSide,depthWrite:false,toneMapped:false}));gl.position.set(0,(OP.y0+OP.y1)/2,0);g.add(gl);A.glass={c,t,m:gl,sig:''};
  // boards behind the empty frame (after the burst)
  A.back=new T.Group();g.add(A.back);for(let i=0;i<6;i++)box(A.back,OP.x*2/6,h,.06,i%2?'#6b4426':'#7a5030',-OP.x+(i+.5)*OP.x*2/6,(OP.y0+OP.y1)/2,.1,{w:.018,cast:false});
  // teeth of glass left in the frame + flying shards
  const sm=new T.MeshBasicMaterial({color:'#cfefff',side:T.DoubleSide}),sm2=new T.MeshBasicMaterial({color:'#8fd3f2',side:T.DoubleSide});const shard=(r)=>{const s=new T.Shape();s.moveTo(-r,-r*.7);s.lineTo(r,-r*.4*R());s.lineTo(r*(R()-.5),r);s.closePath();return smooth(new T.ExtrudeGeometry(s,{depth:.02,bevelEnabled:false}));};
  A.sh=[];for(let i=0;i<70;i++){const m=mk(g,shard(.08+R()*.2),i%3?sm:sm2,0,0,0,{w:.016,cast:false});m.userData={o:[(R()-.5)*2.4,.4+R()*2.9,-.1],v:[(R()-.5)*4.4,R()*3.2,-(1.2+R()*4.2)],s:[R()*9,R()*9]};A.sh.push(m);}
  // small shards when the hole opens (into the mirror world)
  A.sh2=[];for(let i=0;i<26;i++){const m=mk(g,shard(.05+R()*.1),i%3?sm:sm2,0,0,0,{w:.012,cast:false});m.userData={o:[.35+(R()-.5)*.6,1.25+(R()-.5)*.6,.05],v:[(R()-.5)*3,R()*2.4,1+R()*3],s:[R()*9,R()*9]};A.sh2.push(m);}
  // the arm that comes through
  A.arm=new T.Group();g.add(A.arm);const ink=mat('#2b1d1a');A.armC=new T.Mesh(new T.CylinderGeometry(.026,.026,1,10),ink);A.arm.add(A.armC);A.armH=new T.Mesh(new T.IcosahedronGeometry(.058,3),ink);A.arm.add(A.armH);
  // ---- sky that breaks (mirror world only)
  const S=new T.Group();S.position.set(0,20,27);S.rotation.y=Math.PI;g.add(S);A.sky=S;
  {const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');const q=x.createRadialGradient(512,560,30,512,512,720);q.addColorStop(0,'#6a35c9');q.addColorStop(.35,'#2a1460');q.addColorStop(1,'#0b0620');x.fillStyle=q;x.fillRect(0,0,1024,1024);const r=rnd(4);for(let i=0;i<420;i++){x.fillStyle=`rgba(255,255,255,${.3+r()*.7})`;x.beginPath();x.arc(r()*1024,r()*1024,.6+r()*2,0,7);x.fill();}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(76,76),new T.MeshBasicMaterial({map:t,fog:false}));m.position.z=-1.2;S.add(m);}
  const mat0=new T.MeshBasicMaterial({color:'#3a1d86',fog:false});A.plates=[];const N=13,rr=[0,1.7,3.8,6.6,10.4,15.5,23,38],P=(i,j)=>{if(i===0)return[0,0];const q=rnd(1+i*131+((j%N+N)%N)*17);q();q();const a=((j%N)+(q()-.5)*.55+(i%2)*.5)/N*6.283,r=rr[i]*(1+(q()-.5)*.26);return[Math.cos(a)*r,Math.sin(a)*r];};
  for(let i=0;i<rr.length-1;i++)for(let j=0;j<N;j++){const pts=i===0?[P(0,0),P(1,j),P(1,j+1)]:[P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)];const cx=pts.reduce((a,p)=>a+p[0],0)/pts.length,cy=pts.reduce((a,p)=>a+p[1],0)/pts.length;const s=new T.Shape(pts.map(p=>new T.Vector2(p[0]-cx,p[1]-cy)));
    const k=Math.min(1,Math.max(0,(cy+16)/30)),col=new T.Color('#cfeaf6').lerp(new T.Color('#3f9be8'),k);col.offsetHSL(0,0,(R()-.5)*.05);const m=mk(S,smooth(new T.ExtrudeGeometry(s,{depth:.3,bevelEnabled:false})),new T.MeshBasicMaterial({color:col,fog:false}),cx,cy,0,{w:0,cast:false,recv:false});m.userData={p:[cx,cy],r:Math.hypot(cx,cy),z:Math.max(...pts.map(p=>Math.hypot(p[0]-cx,p[1]-cy))),q:R(),s:R()};const ed=new T.Group();m.add(ed);m.userData.ed=ed;const em=mat0;pts.forEach((p,n)=>{const q=pts[(n+1)%pts.length],dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy);const b=new T.Mesh(new T.PlaneGeometry(L+.1,.15+i*.012),em);b.position.set((p[0]+q[0])/2-cx,(p[1]+q[1])/2-cy,.33);b.rotation.z=Math.atan2(dy,dx);ed.add(b);});A.plates.push(m);}
  // debris
  A.deb=[];for(let i=0;i<60;i++){const s=.14+R()*.4;A.deb.push([box(g,s,s*(.6+R()*.6),s,['#e8794a','#4f97d3','#6aa884','#e4b04a','#efdcb4','#7d819c'][i%6],0,0,0,{w:.02,cast:false}),(R()-.5)*13,R(),3+R()*9,R()*6.28]);}
  return A;}
function hole(x,k,cx,cy){const q=rnd(5),n=20;x.beginPath();for(let i=0;i<n;i++){const a=i/n*6.283,r=(i%2?.72+q()*.2:1+q()*.22)*k;x[i?'lineTo':'moveTo'](cx+Math.cos(a)*r*.86,cy+Math.sin(a)*r*1.15);}x.closePath();}
function drawGlass(G,crack,hk){const x=G.c.getContext('2d'),W=780,H=996;x.clearRect(0,0,W,H);
  x.fillStyle='rgba(190,232,255,.10)';x.fillRect(0,0,W,H);for(const[a,w,o]of[[90,90,.20],[215,34,.16],[560,130,.12]]){x.fillStyle=`rgba(255,255,255,${o})`;x.beginPath();x.moveTo(a+240,0);x.lineTo(a+240+w,0);x.lineTo(a-200+w,H);x.lineTo(a-200,H);x.fill();}
  if(crack>0){const q=rnd(9),cx=495,cy=770;x.lineCap='round';const L=[];for(let i=0;i<17;i++){let a=i/17*6.28+q()*.3,X=cx,Y=cy;const pt=[[X,Y]];for(let k=0;k<7;k++){a+=(q()-.5)*.7;const d=130*(.7+q()*.6);X+=Math.cos(a)*d;Y+=Math.sin(a)*d;pt.push([X,Y]);}L.push(pt);}
    const n=crack*7;const path=()=>{for(const pt of L){x.beginPath();x.moveTo(...pt[0]);for(let k=1;k<=7;k++){const f=Math.min(1,n-k+1);if(f<=0)break;x.lineTo(pt[k-1][0]+(pt[k][0]-pt[k-1][0])*f,pt[k-1][1]+(pt[k][1]-pt[k-1][1])*f);}x.stroke();}
      for(let r=1;r<n-.5;r++){x.beginPath();for(let i=0;i<L.length;i++){if((i*7+r*3)%5===0){x.moveTo(...L[i][r]);continue;}x[i?'lineTo':'moveTo'](...L[i][r]);}x.stroke();}};
    x.strokeStyle='rgba(43,29,26,.85)';x.lineWidth=8;path();x.strokeStyle='#fff';x.lineWidth=3.4;path();}
  if(hk>0){const r=185*hk;x.globalCompositeOperation='destination-out';hole(x,r,495,560);x.fillStyle='#000';x.fill();x.globalCompositeOperation='source-over';hole(x,r,495,560);x.strokeStyle='#2b1d1a';x.lineWidth=15;x.lineJoin='round';x.stroke();x.strokeStyle='#dff5ff';x.lineWidth=6;x.stroke();}
  G.t.needsUpdate=true;}
const V=(a)=>new T.Vector3(...a);
export function stepMirror(A,t,S){ // S:{sec,crack,hole,burst,ball,sky,ruin,armTo,armK,hole2}
  for(const w of[A.real,A.mir]){w.sh.rotation.z=-Math.floor(S.sec)*.1047-((S.sec%1)<.12?(S.sec%1)/.12-1:0)*.1047*1;w.mh.rotation.z=-1.05-S.sec*.0017;w.hh.rotation.z=-5.3;}
  const sg=`${S.crack.toFixed(3)}|${S.hole.toFixed(3)}`;if(A.glass.sig!==sg){A.glass.sig=sg;drawGlass(A.glass,S.crack,S.hole);}
  const br=S.burst>=0;A.glass.m.visible=!br;A.back.visible=br;A.mir.g.visible=!br;A.mir.wall.visible=!S.nw;A.real.g.visible=!S.nw;if(S.nw){A.glass.m.visible=false;}
  A.sh.forEach((m,i)=>{const u=S.burst;m.visible=br;if(!br)return;const{o,v,s}=m.userData;const y=o[1]+v[1]*u-4.9*u*u;const tl=(v[1]+Math.sqrt(v[1]*v[1]+19.6*(o[1]-.03)))/9.8,q=Math.min(u,tl);m.position.set(o[0]+v[0]*q,Math.max(.03+(i%7)*.004,y),o[2]+v[2]*q);if(u<tl)m.rotation.set(s[0]*u,s[1]*u,0);else m.rotation.set(-Math.PI/2,0,s[0]);});
  A.sh2.forEach((m,i)=>{const u=S.hole2;m.visible=u>=0&&!br&&!S.nw;if(!m.visible)return;const{o,v,s}=m.userData;const tl=(v[1]+Math.sqrt(v[1]*v[1]+19.6*(o[1]-.03)))/9.8,q=Math.min(u,tl);m.position.set(o[0]+v[0]*q,Math.max(.03,o[1]+v[1]*u-4.9*u*u),o[2]+v[2]*q);if(u<tl)m.rotation.set(s[0]*u,s[1]*u,0);else m.rotation.set(-Math.PI/2,0,s[0]);});
  A.ball.visible=!!S.ball&&!S.nw;if(S.ball){A.ball.position.set(...S.ball);A.ball.rotation.z=S.ball[3]||0;A.ball.rotation.x=S.ball[4]||0;A.ball.position.set(S.ball[0],S.ball[1],S.ball[2]);}
  A.arm.visible=S.armK>0&&!S.nw;if(S.armK>0){const a=V(S.armA),b=V(S.armA).lerp(V(S.armB),S.armK),d=b.clone().sub(a);A.armC.position.copy(a).addScaledVector(d,.5);A.armC.scale.y=d.length();A.armC.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());A.armH.position.copy(b);}
  // sky
  A.sky.visible=S.sky>=0&&!br;if(A.sky.visible)for(const m of A.plates){const{p,r,q,s}=m.userData,u=S.sky-r*.013;const hit=u>0;const k=hit?1-Math.min(.3,(.16+.10*Math.min(1,u*1.4))/m.userData.z):1.002;m.scale.set(k,k,1);m.userData.ed.visible=hit;const f=S.sky-(.5+r*.05+q*2.1);m.visible=true;if(f>0){m.position.set(p[0]*(1+f*.05),p[1]-f*f*4.2,f*4.5);m.rotation.set(f*(1+s*1.6),f*(q-.5)*3,f*(s-.5)*2);if(p[1]-f*f*4.2<-34)m.visible=false;}else{m.position.set(p[0]+(hit?(q-.5)*.05:0),p[1],0);m.rotation.set(hit?(q-.5)*.03:0,hit?(s-.5)*.03:0,0);}}
  // street torn upwards
  const ru=S.ruin;A.mir.blds.forEach(([b,q,s,x],i)=>{const u=Math.max(0,ru-(i*.61%1)*1.5-.05);const P=b.userData.p,r=b.userData.r;b.position.set(P.x+Math.sin(u*2+q*6)*u*.25,P.y+u*u*1.9+(u>0?Math.sin(t*40+i)*.03*Math.min(1,u*4):0),P.z+u*u*.15);b.rotation.set(r.x+u*u*.10*(q-.5),r.y+u*(s-.5)*.35,r.z+u*(q-.5)*.38);b.visible=b.position.y<26;});
  A.mir.tiles.forEach(([m,q,s],i)=>{const far=-m.position.z;const u=Math.max(0,ru-1.1-q*3-(far<2?2.2:0))*(far<4.6&&Math.abs(m.position.x)<3.2?0:1);m.position.y=-.012+u*u*1.5;m.rotation.set(u*q*2,0,u*(s-.5)*2);});
  A.deb.forEach(([m,x,y,z,p],i)=>{m.visible=ru>.2+y*1.2&&!br;if(m.visible){const u=(ru-.2-y*1.2)*(.5+(i%5)*.13);const h=(u*3.2)%13;m.position.set(x+Math.sin(u*1.6+p)*.8,h-.4,z);m.rotation.set(u*2+p,u*1.4,p);}});}
