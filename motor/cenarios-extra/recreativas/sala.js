// One place: an arcade hall at night. z=0 dance pad, z=-1.27 the arch, then a corridor of cabinets into the dark (z -10). Counter on the right (x 2.75).
import * as T from 'three';
import {mk,mat,geo,box,NIEBLA} from './world.js';
import {sculta} from './sculta.js';
import {puf,humo} from './efectos.js';
const S=n=>`sculta/${n}.glb`,h=(i,k=0)=>{const s=Math.sin(i*91.7+k*47.3+2.1)*43758.5453;return s-Math.floor(s);};
const cl=x=>Math.min(1,Math.max(0,x));
export const PY=.23;
const tela=(w,H)=>{const c=document.createElement('canvas');c.width=w;c.height=H;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return{c,g:c.getContext('2d'),t};};
export const NEG='#17121f';
// arrow drawn in a canvas, pointing down when rot=0
export function flecha(g,x,y,s,rot,c,lw=26){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.beginPath();g.moveTo(-34,-100);g.lineTo(34,-100);g.lineTo(34,0);g.lineTo(96,0);g.lineTo(0,104);g.lineTo(-96,0);g.lineTo(-34,0);g.closePath();g.lineJoin='round';g.lineWidth=lw;g.strokeStyle=NEG;g.stroke();g.fillStyle=c;g.fill();g.lineWidth=8;g.strokeStyle='#fff';g.stroke();g.restore();}
export function salaSet(scene){const A={neo:[]},g=new T.Group();scene.add(g);A.g=g;scene.fog=new T.Fog('#160d30',7,17);A.fog=scene.fog;
  const neon=(c,o={})=>{const m=new T.MeshBasicMaterial({color:c});A.neo.push({m,c:new T.Color(c),off:new T.Color(o.off||'#1d1838'),f:o.f||0});return m;};
  // carpet with coloured shapes, walls
  mk(g,new T.PlaneGeometry(40,40),'#3b2a78',0,0,-6,{r:[-Math.PI/2,0,0],w:0,cast:false});
  for(let i=0;i<150;i++){const k=i%3,q=k===0?geo('cr',()=>new T.CircleGeometry(.09,20)):k===1?geo('tr',()=>new T.CircleGeometry(.13,3)):geo('pl',()=>new T.PlaneGeometry(.34,.055));mk(g,q,['#e0509c','#3fb6d8','#e8b23a','#7a5ae0'][i%4],(h(i)-.5)*13,.008,3.2-h(i,1)*11,{r:[-Math.PI/2,0,h(i,2)*6.28],w:0,cast:false});}
  box(g,14,6,.3,'#2a1c5c',0,3,-10.4,{w:0,cast:false});for(const q of[-1,1])box(g,.3,6,16,'#33226c',q*5.6,3,-3.4,{w:0,cast:false});
  // ceiling tubes that run into the depth
  const tb=(x,y,c,L=11)=>mk(g,geo('tb'+L,()=>new T.BoxGeometry(.07,.07,L)),neon(c),x,y,-5.4,{w:0,cast:false});
  tb(-1.5,3.75,'#ff4fa8');tb(1.5,3.75,'#36d9ff');tb(-3.6,3.6,'#36d9ff');tb(3.6,3.6,'#ff4fa8');
  for(let i=0;i<4;i++)mk(g,geo('tt',()=>new T.BoxGeometry(3,.07,.07)),neon(i%2?'#8b6bff':'#ffb53a'),0,3.75,-2.6-i*2.2,{w:0,cast:false});
  // cabinets
  const col=['#e23a64','#2f7de0','#f08a1d','#2fae5e','#9a46d8','#e0b020'],scr=['#40e6f2','#7cf06a','#ffd84a','#ff7ad1'].map((c,i)=>neon(c,{f:i+1})),let_=['#ffa0dc','#9fe8ff','#ffe08a'].map(c=>neon(c));let n=0;
  const cab=(x,z,r)=>{const o=sculta(g,S('recreativa'),x,0,z,{r:[0,r,0],mats:{glass_pantalla:scr[n%4],glass_letrero:let_[n%3]}});o.part.lados.material=mat(col[n%6]);n++;return o;};
  for(let i=0;i<5;i++){cab(-1.95,-2.9-i*1.32,1.0);cab(1.95,-2.9-i*1.32,-1.0);}
  for(const[x,z]of[[-2.75,-1.75],[-3.75,-1.7],[-4.75,-1.6],[4.55,-2.0]])cab(x,z,x<0?.12:-.15);
  // the machine
  const M=A.tile={};for(const k of'flrb'){M[k]=new T.MeshBasicMaterial();M['a'+k]=new T.MeshBasicMaterial();}
  A.maq=sculta(g,S('maquina'),0,0,0,{mats:{glass_tf:M.f,glass_tl:M.l,glass_tr:M.r,glass_tb:M.b,glass_af:M.af,glass_al:M.al,glass_ar:M.ar,glass_ab:M.ab,glass_neon:neon('#ff59b8')}});
  const sg=tela(1024,190),G=sg.g;G.fillStyle='#1a1240';G.fillRect(0,0,1024,190);G.font='150px Lilita';G.textAlign='center';G.textBaseline='middle';G.lineJoin='round';G.shadowColor='#ff3fa0';G.shadowBlur=26;G.lineWidth=16;G.strokeStyle='#ff3fa0';G.strokeText('PISA FUERTE',512,102);G.shadowBlur=0;G.fillStyle='#fff3b0';G.fillText('PISA FUERTE',512,102);
  A.cart=new T.MeshBasicMaterial({map:sg.t});const pl=new T.Mesh(new T.PlaneGeometry(2.5,.464),A.cart);pl.position.set(0,3.08,-.955);g.add(pl);
  // counter
  sculta(g,S('mostrador'),2.95,0,-.75);const pr=tela(512,150),P=pr.g;P.fillStyle='#1a1240';P.fillRect(0,0,512,150);P.font='112px Lilita';P.textAlign='center';P.textBaseline='middle';P.fillStyle='#7df0ff';P.fillText('PREMIOS',256,82);A.prem=new T.MeshBasicMaterial({map:pr.t});box(g,1.72,.58,.1,'#e23a64',2.95,2.62,-1.55,{});const pp=new T.Mesh(new T.PlaneGeometry(1.6,.47),A.prem);pp.position.set(2.95,2.62,-1.49);g.add(pp);
  for(const q of[-.8,.8])mk(g,geo('pp',()=>new T.CylinderGeometry(.04,.04,2.4,10)),'#6a4ab8',2.95+q,1.2,-1.58);
  // cable on the floor from the tower to the plug
  const cv=new T.CatmullRomCurve3([[-1.4,.05,-1.05],[-1.55,.04,-.4],[-1.3,.04,.3],[-1.62,.04,.75],[-1.75,.04,.9]].map(a=>new T.Vector3(...a)));A.cable=mk(g,new T.TubeGeometry(cv,40,.035,8),'#1c1630',0,0,0,{w:.014});
  // the hand, with shoe prints on its back
  A.mano=sculta(g,S('manota'),0,0,0);const suela=new T.Shape();suela.absellipse(0,.05,.055,.088,0,Math.PI*2);const tac=new T.Shape();tac.absellipse(0,-.085,.044,.042,0,Math.PI*2);const sg2=new T.ShapeGeometry([suela,tac],14),hm=new T.MeshBasicMaterial({color:'#cdb8ff',polygonOffset:true,polygonOffsetFactor:-4,side:T.DoubleSide});A.hm=hm;
  const put=(p,nn,a)=>{const m=new T.Mesh(sg2,hm);m.position.copy(p).addScaledVector(nn,.012);m.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),nn);m.rotateZ(a);A.mano.g.add(m);};
  // palm: ellipsoid centre y .14, radii .525 x .20 x .55
  const a=.525,b=.2,c=.55;for(const[u,v,r]of[[-.33,.10,.35],[-.15,-.27,-.25],[.14,-.24,.3],[.35,.02,-.4],[-.02,.02,.1],[.17,.27,.5],[-.17,.33,-.3]]){const y=b*Math.sqrt(Math.max(.02,1-u*u/a/a-v*v/c/c));put(new T.Vector3(u,.14+y,v),new T.Vector3(u/a/a,y/b/b,v/c/c).normalize(),r);}
  for(let i=0;i<9;i++){const z=-.8-i*.45,e=(h(i,9)-.5)*1.3;put(new T.Vector3(Math.sin(e)*.2,(z>-2.2?.16+(-z-.3)*.063:.29)+Math.cos(e)*.2,z),new T.Vector3(Math.sin(e),Math.cos(e),0),h(i,8)*3);}
  // hologram with the step to dance
  const H=tela(512,640);A.ho=H;A.hol=new T.Mesh(new T.PlaneGeometry(.8,1.0),new T.MeshBasicMaterial({map:H.t,transparent:true,depthWrite:false,fog:false}));A.hol.renderOrder=6;g.add(A.hol);
  // confetti
  const cg=new T.PlaneGeometry(.075,.05);A.conf=new T.InstancedMesh(cg,new T.MeshBasicMaterial({side:T.DoubleSide,fog:false}),110);A.conf.frustumCulled=false;for(let i=0;i<110;i++)A.conf.setColorAt(i,new T.Color(['#ff4fa8','#36d9ff','#ffd21f','#5cf08a','#fff'][i%5]));g.add(A.conf);
  const nt=tela(256,128);{const G=nt.g,r=G.createRadialGradient(128,64,4,128,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(255,255,255,0)');G.setTransform(2,0,0,1,-128,0);G.fillStyle=r;G.fillRect(0,0,256,128);}
  A.bru=[...Array(9)].map((_,i)=>{const m=new T.Mesh(new T.PlaneGeometry(6,1.5),new T.MeshBasicMaterial({map:nt.t,color:'#8a6ad8',transparent:true,opacity:.4,depthWrite:false,fog:false}));m.renderOrder=1;g.add(m);return m;});
  A.luz=new T.PointLight('#ffc070',0,9,1.1);g.add(A.luz);A.foco=new T.PointLight('#ff5ab0',0,7,1.0);A.foco.position.set(0,2.6,.4);g.add(A.foco);A.puf=puf(g,{c:'#d8ccff',c2:'#ffd21f'});A.puf2=puf(g,{c:'#b9a8f0',c2:'#d8ccff',n:22,m:10});
  A.O=new T.Object3D();return A;}
// st: on 0..1 neon, niebla [near,far,colour,banks], paso f|l|r|b tile lit, pk 0..1, holo {k,txt,a,s,c}, hp [x,y,z], mano [x,y,z,s,ry,wag] or 0, conf seconds, luz, puf, cable
export function stepSala(A,t,st,cam){
  const[n,f,c,b=0]=st.niebla;A.fog.near=n;A.fog.far=f;A.fog.color.set(c);NIEBLA.c.value.copy(A.fog.color);NIEBLA.n.value=n;NIEBLA.f.value=f;const on=st.on??1;
  for(const q of A.neo){let k=on;if(q.f)k*=.82+.18*Math.sin(t*(1.7+q.f*.6)+q.f*2);q.m.color.copy(q.off).lerp(q.c,k);}
  A.cart.color.setScalar((.1+.9*on)*(st.cart??1));A.prem.color.setScalar(.16+.84*on);
  for(const k of'flrb'){const hit=st.paso===k?(st.pk??1):0,B=k==='b',e=on*(.32+.68*hit)+(1-on)*(.12+hit*.5);A.tile[k].color.set(B?'#ff2440':'#2f8cff').multiplyScalar(e);A.tile['a'+k].color.set(B?'#ffe6dc':'#c8f6ff').multiplyScalar(Math.min(1,e+.12*on));}
  A.foco.intensity=on*(st.fk??2.2)*(.85+.15*Math.cos(t*Math.PI*4));A.foco.color.set(st.fc||'#ff7ac0');
  A.bru.forEach((m,i)=>{const x=((h(i)*14+t*(.2+.12*h(i,1)))%14)-7;m.visible=b>0;m.position.set(x,.25+h(i,2)*.35,-1.7-i*.8);m.material.opacity=b*.5*Math.min(1,(7-Math.abs(x))/2);m.material.color.set(st.colb||'#8a6ad8');});
  const o=st.holo;A.hol.visible=!!o&&o.a>.01;if(A.hol.visible){const sig=o.k+(o.txt||'')+(o.c||'');if(A.hs!==sig){A.hs=sig;const g=A.ho.g;g.clearRect(0,0,512,640);const C=o.c||(o.k==='b'?'#ff2b45':'#4fd8ff');
      if(o.k==='rec'){g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.beginPath();g.roundRect(16,150,480,330,44);g.fillStyle='rgba(20,12,56,.92)';g.fill();g.lineWidth=14;g.strokeStyle=C;g.stroke();const L=o.txt.split('|');g.font='96px Lilita';g.fillStyle=C;g.fillText(L[0],256,232);g.font=L[1].length>5?'96px Lilita':'150px Lilita';g.fillStyle='#fff';g.fillText(L[1],256,372);}
      else{g.shadowColor=C;g.shadowBlur=60;flecha(g,256,o.txt?230:300,o.txt?1.55:1.7,{b:0,f:Math.PI,l:Math.PI/2,r:-Math.PI/2}[o.k],C);g.shadowBlur=0;if(o.txt){g.font='150px Lilita';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=30;g.strokeStyle=NEG;g.strokeText(o.txt,256,540,490);g.fillStyle='#fff';g.fillText(o.txt,256,540,490);}}
      A.ho.t.needsUpdate=true;}
    const p=st.hp||[.78,1.95,.35];A.hol.position.set(p[0],p[1]+.02*Math.sin(t*3),p[2]);A.hol.quaternion.copy(cam.quaternion);A.hol.scale.setScalar((o.s||1)*(p[3]||1));A.hol.material.opacity=o.a;}
  const m=st.mano;A.mano.g.visible=!!m;if(m){A.mano.g.position.set(m[0],m[1],m[2]);A.mano.g.scale.set(m[3],m[3]*(m[6]??1),m[3]);A.mano.g.rotation.set(0,(m[4]||0)+.03*(m[5]||0)*Math.sin(t*41),.02*(m[5]||0)*Math.sin(t*53));A.hm.color.set(st.huellas||'#cdb8ff');}
  A.cable.visible=!st.suelto;
  const u=st.conf??-1;A.conf.visible=u>=0&&u<4.2;if(A.conf.visible){const O=A.O;for(let i=0;i<110;i++){const a=h(i,20)*6.28,v=.5+h(i,21)*1.3,E=1-Math.exp(-u*2.2),y=1.6+E*(1.0+h(i,22)*1.5)-u*u*.17-u*.45*h(i,23);O.position.set(Math.cos(a)*v*E,Math.max(.03,y),.2+Math.sin(a)*v*E*.7);O.rotation.set(u*5+i,u*(3+h(i,24)*4),i);O.scale.setScalar(Math.min(1,u*8)*cl((4.2-u)/.8));O.updateMatrix();A.conf.setMatrixAt(i,O.matrix);}A.conf.instanceMatrix.needsUpdate=true;}
  const L=st.luz||[0,0,0,0];A.luz.position.set(L[0],L[1],L[2]);A.luz.intensity=L[3];A.luz.color.set(L[4]||'#ffc070');
  if(st.puf)A.puf(...st.puf);else A.puf(-1,0,0,0);if(st.puf2)A.puf2(...st.puf2);else A.puf2(-1,0,0,0);}
// The thing that dances: thin, tall, long arms. s:{o eyes 0..1,aL,aR (as in chars.js),lean,walk,f finger length,k rim colour,lx,ly}
export function algo(c,s,t,CW,CH){c.clearRect(0,0,CW,CH);c.save();c.translate(0,60);c.lineCap=c.lineJoin='round';const F='#120a26',B=s.k||'#7d52d8',L=s.lean||0,X=320+L*60,by=(s.bob||0);
  const P=f=>{c.beginPath();f();};
  const paso=(w,q)=>{c.lineWidth=w;c.strokeStyle=q;c.fillStyle=q;
    for(const d of[-1,1]){const sw=s.walk?Math.sin(s.walk+(d>0?Math.PI:0)):0,up=s.walk?Math.max(0,Math.cos(s.walk+(d>0?Math.PI:0)))*34:0;P(()=>{c.moveTo(320+d*18,520+by);c.quadraticCurveTo(320+d*(58+sw*12),620,320+d*30+sw*50,750-up);c.lineTo(320+d*62+sw*50,756-up);});c.stroke();}
    for(const[a,d]of[[s.aL||[-120,560],-1],[s.aR||[120,560],1]]){const x0=320+d*34+L*40,y0=318+by,x1=320+a[0]*1.12,y1=a[1],mx=(x0+x1)/2+d*46,my=(y0+y1)/2+46;P(()=>{c.moveTo(x0,y0);c.quadraticCurveTo(mx,my,x1,y1);});c.stroke();
      const an=Math.atan2(y1-my,x1-mx),f=s.f||54;for(const z of[-.75,-.35,.02,.4,.95]){P(()=>{c.moveTo(x1,y1);const q=an+z,r=f*(Math.abs(z)>.8?.7:1);c.quadraticCurveTo(x1+Math.cos(q)*r*.6,y1+Math.sin(q)*r*.6-8,x1+Math.cos(q+.25*d)*r,y1+Math.sin(q+.25*d)*r);});c.lineWidth=w*.62;c.stroke();c.lineWidth=w;}}
    P(()=>{c.moveTo(320-44+L*40,300+by);c.bezierCurveTo(268+L*20,400+by,286,470+by,292,540+by);c.lineTo(348,540+by);c.bezierCurveTo(354,470+by,372+L*20,400+by,364+L*40,300+by);c.closePath();});c.fill();c.lineWidth=w*.7;c.stroke();
    P(()=>{c.moveTo(320+L*40,300+by);c.lineTo(X,214+by);});c.lineWidth=w*1.05;c.stroke();
    c.save();c.translate(X,140+by);c.rotate(s.tilt||0);P(()=>{c.ellipse(0,0,78,102,0,0,7);});c.fill();c.lineWidth=w*.55;c.stroke();c.restore();};
  paso(46,B);paso(32,F);
  const o=s.o||0;if(o>0){c.save();c.translate(X+(s.lx||0)*12,134+by+(s.ly||0)*10);c.rotate(s.tilt||0);for(const q of[-1,1]){const x=q*34;const g=c.createRadialGradient(x,0,4,x,0,64);g.addColorStop(0,'rgba(255,226,70,.75)');g.addColorStop(1,'rgba(255,226,70,0)');c.fillStyle=g;c.beginPath();c.arc(x,0,64,0,7);c.fill();c.beginPath();c.ellipse(x,0,25,29*o,0,0,7);c.fillStyle='#ffe646';c.fill();c.beginPath();c.ellipse(x,0,5*(s.pu||1),21*o,0,0,7);c.fillStyle='#120a26';c.fill();}c.restore();}
  c.restore();}
