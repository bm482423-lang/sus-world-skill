// Weather and impact effects in the look of the channel (flat colour, ink outline).
// Every one depends only on t, so any frame can be drawn alone. Create once in the set, call from acts(t) with if(!DRY).
import * as T from 'three';
import {smooth,mat,outMat,INKC} from './world.js';
const h=(i,k=0)=>{const s=Math.sin(i*127.1+k*311.7+1.3)*43758.5453;return s-Math.floor(s);},cl=x=>Math.min(1,Math.max(0,x)),O=new T.Object3D();
// n copies of a geometry; w = ink outline (0 = none)
function inst(par,g,m,n,w=0){
  const a=new T.InstancedMesh(g,m,n),all=[a];
  if(w){const b=new T.InstancedMesh(g,outMat(w),n);b.instanceMatrix=a.instanceMatrix;all.push(b);}
  for(const q of all){q.frustumCulled=false;q.visible=false;par.add(q);}
  return{a,
    set(i,x,y,z,sx,sy=sx,sz=sx,rx=0,ry=0,rz=0){O.position.set(x,y,z);O.rotation.set(rx,ry,rz);O.scale.set(sx,sy,sz);O.updateMatrix();a.setMatrixAt(i,O.matrix);},
    up(){a.instanceMatrix.needsUpdate=true;},
    show(v){for(const q of all)q.visible=v;}};}

