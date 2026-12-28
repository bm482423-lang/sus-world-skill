let SC=1; // scale of the next character
const KITS=[],GLB=['carro','carrot','mono','portico','silla','farola','vecina'].map(n=>`sculta/${n}.glb`);
LOOKS.tomi.scarf='#e2303a';LOOKS.nacho.scarf='#2c7be5';
const LOOP=71.9,inR=(t,a,b)=>t>=a&&t<b;
// moments
const AGUA=3.75,SH1=6.3,TOC=[9.68,10.02,10.36],CARTEL=12.75,GANO=15.3,NACHO=18.5,NOCHE=21.9,OREJA=23.95,VOZ=28.98,GASP=30.15,GRITA=32.4,NIEGA=33.5,DEDOS=36.0,D1=37.0,D2=38.25,FUERA=39.9,ABRE=41.0,DENTRO=43.95,CARA=46.0,HABLA=48.3,ASOMA=53.7,CIERRA=56.3,DUERME=60.3,DIA=62.05,SH2=65.05,TOC2=[66.92,67.22,67.5],VOZ2=69.9,SALTA=70.75;
let ST={},TIN='#fff';
const mk1=(who,key)=>(x,y,z,k,s,gy)=>{SC=k;C(who,key,x,y,z,s,gy===undefined?(y>.3?null:0):gy,s.tint||TIN);SC=1;};
const tomi=mk1('tomi','tomi'),pablo=mk1('pablo','pablo'),nacho=mk1('nacho','nacho'),copia=mk1('tomi','copia');
const tiemb=(t,k=3)=>Math.sin(t*46)*k;
// where a character at (x,y,z,s) must put the hand so that it covers the world point w, seen from the camera
const toca=(w,x,y,z,s)=>{const c=cam.position,k=(c.z-z)/Math.max(.1,c.z-w[2]);return[(c.x+(w[0]-c.x)*k-x)/s*400,825-(c.y+(w[1]-c.y)*k-y)/s*400];};
const golpe=(t,L)=>{let v=0;for(const a of L){const u=t-a;if(u>=0&&u<.6)v+=Math.exp(-u*11)*Math.cos(u*42);}return cl(v,-1,1);};
const MP=[.36,1.30,.0]; // where the man's hand rests on the lid
const PX=1.12,PZ=.42,PS=1.2;
// the man with his left hand on the lid. p may bring its own arms
const hombre=(t,p,x=PX,y=0,z=PZ,m=1)=>{const w=toca(MP,x,y,z,PS),q=p.aL||w;pablo(x,y,z,PS,{lx:-.3,aR:[118,560],...p,aL:[lp(q[0],w[0],m)+(p.tb?tiemb(t,1.6):0),lp(q[1],w[1],m),.12]});};
const labio=(x=30,y=345)=>[x,y,1.2]; // finger to the lips
function acts(t){
  ST={sky:['d','d',0],niebla:[8,30,'#c3d0f0',1]};TIN='#fff';
  if(t<NOCHE)dia1(t);else if(t<DIA)noche(t);else dia2(t);
  if(!DRY)stepCarro(PL,t,ST,cam);}
