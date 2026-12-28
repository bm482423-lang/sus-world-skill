let SC=1; // scale of the next character
const KITS=[],GLB=['iglu','murol','cueva','cuevat','bloquen','farola','cabana','trineo'].map(n=>`sculta/${n}.glb`);
LOOKS.tomi.scarf='#e2303a';LOOKS.lu.scarf='#19a59a';LOOKS.ramon.scarf='#3f63b8';
const LOOP=73.2,inR=(t,a,b)=>t>=a&&t<b;
// moments
const MANO=7.75,DIBUJA=9.35,FIN=12.25,AYER=13.1,ASI=14.7,RAMON=15.7,CANTA=22.25,VA=23.05,PARA=24.55,CUENTA=27.4,DENTRO=30.35,NOESTA=32.7,LUZON=35.2,PARED=36.2,DIBS=41.9,EL=43.75,FUERA=45.95,OTRA=48.95,RAYA=50.6,DIEZ=53.2,SOLO=58.35,TAPA=62.5,OIGAN=65.6,SALE=69.72;
let ST={},TIN='#fff';
const mk1=(who,key)=>(x,y,z,k,s,gy)=>{SC=k;C(who,key,x,y,z,s,gy===undefined?(y>.3?null:0):gy,s.tint||TIN);SC=1;};
const tomi=mk1('tomi','tomi'),lu=mk1('lu','lu'),ramon=mk1('ramon','ramon'),k1=mk1('x1','x1'),k3=mk1('x3','x3');
const tiemb=(t,k=3)=>Math.sin(t*46)*k;
// where a character at (x,y,z,s) must put the hand so that it covers the world point w, seen from the camera
const toca=(w,x,y,z,s)=>{const c=cam.position,k=(c.z-z)/Math.max(.1,c.z-w[2]);return[(c.x+(w[0]-c.x)*k-x)/s*400,825-(c.y+(w[1]-c.y)*k-y)/s*400];};
const enDib=(b,k)=>{const[u,v]=punta(k);return[b[0]+(u-.5)*b[2],b[1]+(.5-v)*b[3],MZ+.17];};
const CR='cera:.35',xd=(b,k)=>b[0]+(.5-k)*b[2]-.60;
function acts(t){
  ST={sky:['d','d',0],niebla:[11,34,'#b9cdf0'],piz:{lu:cl((t-DIBUJA)/(FIN-DIBUJA)),solo:cl((t-SOLO)/3.5)}};TIN='#fff';
  if(t<AYER+2.5)mano(t);else if(t<DENTRO)puerta(t);else if(t<FUERA)dentro(t);else if(t<OTRA)tres(t);else if(t<DIEZ)raya(t);else if(t<TAPA-.4)solo(t);else fin(t);
  if(!DRY)stepIglu(PL,t,ST);}
