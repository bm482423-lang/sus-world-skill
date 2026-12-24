import * as T from 'three';
import {box,cyl,sph,tor,mk,mat,sign,rnd,building,tree,smooth,geo,COL,INKC} from './world.js';
const decal=(g,w,h,pw,ph,draw,pos,rot)=>{const c=document.createElement('canvas');c.width=pw;c.height=ph;draw(c.getContext('2d'),pw,ph);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.position.set(...pos);m.rotation.set(...rot);g.add(m);return m;};
export function clockPlaza(scene){const g=new T.Group();scene.add(g);const R=rnd(41),A={g};
  mk(g,new T.CylinderGeometry(42,42,.2,48),'#e8d2a6',0,-.12,0,{w:0,cast:false});
  const tm=[mat('#e2c48e'),mat('#ecd3a4'),mat('#d9b880')],tg=new T.BoxGeometry(1.32,.05,1.32);
  for(let i=-8;i<=8;i++)for(let j=-5;j<=8;j++){if(R()<.1)continue;const t=new T.Mesh(tg,tm[Math.floor(R()*3)]);t.position.set(i*1.4,-.005,j*1.4-.6);t.receiveShadow=true;g.add(t);}
  // ---- tower
  const st='#d98a5b',st2='#c4744a',tr='#fff1d8',Z=-6;
  box(g,3.9,.5,3.9,'#b9a48a',0,.25,Z);box(g,3.3,9.2,3.3,st,0,4.6,Z);
  for(let j=0;j<12;j++)for(const s of[-1,1])box(g,.5,.36,.12,j%2?st2:tr,s*(1.42-(j%2)*.08),.9+j*.7,Z+1.64,{w:.014,cast:false});
  box(g,3.8,.36,3.8,tr,0,9.3,Z);for(const x of[-1.35,1.35])for(const z of[-1.35,1.35])box(g,.5,2.7,.5,st,x,10.8,Z+z);
  box(g,3.9,.36,3.9,tr,0,12.2,Z);box(g,2.3,2.4,.1,'#5a3a4a',0,10.75,Z-1.3,{w:0});
  mk(g,geo('roof',()=>new T.ConeGeometry(2.9,2.6,4)),'#b5423c',0,13.6,Z,{r:[0,Math.PI/4,0]});sph(g,.2,'#ffd23e',0,15,Z);
  // broken beam + snapped rope: the bell is gone
  box(g,1.25,.22,.24,'#7a4a24',-.78,11.75,Z+1.1,{r:[0,0,-.12]});box(g,.95,.22,.24,'#7a4a24',.95,11.7,Z+1.1,{r:[0,0,.32]});
  cyl(g,.05,.05,.8,'#e8c56a',-.3,11.2,Z+1.1,{r:[0,0,.16],w:.018});for(let i=0;i<4;i++)cyl(g,.012,.03,.26,'#e8c56a',-.33+i*.035,10.72,Z+1.12,{r:[0,0,-.4+i*.26],w:.01});
  // clock
  const F=new T.Group();F.position.set(0,7.55,Z+1.72);g.add(F);
  cyl(F,1.32,1.32,.2,'#ffd23e',0,0,0,{r:[Math.PI/2,0,0],n:40});cyl(F,1.12,1.12,.24,'#fffaf0',0,0,.02,{r:[Math.PI/2,0,0],n:40,w:.018});
  for(let i=0;i<12;i++){const a=i/12*6.283;box(F,i%3?.06:.1,i%3?.16:.26,.05,'#2b1d1a',Math.sin(a)*.93,Math.cos(a)*.93,.17,{r:[0,0,-a],w:0});}
  const hand=(l,w)=>{const p=new T.Group();p.position.z=.2;F.add(p);box(p,w,l,.05,'#2b1d1a',0,l/2-.1,0,{w:0});return p;};
  A.hh=hand(.68,.13);A.mh=hand(.95,.09);A.sh=hand(1.0,.035);A.sh.children[0].material=mat('#e2141f');sph(F,.1,'#e2141f',0,0,.24,{w:.015});
  // tally marks: 40 years
  A.tally=decal(g,2.0,1.5,1024,768,(x)=>{x.strokeStyle='#fff4dc';x.lineCap='round';const q=rnd(8);for(let k=0;k<8;k++){const X=70+(k%4)*240,Y=70+Math.floor(k/4)*350;for(const[lw,c]of[[30,'#5a2c1c'],[15,'#fff0d2']]){const qq=rnd(20+k);x.strokeStyle=c;x.lineWidth=lw;for(let i=0;i<4;i++){x.beginPath();x.moveTo(X+i*42+qq()*8,Y+qq()*18);x.lineTo(X+i*42-6+qq()*12,Y+240+qq()*22);x.stroke();}x.beginPath();x.moveTo(X-26,Y+190+qq()*20);x.lineTo(X+156,Y+44+qq()*20);x.stroke();}}},[-.35,1.75,Z+1.665],[0,0,0]);
  // lever
  const L=new T.Group();L.position.set(1.05,0,-3.75);g.add(L);A.lev=L;box(L,.85,.9,.6,'#6f7684',0,.45,0);box(L,.95,.14,.7,'#3a4163',0,.95,0);
  tor(L,.24,.07,'#ffd23e',-.02,.48,.33,{});for(let i=0;i<8;i++){const a=i*.785;box(L,.1,.1,.1,'#ffd23e',-.02+Math.cos(a)*.33,.48+Math.sin(a)*.33,.33,{r:[0,0,a],w:.012});}
  A.arm=new T.Group();A.arm.position.set(0,.95,0);L.add(A.arm);cyl(A.arm,.06,.06,1.05,'#d5dbe6',0,.52,0,{w:.022});sph(A.arm,.17,'#e2141f',0,1.12,0,{w:.024});
  cyl(g,.07,.07,3.0,'#8a92a3',1.05,2.4,-4.2,{w:.02});
  // ---- shadow of the thing above, drag marks
  A.shade=mk(g,new T.CircleGeometry(1.35,48),new T.MeshBasicMaterial({color:'#2a1840',transparent:true,opacity:.42,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}),-.9,.04,-.6,{w:0,cast:false,recv:false,r:[-Math.PI/2,0,0]});A.shade.renderOrder=1;
  A.drag=decal(g,.95,.5,760,400,(x)=>{const q=rnd(3);x.lineCap='round';for(const y of[120,280]){for(const[lw,c]of[[34,'rgba(90,50,30,.55)'],[14,'rgba(255,240,205,.95)']]){x.strokeStyle=c;x.lineWidth=lw;x.beginPath();x.moveTo(40,y);for(let i=1;i<=12;i++)x.lineTo(40+i*56,y+(q()-.5)*14);x.stroke();}}
    x.strokeStyle='rgba(80,40,25,.8)';x.lineWidth=5;for(let i=0;i<=20;i++){x.beginPath();x.moveTo(40+i*34,175);x.lineTo(40+i*34,225);x.stroke();}},[-.72,.05,-.5],[-Math.PI/2,0,0]);A.drag.renderOrder=2;
  // ---- bell
  const B=new T.Group();g.add(B);A.bell=B;const pr=[[0,2.05],[.42,2.02],[.62,1.86],[.7,1.5],[.78,1.05],[.93,.6],[1.18,.25],[1.36,.06],[1.36,-.04],[1.22,-.04],[1.05,.2],[.82,.6],[.68,1.05],[.58,1.6],[0,1.75]].map(p=>new T.Vector2(...p));
  const bm=mat('#e3a62c');bm.side=T.DoubleSide;const lg=smooth(new T.LatheGeometry(pr,44));mk(B,lg,bm,0,0,0,{cast:false,w:.045});
  for(const[y,r]of[[.32,1.13],[.44,1.04],[1.36,.735]])tor(B,r,.045,'#ffd75e',0,y,0,{r:[Math.PI/2,0,0],w:.012,cast:false});
  cyl(B,.55,1.02,.02,'#4a2412',0,.24,0,{w:0,cast:false});cyl(B,.05,.05,.5,'#4a3326',0,.1,0,{cast:false});sph(B,.24,'#6b4a2c',0,-.16,0,{cast:false});
  tor(B,.24,.08,'#8a5a30',0,2.2,0,{cast:false});cyl(B,.05,.05,.7,'#e8c56a',.12,2.65,0,{r:[0,0,-.3],w:.018,cast:false});box(B,.7,.2,.22,'#7a4a24',.1,2.3,0,{r:[0,0,.2],cast:false});
  // ---- fountain
  const fx=-4.9,fz=-3.6;cyl(g,1.7,1.8,.6,'#b9a48a',fx,.3,fz,{n:32});cyl(g,1.5,1.5,.08,'#59b9e8',fx,.6,fz,{n:32,w:0});cyl(g,.2,.3,1.6,'#cbb89c',fx,1.0,fz);cyl(g,.75,.3,.24,'#cbb89c',fx,1.85,fz);sph(g,.18,'#ffd23e',fx,2.15,fz);
  A.drops=[];for(let i=0;i<9;i++)for(let k=0;k<7;k++){const m=sph(g,.075,'#a7e3ff',0,0,0,{w:.016,cast:false});A.drops.push([m,i/9*6.283,k/7]);}
  A.fp=[fx,fz];
  // ---- pigeons
  A.pig=[];const pg=(x,y,z,ry,ph)=>{const p=new T.Group();p.position.set(x,y,z);p.rotation.y=ry;g.add(p);const c=['#9aa6bd','#f1f3f8','#7d8aa6'][A.pig.length%3];
    sph(p,.17,c,0,0,0,{s:[1.5,.95,.95],w:.018});sph(p,.115,c==='#f1f3f8'?c:'#6d7b99',.27,.14,0,{w:.016});mk(p,geo('beak',()=>new T.ConeGeometry(.04,.12,8)),'#f0a030',.41,.13,0,{r:[0,0,-1.57],w:.01});for(const s of[-1,1])sph(p,.02,'#2b1d1a',.32,.18,s*.09,{w:0});
    box(p,.26,.03,.18,c,-.33,.03,0,{w:.014,r:[0,0,-.15]});const w=[-1,1].map(s=>{const q=new T.Group();q.position.set(0,.08,s*.1);p.add(q);box(q,.26,.03,.46,c,0,0,s*.23,{w:.015});box(q,.17,.032,.2,'#4d5872',-.02,0,s*.5,{w:.012});return q;});p.scale.setScalar(.72);A.pig.push({p,w,x,y,z,ry,ph});};
  pg(1.3,1.74,1.75,.35,.2);
  [[.7,2.75,-.9],[2.6,2.95,-.6],[3.5,2.5,-.2],[.3,3.5,-1.3],[2.0,3.35,-.9],[3.0,3.7,-1.6],[1.2,3.9,-1.9],[-2.6,3.3,-1.4],[-3.4,2.6,-.4],[-2.2,2.6,1.0],[4.0,3.0,-2.2],[-3.0,4.4,-3.2],[2.3,4.6,-3],[4.6,4.3,-3.4]].forEach((q,i)=>pg(...q,.5+Math.sin(i*2.3)*1.2,i*.7));
  // floating leaves
  A.leaf=[];for(let i=0;i<34;i++)A.leaf.push([box(g,.15,.02,.09,['#e8794a','#ffc93e','#c9502f'][i%3],0,0,0,{w:.012,cast:false}),-5+R()*10,R()*5,-4+R()*7.4,R()*6.28]);
  // Mateo's skateboard, caught mid-tip
  const K=new T.Group();K.position.set(1.28,.33,1.95);g.add(K);A.skate=K;box(K,.86,.06,.28,'#00a7c4',0,0,0);box(K,.2,.06,.28,'#ff3b77',.5,.05,0,{r:[0,0,.45]});box(K,.2,.06,.28,'#ff3b77',-.5,.05,0,{r:[0,0,-.45]});
  for(const x of[-.27,.27])for(const z of[-.12,.12])cyl(K,.075,.075,.07,'#fff',x,-.1,z,{r:[Math.PI/2,0,0],w:.018});
  decal(K,.6,.2,600,200,(x)=>{x.font='190px Lilita';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText('MATEO',300,112);},[0,.034,0],[-Math.PI/2,0,0]);
  // ice-cream cart
  const I=new T.Group();I.position.set(-4.1,0,-.6);I.rotation.y=.5;g.add(I);box(I,1.5,.9,.8,'#ff8fb4',0,.75,0);box(I,1.6,.1,.9,'#fff',0,1.23,0);for(const x of[-.5,.5])cyl(I,.26,.26,.1,'#3a4163',x,.26,.42,{r:[Math.PI/2,0,0]});cyl(I,.04,.04,1.5,'#fff',0,1.95,0);mk(I,geo('umb',()=>new T.ConeGeometry(1.1,.5,12)),'#4cc3ff',0,2.8,0);sign(I,'HELADOS',1.2,.36,'#fff6da','#e2141f',0,.8,.43,{w:.015});
  // buildings, trees, lamps, flags
  const cs=['#e8794a','#5b9bd1','#e4b04a','#c65f74','#6aa884','#9a77c4','#d9925c','#4d8fa8'];let k=0;for(let a=-1.5;a<=1.51;a+=.29){const r=16+R()*1.5;building(g,Math.sin(a)*r,-Math.cos(a)*r+1.5,4.4+R()*.8,5.2+R()*3.6,cs[k++%8],-a,R,0);}
  for(const[x,z,s]of[[-7.2,-6.2,1.2],[7.2,-6.5,1.25],[-8.6,-1.8,1.1],[8.8,-2.4,1.2],[4.4,-7.6,1.1]])tree(g,x,z,s,0);
  for(const[x,z]of[[-3.3,-5.4],[3.9,-4.9]]){cyl(g,.07,.1,3.6,'#3a4163',x,1.8,z);sph(g,.27,'#fff3c4',x,3.8,z);cyl(g,.1,.3,.2,'#3a4163',x,4.1,z);}
  const flags=(a,b,n)=>{for(let i=0;i<n;i++){const q=(i+.5)/n,s=Math.sin(q*Math.PI)*.9;mk(g,geo('flag',()=>new T.ConeGeometry(.2,.42,3)),COL[i%5],a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q-s,a[2]+(b[2]-a[2])*q,{r:[Math.PI,0,0],s:[1,1,.15],w:.016,cast:false});}};
  flags([-7,5.6,-7.5],[-1.7,7,-5],12);flags([1.7,7,-5],[7.5,5.6,-7.5],12);
  A.peb=[];for(let i=0;i<22;i++)A.peb.push([sph(g,.05+R()*.05,i%3?'#d98a5b':'#b9a48a',0,0,0,{w:.014,cast:false}),R(),R(),R()]);
  return A;}
