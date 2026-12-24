// Shop on the corner of a block at dusk, plus a miniature of the whole block seen from above
import * as T from 'three';
import {box,cyl,sph,tor,mk,mat,sign,rnd,building,tree,geo,COL,lights} from './world.js';
export const MX=200; // the miniature lives far away on x
const nc={cast:false};
function poster(g,x,y,z){const c=document.createElement('canvas');c.width=400;c.height=560;const k=c.getContext('2d');
  k.fillStyle='#ffe7b0';k.fillRect(0,0,400,560);k.fillStyle='#8fd6ee';k.fillRect(24,24,352,300);k.fillStyle='#ffd23e';k.beginPath();k.arc(200,220,80,0,7);k.fill();k.fillStyle='#2f86c9';k.fillRect(24,240,352,130);k.fillStyle='#fff';for(let i=0;i<5;i++)k.fillRect(50+i*64,268+(i%2)*34,44,8);k.fillStyle='#e2141f';k.font='92px Lilita';k.textAlign='center';k.fillText('EL MAR',200,476);k.fillStyle='#2b1d1a';k.font='38px Lilita';k.fillText('¡VIAJA YA!',200,528);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const b=box(g,.8,1.12,.05,'#ffe7b0',x,y,z,nc);const f=new T.Mesh(new T.PlaneGeometry(.8,1.12),new T.MeshBasicMaterial({map:t}));f.position.z=.03;b.add(f);}
