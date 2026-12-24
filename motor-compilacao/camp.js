import * as T from 'three';
import {box,cyl,sph,tor,mk,mat,rnd,tree,smooth,geo} from './world.js';
export const FIRE=[0,0,0],SEAT={mateo:[-3.95,0,.15],lu:[-3.0,0,-1.35],tomi:[3.0,0,-1.35],nacho:[3.95,0,.15]},CHAIR=[-.95,0,2.4],CRATE=[1.55,0,1.45],PILE=[-1.75,0,1.0];
// trail of one person: from the forest to the chair
export const trail=k=>{const a=[7.5,15],b=[2.6,8.2],c=[-.55,2.95];const u=1-k;return[u*u*a[0]+2*u*k*b[0]+k*k*c[0],u*u*a[1]+2*u*k*b[1]+k*k*c[1]];};
const soft=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),q=g.createRadialGradient(64,64,4,64,64,62);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.5,'rgba(255,255,255,.55)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;})();
export function camp(scene){const g=new T.Group();scene.add(g);const R=rnd(23),A={g};
  mk(g,new T.CylinderGeometry(46,46,.2,56),'#dfe8fb',0,-.1,0,{w:0,cast:false});
  // trampled ring of snow around the fire
  mk(g,new T.CylinderGeometry(5.3,5.5,.03,48),'#cdd9f3',0,.005,0,{w:0,cast:false});mk(g,new T.CylinderGeometry(1.45,1.5,.03,32),'#8a7a78',0,.02,0,{w:0,cast:false});
  for(let i=0;i<11;i++){const a=i/11*6.283;const s=sph(g,.2,i%2?'#8b93a8':'#a2a9bb',Math.cos(a)*1.0,.08,Math.sin(a)*1.0,{w:.022});s.scale.set(1.1,.8,1);}
  for(let i=0;i<5;i++){const a=i*1.257+.3;cyl(g,.11,.12,1.25,'#6b4023',Math.cos(a)*.28,.26,Math.sin(a)*.28,{r:[Math.cos(a+1.57)*.0+Math.sin(a)*-.95,0,Math.cos(a)*.95],w:.022});}
  // flames
  {const c=document.createElement('canvas');c.width=320;c.height=400;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const G=new T.PlaneGeometry(1.9,2.375);G.translate(0,1.1,0);const m=new T.Mesh(G,new T.MeshBasicMaterial({map:t,transparent:true,alphaTest:.05,toneMapped:false,fog:false}));m.position.set(0,.12,0);m.renderOrder=2;g.add(m);A.flame={c,t,m,g:c.getContext('2d')};
   const gl=new T.Mesh(new T.PlaneGeometry(6,6),new T.MeshBasicMaterial({map:soft,color:'#ff9a3a',transparent:true,opacity:.3,depthWrite:false,blending:T.AdditiveBlending,fog:false}));gl.renderOrder=2;g.add(gl);A.glow=gl;}
  A.sparks=[];for(let i=0;i<26;i++){const m=new T.Mesh(geo('spk',()=>new T.IcosahedronGeometry(.035,1)),new T.MeshBasicMaterial({color:i%2?'#ffd43a':'#ff8a2a'}));m.userData=[R(),R(),R()];g.add(m);A.sparks.push(m);}
  A.light=new T.PointLight('#ff9a4a',60,16,1.6);A.light.position.set(0,1.3,.2);g.add(A.light);
  // seats: logs
  A.seats={};for(const k in SEAT){const[x,,z]=SEAT[k];const s=new T.Group();s.position.set(x,0,z-.12);s.rotation.y=-Math.atan2(x,z)+Math.PI/2+(x>0?0:0);g.add(s);s.rotation.y=Math.atan2(x,z);cyl(s,.27,.27,1.15,'#7a4a24',0,.24,0,{r:[0,0,Math.PI/2],w:.026});for(const q of[-1,1])cyl(s,.21,.21,.02,'#e2b67c',q*.58,.24,0,{r:[0,0,Math.PI/2],w:.012});A.seats[k]=s;}
  // the empty chair (its back to the front camera)
  const ch=new T.Group();ch.position.set(...CHAIR);ch.rotation.y=Math.atan2(-CHAIR[0],-CHAIR[2]);g.add(ch);A.chair=ch;const wd='#b5713a',wd2='#8f5528';
  box(ch,.86,.1,.78,wd,0,.5,0);for(const x of[-.36,.36])for(const z of[-.32,.32])box(ch,.1,z<0?1.5:.5,.1,wd2,x,z<0?.75:.25,z,{w:.022});for(let i=0;i<3;i++)box(ch,.74,.16,.07,wd,0,.82+i*.25,-.33,{w:.02});
  // crate + five mugs
  const cr=new T.Group();cr.position.set(...CRATE);cr.rotation.y=-.25;g.add(cr);box(cr,1.5,.5,.8,'#a8703a',0,.25,0);for(const y of[.13,.37])box(cr,1.52,.03,.82,'#7a4a24',0,y,0,{w:0});box(cr,1.6,.07,.9,'#c98a4c',0,.53,0);
  A.mugs=[];const mc=['#e2141f','#f7c600','#1f67c1','#00a7c4','#8e44ad'];for(let i=0;i<5;i++){const m=new T.Group();m.position.set(-.56+i*.28,.57,(i%2)*.24-.12);cr.add(m);cyl(m,.115,.1,.22,mc[i],0,.11,0,{w:.018});cyl(m,.095,.095,.02,'#5b3018',0,.215,0,{w:0});sph(m,.03,'#fff',.03,.23,.02,{w:0});sph(m,.026,'#fff',-.035,.23,-.01,{w:0});tor(m,.06,.02,mc[i],.14,.11,0,{w:.012});A.mugs.push(m);}
  // seven logs waiting
  A.logs=[];const lay=[[0,0],[1,0],[2,0],[3,0],[.5,1],[1.5,1],[2.5,1]];lay.forEach(([a,b],i)=>{const l=new T.Group();g.add(l);cyl(l,.13,.13,.95,'#8a5430',0,0,0,{r:[Math.PI/2,0,0],w:.022});for(const q of[-1,1])cyl(l,.1,.1,.02,'#f0c98d',0,0,q*.48,{r:[Math.PI/2,0,0],w:.01});l.userData.home=[PILE[0]-.42+a*.28,.14+b*.24,PILE[2]];l.position.set(...l.userData.home);l.rotation.y=.12*(i%2?1:-1);A.logs.push(l);});
  // single line of footprints
  const fp=new T.Group();g.add(fp);A.prints=fp;const N=34,pm=mat('#8ea3d6');for(let i=0;i<N;i++){const k=i/(N-1),[x,z]=trail(k),[x2,z2]=trail(Math.min(1,k+.02)),[x1,z1]=trail(Math.max(0,k-.02));const a=Math.atan2(x2-x1,z2-z1),s=i%2?1:-1;const p=new T.Group();p.position.set(x+Math.cos(a)*.13*s,.012,z-Math.sin(a)*.13*s);p.rotation.y=a;fp.add(p);const f=mk(p,geo('fp',()=>new T.CylinderGeometry(.1,.1,.02,14)),pm,0,0,.06,{w:0,cast:false});f.scale.set(.85,1,1.35);const h=mk(p,geo('fp2',()=>new T.CylinderGeometry(.075,.075,.02,12)),pm,0,0,-.13,{w:0,cast:false});}
  // forest all around
  for(let i=0;i<64;i++){const a=i/64*6.283+R()*.08,r=(i%2?11.5:8.2)+R()*3.2;const x=Math.sin(a)*r,z=Math.cos(a)*r;let bad=0;for(let k=0;k<1;k+=.05){const[p,q]=trail(k);if(Math.hypot(p-x,q-z)<3.1)bad=1;}if(bad||(z>5.5&&Math.abs(x)<4.2&&z<12.5))continue;tree(g,x,z,1.15+R()*.75,1);}
  for(let i=0;i<30;i++){const a=R()*6.283,r=5.8+R()*4;const x=Math.cos(a)*r,z=Math.sin(a)*r;if(z>3&&Math.abs(x)<4.5)continue;const s=sph(g,.6,'#eef3ff',x,-.16,z,{w:.02});s.scale.set(1.3+R(),.5+R()*.3,1.1);}
  // tent
  const tn=new T.Group();tn.position.set(-6.4,0,-4.2);tn.rotation.y=.85;g.add(tn);const tg=smooth(new T.CylinderGeometry(1.75,1.75,3,3));mk(tn,tg,'#e8794a',0,.86,0,{r:[Math.PI/2,Math.PI,0]});const dr=new T.Shape();dr.moveTo(-.55,0);dr.lineTo(.55,0);dr.lineTo(0,1.55);dr.closePath();mk(tn,smooth(new T.ExtrudeGeometry(dr,{depth:.04,bevelEnabled:false})),new T.MeshBasicMaterial({color:'#ffcf6a'}),0,.02,1.5,{w:.02});
  // moon
  const mo=new T.Mesh(new T.CircleGeometry(1.9,40),new T.MeshBasicMaterial({color:'#fff6d8',fog:false}));mo.position.set(9.5,13.5,-30);g.add(mo);const halo=new T.Mesh(new T.PlaneGeometry(11,11),new T.MeshBasicMaterial({map:soft,color:'#a9bcff',transparent:true,opacity:.35,depthWrite:false}));halo.position.set(9.5,13.5,-30.2);g.add(halo);
  // snow
  const sn=new Float32Array(420*3);A.snow=[];for(let i=0;i<420;i++)A.snow.push([R()*24-12,R()*9,R()*24-11,R()]);const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(sn,3));A.sn=new T.Points(sg,new T.PointsMaterial({map:soft,color:'#fff',size:.13,transparent:true,depthWrite:false}));A.sn.frustumCulled=false;g.add(A.sn);
  // soft puffs (steam, breath, smoke)
  A.puffs=[];for(let i=0;i<46;i++){const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:soft,transparent:true,depthWrite:false}));m.visible=false;m.renderOrder=5;g.add(m);A.puffs.push(m);}
  return A;}
