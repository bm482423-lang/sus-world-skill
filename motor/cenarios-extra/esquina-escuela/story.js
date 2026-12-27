// "Y quién necesita un PARAGUAS en pleno sol": the umbrella always covers whoever needs it most
let SC=1;const KITS=[...'abcdefgh'].map(c=>'kaykit-city/building-'+c).concat(['kaykit-city/firehydrant','kaykit-city/bush-a','kaykit-city/bush-b','kenney-nature/tree-oak','kenney-nature/tree-default','kenney-nature/tree-fat','kenney-cars/taxi','kenney-cars/sedan']);
const GLB='paraguas paraguas_c semaforo lona lona_f lona_s banco caja carrito escuela casa puerta reja'.split(' ').map(n=>`sculta/${n}.glb`);
const inR=(t,a,b)=>t>=a&&t<b,LOOP=71.6;
const CC=(sc,...a)=>{SC=sc;C(...a);SC=1;};
let ST;const K=.94,KM=1.02,MZ=.3;
const mk1=(who,k,key)=>(p,s,gy=0,kk=key)=>CC(k,who,kk,...p,s,gy);
const TO=mk1('tomi',K,'to'),ME=mk1('meche',KM,'me'),NA=mk1('nacho',.96,'na'),LU=mk1('lu',.92,'lu'),MT=mk1('mateo',.94,'ma'),X5=mk1('x5',.86,'x5'),X2=mk1('x2',.9,'x2'),X3=mk1('x3',.95,'x3'),MA=mk1('mama',1.04,'mm');
const run=t=>({walk:t*24,bob:-Math.abs(Math.sin(t*12))*14}),andar=t=>({walk:t*13,bob:-Math.abs(Math.sin(t*6.5))*9});
const UP={aL:[-150,310],aR:[150,310]},RISA={eyes:'happy',mouth:'grin',brow:'up'};
const rel=(wx,wy,cx,k=K)=>[Math.round((wx-cx)/k*400),Math.round(765-wy/k*400)]; // world point -> arm target
const US=.85,UH=1.97; // umbrella scale, height of the handle over her head
const UM=(t,x,z=MZ,y=UH,rz=0,rx=.05)=>{ST.um=[x,y+Math.sin(t*2.6)*.035,z,rz+Math.sin(t*1.9)*.05,rx,.5+t*.0,US];};
const perrito=(x,z,t,s)=>put('it_perro',x,0,z,g=>{g.clearRect(0,0,CW,CH);perro(g,320,825,t,s);},JSON.stringify(s)+t.toFixed(2),{s:.92,gy:0});
const bebe=(x,y,z,t,s)=>CC(.62,'tbebe','bb',x,y,z,s,null);
const SM=1.15,lona=(t,dy=0,rz=0,x=0)=>{ST.lona=[x,3.66+dy,-.05,rz+Math.sin(t*1.4)*.018,0,0,SM];};
const alto=(d=130,h=470)=>[d,h,.3,'alto'];
const X1=1.5; // where she stands after the push
const YRISA=t=>({...RISA,bob:-Math.abs(Math.sin(t*9))*12});
function lluviaMeche(t,o={}){ // the morning scene, close: she dries her face
  ST.sky='r';ST.rain=1;lona(t);const seca=inR(t,19.95,21.5)||o.fb;const w=Math.sin(t*9)*16;
  ME([0,0,MZ],o.fb?{eyes:'sad',mouth:'cry',brow:'sad',ly:.5,tear:1,aL:[-120,500],aR:[70+w,300,.5]}:seca?{eyes:'shut',mouth:'flat',brow:'sad',aL:[-120,500],aR:[70+w,290,.5]}:{eyes:'happy',mouth:t<22.4?'talk':'grin',brow:'up',lx:-.4,aL:[-120,500],aR:[140,480]});}
