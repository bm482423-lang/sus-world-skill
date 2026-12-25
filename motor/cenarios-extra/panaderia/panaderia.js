// Street in front of a bakery at dusk on Reyes eve: long table (z 0..1.3, top y .62), four chairs, rosca that can be eaten piece by piece, chalk marks of "the other side"
import * as T from 'three';
import {box,cyl,sph,tor,mk,mat,sign,rnd,geo,COL,lights,smooth} from './world.js';
export const SEATS=[-1.45,-.5,.45,1.4],TOP=.62;
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;};
const star=(n,a,b,d)=>{const s=new T.Shape();for(let i=0;i<n*2;i++){const q=i*Math.PI/n+Math.PI/2,r=i%2?b:a;s[i?'lineTo':'moveTo'](Math.cos(q)*r,Math.sin(q)*r);}return smooth(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}));};
export const CHERRY=[2,5,8,11,14,17],NB=20;
export function panSet(scene){const g=new T.Group();scene.add(g);const R=rnd(53),A={g,blink:[],pp:[],stars:[]};
  mk(g,new T.PlaneGeometry(90,50),'#c98f86',0,-.06,-4,{r:[-Math.PI/2,0,0],w:0,cast:false});
  const tm=['#dba79a','#d39b90','#e3b3a4'].map(c=>mat(c));for(let i=-11;i<=11;i++)for(let j=0;j<8;j++){const m=new T.Mesh(geo('tile',()=>new T.BoxGeometry(.94,.05,.94)),tm[Math.floor(R()*3)]);m.position.set(i+(j%2)*.5,-.03,-2.3+j);m.receiveShadow=true;g.add(m);}
  // bakery
  const b=new T.Group();b.position.set(0,0,-3.4);g.add(b);box(b,7.4,4.6,1.4,'#ff9db0',0,2.3,-.3);box(b,7.46,.7,1.46,'#fff3df',0,.35,-.3,{w:.015});box(b,7.8,.34,1.8,'#fff3df',0,4.72,-.25);
  box(b,1.5,2.7,.12,'#fff3df',-1.9,1.35,.42);box(b,1.24,2.5,.14,'#2a8f7f',-1.9,1.25,.43,{w:.015});box(b,.9,1.3,.16,'#ffe39a',-1.9,1.7,.44,{w:.012,e:.6});sph(b,.07,'#ffd23e',-1.42,1.15,.56,{w:.012});
  box(b,3.3,1.95,.12,'#fff3df',1.35,1.95,.42);box(b,3.04,1.7,.14,'#ffd98a',1.35,1.95,.43,{w:.012,e:.65});for(const y of[1.28,2.02]){box(b,3.0,.07,.3,'#a8683a',1.35,y,.56,{w:.012});for(let i=0;i<8;i++){const x=.1+i*.36,c=['#d98a3a','#f3b7c8','#fff0d2','#c9782c'][Math.floor(R()*4)];(i%3===1?tor(b,.12,.055,c,x,y+.17,.58,{w:.012}):sph(b,.15,c,x,y+.14,.58,{s:[1.05,.75,.8],w:.012}));}}
  for(let i=0;i<16;i++)box(b,.47,.1,1.2,i%2?'#fff':'#e2304a',-3.52+i*.47,3.18,.85,{r:[.36,0,0],w:.018});
  A.sign=sign(b,'PANADERÍA LA ESTRELLA',5.6,.72,'#8f2230','#fff6da',0,3.98,.46,{border:'#ffd23e'});mk(b,star(5,.85,.38,.16),new T.MeshBasicMaterial({color:'#ffd83a'}),0,5.75,-.2);
  // neighbours
  const house=(x,w,h,c)=>{const q=new T.Group();q.position.set(x,0,-3.9);g.add(q);box(q,w,h,1.6,c,0,h/2,0);box(q,w+.3,.26,1.9,'#fff3df',0,h+.1,0);for(const X of[-w*.24,w*.24])for(const y of[1.5,3.1]){if(y>h-.9)continue;box(q,.95,1.15,.1,'#fff3df',X,y,.82,{w:.016});box(q,.72,.92,.12,'#ffd873',X,y,.82,{w:0,e:.7});box(q,.05,.92,.14,'#a8683a',X,y,.83,{w:0});}};
  house(-5.9,4.2,4.2,'#3fb0c4');house(5.9,4.2,4.9,'#f5b83d');house(-10.2,4.2,5.2,'#9b6bd0');house(10.2,4.2,3.9,'#58b368');
  // paper flags, bulbs, star piñatas
  const flags=(a,c,n,sag)=>{for(let i=0;i<n;i++){const u=(i+.5)/n,s=new T.Shape(),w=.25;s.moveTo(-w,0);s.lineTo(w,0);s.lineTo(w,-.38);for(let j=0;j<4;j++){s.lineTo(w-(j+.5)*w/2,-.5);s.lineTo(w-(j+1)*w/2,-.38);}s.closePath();const h=new T.Path();h.absarc(0,-.19,.085,0,7);s.holes.push(h);const m=new T.Mesh(new T.ShapeGeometry(s),new T.MeshBasicMaterial({color:COL[i%5],side:T.DoubleSide}));m.position.set(a[0]+(c[0]-a[0])*u,a[1]+(c[1]-a[1])*u-Math.sin(u*Math.PI)*sag,a[2]);g.add(m);A.pp.push([m,i]);}};
  flags([-7,4.15,-1.6],[0,4.35,-1.6],13,.55);flags([0,4.35,-1.6],[7,4.15,-1.6],13,.55);A.blink.push(...lights(g,[-7,3.75,-1.9],[0,3.95,-1.9],18,.5,['#ffe28a']),...lights(g,[0,3.95,-1.9],[7,3.75,-1.9],18,.5,['#ffe28a']));
  for(const[x,y,c]of[[-3.1,2.95,'#ff5a8a'],[3.3,2.9,'#4aa8ff']]){const p=new T.Group();p.position.set(x,y,-1.2);g.add(p);mk(p,star(7,.62,.3,.18),c,0,0,0);mk(p,star(7,.3,.15,.05),'#ffd23e',0,0,.2,{w:.012});cyl(p,.012,.012,1.4,'#2b1d1a',0,1.3,.1,{w:0});A.stars.push(p);}
  for(const x of[-4.4,4.4]){cyl(g,.34,.26,.6,'#2a8f7f',x,.3,-1.6);sph(g,.5,'#3f9a4a',x,.95,-1.6);for(let i=0;i<7;i++)sph(g,.1,'#ff3f5a',x-.3+(i%4)*.2,.8+(i%3)*.22,-1.16,{w:.012});}
  // table and chairs
  const m=A.mesa=new T.Group();g.add(m);box(m,4.5,.1,1.36,'#fff8ea',0,TOP-.05,.65);box(m,4.46,.42,.04,'#e2304a',0,TOP-.3,1.32,{w:.016});for(let i=0;i<18;i++)cyl(m,.125,.125,.05,'#fff8ea',-2.12+i*.25,TOP-.12,1.335,{r:[Math.PI/2,0,0],n:18,w:.012});for(const x of[-2.0,2.0])for(const z of[.12,1.18])box(m,.12,TOP-.1,.12,'#a8683a',x,(TOP-.1)/2,z);
  A.ch=SEATS.map((x,i)=>{const c=new T.Group();c.position.set(x,.2,-.82);m.add(c);const k=['#2a8f7f','#3f7fe0','#58b368','#ff8ac0'][i];for(const q of[-.33,.33]){box(c,.08,1.5,.08,k,q,.75,0);box(c,.08,.45,.08,k,q,.22,.5);}for(const y of[.85,1.12,1.38])box(c,.68,.14,.06,k,0,y,0);box(c,.76,.08,.62,'#fff3df',0,.47,.26);return c;});
  // plates + mugs
  for(const x of SEATS){cyl(m,.2,.15,.035,'#fff',x+(x<0?-.08:.12),TOP+.02,.16,{n:26,w:.014});}for(const x of[-1.72,1.78]){cyl(m,.11,.09,.24,'#3f7fe0',x,TOP+.12,.55,{w:.016});cyl(m,.09,.09,.01,'#5b3018',x,TOP+.245,.55,{w:0});}
  // rosca on a tilted board
  const r=A.rosca=new T.Group();r.scale.setScalar(.62);r.position.set(0,TOP+.19,.82);r.rotation.x=.34;m.add(r);const bd=cyl(r,1,1,.06,'#fff',0,-.15,0,{n:44,s:[1.14,1,.8]});cyl(m,.2,.28,.12,'#fff',0,TOP+.05,.82,{n:24});
  A.balls=[];A.crumb=[];for(let i=0;i<NB;i++){const a=i/NB*Math.PI*2,x=Math.cos(a)*.78,z=Math.sin(a)*.47,o=new T.Group();o.position.set(x,.03,z);r.add(o);const tg=Math.atan2(Math.cos(a)*.47,-Math.sin(a)*.78);o.rotation.y=-tg;
    const e=mk(o,geo('bun',()=>new T.IcosahedronGeometry(.185,3)),i%2?'#d9873a':'#e2964a',0,0,0,{s:[1,.82,1.05]});box(o,.06,.03,.3,'#fff6e4',0,.15,0,{w:0,r:[0,.5,0]});
    if(!CHERRY.includes(i))for(const q of[-.06,.06])box(o,.05,.04,.2,i%3===0?'#46b85a':i%3===1?'#ff9d2e':'#7a4fc0',q,.155,.02,{w:.01,r:[0,.25,0]});
    A.balls.push({o,x,z});for(const q of[-1,1]){const am=a+q*Math.PI/NB,cr=mk(r,geo('miga',()=>new T.IcosahedronGeometry(.12,2)),'#fff0c8',Math.cos(am)*.78,.02,Math.sin(am)*.47,{w:.012});cr.visible=false;(A.balls[i].cut??=[]).push(cr);}}
  A.cher=CHERRY.map(i=>{const q=A.balls[i],o=new T.Group();o.position.set(q.x,.22,q.z);r.add(o);sph(o,.092,'#f01838',0,0,0,{w:.018});const s=sph(o,.024,'#fff',-.03,.05,.06,{w:0});return o;});A.hole=CHERRY.map(i=>{const q=A.balls[i];const h=cyl(r,.075,.075,.012,'#a35a1e',q.x,.185,q.z,{n:18,w:0});h.visible=false;return h;});
  for(let i=0;i<40;i++){const c=sph(g,.035,i%3?'#e2964a':'#fff0c8',0,-5,0,{w:.01});A.crumb.push(c);}
  // the other side: chalk everywhere
  const ch=A.gh=new T.Group();g.add(ch);const chalk=(w,h,x,y,z,ry,f)=>{const p=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:cv(1024,Math.round(1024*h/w),f),transparent:true,depthWrite:false}));p.position.set(x,y,z);if(ry)p.rotation.x=ry;ch.add(p);};
  const tally=(c,x,y,s,n)=>{c.lineWidth=s*.14;for(let k=0;k<n;k++){const X=x+k*s*1.5;for(let j=0;j<4;j++){c.beginPath();c.moveTo(X+j*s*.25,y+R()*6);c.lineTo(X+j*s*.25+R()*6-3,y+s);c.stroke();}c.beginPath();c.moveTo(X-s*.15,y+s*.8);c.lineTo(X+s*.95,y+s*.2);c.stroke();}};
  chalk(7.2,3.1,0,1.7,-2.79,0,c=>{c.strokeStyle=c.fillStyle='rgba(225,250,255,.95)';c.lineCap='round';for(let r=0;r<8;r++)tally(c,24+(r%2)*14,14+r*54,38,17);});
  chalk(9,3.4,0,.02,3.2,-Math.PI/2,c=>{c.fillStyle='rgba(225,250,255,.95)';c.font='150px Marker';c.textAlign='center';c.fillText('¡AQUÍ ESTOY!',512,190);c.font='90px Marker';c.fillText('¿ME VEN?',512,330);});
  A.dust=[];for(let i=0;i<70;i++){const d=new T.Mesh(geo('dust',()=>new T.IcosahedronGeometry(.022,0)),new T.MeshBasicMaterial({color:'#c8f4ff'}));d.userData=[(R()-.5)*7,R()*3.6,-1.5+R()*4,R()*6];ch.add(d);A.dust.push(d);}
  A.moon=mk(g,new T.CircleGeometry(2.2,40),new T.MeshBasicMaterial({color:'#fff3c8'}),7,13,-40,{w:0,cast:false});const sp=[];for(let i=0;i<160;i++)sp.push((R()-.5)*90,9+R()*30,-45);const q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(new Float32Array(sp),3));g.add(new T.Points(q,new T.PointsMaterial({color:'#fff',size:.16})));
  // confetti
  A.conf=[];for(let i=0;i<90;i++){const m=new T.Mesh(geo('conf',()=>new T.PlaneGeometry(.09,.06)),new T.MeshBasicMaterial({color:COL[i%5],side:T.DoubleSide}));m.userData=[(R()-.5)*5.2,R()*4,-.9+R()*2.6,R()*6];g.add(m);A.conf.push(m);}
  return A;}
