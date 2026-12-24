// Colonial village plaza on New Year's Eve. Pyre with chair x=0, milk stall x=9, fountain x=17, dead-end alley x=23..29
import * as T from 'three';
import {box,cyl,sph,tor,mk,mat,sign,rnd,geo,COL,lights,smooth} from './world.js';
const cvT=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;};
export const SEAT=[0,.64,-.8],FTE=[17,0,-.7],STALL=[9.3,0,-1.5];
export function puebloSet(scene){const g=new T.Group();scene.add(g);const R=rnd(91),A={g,blink:[]};
  mk(g,new T.PlaneGeometry(110,60),'#8d7aa6',8,-.06,-6,{r:[-Math.PI/2,0,0],w:0,cast:false});
  const sm=['#a592bd','#b7a3c9','#9a86b4','#c4afd0'].map(c=>mat(c)),sg=new T.CylinderGeometry(.5,.5,.05,9);const IM=sm.map(m=>{const i=new T.InstancedMesh(sg,m,420);i.receiveShadow=true;i.count=0;i.frustumCulled=false;g.add(i);return i;});
  const M=new T.Matrix4(),Q=new T.Quaternion(),Y=new T.Vector3(0,1,0);for(let i=0;i<62;i++)for(let j=0;j<16;j++){const m=IM[Math.floor(R()*4)];if(m.count>=420)continue;Q.setFromAxisAngle(Y,R()*6);M.compose(new T.Vector3(-12+i*.72+(j%2)*.36+R()*.08,-.04,-5.6+j*.66),Q,new T.Vector3(.62+R()*.12,1,.56+R()*.1));m.setMatrixAt(m.count++,M);}
  // houses
  const cs=['#f2784b','#3fa7c9','#f5c242','#e05780','#58b368','#9b6bd0','#f29e4c','#2fa39a'];
  const house=(x,z,w,h,c,k)=>{const b=new T.Group();b.position.set(x,0,z);g.add(b);box(b,w,h,2,c,0,h/2,0);box(b,w+.02,.7,2.06,'#fff3df',0,.35,0,{w:.015});
    for(let i=0;i<Math.round(w/.42);i++)cyl(b,.2,.2,2.5,i%2?'#c65a34':'#b44c2a',-w/2+.21+i*.42,h+.12,.1,{r:[Math.PI/2+.16,0,0],n:10,w:.018});
    const dx=k%2?-w*.24:w*.24;box(b,1.0,2.0,.12,'#fff3df',dx,1.0,1.02,{w:.018});box(b,.8,1.88,.14,['#7a4a24','#2a7a6a','#8f2230'][k%3],dx,.94,1.03,{w:.012});sph(b,.05,'#ffd23e',dx+.28,.95,1.14,{w:.01});
    const win=(X,Yy,s=1)=>{box(b,.86*s,1.12*s,.1,'#fff3df',X,Yy,1.02,{w:.016,cast:false});box(b,.66*s,.92*s,.12,'#ffd873',X,Yy,1.02,{w:0,e:.75,cast:false});for(const q of[-.16,.16])box(b,.035,.92*s,.14,'#7a4a24',X+q,Yy,1.03,{w:0,cast:false});box(b,.92*s,.1,.34,'#fff3df',X,Yy-.6*s,1.14,{w:.014,cast:false});for(let i=0;i<4;i++)sph(b,.1,COL[(i+k)%5],X-.3+i*.2,Yy-.48*s,1.24,{w:.014,cast:false});};
    win(-dx,1.65);if(h>3.9){win(-w*.24,3.2,.9);win(w*.24,3.2,.9);}};
  let x=-17;for(let i=0;i<13;i++){const w=3.1+R()*.7,h=[3.1,4.6,3.4,4.9][i%4]+R()*.3;x+=w/2;if(!(x>-1.9&&x<4.9))house(x,-7.4-R()*.4,w,h,cs[i%8],i);x+=w/2+.05;}
  // church
  const ch=new T.Group();ch.position.set(1.6,0,-9.6);g.add(ch);box(ch,4.6,5.2,3,'#fff0d2',0,2.6,0);mk(ch,smooth(new T.ExtrudeGeometry((()=>{const s=new T.Shape();s.moveTo(-2.45,0);s.lineTo(2.45,0);s.lineTo(0,1.7);s.closePath();return s;})(),{depth:3,bevelEnabled:false})),'#fff0d2',0,5.2,-1.5);box(ch,1.5,2.5,.14,'#7a4a24',0,1.25,1.52);cyl(ch,.75,.75,.14,'#7a4a24',0,2.5,1.52,{r:[Math.PI/2,0,0],n:28});cyl(ch,.55,.55,.14,'#ffb347',0,4.1,1.52,{r:[Math.PI/2,0,0],n:24,e:.5});
  for(const q of[-2.7,2.7]){box(ch,1.7,7.4,1.7,'#ffe3b0',q,3.7,.6);box(ch,1.95,.25,1.95,'#c65a34',q,7.45,.6);box(ch,1.3,1.5,1.3,'#ffe3b0',q,8.2,.6);box(ch,.75,1.05,1.34,'#2b2350',q,8.15,.62,{w:.01});cyl(ch,.12,.3,.5,'#ffcf2e',q,8.25,1.2,{n:18});sph(ch,.75,'#3fa7c9',q,9.05,.6);box(ch,.1,.7,.1,'#ffd23e',q,10.1,.6);box(ch,.42,.1,.1,'#ffd23e',q,10.15,.6);}
  // clock on the left tower
  const k=new T.Group();k.position.set(-2.7,5.9,1.5);ch.add(k);cyl(k,.72,.72,.1,'#7a4a24',0,0,0,{r:[Math.PI/2,0,0],n:32});cyl(k,.6,.6,.12,'#fffbe8',0,0,0.02,{r:[Math.PI/2,0,0],n:32,w:0,e:.5});for(let i=0;i<12;i++){const a=i*.5236;box(k,.05,.12,.03,'#2b1d1a',Math.sin(a)*.48,Math.cos(a)*.48,.1,{w:0,r:[0,0,-a],cast:false});}const hand=(w,l,z)=>{const h=new T.Group();h.position.z=z;k.add(h);box(h,w,l,.03,'#2b1d1a',0,l/2,0,{w:0,cast:false});return h;};A.hh=hand(.08,.3,.12);A.mh=hand(.055,.46,.14);
  // papel picado
  const pp=(a,b,n,sag)=>{for(let i=0;i<n;i++){const u=(i+.5)/n,s=new T.Shape(),w=.27;s.moveTo(-w,0);s.lineTo(w,0);s.lineTo(w,-.42);for(let j=0;j<4;j++){s.lineTo(w-(j+.5)*w/2,-.56);s.lineTo(w-(j+1)*w/2,-.42);}s.closePath();for(const[hx,hy,r]of[[0,-.2,.075],[-.15,-.13,.035],[.15,-.13,.035],[-.15,-.3,.035],[.15,-.3,.035]]){const h=new T.Path();h.absarc(hx,hy,r,0,7);s.holes.push(h);}
      const m=new T.Mesh(new T.ShapeGeometry(s),new T.MeshBasicMaterial({color:COL[i%5],side:T.DoubleSide}));m.position.set(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u-Math.sin(u*Math.PI)*sag,a[2]+(b[2]-a[2])*u);g.add(m);A.pp.push([m,i]);}const pts=[];for(let i=0;i<=20;i++){const u=i/20;pts.push(new T.Vector3(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u-Math.sin(u*Math.PI)*sag,a[2]+(b[2]-a[2])*u));}g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),40,.02,5),new T.MeshBasicMaterial({color:'#2b1d1a'})));};
  A.pp=[];pp([-7,4.3,-4],[5.6,4.3,-4],20,.7);pp([5.6,4.3,-4],[13.4,4.2,-4],13,.6);pp([13.4,4.2,-4],[21,4.3,-4],13,.6);
  const lamp=(x,z)=>{cyl(g,.07,.1,4.2,'#2f3550',x,2.1,z);const m=new T.MeshBasicMaterial({color:'#ffe9a8'});box(g,.36,.46,.36,m,x,3.6,z+.25,{cast:false});box(g,.46,.1,.46,'#2f3550',x,3.88,z+.25);};for(const q of[-7,5.6,13.4,21])lamp(q,-4);
  A.blink.push(...lights(g,[-7,4.6,-4.2],[5.6,4.6,-4.2],24,.5,COL),...lights(g,[5.6,4.6,-4.2],[13.4,4.5,-4.2],15,.4,COL),...lights(g,[13.4,4.5,-4.2],[21,4.6,-4.2],15,.4,COL));
  // pyre: crossed logs, planks, chair, sign, crates
  const p=new T.Group();p.position.set(0,0,-1.2);g.add(p);for(let j=0;j<3;j++)for(let i=0;i<5;i++)cyl(p,.12,.12,2.1-j*.2,['#8a5a30','#9c6a3a','#7a4a24'][(i+j)%3],j%2?0:(-.8+i*.4)*(1-j*.06),.12+j*.2,j%2?(-.8+i*.4)*.9:0,{r:j%2?[0,0,Math.PI/2]:[Math.PI/2,0,0],n:10,w:.02});box(p,1.5,.06,1.3,'#b97a48',0,.6,0);
  for(const q of[-.36,.36]){box(p,.09,.42,.09,'#c2183c',q,.82,.28);box(p,.09,1.35,.09,'#c2183c',q,1.28,-.3);}box(p,.86,.09,.72,'#e0364f',0,1.0,0);for(const y of[1.35,1.62,1.88])box(p,.8,.12,.07,'#e0364f',0,y,-.3);
  A.sign=sign(g,'LO MALO\nDEL AÑO',1.15,.56,'#fff6da','#8f2230',0,.36,1.0,{border:'#c2183c',w:.02});
  for(const q of[1.05,-1.25]){box(g,.72,.5,.6,'#b0793f',q,.25,-.55);for(const y of[.14,.36])box(g,.74,.05,.62,'#7a4a24',q,y,-.55,{w:0});}
  for(let i=0;i<16;i++)sph(g,.3,i%2?'#ffd65a':'#f0c040',-1.9-R()*.5,.05,-1.4+R()*1.0,{s:[1.1,.55,.9],w:.02});
  // milk stall
  const s=new T.Group();s.position.set(...STALL);g.add(s);box(s,2.6,1,.8,'#2f8fd0',0,.5,0);box(s,2.75,.1,.95,'#fff3df',0,1.05,0);for(const q of[-1.25,1.25])box(s,.1,2.7,.1,'#7a4a24',q,1.35,-.35);for(let i=0;i<7;i++)box(s,.4,.1,1.4,i%2?'#fff':'#e2141f',-1.2+i*.4,2.75,.05,{r:[.3,0,0],w:.018});sign(s,'LECHE',1.7,.52,'#fff6da','#2c7be5',0,.52,.43,{border:'#2c7be5',w:.015});
  const bot=(x,z)=>{const b=new T.Group();b.position.set(x,1.1,z);s.add(b);cyl(b,.1,.1,.26,'#fff',0,.13,0,{n:16,w:.016});cyl(b,.045,.1,.1,'#fff',0,.31,0,{n:16,w:.016});cyl(b,.05,.05,.06,'#e2141f',0,.38,0,{n:14,w:.012});return b;};for(const q of[-1.0,-.72,.72,1.0])bot(q,.05);A.bot=bot(.1,.2);
  for(let i=0;i<5;i++)tor(s,.1,.04,'#dd9a45',-.36+i*.02,1.13+i*.07,0,{r:[Math.PI/2,0,0],w:.012});
  // fountain
  const f=new T.Group();f.position.set(...FTE);g.add(f);cyl(f,1.95,2.05,.5,'#e8cfa0',0,.25,0,{n:36});cyl(f,2.08,2.08,.12,'#fff0d2',0,.52,0,{n:36,w:.02});cyl(f,1.72,1.72,.02,'#46b4e8',0,.59,0,{n:36,w:0,cast:false,e:.25});for(let i=0;i<3;i++){const r=mk(f,new T.RingGeometry(.5+i*.4,.56+i*.4,36),new T.MeshBasicMaterial({color:'#d8f5ff'}),0,.605+i*.001,0,{r:[-Math.PI/2,0,0],w:0,cast:false});(A.rip??=[]).push(r);}
  cyl(f,.16,.24,1.9,'#e8cfa0',0,1.1,-.9,{n:16});cyl(f,.85,.3,.3,'#fff0d2',0,2.0,-.9,{n:28});cyl(f,.72,.72,.03,'#46b4e8',0,2.16,-.9,{n:28,w:0});sph(f,.2,'#ffd23e',0,2.45,-.9);
  A.drop=[];for(let i=0;i<72;i++){const m=mk(f,geo('gota',()=>new T.IcosahedronGeometry(.055,1)),new T.MeshBasicMaterial({color:i%3?'#9be0ff':'#fff'}),0,0,0,{cast:false,w:.01});A.drop.push(m);}
  // alley
  box(g,8.4,5.2,.4,'#e05780',26.0,2.6,-2.9);box(g,8.45,.8,.46,'#fff3df',26.0,.4,-2.9,{w:.015});box(g,.4,5.2,6,'#f29e4c',30.0,2.6,0);box(g,.46,.8,6.05,'#fff3df',30.0,.4,0,{w:.015});for(let i=0;i<20;i++)cyl(g,.2,.2,.9,i%2?'#c65a34':'#b44c2a',22+i*.42,5.25,-2.8,{r:[Math.PI/2+.2,0,0],n:10,w:.018});
  box(g,1.0,1.4,.1,'#fff3df',24.2,2.7,-2.68,{w:.018});box(g,.8,1.2,.12,'#ffd873',24.2,2.7,-2.67,{w:0,e:.75});for(const q of[-.2,.2])box(g,.04,1.2,.14,'#7a4a24',24.2+q,2.7,-2.67,{w:0});sign(g,'CALLE SIN SALIDA',2.1,.42,'#1f5fb0','#fff',27.1,2.95,-2.66,{border:'#fff',w:.015});
  for(const[X,Yy,Z,w]of[[28.9,.4,-1.9,.8],[28.9,1.15,-1.95,.7],[28.1,.3,-2.2,.6]]){box(g,w,w,w,'#b0793f',X,Yy,Z);box(g,w+.02,.07,w+.02,'#7a4a24',X,Yy+w*.25,Z,{w:0});box(g,w+.02,.07,w+.02,'#7a4a24',X,Yy-w*.25,Z,{w:0});}cyl(g,.32,.26,.6,'#c65a34',23.0,.3,-2.3);sph(g,.45,'#3f9a4a',23.0,.95,-2.3);for(let i=0;i<6;i++)sph(g,.1,'#ff7ad1',22.75+(i%3)*.25,.85+(i%2)*.3,-1.92,{w:.012});
  A.blink.push(...lights(g,[22,4.5,-2.5],[29.8,4.5,-2.5],18,.5,COL));
  // moon, stars
  mk(g,new T.CircleGeometry(3.4,48),new T.MeshBasicMaterial({color:'#fff3c8'}),15,19,-60,{w:0,cast:false});const sp=[];for(let i=0;i<260;i++)sp.push((R()-.5)*130+8,9+R()*55,-72);const q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(new Float32Array(sp),3));g.add(new T.Points(q,new T.PointsMaterial({color:'#fff',size:.26})));
  const dt=cvT(64,64,x=>{const q=x.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'#fff');q.addColorStop(.35,'rgba(255,255,255,.95)');q.addColorStop(.5,'rgba(255,255,255,.45)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,64,64);});
  A.fw=[];const N=54;for(let b=0;b<14;b++){const dir=[];for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;dir.push([Math.cos(a)*r,y,Math.sin(a)*r]);}const bg=new T.BufferGeometry();bg.setAttribute('position',new T.BufferAttribute(new Float32Array(N*4*3),3));const m=new T.Points(bg,new T.PointsMaterial({map:dt,color:['#ff5a4d','#ffd23e','#5cf08a','#6cc0ff','#ff8ae0'][b%5],size:.8,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));m.frustumCulled=false;scene.add(m);A.fw.push([m,dir,2.6+R()*1.2]);}
  return A;}
// S:{min, bot:1 bottle on counter, sign:[x,y,z,rz]|1|0, fw}
export function stepPueblo(A,t,S){A.blink.forEach(([m,c,i])=>m.color.copy(c).multiplyScalar(.6+.4*(Math.sin(t*4+i*1.7)>-.2?1:0)));A.pp.forEach(([m,i])=>{m.rotation.x=Math.sin(t*2.1+i*.7)*.22;});
  const mi=S.min??50;A.mh.rotation.z=-mi/60*Math.PI*2;A.hh.rotation.z=-(11+mi/60)/12*Math.PI*2;A.bot.visible=S.bot!==0;
  const s=S.sign;A.sign.visible=s!==0;if(Array.isArray(s)){A.sign.position.set(s[0],s[1],s[2]);A.sign.rotation.z=s[3];}else{A.sign.position.set(0,.36,1.0);A.sign.rotation.z=.03;}
  A.rip.forEach((m,i)=>{const u=(t*.8+i/3)%1;m.scale.setScalar(.5+u);});
  A.drop.forEach((m,i)=>{const a=(i%12)*.5236,u=(t*1.15+Math.floor(i/12)/6+(i%12)*.07)%1;m.position.set(Math.cos(a)*(.8+u*.75),2.15+u*.5-u*u*2.1,-.9+Math.sin(a)*(.8+u*.75));m.scale.set(1,1+u,1);});
  A.fw.forEach(([m,dir,R],b)=>{const f=S.fw&&S.fw[b];const u=f?t-f[0]:-1;m.visible=u>0&&u<2;if(!m.visible)return;const p=m.geometry.attributes.position,rr=R*(f[4]||1);let j=0;for(let q=0;q<4;q++){const v=Math.max(0,u-q*.05),e=rr*(1-Math.exp(-v*3.2));for(const d of dir)p.setXYZ(j++,f[1]+d[0]*e,f[2]+d[1]*e-.45*v*v,f[3]+d[2]*e*.5);}p.needsUpdate=true;m.material.opacity=u<1.2?1:Math.max(0,1-(u-1.2)/.8);});}
