// Seaside: promenade (x 0), room inside the lighthouse (x 70), lighthouse island with dock (x 120).
import * as T from 'three';
import {box,cyl,sph,tor,mk,mat,sign,rnd,geo,COL,lights,smooth} from './world.js';
export const RX=70,IX=120,FARO=[4.2,-.7,-33],SEA=-.7; // room centre, island centre, far lighthouse, sea level
const cvT=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;};
export const BW=1.0,BH=.72,BD=.8;
// open gift box with walls that can lean, sag, get wet and fall
export function regaloBox(par,c1,c2){const g=new T.Group();par.add(g);const m1=mat(c1).clone(),m2=mat(c2).clone(),mi=mat('#c99a5e').clone(),A={g,walls:[],m:[[m1,new T.Color(c1)],[m2,new T.Color(c2)],[mi,new T.Color('#c99a5e')]]};
  const wall=(w,x,z,ry)=>{const p=new T.Group();p.position.set(x,0,z);p.rotation.y=ry;g.add(p);const q=new T.Group();p.add(q);box(q,w,BH,.05,m1,0,BH/2,0,{w:.018});box(q,.17,BH+.004,.06,m2,0,BH/2,.004,{w:0});box(q,w-.04,BH-.02,.02,mi,0,BH/2,-.03,{w:0,cast:false});A.walls.push(q);};
  wall(BW,0,BD/2,0);wall(BW,0,-BD/2,Math.PI);wall(BD,BW/2,0,Math.PI/2);wall(BD,-BW/2,0,-Math.PI/2);
  box(g,BW,.03,BD,mi,0,.02,0,{w:0,cast:false});
  A.luz=mk(g,new T.PlaneGeometry(BW-.08,BD-.08),new T.MeshBasicMaterial({color:'#ffe98a',transparent:true,opacity:0,depthWrite:false}),0,.05,0,{r:[-Math.PI/2,0,0],w:0,cast:false});
  const bt=cvT(128,256,x=>{const q=x.createLinearGradient(0,256,0,0);q.addColorStop(0,'rgba(255,236,150,.95)');q.addColorStop(1,'rgba(255,236,150,0)');x.fillStyle=q;x.beginPath();x.moveTo(26,256);x.lineTo(102,256);x.lineTo(128,0);x.lineTo(0,0);x.fill();});
  A.haz=mk(g,new T.PlaneGeometry(1.45,1.5),new T.MeshBasicMaterial({map:bt,transparent:true,opacity:0,depthWrite:false}),0,BH+.6,-.3,{w:0,cast:false,recv:false});
  const L=new T.Group();par.add(L);A.lid=L;box(L,BW+.1,.16,BD+.1,m1,0,.08,0,{w:.018});box(L,.18,.17,BD+.11,m2,0,.081,0,{w:0});box(L,BW+.11,.17,.18,m2,0,.081,0,{w:0});for(const q of[-1,1])tor(L,.13,.05,m2,q*.13,.25,0,{r:[0,.35*q,0],w:.014});sph(L,.07,m2,0,.22,0,{w:.012});
  return A;}
export function stepBox(A,o,t){A.g.visible=A.lid.visible=!!o;if(!o)return;const w=o.wet||0,ln=o.lean||0,h=1-(o.sag||0),jit=o.jit?Math.sin(t*42)*.012*o.jit:0;
  A.g.position.set(o.x+jit,o.y||0,o.z||0);A.g.scale.set(1,h,1);const[f,b,r,l]=A.walls;f.rotation.x=ln*(o.fr??.75)+w*.05*Math.sin(t*2);b.rotation.x=ln*1.05;r.rotation.x=ln*1.2;l.rotation.x=ln*.9;
  A.m.forEach(([m,c])=>m.color.copy(c).multiplyScalar(1-w*.36));A.luz.material.opacity=o.luz||0;A.haz.material.opacity=(o.luz||0)*.8;A.haz.visible=(o.luz||0)>.02;
  const L=o.lid||[o.x,BH-.1,o.z||0,0];A.lid.position.set(L[0],L[1],L[2]);A.lid.rotation.set(L[4]||0,0,L[3]||0);A.lid.visible=o.lid!==0;}