// S:{gh, mesa:0 hides table, bites:[[ball,t0]], ch:[t0 per cherry], to:[x,y,z] where the eater's mouth is, conf, fresh}
const V=new T.Vector3();
export function stepPan(A,t,S){A.blink.forEach(([m,c,i])=>m.color.copy(c).multiplyScalar((S.gh?.35:1)*(.72+.28*(Math.sin(t*4+i*1.7)>-.2?1:0))));A.pp.forEach(([m,i])=>{m.rotation.x=Math.sin(t*2.1+i*.7)*.22;});A.stars.forEach((p,i)=>{p.rotation.z=Math.sin(t*1.4+i)*.08;p.rotation.y=Math.sin(t*.9+i*2)*.35;});
  A.gh.visible=!!S.gh;A.mesa.visible=S.mesa!==0;A.dust.forEach(d=>{const u=d.userData;d.position.set(u[0]+Math.sin(t*.7+u[3])*.2,(u[1]+t*.16)%3.6,u[2]);});
  A.conf.forEach(d=>{const u=d.userData;d.visible=!!S.conf;if(S.conf){d.position.set(u[0]+Math.sin(t*2+u[3])*.15,4-((u[1]+(t-S.conf)*1.1)%4),u[2]);d.rotation.set(t*3+u[3],t*2+u[3],0);}});
  A.rosca.updateMatrixWorld();const to=S.to||[1.3,1.3,-.1];let ci=0;A.crumb.forEach(c=>c.visible=false);
  const crumbs=(x,y,z,t0,n)=>{const u=t-t0;if(u<0||u>.8){ci+=n;return;}for(let k=0;k<n;k++){const c=A.crumb[ci++%40],a=k*2.4,v=.5+(k%3)*.25;c.visible=true;c.position.set(x+Math.cos(a)*v*u,Math.max(.05,y+(.6+(k%2)*.5)*u-2.6*u*u),z+.12+Math.sin(a)*v*u*.6);}};
  const fly=(o,h,x,y,z,t0,big)=>{const u=(t-t0)/.34;o.visible=true;o.scale.setScalar(1);o.position.set(x,y,z);if(u<=0)return;V.set(...to);A.rosca.worldToLocal(V);const k=Math.min(1,u),e=k*k*(3-2*k);o.position.set(x+(V.x-x)*e,y+(V.y-y)*e+Math.sin(k*Math.PI)*.22,z+(V.z-z)*e);if(big){const q=t-t0-.34;o.scale.setScalar(q<0?1:q<.16?.68:.36);if(q>.32)o.visible=false;}else if(u>1.25)o.visible=false;};
  A.balls.forEach((b,i)=>{const s=(S.bites||[]).find(q=>q[0]===i);b.cut.forEach(c=>c.visible=!!s&&t>s[1]);if(!s){b.o.visible=true;b.o.scale.setScalar(1);b.o.position.set(b.x,.03,b.z);return;}fly(b.o,0,b.x,.03,b.z,s[1],1);crumbs(to[0],to[1],to[2],s[1]+.34,5);crumbs(to[0],to[1],to[2],s[1]+.5,5);});
  A.cher.forEach((c,i)=>{const q=A.balls[CHERRY[i]],t0=(S.ch&&S.ch[i])??1e9;fly(c,0,q.x,.22,q.z,t0,0);A.hole[i].visible=t>t0&&!(S.bites||[]).some(b=>b[0]===CHERRY[i]&&t>b[1]);});}
