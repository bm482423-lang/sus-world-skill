let SC=1; // scale of the next character
const KITS=[],GLB=['maquina','recreativa','mostrador','manota'].map(n=>`sculta/${n}.glb`);
for(const k in LOOKS)delete LOOKS[k].scarf;
const LOOP=71.95,inR=(t,a,b)=>t>=a&&t<b;
// moments (seconds of the voice)
const DEMO=4.41,BAILA=5.25,FONDO=6.3,ULT=10.5,CAE=11.62,VOLT=13.05,OTRA=15.1,CAE2=16.0,RIEN=18.0,NUNCA=19.8,DENUEVO=21.7,SALTA=24.0,REC=25.95,PERO=27.2,CERCA=29.4,NACHO=30.4,JALA=32.6,FUERA=33.1,SIGUE=37.6,P1=39.8,P2=41.15,DETRAS=42.2,GRITA=43.6,OJOS=47.0,ATR=49.45,PISA=51.3,CHILLA=52.4,ENCI=55.75,PQ=56.4,HUYE=59.5,HOY=61.7,TODOS=63.0,FTE=65.05,NOCHE=66.2,APAGA=68.05,VA=69.2;
let ST={},TIN='#fff';
const mk1=(who,key)=>(x,y,z,k,s,gy)=>{SC=k;C(who,key,x,y,z,s,gy===undefined?0:gy,s.tint||TIN);SC=1;};
const tomi0=mk1('tomi','tomi'),nacho=mk1('nacho','nacho'),ramon=mk1('ramon','ramon');
const tomi=(x,y,z,k,s)=>tomi0(x,PY+y,z,k,s,PY); // always on the pad
const EX=[['x2',-1.2,.6],['x3',1.2,.6],['x5',-1.25,-1.95+.9],['x4',1.3,-1.0]].map(([w,x,z])=>({f:mk1(w,w),x,z}));
const tiemb=(t,k=3)=>Math.sin(t*46)*k;
const BAJA=[[-112,560],[112,560]];
const TOM=.92,RAM=1.12,NAC=.94;
// ---------- the dance, 120 beats a minute. The thing behind copies the very same poses
const SEQ='lrlfrlrf',DX={l:[-.3,0],r:[.3,0],f:[0,.3],b:[0,-.6],c:[0,0]};
const BR={l:[[-215,250,.2],[70,470]],r:[[-70,470],[215,250,.2]],f:[[-165,215,.3],[165,215,.3]],c:[[-150,430],[150,430]],b:[[-190,360],[190,360]]};
function baile(t,o={}){const b=t/.5,i=Math.floor(b),u=b-i,k=n=>o.f&&n>=o.f?o.fk:SEQ[((n%8)+8)%8];const A=k(i-1),B=k(i),e=ss(u,0,.55),m=(p,q)=>p.map((v,j)=>lp(v,q[j]??.32,e));
  return{d:B,x:lp(DX[A][0],DX[B][0],e),z:lp(DX[A][1],DX[B][1],e),y:Math.sin(Math.PI*cl(u*1.9))*.1,aL:m([...BR[A][0],.32].slice(0,3),[...BR[B][0],.32].slice(0,3)),aR:m([...BR[A][1],.32].slice(0,3),[...BR[B][1],.32].slice(0,3)),lean:lp(DX[A][0],DX[B][0],e)*.55,tilt:lp(DX[A][0],DX[B][0],e)*.3,pk:Math.exp(-u*2.2)};}
const pisa=(b,a=1)=>{ST.paso=b.d;ST.pk=b.pk;ST.holo={k:b.d,a:a*(.35+.65*b.pk),s:.72+.2*b.pk};};
const bicho=(x,z,k,s,y=0)=>{put('algo',x,y,z,g=>algo(g,s,NOW,CW,CH),JSON.stringify(s,(q,v)=>typeof v==='number'?Math.round(v*100)/100:v),{s:k,tint:'#fff',cast:false});};
const guino=t=>Math.abs((t%2.7)-1.3)<.06?.1:1;
function acts(t){
  ST={sky:['a','a',0],niebla:[8,22,'#22144f',0],on:1};TIN='#fff';
  if(t<OTRA)uno(t);else if(t<PERO)dos(t);else if(t<FUERA)tres(t);else if(t<ENCI)oscuro(t);else if(t<NOCHE)claro(t);else if(t<LOOP)noche(t);else portada(t);
  if(!DRY)stepSala(PL,t,ST,cam);}