function faro(par,x,y,z,s){const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);par.add(g);const A={g};
  for(let i=0;i<6;i++){const r0=1.15-i*.085,r1=1.15-(i+1)*.085;cyl(g,r1,r0,1.15,i%2?'#e2303a':'#fffaf0',0,.57+i*1.15,0,{n:28,w:.03});}
  cyl(g,.95,.8,.2,'#fffaf0',0,7.0,0,{n:28});for(let i=0;i<14;i++){const a=i/14*6.283;cyl(g,.025,.025,.42,'#2f3550',Math.cos(a)*.86,7.3,Math.sin(a)*.86,{w:.01,n:6});}tor(g,.86,.03,'#2f3550',0,7.5,0,{r:[Math.PI/2,0,0],w:.01});
  A.lm=new T.MeshBasicMaterial({color:'#ffe98a'});cyl(g,.46,.46,.85,A.lm,0,7.5,0,{n:20,cast:false});for(let i=0;i<6;i++){const a=i/6*6.283+.3;cyl(g,.03,.03,.85,'#2f3550',Math.cos(a)*.47,7.5,Math.sin(a)*.47,{w:0,n:6});}cyl(g,.05,.62,.62,'#e2303a',0,8.2,0,{n:24});sph(g,.1,'#ffd23e',0,8.58,0);
  box(g,.62,1.25,.12,'#2f6fb0',0,.62,1.12,{w:.02});for(const yy of[2.7,4.9])box(g,.4,.55,.1,'#ffd873',0,yy,1.02-yy*.05+.1,{w:.025,e:.5});
  const gt=cvT(256,256,q=>{const r=q.createRadialGradient(128,128,4,128,128,128);r.addColorStop(0,'rgba(255,250,210,1)');r.addColorStop(.25,'rgba(255,236,140,.75)');r.addColorStop(1,'rgba(255,236,140,0)');q.fillStyle=r;q.fillRect(0,0,256,256);});
  A.gl=mk(g,new T.PlaneGeometry(6.5,6.5),new T.MeshBasicMaterial({map:gt,transparent:true,depthWrite:false}),0,7.5,.7,{w:0,cast:false,recv:false});
  const hz=cvT(256,64,q=>{const r=q.createLinearGradient(0,0,256,0);r.addColorStop(0,'rgba(255,240,160,.85)');r.addColorStop(1,'rgba(255,240,160,0)');q.fillStyle=r;q.beginPath();q.moveTo(0,26);q.lineTo(256,0);q.lineTo(256,64);q.lineTo(0,38);q.fill();});
  A.hz=[0,1].map(i=>{const p=new T.Group();p.position.set(0,7.5,.3);g.add(p);const m=mk(p,new T.PlaneGeometry(17,3.4),new T.MeshBasicMaterial({map:hz,transparent:true,depthWrite:false,side:T.DoubleSide}),8.5,0,0,{w:0,cast:false,recv:false});p.rotation.z=i*Math.PI;return p;});return A;}
const LUC=(A,on,night)=>{A.lm.color.set(on>.5?'#fffbe0':night?'#8a7a4a':'#c9b878');A.gl.material.opacity=on*(night?1:.95);A.gl.scale.setScalar(.6+on*.5);A.hz.forEach(p=>{p.visible=on>.03;p.children[0].material.opacity=on*(night?.75:.42);});};
function pueblo(par,x,z,R){const g=new T.Group();g.position.set(x,SEA,z);par.add(g);const cs=['#f2784b','#3fa7c9','#f5c242','#e05780','#58b368','#9b6bd0','#fff3df'],L=[];sph(g,1,'#6fae4e',-7,-1,-9,{s:[17,8,4],w:0,cast:false});sph(g,1,'#83bd58',9,-1,-10,{s:[16,6.2,4],w:0,cast:false});box(g,44,1.1,1.4,'#f3e3c0',0,.3,2,{w:.04,cast:false});
  for(let r=0;r<2;r++)for(let i=0;i<13;i++){const w=2.1+R()*.7,h=(r?4.6:2.7)+R()*1.5,X=-15.5+i*2.55+(r?1.1:0),Z=r?-2.5:0;box(g,w,h,1.6,cs[(i*3+r*2)%7],X,h/2,Z,{w:.05,cast:false});cyl(g,.02,w*.74,.9,'#c65a34',X,h+.42,Z,{n:4,w:.04,r:[0,Math.PI/4,0],cast:false});for(let j=0;j<2;j++)for(let k=0;k<Math.floor(h/1.3);k++){const m=new T.MeshBasicMaterial({color:'#33506e'});box(g,.42,.55,.1,m,X-.5+j,.9+k*1.25,Z+.82,{w:0,cast:false});L.push([m,R()>.3]);}}
  box(g,2.2,8.5,1.8,'#fff3df',1.4,4.2,-1.2,{w:.05,cast:false});cyl(g,.02,1.7,1.9,'#e2303a',1.4,9.4,-1.2,{n:4,r:[0,Math.PI/4,0],w:.05,cast:false});cyl(g,.7,.7,.1,'#fffbe8',1.4,7.2,-.25,{r:[Math.PI/2,0,0],w:.04,cast:false});return L;}