// Rain with splashes. step(t,x,z,k,cam): centre of the rain, strength 0..1, and the camera: drops closer than 2.6 to it are hidden (they look like wide white bars)
export function lluvia(par,{n=520,w=13,d=13,top=9,splash=90}={}){
  const r=inst(par,new T.BoxGeometry(.022,.75,.022),new T.MeshBasicMaterial({color:'#d3ecff',transparent:true,opacity:.62,depthWrite:false}),n);
  const s=inst(par,new T.RingGeometry(.8,1,20).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#e8f6ff',transparent:true,opacity:.75,depthWrite:false}),splash);
  const g=inst(par,new T.IcosahedronGeometry(1,1),new T.MeshBasicMaterial({color:'#f2fbff'}),splash*3);
  return(t,x0=0,z0=-1,k=1,cam)=>{
    const C=cam&&cam.position;
    for(const q of[r,s,g])q.show(k>0);if(!(k>0))return;const L=top+1;
    for(let i=0;i<n;i++){const v=15+h(i,3)*5,y=top-(h(i,2)*L+t*v)%L;const X=x0+(h(i)-.5)*w-y*.13,Z=z0+(h(i,1)-.5)*d,c=C&&Math.hypot(X-C.x,y-C.y,Z-C.z)<2.6;r.set(i,X,y,Z,i<n*k&&!c?1:0,1,1,0,0,-.13);}
    for(let i=0;i<splash;i++){
      const c=t*2.4+h(i,4),j=Math.floor(c),u=c-j,x=x0+(h(i+j*97,5)-.5)*w,z=z0+(h(i+j*97,6)-.5)*d,on=i<splash*k,R=on&&u<.75?.04+u*.2:0;
      s.set(i,x,.05,z,R,1,R*.8);
      for(let q=0;q<3;q++){const a=q*2.1+i,e=u*.24;g.set(i*3+q,x+Math.cos(a)*e,.05+Math.sin(cl(u*1.6)*Math.PI)*.17,z+Math.sin(a)*e,on&&u<.62?.022:0);}}
    r.up();s.up();g.up();};}

// Snow. step(t,x,z,k)
export function nieve(par,{n=420,w=13,d=13,top=8}={}){
  const r=inst(par,new T.IcosahedronGeometry(1,1),new T.MeshBasicMaterial({color:'#fff'}),n);
  return(t,x0=0,z0=-1,k=1)=>{
    r.show(k>0);if(!(k>0))return;
    for(let i=0;i<n;i++){const v=.8+h(i,3)*.8,u=(h(i,2)*top+t*v)%top;r.set(i,x0+(h(i)-.5)*w+Math.sin(t*1.3+i)*.22,top-u,z0+(h(i,1)-.5)*d,i<n*k?.025+h(i,7)*.035:0);}
    r.up();};}

// Smoke column. step(t,x,y,z,{k strength, h height, s puff size, wind, v speed})
export function humo(par,{n=15,dark='#4a4462',light='#7d7796',w=.03}={}){
  const r=inst(par,smooth(new T.IcosahedronGeometry(1,3)),new T.MeshBasicMaterial({color:'#fff'}),n,w),c0=new T.Color(dark),c1=new T.Color(light),c=new T.Color();
  return(t,x,y,z,o={})=>{
    const k=o.k??1,H=o.h??4.6,S=o.s??.4,W=o.wind??.5;r.show(k>0);if(!(k>0))return;
    for(let i=0;i<n;i++){
      const q=t*(o.v??.3)+i/n,j=Math.floor(q),u=q-j,a=h(i+j*31)*6.28,e=.12+u*.6;
      r.set(i,x+Math.cos(a)*e+W*u*u*1.6+Math.sin(t*1.7+i)*.05,y+u*H,z+Math.sin(a)*e*.6,k*S*(.25+1.1*Math.sqrt(u))*(1-Math.pow(u,4))*(.7+.6*h(i,8)));
      r.a.setColorAt(i,c.copy(c0).lerp(c1,u));}
    r.a.instanceColor.needsUpdate=true;r.up();};}

// Sparks over a fire. step(t,x,y,z,k)
export function chispas(par,{n=60,c='#ffc04a'}={}){
  const r=inst(par,new T.OctahedronGeometry(1,0),new T.MeshBasicMaterial({color:c}),n);
  return(t,x,y,z,k=1)=>{
    r.show(k>0);if(!(k>0))return;
    for(let i=0;i<n;i++){const u=(t*(.35+h(i)*.4)+h(i,1))%1,a=h(i,2)*6.28+u*3;r.set(i,x+Math.cos(a)*(.15+u*.9),y+u*4,z+Math.sin(a)*.4,i<n*k?(1-u)*.045:0);}
    r.up();};}

// Poof: cloud and flying bits when something appears, vanishes or lands. step(u,x,y,z,s): u = seconds since the hit (lasts 1.15)
export function puf(par,{n=34,m=22,c='#efe3cf',c2='#ffd23e'}={}){
  const r=inst(par,smooth(new T.IcosahedronGeometry(1,3)),mat(c,.12),n,.034),b=inst(par,smooth(new T.OctahedronGeometry(1,0)),mat(c2,.5),m,.022);
  return(u,x,y,z,s=1)=>{
    const on=u>=0&&u<1.15;r.show(on);b.show(on);if(!on)return;const e=1-Math.exp(-u*7),E=1-Math.exp(-u*3.4),f2=1-cl((u-.5)/.6);
    for(let i=0;i<n;i++){
      const a=i*2.39996,v=(i+.5)/n*1.15-.15,q=Math.sqrt(Math.max(0,1-v*v)),R=s*(1+.35*h(i))*e,life=.55+h(i,2)*.5,f=u<life*.45?1:Math.max(0,1-(u-life*.45)/(life*.6));
      r.set(i,x+Math.cos(a)*q*R*1.15,y+Math.max(0,v)*R+u*.35,z+Math.sin(a)*q*R*.7,s*(.26+.2*h(i,1))*Math.min(1,u*14+.2)*f);}
    for(let i=0;i<m;i++){const a=i/m*6.283+h(i,4)*.3,v=s*(1.9+1.5*h(i,3));b.set(i,x+Math.cos(a)*v*E*.75,y+.4+Math.abs(Math.sin(a+.4))*v*E*.8-u*u*1.2,z+.5+h(i,6)*.6,.085*f2*s,.13*f2*s,.05*s,0,0,u*9+i);}
    r.up();b.up();};}

// Lightning. step(t,[times],x,y,z) draws the bolts and returns the light 0..1 to add in env(t): sun.intensity+=f*3
export function rayo(par){
  const L=[];
  for(let k=0;k<3;k++){
    const P=[];let x=0;for(let i=0;i<=7;i++){P.push([x,-i*1.15]);x+=(h(i,20+k)-.5)*1.9+(i%2?.35:-.35);}
    const sh=w=>{const s=new T.Shape(),q=i=>w*(1-i/7.6);P.forEach(([a,b],i)=>i?s.lineTo(a-q(i),b):s.moveTo(a-q(i),b));for(let i=7;i>=0;i--)s.lineTo(P[i][0]+q(i),P[i][1]);return new T.ShapeGeometry(s);};
    const G=new T.Group();[[.58,INKC],[.42,'#ffe04a'],[.2,'#fffbe0']].forEach(([w,c],i)=>{const m=new T.Mesh(sh(w),new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));m.position.z=i*.02;G.add(m);});
    G.visible=false;par.add(G);L.push(G);}
  return(t,hits,x=0,y=12.4,z=-12.5)=>{
    let f=0;L.forEach((G,k)=>{const u=t-(hits[k]??1e9),off=u>.09&&u<.14;G.visible=u>=0&&u<.3&&!off;G.position.set(x+[-1.6,1.9,.2][k],y,z);if(u>=0&&u<.6)f=Math.max(f,Math.exp(-u*6)*(off?.3:1));});
    return f;};}