function acts(t){ST={sky:'d'};
  if(t<1.6||t>=LOOP){ // the cover
    const u=t<1.6?t:0;lona(u);ST.cov=1;UM(u,.62,MZ,1.84,-.06);ME([.62,-.12,MZ],{eyes:'happy',mouth:'grin',brow:'up',bob:0,tilt:.05+Math.sin(u*9)*.03*ss(u,.05,.3),aL:[-150,360],aR:alto(150,430)},null);
    TO([-.27,.95,3.3],{eyes:'huge',mouth:'O',brow:'up',lx:.25,ly:-.1,bob:0,tilt:-.06+Math.sin(u*40)*.012*ss(u,.05,.3),aL:[-96,330,.4],aR:[96,330,.4]},null);return stage(t);}
  if(t<3.07){const q=x=>-1.1+2.1*ss(x,1.65,2.95);lona(t);ME([q(t),0,MZ],{...andar(t),eyes:'happy',mouth:'grin',brow:'up',lx:.5,aL:[-140,470],aR:alto(140,440)});const x=q(t-.22);UM(t,x,MZ,UH,-.22*Math.sin(cl((t-1.7)/1.3)*Math.PI));
    TO([q(t-.5)-1.15>-1.75?q(t-.5)-1.15:-1.75,0,.75],{eyes:'wide',mouth:'o',brow:'sad',lx:.8,ly:-.3,...(t>2?andar(t):{}),aR:[140,400]});return stage(t);}
  if(t<4.0){lona(t);UM(t,1.0);ME([1.0,0,MZ],{...YRISA(t),tilt:Math.sin(t*9)*.06,aL:[-150,430],aR:alto(145,440)});return stage(t);}
  if(t<7.09){lona(t);const mira=t>5.6;UM(t,.66,MZ,UH,mira?.5*ss(t,5.6,6.1):-.05);ME([.66,0,MZ],{...RISA,lx:.6,aL:[-120,560],aR:alto(150,470)});
    TO([-.3,0,2.0],t<4.97?{eyes:'dot',mouth:'frown',brow:'sad',lx:.4}:{eyes:mira?'huge':'wide',mouth:mira?'wavy':'flat',brow:'sad',lx:mira?.8:.4,ly:-.4,sweat:mira?1:0,aL:[-60,470,.5],aR:[60,470,.5]});return stage(t);}
  if(t<15.6)return stage(t,manana(t));
  if(t<22.6){ // she crosses the children in the rain
    ST.sky='r';ST.rain=1;lona(t);
    if(t<17.88){const z=lp(1.2,3.3,cl((t-15.6)/2.3));const y=-.12;ME([-.98,y,2.6],{eyes:'happy',mouth:'grin',brow:'up',lx:.4,aL:alto(-150,360),aR:[165,430+Math.sin(t*7)*26]},y);
      LU([.1,y,z],{...YRISA(t),...andar(t)},y);MT([.85,y,z-.55],{...RISA,...andar(t+.3)},y);X5([-.3,y,z-1.0],{...RISA,...andar(t+.6)},y);X3([.6,y,z-1.5],{...RISA,...andar(t+.1)},y);return stage(t);}
    if(t<19.86){const b=Math.floor((t-17.88)/.48)%2;ME([0,0,MZ],{eyes:b?'squint':'wink',mouth:b?'gap':'O',brow:'up',tilt:b?.2:-.2,bob:-18*Math.abs(Math.sin(t*6.5)),aL:[-168,215,.5],aR:[168,215,.5]});
      LU([-.95,0,.95],{...YRISA(t),lx:.6,aL:[-40,500],aR:[40,500]});MT([.98,0,.95],{...YRISA(t+.2),lx:-.6,tilt:-.12,...UP});return stage(t);}
    lluviaMeche(t);if(t>21.45){const k=back((t-21.45)/.5);UM(t,lp(1.7,0,k),MZ,lp(2.6,UH,k),lp(-.7,0,k));}
    TO([-1.0,0,.55],{eyes:'wide',mouth:t>21.6?'o':'flat',brow:t>21.6?'up':'sad',lx:.7,ly:t>21.6?-.7:0,aL:[-112,570]});return stage(t);}
  if(t<40.24)return stage(t,peligro(t));
  if(t<57.38)return stage(t,verdad(t));
  if(t<59.66){ST.sky='m';const i=t<58.18?0:t<58.92?1:2,a=[57.38,58.18,58.92][i],u=t-a,o=ss(u,.2,.42),x=DX+i*7;ST.pt=[0,0,0];ST.pt[i]=o*1.75;ST.nocar=1;
    TO([x-1.0,0,.85],{eyes:o>.5?'happy':'wide',mouth:o>.5?'talk':'flat',brow:'up',lx:.8,...(o<.5?{aR:[165,395+Math.abs(Math.sin(t*20))*30,.2]}:{aR:[160,430]})},0);
    const Q=[NA,LU,MT][i];if(o>.05)Q([x+.06,.16,-.16],{eyes:u>.5?'wet':'wide',mouth:u>.5?'smile':'o',brow:u>.5?'sad':'up',lx:-.6,aL:[-100,520],aR:u>.5?[60,470,.5]:[100,540]},.16);return stage(t);}
  return stage(t,manana2(t));}