// pose of the cover, also the last picture
const TP=[-.24,0,1.6];
const portada=t=>{tomi(...TP,.94,{eyes:'huge',mouth:'wavy',brow:'sad',lx:.15,ly:.05,sweat:1,aL:[-104,372],aR:[104,372]});hombre(t,{eyes:'huge',mouth:'O',brow:'up',lx:-.5,ly:.2,aR:labio(-6,350)},.7);};
// ---------- 1: foggy morning
function dia1(t){
  ST.gol=golpe(t,TOC);const tc=t>=TOC[0];
  if(t<1.5){portada(t);return;}
  // Tomi: from the cover to the left of the boot, with a glass of water
  const e=ss(t,1.75,2.7),a=ss(t,AGUA,4.8),x=lp(lp(-.24,-1.0,e),-.42,a),z=lp(lp(1.6,1.25,e),.95,a),b=ss(t,TOC[0],TOC[0]+.35),n=ss(t,NACHO-.2,NACHO+.6);let p;
  const V=[96,400,.4,'vaso'];
  if(t<AGUA)p={eyes:'wide',mouth:t<2.7?'wavy':'flat',brow:t<2.7?'sad':'skew',lx:.8,walk:e<1?t*13:0,aL:[-112,560],aR:t>2.4?V:[112,560]};
  else if(t<SH1)p={eyes:'dot',mouth:t>5.15?'talk':'smile',brow:'up',lx:.85,ly:-.4,walk:a<1?t*13:0,aL:[-112,560],aR:[lp(96,170,ss(t,4.6,5.1)),lp(400,330,ss(t,4.6,5.1)),.3,'vaso']};
  else if(t<TOC[0])p={eyes:t<7.2?'huge':'wide',mouth:t<6.55?'O':'zip',brow:t<7.2?'up':'sad',lx:.85,ly:-.4,sweat:t>7.2?1:0,aL:[-112,560],aR:V};
  else if(t<CARTEL+.6)p={eyes:'huge',mouth:t<TOC[2]+.5?'O':'wavy',brow:'up',lx:.45,ly:.5,sweat:1,aL:[-104,372],aR:[104,372],hx:tiemb(t,2.5)};
  else if(t<NACHO)p={eyes:'wide',mouth:'flat',brow:'sad',lx:.8,ly:t<GANO?-.9:-.4,aL:[-112,560],aR:[112,560]};
  else p={eyes:t<20.2?'dot':'wide',mouth:'flat',brow:'skew',lx:t<20.4?-.8:.8,ly:-.1,aL:[-112,560],aR:[112,560]};
  tomi(lp(x-.12*b,-.36,n),0,lp(z+.2*b,1.0,n),.92,p);
  // the man
  let q;
  if(t<AGUA+.8)q={eyes:'wide',mouth:'flat',brow:'sad',lx:-.3+.8*Math.sin(t*2.4),ly:.1,tb:1};
  else if(t<SH1)q={eyes:'wide',mouth:'wavy',brow:'sad',lx:-.8,ly:.35,tb:1};
  else if(t<8.7)q={eyes:'huge',mouth:'o',brow:'angry',lx:-.8,ly:.35,lean:-.35,tb:1,aR:labio()};
  else if(t<CARTEL)q={eyes:tc?'huge':'wide',mouth:tc?'wavy':'flat',brow:tc?'sad':'up',lx:-.5,ly:tc?.7:.3,sweat:1,tb:1,aR:t<TOC[0]?labio():[60,lp(345,470,ss(t,TOC[0],TOC[0]+.3)),.6]};
  else if(t<GANO)q={eyes:'half',mouth:'flat',brow:'sad',lx:-.2,ly:.2,tb:1};
  else if(t<NACHO){const c=Math.max(0,Math.sin((t-GANO)*2.1));q={eyes:c>.75?'shut':'half',mouth:'flat',brow:'sad',lx:-.2,ly:.4,hy:c*16,tilt:.1*c,tb:1};}
  else q={eyes:'wide',mouth:'flat',brow:'sad',lx:-.7,ly:.1,tb:1};
  hombre(t,q,lp(.7,PX,ss(t,1.5,2.6)));
  if(t>NACHO-.3){const k=ss(t,NACHO-.3,NACHO+.75),r=inR(t,19.2,19.8)||t>21.4;nacho(lp(-3.6,-1.28,k),0,1.15,.94,{eyes:r?'happy':'dot',mouth:r?'gap':k<1?'smile':t<21.4?'talk':'grin',brow:'up',lx:.8,walk:k<1?t*14:0,aL:[-60,430],aR:t>19.8?[190,330,.2]:[64,430]});}
}
// ---------- 2: night
function noche(t){
  ST.sky=['n','n',0];ST.noche=1;ST.oscuro=1;ST.niebla=[8,24,'#13225a',.8];TIN='#b9c9f6';ST.luz=[1.5,3.0,2.2,7];
  const ab=t<CIERRA-.12?.06*pop(t,ABRE-.05,.12)+.94*ss(t,ABRE+.35,43.9):1-cl((t-CIERRA+.12)/.12);ST.ab=t<ABRE-.05?0:ab;ST.frio=ST.ab*ss(t,41.4,43.5);
  ST.gol=golpe(t,[VOZ,29.35])*.45+golpe(t,[CIERRA]);
  const cl1=inR(t,DEDOS+.35,FUERA+.6);
  // Tomi
  const en=ss(t,NOCHE+.1,23.6),o=ss(t,OREJA-.1,24.7),s=ss(t,GASP,GASP+.45),g=ss(t,35.6,36.2),bk=ss(t,FUERA+.2,FUERA+.9),cz=ss(t,55.5,56.1);let x=lp(-2.5,-1.0,en),z=1.0,p;
  x=lp(x,-.38,o);z=lp(z,.34,o);x=lp(x,-.6,s);z=lp(z,.8,s);x=lp(x,-.3,g);z=lp(z,.55,g);x=lp(x,-.98,bk);z=lp(z,.95,bk);x=lp(x,-.42,cz);z=lp(z,.5,cz);
  const m1=toca([-.80,1.12,.05],x,0,z,.92),m2=toca([.16,1.08,.05],x,0,z,.92);
  if(t<OREJA)p={eyes:'wide',mouth:'flat',brow:'sad',lx:.8,lean:-.15,walk:en<1?t*9:0,aL:[-90,440],aR:[90,440]};
  else if(t<GASP)p={eyes:t<VOZ?(inR(t,26.3,VOZ)?'dot':'wide'):'huge',mouth:inR(t,25.5,26.4)?'talk':t<VOZ?'flat':'O',brow:'up',lx:t<VOZ?.5:-.1,ly:t<VOZ?.3:0,lean:.5*o,tilt:.34*o,walk:o<1?t*10:0,aL:[-120,520],aR:[m2[0]-20,m2[1],.1]};
  else if(t<NIEGA)p={eyes:t<30.75?'huge':'wide',mouth:t<30.7?'O':t<GRITA?'talk':t<33.1?'shout':'frown',brow:t<30.7?'up':'angry',lx:t<30.7?0:.8,ly:t<30.7?0:-.4,red:t>GRITA?.25:0,aL:[-150,440],aR:t<30.7?[104,372]:[215,330,.1]};
  else if(t<FUERA)p={eyes:'wide',mouth:'frown',brow:'angry',lx:.8,ly:t<DEDOS?-.4:.1,aL:[-140,470],aR:t<DEDOS-.3?[215,360,.1]:[m2[0]+30,m2[1],.1]};
  else if(t<ABRE+.3)p={eyes:'wide',mouth:'o',brow:'up',lx:.5,ly:.3,aL:[-180,360],aR:[180,360],walk:bk<1?t*14:0};
  else if(t<CARA)p={eyes:'wide',mouth:t<DENTRO?'o':'flat',brow:'up',lx:.7,ly:.1,aL:[-104,540],aR:[104,540]};
  else if(t<55.5)p={eyes:'huge',mouth:t<HABLA?'O':'wavy',brow:'up',lx:t<HABLA?.7:t<ASOMA?.9:.6,ly:-.05,sweat:1,aL:[-104,372],aR:[104,372],hx:tiemb(t,2)};
  else if(t<CIERRA)p={eyes:'squint',mouth:'shout',brow:'angry',lx:.5,walk:cz<1?t*16:0,aL:[m1[0],lp(140,m1[1],ss(t,56.12,CIERRA)),.1],aR:[m2[0],lp(140,m2[1],ss(t,56.12,CIERRA)),.1]};
  else p={eyes:t<57.4?'huge':'wide',mouth:t<57.4?'O':'wavy',brow:t<57.4?'up':'sad',lx:t<59.6?0:.7,ly:t<59.6?.1:.3,sweat:1,aL:[m1[0],m1[1],.1],aR:[m2[0],m2[1],.1],hx:tiemb(t,1.5)};
  if(!cl1)tomi(x,0,z,.92,p);
  // the man
  const f=ss(t,DUERME,61.1),off=ss(t,FUERA,FUERA+.25);let q,m=1-off;
  if(t<GASP+.4){const c=t<VOZ?Math.max(0,Math.sin((t-22)*1.5)):0;q={eyes:t<VOZ-.6?(c>.5?'shut':'half'):'huge',mouth:t<VOZ?'flat':'wavy',brow:'sad',lx:-.7,ly:.4,hy:c*14,tilt:.12*c,tb:1,aR:t>VOZ?labio():[118,560]};}
  else if(t<NIEGA)q={eyes:'huge',mouth:'wavy',brow:'sad',lx:-.8,ly:.35,sweat:1,tb:1,aR:t<GRITA?labio():[150,330,.2]};
  else if(t<FUERA)q={eyes:'wet',mouth:t<34.9?'frown':'cry',brow:'sad',lx:t<34.9?1.0*Math.sin((t-NIEGA)*11):-.4,ly:.2,tilt:t<34.9?.10*Math.sin((t-NIEGA)*11):0,tear:1,tb:1,aR:[118,520]};
  else if(t<HABLA)q={eyes:'huge',mouth:'O',brow:'up',lx:-.7,ly:.3,tear:t<ABRE?1:0,sweat:1,aL:[-150,330],aR:[150,300]};
  else if(t<55.5)q={eyes:t<ASOMA?'wet':'huge',mouth:inR(t,50.1,53.0)||inR(t,53.3,55.4)?'talk':'frown',brow:'sad',lx:-.75,ly:.25,tear:t<ASOMA?1:0,aL:t<50.1?[-120,540]:[-205,350+10*Math.sin(t*6)],aR:[118,540]};
  else if(t<57.6)q={eyes:'squint',mouth:'wavy',brow:'sad',aL:[-150,300],aR:[150,300]};
  else if(f<=0)q={eyes:'half',mouth:'o',brow:'sad',lx:-.6,ly:.2,tilt:.12,aL:[-112,570]};
  else q={eyes:'shut',mouth:t>61?'o':'flat',brow:'',tilt:.12+.16*f,hy:18*f,kneel:f>.35?1:0,aL:[-90,lp(570,600,f)],aR:[90,lp(560,600,f)]};
  const w=t>=FUERA?1-off:1;const px=lp(PX,1.18,ss(t,FUERA+.1,FUERA+.8));
  if(!cl1)hombre(t,q,px,-.37*f,PZ,w);
  // what is inside
  if(ST.ab>.25){const r=ss(t,43.0,44.6),a=ss(t,ASOMA,54.9),v=cl((t-CARA)/.5),cs=lp(.9,1.04,a),cy=lp(lp(-.36,.02,r),-.12,a)-.6*ss(t,55.85,56.15);
    copia(0,cy,lp(-.5,-.16,a),cs,{fijo:1,bob:0,ojo:t<44.2?0.02:lp(.12,1,ss(t,44.25,44.6)),osc:1-v*.93,eyes:'dot',brow:'',mouth:'grin',tilt:lp(0,-.2,ss(t,46.9,48.0))*(1-a),lx:0,ly:0,tint:'#dce9ff',aL:[lp(-90,-215,a),lp(560,430,a),.2],aR:[lp(90,215,a),lp(560,430,a),.2],corte:765-(.5-cy)/cs*400},null);}
  // the fingers, one by one
  if(cl1){const f1=back(cl((t-D1)/.35)),f2=back(cl((t-D2)/.35)),k=t<D1-.55?0:1;ST.mano={p:[MP[0]-.02,1.33,.2],s:.92,tint:'#cdd8fb',f:[f1,f2,0,0],w:cl((t-FUERA)/.22),d:t<D1-.5?-1:t<D2-.42?0:1,k:t<D1-.5?0:t<D1-.1?ss(t,D1-.5,D1-.12):inR(t,D2-.42,D2-.05)?lp(.72,1,ss(t,D2-.42,D2-.05)):1,tb:t<FUERA?3+3*ss(t,38.9,FUERA):0};}
}
// ---------- 3: morning again
function dia2(t){
  ST.gol=golpe(t,TOC2)+golpe(t,[VOZ2])*.4+golpe(t,[SALTA+.34])*.7;const kn=t>=TOC2[0],j=ss(t,SALTA+.35,72.0);
  if(t>=72.75){portada(t);if(t<73.2)nac();return;}
  const x=lp(-.42,-.24,j),z=lp(.5,1.6,j),w=toca([.16,1.08,.05],-.42,0,.5,.92),W=[lp(w[0],104,j),lp(w[1],372,j),.12];let p;
  if(t<SH2){const c=Math.max(0,Math.sin((t-61.6)*2.2));p={eyes:t<63.6?(c>.7?'shut':'half'):'wide',mouth:'flat',brow:'sad',lx:t<63.6?0:-.8,ly:.2,hy:t<63.6?c*12:0,ojeras:1,aL:[-112,560],aR:W};}
  else if(t<TOC2[0])p={eyes:'huge',mouth:t<66?'o':'wavy',brow:t<66?'angry':'sad',lx:-.8,ly:0,ojeras:1,sweat:1,aL:t<66.3?[-30,345,1.2]:[-112,520],aR:W};
  else if(j<=0)p={eyes:'huge',mouth:t<VOZ2?'wavy':'O',brow:'up',lx:t<VOZ2?.3:0,ly:t<VOZ2?.5:.1,ojeras:1,sweat:1,aL:[-104,372],aR:W,hx:tiemb(t,2)};
  else p={eyes:'huge',mouth:'wavy',brow:'sad',lx:.15*j,ly:.05,sweat:1,walk:j<1?t*13:0,aL:[-104,372],aR:W};
  tomi(x,0,z,lp(.92,.94,j),p);
  nac();
  // the man sleeps; at the second "Ábreme" he jumps up and puts his hand back
  const u=ss(t,SALTA,SALTA+.35);
  if(t<SALTA)hombre(t,{eyes:t<VOZ2+.25?'shut':'huge',mouth:t<VOZ2+.25?'o':'flat',brow:t<VOZ2+.25?'':'up',lx:-.6,tilt:t<VOZ2+.25?.28:0,hy:18,kneel:1,aL:[-90,600],aR:[90,600]},1.18,-.37,PZ,0);
  else hombre(t,{eyes:'huge',mouth:'O',brow:'up',lx:-.5,ly:.2,aL:[-150,250],aR:t>71.5?labio(-6,350):[150,280]},lp(1.18,.7,ss(t,SALTA,71.6)),Math.sin(u*Math.PI)*.2-.37*(1-u),PZ,u);
  function nac(){const k=ss(t,62.5,63.45),h=ss(t,71.1,72.0);nacho(lp(lp(-3.4,-1.2,k),-2.1,h),0,.95,.94,t<SH2?{eyes:'dot',mouth:t>63.6?'talk':'smile',brow:'up',lx:.8,walk:k<1?t*13:0,aL:[-112,540],aR:t>64.2?[180,380,.2]:[112,540]}:t<TOC2[0]?{eyes:'wide',mouth:t<66?'o':'zip',brow:'up',lx:.8,aL:[-112,540],aR:t>66.2?[24,350,1.2]:[112,540]}:{eyes:'huge',mouth:t<VOZ2?'wavy':'O',brow:'up',lx:.8,ly:.2,sweat:1,aL:[-104,372],aR:[104,372],hx:tiemb(t,2),walk:h>0&&h<1?t*12:0});}
}
// ---------- camera. p, l: where from and to; p2, l2: end of the push; d: glide in; cut, tr: jumps
const SH=[
 {t:0,p:[0,1.35,4.86],p2:[0,1.35,4.74],l:[0,1.37,1.6],f:36},
 {t:1.5,d:1.5,p:[.12,1.6,9.0],p2:[.14,1.55,8.4],l:[.12,1.55,0],l2:[.14,1.45,0],f:38},
 {t:4.0,d:1.5,p:[.32,1.45,7.2],p2:[.28,1.45,7.2],l:[.3,1.28,.4],l2:[.26,1.28,.4],f:38},
 {t:8.7,d:1.0,p:[.24,1.5,8.0],p2:[.24,1.45,7.7],l:[.24,1.28,.2],l2:[.24,1.24,.2],f:38},
 {t:CARTEL,d:1.4,p:[.1,1.9,8.4],p2:[.1,2.0,8.0],l:[.1,2.35,-1.4],l2:[.1,2.45,-1.4],f:38},
 {t:GANO,d:1.3,p:[.85,1.45,5.9],p2:[.95,1.4,5.0],l:[.85,1.32,.4],l2:[.95,1.35,.4],f:38},
 {t:NACHO-.1,d:1.2,p:[-.1,1.5,9.7],p2:[-.1,1.47,9.4],l:[-.12,1.42,.6],l2:[-.12,1.38,.6],f:38},
 {t:NOCHE,cut:1,tr:'PaperTear',td:.6,p:[0,1.55,8.0],p2:[0,1.5,7.3],l:[0,1.45,.2],l2:[0,1.35,.2],f:38},
 {t:OREJA,d:1.4,p:[-.05,1.4,5.6],p2:[-.12,1.35,4.5],l:[-.05,1.18,.3],l2:[-.12,1.16,.3],f:38},
 {t:GASP,d:.9,p:[.26,1.45,7.8],p2:[.26,1.42,7.4],l:[.26,1.3,.4],l2:[.26,1.3,.4],f:38},
 {t:NIEGA,d:1.0,p:[.85,1.5,4.9],p2:[.92,1.5,4.4],l:[.85,1.42,.4],l2:[.92,1.45,.4],f:38},
 {t:DEDOS-.1,d:.9,p:[.3,1.75,2.1],p2:[.3,1.72,1.95],l:[.3,1.3,.1],l2:[.3,1.3,.1],f:38},
 {t:FUERA+.25,d:1.1,p:[.07,1.5,8.8],p2:[.07,1.5,8.5],l:[.05,1.32,.2],l2:[.03,1.3,.2],f:38},
 {t:43.3,d:1.7,p:[0,1.45,4.2],p2:[0,1.38,3.1],l:[0,1.18,-.3],l2:[0,1.17,-.4],f:38},
 {t:HABLA-.1,d:1.3,p:[.62,1.5,5.4],p2:[.64,1.48,5.0],l:[.62,1.38,.2],l2:[.64,1.38,.2],f:38},
 {t:ASOMA-.2,d:1.2,p:[.08,1.45,8.8],p2:[.08,1.42,8.5],l:[.08,1.3,.2],l2:[.08,1.3,.2],f:38},
 {t:57.2,d:1.2,sh:CIERRA,p:[-.2,1.4,5.2],p2:[-.2,1.35,4.7],l:[-.2,1.2,.4],l2:[-.2,1.2,.4],f:38},
 {t:59.8,d:1.2,p:[.35,1.35,7.4],p2:[.4,1.3,7.0],l:[.35,1.15,.3],l2:[.4,1.12,.3],f:38},
 {t:DIA,cut:1,tr:'PaperTear',td:.6,p:[-.05,1.5,9.2],p2:[-.06,1.45,9.1],l:[-.05,1.38,.4],l2:[-.08,1.3,.4],f:38},
 {t:66.6,d:1.2,p:[-.08,1.4,9.0],p2:[-.08,1.35,8.0],l:[-.08,1.22,.3],l2:[-.1,1.18,.3],f:38},
 {t:70.6,d:.7,p:[0,1.4,7.8],p2:[0,1.38,7.6],l:[0,1.25,.4],l2:[0,1.25,.4],f:37},
 {t:71.75,d:1.1,p:[0,1.35,4.86],l:[0,1.37,1.6],f:36},
];
