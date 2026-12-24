// Vecindad courtyard on New Year's Eve. Group stands at z=0 facing +z, the photographer at z=7.2, a line of old photos hangs behind the photographer (z=9.4)
import * as T from 'three';
import {box,cyl,sph,tor,mk,mat,sign,rnd,building,geo,COL,lights} from './world.js';
const cvT=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;};
export function patioSet(scene){const g=new T.Group();scene.add(g);const R=rnd(53),A={g,blink:[]};
  // floor: two tone tiles
  box(g,17,.2,21,'#c9743f',0,-.14,3.6,{w:0,cast:false});const tm=[mat('#f0c987'),mat('#dd9a5c'),mat('#eab971')],tg=new T.BoxGeometry(.96,.03,.96);
  for(let i=-8;i<=8;i++)for(let j=-6;j<14;j++){const t=new T.Mesh(tg,(i+j)%2?tm[1]:tm[R()>.6?2:0]);t.position.set(i,-.02,j);t.receiveShadow=true;g.add(t);}
  const pot=(x,z,s=1,c='#c65f3a')=>{cyl(g,.26*s,.18*s,.4*s,c,x,.2*s,z);sph(g,.36*s,'#3f9a34',x,.66*s,z);sph(g,.22*s,'#5cbd42',x+.24*s,.55*s,z+.1);for(let i=0;i<4;i++)sph(g,.07*s,['#ff4b6e','#ffd23e','#ff7ad1','#fff'][i],x-.25*s+i*.17*s,(.8+(i%2)*.16)*s,z+.3*s,{w:.012});};
  // a wall with doors below, balcony and windows above. dir: 1 faces +z, -1 faces -z
  const wall=(z,dir,c1,c2,trim)=>{const w=new T.Group();w.position.z=z;w.rotation.y=dir>0?0:Math.PI;g.add(w);
    box(w,17,3.1,.4,c1,0,1.55,0);box(w,17,3,.4,c2,0,4.7,0);box(w,17,.5,.44,trim,0,.25,.01,{w:.015});box(w,17.2,.22,1.3,'#fff1d0',0,3.15,.5);box(w,17.3,.3,.8,'#b4583f',0,6.3,.1);
    for(let i=0;i<34;i++)cyl(w,.03,.03,.7,'#30364f',-8.25+i*.5,3.6,1.08,{w:.01,n:6});box(w,17,.07,.09,'#30364f',0,3.96,1.08,{w:.012});
    const D=['#1f6f8c','#7d1f2e','#2f7d4f','#8a4f9c'];for(let i=0;i<4;i++){const x=-6.3+i*4.2;box(w,1.36,2.35,.12,'#fff1d0',x,1.17,.18,{w:.015});box(w,1.1,2.2,.14,D[i],x,1.1,.21);box(w,.8,.7,.16,'#ffd873',x,1.6,.22,{e:.6,w:.012});sph(w,.055,'#ffd23e',x+.4,1.05,.32,{w:.01});
      for(const q of[-1.05,1.05]){if(Math.abs(x+q*1.95)>8)continue;}
      box(w,1.3,1.5,.1,'#fff1d0',x,4.75,.2,{w:.015});box(w,1.05,1.26,.12,R()>.3?'#ffd873':'#2d3c66',x,4.75,.22,{w:0,e:.6});box(w,.06,1.26,.14,'#fff1d0',x,4.75,.23,{w:0});box(w,1.05,.06,.14,'#fff1d0',x,4.75,.23,{w:0});}
    for(let i=0;i<3;i++){const x=-4.2+i*4.2;box(w,1.0,.95,.12,'#fff1d0',x,1.85,.18,{w:.014});box(w,.8,.75,.14,'#ffd873',x,1.85,.2,{w:0,e:.65});box(w,.05,.75,.16,'#fff1d0',x,1.85,.21,{w:0});box(w,1.1,.2,.26,'#c65f3a',x,1.3,.3,{w:.014});for(let k=0;k<4;k++)sph(w,.12,k%2?'#ff4b6e':'#4fae3a',x-.36+k*.24,1.47,.32,{w:.012});}
    return w;};
  wall(-5.4,1,'#e8604a','#f4b23e','#2a8a86');wall(13.2,-1,'#2a9d8f','#f08a5a','#f4d35e');
  for(const s of[-1,1]){box(g,.4,6.2,19,s>0?'#f4b23e':'#2f8fb0',s*8.3,3.1,3.9);box(g,.44,.5,19,'#2a8a86',s*8.28,.25,3.9,{w:.015});for(let i=0;i<4;i++){const z=-2.6+i*4.2;box(g,.12,2.2,1.1,['#7d1f2e','#2f7d4f'][i%2],s*8.06,1.1,z);box(g,.14,1,1,'#ffd873',s*8.06,4.5,z,{e:.6});}}
  // skyline
  for(let i=0;i<7;i++){building(g,-17+i*5.6,-13,5,7.6+R()*2.4,['#5b5fae','#8a4f9c','#3f6f9e','#a4566f'][i%4],0,R,1);building(g,-17+i*5.6,21,5,7.4+R()*2,['#7a5ab0','#4f6fb0','#a4566f'][i%3],Math.PI,R,1);}
  // fountain, table with dinner, pots
  const f=new T.Group();f.position.set(5.2,0,.4);g.add(f);cyl(f,1.25,1.35,.5,'#e9d3a8',0,.25,0,{n:28});cyl(f,1.08,1.08,.06,'#4cc3e8',0,.5,0,{n:28,w:0});cyl(f,.16,.24,1.1,'#e9d3a8',0,.9,0);cyl(f,.62,.2,.24,'#e9d3a8',0,1.45,0,{n:24});cyl(f,.5,.5,.05,'#8fe0f5',0,1.57,0,{n:24,w:0});sph(f,.13,'#ffd23e',0,1.68,0);
  const b=new T.Group();b.position.set(-5.0,0,.2);b.rotation.y=.35;g.add(b);box(b,2.7,.12,1.1,'#fff',0,.98,0);box(b,2.72,.4,1.12,'#e2141f',0,.76,0,{w:.015});for(const x of[-1.15,1.15])for(const z of[-.4,.4])box(b,.1,.9,.1,'#7a4a24',x,.45,z);
  for(let i=0;i<5;i++){const x=-1+i*.5;if(i%2){cyl(b,.2,.16,.1,'#fff',x,1.09,.1);for(let k=0;k<3;k++)sph(b,.08,COL[(i+k)%5],x-.08+k*.08,1.18,.1,{w:.01});}else{cyl(b,.08,.11,.5,['#1f8a50','#8e44ad','#c0392b'][i/2],x,1.28,-.1,{w:.014});cyl(b,.035,.05,.18,'#ffd23e',x,1.6,-.1,{w:.01});}}
  for(const[x,z,s,c]of[[-3.1,-4.6,1.2],[3.2,-4.6,1.2,'#2f8fb0'],[-7.3,-3.8,1.4],[7.3,-3.9,1.4,'#8a4f9c'],[7.2,4,1.2],[-7.2,4.6,1.3,'#2f8fb0'],[-4.8,12,1.3],[4.9,12,1.3,'#8a4f9c'],[-2.1,12.2,1],[2.1,12.2,1,'#2f8fb0']])pot(x,z,s,c);
  // bulbs and papel picado
  for(const z of[-3.2,2.4,8]){A.blink.push(...lights(g,[-8,5.6,z],[0,4.9,z],16,.5,COL),...lights(g,[0,4.9,z],[8,5.6,z],16,.5,COL));}
  const pp=['#ff4b8e','#ffd23e','#2fc9b0','#ff8a2e','#8e5cff'];pp.forEach((c,i)=>{pp[i]=new T.MeshBasicMaterial({transparent:true,side:T.DoubleSide,map:cvT(128,128,x=>{x.fillStyle=c;x.beginPath();x.moveTo(4,0);x.lineTo(124,0);x.lineTo(124,96);for(let k=0;k<6;k++)x.lineTo(114-k*20,k%2?96:124);x.lineTo(4,96);x.closePath();x.fill();x.globalCompositeOperation='destination-out';for(const[a,b,r]of[[64,46,17],[28,28,9],[100,28,9],[28,68,9],[100,68,9]]){x.beginPath();x.arc(a,b,r,0,7);x.fill();}})});});
  const pg=new T.PlaneGeometry(.62,.62);A.pp=[];for(const z of[-1.6,5.2])for(let i=0;i<21;i++){const k=i/20,m=new T.Mesh(pg,pp[(i+(z>0?2:0))%5]);m.position.set(-7.4+i*.74,4.75-Math.sin(k*Math.PI)*.55,z);g.add(m);A.pp.push(m);}
  // banner with the year (2017..2028)
  for(const x of[-2.35,2.35]){cyl(g,.05,.06,3.5,'#5a3a2a',x,1.75,-3.6);sph(g,.12,'#ffd23e',x,3.55,-3.6);}
  A.year={};for(let y=2017;y<=2028;y++){const s=sign(g,'FELIZ '+y,4.4,.92,y===2028?'#5b1f8c':'#c2183c','#ffe04a',0,2.92,-3.6,{border:'#ffd23e'});s.visible=false;A.year[y]=s;}
  // old photos on a line: textures are filled in later
  A.line=new T.Group();g.add(A.line);A.prints=[];const yL=x=>2.62-.32*Math.cos(x/3.5*1.5708);
  for(let i=0;i<40;i++){const x=-3.6+i*.18;const l=cyl(A.line,.014,.014,.2,'#fff',x,yL(x)+.36,9.4,{r:[0,0,1.5708+(yL(x+.09)-yL(x-.09))/.18],w:.008,n:5});l.castShadow=false;}
  for(const x of[-3.6,3.6]){cyl(g,.05,.06,3.2,'#5a3a2a',x,1.6,9.4);}
  for(let i=0;i<11;i++){const x=-3.2+i*.64,m=new T.Group();m.position.set(x,yL(x)+.36,9.36);A.line.add(m);const p=new T.Mesh(new T.PlaneGeometry(.56,.67),new T.MeshBasicMaterial({color:'#fff'}));p.position.set(0,-.36,-.03);p.rotation.y=Math.PI;m.add(p);const bk=box(m,.56,.67,.02,'#fff',0,-.36,0,{w:.02});bk.castShadow=false;box(m,.06,.16,.06,'#c98a4c',0,0,-.03,{w:.01});m.scale.setScalar(1);A.prints.push([m,p]);}
  // the photographer's shadow, long on the floor. t: Tomi with his cap, m: mum with long hair
  const sil=(who)=>cvT(640,1536,x=>{x.fillStyle='#2a1438';x.strokeStyle='#2a1438';x.lineCap='round';
    x.beginPath();x.moveTo(232,640);x.bezierCurveTo(200,900,220,1300,250,1536);x.lineTo(390,1536);x.bezierCurveTo(420,1300,440,900,408,640);x.closePath();x.fill();x.fillRect(290,500,60,200);
    x.lineWidth=44;for(const s of[-1,1]){x.beginPath();x.moveTo(320+s*80,680);x.quadraticCurveTo(320+s*250,640,320+s*200,500);x.lineTo(320+s*120,400);x.stroke();}
    x.beginPath();x.ellipse(320,390,150,190,0,0,7);x.fill();
    if(who==='t'){x.beginPath();x.moveTo(166,330);x.bezierCurveTo(160,60,480,60,474,330);x.closePath();x.fill();x.beginPath();x.moveTo(170,250);x.bezierCurveTo(60,240,0,300,6,352);x.bezierCurveTo(70,366,300,350,474,330);x.closePath();x.fill();x.beginPath();x.ellipse(320,128,22,20,0,0,7);x.fill();}
    else{x.beginPath();x.moveTo(170,330);x.bezierCurveTo(130,120,510,120,470,330);x.bezierCurveTo(540,520,520,640,500,700);x.lineTo(140,700);x.bezierCurveTo(120,640,100,520,170,330);x.fill();}});
  A.sh={};for(const k of['t','m']){const m=new T.Mesh(new T.PlaneGeometry(2.3,6.8),new T.MeshBasicMaterial({map:sil(k),transparent:true,opacity:.62,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(0,.03,3.95);m.visible=false;m.renderOrder=1;g.add(m);A.sh[k]=m;}
  // moon, stars
  mk(g,new T.CircleGeometry(1.5,40),new T.MeshBasicMaterial({color:'#fff3c8'}),-5.5,13.5,-34,{w:0,cast:false});
  const sp=[];for(let i=0;i<220;i++)sp.push((R()-.5)*60,7+R()*24,i%2?-36:44);const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(new Float32Array(sp),3));g.add(new T.Points(sg,new T.PointsMaterial({color:'#fff',size:.13})));
  // fireworks
  const dt=cvT(64,64,x=>{const q=x.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'#fff');q.addColorStop(.35,'rgba(255,255,255,.95)');q.addColorStop(.5,'rgba(255,255,255,.45)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,64,64);});
  A.fw=[];const N=54;for(let b=0;b<12;b++){const dir=[];for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;dir.push([Math.cos(a)*r,y,Math.sin(a)*r]);}
    const bg=new T.BufferGeometry();bg.setAttribute('position',new T.BufferAttribute(new Float32Array(N*4*3),3));const m=new T.Points(bg,new T.PointsMaterial({map:dt,color:COL[b%5],size:.5,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));m.frustumCulled=false;scene.add(m);A.fw.push([m,dir,1.6+R()*.8]);}
  return A;}
// S:{year, sh:'t'|'m'|'' , prints:n shown, fw:[[t0,x,y,z,k]], swing:0..1}
export function stepPatio(A,t,S){A.blink.forEach(([m,c,i])=>m.color.copy(c).multiplyScalar(.6+.4*(Math.sin(t*4+i*1.7)>-.2?1:0)));
  for(const y in A.year)A.year[y].visible=+y===S.year;for(const k in A.sh)A.sh[k].visible=S.sh===k;
  A.pp.forEach((m,i)=>m.rotation.x=Math.sin(t*2.2+i*.7)*.16);A.prints.forEach(([m],i)=>{m.visible=i<S.prints;m.rotation.z=Math.sin(t*1.9+i*.9)*.05*(1+(S.swing||0)*3);});
  A.line.visible=S.line!==false;A.fw.forEach(([m,dir,R],b)=>{const f=S.fw&&S.fw[b];const u=f?t-f[0]:-1;m.visible=u>0&&u<1.9;if(!m.visible)return;const p=m.geometry.attributes.position,rr=R*(f[4]||1);let j=0;for(let q=0;q<4;q++){const v=Math.max(0,u-q*.05),e=rr*(1-Math.exp(-v*3.2));for(const d of dir)p.setXYZ(j++,f[1]+d[0]*e,f[2]+d[1]*e-.45*v*v,f[3]+d[2]*e*.5);}p.needsUpdate=true;m.material.opacity=u<1.1?1:Math.max(0,1-(u-1.1)/.8);});}