// pose of the cover, also the last picture
const TP=[0,0,1.6];
const portada=()=>tomi(...TP,.94,{eyes:'wet',mouth:'wavy',brow:'sad',lx:0,ly:-.1,tear:1,aL:[-112,404],aR:[112,404]});
// ---------- 1: the hand that draws alone
function mano(t){
  if(t<1.5)portada();
  else{const dr=ss(t,8.55,9.4),x=lp(0,xd(CAJA.lu,0),dr)-(xd(CAJA.lu,0)-3.25)*cl((t-DIBUJA)/(FIN-DIBUJA)),y=0,z=lp(1.6,1.75,dr),s=.94,b=CAJA.lu;let p;
    if(t<3.2)p={eyes:'wet',mouth:'wavy',brow:'sad',tear:1,aL:[-112,404],aR:[112,404]};
    else if(t<5.5)p={eyes:'wet',mouth:'frown',brow:'sad',lx:.5,tear:1,aL:[-120,560],aR:[110,560]};
    else if(t<MANO)p={eyes:t<6.4?'wide':'dot',mouth:t<6.4?'o':'talk',brow:t<6.4?'up':'skew',lx:.8,ly:-.1,aL:[-120,560],aR:t<6.4?[110,560]:[104,300,.5]};
    else if(t<8.55){const q=ss(t,MANO,8.1);p={eyes:'huge',mouth:'O',brow:'up',lx:.9,ly:-.2,aL:[-118,540],aR:[lp(110,232,q),lp(560,318,q)+tiemb(t,5),.1,CR]};}
    else if(t<DIBUJA)p={eyes:'huge',mouth:'O',brow:'up',lx:.9,ly:-.1,lean:-.55,tilt:-.12,walk:t*19,aL:[-170,360],aR:[268,372+tiemb(t,5),.02,CR]};
    else if(t<FIN){const q=(t-DIBUJA)/(FIN-DIBUJA),w=toca(enDib(b,q),x,y,z,s);p={eyes:t<11?'huge':'wide',mouth:t<11?'wavy':'o',brow:'up',lx:.9,ly:-.2,lean:-.12,sweat:1,aL:[-150,430],aR:[w[0],w[1],.12,CR],hx:tiemb(t,1.5)};}
    else p={eyes:t<14?'wide':'dot',mouth:t<14?'o':'flat',brow:'up',lx:.9,aL:[-112,560],aR:[120,500,.4,CR]};
    tomi(x,y,z,s,p);}
  // two children who also come out crying, on the left
  if(t>1.2&&t<7.5){const u=t-1.2,q={eyes:'shut',mouth:'cry',brow:'sad',tear:1,aL:[-70,330],aR:[70,330],walk:t*7};k1(-1.02-u*.2,0,1.25,.86,q);k3(-1.62-u*.2,0,.8,.86,q);}
  // Lu
  const e=ss(t,3.6,4.7),f=ss(t,8.8,10),g=ss(t,12.6,13.4);
  if(t>3.4)lu(lp(lp(lp(3.3,1.15,e),2.45,f),6.35,g),0,lp(1.5,1.85,g),.9,t<5.5?{eyes:'wide',mouth:'flat',brow:'sad',lx:-.8,walk:e<1?t*12:0}:t<6.35?{eyes:'wide',mouth:'talk',brow:'up',lx:-.9,aL:[-190,420]}:t<MANO?{eyes:'wide',mouth:'o',brow:'sad',lx:-.9}
    :t<8.8?{eyes:'huge',mouth:'O',brow:'up',lx:-.9,aL:[-104,372],aR:[104,372]}:t<12.6?{eyes:t<11.4?'wide':'happy',mouth:t<11.4?'o':'gap',brow:'up',lx:.9,ly:-.2,walk:f<1?t*13:0,...(t>11.4?{aL:[-96,400],aR:[96,400],blush:1}:{})}:g<1?{eyes:'happy',mouth:'smile',lx:.8,walk:t*15}:{eyes:t<ASI?'dot':'squint',mouth:t<ASI?'smirk':'wavy',brow:t<ASI?'skew':'sad',lx:-.9,aL:[-215,400,.1]});
}
// ---------- 2: don Ramon believes, Tomi goes in first
function puerta(t){
  const r=ss(t,15.55,16.5),V0=ss(t,VA-.5,24.5);
  // don Ramon
  const rx=lp(lp(6.9,5.02,r),-.98,ss(t,22.95,24.3)),ap=t<20&&r>=1?Math.abs(Math.sin(t*11)):.6;
  ramon(rx,0,t<22.95?1.75:1.25,1.0,t<16.2?{eyes:'happy',mouth:'grin',walk:t*11,lx:-.6,aL:[-60,430],aR:[60,430]}:t<17?{eyes:'happy',mouth:'grin',brow:'up',lx:-.6,aL:[-22-ap*52,410],aR:[22+ap*52,410]}:t<18.2?{eyes:'happy',mouth:'talk',brow:'up',lx:-.6,aL:[-22-ap*52,410],aR:[22+ap*52,410]}
    :t<19.9?{eyes:'wide',mouth:'talk',brow:'up',lx:-.9,aL:[-215,330,.15],aR:[110,520]}:t<CANTA-.5?{eyes:'dot',mouth:'smile',brow:'up',lx:-.4,ly:-.4,aL:[-60,470],aR:[150,330]}
    :t<22.95?{eyes:'shut',mouth:'shout',brow:'up',tilt:-.16+.05*Math.sin(t*21),aL:[-44,470],aR:[222,250],red:.25}:t<24.3?{eyes:'happy',mouth:'smile',lx:-.8,walk:t*13}:t<PARA+2?{eyes:'dot',mouth:'flat',brow:'up',lx:.8}:{eyes:'dot',mouth:'smile',brow:'up',lx:.8,ly:-.1,aL:[-112,560],aR:[112,560]});
  // Lu
  const lx=t<22.6?lp(6.35,2.45,ss(t,15.4,16.5)):lp(2.45,.98,ss(t,22.6,24.0)),ho=inR(t,CANTA-.12,22.98),cu=t>CUENTA;
  lu(lx,0,t<22.6?1.6:1.55,.9,t<16.5?{eyes:'happy',mouth:'smile',lx:-.8,walk:t*15}:ho?{eyes:'squint',mouth:'wavy',brow:'sad',lx:.6,aL:[-150,235],aR:[150,235]}:t<22.6?{eyes:'dot',mouth:'smile',lx:.8,ly:-.2}:t<24.1?{eyes:'wide',mouth:'smile',brow:'up',lx:-.8,walk:t*12}:t<CUENTA?{eyes:'wide',mouth:t<25.6?'o':'flat',brow:t<25.6?'up':'sad',lx:-.85}
    :{eyes:'wide',mouth:inR(t,28.4,29.0)||inR(t,29.55,30.0)?'talk':'flat',brow:'sad',lx:-.7,ly:.1,aR:[150,lp(560,250,ss(t,28.2,28.5)),.2],aL:t>29.5?[-150,250,.2]:[-112,560]});
  // Tomi
  const c=ss(t,23.4,PARA),en=ss(t,27.55,30.1);
  tomi(lp(3.25,.02,c),0,lp(lp(1.75,1.35,c),-.55,en),lp(.94,.90,c),ho?{eyes:'squint',mouth:'wavy',brow:'sad',lx:.6,aL:[-150,235],aR:[150,235]}:t<17?{eyes:'wide',mouth:'flat',brow:'skew',lx:.9,aR:[120,500,.4,CR]}:t<23.4?{eyes:'dot',mouth:'flat',brow:'skew',lx:.8,ly:t<20?0:-.1,aR:[112,560]}:c<1?{eyes:'wide',mouth:'o',brow:'up',lx:-.8,lean:-.3,walk:t*17}
    :t<26.3?{eyes:'wide',mouth:t<25.5?'flat':'talk',brow:'sad',lx:.9,aL:[-120,520],aR:[205,380,.1]}:t<27.5?{eyes:'dot',mouth:t<27.1?'talk':'flat',brow:'angry',lx:.7,ly:0,aL:[-116,540],aR:[34,470,1.4]}:{eyes:'wide',mouth:'flat',brow:'sad',walk:t*7,lx:0,ly:-.1,tint:'#'+new T.Color('#fff').lerp(new T.Color('#27356e'),ss(t,28.4,29.8)).getHexString()},en>.55?null:0);
}
// ---------- 3 to 6: inside
const cueva=(t,o)=>{ST.ta=1;ST.sky=['n','n',0];ST.niebla=[9,26,'#0d1c4c'];TIN='#a9bdf0';ST.sn=[t,0];Object.assign(ST,o);};
const LP=[TX-.42,0,-.75]; // where he stands
// where the light points: units along the wall, height
const HAZ=[[35.2,[.35,1.35]],[36.2,[.35,1.35]],[37.0,[.95,1.35]],[38.2,[1.0,1.3]],[39.5,[1.55,1.15]],[41.7,[1.6,1.1]],[42.35,[2.35,1.02]],[42.75,[2.35,1.02]],[43.0,[2.98,1.02]],[43.2,[2.98,1.02]],[43.42,[3.6,1.02]],[43.8,[3.62,1.02]],[EL+.55,[4.4,.9]],[99,[4.4,.88]]];
function dentro(t){
  const no=t>=NOESTA,on=t>=LUZON;cueva(t,{cerrado:no,ray:177,dib:4,mn:t>39.4?.12*ss(t,39.4,40):0});
  const off=inR(t,NOESTA-.14,NOESTA);ST.pt=no||off?[TX,2.3,.4,off?0:1.1]:[TX-1.1,1.4,-2.2,5];if(!no&&!off)TIN='#cddcff';if(off)TIN='#1c2a5c';if(on)TIN='#c4d0f4';
  const w=ss(t,30.35,31.5),m=ss(t,41.9,44.5);
  // he crosses the cave to the drawings
  const a=lp(-6,45,m)*Math.PI/180,x0=lp(TX-1.3,LP[0],w),z0=lp(-2.5,LP[2],w),x=lp(x0,TX+Math.sin(a)*2.1,m),z=lp(z0,-Math.cos(a)*2.1,m),s=.86;let p;
  if(!no)p={eyes:t<31.7?'wide':'dot',mouth:t<31.7?'flat':'o',brow:t<31.7?'sad':'up',lx:t<31.7?.2:-1,ly:0,walk:w<1?t*10:0,aL:[-104,520],aR:[104,520]};
  else if(!on)p={eyes:'huge',mouth:t<33.5?'O':'wavy',brow:'up',lx:t<33.9?-1:0,sweat:1,aL:[-104,372],aR:t<34.8?[104,372]:[70,560],hx:tiemb(t,2.5)};
  else{const q=t<PARED;p={eyes:t<EL+.5?'wide':'huge',mouth:t<39.6?'o':t<EL+.5?'flat':'O',brow:t<EL+.5?'up':'sad',lx:.95,ly:t<EL?-.25:-.2,walk:m>0&&m<1?t*9:0,aL:[-108,540],aR:[176,430,.3,'lint:1.35'],...(t>EL+1.1?{eyes:'wet',tear:0}:{})};}
  tomi(x,0,z,s,p);
  if(on){const[u,y]=kf(t,HAZ),b=arcoP(u,y),e=[x+176/400*s+.12,(825-430)/400*s+.02,z+.03];ST.foco={a:e,b,k:cl((t-LUZON)/.08)*(inR(t,LUZON+.14,LUZON+.22)?.3:1),an:t<EL+.1?.27:lp(.27,.6,ss(t,EL+.1,EL+.6))};}
}
// ---------- outside: almost still
function tres(t){
  const q=FUERA+(t-FUERA)*.12;ST.sn=[q,1];
  const f={fijo:1,bob:0,tilt:0};
  lu(.72,0,1.6,.92,{...f,eyes:'wide',mouth:inR(t,47.9,48.75)?'o':'flat',brow:'sad',lx:-.6,ly:.1,aR:[150,250,.2],aL:[-150,250,.2]});
  ramon(-.98,0,1.25,1.0,{...f,eyes:'dot',mouth:'smile',brow:'up',lx:.8});
}
// ---------- one more day, and then many
function raya(t){
  const n=cl((t-52.0)/1.15),M=RAYA+.25;cueva(t,{cerrado:1,dib:4,mn:1,ray:177+(t>=M+.55?1:0)+Math.floor(n*(NS*5-178))});
  const fl=n>0&&n<1?.5+.5*Math.sin(n*46):0;ST.pt=[TX+.9,2.2,-.6,2.2+fl*3.2];TIN=n>0?'#b9c8f2':'#a9bdf0';
  const s=.9,x=TX+.52,z=-2.0,T2=arcoP(SITIO[35][0]+.115,SITIO[35][1]+.28+.10-.21*ss(t,M,M+.55));
  const w=toca(T2,x,0,z,s);let p;
  if(t<49.9)p={eyes:'wet',mouth:'frown',brow:'sad',lx:.2,ly:.8,aL:[-112,560],aR:[lp(112,96,ss(t,49.2,49.5)),lp(560,390,ss(t,49.2,49.5)),.6,t>49.25?CR:undefined]};
  else if(n<=0)p={eyes:'wet',mouth:'flat',brow:'sad',lx:.8,ly:-.2,aL:[-112,560],aR:[w[0],w[1],.15,CR]};
  else{const i=Math.floor(n*5.99),P=[{lx:.8,ly:-.3,aR:[190,330,.15,'cera:.3']},{lx:0,ly:.7,sit:1,aL:[-90,620],aR:[90,620,.3,'cera:.24']},{lx:-.8,ly:-.4,aL:[-190,320],aR:[112,540,.3,'cera:.18']},{lx:.8,ly:.2,aR:[200,420,.15,'cera:.12']},{lx:0,ly:.8,sit:1,aL:[-60,470],aR:[60,470,.3,'cera:.06']},{lx:0,ly:0,tear:1,aL:[-112,560],aR:[112,560,.3,'cera:0']}][i];p={eyes:'wet',mouth:i<3?'flat':'frown',brow:'sad',...P};}
  tomi(x,p.sit?-.02:0,z,s,p);
  ST.foco={a:[TX+.75,.7,-1.0],b:arcoP(1.75,1.3),k:.8,an:.42};
}
// ---------- 7: ten; the hand remembers
function solo(t){
  const o=ss(t,DIEZ-.05,53.95),m=ss(t,57.0,58.3),b=CAJA.solo,s=.94,x=lp(0,xd(CAJA.solo,0),m)-(xd(CAJA.solo,0)-2.12)*cl((t-SOLO)/3.5),z=lp(lp(-.5,1.6,o),1.75,m);let p;
  if(t<54.0)p={eyes:'shut',mouth:'cry',brow:'sad',tear:1,walk:t*16,aL:[-150,300],aR:[150,300]};
  else if(t<55.2)p={eyes:'shut',mouth:'cry',brow:'sad',tear:1,aL:[-74,330],aR:[74,330]};
  else if(t<56.75)p={eyes:'wet',mouth:'flat',brow:'skew',lx:.7,ly:-.3,aL:[-118,560],aR:[118,280,.6]};
  else if(m<1)p={eyes:'huge',mouth:'o',brow:'up',lx:.9,lean:-.45,walk:m>.02?t*17:0,aL:[-150,420],aR:[lp(118,262,ss(t,56.75,57.05)),372+tiemb(t,5),.05,'cera:0']};
  else if(t<61.9){const q=cl((t-SOLO)/3.5),w=toca(enDib(b,q),x,0,z,s);p={eyes:'wet',mouth:t<60.6?'o':'frown',brow:'sad',lx:.9,ly:-.2,tear:t>60.6?1:0,aL:[-118,500],aR:[w[0],w[1],.12,'cera:0']};}
  else p={eyes:'wet',mouth:'frown',brow:'sad',lx:.8,tear:1,aL:[-112,560],aR:[112,560]};
  tomi(x,0,z,s,p);
  const g=ss(t,57.6,59);lu(lp(1.0,1.2,g),0,1.5,.9,t<54?{eyes:'wide',mouth:'shout',brow:'up',lx:-.6,aL:[-190,250],aR:[190,250]}:t<56.75?{eyes:'wide',mouth:'frown',brow:'sad',lx:-.9,aL:[-205,440,.1]}:{eyes:'wide',mouth:'o',brow:'sad',lx:.9,ly:-.1,walk:g>0&&g<1?t*11:0,aL:t>59.5?[-96,372]:[-112,560],aR:t>59.5?[96,372]:[112,560]});
  // don Ramon is there until nobody looks
  if(t<56.9)ramon(-.98,0,1.25,1.0,{eyes:t<55?'wide':'dot',mouth:t<55?'o':'smile',brow:'up',lx:t<56?.8:.3,ly:0});
}
// ---------- 8: the plug, and don Ramon
function fin(t){
  const p=ss(t,62.55,63.75),r=t-SALE,sh=t>67.6&&r<0?Math.sin(t*50)*(.006+.012*ss(t,67.7,69.6)):0,f=ss(t,72.95,74.0);
  if(r<0)ST.tapon={x:lp(1.75,0,p)+sh,z:lp(1.15,.44,p),r:sh*1.2};else ST.rot=r;
  // Tomi
  const T1=ss(t,62.3,63.6),tx=lp(2.12,-.92,T1),tz=1.65;
  if(t>=74.0)portada();
  else tomi(lp(tx,0,f),0,lp(tz,1.6,f),lp(.94,.94,f),T1<1?{eyes:'wide',mouth:'flat',brow:'angry',lx:-.8,walk:t*13}:t<OIGAN?{eyes:t<64.4?'dot':'happy',mouth:t<64.4?'flat':'smile',brow:'up',lx:.7,aR:t>64.3?[190,330,.2]:[112,560]}:t<66.9?{eyes:'wide',mouth:'talk',brow:'up',lx:t<66.3?-.9:.8,aL:[-150,430],aR:[112,560]}:r<0?{eyes:'huge',mouth:t<67.7?'O':'wavy',brow:'up',lx:.9,ly:-.2,sweat:1,aL:[-104,372],aR:[104,372],hx:tiemb(t,2)}
    :r<.75?{eyes:'huge',mouth:'O',brow:'up',lx:.9,aL:[-180,300],aR:[180,300]}:f<=0?{eyes:'happy',mouth:'grin',brow:'up',lx:.8,blush:1,aL:[-60-26*Math.abs(Math.sin(t*10)),420],aR:[60+26*Math.abs(Math.sin(t*10)),420]}:{eyes:t<73.55?'dot':'wide',mouth:t<73.55?'smile':'wavy',brow:t<73.55?'up':'sad',lx:lp(.7,0,f),walk:t*9,aL:[-112,lp(560,404,f)],aR:[112,lp(560,404,f)]});
  // Lu
  const lx=lp(lp(2.75,.95,p),2.6,f);
  lu(lx,0,1.5,.92,p<1?{eyes:'squint',mouth:'zip',brow:'angry',lx:-.9,lean:-.5,walk:t*9,aL:[-215,400,.1],aR:[-150,470,.1]}:t<OIGAN?{eyes:t<64.6?'dot':'happy',mouth:'smirk',brow:'angry',lx:-.6,aL:[-30-30*Math.abs(Math.sin(t*8)),440],aR:[30+30*Math.abs(Math.sin(t*8)),440]}:t<67?{eyes:'wide',mouth:'o',brow:'up',lx:t<66.5?.8:-.8}:r<0?{eyes:'huge',mouth:'wavy',brow:'up',lx:-.9,sweat:1,aL:[-104,372],aR:[104,372]}:r<.75?{eyes:'huge',mouth:'O',brow:'up',lx:-.9,aL:[-180,300],aR:[180,300]}:{eyes:'happy',mouth:'gap',brow:'up',lx:-.8,blush:1,walk:f>0?t*9:0,aL:[-60,400],aR:[60,400]});
  // don Ramon comes out singing opera
  if(r>=0){const j=ss(r,0,.5),y=Math.sin(cl(r/.5)*Math.PI)*.35,v=Math.sin(t*34)*.02;ramon(lp(0,-2.6,ss(t,72.9,73.75)),y,lp(.2,1.35,j),lp(.9,1.06,j),{eyes:r<.4?'shut':'wet',mouth:'shout',brow:'sad',tear:1,tilt:.08*Math.sin(t*2.6)+v,ly:-.7,sq:.03*Math.sin(t*5),aL:[-235,300+16*Math.sin(t*5)],aR:[235,265-16*Math.sin(t*5)]});}
}
// ---------- camera. p, l: where from and to; p2, l2: end of the push; d: glide in; cut, tr: jumps