export function stepCamp(A,t,S,cam){ // S: fire, left, thrown, puffs[], mugs, pile
  const f=S.fire,F=A.flame,c=F.g;c.clearRect(0,0,320,400);c.lineJoin='round';
  const tongue=(x,w,h,col,ph,ink)=>{const s1=Math.sin(t*7+ph)*.16+Math.sin(t*13+ph*2)*.07,s2=Math.sin(t*9+ph*1.7)*.12;h*=1+.1*Math.sin(t*11+ph)+S.flare*.35;const y=380;c.beginPath();c.moveTo(x-w*.62,y);c.bezierCurveTo(x-w*1.15,y-h*.35,x-w*(.35-s2),y-h*.55,x+w*s1*2.2,y-h);c.bezierCurveTo(x+w*(.55+s1),y-h*.62,x+w*1.15,y-h*.38,x+w*.62,y);c.closePath();c.fillStyle=col;if(ink){c.lineWidth=13;c.strokeStyle='#2b1d1a';c.stroke();}c.fill();};
  const all=(col,sc,ink)=>{tongue(92,44*sc,165*sc,col,1.3,ink);tongue(228,46*sc,185*sc,col,2.9,ink);tongue(160,82*sc,290*sc,col,0,ink);};
  if(f>.02){all('#ff5a1f',1,1);all('#ff5a1f',1,0);all('#ff9a1f',.74,0);all('#ffd43a',.5,0);tongue(160,24,86,'#fff6c8',.6,0);}F.t.needsUpdate=true;
  F.m.scale.set(.45+.55*f,Math.max(.01,f),1);F.m.visible=f>.03;F.m.rotation.y=Math.atan2(cam.position.x,cam.position.z);A.glow.position.set(0,1.0,0);A.glow.quaternion.copy(cam.quaternion);A.glow.material.opacity=.3*f*(1+.12*Math.sin(t*12))+S.flare*.3;
  A.light.intensity=S.li*(1+.09*Math.sin(t*13)+.06*Math.sin(t*23+1));
  A.sparks.forEach((m,i)=>{const[a,b,c]=m.userData;const q=(t*(.35+a*.5)+b)%1;m.position.set(Math.sin(c*20+q*5)*.35+(c-.5)*.8*q*2,.5+q*(2.4+S.flare*1.5),(a-.5)*.7);m.scale.setScalar((1-q)*(.5+Math.min(1,f)*.9)*(f>.1?1:0)+.001);});
  A.logs.forEach((l,i)=>{const h=l.userData.home;l.visible=i<S.left||(i===S.left&&S.thrown<1);if(i===S.left&&S.thrown<1){const k=S.thrown;l.position.set(h[0]*(1-k),h[1]*(1-k)+.45*k+Math.sin(k*Math.PI)*1.1,h[2]*(1-k)+.2*k);l.rotation.z=k*5;}else{l.position.set(...h);l.rotation.z=0;}});
  A.mugs.forEach((m,i)=>m.visible=i<S.mugs);
  const p=A.sn.geometry.attributes.position;A.snow.forEach(([x,y,z,r],i)=>{const Y=9-((9-y)+t*(.55+r*.5))%9;p.setXYZ(i,x+Math.sin(t*.7+r*30)*.5,Y,z);});p.needsUpdate=true;
  A.puffs.forEach((m,i)=>{const q=S.puffs[i];m.visible=!!q&&q[4]>.01;if(m.visible){m.position.set(q[0],q[1],q[2]);m.scale.setScalar(q[3]);m.material.opacity=q[4];m.material.color.set(q[5]||'#fff');m.quaternion.copy(cam.quaternion);}});}