// ---------- cover, also the last picture
const CX=-.12;
function portada(t){tomi(CX,0,0,.94,{eyes:'huge',mouth:'wavy',brow:'sad',lx:.75,ly:-.1,sweat:1,hx:tiemb(t,1.2),aL:[-150,430],aR:[150,430]});
  bicho(.88,-2.9,1.08,{o:guino(t+1),aL:[-190,230],aR:[170,250],f:62,k:'#8f63ea',tilt:.08*Math.sin(t*2)});ST.niebla=[4.5,13,'#1c1044',.35];ST.cart=.06;}
// ---------- 1: the step nobody likes, the thing far away, the fall
function uno(t){
  if(t<1.35){portada(t);return;}
  const e=ss(t,1.35,2.2),fr=ss(t,CAE,CAE+1.2);ST.sky=['a','b',.75*fr];ST.niebla=[lp(4.5,8,e),lp(13,lp(22,17,fr),e),'#1c1044',.35+.2*fr];ST.cart=lp(.06,1,e);
  let p,x=0,y=0,z=0,rz=0;
  if(t<BAILA){const b=baile(t),q=t>=3.95; // the machine shows its steps; the last one is always the same
    if(!q){pisa(b,e);ST.hp=[.6,2.4,.2,.8];x=lp(CX,b.x*.5,e);y=b.y*e*.6;p={eyes:t<2.3?'wide':'dot',mouth:'flat',brow:'up',lx:.5,ly:0,aL:b.aL,aR:b.aR,lean:b.lean,tilt:b.tilt};}
    else{const k=pop(t,DEMO-.05,.25);ST.paso='b';ST.pk=.6+.4*Math.sin(t*14);ST.holo={k:'b',txt:'ATRÁS',a:cl(k),s:.6+.42*k};ST.hp=[.8,1.85,.3];x=-.22*ss(t,3.95,4.4);p={eyes:t<DEMO?'dot':'wide',mouth:t<DEMO?'flat':'wavy',brow:'sad',lx:.85,ly:-.2,sweat:1,aL:BAJA[0],aR:BAJA[1]};}}
  else if(t<ULT){const b=baile(t);pisa(b);ST.hp=[-.66,2.42,.2,.72];x=-.3+b.x*.75;y=b.y;z=b.z*.6;p={eyes:t<8.2?'happy':'wide',mouth:t<8.2?'smile':'flat',brow:t<8.2?'up':'sad',lx:t<8.2?0:.4,aL:b.aL,aR:b.aR,lean:b.lean,tilt:b.tilt};}
  else if(t<CAE){const k=ss(t,10.95,11.4);ST.paso='b';ST.pk=1;ST.holo={k:'b',txt:'ATRÁS',a:1,s:.95+.06*Math.sin(t*14)};ST.hp=[-.72,2.2,.2,.8];x=-.3*(1-k);z=-.62*k;y=.26*Math.sin(Math.PI*cl((t-10.95)/.5));p={eyes:'wide',mouth:'O',brow:'up',lx:0,ly:.2,aL:[-200,330],aR:[200,330],lean:.1*k};}
  else if(t<VOLT+.1){const u=t-CAE,h=ss(u,0,.3);rz=1.36*h;x=.62*h;z=-.62+.3*h;y=.42*Math.sin(Math.PI*cl(u/.3))*.4+.16*h;ST.paso='b';ST.pk=Math.max(0,1-u);p={eyes:u<.9?'squint':'line',mouth:u<.6?'shout':'wavy',brow:'sad',aL:[-190,300+40*Math.sin(t*20)*Math.exp(-u*3)],aR:[190,330]};}
  else{const u=ss(t,VOLT+.1,VOLT+.5);rz=1.36*(1-u);x=lp(.62,-.2,u);z=-.32;y=.16*(1-u);const m=t>13.7;p={sit:1,eyes:t<14.2?'wide':'huge',mouth:t<14.2?'o':'wavy',brow:'sad',lx:m?.9*Math.sin((t-13.7)*3.4+1.2):.8,ly:-.25,sweat:1,aL:[-150,640],aR:[150,640]};}
  tomi(x,y,z,TOM,{...p,rz});
  // far away in the dark, the same dance
  const a=ss(t,FONDO,7.4);
  if(t>FONDO-.1&&t<CAE+.45){const b=t<ULT?baile(t):{x:0,y:0,aL:[-190,330],aR:[190,330],lean:0,tilt:0},q=1-ss(t,CAE,CAE+.4);bicho(.72+b.x*.7,lp(-9.4,-7.2,a)-(1-q)*2.4,1.12,{o:t>8.05?ss(t,8.05,8.3)*guino(t)*q:0,aL:b.aL,aR:b.aR,lean:b.lean,tilt:b.tilt,k:'#'+mzc('#1c1044','#8f63ea',a*q).getHexString()},b.y);}
  if(t>CAE&&t<CAE+1.0){const k=ss(t,CAE+.12,CAE+.95);ST.mano=[-.25,.02,-1.9-5*k,1.05,0,1];ST.huellas='#4a3790';} // a glimpse of what he tripped on
}
// ---------- 2: it always happens there; the record without that step
function dos(t){
  ST.sky=['b','a',ss(t,RIEN-.8,RIEN)*.5];ST.niebla=[8.5,20,'#1a0f40',.5];
  let p,x=0,y=0,z=0,rz=0;const lev=ss(t,OTRA,15.45);
  if(t<15.5){x=lp(-.2,0,lev);z=lp(-.32,0,lev);p={eyes:'dot',mouth:'flat',brow:'sad',aL:[-150,430],aR:[150,430],lx:.2};}
  else if(t<CAE2){const k=ss(t,15.5,15.85);ST.paso='b';ST.pk=1;ST.holo={k:'b',txt:'ATRÁS',a:1,s:.95};ST.hp=[-.72,2.2,.2,.8];z=-.62*k;y=.24*Math.sin(Math.PI*k);p={eyes:'wide',mouth:'O',brow:'up',aL:[-200,330],aR:[200,330]};}
  else if(t<NUNCA){const u=t-CAE2,h=ss(u,0,.3);rz=1.36*h;x=.55*h;z=-.62+.3*h;y=.16*h;ST.paso='b';ST.pk=Math.max(0,1-u);p={eyes:u<1?'squint':'line',mouth:u<.7?'shout':'frown',brow:'sad',blush:u>2,aL:[-170,360],aR:[190,330]};}
  else if(t<DENUEVO){const u=ss(t,NUNCA,NUNCA+.4);rz=1.36*(1-u);x=lp(.55,-.28,u);z=lp(-.32,.1,u);y=.16*(1-u);p={eyes:t<21.1?'wide':'squint',mouth:t<21.1?'frown':'flat',brow:t<21.1?'sad':'angry',lx:.8,ly:-.2,aL:BAJA[0],aR:BAJA[1]};}
  else if(t<SALTA-.5){const b=baile(t);pisa(b,.8);ST.hp=[-.66,2.42,.2,.72];x=-.12+b.x*.8;y=b.y;z=b.z*.7;p={eyes:'squint',mouth:'smile',brow:'angry',aL:b.aL,aR:b.aR,lean:b.lean,tilt:b.tilt};}
  else if(t<REC){const s=ss(t,24.15,24.35),j=Math.sin(Math.PI*cl((t-24.2)/.5));ST.paso='b';ST.pk=.6+.4*Math.sin(t*16);ST.holo={k:'b',txt:'ATRÁS',a:1-ss(t,25.5,25.85),s:.95+.08*Math.sin(t*16)};ST.hp=[-.62,2.2,.2,.85];y=.34*j;z=.3*s;x=.12;p={eyes:t<24.2?'dot':t<25?'shut':'squint',mouth:t<24.2?'flat':'grin',brow:'angry',lx:-.8*(1-s),tilt:s*.08,aL:s>.5?[52,470,.5]:[-140,420],aR:s>.5?[-52,490,.5]:[140,420]};}
  else{const j=Math.abs(Math.sin((t-REC)*6.3));y=.16*j;x=.05;z=.3;p={eyes:'happy',mouth:'grin',brow:'up',aL:[-160,170+20*j],aR:[160,170+20*j]};}
  tomi(x,y,z,TOM,{...p,rz});
  if(t>=NUNCA+.1&&t<DENUEVO){ST.holo={k:'rec',txt:'RÉCORD|9999',c:'#ffd21f',a:ss(t,NUNCA+.1,NUNCA+.4),s:1};ST.hp=[.62,1.85,.3,1.0];}
  if(t>=REC){ST.holo={k:'rec',txt:'¡NUEVO|RÉCORD!',c:'#ffd21f',a:1,s:pop(t,REC,.25)};ST.hp=[0,3.98,0,2.0];ST.fk=4;ST.fc='#ffd21f';}
  if(t>=REC-.05)ST.conf=t-REC;
  publico(t,t>=REC?'fiesta':t>=RIEN-.15&&t<NUNCA+.4?'rie':'mira',1.5*(t<19?1-ss(t,16.6,17.8):ss(t,19.9,20.7)*(1-ss(t,25.2,REC))));
}
// people around the machine
function publico(t,m,k=0){const L=[...EX.slice(0,2)];
  L.forEach((e,i)=>{const j=Math.abs(Math.sin(t*(m==='rie'?9:6.3)+i)),r=m==='rie',f=m==='fiesta',d=e.x<0?1:-1;
    e.f(e.x+(i?1:-1)*k,(f?.12:r?.03:0)*j,e.z,.86,{eyes:r||f?'happy':m==='susto'?'huge':'dot',mouth:r||f?'grin':m==='susto'?'o':'smile',brow:'up',lx:d*.7,ly:0,tilt:r?.1*Math.sin(t*9+i):0,hy:r?6*j:0,aL:f?[-150,190+30*j]:r?(d>0?[-60,470]:[-190,390]):m==='susto'?[-130,300]:BAJA[0],aR:f?[150,190+30*j]:r?(d>0?[190,390]:[60,470]):m==='susto'?[130,300]:BAJA[1]});});}
