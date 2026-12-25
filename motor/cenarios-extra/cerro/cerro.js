// Reyes night. Dunes with far hill x=0, bedrooms x=60 / 180 / 240, hilltop with the tin star and crank x=120
import * as T from 'three';
import {box,cyl,sph,tor,mk,mat,sign,rnd,geo,COL,smooth} from './world.js';
const cvT=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;};
export const HX=120,ROOM={tomi:60,ramon:180,lu:240},HUB=[HX+.95,1.12,-.35],CR=.36;
export function cerroSet(scene){const g=new T.Group();scene.add(g);const R=rnd(53),A={g,stars:[],clouds:[],win:[]};
  const halo=cvT(256,256,x=>{const q=x.createRadialGradient(128,128,4,128,128,127);q.addColorStop(0,'rgba(255,250,215,1)');q.addColorStop(.16,'rgba(255,232,130,.75)');q.addColorStop(.42,'rgba(255,190,80,.26)');q.addColorStop(1,'rgba(255,170,60,0)');x.fillStyle=q;x.fillRect(0,0,256,256);});
  const rays=cvT(512,512,x=>{x.translate(256,256);for(let i=0;i<14;i++){x.save();x.rotate(i*.4488);const L=i%2?250:180,q=x.createLinearGradient(0,0,0,-L);q.addColorStop(0,'rgba(255,244,180,.85)');q.addColorStop(1,'rgba(255,220,120,0)');x.fillStyle=q;x.beginPath();x.moveTo(-5,0);x.lineTo(-20,-L);x.lineTo(20,-L);x.lineTo(5,0);x.fill();x.restore();}});
  const star=(x,y,z,r,near)=>{const s=new T.Group();s.position.set(x,y,z);g.add(s);const sh=(r,e)=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i*.62832+1.5708,q=i%2?r*.48:r;s[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q);}return e?smooth(new T.ExtrudeGeometry(s,{depth:e,bevelEnabled:false})):new T.ShapeGeometry(s);};
    const tin=mk(s,sh(r,r*.2),near?'#8d97ae':'#5a5f80',0,0,-r*.2,{w:near?.04:.05,cast:near});const m=new T.MeshBasicMaterial({color:'#fff'});const f=new T.Mesh(sh(r*.86),m);f.position.z=.02;s.add(f);
    if(near){for(let i=0;i<5;i++){const a=i*1.25664+1.5708;sph(s,.05,'#5d6680',Math.cos(a)*r*.7,Math.sin(a)*r*.7,.05,{w:.01,cast:false});const l=new T.Mesh(new T.PlaneGeometry(.035,r*.8),new T.MeshBasicMaterial({color:'#b98a2a'}));l.position.set(Math.cos(a)*r*.36,Math.sin(a)*r*.36,.035);l.rotation.z=a-1.5708;s.add(l);}}
    const h=new T.Sprite(new T.SpriteMaterial({map:halo,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));h.position.z=.3;s.add(h);const y2=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:rays,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));y2.position.z=-r*.3;s.add(y2);
    A.stars.push({s,m,h,y:y2,r,base:[x,y,z],near,tin,f});return s;};
  // ---- far hill with the star on its tip
  const hill=(x,z,k)=>{const h=new T.Group();h.position.set(x,0,z);h.scale.setScalar(k);g.add(h);const m=new T.MeshBasicMaterial({color:'#2b2568'});(A.hm??=[]).push(m);for(const[a,b,H,X]of[[.9,8.5,12.6,0],[1.2,6,8,-5.5],[1.2,7,6.4,6]]){const q=new T.Mesh(new T.CylinderGeometry(a,b,H,9),m);q.position.set(X,H/2-.4,X?-1.5:0);q.rotation.y=X;h.add(q);}
    const p=new T.Mesh(new T.CylinderGeometry(.09,.09,2.4,6),new T.MeshBasicMaterial({color:'#1d1842'}));p.position.set(0,13,0);h.add(p);(A.hills??=[]).push(h);star(x,14.9*k,z+.4*k,1.75*k,0);};
  hill(0,-40,1);hill(66.2,-40,.42);
  // ---- desert
  mk(g,new T.PlaneGeometry(120,70),'#c98d6c',0,-.03,-20,{r:[-Math.PI/2,0,0],w:0,cast:false});
  const dune=(x,z,a,h,b,c)=>sph(g,1,c,x,-.25,z,{s:[a,h,b],w:0,cast:false});for(let i=0;i<26;i++){const z=-7-R()*24;dune(-34+i*2.8+R()*3,z,4+R()*4,.7+R()*1.5,2.2+R()*2,['#c58766','#b87860','#d39a74','#a86c5e'][i%4]);}
  for(let i=0;i<26;i++){const q=tor(g,1+R()*1.4,.022,'#b27658',-13+R()*26,-.01,-4+R()*7,{r:[-Math.PI/2,0,R()*6],w:0,cast:false,arc:1.5});}
  const palm=(x,z,s)=>{const p=new T.Group();p.position.set(x,0,z);p.scale.setScalar(s);g.add(p);for(let i=0;i<7;i++)cyl(p,.13-i*.006,.17-i*.006,.52,i%2?'#8a5a30':'#7a4a24',Math.sin(i*.2)*.3,.24+i*.48,0,{n:10,w:.018,r:[0,0,-.1]});for(let i=0;i<8;i++){const a=i*.785;sph(p,1,'#2f8f5a',.42+Math.cos(a)*.75,3.42-Math.abs(Math.cos(a))*.12,Math.sin(a)*.6,{s:[.82,.1,.24],r:[0,-a,Math.cos(a)>0?-.4:.4],w:.02});}for(const q of[-.12,.14])sph(p,.13,'#7a4a24',.42+q,3.2,.2,{w:.015});};
  palm(-4.6,-4.2,1.05);palm(5.6,-5,1.2);palm(-9,-6.5,1.3);palm(18.5,-3.6,1.1);palm(32.5,-4,1.2);
  A.sg=new T.Group();A.sg.position.set(-1.38,-.75,1);g.add(A.sg);cyl(A.sg,.07,.08,2.1,'#7a4a24',0,1.05,0);sign(A.sg,'AL PUEBLO  →',1.9,.5,'#e8bd7c','#5a2f1a',.1,1.75,.1,{border:'#7a4a24',w:.02});
  // ---- village x=20..31
  const cs=['#f0b35a','#e58a5c','#f4d09a','#d97a6a','#5fa9b8','#e9a07a','#b98ad0'];const house=(x,z,w,h,c,k)=>{const b=new T.Group();b.position.set(x,0,z);g.add(b);box(b,w,h,2,c,0,h/2,0);box(b,w+.14,.18,2.14,'#fff0d8',0,h+.05,0);if(k%3===0)mk(b,geo('dome',()=>new T.SphereGeometry(.9,20,12,0,7,0,1.57)),'#3fa7c9',0,h+.1,0);box(b,.72,1.5,.1,'#7a4a24',-w*.2,.75,1.02,{w:.014});box(b,.7,.8,.1,'#fff0d8',w*.24,1.5,1.0,{w:.014});const m=new T.MeshBasicMaterial({color:'#ffd873'});box(b,.52,.62,.12,m,w*.24,1.5,1.01,{w:0,cast:false});box(b,.05,.62,.14,'#7a4a24',w*.24,1.5,1.02,{w:0,cast:false});};
  [[20,-3,2.6,2.4],[23.2,-3.8,3,3.3],[26.4,-2.8,2.5,2.2],[29.3,-3.6,2.8,3.0],[21.4,-7.4,2.8,4.4],[25,-8,3,4.0],[28.4,-7.8,2.6,4.9],[17.4,-5.6,2.4,3.2],[32,-7,2.8,3.6]].forEach(([x,z,w,h],i)=>house(x,z,w,h,cs[i%7],i));
  // ---- moon and stars, one patch per zone
  for(const X of[0,25,60,120,180,240]){const sp=[];for(let i=0;i<150;i++)sp.push(X+(R()-.5)*76,4+R()*44,-64);const q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(new Float32Array(sp),3));const m=new T.PointsMaterial({color:'#fff',size:.24});g.add(new T.Points(q,m));(A.sp??=[]).push(m);}
  // cloud that passes behind the star
  const cl=new T.Group();g.add(cl);const cm=new T.MeshBasicMaterial({color:'#aeb4e6'}),cm2=new T.MeshBasicMaterial({color:'#8a90cc'});for(const[x,y,r,m]of[[-2.6,-.1,1.1,cm2],[-1.2,.35,1.5,cm],[.5,.6,1.8,cm],[2.1,.15,1.35,cm],[3.3,-.2,.9,cm2]]){const s=new T.Mesh(new T.IcosahedronGeometry(r,3),m);s.position.set(x,y,0);s.scale.z=.3;cl.add(s);}A.cloud=cl;
  // ---- bedrooms
  const room=(X,wall,wall2,quilt,k)=>{const b=new T.Group();b.position.set(X,0,0);g.add(b);box(b,7,.1,5,'#a8693c',0,-.05,0,{w:0,cast:false});for(let i=0;i<9;i++)box(b,7,.012,.03,'#7f4b28',0,.005,-2+i*.5,{w:0,cast:false});
    const wx=1.05,wy=1.95,ww=1.7,wh=1.6,z=-1.75;const L=wx-ww/2,Rr=wx+ww/2;box(b,L+3.5,4.4,.16,wall,(L-3.5)/2,2.2,z,{w:0});box(b,3.5-Rr,4.4,.16,wall,(Rr+3.5)/2,2.2,z,{w:0});box(b,ww,wy-wh/2,.16,wall,wx,(wy-wh/2)/2,z,{w:0});box(b,ww,4.4-(wy+wh/2),.16,wall,wx,(4.4+wy+wh/2)/2,z,{w:0});
    for(const q of[-1,1]){box(b,.14,wh+.26,.3,'#fff3df',wx+q*(ww/2+.05),wy,z,{w:.018});box(b,ww+.24,.14,.34,'#fff3df',wx,wy+q*(wh/2+.05),z,{w:.018});}box(b,.06,wh,.08,'#fff3df',wx,wy,z,{w:.012});box(b,ww+.5,.12,.5,'#fff3df',wx,wy-wh/2-.08,z+.1,{w:.018});
    for(const q of[-1,1])box(b,.42,wh+.7,.12,wall2,wx+q*(ww/2+.3),wy+.02,z+.24,{w:.018});cyl(b,.035,.035,ww+1.5,'#7a4a24',wx,wy+wh/2+.38,z+.24,{r:[0,0,Math.PI/2]});
    box(b,.16,4.4,5,wall,-3.45,2.2,.4,{w:0});box(b,.16,4.4,5,wall,3.45,2.2,.4,{w:0});box(b,7,.24,.2,'#fff3df',0,.12,z+.05,{w:.012});
    // bed seen from its foot
    const d=new T.Group();d.position.set(-1.05,0,-.35);b.add(d);box(d,1.7,1.7,.14,'#8a5230',0,.85,-1.2);for(const q of[-.78,.78])sph(d,.13,'#ffd23e',q,1.78,-1.2,{w:.016});box(d,1.55,.4,2.2,'#8a5230',0,.3,-.05);box(d,1.46,.22,2.1,'#fff',0,.58,-.05,{w:.016});sph(d,.5,'#fff',0,.82,-.88,{s:[1.15,.42,.42],w:.02});
    const q=new T.Group();d.add(q);box(q,1.62,.3,1.45,quilt[0],0,.66,.3);for(let i=0;i<4;i++)for(let j=0;j<2;j++)if((i+j)%2)box(q,.405,.02,.7,quilt[1],-.61+i*.405,.815,-.05+j*.7,{w:0,cast:false});for(let i=0;i<4;i++)box(q,.405,.3,.02,quilt[(i+k)%2?1:2],-.61+i*.405,.62,1.035,{w:0,cast:false});
    const lump=sph(q,.55,quilt[0],0,.7,-.1,{s:[1.08,.36,1.25],w:.02});cyl(b,.7,.7,.02,wall2,.95,.012,.55,{n:30,w:.02,s:[1.35,1,.8]});return{b,lump,q};};
  A.rT=room(60,'#5fa9d6','#ff8a5c',['#e2453c','#ffd23e','#fff'],0);A.rR=room(180,'#d9b07a','#8f4a3a',['#7a5a9a','#b99ad6','#efe2ff'],1);A.rL=room(240,'#f29ab8','#7bd0c0',['#ffb43e','#fff1c4','#ff7a6e'],0);
  sign(A.rT.b,'TOMI',.9,.34,'#fff6da','#0b9444',-1.05,2.75,-1.62,{border:'#0b9444',w:.015});
  // ---- hilltop
  const h=new T.Group();h.position.set(HX,0,0);g.add(h);mk(h,new T.CylinderGeometry(4.3,6.6,5,11),'#8a6078',0,-2.5,-.6,{w:.03});cyl(h,4.1,4.3,.06,'#a77a86',0,-.0,-.6,{n:11,w:0,cast:false});
  for(let i=0;i<15;i++){const a=i*.42+.2,r=3.75+R()*.3;if(Math.sin(a)>.35)continue;mk(h,geo('ro'+i%3,()=>new T.IcosahedronGeometry(.3+(i%3)*.08,0)),i%2?'#7a546e':'#94687e',Math.cos(a)*r,.12,-.6+Math.sin(a)*r,{r:[R()*3,R()*3,0]});}
  for(const q of[-1,1]){cyl(h,.09,.11,4.1,'#7a4a24',q*.75,1.95,-1.75,{r:[0,0,q*.17]});}for(const y of[.9,1.9,2.9])box(h,1.9-y*.33,.12,.12,'#8a5a30',0,y,-1.68);box(h,.14,1.7,.14,'#7a4a24',0,3.2,-1.72);star(HX,4.5,-1.45,1.35,1);
  const st=new T.Group();st.position.set(HUB[0]-HX,0,HUB[2]);h.add(st);for(const q of[-1,1])box(st,.13,1.3,.13,'#7a4a24',q*.24,.55,-.22,{r:[0,0,q*.2]});box(st,.8,.14,.5,'#8a5a30',0,.07,-.2);
  const w=new T.Group();w.position.set(0,HUB[1],-.02);st.add(w);tor(w,.44,.055,'#c0392b',0,0,0);for(let i=0;i<6;i++)box(w,.05,.86,.05,'#ffcf2e',0,0,0,{r:[0,0,i*.5236],w:.012});cyl(w,.12,.12,.16,'#8d97ae',0,0,.03,{r:[Math.PI/2,0,0]});cyl(w,.05,.05,.3,'#5a2f1a',0,CR,.16,{r:[Math.PI/2,0,0]});sph(w,.075,'#ffd23e',0,CR,.32,{w:.014});A.wheel=w;
  {const a=new T.Vector3(HUB[0]-HX+.3,HUB[1]+.3,HUB[2]-.1),b=new T.Vector3(.35,3.9,-1.5);for(const o of[0,.12]){const L=new T.Mesh(new T.TubeGeometry(new T.LineCurve3(a.clone().add(new T.Vector3(-o*2,o,0)),b.clone().add(new T.Vector3(-o,0,0))),1,.02,5),new T.MeshBasicMaterial({color:'#2b1d1a'}));h.add(L);}}
  // marks, one per year, on a plank
  sign(h,'|||| |||| |||| ||||\n|||| |||| |||| ||||\n|||| |||| |||| ||||',1.35,.75,'#b0793f','#fff3df',-1.55,.75,-1.3,{border:'#7a4a24',w:.02});for(const q of[-.5,.5])box(h,.08,.5,.08,'#7a4a24',-1.55+q,.2,-1.36);
  // the valley under the hill
  mk(h,new T.PlaneGeometry(150,70),'#8f6374',0,-13,-34,{r:[-Math.PI/2,0,0],w:0,cast:false});for(let i=0;i<24;i++)sph(h,1,['#84596e','#9c6e7a','#7a5068'][i%3],-36+i*3.1+R()*2,-13.3,-14-R()*34,{s:[4+R()*3,1+R()*1.4,2.4],w:0,cast:false});
  for(let i=0;i<17;i++){const x=-8+(i%6)*1.75+R()*.5,z=-17-Math.floor(i/6)*2.4,H=1+R()*.9;box(h,1.2,H,1.1,cs[i%7],x,-13+H/2,z,{w:.03});box(h,1.3,.14,1.2,'#fff0d8',x,-13+H,z,{w:.02});if(i%2)box(h,.34,.36,.06,new T.MeshBasicMaterial({color:'#ffd873'}),x,-12.5,z+.58,{w:0,cast:false});}
  A.home=[HX+.9,-11.6,-16.2];
  A.pl=new T.PointLight('#ffe08a',0,30,1.2);A.pl.position.set(HX,4.2,.6);g.add(A.pl);A.pd=new T.PointLight('#ffe08a',0,60,1);A.pd.position.set(0,7,3);g.add(A.pd);
  return A;}
