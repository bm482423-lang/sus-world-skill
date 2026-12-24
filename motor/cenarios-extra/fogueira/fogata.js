// New Year's Eve plaza: bonfire, countdown screen, banner, suitcase, papers, fireworks
import * as T from 'three';
import {box,cyl,sph,tor,mk,mat,sign,rnd,building,tree,geo,COL,INKC,lights} from './world.js';
import {paper} from './chars.js';
export const FIRE=[0,0,-1.4];
export function paperTex(key){const c=document.createElement('canvas');c.width=720;c.height=500;const g=c.getContext('2d');g.translate(360,250);paper(g,key,640,430);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;}
export function fogataSet(scene){const g=new T.Group();scene.add(g);const R=rnd(91),A={g,blink:[]};
  mk(g,new T.CylinderGeometry(42,42,.2,48),'#4a4470',0,-.12,0,{w:0,cast:false});
  const tm=[mat('#5d5688'),mat('#686196'),mat('#544d7d')],tg=new T.BoxGeometry(1.32,.05,1.32);
  for(let i=-8;i<=8;i++)for(let j=-6;j<=5;j++){if(R()<.1)continue;const t=new T.Mesh(tg,tm[Math.floor(R()*3)]);t.position.set(i*1.4,-.005,j*1.4-.6);t.receiveShadow=true;g.add(t);}
  const[fx,,fz]=FIRE;
  cyl(g,1.12,1.16,.05,'#2b2233',fx,.03,fz,{n:36,w:.01,cast:false});
  for(let i=0;i<13;i++){if(i===3)continue;const a=i/13*6.283;sph(g,.2,['#8d86a8','#a49dbd','#7a7398'][i%3],fx+Math.cos(a)*1.08,.1,fz+Math.sin(a)*1.08,{s:[1.1,.75,1],w:.022});}
  for(let i=0;i<7;i++){const a=i/7*6.283+.3;cyl(g,.1,.12,1.35,i%2?'#7a4a24':'#8f5a2c',fx+Math.cos(a)*.34,.34,fz+Math.sin(a)*.34,{r:[Math.sin(a)*-.95,0,Math.cos(a)*.95],w:.022});}
  for(let i=0;i<16;i++){const a=R()*6.283,r=.35+R()*.55;sph(g,.05+R()*.05,i%3?'#ff7a1f':'#3a2d3f',fx+Math.cos(a)*r,.08,fz+Math.sin(a)*r,{e:i%3?.9:0,w:.012,cast:false});}
  for(let i=0;i<26;i++)sph(g,.03+R()*.045,['#6f6880','#4b4458','#938ba3','#ff7a1f'][i%4],fx-.25+R()*.85,.05,fz+.8+R()*.55,{s:[1.3,.5,1],w:.01,cast:false,e:i%4===3?.9:0});
  A.pl=new T.PointLight('#ff9a3c',26,16,1.3);A.pl.position.set(fx,1.6,fz+.5);g.add(A.pl);
  // screen + banner
  for(const x of[-3.05,3.05]){box(g,.26,6.6,.26,'#38325c',x,3.3,-8.6);}
  box(g,6.3,2.6,.3,'#2a2547',0,5.35,-8.6);
  const sc=document.createElement('canvas');sc.width=1024;sc.height=400;A.sc=sc;A.st=new T.CanvasTexture(sc);A.st.colorSpace=T.SRGBColorSpace;const sm=new T.Mesh(new T.PlaneGeometry(5.8,2.27),new T.MeshBasicMaterial({map:A.st}));sm.position.set(0,5.35,-8.44);g.add(sm);
  A.banner=sign(g,'¡FELIZ AÑO NUEVO!',6.2,.82,'#e2141f','#fff6da',0,3.5,-8.5,{border:'#ffd23e'});
  // buildings and trees
  const cs=['#7c4f9e','#3f6fae','#a35a7a','#4a7f8a','#8a5fb0','#b06a55','#4a5fa8','#6a4a90'];let k=0;for(let a=-1.5;a<=1.51;a+=.29){const r=16.5+R()*1.5;building(g,Math.sin(a)*r,-Math.cos(a)*r+1.5,4.5+R()*.7,5.2+R()*3.4,cs[k++%8],-a,R,1);}
  for(const[x,z,s]of[[-6.6,-6.4,1.2],[6.8,-6.6,1.25],[-8.4,-2,1.1],[8.6,-2.6,1.2]])tree(g,x,z,s,0);
  for(const[x,z]of[[-4.1,-4.6],[4.1,-4.6],[-5.2,.6],[5.2,.6]]){cyl(g,.07,.1,3.8,'#2c2850',x,1.9,z);const m=new T.MeshBasicMaterial({color:'#ffe9a8'});mk(g,geo('lamp2',()=>new T.IcosahedronGeometry(.27,2)),m,x,4,z,{cast:false});}
  const S=(a,b,n,s)=>A.blink.push(...lights(g,a,b,n,s,COL));
  S([-4.1,3.8,-4.6],[4.1,3.8,-4.6],22,.7);S([-5.2,3.8,.6],[-4.1,3.8,-4.6],14,.6);S([5.2,3.8,.6],[4.1,3.8,-4.6],14,.6);S([-4.1,3.8,-4.6],[-3.05,6,-8.6],8,.3);S([4.1,3.8,-4.6],[3.05,6,-8.6],8,.3);
  // drinks table
  box(g,1.9,.1,.8,'#fff',3.3,.95,-3.4);for(const x of[2.5,4.1])box(g,.1,.95,.6,'#7a4a24',x,.47,-3.4);for(let i=0;i<5;i++)cyl(g,.1,.07,.26,COL[i],2.6+i*.35,1.13,-3.35,{w:.016});
  // suitcase with a hidden name tag
  const M=new T.Group();g.add(M);A.bag=M;box(M,.86,.62,.3,'#7d4a2a',0,.4,0);for(const x of[-.27,.27])box(M,.09,.64,.32,'#4a2a18',x,.4,0,{w:.012});for(const x of[-.4,.4])for(const y of[.12,.68])box(M,.1,.1,.33,'#ffd23e',x,y,0,{w:.012});
  tor(M,.13,.032,'#3a2a2c',0,.73,0,{arc:Math.PI,w:.014});for(const x of[-.28,.28])cyl(M,.06,.06,.08,'#2b1d1a',x,.05,.1,{r:[Math.PI/2,0,0],w:.01});sph(M,.075,'#4cc3ff',-.02,.36,.15,{s:[1,1,.3],w:.012});
  sph(M,.07,'#ff5a8a',.13,.2,.15,{s:[1,1,.3],w:.012});box(M,.17,.12,.03,'#58d66b',-.12,.18,.15,{r:[0,0,.25],w:.012});
  A.tag=new T.Group();A.tag.position.set(.1,.72,.18);M.add(A.tag);const tc=document.createElement('canvas');tc.width=400;tc.height=240;{const x=tc.getContext('2d');x.fillStyle='#fff6da';x.fillRect(0,0,400,240);x.lineWidth=18;x.strokeStyle='#2b1d1a';x.strokeRect(6,6,388,228);x.fillStyle='#0e9a43';x.font='130px Marker';x.textAlign='center';x.textBaseline='middle';x.fillText('TOMI',200,128);}
  const tt=new T.CanvasTexture(tc);tt.colorSpace=T.SRGBColorSpace;tt.anisotropy=8;const tb=box(A.tag,.36,.216,.02,'#fff6da',0,-.17,0,{w:.012,cast:false});const tf=new T.Mesh(new T.PlaneGeometry(.36,.216),new T.MeshBasicMaterial({map:tt}));tf.position.z=.012;tb.add(tf);
  // papers in 3D
  A.P={};for(const key of['final','tomi0','mudo0','blank','backb','green']){const m=new T.Mesh(new T.PlaneGeometry(.5,.347),new T.MeshBasicMaterial({map:paperTex(key),transparent:true,alphaTest:.3,side:T.DoubleSide}));m.visible=false;g.add(m);A.P[key]=m;}
  // embers
  A.em=[];for(let i=0;i<46;i++){const m=new T.Mesh(new T.IcosahedronGeometry(.022+R()*.022,0),new T.MeshBasicMaterial({color:i%3?'#ffb13b':'#ff6a2a'}));g.add(m);A.em.push([m,R(),R()*6.28,.2+R()*.6,.45+R()*.5]);}
  // stars
  const sp=[];for(let i=0;i<150;i++)sp.push((R()-.5)*70,9+R()*26,-34);const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(sp,3));g.add(new T.Points(sg,new T.PointsMaterial({color:'#fff',size:.22})));
  // fireworks
  const dc=document.createElement('canvas');dc.width=dc.height=64;{const x=dc.getContext('2d'),q=x.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'#fff');q.addColorStop(.35,'rgba(255,255,255,.95)');q.addColorStop(.5,'rgba(255,255,255,.45)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,64,64);}const dt=new T.CanvasTexture(dc);
  A.fw=[];const N=54;for(let b=0;b<14;b++){const dir=[];for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;dir.push([Math.cos(a)*r,y,Math.sin(a)*r]);}
    const bg=new T.BufferGeometry();bg.setAttribute('position',new T.BufferAttribute(new Float32Array(N*4*3),3));const m=new T.Points(bg,new T.PointsMaterial({map:dt,color:COL[b%5],size:.5,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));m.frustumCulled=false;g.add(m);A.fw.push([m,dir,[(-1)**b*(.5+R()*1.5),3.9+R()*1.7,-6.2+R()],1.6+R()*.8]);}
  return A;}