function manana(t){ // the rainy morning
  ST.sky='r';ST.rain=1;lona(t);const HX=-6.1;
  const suelta=9.11,go=(a,b,p,q,h)=>{const k=ss(t,a,b);return[lp(p[0],q[0],k),lp(p[1],q[1],k)+Math.sin(k*Math.PI)*h,lp(p[2],q[2],k)];};
  if(t<11.62){const h=rel(HX+.42,.8,HX);const lib=t>=suelta;const P=lib?go(suelta,10.1,[HX+.42,.72,.75],[-3.05,.98,.5],.9):[HX+.42,.72+Math.sin(t*6)*.01,.75];const tira=t<suelta&&t>8.45?Math.sin(t*50)*.05:0;ST.um=[P[0]+tira,P[1],P[2],lib?-.5*Math.sin(ss(t,suelta,10.1)*Math.PI)+Math.sin(t*2)*.04:tira-.08*(tira?1:0),.05,.5,US];
    TO([HX,0,.7],lib?{eyes:'huge',mouth:'shout',brow:'up',lx:.8,ly:-.4,aL:[-150,400],aR:[190,330],tilt:.08}:t>8.45?{eyes:'wide',mouth:'o',brow:'up',lx:.7,ly:-.5,aR:[h[0],h[1]-60,.2],aL:[70,470,.4]}:{eyes:'happy',mouth:'smile',brow:'up',aR:[h[0],h[1]-60,.2],aL:[-112,560]});
    perrito(-3.05,.45,t,t<10.2?{eyes:'shut',tilt:Math.sin(t*46)*.03,wag:0}:{eyes:'dot',tongue:1,tilt:-.08,wag:16});return;}
  if(t<13.0){const k=back(cl((t-11.75)/.5));ST.um=[lp(3.6,4.78,k),lp(2.3,1.42,k),.42,lp(.5,-.06,k)+Math.sin(t*2)*.04,.05,.5,US];ST.carro=[4.6,0,.42,0,0,0,1.05];bebe(4.72,.42,.42,t,{eyes:t<12.1?'squint':'happy',mouth:t<12.1?'cry':'grin',brow:'none',aL:[-150,420],aR:[150,420]});MA([3.5,0,.2],{eyes:'wide',mouth:'o',brow:'up',lx:.7,ly:-.4,aR:rel(3.85,1.12,3.5,1.04)});return;}
  // the rule
  UM(t,lp(1.1,.45,ss(t,13,14)),.3,2.0+.25*Math.sin(t*2.6),Math.sin(t*2.6)*.22);TO([-.5,0,.5],{eyes:'wide',mouth:t>14.5?'o':'flat',brow:'sad',lx:.7,ly:-.8,aL:[-112,585],aR:t>14.5?[150,400]:[112,585]});}
