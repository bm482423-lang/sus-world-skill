import * as T from 'three';
export const INKC=0x2b1d1a;
// Fog for the ink outlines; the set gives it the same values as scene.fog
export const NIEBLA={c:{value:new T.Color('#8a96c2')},n:{value:1e3},f:{value:2e3}};
const grad=(()=>{const d=new Uint8Array([120,120,120,255,205,205,205,255,255,255,255,255]);const t=new T.DataTexture(d,3,1);t.minFilter=t.magFilter=T.NearestFilter;t.needsUpdate=true;return t;})();
const outM=new Map();
function outMat(w){if(!outM.has(w)){const m=new T.ShaderMaterial({side:T.BackSide,uniforms:{w:{value:w},col:{value:new T.Color(INKC)},fc:NIEBLA.c,fn:NIEBLA.n,ff:NIEBLA.f},vertexShader:`attribute vec3 sn;uniform float w;varying float vz;void main(){
#ifdef USE_INSTANCING
mat4 M=modelViewMatrix*instanceMatrix;
#else
mat4 M=modelViewMatrix;
#endif
vec4 p=M*vec4(position,1.);vec3 n=normalize(mat3(M)*sn);p.xyz+=n*w*clamp(-p.z*.13,.35,2.2);vz=-p.z;gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform vec3 col,fc;uniform float fn,ff;varying float vz;void main(){gl_FragColor=vec4(mix(col,fc,smoothstep(fn,ff,vz)),1.);
#include <colorspace_fragment>
}`});outM.set(w,m);}return outM.get(w);}
function smooth(g){const p=g.attributes.position,n=g.attributes.normal,m=new Map(),k=i=>`${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
  for(let i=0;i<p.count;i++){const q=k(i),v=m.get(q)||[0,0,0,new Set()];const h=[n.getX(i),n.getY(i),n.getZ(i)].map(x=>x.toFixed(2)).join();if(!v[3].has(h)){v[3].add(h);v[0]+=n.getX(i);v[1]+=n.getY(i);v[2]+=n.getZ(i);}m.set(q,v);}
  const a=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const v=m.get(k(i)),l=Math.hypot(v[0],v[1],v[2])||1;a[i*3]=v[0]/l;a[i*3+1]=v[1]/l;a[i*3+2]=v[2]/l;}
  g.setAttribute('sn',new T.BufferAttribute(a,3));return g;}
const mats=new Map();
export const mat=(c,e=0)=>{const k=c+'|'+e;if(!mats.has(k))mats.set(k,new T.MeshToonMaterial({color:c,gradientMap:grad,emissive:e?c:0,emissiveIntensity:e}));return mats.get(k);};
const G=new Map();
const geo=(k,f)=>{if(!G.has(k))G.set(k,smooth(f()));return G.get(k);};
export function mk(par,g,color,x=0,y=0,z=0,o={}){
  const m=new T.Mesh(g,color.isMaterial?color:mat(color,o.e||0));m.position.set(x,y,z);if(o.r)m.rotation.set(...o.r);if(o.s)m.scale.set(...o.s);
  m.castShadow=o.cast!==false;m.receiveShadow=o.recv!==false;
  if(o.w!==0){const l=new T.Mesh(g,outMat(o.w||.028));l.castShadow=false;m.add(l);}
  par.add(m);return m;}
export const box=(p,w,h,d,c,x,y,z,o)=>mk(p,geo(`b${w},${h},${d}`,()=>new T.BoxGeometry(w,h,d)),c,x,y,z,o);
export const cyl=(p,a,b,h,c,x,y,z,o={})=>mk(p,geo(`c${a},${b},${h},${o.n||20}`,()=>new T.CylinderGeometry(a,b,h,o.n||20)),c,x,y,z,o);
export const sph=(p,r,c,x,y,z,o={})=>mk(p,geo(`s${r}`,()=>new T.IcosahedronGeometry(r,3)),c,x,y,z,o);
export const tor=(p,r,t,c,x,y,z,o={})=>mk(p,geo(`t${r},${t},${o.arc||7}`,()=>new T.TorusGeometry(r,t,8,24,o.arc||Math.PI*2)),c,x,y,z,o);
export function sign(p,txt,w,h,bg,fg,x,y,z,o={}){
  const c=document.createElement('canvas');c.width=768;c.height=Math.round(768*h/w);const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);
  if(o.border){g.strokeStyle=o.border;g.lineWidth=14;g.strokeRect(16,16,c.width-32,c.height-32);}
  const L=txt.split('\n');let fs=o.fs||c.height/L.length*.62;g.font=`${fs}px Lilita`;const mw=Math.max(...L.map(l=>g.measureText(l).width));if(mw>c.width-70)fs*=(c.width-70)/mw;g.font=`${fs}px Lilita`;
  g.textAlign='center';g.textBaseline='middle';g.fillStyle=fg;L.forEach((l,i)=>g.fillText(l,c.width/2,c.height*(i+.5)/L.length+fs*.04));
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.generateMipmaps=true;
  const b=box(p,w,h,.08,bg,x,y,z,o);const f=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t}));f.position.z=.047;b.add(f);return b;}
export const rnd=(s=>()=>{s=(s*16807)%2147483647;return s/2147483647;});
function building(p,x,z,w,h,c,ry,R,night){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;p.add(g);
  box(g,w,h,2,c,0,h/2,0);box(g,w+.3,.28,2.3,night?'#eef4ff':'#fff',0,h+.1,0);
  if(R()>.5){box(g,.6,1,.6,'#8b4a3a',w*.25,h+.6,0);box(g,.72,.16,.72,'#fff',w*.25,h+1.15,0);}
  const nx=Math.max(2,Math.round(w/1.15)),ny=Math.floor((h-1.8)/1.35);
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const lit=night&&R()>.3;const X=(i-(nx-1)/2)*(w/nx),Y=2.5+j*1.35;
    box(g,.62,.84,.08,'#fff4dc',X,Y,1.01,{w:.018,cast:false});box(g,.46,.68,.1,lit?'#ffd873':(night?'#2d3c66':'#9fd4f2'),X,Y,1.02,{w:0,e:lit?.75:0,cast:false});box(g,.05,.68,.12,'#fff4dc',X,Y,1.03,{w:0,cast:false});box(g,.7,.09,.2,'#fff',X,Y-.44,1.08,{w:0,cast:false});}
  return g;}
function tree(p,x,z,s,snow){const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(s);p.add(g);cyl(g,.16,.22,1.4,'#7a4a24',0,.7,0);
  if(snow){[[1.15,1.5,1.5],[.92,1.3,2.35],[.62,1.1,3.1]].forEach(([r,h,y])=>{cyl(g,.02,r,h,'#1f7a4d',0,y,0,{n:14});cyl(g,.02,r*.55,h*.5,'#f4f9ff',0,y+h*.27,0,{n:14,w:0});});}
  else{sph(g,.95,'#4fae3a',0,2.1,0);sph(g,.7,'#5cbd42',.6,1.75,.2);sph(g,.7,'#459f34',-.6,1.85,.1);}return g;}
export function lights(p,a,b,n,sag,cols){const L=[],pts=[];for(let i=0;i<=n;i++){const k=i/n;pts.push(new T.Vector3(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k-Math.sin(k*Math.PI)*sag,a[2]+(b[2]-a[2])*k));}
  const cv=new T.CatmullRomCurve3(pts);const w=new T.Mesh(new T.TubeGeometry(cv,n*2,.018,5),new T.MeshBasicMaterial({color:INKC}));p.add(w);
  pts.forEach((q,i)=>{if(i%1==0){const m=new T.MeshBasicMaterial({color:cols[i%cols.length]});const s=mk(p,geo('bulb',()=>new T.IcosahedronGeometry(.085,2)),m,q.x,q.y-.09,q.z,{cast:false,w:.016});L.push([m,new T.Color(cols[i%cols.length]),i]);}});return L;}
const COL=['#ff4b3e','#ffd23e','#47d16c','#4aa8ff','#ff7ad1'];
export function plaza(scene){const g=new T.Group();scene.add(g);const R=rnd(77);const A={blink:[]};
  // ground
  mk(g,new T.CylinderGeometry(40,40,.2,48),'#cfdcf2',0,-.1,0,{w:0,cast:false});
  const tileM=[mat('#b9c7e4'),mat('#c6d3ec'),mat('#aebede')];const tg=new T.BoxGeometry(1.32,.04,1.32);
  for(let i=-7;i<=7;i++)for(let j=-3;j<=7;j++){if(R()<.13)continue;const t=new T.Mesh(tg,tileM[Math.floor(R()*3)]);t.position.set(i*1.4,.0,j*1.4-1);t.receiveShadow=true;g.add(t);}
  // red carpet and stage
  cyl(g,3.0,3.1,.3,'#8f2230',0,.15,-2.2,{n:40});cyl(g,2.75,2.75,.06,'#c9303c',0,.32,-2.2,{n:40,w:.015});tor(g,3.0,.09,'#fff',0,.3,-2.2,{r:[Math.PI/2,0,0]});
  box(g,1.7,.04,4.2,'#c9303c',0,.05,2.2,{w:.015,cast:false});box(g,1.4,.16,.6,'#8f2230',0,.08,.95);
  // throne
  const th=new T.Group();th.position.set(0,.33,-2.55);g.add(th);
  box(th,1.7,.22,1.05,'#c9303c',0,.66,0);box(th,1.86,.5,1.15,'#e0a526',0,.3,0);box(th,1.75,2.5,.24,'#e0a526',0,1.7,-.52);box(th,1.42,2.1,.26,'#c9303c',0,1.72,-.47,{w:.015});
  for(const x of[-.95,.95]){box(th,.2,.62,1.1,'#e0a526',x,.95,0);sph(th,.17,'#ffd23e',x,1.32,.5);sph(th,.2,'#ffd23e',x*.92,3.05,-.52);}
  for(const[x,y]of[[-.42,1.4],[.42,1.4],[-.42,2.2],[.42,2.2]])sph(th,.06,'#ffd23e',x,y,-.32,{w:.012});
  // stool for the kids
  cyl(g,.42,.36,.12,'#2f9e57',1.45,.92,-1.95);cyl(g,.09,.09,.55,'#7a4a24',1.45,.6,-1.95);cyl(g,.32,.36,.08,'#7a4a24',1.45,.36,-1.95);
  // sign arch
  for(const x of[-2.45,2.45]){for(let i=0;i<9;i++)cyl(g,.13,.13,.46,i%2?'#fff':'#e2141f',x,.3+.46*i+.2,-3.1,{w:.02});sph(g,.24,'#ffd23e',x,4.6,-3.1);}
  sign(g,'PÍDELE A SANTA',4.7,.86,'#1c7a45','#fff6da',0,4.25,-3.1,{border:'#ffd23e'});
  A.blink.push(...lights(g,[-2.45,3.8,-3.0],[2.45,3.8,-3.0],14,.35,COL));
  // big tree
  const bt=new T.Group();bt.position.set(-.2,0,-8.2);g.add(bt);cyl(bt,.5,.6,1.6,'#7a4a24',0,.8,0);
  const lv=[[3.5,3.2,2.6],[2.9,2.9,4.4],[2.25,2.6,6.1],[1.5,2.3,7.7]];lv.forEach(([r,h,y],k)=>{cyl(bt,.05,r,h,k%2?'#1f8a50':'#1b7a47',0,y,0,{n:18});
    const n=Math.round(r*6);for(let i=0;i<n;i++){const a=i/n*6.283+k*.4,q=.12+((i*37)%10)/14;const rr=r*(1-q)+.06,yy=y-h/2+h*q;if(Math.sin(a)<-.3)continue;const c=COL[(i+k)%5];const lit=i%2;const m=lit?new T.MeshBasicMaterial({color:c}):mat(c);mk(bt,geo(lit?'lb':'ob',()=>new T.IcosahedronGeometry(lit?.1:.17,2)),m,Math.cos(a)*rr,yy,Math.sin(a)*rr,{cast:false,w:.018});if(lit)A.blink.push([m,new T.Color(c),i+k]);}});
  {const s=new T.Shape();for(let i=0;i<10;i++){const a=i*.6283+1.5708,r=i%2?.32:.78;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r);}const sg=smooth(new T.ExtrudeGeometry(s,{depth:.16,bevelEnabled:false}));A.star=mk(bt,sg,new T.MeshBasicMaterial({color:'#ffe04a'}),0,9.35,-.05);}
  // buildings arc
  const cs=['#e8794a','#5b9bd1','#e4b04a','#c65f74','#6aa884','#9a77c4','#d9925c','#4d8fa8'];let k=0;
  for(let a=-1.45;a<=1.46;a+=.30){const r=17+R()*1.5;building(g,Math.sin(a)*r,-Math.cos(a)*r+1.5,4.6+R()*.8,6+R()*5,cs[k++%8],-a,R,1);}
  for(const[x,z,s]of[[-6.5,-6.5,1],[6.8,-7,1.15],[-9,-3,1.2],[10,-3.6,1.1],[-4.8,-9.6,1.2],[5,-10,1.3]])tree(g,x,z,s,1);
  // market stalls
  const stall=(x,z,ry,c,t)=>{const s=new T.Group();s.position.set(x,0,z);s.rotation.y=ry;g.add(s);box(s,2.6,1,.9,'#9a5f30',0,.5,0);box(s,2.7,.1,1.05,'#c98a4c',0,1.05,0);for(const q of[-1.2,1.2])box(s,.1,2.5,.1,'#7a4a24',q,1.25,-.35);
    for(let i=0;i<6;i++)box(s,.46,.1,1.5,i%2?'#fff':c,-1.15+i*.46,2.55,.05,{r:[.3,0,0],w:.018});sign(s,t,2.2,.46,c,'#fff',0,.55,.48,{w:.018});
    for(let i=0;i<5;i++)(i%2?sph(s,.15,COL[i],-1+i*.5,1.25,0,{w:.018}):cyl(s,.13,.1,.28,COL[i],-1+i*.5,1.24,.05,{w:.018}));};
  stall(-6.2,-3.2,.75,'#e2141f','CHURROS');stall(6.9,-3.4,-.75,'#1f67c1','CHOCOLATE');stall(-9.2,1.2,1.3,'#1c9a4b','REGALOS');stall(9.8,1.4,-1.3,'#8e44ad','DULCES');
  // lamps and strings
  const lamp=(x,z)=>{cyl(g,.07,.1,3.6,'#3a4163',x,1.8,z);const m=new T.MeshBasicMaterial({color:'#ffe9a8'});mk(g,geo('lamp',()=>new T.IcosahedronGeometry(.27,2)),m,x,3.8,z,{cast:false});cyl(g,.1,.3,.2,'#3a4163',x,4.1,z);tor(g,.3,.07,'#1f8a50',x,2.9,z+.12);sph(g,.08,'#e2141f',x,2.62,z+.2,{w:.015});};
  for(const[x,z]of[[-4.2,.4],[4.8,-1.6],[-5.2,-5.2],[5.6,-5.2],[8.4,3.4],[-8,4]])lamp(x,z);
  A.blink.push(...lights(g,[-4.2,3.5,.4],[-2.45,4.5,-3.1],9,.4,COL),...lights(g,[4.8,3.5,-1.6],[2.45,4.5,-3.1],8,.4,COL),...lights(g,[4.8,3.6,-1.6],[8.4,3.6,3.4],14,.8,COL),...lights(g,[-5.2,3.6,-5.2],[-4.2,3.6,.4],12,.7,COL),...lights(g,[5.6,3.6,-5.2],[4.8,3.6,-1.6],8,.5,COL));
  // gifts, candy canes
  const gift=(x,y,z,s,c,r)=>{box(g,s,s*.8,s,c,x,y+s*.4,z,{r:[0,r,0]});box(g,s*1.03,s*.82,s*.18,'#fff',x,y+s*.4,z,{r:[0,r,0],w:0});box(g,s*.18,s*.82,s*1.03,'#fff',x,y+s*.4,z,{r:[0,r,0],w:0});for(const q of[-1,1])tor(g,s*.13,s*.04,'#fff',x+q*s*.13,y+s*.92,z,{r:[0,.3*q,0],w:.014});};
  gift(-1.75,.33,-1.75,.62,'#1f67c1',.3);gift(-2.2,.33,-2.3,.8,'#1c9a4b',-.2);gift(-1.65,.33,-2.6,.5,'#ffd23e',.1);gift(-2.05,1.0,-2.25,.44,'#e2141f',.5);gift(2.15,.33,-2.6,.66,'#8e44ad',.2);gift(2.35,.33,-2.0,.44,'#ff7ad1',-.4);
  for(const x of[-1.25,1.25])for(let i=0;i<3;i++){const z=.9+i*1.55;if(x>0&&i<1)continue;cyl(g,.05,.05,.95,'#ffd23e',x,.47,z,{w:.02});sph(g,.1,'#ffd23e',x,1,z,{w:.02});}
  // snow piles
  for(let i=0;i<26;i++){const a=R()*6.28,r=9+R()*5;const s=sph(g,.6,'#f4f8ff',Math.cos(a)*r,-.12,Math.sin(a)*r-2,{w:.02});s.scale.set(1.4+R(),.5+R()*.3,1.1);}
  return Object.assign(A,{g,throne:th});}
export function street(scene){const g=new T.Group();g.position.set(-80,0,0);scene.add(g);const R=rnd(31);const A={g};
  mk(g,new T.BoxGeometry(60,.2,40),'#74b84a',0,-.12,0,{w:0,cast:false});box(g,40,.12,5.4,'#d9c9a4',0,-.02,.6,{w:.02,cast:false});for(let i=-12;i<=12;i++)box(g,.05,.02,5.4,'#b9a67f',i*1.6,.05,.6,{w:0,cast:false});box(g,40,.1,4,'#6f7684',0,-.06,5.6,{w:0,cast:false});box(g,40,.2,.3,'#efe6d2',0,.02,3.4,{w:.02});
  // shop at x=0, window right part
  const wall='#e9a13b';box(g,2.5,4.6,.5,wall,-2.75,2.3,-3);box(g,4.6,1.25,.5,wall,.8,.62,-3);box(g,4.6,1.1,.5,wall,.8,4.05,-3);box(g,.7,2.25,.5,wall,-1.15,2.38,-3);box(g,.7,2.25,.5,wall,2.75,2.38,-3);
  box(g,7.6,.4,1.3,'#fff',-.4,4.8,-2.8);sign(g,'TIENDA DON RAMÓN',5.8,.8,'#8f2230','#fff6da',-.4,4.25,-2.68,{border:'#ffd23e'});
  A.door=new T.Group();A.door.position.set(-3.45,0,-2.72);g.add(A.door);box(A.door,1.25,2.5,.1,'#1f6f5c',.65,1.25,0);box(A.door,.85,1.1,.12,'#9fd4f2',.65,1.65,.01,{w:.015});sph(A.door,.07,'#ffd23e',1.12,1.15,.12,{w:.015});
  for(let i=0;i<9;i++)box(g,.5,.1,1.25,i%2?'#fff':'#e2141f',-1.2+i*.5,3.62,-2.25,{r:[.42,0,0],w:.018});
  // interior
  box(g,3.4,2.4,.1,'#7a4a2c',.8,2.4,-3.9,{w:0});for(let j=0;j<2;j++){box(g,3.2,.08,.4,'#b0793f',.8,1.75+j*.85,-3.6,{w:.015});for(let i=0;i<8;i++){const c=COL[Math.floor(R()*5)];(R()>.5?box(g,.26,.4+R()*.15,.2,c,-.55+i*.38,2.02+j*.85,-3.55,{w:.015}):cyl(g,.09,.1,.45,c,-.55+i*.38,2.02+j*.85,-3.55,{w:.015}));}}
  // window frame + glass + tape
  for(const[x,y,w,h]of[[.8,1.27,3.3,.12],[.8,3.5,3.3,.12],[-.8,2.38,.12,2.3],[2.4,2.38,.12,2.3]])box(g,w,h,.6,'#fff4dc',x,y,-2.95,{w:.018});
  const gm=new T.MeshBasicMaterial({color:'#bfeaff',transparent:true,opacity:.42});A.glass=new T.Mesh(new T.PlaneGeometry(3.1,2.15),gm);A.glass.position.set(.8,2.38,-2.78);g.add(A.glass);
  // cracks + tape (the planted clue)
  const mkT=(draw)=>{const c=document.createElement('canvas');c.width=1024;c.height=710;draw(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(3.1,2.15),new T.MeshBasicMaterial({map:t,transparent:true}));m.position.set(.8,2.38,-2.76);g.add(m);return m;};
  const crack=(x,cx,cy,n,r)=>{const q=rnd(9);x.strokeStyle='#2b4a5c';x.lineWidth=6;for(let i=0;i<n;i++){let a=i/n*6.28+q()*.4,X=cx,Y=cy;x.beginPath();x.moveTo(X,Y);for(let k=0;k<4;k++){a+=(q()-.5)*.8;X+=Math.cos(a)*r/4;Y+=Math.sin(a)*r/4;x.lineTo(X,Y);}x.stroke();}};
  A.crack=mkT(x=>crack(x,640,330,8,190));
  A.tape=mkT(x=>{for(const a of[.6,-.65,1.45]){x.save();x.translate(640,330);x.rotate(a);x.fillStyle='#f3dc97';x.strokeStyle='#2b1d1a';x.lineWidth=9;x.beginPath();for(let i=0;i<=4;i++)x.lineTo(-215+(i%2)*14,-36+i*18);for(let i=4;i>=0;i--)x.lineTo(215-(i%2)*14,-36+i*18);x.closePath();x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.4)';x.fillRect(-190,-24,380,12);x.restore();}});
  A.hole=mkT(x=>{x.fillStyle='rgba(191,234,255,.6)';x.strokeStyle='#2b1d1a';x.lineWidth=9;x.beginPath();x.rect(0,0,1024,710);const q=rnd(5);for(let i=0;i<22;i++){const a=-i/22*6.283,r=i%2?190+q()*60:300+q()*50;x[i?'lineTo':'moveTo'](600+Math.cos(a)*r*1.25,350+Math.sin(a)*r*.98);}x.closePath();x.fill('evenodd');x.stroke();});
  A.shards=[];const sm=new T.MeshBasicMaterial({color:'#d8f4ff',side:T.DoubleSide});for(let i=0;i<34;i++){const s=new T.Shape(),r=.09+R()*.16;s.moveTo(-r,-r*.7);s.lineTo(r,-r*.4*R());s.lineTo(r*(R()-.5),r);s.closePath();const m=mk(g,smooth(new T.ExtrudeGeometry(s,{depth:.02,bevelEnabled:false})),sm,0,0,0,{w:.014});m.userData={o:[.3+R()*1.3,1.7+R()*1.4,-2.7],v:[(R()-.5)*3.4,1+R()*2.8,1.4+R()*2.8],s:[R()*9,R()*9]};A.shards.push(m);}
  // big tree where Tomi hides
  const t=new T.Group();t.position.set(5.6,0,-.7);g.add(t);cyl(t,.36,.5,3.2,'#8a5a30',0,1.6,0);for(const[x,y,z,r]of[[0,4.1,0,1.5],[1.1,3.6,.2,1.05],[-1.1,3.7,.1,1.1],[.3,5,-.1,1.1]])sph(t,r,'#4fae3a',x,y,z);
  A.leaves=[];for(let i=0;i<9;i++)A.leaves.push(box(g,.16,.02,.1,'#7ccf4e',5,3,0,{w:.012,cast:false}));
  const cs=['#e8794a','#5b9bd1','#e4b04a','#c65f74','#6aa884','#9a77c4'];for(let i=0;i<9;i++)building(g,-20+i*5.1,-9.5-R()*2,4.4,6+R()*4.5,cs[i%6],0,R,0);
  for(const[x,z,s]of[[-6.4,-3.4,1],[-9,-2.5,1.1],[8.6,-3.8,1.2],[11,-2.4,1]])tree(g,x,z,s,0);
  box(g,1.9,.12,.5,'#a86a35',-5.6,.55,-.9);for(const x of[-6.3,-4.9])box(g,.1,.55,.45,'#3a4163',x,.27,-.9);
  // clouds
  A.clouds=[];for(let i=0;i<5;i++){const c=new T.Group();for(let j=0;j<4;j++){const s=mk(c,geo('cl'+j,()=>new T.IcosahedronGeometry(1+(j%2)*.5,3)),new T.MeshBasicMaterial({color:'#fff'}),j*1.3-2,(j%2)*.4,0,{w:0,cast:false});}c.position.set(-18+i*9,13+(i%2)*2,-22);g.add(c);A.clouds.push(c);}
  return A;}
export {outMat,building,tree,smooth,geo,COL};
