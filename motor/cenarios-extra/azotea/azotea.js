// Rooftop on New Year's Eve: church tower with a swinging bell, tree house, bike and ball that fall from the sky
import * as T from 'three';
import {box,cyl,sph,tor,mk,mat,sign,rnd,building,tree,geo,COL,lights} from './world.js';
const nc={cast:false};
export function azoteaSet(scene){const g=new T.Group();scene.add(g);const R=rnd(91),A={g,blink:[]};
  // roof: terracotta tiles, parapet
  box(g,15,.2,9.4,'#b4583f',0,-.13,-1.2,{w:0,cast:false});const tm=[mat('#c96a4a'),mat('#d5785a'),mat('#bd6044')],tg=new T.BoxGeometry(.93,.03,.93);
  for(let i=-7;i<=7;i++)for(let j=0;j<9;j++){const t=new T.Mesh(tg,tm[Math.floor(R()*3)]);t.position.set(i*1.0,-.015,-5.2+j*1.0);t.receiveShadow=true;g.add(t);}
  box(g,15,.95,.3,'#e8b06a',0,.47,-5.7);box(g,15.2,.14,.46,'#fff1d0',0,1.0,-5.7);
  for(const x of[-7.4,7.4]){box(g,.3,.95,9.4,'#e8b06a',x,.47,-1.2);box(g,.46,.14,9.5,'#fff1d0',x,1.0,-1.2);}
  // stair hut, water tank, plants
  box(g,2.2,2.7,1.8,'#4f9a8c',-6.1,1.35,-4.4);box(g,2.4,.18,2,'#fff1d0',-6.1,2.76,-4.4);box(g,.95,1.95,.1,'#7d1f2e',-6.0,.98,-3.46);sph(g,.06,'#ffd23e',-5.65,.95,-3.38,{w:.012});
  for(const[x,z]of[[6.3,-4.6],[6.3,-1]]){cyl(g,.24,.17,.36,'#c65f3a',x,.18,z);sph(g,.34,'#4fae3a',x,.62,z);sph(g,.2,'#5cbd42',x+.22,.5,z+.1);}
  cyl(g,.62,.62,1.3,'#30364f',1.9,1.05,-5.0);cyl(g,.2,.64,.26,'#3d4566',1.9,1.82,-5.0);for(const q of[-.4,.4])box(g,.1,.42,.5,'#8a5a30',1.9+q,.2,-5.0);
  // posts, bulbs, banner
  for(const x of[-4.8,.4,5.4])cyl(g,.05,.07,3.9,'#5a3a2a',x,1.95,-5.3);
  A.blink.push(...lights(g,[-4.8,3.8,-5.3],[.4,3.8,-5.3],14,.55,COL),...lights(g,[.4,3.8,-5.3],[5.4,3.8,-5.3],14,.55,COL),...lights(g,[-4.8,3.8,-5.3],[-7.2,3.4,2.4],14,.6,COL),...lights(g,[5.4,3.8,-5.3],[7.2,3.4,2.4],14,.6,COL));
  sign(g,'FELIZ AÑO NUEVO',3.7,.7,'#7d1f6e','#ffe04a',-2.2,2.75,-5.35,{border:'#ffd23e'});
  // crate for Nacho's plate
  A.crate=new T.Group();A.crate.position.set(1.95,0,.35);g.add(A.crate);box(A.crate,.7,.62,.55,'#a5692f',0,.31,0);for(const y of[.14,.47])box(A.crate,.72,.07,.57,'#7a4a24',0,y,0,{w:.01});
  // skyline
  const cs=['#5b5fae','#8a4f9c','#3f6f9e','#a4566f','#4f6fb0','#7a5ab0'];
  for(let i=0;i<9;i++){const h=5+R()*3.4;const b=building(g,-19+i*4.8+(i>4?2.4:0),-14-R()*2,4.3,h,cs[i%6],0,R,1);b.position.y=-2.6;}
  for(let i=0;i<8;i++){const b=building(g,-22+i*6.2,-22,5.6,9+R()*5,cs[(i+2)%6],0,R,1);b.position.y=-2;}
  // church tower
  const c=new T.Group();c.position.set(3.4,-2.4,-12.5);g.add(c);A.tower=c;box(c,3,8.2,3,'#e9c48a',0,4.1,0);box(c,3.4,.3,3.4,'#fff1d0',0,8.2,0);
  for(const x of[-1.2,1.2])for(const z of[-1.2,1.2])box(c,.5,3,.5,'#e9c48a',x,9.8,z);box(c,2.2,2.8,.1,'#3a2350',0,9.7,-1.3,{w:0,cast:false});box(c,3.4,.3,3.4,'#fff1d0',0,11.4,0);cyl(c,.05,2.3,2.4,'#c65f3a',0,12.75,0,{n:4,r:[0,Math.PI/4,0]});box(c,.12,.9,.12,'#ffd23e',0,14.3,0);box(c,.5,.12,.12,'#ffd23e',0,14.4,0);
  cyl(c,1.05,1.05,.16,'#fff8e0',0,6.6,1.52,{r:[Math.PI/2,0,0],n:32});for(let i=0;i<12;i++){const a=i*.5236;box(c,.08,i%3?.14:.26,.05,'#2b1d1a',Math.sin(a)*.84,6.6+Math.cos(a)*.84,1.62,{w:0,r:[0,0,-a],cast:false});}
  box(c,.11,.55,.05,'#2b1d1a',.0,6.86,1.64,{w:0,cast:false});box(c,.08,.76,.05,'#c0392b',0,6.96,1.67,{w:0,cast:false});
  A.bell=new T.Group();A.bell.position.set(0,11,0);c.add(A.bell);cyl(A.bell,.08,.08,.4,'#5a3a2a',0,-.15,0);cyl(A.bell,.42,.6,.9,'#ffc42e',0,-.8,0);sph(A.bell,.42,'#ffc42e',0,-.4,0);cyl(A.bell,.8,.86,.2,'#e0a526',0,-1.3,0);sph(A.bell,.2,'#8a5a10',0,-1.5,0);
  // moon and stars
  mk(g,new T.CircleGeometry(1.6,40),new T.MeshBasicMaterial({color:'#fff3c8'}),-6.5,14.5,-34,{w:0,cast:false});
  const sp=[];for(let i=0;i<130;i++)sp.push((R()-.5)*52,5+R()*24,-36);const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(new Float32Array(sp),3));g.add(new T.Points(sg,new T.PointsMaterial({color:'#fff',size:.13})));
  // ---- bike (side view, red, plate with the 10)
  const b=new T.Group();g.add(b);A.bike=b;const tube=(x1,y1,x2,y2,r,col)=>{const l=Math.hypot(x2-x1,y2-y1);cyl(b,r,r,l,col,(x1+x2)/2,(y1+y2)/2,0,{r:[0,0,-Math.atan2(x2-x1,y2-y1)],w:.02});};
  for(const x of[-.5,.5]){tor(b,.31,.05,'#30303c',x,.36,0,{w:.02});cyl(b,.05,.05,.12,'#ffd23e',x,.36,0,{r:[Math.PI/2,0,0],w:.014});for(let i=0;i<4;i++)box(b,.02,.6,.02,'#dfe6f0',x,.36,0,{w:0,r:[0,0,i*.785]});}
  tube(-.5,.36,-.22,.78,.035,'#e2141f');tube(-.5,.36,.0,.36,.035,'#e2141f');tube(.0,.36,-.24,.86,.035,'#e2141f');tube(-.2,.76,.34,.8,.045,'#e2141f');tube(.0,.36,.36,.76,.045,'#e2141f');tube(.5,.36,.32,.98,.04,'#e2141f');tube(.32,.98,.2,1.06,.035,'#30303c');
  box(b,.32,.08,.18,'#30303c',-.26,.9,0);cyl(b,.09,.09,.08,'#ffd23e',0,.36,.05,{r:[Math.PI/2,0,0],w:.014});
  A.plate=sign(b,'10',.36,.3,'#fff','#e2141f',.1,.66,.1,{border:'#e2141f',w:.02,fs:300});
  // ---- ball with a name
  A.ball=new T.Group();g.add(A.ball);sph(A.ball,.32,'#fff8ec',0,0,0);const pe=(x,y,z)=>{const n=new T.Vector3(x,y,z).normalize();const m=mk(A.ball,geo('pent',()=>new T.CylinderGeometry(.105,.105,.02,5)),'#2b1d1a',n.x*.315,n.y*.315,n.z*.315,{w:0,cast:false});m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),n);};
  for(const p of[[0,1,.15],[.95,.35,.3],[-.95,.35,.3],[.6,-.75,.4],[-.6,-.75,.4],[0,.3,-1],[.7,-.3,-.8],[-.7,-.3,-.8],[0,-1,-.3]])pe(...p);
  {const cv=document.createElement('canvas');cv.width=512;cv.height=200;const k=cv.getContext('2d');k.font='170px Lilita';k.textAlign='center';k.textBaseline='middle';k.fillStyle='#e2141f';k.fillText('NACHO',256,108);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.CylinderGeometry(.327,.327,.2,24,1,true,-.72,1.44),new T.MeshBasicMaterial({map:tx,transparent:true}));A.ball.add(m);}
  // ---- tree house on a piece of trunk
  const h=new T.Group();g.add(h);A.house=h;cyl(h,.42,.6,1.5,'#7a4a24',0,.75,0);for(const x of[-.8,.8])cyl(h,.09,.09,1.3,'#7a4a24',x,1.1,.3,{r:[0,0,x*.7]});
  box(h,2.9,.16,2.1,'#a5692f',0,1.58,.1);const wall=['#c98a4c','#b97a3e'];for(let i=0;i<7;i++)box(h,.34,1.5,1.5,wall[i%2],-1.02+i*.34,2.4,-.05,{w:.016});
  box(h,.62,1.05,.1,'#5a2f1a',-.55,2.18,.74);box(h,.6,.55,.1,'#ffd873',.6,2.35,.74,{e:.7});box(h,.05,.55,.12,'#7a4a24',.6,2.35,.75,{w:0});box(h,.6,.05,.12,'#7a4a24',.6,2.35,.75,{w:0});
  for(const q of[-1,1])box(h,1.75,.14,2.0,'#e2141f',q*.68,3.45,-.02,{r:[0,0,-q*.55]});for(let i=0;i<4;i++)box(h,.5,.07,.08,'#7a4a24',-1.0,.28+i*.36,1.12,{w:.012});for(const q of[-.22,.22])box(h,.07,1.6,.07,'#7a4a24',-1.0+q,.8,1.1,{w:.012});
  for(const[x,y,z,r]of[[-1.35,3.2,-.7,.7],[1.4,3.1,-.7,.75],[0,3.9,-.9,.85],[1.5,1.75,-.4,.45]])sph(h,r,'#3f9a34',x,y,z);
  A.sign=sign(h,'CASA DE NACHO',1.9,.46,'#fff3cf','#e2141f',.1,3.0,.86,{border:'#7a4a24'});
  A.leaf=new T.Group();h.add(A.leaf);for(const[x,y,r]of[[-.75,0,.36],[-.3,.08,.4],[.2,0,.42],[.7,.06,.38],[1.0,-.03,.3]])sph(A.leaf,r,'#4fae3a',x,y,0);
  // fireworks
  const dc=document.createElement('canvas');dc.width=dc.height=64;{const x=dc.getContext('2d'),q=x.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'#fff');q.addColorStop(.35,'rgba(255,255,255,.95)');q.addColorStop(.5,'rgba(255,255,255,.45)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,64,64);}const dt=new T.CanvasTexture(dc);
  A.fw=[];const N=54;for(let b=0;b<14;b++){const dir=[];for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;dir.push([Math.cos(a)*r,y,Math.sin(a)*r]);}
    const bg=new T.BufferGeometry();bg.setAttribute('position',new T.BufferAttribute(new Float32Array(N*4*3),3));const m=new T.Points(bg,new T.PointsMaterial({map:dt,color:COL[b%5],size:.5,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));m.frustumCulled=false;scene.add(m);A.fw.push([m,dir,1.6+R()*.8]);}
  return A;}