function peligro(t){ // under the thing
  if(t<23.77){lona(t);UM(t,0);ME([0,0,MZ],{...YRISA(t),lx:-.4,aL:[-150,420],aR:alto(150,440)});TO([-1.25,0,.7],{eyes:'wide',mouth:'flat',brow:'skew',lx:.7,ly:-.4,aL:[-112,570]});return;}
  if(t<27.02){lona(t);UM(t,0);const m=t>25.8;ME([0,0,MZ],{...RISA,lx:.6,aL:[-120,560],aR:alto(150,470)});TO([-1.05,0,1.5],m?{eyes:'wide',mouth:t>26.4?'o':'flat',brow:'up',lx:.45,ly:lp(-.2,-1.1,ss(t,25.8,26.3)),aL:[-112,570]}:{eyes:'half',mouth:'smirk',brow:'skew',lx:.5,ly:-.6,aR:[52,335,.6],aL:[40,470,.5]});return;}
  if(t<32.63){const cr=t>=30.88,q=cr?Math.sin(t*38)*.035:0,cae=t>31.95?.42*ss(t,31.95,32.1):0;lona(t,-cae,q+(cae?.16:0));UM(t,0,MZ,UH,q*.6);ME([0,0,MZ],{...RISA,lx:.5,aL:[-120,560],aR:alto(150,470)});TO([-1.5,0,.8],{eyes:'huge',mouth:cr?'shout':'O',brow:'up',lx:.5,ly:-1,aL:[-150,330],aR:[150,330]});return;}
  const PU=36.17,TI=36.86;
  if(t<TI){const co=ss(t,35.05,PU);const x=t<35.05?-1.75:lp(-1.75,-.62,co*co)+(t>PU?ss(t,PU,PU+.14)*.6:0);const e=t>PU?1-Math.pow(1-cl((t-PU)/.45),3):0;
    const f=t>36.42?Math.pow((t-36.42)/(TI-36.42),2):0;lona(t,-.42-f*1.7,.16+(t<36.42?Math.sin(t*38)*.035:0)+f*.2);ST.som=t<TI?.86:0;
    ME([lp(0,X1,e),Math.sin(e*Math.PI)*.18,MZ],t<PU?{...RISA,lx:.6,aL:[-120,560],aR:alto(150,470)}:{eyes:'huge',mouth:'shout',brow:'up',lx:-.6,tilt:.24*(1-e*.6),lean:.3*(1-e),aL:[-170,330],aR:alto(170,330)});const e2=back(cl((t-PU-.05)/.55));UM(t,t<PU?0:lp(0,X1,e2),MZ,UH,t<PU?0:-.4*Math.sin(cl((t-PU)/.55)*Math.PI));
    TO([x,0,.62],t<35.05?{eyes:t<34.1?'wide':'angry',mouth:t<34.1?'wavy':'frown',brow:t<34.1?'sad':'angry',lx:.8,sweat:1,aL:[-84,500,.5],aR:[84,500,.5]}:t<PU?{...run(t),lean:.35,eyes:'angry',mouth:'shout',brow:'angry',lx:.8,aL:[-150,470],aR:[150,420]}:{eyes:'squint',mouth:'shout',brow:'angry',lx:.8,lean:.4,aL:[150,400,.1],aR:[185,425,.1]});return;}
  // only the cloth
  const w=t<38.34?Math.sin(t*20)*.05*Math.exp(-(t-TI)*1.2):0;ST.pu=[TI,0,.02,.45,.5];
  if(t<38.34){ST.tapa=0;ST.lf=[0,0,.55,w,0,.25,1.0*(1-.12*Math.exp(-(t-TI)*7)*Math.cos((t-TI)*22))];ME([X1,0,MZ],{eyes:'wide',mouth:'o',brow:'up',lx:-.7,aL:[-120,520],aR:alto(140,480)});UM(t,X1);ST.luz='a';return;}
  ST.ls=[-.1,0,.5,0,0,.2,1];ST.luz='a';ME([X1,0,MZ],{eyes:'happy',mouth:'smile',brow:'up',lx:-.4,aL:[-120,520],aR:alto(140,480)});UM(t,X1,MZ,UH,.18*Math.sin(t*5)*Math.exp(-(t-38.4)*1.2));
  TO([-.05,0,.62],{eyes:'wide',mouth:'flat',brow:'skew',lx:.8,ly:-.5,aL:[-112,570],aR:[112,560]});}