function palm(g,x,z,s,ry){const p=new T.Group();p.position.set(x,0,z);p.scale.setScalar(s);p.rotation.y=ry;g.add(p);for(let i=0;i<10;i++){const u=(i+.5)/10;cyl(p,.15-.05*u,.2-.05*u,.42,i%2?'#8a5a30':'#a06d3c',Math.sin(u*1.4)*.5,u*3.8,0,{n:10,w:.018});}
  const s0=new T.Shape();s0.moveTo(0,0);s0.quadraticCurveTo(.8,.62,1.9,-.25);s0.quadraticCurveTo(.9,.12,0,-.12);const lg=smooth(new T.ExtrudeGeometry(s0,{depth:.04,bevelEnabled:false}));for(let i=0;i<8;i++)mk(p,lg,mat(i%2?'#3f9e46':'#58b84e'),.5,3.85,0,{r:[.25*Math.sin(i*2),i/8*6.283,.1],w:.022});for(let i=0;i<3;i++)sph(p,.13,'#7a4a24',.5+Math.cos(i*2.1)*.16,3.72,Math.sin(i*2.1)*.16,{w:.015});return p;}
export function faroSet(scene){const g=new T.Group();scene.add(g);const R=rnd(91),A={g,blink:[],seaM:[]};
  // sea in three tones and foam lines
  const sm=(c,n)=>{const m=new T.MeshBasicMaterial({color:c});A.seaM.push([m,new T.Color(c),new T.Color(n)]);return m;};
  for(const[z,d,c,n,y]of[[-50,70,'#1c86c4','#16306c',0],[-22,26,'#2c9fd6','#1c3f86',.01],[-8,16,'#48bbe4','#26559e',.02],[8,20,'#48bbe4','#26559e',.02]])mk(g,new T.PlaneGeometry(330,d),sm(c,n),60,SEA+y,z,{r:[-Math.PI/2,0,0],w:0,cast:false,recv:false});
  A.foam=[];for(let k=0;k<7;k++){const im=new T.InstancedMesh(new T.CircleGeometry(1,14),new T.MeshBasicMaterial({color:k<2?'#e9fbff':'#9bdcf2',transparent:true,opacity:.8}),130);im.frustumCulled=false;const M=new T.Matrix4(),Q=new T.Quaternion().setFromEuler(new T.Euler(-Math.PI/2,0,0));for(let i=0;i<130;i++){M.compose(new T.Vector3(-30+i*1.35+R()*1.2,0,(R()-.5)*(1+k*.8)),Q,new T.Vector3(.25+R()*.55+k*.1,.035+R()*.04+k*.012,1));im.setMatrixAt(i,M);}im.position.set(0,SEA+.05,[-4,-6,-9,-13,-18,-25,-33][k]);g.add(im);A.foam.push(im);}
  // clouds and gulls
  A.cl=[];for(let i=0;i<13;i++){const c=new T.Group();for(let j=0;j<4;j++)mk(c,geo('fcl'+(j%2),()=>new T.IcosahedronGeometry(1+(j%2)*.5,3)),new T.MeshBasicMaterial({color:'#fff'}),j*1.35-2,(j%2)*.4,0,{w:0,cast:false,recv:false});c.position.set(-28+i*15,11+(i*37%5),-55);c.scale.setScalar(1.4);g.add(c);A.cl.push(c);}
  // ---- promenade
  const M=new T.Group();g.add(M);const pv=mk(M,new T.BoxGeometry(60,.6,13),'#f0d9ae',0,-.3,4.1,{w:0,cast:false});
  for(let i=0;i<34;i++)for(let j=0;j<8;j++){if((i+j)%2)continue;mk(M,geo('los',()=>new T.PlaneGeometry(.98,.98)),mat(['#e8c78e','#f8e6c4'][(i>>1)%2]),-16.5+i,.005,-1.6+j,{r:[-Math.PI/2,0,0],w:0,cast:false});}
  // low wall with balusters
  box(M,60,.16,.5,'#fff6e2',0,.08,-2.15,{w:.02});box(M,60,.16,.56,'#fff6e2',0,.86,-2.15,{w:.02});for(let i=0;i<60;i++){const x=-14.8+i*.5;cyl(M,.09,.13,.62,'#fff6e2',x,.47,-2.15,{n:12,w:.016});}for(let i=0;i<8;i++)box(M,.5,1.05,.6,'#ffe2b0',-14+i*4,.52,-2.15,{w:.02});
  palm(M,-2.9,-1.4,1.1,.2);palm(M,3.5,-1.5,1.0,2.6);palm(M,-7.5,-1.3,1.2,.5);palm(M,8.5,-1.3,1.15,2.9);
  for(const x of[-5,6]){cyl(M,.05,.08,3.3,'#2f7f86',x,1.65,-1.7);sph(M,.24,new T.MeshBasicMaterial({color:'#fff0b8'}),x,3.45,-1.7,{cast:false});}
  A.blink.push(...lights(M,[-9,3.6,-1.7],[-5,3.4,-1.7],12,.35,COL),...lights(M,[-5,3.4,-1.7],[6,3.4,-1.7],30,.5,COL));
  // presents of the others
  const gift=(p,x,y,z,s,a,b,r)=>{const q=new T.Group();q.position.set(x,y,z);q.rotation.y=r;p.add(q);box(q,s,s*.8,s,a,0,s*.4,0);box(q,s*1.03,s*.82,s*.2,b,0,s*.4,0,{w:0});box(q,s*.2,s*.82,s*1.03,b,0,s*.4,0,{w:0});for(const k of[-1,1])tor(q,s*.15,s*.05,b,k*s*.15,s*.92,0,{r:[0,.3*k,0],w:.014});};
  gift(M,2.5,0,-1.2,.6,'#2fa36b','#ffd23e',.3);gift(M,3.1,0,-.9,.45,'#8e54d8','#fff',-.3);gift(M,-1.95,0,-1.45,.5,'#ff8a2e','#fff',.2);
  A.fa=faro(g,...FARO,1);A.isla=new T.Group();sph(g,1,'#a08a78',FARO[0],SEA-.2,FARO[2],{s:[5,1.3,2.6],cast:false});sph(g,1,'#6fae4e',FARO[0]-.5,SEA+.35,FARO[2]-.4,{s:[3.6,1.1,2],cast:false});
  // ---- island
  const I=new T.Group();I.position.set(IX,0,0);g.add(I);mk(I,new T.CylinderGeometry(6.6,7.4,1.0,40),'#a08a78',-1.4,-.62,-1.2,{cast:false});cyl(I,6.2,6.5,.3,'#8fc65e',-1.4,-.13,-1.2,{n:40,cast:false});cyl(I,3.3,3.4,.06,'#f0d9ae',-1.0,.0,.9,{n:36,w:0,cast:false});
  A.fb=faro(I,-2.6,0,-2.6,.9);for(let i=0;i<16;i++){const a=i/16*6.283;sph(I,.5,['#8d7867','#a89282','#bda999'][i%3],-1.4+Math.cos(a)*6.5,-.35,-1.2+Math.sin(a)*6.4,{s:[1.2,.8+R()*.5,1]});}
  for(let i=0;i<13;i++)box(I,.42,.1,1.7,['#a9693a','#b97a48','#9a5d33'][i%3],3.3+i*.46,.02,1.0,{w:.014});for(const x of[4.2,6.4,8.6])for(const z of[.1,1.9])cyl(I,.1,.1,1.5,'#7a4a24',x,-.2,z,{n:12});
  sph(I,.4,'#4fae3a',.6,.25,-2.4);sph(I,.5,'#5cbd42',1.2,.3,-2.8);
  // boat, origin on the water line in the middle of the hull
  const B=new T.Group();I.add(B);A.barca=B;{const s=new T.Shape();s.moveTo(-2.3,.85);s.quadraticCurveTo(-2.1,-.25,-1.4,-.35);s.lineTo(1.5,-.35);s.quadraticCurveTo(2.4,-.1,2.9,1.05);s.quadraticCurveTo(1.6,.72,0,.72);s.quadraticCurveTo(-1.3,.72,-2.3,.85);const e=smooth(new T.ExtrudeGeometry(s,{depth:.16,bevelEnabled:false}));mk(B,e,mat('#f7f1e2'),0,0,.7,{w:.03});mk(B,e,mat('#2c7be5'),0,0,-.85,{w:.03});
   const s2=new T.Shape();s2.moveTo(-2.26,.7);s2.quadraticCurveTo(-1.3,.55,0,.55);s2.quadraticCurveTo(1.6,.55,2.8,.86);s2.lineTo(2.68,.62);s2.quadraticCurveTo(1.6,.33,0,.33);s2.quadraticCurveTo(-1.3,.33,-2.2,.46);mk(B,smooth(new T.ExtrudeGeometry(s2,{depth:.03,bevelEnabled:false})),mat('#e2303a'),0,0,.87,{w:0});box(B,4.3,.1,1.5,'#b97a48',.1,.12,0,{w:0});
   cyl(B,.06,.07,3.4,'#7a4a24',-.1,1.9,-.55);const f=new T.Shape();f.moveTo(0,0);f.lineTo(1.35,.32);f.lineTo(0,.66);mk(B,smooth(new T.ExtrudeGeometry(f,{depth:.03,bevelEnabled:false})),mat('#ffd23e'),-.04,2.9,-.56,{w:.02});A.blink.push(...lights(B,[-2.2,1.0,-.6],[-.1,3.5,-.55],9,.12,COL),...lights(B,[-.1,3.5,-.55],[2.8,1.2,-.6],11,.12,COL));gift(B,1.95,.5,.1,.5,'#2fa36b','#ffd23e',.2);gift(B,-1.75,.4,.15,.46,'#ff7ad1','#fff',-.2);}
  A.win=[...pueblo(g,IX+2,-34,R),...pueblo(g,RX+3,-30,R)];
  // ---- room
  const H=new T.Group();H.position.set(RX,0,0);g.add(H);box(H,9,.2,7.5,'#b9783f',0,-.1,1.2,{w:0,cast:false});for(let i=0;i<14;i++)box(H,.035,.02,7.5,'#8a5630',-4.3+i*.66,.01,1.2,{w:0,cast:false});
  const wl='#f6f1e4',W0=.95,W1=2.65,X0=.9,X1=3.1;box(H,4.5+X0,4.6,.16,wl,(X0-4.5)/2,2.3,-2.2,{w:.02,cast:false});box(H,4.5-X1,4.6,.16,wl,(X1+4.5)/2,2.3,-2.2,{w:.02,cast:false});box(H,X1-X0,W0,.16,wl,(X0+X1)/2,W0/2,-2.2,{w:0,cast:false});box(H,X1-X0,4.6-W1,.16,wl,(X0+X1)/2,(W1+4.6)/2,-2.2,{w:0,cast:false});
  box(H,9,.55,.2,'#3f8fc0',0,.28,-2.12,{w:.015,cast:false});box(H,.9+4.5,.09,.2,'#e2303a',(X0-4.5)/2,.62,-2.12,{w:.01,cast:false});
  for(const x of[X0,X1])box(H,.14,W1-W0+.2,.3,'#2c6fd6',x,(W0+W1)/2,-2.1,{w:.018});for(const y of[W0,W1])box(H,X1-X0+.2,.14,.3,'#2c6fd6',(X0+X1)/2,y,-2.1,{w:.018});for(const x of[-4.5,4.5])box(H,.16,4.6,7.5,'#ece4d0',x,2.3,1.2,{w:0,cast:false});
  // bed for one, lamp, shells and starfish on the wall
  box(H,1.5,.42,2.2,'#8a5630',-2.75,.24,-.95);box(H,1.4,.2,2.1,'#fff',-2.75,.54,-.95);box(H,1.42,.22,1.3,'#ff8a5e',-2.75,.57,-.5);box(H,.9,.18,.42,'#dff0ff',-2.75,.7,-1.7);
  box(H,1.5,.09,.32,'#8a5630',-2.75,2.35,-1.95);[['#ff8ac0',-3.2],['#ffd9b0',-2.8],['#9be0ff',-2.4]].forEach(([c,x])=>sph(H,.13,c,x,2.5,-1.92,{s:[1.1,.8,.8],w:.016}));cyl(H,.12,.12,.3,'#7fd0c0',-2.15,2.55,-1.92,{w:.016});
  const st=(x,y,s,c,r)=>{const q=new T.Shape();for(let i=0;i<10;i++){const a=i*.6283+1.5708,e=i%2?.45:1;q[i?'lineTo':'moveTo'](Math.cos(a)*e,Math.sin(a)*e);}mk(H,smooth(new T.ExtrudeGeometry(q,{depth:.25,bevelEnabled:false})),mat(c),x,y,-2.1,{s:[s,s,s*.5],r:[0,0,r],w:.018});};st(-1.55,2.75,.2,'#ff7a3c',.2);st(.35,2.9,.17,'#ffb03c',-.3);st(.45,1.3,.14,'#ff7a3c',.4);
  tor(H,.32,.1,'#e2303a',-1.55,1.75,-2.05,{w:.02});for(let i=0;i<4;i++){const a=i*1.571+.78;box(H,.13,.24,.23,'#fff',-1.55+Math.cos(a)*.32,1.75+Math.sin(a)*.32,-2.05,{r:[0,0,a+1.571],w:0});}
  // the letter
  const lt=cvT(720,900,x=>{x.fillStyle='#fffaf0';x.fillRect(0,0,720,900);x.strokeStyle='#cfe0f0';x.lineWidth=4;for(let y=170;y<880;y+=88){x.beginPath();x.moveTo(40,y);x.lineTo(680,y);x.stroke();}x.textAlign='center';x.fillStyle='#2c5fa8';x.font='92px Marker';x.fillText('Queridos',360,150);x.fillText('Reyes:',360,250);x.fillText('quiero un',360,425);x.fillStyle='#e2303a';x.font='158px Marker';x.fillText('AMIGO',360,590);x.fillStyle='#2c5fa8';x.font='84px Marker';x.fillText('Mar',510,800);
    x.fillStyle='#e2303a';x.beginPath();x.moveTo(210,840);x.bezierCurveTo(80,740,140,660,210,730);x.bezierCurveTo(280,660,340,740,210,840);x.fill();});
  A.carta=box(H,.86,1.08,.03,'#fffaf0',-.55,1.95,-2.09,{w:.02,r:[0,0,.04]});const ff=new T.Mesh(new T.PlaneGeometry(.86,1.08),new T.MeshBasicMaterial({map:lt}));ff.position.z=.018;A.carta.add(ff);sph(H,.05,'#e2303a',-.55,2.45,-2.04,{w:.012});
  A.a=regaloBox(g,'#e0263a','#ffd23e');A.b=regaloBox(g,'#2c7be5','#ffd23e');return A;}
