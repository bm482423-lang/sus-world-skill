let SC=1; // scale of the next character
const KITS=[],GLB=['bloque','fogata','pino','rocas','saco','tienda'].map(n=>`sculta/${n}.glb`);
LOOKS.tomi.scarf='#e2303a';LOOKS.nacho.scarf='#2c7be5';LOOKS.ramon.scarf='#3a6fd0';
const LOOP=72.3,inR=(t,a,b)=>t>=a&&t<b;
// moments
const OJO=3.75,TAPA=4.75,QUIEN=6.36,YO1=7.88,CASC=9.75,NARIZ=10.6,PATAS=12.25,ANTES=15.3,PENA=18.3,COGE=18.95,GUARDA=19.55,VUELVE=20.95,NACE=23.45,ROCAS=24.7,QUITA=28.05,VACIA=29.72,HUELLA=30.95,AVISA=32.9,CALOR=34.7,APAGA=36.75,NIEVE=37.6,LUZT=40.05,CORRE=42.9,CAE=44.03,PIE=45.75,LLEGA=47.35,ALBA=52.35,SALEN=54.9,RECOGE=56.35,SIL=59.0,OJOS=59.95,PICO=60.42,ENC=64.45,RAMON=66.55,QUIEN2=68.43,YO2=70.4,GUINO=71.3;
let ST={},TIN='#fff';
const mk1=(who,key)=>(x,y,z,k,s,gy)=>{SC=k;C(who,key,x,y,z,s,gy===undefined?(y>.3?null:0):gy,s.tint||TIN);SC=1;};
const tomi0=mk1('tomi','tomi'),nacho=mk1('nacho','nacho'),ramon=mk1('ramon','ramon');
const tomi=(x,y,z,k,s,gy)=>tomi0(x,y,z,k,{pelo:1,...s},gy);
const tiemb=(t,k=3)=>Math.sin(t*46)*k;
const gorraSuelta=(key,x,y,z,s,rz)=>put(key,x,y,z,g=>{g.clearRect(0,0,CW,CH);g.save();g.translate(320,600);g.lineJoin=g.lineCap='round';drawProp(g,'cap',0,0,0);g.restore();},'cap',{rz,s,tint:TIN});
const CIMA=[-104,140],CIMD=[104,140]; // hands on the cap
const BAJA=[[-112,560],[112,560]];
const TOM=.92,RAM=1.12,NAC=.94,GX=-5.05,GZ=1.75; // GX: where the real cap ends up
function acts(t){
  ST={sky:['d','d',0],niebla:[9,34,'#b9c9ee',.5],fuego:1,egg:0};TIN='#fff';
  if(t<ANTES)campo1(t);else if(t<VUELVE)antes(t);else if(t<AVISA)rocas(t);else if(t<SALEN-.5)noche(t);else if(t<LOOP+.0)alba(t);else portada(t);
  if(!DRY)stepCampo(PL,t,ST,cam);}