function verdad(t){ST.ls=[-.5,0,.0,0,0,.2,1];ST.luz=t<41.1?0:'r';
  if(t<43.6){const s=t>42.55;UM(t,X1);ME([X1,0,MZ],t<41.86?{eyes:'wide',mouth:'flat',brow:'up',lx:-.5,ly:-.9,aR:[120,560,.3,'alto']}:s?{eyes:'wet',mouth:t>43.05?'frown':'flat',brow:'sad',lx:-.4,ly:-.4,aL:[-112,580],aR:[116,590]}:{eyes:'happy',mouth:'grin',brow:'up',aL:[-120,540],aR:[116,560]});
    TO([.1,0,.75],{eyes:'wide',mouth:'o',brow:'up',lx:t<41.86?0:.8,ly:t<41.86?-1:0,aL:[-112,570]});return;}
  if(t<45.98){UM(t,X1,MZ,UH,.05);ME([X1,0,MZ],{eyes:'sad',mouth:'frown',brow:'sad',lx:-.6,ly:-.8,aL:[-112,580],aR:[116,590]});TO([.2,0,.75],{eyes:'wide',mouth:'flat',brow:'sad',lx:.6,ly:-.5});return;}
  ST.luz=0;
  if(t<48.88){const c=t<47.42;UM(t,2.05,-.2);ME([2.05,0,-.2],{eyes:c?'half':'shut',mouth:c?'flat':'smile',brow:'sad',lx:.5,ly:.7,tilt:.07,aL:[-112,585],aR:[112,585]});TO([.95,0,.3],{eyes:'wet',mouth:'o',brow:'sad',lx:.8,ly:.1});return;}
  if(t<53.1){UM(t,X1);ME([X1,0,MZ],t<51.02?{eyes:'shut',mouth:'smile',brow:'sad',ly:.6,tilt:.05,aL:[-112,585],aR:[112,585],tear:t>49.9?1:0}:{eyes:'wet',mouth:t<52.3?'smile':'cry',brow:'sad',lx:-.1,ly:.1,tear:1,aL:[-112,585],aR:[112,585]});if(t<51.02)TO([.1,0,.75],{eyes:'wet',mouth:'flat',brow:'sad',lx:.8});return;}
  if(t<54.42){ST.ls=0;lluviaMeche(t,{fb:1});return;}
  const e=ss(t,54.5,55.3),ab=t>56.95;UM(t,X1-.35*e,MZ+.05,UH,.04);const tx=lp(.1,X1-.72,e);
  ME([X1+(ab?-.12*ss(t,56.95,57.15):0),0,MZ],{eyes:t<56.6?'wet':'shut',mouth:t<55.7?'flat':ab?'cry':'O',brow:'sad',lx:-.7,tear:t>56.4?1:0,tilt:ab?-.16:0,aL:ab?[-150,470,.2]:[-112,580],aR:ab?[-60,520,.4]:[112,585]});
  TO([tx,0,.5],{...(t<55.3?andar(t):{}),eyes:ab?'shut':'wet',mouth:inR(t,55.72,56.9)?'talk':'smile',brow:'sad',lx:.8,ly:-.15,tilt:ab?.14:0,aL:ab?[90,500,.3]:[-112,580],aR:ab?[150,440,.2]:[120,500]});}
const fila=(t,f)=>{NA([-1.48,0,.5],f(0));LU([-.75,0,.7],f(1));TO([0,0,.6],f(2));MT([.75,0,.7],f(3));X5([1.45,0,.5],f(4));X2([-1.35,0,-.25],f(5));X3([.45,0,-.3],f(6));};
function manana2(t){ST.sky='m';ST.caja0=1;ST.luz=t<61.5?'r':'v';
  if(t<63.27){const b=t<62.22;fila(t,i=>b?{eyes:t<61.5?'dot':'wide',mouth:'flat',brow:'',ly:-1,lx:[.7,.4,0,-.4,-.7,.4,-.2][i]}:{eyes:'dot',mouth:'smirk',brow:'angry',lx:0,aL:[62,480,.55],aR:[-62,500,.55],tilt:Math.sin(t*9+i)*.02});return;}
  const MX=.0;
  if(t<64.74){const k=ss(t,63.27,63.7);ME([MX,0,1.15],{eyes:'wet',mouth:t<63.95?'O':'grin',brow:t<63.95?'up':'sad',tear:t>63.95?1:0,aL:t<63.95?[-150,330]:[-50,430,.5],aR:alto(150,430),bob:-10*Math.abs(Math.sin(t*7))});UM(t,MX,1.15);
    NA([-1.0,0,.35],{...YRISA(t),lx:.6,...UP});LU([.95,0,.35],{...YRISA(t+.2),lx:-.6,...UP});TO([-1.15,0,1.85],{...YRISA(t+.4),lx:.7,...UP});MT([1.2,0,1.8],{...YRISA(t+.1),lx:-.7,...UP});X5([-.45,0,-.6],{...YRISA(t+.3),...UP});X3([.5,0,-.6],{...YRISA(t+.15),...UP});return;}
  if(t<66.88){const cz=65.88,h=[-.62,1.02];const k=ss(t,cz+.18,cz+.62);if(t<cz)UM(t,MX,MZ,UH+.0,t>65.5?Math.sin(t*46)*.06:0);else{ST.pu=[cz,MX,UH+.85,MZ,.42];ST.uc=[lp(MX,h[0],k),lp(UH,.88,k)+Math.sin(k*Math.PI)*.35,lp(MZ,.62,k),k*6.283*1-0,0,.3,US];}
    const y=t>cz;ME([MX,0,MZ],{eyes:t<cz?'wide':'happy',mouth:t<cz?'o':'grin',brow:'up',ly:t<cz?-1:0,lx:t>cz+.2?-.5:0,aL:[-120,540],aR:alto(150,440)});TO([-1.0,0,.55],{eyes:t<cz?'wide':'happy',mouth:t<cz?'o':'grin',brow:'up',lx:.5,ly:t<cz+.4?-.9:0,aR:rel(-.6,1.0,-1.0),aL:[-112,560]});LU([1.0,0,.6],{eyes:t<cz?'wide':'happy',mouth:t<cz?'o':'grin',brow:'up',lx:-.6,ly:t<cz+.4?-.9:0,...(t>cz+.3?UP:{})});return;}
  // everybody crosses with her
  const z=lp(1.2,4.2,cl((t-66.88)/4.8)),y=-.12,p=(q,x,d,s)=>q([x,y,z+d],{...RISA,...andar(t+x),...s},y);
  p(ME,0,0,{aR:alto(150,330),aL:rel(-.42,.72,0,KM)});p(TO,-.85,.1,{lx:.5,aR:rel(-.42,.72,-.85)});p(LU,.85,.05,{lx:-.4});p(NA,-1.55,-.5,{lx:.4,aL:[-150,330]});p(MT,1.55,-.5,{lx:-.4,aR:[150,330]});p(X5,-.42,-1.0,{});p(X3,.55,-1.05,{});
  ST.uc=[-1.25,.42,z+.12,.12,0,.3,US];}
