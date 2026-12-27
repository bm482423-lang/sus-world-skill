let SC=1; // scale of the next character
const KITS=[],GLB=['vecina','cabana','farola','puerta','barril','maniqui','taller','mesat','libro','libroab','perchero','lampara'].map(n=>`sculta/${n}.glb`);
LOOKS.tomi.scarf='#e2303a';LOOKS.nacho.scarf='#2c7be5';
const LOOP=73.15,inR=(t,a,b)=>t>=a&&t<b;
// moments
const OTRO=9.1,NACHO=12.75,ATAUD=16.5,BARRIL=18.12,BAJA=22.7,TOCA=25.25,NOCHE=26.95,COGE=32.1,ABRE=33.5,HILERA=35.1,CUATRO=44.98,CAE=46.75,AGARRA=52.35,MIDEL=53.8,GORRO=58.9,CRECE=60.35,MANANA=62.65,ABAJO=66.3,PREG=68.95;
const TOC=[65.35,65.63,65.91],CUENTA=[40.15,41.46,42.66];
let ST={},TIN='#fff';
const mk1=(who,key)=>(x,y,z,k,s,gy)=>{SC=k;C(who,key,x,y,z,s,gy===undefined?(y>.3?null:0):gy,TIN);SC=1;};
const tomi=mk1('tomi','tomi'),nacho=mk1('nacho','nacho'),tomiT=mk1('tomi','tomit'),tomiF=mk1('tomi','tomif');
const hom=(x,y,z,s,k,o={})=>put('hom',x,y,z,g=>drawMan(g,k,NOW),JSON.stringify(k)+NOW.toFixed(2),{s,tint:o.tint||TIN,gy:o.gy,cast:o.cast});
// point of the man's canvas (dx from the middle, y) in the world
const en=(x,y,z,s,dx,py,dz=.05)=>[x+dx/400*s,y+(825-py)/400*s,z+dz];
const tiemb=(t,k=3)=>Math.sin(t*46)*k;
function acts(t){
  ST={sky:['d','d',0],niebla:[5.5,17,'#7885b6',1]};TIN='#d3daf8';
  if(t<OTRO)primera(t);else if(t<BARRIL)puntitas(t);else if(t<NOCHE)barril(t);else if(t<MANANA)taller(t);else if(t<PREG)abajo(t);else final(t);
  if(!DRY)stepMedida(PL,t,ST,cam);}
// pose of the cover, also the last picture
const TP=[.12,0,2.2],HP=[.74,0,1.3];
const medir=(t,o={})=>({hx:-70,hy:200+Math.sin(t*.9)*5,tilt:-.1,lx:-.8,ly:.9,eyes:'dot',mouth:'line',aL:[-262,322,1.75,1],aR:[118,560],back:'L',...o});
function portada(t){
  tomi(...TP,.94,{eyes:'huge',mouth:'wavy',brow:'up',lx:.55,ly:-.75,sweat:1,aL:[-106,372],aR:[106,372]});
  hom(...HP,1.7,medir(t));const h=en(...HP,1.7,-262,372,.5);ST.cin={a:[h[0],.02,h[2]],b:h,fin:'a',w:.13};}