export function stepAzotea(A,t,S){ // S:{bike:[x,y,z,rz,ry],ball:[x,y,z,ry,rz],house:[x,y,z,rz,sq],leaf:0..1,bell,fw:[[t0,x,y,z,k]]}
  A.blink.forEach(([m,c,i])=>{m.color.copy(c).multiplyScalar(.55+.45*(Math.sin(t*4+i*1.7)>-.2?1:0));});
  const pl=(o,p)=>{o.visible=!!p;if(p)o.position.set(p[0],p[1],p[2]);};
  pl(A.bike,S.bike);if(S.bike){A.bike.rotation.z=S.bike[3]||0;A.bike.rotation.y=S.bike[4]||0;}
  pl(A.ball,S.ball);if(S.ball)A.ball.rotation.set(0,S.ball[3]||0,S.ball[4]||0);
  pl(A.house,S.house);if(S.house){A.house.rotation.z=S.house[3]||0;const q=S.house[4]||0;A.house.scale.set(1+q*.5,1-q,1+q*.5);}
  A.leaf.position.set(.1,3.0-S.leaf*S.leaf*3.4,1.0+S.leaf*.9);A.leaf.rotation.z=S.leaf*1.2;A.leaf.visible=S.leaf<1;A.bell.rotation.z=S.bell||0;
  A.fw.forEach(([m,dir,R],b)=>{const f=S.fw[b];const u=f?t-f[0]:-1;m.visible=u>0&&u<1.9;if(!m.visible)return;const p=m.geometry.attributes.position;const rr=R*(f[4]||1);let j=0;for(let q=0;q<4;q++){const v=Math.max(0,u-q*.05),e=rr*(1-Math.exp(-v*3.2));for(const d of dir)p.setXYZ(j++,f[1]+d[0]*e,f[2]+d[1]*e-.45*v*v,f[3]+d[2]*e*.5);}p.needsUpdate=true;m.material.opacity=u<1.1?1:Math.max(0,1-(u-1.1)/.8);});
}
