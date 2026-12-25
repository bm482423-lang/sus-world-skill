// Reyes night: street of windows (x -4.4..13.2), cobbler's shop front (x 40), inside the workshop (x 70)
import * as T from 'three';
import {box,cyl,sph,tor,mk,mat,sign,rnd,geo,COL,lights,smooth} from './world.js';
export const WX=[0,4.4,8.8,13.2],CX=39.2; // centres of the windows: Tomi, Nacho, Lu, Mateo; don Chema
export function zapSet(scene){const g=new T.Group();scene.add(g);const R=rnd(57),A={g,blink:[],glass:[]};
  mk(g,new T.PlaneGeometry(130,60),'#7f76a8',30,-.06,-6,{r:[-Math.PI/2,0,0],w:0,cast:false});
  const sm=['#978fc0','#a89fce','#8b83b5','#b6aed8'].map(c=>mat(c)),sg=new T.CylinderGeometry(.5,.5,.05,9);const IM=sm.map(m=>{const i=new T.InstancedMesh(sg,m,520);i.receiveShadow=true;i.count=0;i.frustumCulled=false;g.add(i);return i;});
  const M=new T.Matrix4(),Q=new T.Quaternion(),Y=new T.Vector3(0,1,0);const cob=(x0,n)=>{for(let i=0;i<n;i++)for(let j=0;j<10;j++){const m=IM[Math.floor(R()*4)];if(m.count>=520)continue;Q.setFromAxisAngle(Y,R()*6);M.compose(new T.Vector3(x0+i*.72+(j%2)*.36+R()*.08,-.04,.35+j*.6),Q,new T.Vector3(.62+R()*.12,1,.54+R()*.1));m.setMatrixAt(m.count++,M);}};cob(-9,42);cob(30,30);
  for(const[x,w]of[[4,28],[40,24]])box(g,w,.14,1.1,'#d9cfe8',x,0,-.3,{w:.02,cast:false}); // pavement
  // a house: wall with a real opening, lit room behind
  const casa=(x,c,k,o={})=>{const b=new T.Group();b.position.set(x,0,0);g.add(b);const w=o.w||4.4,ow=o.ow||1.6,h=o.h||4.7,l=-1.75-(ow-1.8)/2,rr=w+l; // wall from l to l+w
    const H0=.95,H1=2.62,a=-ow/2,e=ow/2,W=(x0,x1,y0,y1)=>box(b,x1-x0,y1-y0,.3,c,(x0+x1)/2,(y0+y1)/2,-1,{w:.02});
    W(l,l+w,0,H0);W(l,l+w,H1,h);W(l,a,H0,H1);W(e,l+w,H0,H1);box(b,w+.02,.5,.36,'#fff3df',l+w/2,.25,-1,{w:.015});
    for(let i=0;i<Math.round(w/.42);i++)cyl(b,.2,.2,1.6,i%2?'#c65a34':'#b44c2a',l+.21+i*.42,h+.1,-1,{r:[Math.PI/2+.2,0,0],n:10,w:.018});
    // frame, sill, shutters
    for(const q of[a-.06,e+.06])box(b,.14,H1-H0+.2,.4,'#fff3df',q,(H0+H1)/2,-.95,{w:.016});box(b,ow+.26,.14,.4,'#fff3df',0,H1+.05,-.95,{w:.016});box(b,ow+.4,.12,.78,'#fff3df',0,H0,-.72,{w:.02});
    for(const q of[-1,1]){box(b,.38,H1-H0,.08,o.sh||['#2a7a6a','#c2513a','#3d5fae','#8a4fa0'][k%4],q*(ow/2+.33),(H0+H1)/2,-.8,{w:.018});for(let i=0;i<5;i++)box(b,.28,.05,.1,'#fff3df',q*(ow/2+.33),H0+.25+i*.29,-.78,{w:0,cast:false});}
    // room
    const rc=o.dark?'#4a3a5e':'#ffcf7d';mk(b,new T.PlaneGeometry(ow+2,3.4),rc,0,1.7,-3.0,{w:0,e:o.dark?.15:.55,cast:false});for(const q of[-1,1])mk(b,new T.PlaneGeometry(2,3.4),o.dark?'#3c2f50':'#f0b765',q*(ow/2+.35),1.7,-2.1,{w:0,e:o.dark?.1:.4,cast:false,r:[0,-q*Math.PI/2,0]});
    if(!o.dark){box(b,.62,.8,.05,'#8a5a30',.5,2.25,-2.94,{w:.015,cast:false});box(b,.46,.64,.06,COL[k%5],.5,2.25,-2.93,{w:0,cast:false});}
    if(!o.nodoor){const dx=l+w-.72;box(b,1.12,2.2,.1,'#fff3df',dx,1.1,-.84,{w:.016});box(b,.92,2.08,.12,['#7a4a24','#2a7a6a','#8f2230','#2f5687'][k%4],dx,1.04,-.82,{w:.012});sph(b,.055,'#ffd23e',dx-.32,1.02,-.72,{w:.01});}
    if(!o.sin)for(const q of[l+w*.28,l+w*.75]){box(b,.8,.95,.1,'#fff3df',q,3.75,-.86,{w:.016,cast:false});box(b,.62,.77,.12,R()>.35?'#ffd873':'#33406e',q,3.75,-.86,{w:0,e:.6,cast:false});box(b,.04,.77,.14,'#7a4a24',q,3.75,-.85,{w:0,cast:false});}
    return b;};
  const cs=['#3fa7c9','#f2784b','#f5c242','#e05780','#58b368','#9b6bd0'];[-8.8,-4.4,0,4.4,8.8,13.2,17.6].forEach((x,i)=>casa(x,cs[[4,3,0,1,2,5,3][i]],i,{h:4.6+[.3,.1,.2,.5,0,.4,.2][i]}));
  casa(34.4,'#e05780',1);casa(44.2,'#3fa7c9',2);casa(48.6,'#f5c242',3);
  // the workshop: brick-brown, wide empty window
  const c=casa(CX,'#9c6b4e',0,{ow:2.3,w:5.3,dark:1,sin:1,nodoor:1,h:4.9,sh:'#5a3a86'});A.cuarto=c;
  sign(c,'ZAPATERÍA',3.0,.72,'#5a3a86','#ffe04a',.0,3.35,-.76,{border:'#ffe04a'});sign(c,'DON CHEMA',1.9,.42,'#fff3dc','#5a3a86',0,4.12,-.76,{border:'#5a3a86',w:.018});
  // hinged door
  const D0=new T.Group();D0.position.set(1.95,0,-.8);c.add(D0);box(c,1.35,2.35,.08,'#fff3df',2.5,1.17,-.86,{w:.016});box(c,1.12,2.2,.09,'#2a1d3a',2.5,1.1,-.85,{w:0});A.luz=box(c,1.12,2.2,.095,'#ffbe5c',2.5,1.1,-.845,{w:0,e:.6});box(D0,1.1,2.18,.1,'#5a3a86',.55,1.09,0,{w:.018});box(D0,.7,.7,.12,'#7d5bb0',.55,1.6,0,{w:.014});sph(D0,.065,'#ffd23e',.95,1.05,.1,{w:.012});A.door=D0;
  // hanging boot
  box(c,.08,.08,.9,'#2f3550',2.5,3.55,-.45);for(const q of[-.1,.1])cyl(c,.015,.015,.3,'#2f3550',2.5,3.37,-.2+q,{w:.01});box(c,.12,.42,.26,'#ffb02e',2.5,3.02,-.2);box(c,.12,.2,.5,'#ffb02e',2.5,2.88,-.06);
  // cobweb and dust in the empty window
  {const pts=[];const V=(a,r)=>new T.Vector3(-1.13+Math.cos(a)*r,2.55-Math.sin(a)*r,-.78);for(let i=0;i<=4;i++){const a=i*Math.PI/8;pts.push(V(a,0),V(a,.62));}for(const r of[.2,.36,.52])for(let i=0;i<4;i++)pts.push(V(i*Math.PI/8,r),V((i+1)*Math.PI/8,r));A.web=new T.LineSegments(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:'#f2efff'}));c.add(A.web);}
  // mountain of presents
  A.gifts=new T.Group();c.add(A.gifts);const gc=['#e0263a','#2c7be5','#2fa36b','#ffb02e','#8e54d8','#ff7ad1','#19b8c5'],gift=(x,y,z,s,i,r)=>{const q=new T.Group();q.position.set(x,y,z);q.rotation.y=r;A.gifts.add(q);const a=gc[i%7],b=['#ffd23e','#fff','#ffd23e','#fff'][i%4];box(q,s,s*.8,s,a,0,s*.4,0);box(q,s*1.03,s*.82,s*.2,b,0,s*.4,0,{w:0});box(q,s*.2,s*.82,s*1.03,b,0,s*.4,0,{w:0});for(const k of[-1,1])tor(q,s*.15,s*.05,b,k*s*.15,s*.92,0,{r:[0,.3*k,0],w:.014});};
  let n=0;for(const[y,cnt,z,wd]of[[0,6,1.05,4.6],[0,7,.45,5.0],[.5,6,.35,4.0],[1.0,5,-.42,2.5],[1.42,4,-.45,2.0],[1.84,2,-.47,.95]])for(let i=0;i<cnt;i++){const s=y<.9?.56+R()*.14:.44+R()*.08;gift((i-(cnt-1)/2)*(wd/cnt)+(R()-.5)*.08,y+.02,z+(R()-.5)*.1,s,n++*3+i,(R()-.5)*.5);}
  // lamps, string lights, hill, star
  for(const q of[2.75,11.55,37.15,42.55]){cyl(g,.06,.09,3.6,'#2f3550',q,1.8,.55);const m=new T.MeshBasicMaterial({color:'#ffe9a8'});box(g,.32,.42,.32,m,q,3.5,.55,{cast:false});box(g,.42,.1,.42,'#2f3550',q,3.75,.55);}
  A.blink.push(...lights(g,[-7,4.2,-.4],[4.5,4.2,-.4],22,.35,COL),...lights(g,[4.5,4.2,-.4],[18,4.2,-.4],24,.35,COL),...lights(g,[31,4.6,-.4],[49,4.6,-.4],30,.3,COL));
  sph(g,1,'#3a2c78',40,-1,-24,{s:[26,11.5,3],w:0,cast:false});sph(g,1,'#30256a',4,-1,-26,{s:[30,9,3],w:0,cast:false});
  const sh=(r1,r2,n)=>{const s=new T.Shape();for(let i=0;i<n*2;i++){const a=i*Math.PI/n+Math.PI/2,r=i%2?r2:r1;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r);}return new T.ShapeGeometry(s);};
  A.star=new T.Group();g.add(A.star);for(const[r1,r2,n,col,z,op]of[[4.6,.5,4,'#fff3b0',-.2,.4],[3.1,.8,8,'#ffe98a',-.1,.6],[1.9,.85,5,'#ffd23e',0,1]]){const m=new T.Mesh(sh(r1,r2,n),new T.MeshBasicMaterial({color:col,transparent:true,opacity:op,depthWrite:false}));m.position.z=z;A.star.add(m);}
  const sp=[];for(let i=0;i<420;i++)sp.push((R()-.5)*190+30,6+R()*55,-60);const q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(new Float32Array(sp),3));A.stars=new T.Points(q,new T.PointsMaterial({color:'#fff',size:.26}));g.add(A.stars);
  // ---- inside
  const t=new T.Group();t.position.set(70,0,0);g.add(t);box(t,11,.1,8,'#a86a42',0,-.05,0,{w:0,cast:false});for(let i=0;i<10;i++)box(t,.04,.02,8,'#7d4a2c',-4.6+i*1.02,.01,0,{w:0,cast:false});box(t,11,5.6,.2,'#c98d5e',0,2.8,-2.4,{w:0,cast:false});box(t,11,.9,.26,'#8a5636',0,.45,-2.38,{w:.016});
  for(const y of[2.15,3.05]){box(t,3.5,.1,.5,'#7a4a24',-1.9,y,-2.05);for(let i=0;i<7;i++){const X=-3.4+i*.5;if((i+Math.round(y))%3){box(t,.3,.14,.2,['#e8cfa0','#c79a62'][i%2],X,y+.13,-2,{w:.015});box(t,.13,.26,.18,['#e8cfa0','#c79a62'][i%2],X-.09,y+.3,-2,{w:.015});}else cyl(t,.12,.12,.34,COL[i%5],X,y+.22,-2,{w:.015});}}
  box(t,1.7,1.8,.1,'#fff3df',1.75,2.5,-2.27,{w:.02});A.win=box(t,1.46,1.56,.12,new T.MeshBasicMaterial({color:'#2a3180'}),1.75,2.5,-2.26,{w:0,cast:false});box(t,.07,1.56,.14,'#fff3df',1.75,2.5,-2.25,{w:0});box(t,1.46,.07,.14,'#fff3df',1.75,2.5,-2.25,{w:0});
  box(t,2.3,.12,1.1,'#b9783f',1.35,.92,-.5);for(const x of[.35,2.35])for(const z of[-.9,-.1])box(t,.13,.88,.13,'#7a4a24',x,.44,z);cyl(t,.42,.38,.12,'#7a4a24',-.75,.52,-.85);for(const q of[-.25,.25])cyl(t,.05,.05,.5,'#5a3520',-.75+q,.25,-.85);
  cyl(t,.012,.012,1.6,'#2f3550',.6,4.4,-.6,{w:.01});cyl(t,.12,.5,.35,'#2a7a6a',.6,3.5,-.6);sph(t,.17,new T.MeshBasicMaterial({color:'#fff0b0'}),.6,3.3,-.6,{w:0,cast:false});
  cyl(t,.1,.1,.2,'#e0263a',2.15,1.08,-.35,{w:.015});for(const y of[.98,1.18])cyl(t,.14,.14,.04,'#e8cfa0',2.15,y,-.35,{w:.012});
  return A;}
// S:{door 0..1, gifts, day, web}
export function stepZap(A,t,S,cam){A.blink.forEach(([m,c,i])=>m.color.copy(c).multiplyScalar(.6+.4*(Math.sin(t*4+i*1.7)>-.2?1:0)));
  A.door.rotation.y=-(S.door||0)*1.75;A.luz.visible=(S.door||0)>.02;A.gifts.visible=!!S.gifts;A.web.visible=!S.gifts&&!S.lleno;A.stars.visible=A.star.visible=!S.day;A.win.material.color.set(S.day?'#bfeaff':'#2a3180');
  const s=S.star||[cam.position.x+2.2,12.5,-42];A.star.position.set(...s);A.star.scale.setScalar(.9+.1*Math.sin(t*5));A.star.rotation.z=Math.sin(t*.8)*.05;}