const giro=(g,d,y,yl,f,o={})=>{const a=g*Math.PI/180;return{p:[TX-Math.sin(a)*d,y,Math.cos(a)*d],l:[TX+Math.sin(a)*3,yl,-Math.cos(a)*3],f,...o};}; // from the centre of the cave towards the angle g
const g2=(g,d,y,yl)=>{const q=giro(g,d,y,yl);return{p2:q.p,l2:q.l};};
const SH=[
 {t:0,p:[0,1.35,4.86],p2:[0,1.35,4.74],l:[0,1.37,1.6],f:36},
 {t:1.5,d:1.7,p:[-.62,1.35,7.9],p2:[-.5,1.35,7.6],l:[-.62,1.4,1],l2:[-.5,1.38,1],f:38},
 {t:3.7,d:1.3,p:[.5,1.3,6.5],p2:[.5,1.3,6.1],l:[.5,1.32,1.4],l2:[.5,1.3,1.4],f:36},
 {t:7.3,d:.9,p:[.3,1.25,5.6],p2:[.36,1.25,5.3],l:[.3,1.2,1.6],l2:[.36,1.2,1.6],f:36},
 {t:8.45,d:.95,p:[3.75,1.3,6.6],p2:[3.85,1.3,6.1],l:[3.75,1.25,1.4],l2:[3.85,1.22,1.4],f:36},
 {t:AYER-.2,d:1.1,p:[5.0,1.25,6.4],p2:[5.1,1.22,5.8],l:[5.0,1.15,1.2],l2:[5.1,1.12,1.2],f:38},
 {t:15.6,d:1.1,p:[4.15,1.35,8.5],p2:[4.2,1.35,8.1],l:[4.15,1.3,1.5],l2:[4.2,1.3,1.5],f:38},
 {t:19.8,d:1.0,p:[4.6,1.4,6.9],p2:[4.65,1.4,6.4],l:[4.6,1.3,1.6],l2:[4.65,1.3,1.6],f:38},
 {t:22.95,d:1.4,p:[.05,1.35,8.3],p2:[.03,1.35,7.9],l:[.05,1.3,1.0],l2:[.03,1.28,1.0],f:36},
 {t:27.3,d:1.4,p:[.03,1.3,7.8],p2:[.03,1.27,7.2],l:[.03,1.25,.6],l2:[.03,1.2,.4],f:36},
 {t:DENTRO,cut:1,tr:'PaperTear',td:.6,p:[TX-.55,1.35,3.2],p2:[TX-.6,1.35,2.9],l:[TX-.8,1.3,-1.6],l2:[TX-.85,1.28,-1.6],f:42},
 {t:33.3,d:1.2,p:[TX-.45,1.35,2.9],p2:[TX-.35,1.35,2.6],l:[TX-.5,1.3,-1.2],l2:[TX-.3,1.3,-1.4],f:42},
 {t:PARED-.3,d:1.3,...giro(6,1.7,1.3,1.3,44),...g2(24,.7,1.3,1.3)},
 {t:39.4,d:1.2,...giro(8,2.1,1.35,1.3,44),...g2(11,1.9,1.35,1.28)},
 {t:DIBS-.1,d:1.0,...giro(42,1.3,1.2,1.12,44),...g2(54,1.2,1.2,1.12)},
 {t:EL-.35,d:.8,...giro(59,1.7,1.2,1.08,44),...g2(60.5,1.35,1.15,1.03)},
 {t:FUERA,cut:1,tr:'PaperTear',td:.6,p:[-.12,1.35,8.2],p2:[-.12,1.33,7.8],l:[-.12,1.28,1.0],l2:[-.12,1.27,1.0],f:36},
 {t:OTRA,cut:1,tr:'PaperTear',td:.6,p:[TX+.6,1.2,1.3],p2:[TX+.62,1.15,1.0],l:[TX+.78,1.12,-3],l2:[TX+.82,1.05,-3],f:44},
 {t:51.9,d:.9,p:[TX+.35,1.4,2.7],p2:[TX+.35,1.4,2.4],l:[TX+.75,1.35,-3],l2:[TX+.75,1.35,-3],f:44},
 {t:DIEZ,cut:1,tr:'PaperTear',td:.6,p:[0,1.35,8.1],p2:[.02,1.33,7.7],l:[0,1.28,1.2],l2:[.02,1.26,1.2],f:36},
 {t:57.0,d:1.3,p:[2.75,1.3,6.3],p2:[2.85,1.25,5.6],l:[2.75,1.2,1.4],l2:[2.9,1.12,1.3],f:36},
 {t:60.4,d:1.1,p:[3.0,1.0,4.0],p2:[3.08,.95,3.6],l:[3.02,.92,1.0],l2:[3.1,.88,1.0],f:38},
 {t:62.3,d:1.3,p:[.2,1.35,8.5],p2:[0,1.33,8.2],l:[.2,1.28,1.0],l2:[0,1.26,1.0],f:36},
 {t:67.5,d:1.2,p:[0,1.3,8.1],p2:[0,1.28,7.6],l:[0,1.22,1.0],l2:[0,1.2,1.0],f:36},
 {t:SALE,d:.6,sh:SALE,p:[0,1.3,8.2],p2:[0,1.35,7.8],l:[0,1.3,1.0],l2:[0,1.35,1.0],f:36},
 {t:72.95,d:1.1,p:[0,1.35,4.86],l:[0,1.37,1.6],f:36},
];