// ---------- 3: closer. Nacho thinks the music calls it
function tres(t){
  const f=ss(t,PERO,PERO+1.6),fl=t>PERO+.3?(Math.sin(t*2.1)>.55?.5:1):1;ST.on=lp(1,.78*fl,f);ST.sky=['a','c',f];ST.niebla=[lp(6.5,5.5,f),lp(17,14,f),'#150b36',.5+.5*f];TIN='#'+mzc('#ffffff','#d8d2ff',f).getHexString();
  const b=baile(t),q=t>PERO+.55;let p;
  if(!q)p={eyes:'happy',mouth:'grin',brow:'up',aL:[-160,180],aR:[160,180]};
  else if(t<NACHO+.5)p={eyes:t<28.8?'dot':'wide',mouth:t<28.8?'flat':'wavy',brow:'sad',lx:t<28.8?.4:.8,ly:-.1,aL:BAJA[0],aR:BAJA[1],sweat:t>28.8?1:0};
  else p={eyes:'huge',mouth:'O',brow:'sad',lx:-.85,ly:0,sweat:1,aL:[-130,330],aR:[130,330],hx:tiemb(t,1.5)};
  const x=lp(.05,-.32,ss(t,PERO,PERO+.8));tomi(x,0,lp(.3,.15,f),TOM,p);
  if(t<PERO+.6)ST.holo={k:'rec',txt:'¡NUEVO|RÉCORD!',c:'#ffd21f',a:1-ss(t,PERO,PERO+.5),s:1};ST.hp=[0,3.98,0,2.0];ST.conf=t-REC;
  const a=ss(t,PERO+.2,PERO+1.0),z=lp(-6.2,-4.1,ss(t,28.6,29.6));
  bicho(.5+b.x*.55,z,1.18,{o:ss(t,28.0,28.3)*guino(t),aL:b.aL,aR:b.aR,lean:b.lean,tilt:b.tilt,f:62,k:'#'+mzc('#150b36','#8f63ea',a).getHexString()},b.y*1.2);
  if(t>NACHO-.6){const k=ss(t,NACHO-.6,NACHO+.3),g=t>=JALA-.1,j=ss(t,JALA+.25,JALA+.5),gr=inR(t,31.25,32.45);
    nacho(lp(-3.1,-1.62,k),0,.75,NAC,{eyes:'huge',mouth:gr?'shout':g?'frown':'O',brow:g?'angry':'up',lx:g?-.2:.8,ly:g?.3:0,walk:k<1?t*13:0,lean:g?-.28*j:0,aL:g?[lp(-90,-215,j),lp(560,330,j),.2,j>.4?'cable':undefined]:BAJA[0],aR:g?[lp(60,-120,j),lp(560,360,j),.3]:gr?[205,300,.1]:BAJA[1]});ST.suelto=j>.4;}
  if(t<PERO+1.2)publico(t,'fiesta');else publico(t,'susto',1.6*ss(t,29.2,30.4));
}
// ---------- 4: dark. It keeps dancing without music
function oscuro(t){
  const d=ss(t,FUERA,FUERA+.25),g=ss(t,PISA-.05,PISA+.25);ST.suelto=1;ST.on=(1-d)*(Math.sin(t*90)>0?1:.4);ST.sky=g>0?['n','g',g]:['c','n',d];ST.niebla=[lp(5.5,lp(6.5,5,ss(t,39.8,42)),d),lp(14,lp(16,11.5,ss(t,39.8,42)),d),'#0a0622',1];ST.colb='#5a4ab0';TIN='#'+mzc('#'+mzc('#d8d2ff','#8f96e4',d).getHexString(),'#c4c2ff',g).getHexString();
  ST.luz=[-.1,2.5,1.9,lp(1.6,4.2,g)*d,'#9aa4ff'];
  let p,x=-.32,y=0,z=lp(.15,.42,ss(t,46.4,47.4));
  if(t<36.4)p={eyes:t<34?'wide':'huge',mouth:t<34?'O':'wavy',brow:'sad',lx:t<34?-.6:.85*Math.sin((t-34)*2.4),ly:0,sweat:1,aL:[-130,400],aR:[130,400],hx:tiemb(t,1.5)};
  else if(t<GRITA)p={eyes:'huge',mouth:t<DETRAS?'wavy':'zip',brow:'sad',lx:t<DETRAS?.85:0,ly:t<DETRAS?-.1:-.2,sweat:1,aL:[-100,430],aR:[100,430],hx:tiemb(t,t<DETRAS?2:3)};
  else if(t<OJOS)p={eyes:'huge',mouth:'wavy',brow:'sad',lx:.85,ly:0,sweat:1,aL:[-100,430],aR:[100,430],hx:tiemb(t,2)};
  else if(t<ATR)p={eyes:t<OJOS+.35?'half':'shut',mouth:'zip',brow:'sad',lx:0,sweat:1,aL:[-96,470],aR:[96,470],hx:tiemb(t,1.5)};
  else if(t<PISA){const k=ss(t,ATR,PISA-.12),u=cl((t-ATR)/(PISA-ATR));x=lp(-.32,-.05,k);z=lp(.42,-.72,k);y=.17+.42*Math.sin(Math.PI*Math.pow(u,.62)*.93)*1;y*=ss(t,ATR,ATR+.5);if(t>PISA-.12)y=lp(y,.3,(t-PISA+.12)/.12);p={eyes:'shut',mouth:'zip',brow:'sad',aL:[lp(-96,-190,k),lp(470,330,k)],aR:[lp(96,190,k),lp(470,330,k)]};}
  else{const u=t-PISA;x=-.05;z=-.72;y=.27+.02*Math.abs(Math.sin(t*41))*(t<54.6?1:.4);p={eyes:t<51.9?'shut':t<53.4?'line':'huge',mouth:t<51.9?'zip':t<53.4?'wavy':'O',brow:t<53.4?'sad':'up',lx:0,ly:t>53.3?.95:0,aL:[-190,330],aR:[190,330],hx:tiemb(t,1.5)};if(t>=53.2)p.eyes='huge';ST.puf2=[u,-.05,.3,-.2,.4];}
  tomi(x,y,z,TOM,p);
  if(t<34.6)nacho(-1.62,0,.75,NAC,{eyes:'wide',mouth:'o',brow:'up',lx:.8,aL:[-215,330,.2,'cable'],aR:BAJA[1]});
  // the thing: closer with every step
  const mv=t<P1-1.0,b=baile(mv?t:P1-1.0),bz=kf(t,[[34.6,-3.9],[36.0,-3.0],[P1-.35,-2.9],[P1+.1,-2.55],[P2-.35,-2.5],[P2+.1,-1.75],[DETRAS-.1,-1.7],[DETRAS+.6,-1.05],[PISA,-1.35],[PISA+.35,-2.6],[53.2,-3.4]]);
  const w=inR(t,P1-.4,P1+.1)?(t-P1+.4)*6.28:inR(t,P2-.4,P2+.1)?(t-P2+.4)*6.28+3.1:0,k=kf(t,[[36,1.12],[DETRAS,1.16],[DETRAS+.6,1.3],[PISA,1.3],[PISA+.4,1.1]]);
  const ce=ss(t,DETRAS,DETRAS+.9)*(1-ss(t,PISA,PISA+.2)),aL=mv?b.aL:[lp(b.aL[0],-235,ce),lp(b.aL[1],470,ce)],aR=mv?b.aR:[lp(b.aR[0],235,ce),lp(b.aR[1],470,ce)];
  if(t>34.4&&t<53.3)bicho(kf(t,[[34,.45],[DETRAS-.2,.5],[DETRAS+.6,.18],[OJOS,.18],[ATR,.5]])+(mv?b.x*.5:0),bz,k,{o:(t>=PISA?1.25*(1-ss(t,52.4,53.1)):ss(t,34.6,35.2)*guino(t)),aL,aR,lean:mv?b.lean:0,tilt:mv?b.tilt:.06*Math.sin(t*1.6),walk:w,f:lp(62,92,ce),k:t<41?'#9a70f0':t<PISA?'#'+mzc('#9a70f0','#6a48c4',ss(t,41,42)).getHexString():'#8f63ea',ly:ce*.6,lx:-ce*.8},mv?b.y*1.2:0);
  // its hand crawls onto the pad and waits right behind him
  if(t<PISA)ST.huellas='#43307c';if(t>=ATR-3)ST.mano=t<PISA?[-.1,PY,lp(-3.2,-.9,ss(t,46.6,49.2)),.92,0,.6]:[-.1,PY,-.9,.92,0,1.5,.85];
  if(t>GRITA-.35&&t<OJOS+.6){const k=ss(t,GRITA-.35,GRITA+.35),gr=t<46.8;ramon(lp(3.4,1.42,k),0,.35,RAM,{eyes:'huge',mouth:gr?'shout':'O',brow:'angry',lx:-.85,ly:.1,walk:k<1?t*13:0,aL:[-205,290+18*Math.sin(t*11),.1],aR:[150,330]});ST.luz=[.6,2.5,2.2,2.6,'#9aa4ff'];}
}
// ---------- 5: light. What the step was for
function claro(t){
  const l=ss(t,ENCI,ENCI+.5),r=ss(t,HUYE,HUYE+1.4);ST.suelto=1;ST.on=l*lp(.75,1,r);ST.sky=r>0?['b','r',r]:['g','b',l];ST.niebla=[lp(lp(5,6.5,l),10.5,r),lp(lp(11.5,17,l),25,r),'#1a0f40',1-.8*r];TIN='#'+mzc('#c4c2ff','#ffffff',l).getHexString();ST.luz=[-.1,2.4,1.9,3.2*(1-r),'#ffd9b0'];
  const h=ss(t,HUYE,HUYE+.45),fz=t>=TODOS;let p,x=-.05,y=.27*(1-ss(t,HUYE,HUYE+.3)),z=-.72;
  if(t<HUYE)p={eyes:t<56.6?'huge':'wide',mouth:t<56.6?'O':t<58.3?'o':'wavy',brow:'up',lx:t<56.6?0:t<58.4?.85:0,ly:t<56.6?.9:t<58.4?0:.9,aL:[-175,390],aR:[175,390]};
  else if(t<HOY){const k=ss(t,HUYE+.4,60.8);p={eyes:t<60.6?'wide':'dot',mouth:t<60.6?'o':'smile',brow:'up',lx:0,ly:.8*(1-k),aL:BAJA[0],aR:BAJA[1]};z=lp(-.72,0,ss(t,60.6,61.3));}
  else if(!fz){z=0;const n=ss(t,62.6,62.8);p={eyes:'happy',mouth:n>0?'grin':'smile',brow:'up',tilt:n>0?.1*Math.sin((t-62.6)*14)*Math.exp(-(t-62.6)*2):0,aL:[lp(-112,-128,n),lp(560,480,n),.9],aR:[lp(112,128,n),lp(560,480,n),.9]};}
  else{const s=salto(t);x=0;y=s.y;z=s.z;p={eyes:s.y>.06?'wide':'happy',mouth:'grin',brow:'up',aL:s.aL,aR:s.aR};ST.paso='b';ST.pk=s.pk;ST.holo={k:'b',txt:'ATRÁS',a:1,s:.92+.12*s.pk};ST.hp=[0,4.05,0,1.7];ST.fk=4;if(t>=FTE)ST.puf=[t-FTE,0,.2,-.3,.3];if(t>=FTE)ST.conf=t-FTE;}
  tomi(x,y,z,TOM,p);
  if(t<HUYE+.7)ST.mano=[-.1,PY+.12*Math.sin(Math.PI*h),-.9-7*h*h,.92,0,t<HUYE?1.6:3,lp(.85,1,h)];
  const sp=inR(t,56.6,59.45),k=ss(t,ENCI-.2,ENCI+.5),v=ss(t,TODOS-.5,TODOS+.2);
  if(!fz)ramon(lp(1.42,1.3,k)-.1*ss(t,61,62)+1.1*ss(t,59.9,60.6)*(1-ss(t,61.0,61.9)),0,.35,RAM,{eyes:sp?'dot':t<56.5?'wide':'happy',mouth:sp?'talk':'smile',brow:sp&&t>58.4?'angry':'up',lx:-.8,ly:t>58.4&&t<59.5?.5:0,aL:t>58.4&&t<59.6?[-190,470,.1]:inR(t,57,58.4)?[-190,330]:BAJA[0],aR:[100,530]});
  if(t>HOY-.6){const s=fz?salto(t):null,q=ss(t,HOY-.6,HOY+.2);
    if(s)ramon(1.22,s.y*.8,.3+s.z*.5,RAM,{eyes:'happy',mouth:'smile',brow:'up',aL:s.aL,aR:s.aR});
    nacho(lp(-3,-1.25,q),s?s.y:0,.3+(s?s.z*.5:0),NAC,{eyes:'happy',mouth:'grin',brow:'up',lx:.6,walk:q<1?t*12:0,aL:s?s.aL:BAJA[0],aR:s?s.aR:[190,330]});
    if(fz)EX.slice(2).forEach((e,i)=>{const s=salto(t-.04*i);e.f([-1.92,1.95][i],s.y,-.55+s.z*.5,.84,{eyes:'happy',mouth:'grin',brow:'up',aL:s.aL,aR:s.aR});});}
}
// everybody: hop in place, then one big jump back that lands on "FUERTE"
function salto(t){const u=t<64.4?((t-63.0)%.5)/.5:0,A=FTE-.5;let y,z=.25,pk=.3,a=0;if(t<64.4){y=.12*Math.sin(Math.PI*u);a=u<.5?1:0;}else{const k=cl((t-A)/.5);y=t<A?0:.42*Math.sin(Math.PI*k);z=lp(.25,-.5,ss(k,0,1));if(t>=FTE){pk=Math.max(.2,1-(t-FTE)*1.2);}a=k>0&&k<1?1:0;}
  return{y,z,pk,aL:a?[-185,250]:[-170,400],aR:a?[185,250]:[170,400]};}
