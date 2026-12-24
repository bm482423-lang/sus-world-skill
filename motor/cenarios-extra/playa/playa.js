// Beach boardwalk on New Year's Eve. Phone booth zone around x=0, sand and rocket zone around x=8, launch pad at x=13
import * as T from 'three';
import {box,cyl,sph,tor,mk,mat,sign,rnd,building,geo,COL,lights,smooth} from './world.js';
const cvT=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;};
const nc={cast:false};
export const PAD=[13.2,0,-1.1],VELA=[8.0,0,.75],BOOTH=[-1.35,0,.2],HOOK=[-1.12,1.42,.12];
export function playaSet(scene){const g=new T.Group();scene.add(g);const R=rnd(67),A={g,blink:[]};
  // sea, moon path, foam
  mk(g,new T.PlaneGeometry(150,70),new T.MeshBasicMaterial({color:'#17588f'}),0,-.16,-42,{r:[-Math.PI/2,0,0],w:0,cast:false});
  mk(g,new T.PlaneGeometry(150,26),new T.MeshBasicMaterial({color:'#1f74ac'}),0,-.15,-19,{r:[-Math.PI/2,0,0],w:0,cast:false});
  mk(g,new T.PlaneGeometry(150,8),new T.MeshBasicMaterial({color:'#2f97c4'}),0,-.14,-10,{r:[-Math.PI/2,0,0],w:0,cast:false});
  A.foam=[];for(let k=0;k<4;k++){const s=new T.Shape();const n=60;s.moveTo(-40,0);for(let i=0;i<=n;i++)s.lineTo(-40+i*1.5,.28+Math.sin(i*1.3+k*2)*.16+Math.sin(i*.47)*.2);for(let i=n;i>=0;i--)s.lineTo(-40+i*1.5,-.1+Math.sin(i*1.1+k)*.12+Math.sin(i*.47)*.2);const m=mk(g,new T.ShapeGeometry(s),new T.MeshBasicMaterial({color:k?'#9bd8ee':'#f3fbff',transparent:true,opacity:k?.7:1,side:T.DoubleSide}),0,-.1+k*.001,-6.4-[0,2.3,5.6,11][k],{r:[-Math.PI/2,0,0],w:0,cast:false,recv:false});m.renderOrder=1;A.foam.push(m);}
  A.moonp=[];for(let i=0;i<16;i++){const m=mk(g,geo('mp',()=>new T.CircleGeometry(1,20)),new T.MeshBasicMaterial({color:'#ffe9ae',transparent:true,opacity:.75}),4.2,-.1,-11-i*3.1,{r:[-Math.PI/2,0,0],s:[.7+i*.16,.22+i*.03,1],w:0,cast:false});A.moonp.push(m);}
  mk(g,new T.CircleGeometry(4.2,48),new T.MeshBasicMaterial({color:'#fff3c8'}),7,17,-70,{w:0,cast:false});mk(g,new T.CircleGeometry(5.4,48),new T.MeshBasicMaterial({color:'#fff3c8',transparent:true,opacity:.14}),7,17,-70.2,{w:0,cast:false});
  const sp=[];for(let i=0;i<260;i++)sp.push((R()-.5)*130,8+R()*60,-72);const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(new Float32Array(sp),3));g.add(new T.Points(sg,new T.PointsMaterial({color:'#fff',size:.26})));
  // sand
  const sand=mk(g,new T.PlaneGeometry(90,30),'#f0cf8e',0,-.06,8.6,{r:[-Math.PI/2,0,0],w:0,cast:false});
  mk(g,new T.PlaneGeometry(90,1.3),mat('#cfa566'),0,-.055,-6.0,{r:[-Math.PI/2,0,0],w:0,cast:false});
  for(let i=0;i<70;i++){const x=-14+R()*36,z=-5+R()*9;if(x<3.6&&z>-1.9)continue;const m=mk(g,geo('dn',()=>new T.CircleGeometry(.5,18)),mat(i%2?'#e4bf7a':'#f8dca2'),x,-.05+i*.0002,z,{r:[-Math.PI/2,0,0],s:[.6+R()*1.2,.12+R()*.12,1],w:0,cast:false});}
  // boardwalk
  const wd=['#a9693a','#b97a48','#9a5d33'];for(let i=0;i<34;i++){const x=-12.6+i*.48;box(g,.44,.12,9.4,wd[Math.floor(R()*3)],x,-.05,2.9,{w:.012,cast:false});}
  box(g,16.6,.16,.18,'#7a4a24',-4.6,-.06,-1.86,{w:.015});
  // railing behind the booth
  for(let i=0;i<9;i++){const x=-12+i*1.9;if(x>3.4)continue;box(g,.14,1.0,.14,'#fff1d0',x,.45,-1.7,{w:.018});sph(g,.1,'#fff1d0',x,1.0,-1.7,{w:.015});}
  for(const y of[.42,.82])box(g,15.4,.09,.08,'#fff1d0',-4.4,y,-1.7,{w:.015});
  // phone booth: roof, four posts, back wall, phone
  const b=new T.Group();b.position.set(...BOOTH);b.rotation.y=.16;g.add(b);A.booth=b;const RD='#d9202b',RD2='#a8131f';
  box(b,1.42,.12,1.12,RD2,0,.05,0);for(const x of[-.62,.62])for(const z of[-.47,.47])box(b,.13,2.7,.13,RD,x,1.4,z);
  box(b,1.2,2.55,.08,'#ffe7b0',0,1.4,-.46,{e:.35,w:.015});for(const x of[-.2,.2])box(b,.05,2.55,.1,RD,x,1.4,-.45,{w:0});
  box(b,1.5,.5,1.2,RD,0,2.86,0);box(b,1.62,.12,1.32,RD2,0,3.14,0);box(b,1.2,.14,.95,RD,0,3.26,0);sph(b,.12,'#ffd23e',0,3.42,0);
  sign(b,'TELÉFONO',1.28,.34,'#fff6da','#c2183c',0,2.86,.62,{w:.012});
  for(const s of[-1]){box(b,.05,1.9,.8,'#9fd4f2',s*.62,1.65,0,{w:.01});box(b,.07,.06,.8,RD,s*.62,1.65,0,{w:0});}
  const ph=new T.Group();ph.position.set(.12,1.42,-.36);b.add(ph);A.ph=ph;box(ph,.62,.86,.22,'#2f3550',0,0,0);box(ph,.5,.2,.24,'#8fe0a8',0,.26,.01,{w:.01,e:.4});
  cyl(ph,.17,.17,.06,'#fff6da',.06,-.1,.13,{r:[Math.PI/2,0,0],n:24,w:.014});for(let i=0;i<9;i++){const a=i*.62;cyl(ph,.028,.028,.04,'#2b1d1a',.06+Math.cos(a)*.11,-.1+Math.sin(a)*.11,.16,{r:[Math.PI/2,0,0],w:0,n:10});}
  box(ph,.1,.06,.1,'#c9ced8',-.22,.08,.14,{w:.01});box(ph,.1,.06,.1,'#c9ced8',-.22,-.2,.14,{w:.01});
  const hs=new T.Group();hs.position.set(-.22,-.05,.24);ph.add(hs);A.hs=hs;box(hs,.1,.46,.09,'#d9202b',0,0,0,{w:.016});for(const y of[-.24,.24])cyl(hs,.1,.1,.13,'#d9202b',0,y,.02,{r:[Math.PI/2,0,0],w:.016,n:18});
  // coiled cord, rebuilt every frame
  const cm=c=>new T.MeshBasicMaterial({color:c});A.cord=[new T.Mesh(new T.BufferGeometry(),cm('#2b1d1a')),new T.Mesh(new T.BufferGeometry(),cm('#ff5a4d'))];A.cord[0].material.side=T.BackSide;A.cord.forEach(m=>{m.frustumCulled=false;g.add(m);});
  // street clock
  const k=new T.Group();k.position.set(1.75,0,-.75);g.add(k);cyl(k,.07,.1,2.6,'#2a8a86',0,1.3,0);cyl(k,.24,.3,.24,'#2a8a86',0,.1,0);cyl(k,.66,.66,.24,'#2a8a86',0,3.12,0,{r:[Math.PI/2,0,0],n:36});cyl(k,.56,.56,.04,'#fffbe8',0,3.12,.12,{r:[Math.PI/2,0,0],n:36,w:.012,e:.5});sph(k,.1,'#ffd23e',0,3.86,0);
  for(let i=0;i<12;i++){const a=i*.5236;box(k,i%3?.035:.06,i%3?.07:.13,.03,'#2b1d1a',Math.sin(a)*.45,3.12+Math.cos(a)*.45,.15,{w:0,r:[0,0,-a],cast:false});}
  const hand=(w,l,c,z)=>{const h=new T.Group();h.position.set(0,3.12,z);k.add(h);box(h,w,l,.03,c,0,l/2-.05,0,{w:0,cast:false});return h;};A.hh=hand(.07,.32,'#2b1d1a',.17);A.mh=hand(.05,.46,'#d9202b',.2);cyl(k,.045,.045,.05,'#2b1d1a',0,3.12,.2,{r:[Math.PI/2,0,0],w:0,n:14});
  // palms
  const palm=(x,z,s,ln=.35,ry=0)=>{const p=new T.Group();p.position.set(x,-.05,z);p.scale.setScalar(s);p.rotation.y=ry;g.add(p);const P=u=>[ln*Math.sin(u*1.4)*1.3,u*4.2];for(let i=0;i<12;i++){const u=(i+.5)/12,[a,y]=P(u);cyl(p,.19-.07*u,.24-.07*u,.39,i%2?'#8a5a30':'#9c6a3a',a,y,0,{r:[0,0,-ln*.6*Math.cos(u*1.4)],w:.018,n:12});}
    const[tx,ty]=P(1);for(let i=0;i<9;i++){const a=i*.698,L=new T.Group();L.position.set(tx,ty,0);L.rotation.set(0,a,0);p.add(L);sph(L,.5,i%2?'#2f9a4a':'#3fb257',.62,.18,0,{s:[1.35,.16,.42],r:[0,0,.18],w:.03});sph(L,.5,i%2?'#2f9a4a':'#3fb257',1.5,-.1,0,{s:[1.1,.13,.34],r:[0,0,-.62],w:.03});}
    for(const q of[-.16,.16])sph(p,.17,'#7a4a24',tx+q,ty-.18,.16,{w:.02});for(let i=0;i<9;i++){const u=.08+i*.1,[a,y]=P(u);const c=COL[i%5],m=new T.MeshBasicMaterial({color:c});mk(p,geo('bulbp',()=>new T.IcosahedronGeometry(.07,2)),m,a+Math.sin(i*2.2)*.2,y,.22,{cast:false,w:.014});A.blink.push([m,new T.Color(c),i]);}};
  palm(3.5,-2.7,1.0,.4);palm(-4.3,-2.6,1.05,-.35);palm(11.1,-4.4,1.05,.35);palm(5.0,-4.6,1.1,-.3);palm(16.4,-4.2,1.1,.3);palm(-8.4,-3,1.1,.3);
  A.blink.push(...lights(g,[3.6,3.6,-2.6],[-4.4,3.6,-2.5],26,.7,COL),...lights(g,[5.0,3.7,-4.5],[11.2,3.7,-4.3],22,.5,COL),...lights(g,[11.2,3.7,-4.3],[16.4,3.9,-4.1],18,.6,COL));
  for(const x of[6.1,10.0])cyl(g,.06,.07,2.9,'#7a4a24',x,1.4,-4.6);sign(g,'FELIZ 2027',3.9,.86,'#0f7f8c','#ffe04a',8.05,2.55,-4.6,{border:'#fff'});
  // boats
  A.boats=[];for(const[x,z,s,c]of[[-9,-26,1.5,'#e2141f'],[1.5,-20,1.1,'#ffb02e'],[16,-24,1.4,'#2fc9b0'],[26,-32,1.8,'#ff7ad1']]){const q=new T.Group();q.position.set(x,-.1,z);q.scale.setScalar(s);g.add(q);const h=new T.Shape();h.moveTo(-1.5,.7);h.lineTo(1.5,.7);h.lineTo(1.1,0);h.lineTo(-1.0,0);h.closePath();mk(q,smooth(new T.ExtrudeGeometry(h,{depth:.6,bevelEnabled:false})),c,0,0,-.3);cyl(q,.05,.05,2.4,'#fff1d0',0,1.8,0);box(q,.9,.5,.5,'#fff1d0',-.4,.95,0);A.blink.push(...lights(q,[-1.5,.8,.05],[0,3,.05],6,.1,COL),...lights(q,[0,3,.05],[1.5,.8,.05],6,.1,COL));A.boats.push(q);}
  // launch pad of don Ramon
  const L=new T.Group();L.position.set(...PAD);g.add(L);box(L,1.3,.2,1.1,'#7a4a24',0,.05,0);box(L,.9,.16,.8,'#9a5f30',0,.22,0);for(const x of[-.42,.42]){box(L,.1,1.5,.1,'#ffd23e',x,.95,-.3);}box(L,1.0,.1,.1,'#ffd23e',0,1.6,-.3);
  sign(g,'COHETES\nDON RAMÓN',1.7,.8,'#8f2230','#fff6da',PAD[0]+1.75,1.35,-1.7,{border:'#ffd23e',r:[0,-.25,0]});cyl(g,.05,.05,1,'#7a4a24',PAD[0]+1.75,.5,-1.75);
  box(g,.9,.6,.7,'#a5692f',PAD[0]+1.6,.25,-.6,{r:[0,.3,0]});for(let i=0;i<4;i++){cyl(g,.07,.07,.5,COL[i],PAD[0]+1.35+i*.16,.72,-.6,{w:.012});cyl(g,.01,.1,.16,'#ffd23e',PAD[0]+1.35+i*.16,1.04,-.6,{w:.01});}
  // candles stuck in the sand
  A.fl=[];for(const[x,z,h]of[[VELA[0],VELA[2],.42],[9.6,-.9,.3],[6.4,-1.3,.34],[10.3,.4,.36],[5.6,.3,.3],[7.2,-2.4,.3],[11.4,-1.6,.3]]){cyl(g,.085,.095,h,'#fff6e8',x,h/2-.05,z,{w:.018,n:14});const f=mk(g,geo('fl',()=>new T.IcosahedronGeometry(.075,2)),new T.MeshBasicMaterial({color:'#ffb02e'}),x,h+.06,z,{s:[1,1.9,1],w:.014,cast:false});mk(f,geo('fl2',()=>new T.IcosahedronGeometry(.04,2)),new T.MeshBasicMaterial({color:'#fff6c2'}),0,-.01,.045,{w:0,cast:false});mk(g,geo('gw',()=>new T.CircleGeometry(.7,24)),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:.28,depthWrite:false}),x,-.035,z,{r:[-Math.PI/2,0,0],w:0,cast:false});A.fl.push(f);}
  // THE rocket, 2.5 tall, origin at its middle
  const r=new T.Group();scene.add(r);A.rk=r;cyl(r,.3,.3,1.45,'#e2141f',0,0,0,{n:28});for(const y of[-.62,.62])cyl(r,.312,.312,.16,'#fff',0,y,0,{n:28,w:0});cyl(r,.02,.4,.62,'#ffd23e',0,1.03,0,{n:28});sph(r,.09,'#fff',0,1.36,0);cyl(r,.22,.3,.2,'#30364f',0,-.82,0,{n:20});
  for(let i=0;i<4;i++){const a=i*1.5708+.785;const s=new T.Shape();s.moveTo(0,.42);s.lineTo(.36,-.1);s.lineTo(.36,-.34);s.lineTo(0,-.12);s.closePath();const h=new T.Group();h.rotation.y=a;r.add(h);mk(h,smooth(new T.ExtrudeGeometry(s,{depth:.06,bevelEnabled:false})),'#2f7de0',.28,-.62,-.03);}
  const tx=new T.Mesh(new T.CylinderGeometry(.306,.306,.9,20,1,true,-.8,1.6),new T.MeshBasicMaterial({transparent:true,map:cvT(256,480,x=>{x.fillStyle='#fff';x.strokeStyle='#2b1d1a';x.lineWidth=16;x.lineJoin='round';x.font='150px Lilita';x.textAlign='center';x.textBaseline='middle';x.translate(128,240);x.rotate(-Math.PI/2);x.strokeText('2027',0,6);x.fillText('2027',0,6);})}));tx.position.y=.02;r.add(tx);
  A.fuse=mk(r,new T.TubeGeometry(new T.CatmullRomCurve3([[0,-.9,0],[.05,-1.05,.05],[-.04,-1.18,.08],[.05,-1.3,.1]].map(p=>new T.Vector3(...p))),16,.03,8),'#fff6da',0,0,0,{w:.014});
  const fg=new T.Group();fg.position.y=-.9;r.add(fg);A.flame=fg;cyl(fg,.3,.02,1.5,'#ff6a1f',0,-.7,0,{w:0,cast:false,e:1});cyl(fg,.2,.02,1.05,'#ffd23e',0,-.5,.1,{w:0,cast:false,e:1});cyl(fg,.1,.02,.6,'#fff',0,-.3,.2,{w:0,cast:false,e:1});
  // smoke puffs and sparks for the trail
  const dt=cvT(64,64,x=>{const q=x.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'#fff');q.addColorStop(.35,'rgba(255,255,255,.95)');q.addColorStop(.5,'rgba(255,255,255,.45)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,64,64);});
  A.puff=[];for(let i=0;i<26;i++){const m=mk(g,geo('pf',()=>new T.IcosahedronGeometry(.34,2)),mat(['#fff3e0','#ffe0c2','#e9dcec'][i%3]),0,0,0,{w:.03,cast:false});m.visible=false;A.puff.push(m);}
  // ice cream scoop on the floor / in the air
  A.scoop=sph(scene,.13,'#ff8ac0',0,0,0,{w:.022});A.splat=new T.Group();scene.add(A.splat);A.splat.scale.setScalar(.8);mk(A.splat,geo('spl',()=>new T.CircleGeometry(.3,26)),mat('#ff8ac0'),0,.03,0,{r:[-Math.PI/2,0,0],s:[1.25,.75,1],w:0,cast:false});sph(A.splat,.15,'#ff8ac0',0,.08,0,{s:[1.1,.6,1],w:.02});for(const[a,c,q]of[[.42,.1,.07],[-.4,.14,.06],[.2,.3,.05],[-.18,-.24,.06]])sph(A.splat,q,'#ff8ac0',a,.05,c,{s:[1,.5,1],w:.012});
  // fireworks
  A.fw=[];const N=54;for(let b=0;b<14;b++){const dir=[];for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;dir.push([Math.cos(a)*r,y,Math.sin(a)*r]);}
    const bg=new T.BufferGeometry();bg.setAttribute('position',new T.BufferAttribute(new Float32Array(N*4*3),3));const m=new T.Points(bg,new T.PointsMaterial({map:dt,color:['#ff5a4d','#ffd23e','#5cf08a','#6cc0ff','#ff8ae0'][b%5],size:.8,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));m.frustumCulled=false;scene.add(m);A.fw.push([m,dir,2.6+R()*1.2]);}
  return A;}
const V=a=>new T.Vector3(...a);
// S:{min: minutes after 11:00, hook:1 handset on the phone, ring:0..1, cord:[x,y,z]|0, rk:[x,y,z,rx,ry,rz]|0, flame, fuse, trail:[[x,y,z,age]..], scoop:[x,y,z]|0, splat:[x,z]|0, fw:[[t0,x,y,z,k]]}
export function stepPlaya(A,t,S){A.blink.forEach(([m,c,i])=>m.color.copy(c).multiplyScalar(.6+.4*(Math.sin(t*4+i*1.7)>-.2?1:0)));
  A.foam.forEach((m,i)=>{m.position.z=-6.4-[0,2.3,5.6,11][i]+Math.sin(t*.9+i*1.3)*.28;m.position.x=Math.sin(t*.3+i)*.7;});A.moonp.forEach((m,i)=>{m.position.x=4.2+Math.sin(t*1.7+i*1.9)*.22;m.scale.x=(.7+i*.16)*(1+.25*Math.sin(t*2.3+i*2.7));});A.boats.forEach((m,i)=>{m.rotation.z=Math.sin(t*1.1+i*2)*.05;m.position.y=-.1+Math.sin(t*1.3+i)*.08;});
  A.fl.forEach((m,i)=>{m.scale.set(1+.1*Math.sin(t*17+i),1.9+.35*Math.sin(t*13+i*2),1);});
  const mi=S.min??50;A.mh.rotation.z=-mi/60*Math.PI*2;A.hh.rotation.z=-(11+mi/60)/12*Math.PI*2;
  const q=S.ring||0;A.ph.rotation.z=q*Math.sin(t*70)*.035;A.hs.visible=!!S.hook;A.hs.position.y=-.05+q*Math.abs(Math.sin(t*55))*.07;A.hs.rotation.z=q*Math.sin(t*62)*.14;A.booth.rotation.z=q*Math.sin(t*48)*.006;
  A.cord.forEach(m=>m.visible=!!S.cord);if(S.cord){const a=V([.1-.22,-.42,.1]);A.ph.localToWorld(a);const b=V(S.cord),L=a.distanceTo(b),pts=[];const n=150,turns=20,d=b.clone().sub(a).normalize(),u=new T.Vector3(0,1,0).cross(d).normalize(),w=d.clone().cross(u);for(let i=0;i<=n;i++){const k=i/n,e=Math.min(1,k*8,(1-k)*8)*.045,p=a.clone().lerp(b,k);p.y-=Math.sin(k*Math.PI)*(.62-.18*Math.min(L,1.5));p.addScaledVector(u,Math.cos(k*turns*6.283)*e).addScaledVector(w,Math.sin(k*turns*6.283)*e);pts.push(p);}
    const cv=new T.CatmullRomCurve3(pts);A.cord.forEach((m,i)=>{m.geometry.dispose();m.geometry=new T.TubeGeometry(cv,n*2,i?.016:.03,5);});}
  A.rk.visible=!!S.rk;if(S.rk){A.rk.position.set(S.rk[0],S.rk[1],S.rk[2]);A.rk.rotation.set(S.rk[3]||0,S.rk[4]||0,S.rk[5]||0);}A.flame.visible=!!S.flame;A.flame.scale.set(1+.12*Math.sin(t*50),(S.flame||1)*(1+.18*Math.sin(t*63)),1);A.fuse.visible=!S.flame;
  A.puff.forEach((m,i)=>{const p=S.trail&&S.trail[i];m.visible=!!p;if(p){m.position.set(p[0],p[1],p[2]);m.scale.setScalar(p[3]);}});
  A.scoop.visible=!!S.scoop;if(S.scoop)A.scoop.position.set(...S.scoop);A.splat.visible=!!S.splat;if(S.splat)A.splat.position.set(S.splat[0],S.splat[2]??.01,S.splat[1]);
  A.fw.forEach(([m,dir,R],b)=>{const f=S.fw&&S.fw[b];const u=f?t-f[0]:-1;m.visible=u>0&&u<2;if(!m.visible)return;const p=m.geometry.attributes.position,rr=R*(f[4]||1);let j=0;for(let q=0;q<4;q++){const v=Math.max(0,u-q*.05),e=rr*(1-Math.exp(-v*3.2));for(const d of dir)p.setXYZ(j++,f[1]+d[0]*e,f[2]+d[1]*e-.45*v*v,f[3]+d[2]*e*.5);}p.needsUpdate=true;m.material.opacity=u<1.2?1:Math.max(0,1-(u-1.2)/.8);});}