// pose of the cover, also the last picture
const PP=[.35,0,1.6];
const golpecito=t=>Math.sin(t*31)*.055*Math.max(0,Math.sin(t*5.2+.9));
const portada=t=>{ST.niebla=[9,34,'#b9c9ee',.5];tomi(...PP,.94,{eyes:'huge',mouth:'wavy',brow:'sad',lx:0,ly:-.75,sweat:1,huevo:[.8,0],capY:92,capR:-.13+golpecito(t),aL:[-150,250,.4],aR:[150,250,.4]});};
// ---------- 1: the lie, in the camp
function campo1(t){
  const fr=ss(t,4.5,9);ST.niebla=[lp(9,8,fr),lp(34,27,fr),'#b9c9ee',lp(.5,.8,fr)];ST.sky=['d','f',.6*fr];
  if(t<1.5){portada(t);nch();return;}
  const e=ss(t,1.6,2.6),x=lp(.35,.55,e),z=lp(1.6,1.1,e),dn=ss(t,TAPA,TAPA+.16),gp=golpecito(t);let p;
  if(t<QUIEN-1.7)p={eyes:t<OJO?'wide':'huge',mouth:t<OJO?'wavy':'O',brow:'sad',lx:t<OJO?.7*Math.sin(t*3.2):0,ly:t<OJO?-.2:-.8,sweat:1,huevo:dn<1?[lp(.8,1,ss(t,2.6,OJO)),pop(t,OJO,.22)*(1-dn)]:undefined,capY:lp(92,3,dn),capR:(-.13+gp)*(1-dn),aL:[lp(-150,-122,dn),lp(250,165,dn),.3],aR:[lp(150,122,dn),lp(250,165,dn),.3]};
  else if(t<YO1-.15)p={eyes:t<QUIEN?'huge':'wide',mouth:'zip',brow:'sad',lx:.8,ly:-.3,sweat:1,aL:[-122,165,.3],aR:[122,165,.3],hy:4*Math.sin(t*9)};
  else if(t<CASC)p={eyes:t<9.2?'wide':'huge',mouth:t<8.7?'talk':t<9.2?'grin':'zip',brow:'up',lx:t<8.9?.7:-.1,ly:-.2,sweat:1,tilt:t<8.8?.09*Math.sin((t-YO1)*11):0,aL:t<9.1?[-165,430]:[-122,165,.3],aR:t<9.1?[165,430]:[122,165,.3]};
  else{const q=cl((t-CASC)/(NARIZ-CASC)),of=cl((t-12.0)/.3),pt=t>PATAS?Math.sin((t-PATAS)*2.5):0;
    p={eyes:t<NARIZ?'wide':'huge',mouth:t<NARIZ?'flat':t<PATAS?'o':t<14.2?'wavy':'zip',brow:'up',lx:t<PATAS?0:pt*.7,ly:t<NARIZ?-.8:t<PATAS?.5:-.8,sweat:t>PATAS?1:0,casca:of<1?Math.max(.01,q):0,pata:t>PATAS+.1?pt:undefined,capY:t>PATAS?13+4*Math.abs(Math.sin(t*20)):0,capR:t>PATAS?.05*pt+.02*Math.sin(t*20):0,hx:t>PATAS?tiemb(t,2.5):0,aL:t<PATAS?BAJA[0]:[-104,372],aR:t<PATAS?BAJA[1]:[104,372]};}
  tomi(x,0,z,TOM,p);
  // don Ramon walks in to the empty block
  if(t>4.3){const k=ss(t,4.4,5.7),mir=t<5.9,sp=inR(t,QUIEN-.1,7.6);
    ramon(lp(4.6,2.62,k),0,.35,RAM,{eyes:mir?'wide':sp?'dot':'dot',mouth:mir?'o':sp?'talk':'flat',brow:mir?'up':'angry',lx:mir?-.7:-.85,ly:mir?.5:.2,walk:k<1?t*12:0,aL:mir?[-160,430]:sp?[-190,330,.2]:[-90,520],aR:sp?[150,330]:[90,520],lean:mir?-.2:0});}
  nch();
  function nch(){nacho(-1.75,0,-.15,NAC,{eyes:t>YO1?'wide':'dot',mouth:t>QUIEN&&t<9?'o':'smile',brow:'up',lx:.8,ly:0,aL:[-60,440],aR:[120,430]});}
}
// ---------- what he did before: warm light
function antes(t){
  ST.sky=['w','w',0];ST.niebla=[12,40,'#f6d9c0',.25];ST.fuego=1;ST.egg=t<COGE;
  const w=ss(t,ANTES-.4,16.6),g=t>=COGE,k=ss(t,COGE,COGE+.35),m=ss(t,GUARDA,GUARDA+.4),d=ss(t,20.05,20.25);let p;
  if(!g)p={eyes:t<16.8?'dot':'wet',mouth:t<16.8?'smile':t<PENA?'frown':'smile',brow:t<16.8?'up':'sad',lx:.8,ly:.35,walk:w<1?t*12:0,lean:.2*ss(t,16.8,17.6),aL:BAJA[0],aR:t>COGE-.45?[lp(112,185,ss(t,COGE-.45,COGE)),lp(560,400,ss(t,COGE-.45,COGE)),.1]:BAJA[1]};
  else if(t<GUARDA)p={eyes:'happy',mouth:'smile',brow:'up',lx:.2,ly:.3,aL:[lp(-112,-40,k),lp(560,480,k),.5],aR:[lp(185,40,k),lp(400,440,k),.3,'huevo']};
  else p={eyes:t<20.25?'wide':'happy',mouth:'smile',brow:'up',lx:0,ly:-.6*(1-d),huevo:d<1?[0,0]:undefined,capY:lp(0,92,m)*(1-d),capR:-.13*m*(1-d),aL:d<1?[-150,250,.4]:CIMA,aR:d<1?[150,250,.4]:CIMD,tilt:d>=1?.05*Math.sin(t*5):0};
  tomi(lp(-.1,.98,w),0,.55,TOM,p);
}
// ---------- 2: the warning, and behind the rocks
function rocas(t){
  const f=ss(t,24.5,31);ST.niebla=[8,lp(27,22,f),'#'+mzc('#a9bbe4','#5f74b4',f).getHexString(),lp(.8,1,f)];ST.sky=t<31?['f','c',f]:['c','c',0];ST.hue=t>26?15:0;ST.fk=lp(7,9,f);
  const w=ss(t,ROCAS+.1,27.55),x=lp(1.05,ROCA-.02,w),z=lp(1.1,-.55,ss(t,ROCAS+.6,27.4)),q=ss(t,QUITA,QUITA+.45),of=t>=QUITA+.18;let p;
  if(t<ROCAS)p={eyes:t<NACE?'wide':'huge',mouth:t<NACE?'zip':'O',brow:'sad',lx:t<NACE+.4?.8:.1,ly:t<NACE+.4?-.3:-.7,sweat:1,aL:[-122,165,.3],aR:[122,165,.3],hx:t>NACE?tiemb(t,2.5):0};
  else if(t<QUITA)p={eyes:'wide',mouth:'zip',brow:'sad',lx:t<27.5?.8:-.5+.9*Math.sin((t-27.5)*6),ly:0,sweat:1,walk:w<1?t*13:0,aL:[-122,165,.3],aR:[122,165,.3]};
  else p={cap:of?0:1,capY:of?0:60*q,trozos:of?1:0,eyes:t<VACIA?'wide':'huge',mouth:t<VACIA?'flat':t<HUELLA?'O':'wavy',brow:t<VACIA?'sad':'up',lx:t<HUELLA?.55:-.8,ly:t<HUELLA?.1:.7,sweat:1,aL:t<HUELLA?[-104,372]:[-150,400],aR:of?[lp(150,176,ss(t,QUITA+.18,28.8)),lp(170,330,ss(t,QUITA+.18,28.8)),.35,'cap']:[130,170,.3]};
  tomi(x,.66*ss(t,26.7,27.5),z,TOM,p);
  const sp=inR(t,21.1,24.0);
  if(t<28.5)ramon(2.62,0,.35,RAM,{eyes:t<NACE?'dot':'huge',mouth:sp?'talk':'flat',brow:t<NACE?'angry':'up',lx:-.8,ly:.2,aL:t<22.3?[-150,250,.2]:t<NACE?[-190,390]:[-200,280],aR:t<NACE?[110,520]:[200,280]});
  if(t<28.5)nacho(-1.75,0,-.15,NAC,{eyes:t<NACE?'wide':'huge',mouth:t<NACE?'flat':'o',brow:'up',lx:.8,aL:[-60,440],aR:[120,430]});
}
// ---------- 3: night, no fire
const TX=-2.95,TZ=1.5; // where Tomi stands guard
function noche(t){
  const f=ss(t,AVISA-.1,APAGA),al=ss(t,ALBA,SALEN-.4);ST.sky=al>0?['n','b',al]:['c','n',f];ST.est=f*(1-al);ST.hue=15;
  ST.niebla=[7.5,lp(22,20,f)+8*al,'#'+mzc(al>0?'#1c2a62':'#5f74b4',al>0?'#c9a8d2':'#1c2a62',al>0?al:f).getHexString(),lp(1,.8,al)];ST.colb='#'+mzc('#8fa2dc','#f4d3e4',al).getHexString();
  TIN='#'+mzc('#'+mzc('#e3e9ff','#b4c4f4',f).getHexString(),'#fff',al).getHexString();
  ST.fuego=1-ss(t,NIEVE+.05,NIEVE+.35);ST.humo=ss(t,NIEVE+.1,NIEVE+.7)*(1-ss(t,42,44));ST.puf=[t-NIEVE,FUEGO,.45,.2,.5];ST.fk=9;
  ST.lona=ss(t,LUZT,LUZT+.45)*(1-ss(t,53,54.2));ST.sombra=ss(t,LUZT+.35,LUZT+.9);ST.puerta=ss(t,46.9,47.6);
  // Tomi
  const a=ss(t,AVISA,33.8),b=ss(t,APAGA-.6,37.15),c=cl((t-CORRE)/(CAE-CORRE)),h=ss(t,CAE,CAE+.28),u=ss(t,PIE,PIE+.4),d=ss(t,PIE+.35,LLEGA);
  const w=ss(t,39.0,40.4);let x=lp(lp(lp(1.9,.95,a),.02,b),-1.25,w),z=lp(lp(.9,.62,b),1.4,w),y=0,rz=0,p;x=lp(x,-2.3,c);x=lp(x,TX,d);z=lp(z,TZ,d);
  const tb=tiemb(t,2.5);
  if(t<APAGA-.6)p={eyes:t<CALOR?'wide':'huge',mouth:t<36.0?'wavy':'zip',brow:'sad',lx:.8,ly:-.3,walk:a<1?t*12:0,sweat:1,...{aL:[-104,372],aR:[104,372]}};
  else if(t<LUZT+.3){const j=ss(t,37.2,37.4),l=ss(t,37.4,NIEVE);p={eyes:t<NIEVE+.2?'squint':'wide',mouth:t<NIEVE+.2?'frown':'wavy',brow:t<NIEVE+.2?'angry':'sad',lx:t<38.4?-.8:-.3+.9*Math.sin((t-38.4)*3.4),ly:t<38.4?.3:-.1,walk:b<1||(w>0&&w<1)?t*13:0,hx:t>38.4?tb:0,aL:t<NIEVE+.3?[lp(lp(-112,-60,j),-200,l),lp(lp(560,250,j),380,l),.2]:[-104,400],aR:t<NIEVE+.3?[lp(lp(112,70,j),-150,l),lp(lp(560,250,j),420,l),.3]:[104,400]};}
  else if(t<CORRE)p={eyes:'huge',mouth:'O',brow:'up',lx:-.85,ly:-.1,aL:t>42?[-210,330]:[-104,372],aR:[104,372],hx:tb};
  else if(t<CAE)p={eyes:'huge',mouth:'shout',brow:'sad',lx:-.8,lean:-.45,walk:t*19,aL:[-190,360+60*Math.sin(t*19)],aR:[170,380-60*Math.sin(t*19)]};
  else if(t<PIE+.4){const s=t-CAE,pone=ss(t,45.35,45.8);rz=1.32*h*(1-u);y=.34*h*(1-u);x+=.38*h*(1-u);
    p={cap:0,pelo:1,bicho:t>=45.62?{}:undefined,eyes:t<44.9?'squint':'line',mouth:t<44.9?'O':'wavy',brow:'sad',lx:.3,aR:[160,300],aL:t<44.9?[-160,250]:t<45.62?[lp(-190,-130,pone),lp(330+30*Math.sin(t*17)*(1-pone),150,pone),.2,t>=45.4?'cap':undefined]:[-125,165,.3]};}
  else if(t<LLEGA)p={bicho:{},cap:0,eyes:'huge',mouth:'wavy',brow:'sad',lx:-.8,walk:t*16,lean:-.3,aL:[-125,165,.3],aR:[180,380]};
  else{const n=ss(t,51.9,53.2),cab=t>49.7&&t<53.3?Math.max(0,Math.sin((t-49.7)*2.3)):0,sh=t<53.3?tb*(t>49.5?1:.5):0;
    p={bicho:{},cap:0,eyes:t<48.2?'wide':t<49.5?'dot':t<53.3?(cab>.8?'half':'wide'):t<54.1?'half':'dot',mouth:t<48.2?'o':t<49.5?'smile':t<53.3?'wavy':'smile',brow:t<49.5?'up':'sad',lx:t<49.5?-.85:t<53.3?.8*Math.sin((t-49.5)*1.7):.1,ly:t<49.5?.3:0,hx:sh,ojeras:n>.6?1:0,aL:t<49.6?BAJA[0]:[60,440,.5],aR:t<49.6?BAJA[1]:[-60,470,.5]};}
  tomi(x,y,z,TOM,{...p,rz},0);
  // the real cap flies off to the left; another green thing waits on his right
  if(t>=CAE){const k=cl((t-CAE)/1.0);gorraSuelta('gorra',lp(-2.7,GX,k),Math.max(0,1.35*Math.sin(Math.min(1,k*1.02+.12)*Math.PI))*(1-k),lp(1.6,GZ,k),.62,(1-k)*8);}
  if(inR(t,CAE+.2,45.4))gorraSuelta('otra',-3.12,0,1.62,.62,0);
  // don Ramon with the lantern
  if(t<LUZT){const k=ss(t,APAGA,38.6),rx=lp(2.5,4.4,k);ramon(rx,0,.45,RAM,{eyes:t<CALOR?'wide':'huge',mouth:inR(t,34.1,36.6)?'talk':'flat',brow:'up',lx:k>0?.8:-.8,ly:.1,walk:k>0&&k<1?t*11:0,aL:t<CALOR?[-120,470]:[-190,340],aR:[170,lp(420,300,ss(t,AVISA,33.6)),.3,'farol']});const q=1-ss(t,37.4,39);ST.luz=[rx+.6,1.4,1.3,8*f*q];}
  else ST.luz=[x+.5,2.3,2.6,3.2*(1-al)];
  // Nacho asleep in the tent
  if(t>46.5)dormido(t);
}
function dormido(t){const r=.5+.5*Math.sin(t*2.4);nacho(TIENDA,-.24+.012*r,-1.35,.72,{fijo:1,bob:0,eyes:'shut',mouth:r>.5?'o':'flat',brow:'',tilt:.12,aL:[-60,600],aR:[60,600],corte:470,tint:'#ffe9c8'},null);}
// ---------- 4: dawn, and what is on his head
function alba(t){
  const v=ss(t,SIL,OJOS),r=ss(t,ENC-.2,ENC+1.2);ST.sky=['b','m',v*(1-.65*r)];ST.hue=15;ST.fuego=0;ST.puerta=1;ST.lona=0;
  ST.niebla=[lp(8,5.5,v),lp(28,17,v),'#'+mzc('#c9a8d2','#6a5a9a',v*(1-.6*r)).getHexString(),lp(.8,1.2,v)];ST.colb='#f0d2e6';ST.luz=[TX+.6,1.7,2.8,2.6*v];
  const o=lp(ss(t,OJOS,OJOS+.25),0,0)*1,pk=pop(t,PICO,.16)*(1-ss(t,62.6,63.1)),dz=ss(t,ENC,ENC+.8),fl=ss(t,RAMON,RAMON+.4),g=pop(t,GUINO,.2);
  const b={o:Math.max(0,(o*(1-.55*dz))*(1-fl)+(t>GUINO?g*(Math.sin((t-GUINO)*7)<-.93?.1:1):0)),p:Math.max(0,pk),r:t>PICO+.3?1:0,w:t<62.8?7:14,lx:t<ENC?0:t>GUINO?.6:0,ly:t<ENC?.2:.3,g:t>PICO?pop(t,PICO,.2)*(1-fl):0};
  let p;
  if(t<57.4)p={eyes:t<55.4?'dot':'half',mouth:'smile',brow:'up',lx:-.8,ly:t>RECOGE?.2:0,ojeras:1,aL:BAJA[0],aR:BAJA[1]};
  else if(t<SIL)p={eyes:t<58.7?'dot':'wide',mouth:t<58.7?'smile':'flat',brow:'up',lx:-.85,ly:.05,ojeras:1,aL:BAJA[0],aR:BAJA[1]};
  else if(t<PICO)p={eyes:t<59.5?'wide':'huge',mouth:t<59.5?'flat':'wavy',brow:'sad',lx:t<59.45?-.85:0,ly:t<59.5?0:-.9,ojeras:1,sweat:t>59.5?1:0,aL:BAJA[0],aR:BAJA[1]};
  else if(t<ENC)p={eyes:'huge',mouth:t<61.3?'O':'wavy',brow:'up',lx:0,ly:-.9,sweat:1,hx:tiemb(t,3),hy:14*Math.exp(-(t-PICO)*3),aL:[-190,330],aR:[190,330]};
  else if(t<RAMON+.4)p={eyes:'huge',mouth:'wavy',brow:'sad',lx:.0,ly:-.8,sweat:1,hx:tiemb(t,1.5),aL:[-112,520],aR:[112,520]};
  else p={eyes:'huge',mouth:inR(t,YO2,70.95)||inR(t,71.15,71.6)?'talk':t<71.6?'zip':'grin',brow:'sad',lx:t<71.6?.8:.2,ly:-.1,sweat:1,tilt:inR(t,71.1,72)?.08*Math.sin((t-71.1)*12):0,aL:[-165,430],aR:[165,430]};
  tomi(TX,0,TZ,TOM,{cap:0,bicho:b,...p});
  // Nacho comes out and lifts the real cap
  const s=ss(t,SALEN-.1,55.7),h=ss(t,RECOGE,RECOGE+.35),e=ss(t,57.2,57.7),as=t>=OJOS+.1;
  if(t<SALEN-.1){dormido(t);}
  else nacho(lp(TIENDA-.1,-4.42,s),0,lp(-.6,1.45,s),NAC,{eyes:as?'huge':t<56?'half':'dot',mouth:as?'O':inR(t,57.5,59.2)?'talk':'smile',brow:'up',lx:t<56?.5:t<57.2?-.7:.8,ly:inR(t,56,57)?.6:as?-.3:0,walk:s<1?t*11:0,lean:-.3*ss(t,56,RECOGE)*(1-h),aL:t<56?BAJA[0]:t<RECOGE?[-150,lp(560,640,ss(t,56,RECOGE))]:[lp(lp(-170,-150,h),-125,e),lp(lp(600,350,h),470,e),.3,h>0&&e<.5?'cap':undefined],aR:e>=.5?[185,350,.2,'cap']:BAJA[1],hx:as&&t<ENC?tiemb(t,2):0});
  if(t<RECOGE)gorraSuelta('gorra',GX,0,GZ,.62,0);
  if(t>RAMON-.4){const k=ss(t,RAMON-.4,67.5),sp=inR(t,67.2,70);ramon(lp(.2,-1.65,k),0,1.35,RAM,{eyes:sp?'dot':'dot',mouth:sp?'talk':'flat',brow:'angry',lx:-.8,ly:.2,walk:k<1?t*12:0,aL:t>QUIEN2-.2&&t<70.2?[-190,330,.2]:[-90,520],aR:[90,520]});}
}
// ---------- camera. p, l: where from and to; p2, l2: end of the push; d: glide in; cut, tr: jumps
const SH=[
 {t:0,p:[.35,1.5,4.9],p2:[.35,1.5,4.8],l:[.35,1.56,1.6],f:36},
 {t:1.6,d:1.6,p:[.5,1.55,6.4],p2:[.52,1.5,5.0],l:[.5,1.45,1],l2:[.52,1.45,1],f:38},
 {t:4.4,d:1.4,p:[1.62,1.6,8.8],p2:[1.62,1.55,8.3],l:[1.62,1.42,.2],l2:[1.62,1.38,.2],f:38},
 {t:9.05,d:1.1,p:[.58,1.45,4.9],p2:[.55,1.45,4.2],l:[.57,1.35,1.1],l2:[.55,1.38,1.1],f:38},
 {t:ANTES,cut:1,tr:'PaperTear',td:.6,p:[1.25,1.5,7.0],p2:[1.3,1.42,5.9],l:[1.25,1.25,0],l2:[1.3,1.15,0],f:38},
 {t:GUARDA-.3,d:1.0,p:[1.05,1.4,5.0],p2:[1.02,1.4,4.6],l:[1.05,1.35,.5],l2:[1.02,1.38,.5],f:38},
 {t:VUELVE,cut:1,tr:'PaperTear',td:.6,p:[1.75,1.6,8.2],p2:[1.85,1.5,7.2],l:[1.75,1.4,.2],l2:[1.85,1.4,.2],f:38},
 {t:ROCAS+.1,d:2.2,p:[4.3,1.6,8.2],p2:[5.1,1.8,6.0],l:[4.3,1.4,0],l2:[5.1,1.55,0],f:38},
 {t:28.7,d:1.3,p:[5.3,2.1,4.7],p2:[5.3,2.05,4.1],l:[5.3,1.75,-.4],l2:[5.3,1.8,-.4],f:38},
 {t:HUELLA,d:1.4,p:[3.6,2.3,6.0],p2:[2.6,2.1,6.2],l:[3.75,.75,.7],l2:[2.7,.85,.6],f:38},
 {t:AVISA,d:1.3,p:[1.75,1.5,7.8],p2:[1.8,1.45,6.9],l:[1.75,1.4,.3],l2:[1.8,1.4,.3],f:38},
 {t:APAGA-.4,d:1.2,p:[-.35,1.55,7.2],p2:[-.35,1.5,6.4],l:[-.35,1.2,0],l2:[-.35,1.15,0],f:38},
 {t:LUZT-.2,d:1.6,p:[-2.8,1.9,12.9],p2:[-2.95,1.8,12.2],l:[-2.8,1.5,0],l2:[-2.95,1.45,0],f:38},
 {t:CORRE+.2,d:1.0,sh:CAE+.12,p:[-2.4,1.4,9.0],p2:[-2.65,1.25,7.6],l:[-2.4,1.1,1.4],l2:[-2.65,.85,1.4],f:38},
 {t:PIE+.35,d:1.5,p:[-3.55,1.5,8.5],p2:[-3.6,1.4,7.6],l:[-3.55,1.15,0],l2:[-3.6,1.12,0],f:38},
 {t:51.6,d:2.2,p:[-3.75,1.5,9.3],p2:[-3.85,1.45,8.9],l:[-3.75,1.3,0],l2:[-3.85,1.28,0],f:38},
 {t:57.0,d:1.3,p:[-3.72,1.45,7.6],p2:[-3.7,1.42,7.2],l:[-3.72,1.32,.6],l2:[-3.7,1.32,.6],f:38},
 {t:SIL,d:.95,sh:PICO,p:[TX,.95,5.1],p2:[TX,.8,4.7],l:[TX,1.42,TZ],l2:[TX,1.46,TZ],f:38},
 {t:ENC-.2,d:1.6,p:[TX,1.35,5.95],p2:[TX,1.38,5.45],l:[TX,1.36,TZ],l2:[TX,1.38,TZ],f:38},
 {t:RAMON-.1,d:1.2,p:[-2.35,1.5,8.6],p2:[-2.35,1.48,8.1],l:[-2.35,1.35,.6],l2:[-2.35,1.38,.6],f:38},
 {t:LOOP,cut:1,tr:'PaperTear',td:.6,p:[.35,1.5,4.9],l:[.35,1.56,1.6],f:36},
];