// ---------- 6: closing time
function noche(t){
  const o=ss(t,APAGA+.1,APAGA+.35);ST.on=lp(.7,.04,o);ST.sky=['c','q',o];ST.niebla=[lp(6,5.5,o),lp(15,12.5,o),'#0c0726',.7];ST.colb='#5a4ab0';TIN='#'+mzc('#d8d2ff','#a3a8ee',o).getHexString();ST.luz=[.4,2.6,2.2,2.2,'#a9b4ff'];
  const u=t-VA,n=Math.max(0,u)/.62,i=Math.floor(n),f=n-i,mv=u>0,z=mv?.55-(i+ss(f,.15,.8))*.95:.55,x=lp(1.0,.12,ss(t,68.7,70.3)),up=mv?.11*Math.sin(Math.PI*cl((f-.1)/.75)):0;
  const ap=inR(t,67.2,68.5);
  ramon(x,up,z,RAM,{eyes:ap?'dot':t<VA?'half':'wide',mouth:'flat',brow:t<VA?'':'angry',lx:ap?-.8:t<VA?0:(i%2?.8:-.8),ly:ap?.2:0,walk:mv?n*Math.PI:0,aL:ap?[lp(-112,-200,ss(t,67.3,67.8)),lp(560,400,ss(t,67.3,67.8)),.1]:mv?[-150,470]:BAJA[0],aR:mv?[150,470]:BAJA[1]});
  if(mv&&i>=0&&f>.8)ST.puf2=[(f-.8)*.62,x,.02,z,.16];else if(i>0)ST.puf2=[(f+.2)*.62,x,.02,z+.1,.16];
}
// ---------- camera. p, l: where from and to; p2, l2: end of the push; d: glide in; cut, tr: jumps
const SH=[
 {t:0,p:[CX+.1,1.68,3.08],p2:[CX+.1,1.68,3.0],l:[CX+.1,1.86,0],f:36},
 {t:1.35,d:1.7,p:[.12,1.75,6.7],p2:[.12,1.7,6.1],l:[.12,1.45,0],f:38},
 {t:BAILA,d:1.6,p:[.05,1.85,7.4],p2:[.12,1.75,5.7],l:[.05,1.5,0],l2:[.18,1.5,0],f:38},
 {t:ULT-.1,d:1.0,sh:CAE+.22,p:[.05,1.7,6.4],p2:[.12,1.45,5.7],l:[.05,1.35,0],l2:[.15,.95,0],f:38},
 {t:VOLT,d:1.2,p:[.1,1.45,5.7],p2:[.15,1.5,5.0],l:[.12,1.15,0],l2:[.18,1.3,0],f:38},
 {t:OTRA,d:1.0,sh:CAE2+.22,p:[.05,1.7,6.8],p2:[0,1.75,9.4],l:[.05,1.3,0],l2:[0,1.3,0],f:38},
 {t:NUNCA,d:1.2,p:[.15,1.65,5.6],p2:[.17,1.65,5.2],l:[.15,1.5,0],l2:[.17,1.5,0],f:38},
 {t:DENUEVO,d:1.2,p:[-.1,1.75,6.5],p2:[-.1,1.7,5.7],l:[-.1,1.5,0],l2:[-.1,1.5,0],f:38},
 {t:REC-.15,d:.9,p:[0,1.9,9.8],p2:[0,1.9,9.5],l:[0,1.95,0],f:38},
 {t:PERO,d:1.6,p:[.0,1.75,6.0],p2:[.08,1.7,4.6],l:[.05,1.55,0],l2:[.15,1.6,0],f:38},
 {t:NACHO-.3,d:1.2,p:[-.78,1.7,8.6],p2:[-.8,1.6,8.0],l:[-.78,1.4,0],l2:[-.8,1.35,0],f:38},
 {t:FUERA+.5,d:2.2,p:[-.1,1.65,6.6],p2:[.05,1.6,5.2],l:[-.05,1.45,0],l2:[.08,1.5,0],f:38},
 {t:DETRAS-.2,d:1.3,p:[-.08,1.62,3.9],p2:[-.08,1.62,3.7],l:[-.08,1.78,0],l2:[-.08,1.8,0],f:38},
 {t:GRITA-.3,d:1.1,p:[.52,1.7,7.2],p2:[.52,1.65,6.8],l:[.52,1.45,0],f:38},
 {t:OJOS-.2,d:1.4,p:[-.2,1.6,4.5],p2:[-.12,1.65,5.2],l:[-.2,1.6,0],l2:[-.08,1.35,-.2],f:38},
 {t:PISA-.02,d:.9,sh:PISA,p:[.0,2.75,3.9],p2:[.0,2.8,3.3],l:[-.05,1.05,-.5],l2:[-.05,.9,-.5],f:38},
 {t:ENCI+.1,d:1.5,p:[.62,1.8,6.7],p2:[.62,1.8,6.4],l:[.62,1.2,0],l2:[.62,1.15,0],f:38},
 {t:HUYE+.3,d:1.5,p:[.1,1.6,6.2],p2:[0,1.6,5.8],l:[.1,1.3,0],l2:[0,1.35,0],f:38},
 {t:HOY-.7,d:1.2,p:[0,1.7,8.9],p2:[0,1.7,8.6],l:[0,1.45,0],f:38},
 {t:TODOS-.5,d:1.3,sh:FTE,p:[0,2.0,10.9],p2:[0,1.9,10.4],l:[0,1.85,0],f:38},
 {t:NOCHE,cut:1,tr:'PaperTear',td:.6,p:[.45,1.7,7.4],p2:[.2,1.6,5.6],l:[.45,1.5,0],l2:[.14,1.35,-1],f:38},
 {t:LOOP,cut:1,tr:'PaperTear',td:.5,p:[CX+.1,1.68,3.08],l:[CX+.1,1.86,0],f:36},
];