const C1=new T.Color('#4a4f6c'),C2=new T.Color('#ffe04a'),C3=new T.Color('#fffbe0');
// S:{star 0..1.6, shake, ang, cloud x|null, hill 0..1, day, bT,bR,bL: 1 = someone in bed, sign}
export function stepCerro(A,t,S){const v=S.star??1,fl=v>0?v*(1+.05*Math.sin(t*23)+.04*Math.sin(t*37)):0,sk=S.shake||0;
  for(const q of A.stars){q.m.color.copy(C1).lerp(C2,Math.min(1,v*1.2)).lerp(C3,Math.max(0,Math.min(1,(v-.6)*.7)));q.h.visible=q.y.visible=v>.02;const a=q.near?.62:1;q.h.scale.setScalar(q.r*(4.4+2.4*fl)*(q.near?.85:1));q.h.material.opacity=Math.min(1,fl)*a;q.y.scale.setScalar(q.r*(5+4*fl));q.y.rotation.z=t*.16;q.y.material.opacity=Math.min(.9,Math.max(0,fl-.25)*.9);
    q.s.position.set(q.base[0]+Math.sin(t*41)*.1*sk*q.r,q.base[1]+Math.cos(t*33)*.06*sk*q.r,q.base[2]);q.s.rotation.z=Math.sin(t*29)*.09*sk;q.s.visible=!(S.nostar&&!q.near);if(!q.near){q.tin.visible=!!S.hill||!!S.tin;q.f.visible=!!S.hill||v>.02;}if(S.halo){q.h.material.opacity*=S.halo;q.y.material.opacity*=S.halo;}}
  A.pl.intensity=6*fl;A.pd.intensity=5*fl;A.wheel.rotation.z=-(S.ang||0);A.cloud.visible=S.cloud!=null;if(S.cloud!=null)A.cloud.position.set(S.cloud,15.6,-46);
  const n=new T.Color('#2b2568').lerp(new T.Color('#7a5a9c'),S.hill||0);if(S.day)n.set('#c98a86');A.hills.forEach(h=>h.visible=!!S.hill);A.hm.forEach(m=>m.color.copy(n));A.sp.forEach(m=>m.visible=!S.day);A.sg.visible=S.sign===1;
  A.rT.lump.visible=!!S.bT;A.rR.lump.visible=!!S.bR;A.rL.lump.visible=!!S.bL;}