export const LUZF=t=>{const u=((t*.95)%1+1)%1;return u<.45?1:u<.55?1-(u-.45)*10:u<.9?0:(u-.9)*10;}; // the same blink in the lighthouse and in the box
export function stepFaro(A,t,S,cam){A.blink.forEach(([m,c,i])=>m.color.copy(c).multiplyScalar(.6+.4*(Math.sin(t*4+i*1.7)>-.2?1:0)));const N=S.night?1:0;A.seaM.forEach(([m,a,b])=>m.color.copy(a).lerp(b,N));
  A.foam.forEach((m,i)=>{m.position.x=Math.sin(t*.5+i)*.6;m.position.y=SEA+.05+Math.sin(t*1.2+i*1.3)*.03;m.material.opacity=N?.3:.8;});A.cl.forEach((c,i)=>{c.visible=!N;c.position.x=-28+i*15+t*.12;});
  A.win.forEach(([m,l])=>m.color.set(N?(l?'#ffd873':'#1d2750'):'#4a7da4'));const on=S.on??LUZF(t);LUC(A.fa,on,N);LUC(A.fb,on,N);
  stepBox(A.a,S.a,t);stepBox(A.b,S.b,t);A.barca.visible=S.barca!==undefined;if(S.barca!==undefined){A.barca.position.set(S.barca,SEA+.32+Math.sin(t*2.2)*.05,2.75);A.barca.rotation.z=Math.sin(t*1.8)*.025;}}