export function stepFogata(A,t,S){ // S:{txt,col,flare,tag,bag:[x,y,z,ry]|null,fw:t0 list,papers:{key:[x,y,z,rx,ry,rz,s]}}
  A.pl.intensity=(24+4*Math.sin(t*13)+3*Math.sin(t*21+1))*(1+S.flare*.9);
  A.blink.forEach(([m,c,i])=>{m.color.copy(c).multiplyScalar(.55+.45*(Math.sin(t*4+i*1.7)>-.2?1:0));});
  const g=A.sc.getContext('2d');const key=S.txt+S.col;if(A.k!==key){A.k=key;g.fillStyle='#120e2c';g.fillRect(0,0,1024,400);g.fillStyle='rgba(255,255,255,.05)';for(let y=0;y<400;y+=16)g.fillRect(0,y,1024,3);g.font='330px Lilita';g.textAlign='center';g.textBaseline='middle';g.fillStyle=S.col;g.shadowColor=S.col;g.shadowBlur=30;g.fillText(S.txt,512,214);g.shadowBlur=0;A.st.needsUpdate=true;}
  A.bag.visible=!!S.bag;if(S.bag){A.bag.position.set(S.bag[0],S.bag[1],S.bag[2]);A.bag.rotation.y=S.bag[3];}
  A.tag.rotation.y=S.tag;A.tag.rotation.z=Math.sin(t*3)*.05;A.tag.visible=S.tag>-9;
  for(const k in A.P){const p=S.papers[k],m=A.P[k];m.visible=!!p;if(p){m.position.set(p[0],p[1],p[2]);m.rotation.set(p[3],p[4],p[5]);m.scale.setScalar(p[6]||1);}}
  A.em.forEach(([m,o,a,r,sp])=>{const u=(t*sp+o)%1;m.position.set(FIRE[0]+Math.cos(a+u*2)*r*(.6+u*.7),.5+u*3.6*(1+S.flare*.4),FIRE[2]+Math.sin(a+u*2)*r*.6);m.scale.setScalar((1-u)*(1.2+S.flare));});
  A.fw.forEach(([m,dir,o,R],b)=>{const t0=S.fw[b];const u=t0===undefined?-1:t-t0;m.visible=u>0&&u<1.9;if(!m.visible)return;const p=m.geometry.attributes.position;let j=0;for(let q=0;q<4;q++){const v=Math.max(0,u-q*.05),e=R*(1-Math.exp(-v*3.2));for(const d of dir)p.setXYZ(j++,o[0]+d[0]*e,o[1]+d[1]*e-.45*v*v,o[2]+d[2]*e*.5);}p.needsUpdate=true;m.material.opacity=u<1.1?1:Math.max(0,1-(u-1.1)/.8);});
}
// cartoon flame, canvas 640x840, base y=825
export function drawFlame(c,t,fl){c.clearRect(0,0,640,840);c.lineJoin='round';
  const L=[['#ff5a1f',1,560,190,1],['#ff9a1f',.78,430,150,0],['#ffd23e',.54,300,108,0],['#fff3b0',.28,170,62,0]];
  for(const[col,k,h0,w,o]of L){const h=Math.min(790,h0*(1+fl*.42));c.beginPath();const n=5;const b=790;c.moveTo(320-w,b-40);
    const tip=(i)=>{const u=i/(n-1),m=1-Math.abs(u-.5)*1.35;const wob=Math.sin(t*(9+i*1.7)+i*2.1+k*4);return[320-w*1.02+2.04*w*u+Math.sin(t*6+i*1.9+k*3)*20,b-h*m*(.84+.16*wob)];};
    const val=(i)=>{const u=(i+.5)/(n-1);return[320-w+2*w*u+Math.sin(t*7+i)*10,b-h*.36*(1.1+.25*Math.sin(t*11+i*2.6+k))];};
    c.bezierCurveTo(320-w*1.35,b-h*.2,320-w*1.2,b-h*.3,...tip(0));
    for(let i=0;i<n-1;i++){const v=val(i),q=tip(i+1),p=tip(i);c.quadraticCurveTo(p[0]+18,(p[1]+v[1])/2+20,...v);c.quadraticCurveTo(q[0]-18,(q[1]+v[1])/2+20,...q);}
    c.bezierCurveTo(320+w*1.2,b-h*.3,320+w*1.35,b-h*.2,320+w,b-40);c.quadraticCurveTo(320,b+34,320-w,b-40);c.closePath();c.fillStyle=col;c.fill();if(o){c.lineWidth=15;c.strokeStyle='#2b1d1a';c.stroke();}}}