// ---------- 1: every morning
function primera(t){
  if(t<2.0)return portada(t);
  const u=ss(t,5.0,6.0),v=ss(t,8.25,9.3),x=HP[0]+v*2.4+ss(t,5,6)*.12;
  tomi(...TP,.94,t<4.6?{eyes:t<3?'huge':'wide',mouth:'wavy',brow:'up',lx:.55,ly:-.75,aL:[-106,372],aR:[106,372]}:t<8.2?{eyes:'wide',mouth:'flat',brow:'up',lx:.75,ly:-.8}:{eyes:'dot',mouth:'flat',brow:'skew',lx:.9,ly:-.4});
  if(u<.02){hom(...HP,1.7,medir(t));const h=en(...HP,1.7,-262,372,.5);ST.cin={a:[h[0],.02,h[2]],b:h,fin:'a',w:.13};}
  else{const w=t>6.9&&t<8.1,k={hx:lp(-70,0,u),hy:lp(200,46,u),tilt:lp(-.1,0,u),lx:t<6.6?-.7:0,ly:t<6.6?.8:.9,eyes:'dot',mouth:'line',aL:[lp(-262,-58,u),lp(322,470,u),1.6],aR:[lp(118,34,u)+(w?Math.sin(t*17)*12:0),lp(560,455,u)+(w?Math.cos(t*23)*6:0),2.6,1],libro:u>.6&&t<8.3?1:0};
    if(v>0){k.lx=.8;k.ly=0;k.walk=t*7;k.aL=[-80,600];k.aR=[92,600];}
    hom(x,0,HP[2],1.7,k);
    if(u<.75){const h=en(...HP,1.7,lp(-262,-58,u),lp(322,470,u)+50,.5);ST.cin={a:[h[0],lp(.02,h[1]-.02,ss(u,0,.75)),h[2]],b:h,fin:'a',w:.13};}}
}
// ---------- 2: he wants to come out taller; Nacho is afraid
const HQ=[-.72,0,1.3];
function puntitas(t){
  const v=ss(t,12.0,13.9),n=ss(t,NACHO,NACHO+.75),e=t<12.3,mm=t>ATAUD+.05;
  const up=e?.075+Math.max(0,Math.sin((t-9.6)*7))*.02:0;
  tomi(.1,up,2.0,.9,e?{eyes:t<10.9?'shut':'happy',mouth:t<10.9?'flat':'grin',brow:'up',lx:-.2,ly:-.6,sq:-.07-.015*Math.sin(t*9),blush:1,tilt:tiemb(t,.008),aL:[-118,600,.1],aR:[118,600,.1]}
    :mm?{eyes:'huge',mouth:'O',brow:'sad',lx:t<17.2?.4:-.8,sweat:1,aL:[-104,350],aR:[104,350],hx:tiemb(t,2.5)}:t<14.3?{eyes:'happy',mouth:'smile',brow:'up',lx:.7,blush:1,aR:[190,380]}:{eyes:'wide',mouth:t<15.2?'smile':'o',brow:'up',lx:.85});
  if(t<14){const x=HQ[0]-v*3.6,k=v<=0?{...medir(t),hx:70,hy:120,tilt:.08,lx:.8,aL:[-118,560],aR:[262,262,1.4,1],back:'R'}:{hx:0,hy:26,lx:-.8,walk:t*7,aL:[-92,600],aR:[92,600]};
    hom(x,0,HQ[2],1.85,k);if(v<=0){const h=en(...HQ,1.85,262,312,.5);ST.cin={a:[h[0],.02,h[2]],b:h,fin:'a',w:.13};}}
  else hom(-1.75,0,-.2+.3,1.85,{sil:1,glow:ss(t,16.6,17.2),lx:.6,ly:.2,hy:30},{cast:false});
  if(n>0){const h=t>14.8;nacho(lp(2.7,1.02,n),0,1.95,.94,!h?{eyes:'wide',mouth:'flat',brow:'sad',lx:-.8,walk:n<1?t*13:0,...(t>13.7?{tint:'#b9d3e2'}:{})}:{eyes:mm?'huge':'wide',mouth:t<17?'talk':'wavy',brow:'sad',lx:-.85,sweat:1,aL:[-96,408,.2],aR:[104,372],hx:tiemb(t,2),lean:-.18,...(t>13.7?{tint:'#b9d3e2'}:{})});}
}
// ---------- 3: behind the barrel
function barril(t){
  ST.oscuro=1;const q=t>=TOCA,b=ss(t,24.4,TOCA-.08),f=ss(t,21.3,21.6)*(1-ss(t,22.9,23.2)),B=[BX,1.32];
  tomi(BX,q?.1:lp(-.35,.13,ss(t,18.9,19.5))-(t>20.4&&t<21.2?.1*Math.sin((t-20.4)/.8*Math.PI):0),B[1],.84,q?{eyes:'huge',mouth:'wavy',brow:'up',lx:0,ly:-1,hx:tiemb(t,2.5),capY:-10,sweat:1,aL:[-80,420],aR:[80,420]}
    :{eyes:'wide',mouth:'flat',brow:'up',lx:t<21?-.8:t<22?.8:-.6*(1-f)+.2,ly:-.1,capY:-26,capR:.06,aL:[-84,432],aR:[84,432]},null);
  // he comes out of the fog, down the alley behind Tomi, and Tomi looks the other way
  const w=ss(t,21.9,24.6),Z=lp(-10,1.02,w),X=BX-.62*ss(t,23.6,24.6),s=2.05,c=ss(t,25.7,26.3),r=ss(t,23.6,24.5),k={sil:1-c,glow:ss(t,22.6,23.6),hx:46*r,hy:lp(20,lp(92,150,c),r),ly:1,lx:.5*r,eyes:'dot',mouth:'line',walk:w<1?t*6:0,aL:[-96,600],aR:[lp(96,128,r),lp(600,300,r),1.6,1],tilt:.08*r};
  if(t>21.9)hom(X,0,Z,s,k);
  const h=en(X,0,Z,s,128,350,.42);if(t>24.3)ST.cin={a:[BX+.02+Math.sin(t*2.1)*.06*(1-b),lp(h[1]-.12,1.60,b),1.3],b:h,fin:'a',w:.12};
}
// ---------- 4 to 9: the workshop at night
const TZ=[TX+1.25,0,-1.3],LIB=[TX+1.22,0,-.22];
function taller(t){
  ST.sky=['n','n',0];ST.niebla=[9,26,'#161c4c',0];ST.ta=1;TIN='#b4bdec';ST.luz=[TX-1.4,2.45,-.4,6+Math.sin(t*9)*.3];
  ST.door=t<ABRE?0:back(cl((t-ABRE)/1.6))*(t<37?1:1-ss(t,37,38));ST.luna=5*Math.min(1,ST.door);
  if(t<HILERA){ // to the notebook
    const w=ss(t,27.2,31.0),x=lp(TX+1.3,TX-1.62,w),hay=t<COGE+.35;
    if(t<ABRE+1.3)tomiT(x,0,.35,.8,w<1?{eyes:'wide',mouth:'flat',brow:'up',lx:-.8,ly:t<28.8?.1:-.1,walk:t*11,aL:[-96,430],aR:[96,430]}:hay?{eyes:'wide',mouth:'o',brow:'up',lx:-.85,ly:.1,aL:[lp(-110,-215,ss(t,COGE-.35,COGE)),lp(500,392,ss(t,COGE-.35,COGE)),.1]}:t<ABRE+.05?{eyes:'dot',mouth:'smile',brow:'up',lx:-.4,ly:.5,aL:[-92,470,.4,'cuaderno'],aR:[60,520]}:{eyes:'huge',mouth:'O',brow:'up',lx:.9,aL:[-92,470,.4,'cuaderno'],aR:[106,372],sweat:1});
    if(hay)ST.lib={p:[MES[0]+.42,.9,MES[2]+.12],r:[0,.25,0]};
    if(t>ABRE)hom(TX+2.0,0,-4.75,1.56,{sil:1,glow:ss(t,34.2,34.5),hy:lp(128,96,ss(t,34,35))+20,hx:-18,lx:-.6,ly:.2},{cast:false});
    return;}
  if(t<AGARRA){ // one more dummy in the row
    const c=t>=CUATRO,r=t>CAE-.1,s=r?{eyes:'huge',mouth:'O',brow:'up',lx:0,ly:t<CAE+.5?-.6:.7,sweat:1,aL:[-150,330],aR:[150,330],hx:tiemb(t,3)}
      :c?{eyes:'huge',mouth:'wavy',brow:'up',lx:0,ly:-1*ss(t,45.3,46),sweat:1,aL:[-104,600,.1],aR:[96,560,.1,'cuaderno'],hx:tiemb(t,2)}
      :{eyes:t<35.5?'wide':'dot',mouth:'flat',brow:t>42.6?'sad':'',lx:t<38.2?0:t<42.4?-.7:0,ly:0,fijo:1,bob:0,tilt:0,aL:[-104,600,.1],aR:[96,560,.1,'cuaderno'],sweat:t>39};
    tomiT(TZ[0],0,TZ[2],.8,s);
    const F=[FILA[0]+.1,FILA[1]+.1,FILA[2]+.1],x=kf(t,[[35.3,TX+2.0],[36.5,TX+2.05],[39.4,F[0]],[40.75,F[0]],[41.4,F[1]],[42.0,F[1]],[42.6,F[2]],[43.35,F[2]],[44.75,TZ[0]+.02],[60,TZ[0]+.02]]);
    let dip=0;for(const a of CUENTA)dip+=ss(t,a-.25,a+.05)*(1-ss(t,a+.5,a+.95));const B=ss(t,CUATRO-.45,CUATRO+.35),k=ss(t,CUATRO-.3,CUATRO+.25);
    const pz=ss(t,35.3,36.8);hom(x,0,lp(lp(-4.75,-2.35,pz),-1.72,ss(t,43.4,44.8)),lp(1.56,1.95,pz),{hx:0,walk:t<39.4?t*6:0,hy:lp(lp(116,150,pz)+dip*62+62*ss(t,35.2,35.6)*(1-ss(t,36.0,36.6)),262,B),ly:.9,lx:0,sil:1-k,glow:1,eyes:'big',mouth:k>.6?'smile':'line',fijo:1,tilt:.12*B*Math.sin((t-CUATRO)*1.1),aL:[lp(-90,-176,B),lp(600,520,B),1.5],aR:[lp(90,176,B),lp(600,520,B),1.6]});
    if(t>CAE){const u=cl((t-CAE)/.62),p=hop(t,CAE,CAE+.62,[TZ[0]+.28,.55,-1.0],LIB,.35);ST.ab={p:[p[0],p[1]+.004,p[2]],r:[(1-u)*2.6,0,(1-u)*-1.1],s:lp(.6,1,u)};}
    if(t>CAE+.5)ST.luz=[LIB[0]-.5,2.0,.5,7];
    return;}
  // Tomi measures him
  ST.luz=[TX+.6,3.0,1.6,8];
  const s=kf(t,[[55.35,2.02],[56.15,1.5],[56.5,1.5],[57.25,.9],[57.7,.9],[58.6,.13]]),X=TX+1.55,Z=-.35,g=ss(t,CRECE,CRECE+1.0),en0=t>55.2,hy=lp(lp(165,105,ss(t,52.4,53.5)),40,ss(t,55.3,57));
  const xt=TX+.55,h2=t>GORRO;
  tomiF(xt,h2&&t>CRECE+.9?Math.abs(Math.sin((t-CRECE-.9)*6.5))*.13:0,.45,lp(.8,.94,back(g)),t<52.95?{eyes:'wide',mouth:'flat',brow:'angry',lx:.8,ly:-.4,aR:[lp(120,226,ss(t,52.5,52.85)),lp(480,372,ss(t,52.5,52.85)),.1]}:t<MIDEL?{eyes:'dot',mouth:'smirk',brow:'angry',lx:.8,ly:-.4,aR:[226,372,.1]}
    :t<GORRO?{eyes:t<55.3?'dot':'wide',mouth:t<55.3?'shout':'smile',brow:'angry',lx:.85,ly:lp(-.7,.5,ss(t,55.6,58)),aR:[205,560,.1],aL:[-150,420]}:t<CRECE?{eyes:'wide',mouth:'o',brow:'up',lx:.85,ly:.7}:g<1?{eyes:'happy',mouth:'o',brow:'up',ly:-.3,lx:0,aL:[-150,480],aR:[150,480]}:{eyes:'happy',mouth:'grin',brow:'up',blush:1,aL:[-172,290],aR:[172,290]});
  const mh={hx:-40*(1-ss(t,55.3,56)),hy,lx:-.8,ly:.8,eyes:t<53.0?'dot':'big',mouth:t<53?'line':t<55.3?'o':'o',sweat:t>54,aL:t<MIDEL?[-136,430,1.7,1]:[-150,lp(430,500,ss(t,54,55)),1.2],aR:[150,t<MIDEL?560:430,1.6],hat:t>57.75?0:1,tilt:en0?Math.sin(t*22)*.05:0};
  if(t<GORRO)hom(X,0,Z,s,mh);
  // hat that is left
  if(t>57.75){const y=lp((825-172-40+20)/400*.9,0,Math.pow(ss(t,57.9,GORRO),1.4)),w=t>61.3&&t<62?Math.sin(t*38)*.05:t>GORRO&&t<GORRO+.5?Math.sin((t-GORRO)*26)*.12*Math.exp(-(t-GORRO)*6):0;
    put('gorro',X,y,Z+.06,c=>{c.clearRect(0,0,CW,CH);c.save();c.translate(320,800);sombreroAlto(c);c.restore();},'g',{s:lp(.92,1.25,ss(t,57.9,GORRO)),rz:w,tint:TIN,gy:0});}
  ST.puf=[t-GORRO,X,.05,Z+.1,.5];
  const hd=en(X,0,Z,s,-136,480,.5);
  if(t<MIDEL){const m=t>52.85;const a=m?[xt+226/400*.8+.02,(825-372-60)/400*.8,.62]:[hd[0],.75+Math.sin(t*3)*.03,hd[2]];ST.cin={a,b:hd,fin:'a',w:.12,c:m?[.12,-.2,0]:0};}
  else if(t<57.95){const k=ss(t,MIDEL,54.35),top=Math.max(.38,(825-172-hy+135)/400*s),A=[xt+205/400*.8+.03,.42,.6];
    ST.cin={a:[A[0]+.05,.03,.35],b:[lp(hd[0],X-.36*s,k),lp(hd[1],top,back(k)),.1],fin:'b',w:.12,c:[-.2*(1-k),0,0]};}
}
// ---------- 10: morning, very low
function abajo(t){
  ST.sky=['d','d',0];ST.niebla=[5,17,'#98a4cc',0];TIN='#e8ecff';
  const x=PU[0]+.3,z=.66,k=TOC.map(a=>t-a).filter(u=>u>-.12&&u<.16).length,c=t>67.6;
  hom(x,.12,z,.30,c?{hx:0,hy:0,eyes:'big',mouth:'smile',lx:0,ly:-.8,aL:[-96,600],aR:[96,600],fijo:1,tilt:.08*ss(t,67.6,68)}:{hy:0,hx:-10,lx:-.9,ly:-.5,eyes:'dot',mouth:'line',aL:[k||inR(t,66.7,67.5)&&Math.sin(t*20)>0?-236:-186,300,2.6,1],aR:[96,600]},{gy:.12});
}
// ---------- 11: the question, and the loop
function final(t){
  if(t>74.05)return portada(t);
  const f=ss(t,72.9,74.05),g=back(cl((t-72.95)/1.05));ST.niebla=[5.5,17,'#7885b6',1];
  const s=lp(.32,1.7,cl(g,0,1.03)),m=medir(t),x=lp(.98,HP[0],f),z=lp(1.95,HP[2],f);
  tomi(...TP,.94,f<=0?{eyes:t<71?'wink':'dot',mouth:'smile',brow:t<71?'skew':'up',lx:t<71?-.6:.8,ly:t<71?0:.7,blush:1,aL:t<71?[-170,300]:[-112,560]}:t<73.5?{eyes:'wide',mouth:'flat',brow:'up',lx:.8,ly:lp(.6,-.5,f),aL:[-110,470],aR:[110,470]}:{eyes:'huge',mouth:'wavy',brow:'up',lx:.55,ly:-.75,sweat:1,aL:[-106,372],aR:[106,372]});
  nacho(lp(-.78,-2.4,f),0,1.8,.96,{eyes:t<71?'happy':'dot',mouth:t<71?'grin':'smile',brow:'up',lx:.7,aR:t<71?[205,230,.1]:[112,560]});
  const kk={hx:lp(0,m.hx,f),hy:lp(20,m.hy,f),tilt:m.tilt*f,lx:-.8,ly:lp(0,.9,f),eyes:'dot',mouth:f<.5?'smile':'line',aL:[lp(-200,-262,f),lp(560,322,f),1.75,1],aR:[118,560],back:f>.3?'L':0};
  hom(x,0,z,s,kk);const h=en(x,0,z,s,kk.aL[0],kk.aL[1]+50*Math.min(1,s),lp(.12,.5,f));
  ST.cin={a:f>0?[h[0],.02,h[2]]:[TP[0]+.17,.05,2.3],b:h,fin:'a',w:lp(.07,.13,f)};
}
// ---------- camera. p, l: where from and to; p2, l2: end of the push; d: glide in; cut, tr: jumps
const SH=[
 {t:0,p:[.12,1.3,6.35],p2:[.12,1.33,6.15],l:[.12,1.78,2.2],l2:[.12,1.79,2.2],f:36},
 {t:2.3,d:1.5,p:[.45,1.35,8.6],p2:[.5,1.35,8.2],l:[.45,1.7,1.5],l2:[.5,1.68,1.5],f:40},
 {t:5.3,d:1.1,p:[.5,1.5,7.6],p2:[.55,1.5,7.2],l:[.5,1.75,1.5],l2:[.6,1.75,1.5],f:40},
 {t:OTRO,cut:1,tr:'PaperTear',td:.6,p:[-.2,1.0,7.6],p2:[-.2,1.05,7.2],l:[-.2,1.62,1.5],l2:[-.2,1.6,1.5],f:40},
 {t:NACHO,d:1.1,p:[.5,1.25,6.8],p2:[.5,1.22,6.0],l:[.52,1.2,1.8],l2:[.52,1.12,1.8],f:38},
 {t:BARRIL,cut:1,tr:'PaperTear',td:.6,p:[2.2,1.8,7.6],p2:[2.45,1.75,6.6],l:[2.3,1.35,.6],l2:[2.5,1.3,.6],f:40},
 {t:22.3,d:1.2,p:[BX-.1,1.75,6.4],p2:[BX-.1,1.72,5.9],l:[BX-.1,1.62,1.2],l2:[BX-.1,1.62,1.2],f:40},
 {t:25.6,d:1.0,p:[BX-.2,1.55,6.7],p2:[BX-.2,1.55,6.4],l:[BX-.2,1.95,1.1],l2:[BX-.2,2.0,1.1],f:42},
 {t:NOCHE,cut:1,tr:'PaperTear',td:.6,p:[TX+1.0,1.6,5.4],p2:[TX+.2,1.55,5.0],l:[TX+1.0,1.45,-1],l2:[TX+.1,1.4,-1],f:44},
 {t:28.8,d:1.6,p:[TX-1.3,1.6,4.6],p2:[TX-1.95,1.55,3.7],l:[TX-1.5,1.2,-.4],l2:[TX-2.0,1.05,-.4],f:44},
 {t:33.2,d:1.15,p:[TX+.9,1.5,3.2],p2:[TX+1.5,1.5,1.6],l:[TX+1.7,1.5,-4],l2:[TX+1.95,1.55,-4],f:44},
 {t:HILERA,d:1.0,p:[TX+.7,1.35,3.0],p2:[TX+.75,1.35,2.7],l:[TX+.75,1.3,-1.4],l2:[TX+.8,1.3,-1.4],f:42},
 {t:37.9,d:1.3,p:[TX-1.0,1.4,3.4],l:[TX-1.2,1.5,-1.4],p2:[TX-1.0,1.4,3.2],l2:[TX-1.1,1.5,-1.4],f:44},
 {t:41.0,d:1.0,p:[TX-.4,1.4,3.2],l:[TX-.45,1.5,-1.4],p2:[TX-.2,1.4,3.1],l2:[TX-.2,1.5,-1.4],f:44},
 {t:42.3,d:1.1,p:[TX+.75,1.4,3.1],p2:[TX+1.05,1.38,2.3],l:[TX+.75,1.45,-1.4],l2:[TX+1.1,1.42,-1.4],f:44},
 {t:44.6,d:.7,p:[TX+1.2,1.38,2.1],p2:[TX+1.22,1.38,1.6],l:[TX+1.24,1.45,-1.4],l2:[TX+1.25,1.47,-1.4],f:42},
 {t:47.1,d:1.0,p:[LIB[0],2.85,1.2],p2:[LIB[0],2.6,1.0],l:[LIB[0],.05,-.2],l2:[LIB[0],.04,-.21],f:39},
 {t:AGARRA-.35,d:1.0,p:[TX+1.05,1.7,6.0],p2:[TX+1.1,1.7,5.7],l:[TX+1.05,1.72,-.2],l2:[TX+1.1,1.7,-.2],f:44},
 {t:56.6,d:1.5,p:[TX+1.05,1.45,5.0],p2:[TX+1.05,1.35,4.6],l:[TX+1.05,1.2,0],l2:[TX+1.05,.95,0],f:42},
 {t:60.0,d:1.0,p:[TX+.85,1.35,4.7],p2:[TX+.8,1.35,4.5],l:[TX+.85,1.0,.2],l2:[TX+.8,1.0,.2],f:42},
 {t:MANANA,cut:1,tr:'PaperTear',td:.6,p:[PU[0]+.12,1.75,4.4],p2:[PU[0]+.08,1.75,3.8],l:[PU[0]+.12,2.0,0],l2:[PU[0]+.08,1.95,0],f:34},
 {t:ABAJO,d:1.3,p:[PU[0]+.22,.75,3.1],p2:[PU[0]+.26,.6,2.5],l:[PU[0]+.22,.55,.4],l2:[PU[0]+.26,.5,.5],f:38},
 {t:PREG,cut:1,tr:'PaperTear',td:.6,p:[-.06,1.35,8.5],p2:[-.04,1.35,8.2],l:[-.06,1.75,1.9],f:40},
 {t:72.85,d:1.1,p:[.12,1.3,6.35],l:[.12,1.78,2.2],f:36},
];