export function stepPlaza(A,wt,rt,S){ // S: bellY, lever, dust
  const h=5*Math.PI/6;A.hh.rotation.z=-h;A.mh.rotation.z=0;A.sh.rotation.z=-Math.floor(wt*1)*.105;
  A.bell.position.set(-.9,S.bellY,-.6);A.bell.rotation.set(.05,S.bellY*.3,.07);
  A.shade.material.opacity=S.bellY<5?.62:.42;A.arm.rotation.z=S.lever;
  A.drops.forEach(([m,a,k])=>{const u=(((k+wt*.9)%1)+1)%1,r=.35+u*1.0;m.position.set(A.fp[0]+Math.cos(a)*r,2.0+u*1.5-u*u*2.9,A.fp[1]+Math.sin(a)*r);});
  A.pig.forEach((q,i)=>{const T0=2.2,d=(wt-T0);const sp=1.1;q.p.position.set(q.x+Math.cos(q.ry)*d*sp,q.y+Math.sin(wt*2+q.ph)*.05+d*.12,q.z-Math.sin(q.ry)*d*sp);q.p.visible=!(i===0&&rt>4.5&&rt<60)&&q.p.position.distanceTo(S.cam)>2.9-(i===0?1:0);const f=Math.sin(wt*24+q.ph*3)*.8+.15;q.w[0].rotation.x=f;q.w[1].rotation.x=-f;});
  A.leaf.forEach(([m,x,y,z,p],i)=>{const Y=((y-wt*.7)%5+5)%5;m.position.set(x+Math.sin(wt*1.6+p)*.4,Y+.1,z);m.rotation.set(wt*2+p,p,wt*1.7+i);m.visible=!(rt>44.3&&rt<45.75)&&!(rt<-10&&rt>-48.4);});
  A.peb.forEach(([m,a,b,c])=>{const u=S.dust-a*1.7;m.visible=u>0&&u<1.4;if(m.visible){m.position.set(-.9+(b-.3)*1.7,Math.max(.08,5.2-u*u*5.5),-.35+(c-.5)*1.1);m.rotation.set(u*9,u*7,0);}});
}