function stage(t){if(DRY)return;if(ST.ls===0)ST.ls=null;if(ST.caja0)PL.caja.visible=false;else PL.caja.visible=true;PL.cartel.visible=!ST.cov;stepEsquina(PL,t,ST,cam);}
const SH=[
 {t:-.01,cut:1,p:[0,2.45,6.5],l:[0,2.4,0]},
 {t:1.6,cut:1,p:[-.75,1.95,9.2],p2:[.2,1.9,8.6],l:[-.75,1.85,0],l2:[.2,1.85,0]},
 {t:3.07,cut:1,p:[.9,1.75,5.1],p2:[.9,1.75,4.75],l:[1.0,1.5,0]},
 {t:4.0,cut:1,p:[.0,1.75,6.0],p2:[.0,1.7,5.7],l:[.05,1.62,0]},
 {t:4.97,p:[0,1.65,5.6],p2:[0,1.65,5.2],l:[.1,1.8,0],l2:[.1,1.95,0],d:.3},
 {t:7.09,cut:1,tr:'SplatterWipe',td:.5,p:[-5.9,1.5,5.6],p2:[-5.9,1.5,5.2],l:[-5.9,1.2,0]},
 {t:9.11,p:[-5.1,1.8,6.9],l:[-5.0,1.7,0],d:.25},
 {t:9.6,p:[-3.05,1.05,5.3],p2:[-3.05,1.0,4.9],l:[-3.05,.82,0],d:.4},
 {t:11.62,cut:1,p:[4.3,1.6,5.6],p2:[4.4,1.55,5.1],l:[4.25,1.35,0]},
 {t:13.0,cut:1,p:[.1,.75,5.4],p2:[.1,.6,4.8],l:[.1,2.0,0]},
 {t:15.6,cut:1,p:[-.3,2.3,10.3],p2:[-.3,2.2,9.9],l:[-.3,1.0,1]},
 {t:17.88,cut:1,p:[0,1.7,6.9],p2:[0,1.65,6.5],l:[0,1.4,0]},
 {t:19.86,cut:1,p:[-.4,1.7,5.1],p2:[-.35,1.75,4.7],l:[-.38,1.45,0]},
 {t:21.45,p:[-.3,2.0,5.4],l:[-.3,1.8,0],d:.4},
 {t:22.6,cut:1,p:[-.4,2.0,7.6],p2:[-.4,2.0,7.0],l:[-.4,1.85,0]},
 {t:23.77,cut:1,p:[-.75,1.55,4.9],p2:[-.75,1.5,4.6],l:[-.7,1.35,0]},
 {t:25.76,p:[-.85,2.5,4.5],l:[-.8,1.3,0],d:.45},
 {t:27.02,cut:1,p:[.9,.45,5.6],p2:[.75,.6,5.2],l:[-.1,3.1,0],l2:[0,3.5,0]},
 {t:30.88,cut:1,p:[.35,2.7,4.1],p2:[.3,2.75,3.7],l:[0,4.35,0],sh:31.98},
 {t:32.63,cut:1,p:[-.75,2.1,8.6],p2:[-.8,2.0,8.0],l:[-.75,1.75,0]},
 {t:35.05,cut:1,p:[-1.0,1.35,7.2],p2:[-.4,1.4,6.8],l:[-1.0,1.6,0],l2:[-.4,1.6,0]},
 {t:36.17,cut:1,tr:'ImpactFrames',td:.2,p:[.8,1.7,7.9],l:[.8,1.8,0],sh:36.86},
 {t:36.98,p:[.6,1.4,6.4],p2:[.6,1.4,6.0],l:[.6,1.3,0],d:.3},
 {t:38.34,cut:1,p:[.75,1.8,6.6],p2:[.8,1.8,6.2],l:[.75,1.7,0]},
 {t:40.24,cut:1,p:[.6,2.5,6.6],p2:[.3,3.5,4.6],l:[.1,3.5,0],l2:[0,4.3,0]},
 {t:41.86,cut:1,p:[1.5,1.6,4.0],p2:[1.5,1.55,3.3],l:[1.5,1.42,0]},
 {t:43.6,cut:1,p:[.75,2.3,9.4],p2:[.75,2.4,8.8],l:[.75,2.8,0]},
 {t:45.98,cut:1,p:[3.1,1.6,2.0],p2:[3.2,1.5,1.5],l:[3.2,.75,-1.3]},
 {t:47.42,p:[1.75,1.75,6.6],p2:[1.75,1.7,6.2],l:[1.72,1.55,0],d:.4},
 {t:48.88,cut:1,p:[.95,1.9,7.9],p2:[1.0,1.9,7.3],l:[.95,1.8,0]},
 {t:51.02,cut:1,p:[1.5,1.55,3.5],p2:[1.5,1.5,2.7],l:[1.5,1.38,0],l2:[1.5,1.32,0]},
 {t:53.1,cut:1,tr:'SplatterWipe',td:.3,p:[0,1.6,3.5],p2:[0,1.55,3.0],l:[0,1.38,0]},
 {t:54.42,cut:1,p:[1.0,1.8,6.0],p2:[1.05,1.75,5.4],l:[1.0,1.6,0]},
 {t:55.7,p:[1.15,1.6,5.2],p2:[1.15,1.55,4.8],l:[1.15,1.45,0],d:.4},
 {t:57.38,cut:1,p:[DX-.3,1.6,5.9],p2:[DX-.3,1.6,5.6],l:[DX-.3,1.35,0]},
 {t:58.18,cut:1,p:[DX+6.7,1.6,5.9],p2:[DX+6.7,1.6,5.6],l:[DX+6.7,1.35,0]},
 {t:58.92,cut:1,p:[DX+13.7,1.6,5.9],p2:[DX+13.7,1.6,5.6],l:[DX+13.7,1.35,0]},
 {t:59.66,cut:1,p:[.4,1.7,9.4],p2:[.2,1.9,8.2],l:[0,2.7,0],l2:[0,3.0,0]},
 {t:62.22,cut:1,p:[0,1.8,10.4],p2:[0,1.7,9.7],l:[0,1.75,0]},
 {t:63.27,cut:1,p:[0,1.75,7.2],p2:[0,1.75,6.4],l:[0,1.75,0]},
 {t:64.74,cut:1,p:[0,1.75,6.9],p2:[0,1.75,6.5],l:[0,1.85,0]},
 {t:66.88,cut:1,p:[0,2.4,11.2],p2:[0,2.6,13],l:[0,2.15,0],l2:[0,2.3,0]},
 {t:LOOP,cut:1,p:[0,2.45,6.5],l:[0,2.4,0]},
];