export function esquinaSet(scene){const g=new T.Group();scene.add(g);const R=rnd(53),A={g,blink:[]};
  // ground: sidewalk, kerb, road
  box(g,60,.2,60,'#8a7fa0',0,-.16,0,{w:0,cast:false});
  box(g,7.6,.12,4.6,'#e9c9a0',0,-.06,-.1,{w:.02,cast:false});
  const tm=[mat('#e3bf92'),mat('#efd2ab'),mat('#dcb588')],tg=new T.BoxGeometry(.9,.03,.9);
  for(let i=-3;i<=3;i++)for(let j=0;j<4;j++){const t=new T.Mesh(tg,tm[Math.floor(R()*3)]);t.position.set(i*.98,.0,-1.5+j*.98);t.receiveShadow=true;g.add(t);}
  for(let i=0;i<12;i++)box(g,1.1,.02,.14,'#fff0c8',-13+i*2.3,-.045,4.2,{w:0,cast:false});
  for(let i=0;i<4;i++)box(g,1.9,.02,.34,'#f7f3ff',4.95,-.045,-1.6+i*.75,{w:0,cast:false});
  // ---- shop
  const F=-2.4,wc='#d9694a',W=(w,h,x,y)=>box(g,w,h,.4,wc,x,y,F,{w:0});
  W(2.1,6.4,-2.75,3.2);W(1.8,6.4,2.6,3.2);W(3.6,.95,0,.475);W(3.6,3.8,0,4.5);
  box(g,7.7,.34,.8,'#ffe9bd',0,6.5,F+.05);box(g,.3,6.4,.5,'#b54f36',3.6,3.2,F);
  // inside
  A.inside=new T.Group();g.add(A.inside);A.back=mk(A.inside,new T.BoxGeometry(3.8,2,.1),new T.MeshBasicMaterial({color:'#ffcf7a'}),0,1.8,-3.7,{w:0,cast:false});
  for(let j=0;j<2;j++){box(A.inside,3.6,.07,.4,'#9a5f30',0,1.42+j*.62,-3.35,{w:.014,cast:false});for(let i=0;i<11;i++){const c=COL[Math.floor(R()*5)],x=-1.6+i*.32;R()>.5?box(A.inside,.22,.26+R()*.16,.2,c,x,1.63+j*.62,-3.3,{w:.014,cast:false}):cyl(A.inside,.08,.09,.36,c,x,1.63+j*.62,-3.3,{w:.014,cast:false});}}
  box(g,3.7,.12,.75,'#9a5f30',0,1.0,F+.12);for(let i=0;i<4;i++)i%2?sph(g,.12,COL[i],-1.4+i*.95,1.18,F+.2,{w:.016}):cyl(g,.13,.1,.24,COL[i+1],-1.4+i*.95,1.18,F+.2,{w:.016});
  for(const x of[-1.8,1.8])box(g,.12,1.7,.5,'#fff1d0',x,1.75,F+.03,{w:.016});
  // shutter: slats that slide down
  A.slats=[];for(let i=0;i<9;i++){const s=box(g,3.52,.18,.08,i%2?'#9fb0c6':'#b9c7da',0,2.6,F+.14,{w:.014});A.slats.push(s);}
  for(let i=0;i<9;i++)box(g,.44,.09,1.0,i%2?'#fff':'#e2141f',-1.76+i*.44,2.8,F+.55,{r:[.38,0,0],w:.016});
  sign(g,'TIENDA DON RAMÓN',4.3,.74,'#7d1f2e','#fff3cf',0,3.5,F+.3,{border:'#ffd23e'});
  A.date=sign(g,'31 DIC',1.7,.78,'#1f4fa8','#ffe04a',0,4.45,F+.28,{border:'#fff'});
  // door + plaque + poster
  box(g,1.0,2.15,.1,'#1f6f5c',2.6,1.08,F+.22);box(g,.66,.9,.12,'#ffd98a',2.6,1.45,F+.23,{w:.014,e:.3});sph(g,.06,'#ffd23e',2.96,1.0,F+.32,{w:.012});
  sign(g,'50 AÑOS\nSIN CERRAR',1.25,.72,'#fff3cf','#7d1f2e',2.6,2.7,F+.26,{border:'#c98516'});
  poster(g,-2.72,1.62,F+.24);
  for(const x of[-2.72,0,2.6]){for(const y of[5.35]){box(g,.86,1.0,.08,'#fff4dc',x,y,F+.2,{w:.016,cast:false});box(g,.66,.8,.1,'#ffd873',x,y,F+.21,{w:0,e:.6,cast:false});box(g,.05,.8,.12,'#fff4dc',x,y,F+.22,{w:0,cast:false});}}
  A.blink.push(...lights(g,[-3.7,3.1,F+.45],[-2.1,3.2,F+.75],7,.25,COL),...lights(g,[-3.7,5.95,F+.35],[3.7,5.95,F+.35],24,.35,COL),...lights(g,[2.1,3.5,F+.75],[3.7,3.5,F+.45],7,.12,COL));
  // rest of the street
  const cs=['#5b7fc4','#e0a24a','#8a6bb8','#4f9a8c','#c65f74','#d98a4c'];
  for(let i=0;i<4;i++)building(g,-6.1-i*4.7,-3.4,4.5,5.6+R()*3,cs[i],0,R,1);
  building(g,8.9,-3.4,4.6,7.4,cs[4],0,R,1);building(g,13.6,-3.4,4.6,6.2,cs[5],0,R,1);
  for(let k=0;k<4;k++)building(g,3.2,-6.6-k*4.4,4,6+R()*2,cs[(k+1)%6],Math.PI/2,R,1),building(g,7.7,-6.6-k*4.4,4,6+R()*2,cs[(k+3)%6],-Math.PI/2,R,1);
  // corner lamp with street sign
  cyl(g,.06,.1,3.5,'#3a3560',3.95,1.75,-1.95);mk(g,geo('lampE',()=>new T.IcosahedronGeometry(.25,2)),new T.MeshBasicMaterial({color:'#fff0b8'}),3.95,3.65,-1.95,nc);
  tree(g,6.6,-1.6,.8,0);
  // ---- 3D suitcase that falls and opens
  const M=new T.Group();g.add(M);A.bag=M;M.scale.setScalar(.8);box(M,1.0,.2,.68,'#8a4f2a',0,.1,0);for(const x of[-.34,.34])box(M,.1,.21,.7,'#5a2f1a',x,.1,0,{w:.01});
  box(M,.88,.05,.56,'#ffe0ea',0,.2,0,{w:.01});A.cl=new T.Group();M.add(A.cl);
  box(A.cl,.42,.1,.46,'#f08a1d',.2,.25,0,{w:.014});box(A.cl,.4,.1,.44,'#e0559a',-.23,.25,0,{w:.014});
  A.lid=new T.Group();A.lid.position.set(0,.21,-.34);M.add(A.lid);box(A.lid,1.0,.12,.68,'#8a4f2a',0,.06,.34);for(const x of[-.34,.34])box(A.lid,.1,.13,.7,'#5a2f1a',x,.06,.34,{w:.01});
  // fireworks
  const dc=document.createElement('canvas');dc.width=dc.height=64;{const x=dc.getContext('2d'),q=x.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'#fff');q.addColorStop(.35,'rgba(255,255,255,.95)');q.addColorStop(.5,'rgba(255,255,255,.45)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,64,64);}const dt=new T.CanvasTexture(dc);
  A.fw=[];const N=54;for(let b=0;b<12;b++){const dir=[];for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;dir.push([Math.cos(a)*r,y,Math.sin(a)*r]);}
    const bg=new T.BufferGeometry();bg.setAttribute('position',new T.BufferAttribute(new Float32Array(N*4*3),3));const m=new T.Points(bg,new T.PointsMaterial({map:dt,color:COL[b%5],size:.5,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));m.frustumCulled=false;scene.add(m);A.fw.push([m,dir,1.6+R()*.8]);}
  // ---- miniature block
  const m=new T.Group();m.position.set(MX,0,0);scene.add(m);A.mini=m;
  box(m,44,.2,40,'#7d9a6a',0,-.14,2,{w:0,cast:false});box(m,60,.1,30,'#3f8fd0',0,-.08,-33,{w:0,cast:false});box(m,44,.12,1.6,'#f2d9a0',0,-.07,-17.6,{w:0,cast:false});
  const rd='#6a6484';box(m,11.6,.06,11.6,rd,0,-.02,0,{w:.02,cast:false});box(m,1.9,.06,14,rd,4.85,-.02,-11,{w:0,cast:false});box(m,44,.05,1.9,rd,0,-.03,4.85,{w:0,cast:false});
  for(let i=0;i<8;i++)box(m,.12,.02,.7,'#ffe9a8',4.85,.03,-6.6-i*1.35,{w:0,cast:false});
  box(m,7.8,.16,7.8,'#e9c9a0',0,.04,0,{w:.02,cast:false});
  const ROOF=['#ffd9a0','#f7a58a','#bfe0d2','#ffeccb','#d9c4ee','#f6c36b'];let ri=0;
  const hs=(x,z,w,d,h,c)=>{h*=.62;box(m,w,h,d,c,x,h/2+.1,z);box(m,w+.12,.14,d+.12,ROOF[(ri++)%6],x,h+.14,z,{w:.02});for(let i=0;i<Math.floor(w/.7);i++)box(m,.32,.4,.05,'#ffd873',x-w/2+.45+i*.7,h*.55,z+d/2+.02,{w:.012,e:.5,cast:false});};
  hs(0,2.35,2.6,2,1.7,'#d9694a');for(let i=0;i<6;i++)box(m,.44,.06,.6,i%2?'#fff':'#e2141f',-1.1+i*.44,.78,3.6,{r:[.35,0,0],w:.014});
  hs(-2.5,2.35,2,2,2.3,'#5b7fc4');hs(2.5,2.35,2,2,1.4,'#e0a24a');hs(-2.5,0,2,2.2,1.5,'#8a6bb8');hs(2.5,0,2,2.2,2.2,'#4f9a8c');hs(-2.5,-2.35,2,2,1.9,'#d98a4c');hs(0,-2.35,2.6,2,2.4,'#c65f74');hs(2.5,-2.35,2,2,1.6,'#5b7fc4');
  for(const[x,z]of[[0,.2],[-.6,-.5],[.6,-.4]])tree(m,x,z,.55,0);
  for(let i=0;i<6;i++){hs(-8.2-(i%2)*.4,-6+i*2.7,2.4,2.1,1.4+R()*1.4,cs[i]);hs(8.3+(i%2)*.4,-6+i*2.7,2.4,2.1,1.4+R()*1.4,cs[(i+3)%6]);}for(let i=0;i<6;i++)hs(-7.2+i*2.9,9.3,2.4,2.2,1.2+R()*.8,cs[(i+4)%6]);for(let i=0;i<4;i++)hs(-6+i*2.9,-8.2,2.3,2,1.3+R()*1.4,cs[(i+2)%6]);
  for(const[x,z]of[[7,-10],[8.4,-13],[2.6,-11.5],[1,-14],[-3,-12.5],[-7,-11.5],[7.2,-15.6],[2.4,-16]])tree(m,x,z,.9,0);
  A.sunD=mk(m,new T.CircleGeometry(4.6,40),new T.MeshBasicMaterial({color:'#ffe27a',fog:false}),4.85,2.2,-46,{w:0,cast:false});
  A.dots=[];for(let i=0;i<48;i++){const p=loopPos(i/48);A.dots.push(mk(m,geo('dotc',()=>new T.CylinderGeometry(.13,.13,.05,14)),new T.MeshBasicMaterial({color:'#ffd21f'}),p[0],.05,p[1],{w:.02,cast:false}));}
  A.out=[];for(let i=0;i<16;i++)A.out.push(mk(m,geo('dotc',()=>new T.CylinderGeometry(.13,.13,.05,14)),new T.MeshBasicMaterial({color:'#58ff8a'}),4.85,.06,-4.85-(i+.6)*.78,{w:.02,cast:false}));
  return A;}
// square walk around the block, starts in front of the shop and goes right, up, left, down
export function loopPos(u){u=((u%1)+1)%1;const h=4.85,P=[[0,h],[h,h],[h,-h],[-h,-h],[-h,h],[0,h]],L=[h,2*h,2*h,2*h,h],tot=8*h;let d=u*tot;for(let i=0;i<5;i++){if(d<=L[i]){const k=d/L[i];return[P[i][0]+(P[i+1][0]-P[i][0])*k,P[i][1]+(P[i+1][1]-P[i][1])*k];}d-=L[i];}return P[0];}
export function stepEsquina(A,t,S){ // S:{shut,lap,out,bag:[x,y,z,ry,lid]|null,fw:[[t0,x,y,z]],mini}
  A.g.visible=!S.mini;A.mini.visible=S.mini;
  A.blink.forEach(([m,c,i])=>{m.color.copy(c).multiplyScalar(.55+.45*(Math.sin(t*4+i*1.7)>-.2?1:0));});
  A.slats.forEach((s,i)=>{const y=2.66-S.shut*1.7*((i+1)/9);s.position.y=y;s.visible=S.shut>.01;});A.back.material.color.set(S.shut>.95?'#5a4a5c':'#ffcf7a');
  A.dots.forEach((d,i)=>{const on=i/48<S.lap;d.material.color.set(on?'#ffd21f':'#b9aecb');d.scale.setScalar(on?1.25:.8);});A.out.forEach((d,i)=>d.visible=i/16<S.out);
  A.bag.visible=!!S.bag;if(S.bag){A.bag.position.set(S.bag[0],S.bag[1],S.bag[2]);A.bag.rotation.y=S.bag[3];A.bag.rotation.z=S.bag[5]||0;A.lid.rotation.x=-S.bag[4];A.cl.visible=S.bag[4]>.05;}
  A.fw.forEach(([m,dir,R],b)=>{const f=S.fw[b];const u=f?t-f[0]:-1;m.visible=u>0&&u<1.9;if(!m.visible)return;const p=m.geometry.attributes.position;const rr=R*(f[4]||1);let j=0;for(let q=0;q<4;q++){const v=Math.max(0,u-q*.05),e=rr*(1-Math.exp(-v*3.2));for(const d of dir)p.setXYZ(j++,f[1]+d[0]*e,f[2]+d[1]*e-.45*v*v,f[3]+d[2]*e*.5);}p.needsUpdate=true;m.material.opacity=u<1.1?1:Math.max(0,1-(u-1.1)/.8);});
}
