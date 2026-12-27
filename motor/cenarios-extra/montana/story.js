// "Y quién pide AYUDA desde la montaña": the mountain answers one year late
let SC=1;const KITS=['kaykit-boardgame/flag-a-red','kaykit-boardgame/flag-a-blue','kaykit-boardgame/flag-a-yellow','kenney-nature/fence-simple'];
const GLB='trineo arco puesto cabana porton linterna linterna_r arbolseco rocas taza'.split(' ').map(n=>`sculta/${n}.glb`);
Object.assign(LOOKS.tomi,{scarf:'#e2303a'});LOOKS.nacho.scarf='#2c7be5';LOOKS.lu.scarf='#ff6fae';LOOKS.mateo.scarf='#fff';LOOKS.ramonB.scarf='#2f9e57';LOOKS.x5.scarf='#ffd34d';
const inR=(t,a,b)=>t>=a&&t<b,LOOP=70.42;
const CC=(sc,...a)=>{SC=sc;C(...a);SC=1;};
let ST,RAYO=0;const K=.94,KR=1.06;
const mk1=(who,k,key)=>(p,s,gy=0,kk=key)=>CC(k,who,kk,...p,s,gy);
const TO=mk1('tomi',K,'to'),RA=mk1('ramonB',KR,'ra'),NA=mk1('nacho',.96,'na'),LU=mk1('lu',.92,'lu'),MT=mk1('mateo',.94,'ma'),X5=mk1('x5',.86,'x5'),X2=mk1('x2',.9,'x2'),X1=mk1('x1',.95,'x1');
const run=t=>({walk:t*24,bob:-Math.abs(Math.sin(t*12))*14}),andar=t=>({walk:t*13,bob:-Math.abs(Math.sin(t*6.5))*9});
const UP={aL:[-150,310],aR:[150,310]};
const FIESTA=(t,o={})=>({eyes:'happy',mouth:'grin',brow:'up',bob:-Math.abs(Math.sin(t*9+(o.f||0)))*22,...UP,...o});
const BA=(x=122,y=560)=>[x,y,.12,'baston'];
const BO=[-62,316,.35],BO2=[62,316,.35]; // hands beside the mouth
const niev=(k,v=1)=>{ST.nev=k;ST.vi=v;};
const FILA=()=>{ST.t2=[[-1.9,0,.9,-1.57],[-1.0,0,-.3,-1.57],[.95,0,-.3,-1.57],[1.9,0,.9,-1.57],[2.9,0,-.2,-1.57]];};
const cimaR=()=>{ST.lr=[CIM+.95,-.02,.55,.25,.05,-.13,1.55];};
function acts(t){ST={sky:'d'};
  if(t<1.55||t>=LOOP){const u=t<1.55?t:0;ST.sky='d';ST.noar=1;ST.on=[t<.9||t>=LOOP?t-.95:-9,PICO[0],PICO[1]-.6,PICO[2]+2,10,1];if(t>=.95&&t<1.55)ST.ida=.95;
    const g=t>=.85&&t<1.55;TO([0,-.06,3.6],{eyes:'huge',mouth:'shout',brow:'up',lx:.1,ly:-.25,bob:0,sq:g?.05*Math.sin((t-.85)*22)*Math.exp(-(t-.85)*4):0,tilt:-.05+Math.sin(u*40)*.012*ss(u,.05,.3),aL:[-118,330,.45],aR:[118,330,.45]},null);return stage(t);}
  if(t<5.05){ST.t2=[[-2.0,0,-2.2,-1.57],[2.0,0,-2.6,-1.57]];ST.tr=[-1.35,0,-.6,-1.25];
    if(t<2.58){const k=cl((t-1.62)/.5),q=back(k);RA([.86,0,-.1],{eyes:'happy',mouth:'grin',brow:'up',lx:-.6,aL:[-150,452,.3,k>0?'bandeja':'bandeja'],aR:BA()});
      TO([-.5,0,.25],{eyes:k>.7?'happy':'wide',mouth:k>.7?'grin':'o',brow:'up',lx:.5,aL:k>.9?[-40,470,.4]:[-112,560],aR:k>.9?[52,470,.4]:[150,430]});
      ST.tg=[lp(.42,-.44,k),lp(1.12,.80,k)+Math.sin(k*Math.PI)*.42,lp(.35,.55,k),0,0,-.5*Math.sin(k*3.14),1.55*Math.min(1,.4+k*2)];return stage(t);}
    if(t<4.0){ST.noar=1;ST.ida=2.0;ST.sk=t>3.2?.03:0;return stage(t);}
    ST.on=[4.0,PICO[0],PICO[1]-1,PICO[2]+2,9,1.1];ST.pu=[4.0,0,PICO[1]-2,-33,3.2];
    TO([-.55,0,.55],{eyes:'huge',mouth:'O',brow:'up',lx:.1,ly:-.9,aL:[-150,400],aR:[52,470,.4,'tazon']});
    const c=t>4.3;RA([.95,0,-.5],{eyes:c?'wide':'happy',mouth:c?'o':'smile',brow:'up',lx:-.3,ly:c?-.7:0,aL:c?[-120,560]:[-128,470,.3,'bandeja'],aR:BA()});
    if(c){const v=t-4.3;ST.tz=[0,1,2].map(i=>{const y=Math.max(.12,.98-v*v*5.2),z=v>.4;return[.95-.36+(i-1)*.18+(i-1)*v*.55,y,-.2+i*.05+v*.25,i,0,(i-1.2)*(z?1.57:v*5),1.05];});}
    return stage(t);}
  if(t<8.15){ST.noar=1;const n=t>7.36;if(t>=6.75){ST.tor=ss(t,6.72,7.7);ST.sky=n?'g':'d';ST.ray=[7.36,7.86];}
    ST.on=[Math.floor(t/1.1)*1.1,PICO[0],PICO[1]-1,PICO[2]+2,6,1];TO([-.55,0,1.4],t<6.75?{eyes:'huge',mouth:'shout',brow:'sad',lx:.3,ly:-1,aL:[-112,560],aR:[150,250,.1]}:{eyes:'wide',mouth:'wavy',brow:'sad',ly:-1,lx:.2,aL:[-172,235,.4],aR:[172,235,.4],sweat:1});return stage(t);}
  if(t<13.24){ST.sky='g';ST.tor=1;niev(.35);
    if(t<9.3){FILA();const v=t-8.4,m=Math.max(0,v);ST.tr=[0,0,.55,-1.57];
      NA([-1.0,.1,-.15],{sit:1,eyes:'dot',mouth:'flat',brow:'angry',ly:.1,...(v>.2?{lx:-.8,eyes:'wide',mouth:'o',brow:'up'}:{})},0);LU([.95,.1,-.15],{sit:1,eyes:v>.2?'wide':'dot',mouth:'o',brow:'up',lx:-.8},0);
      TO([lp(0,-2.6,Math.pow(cl(m/.85),1.4)),t<8.4?.12:.12*(1-cl(m*5)),.75],m>0?{...run(t),lean:-.4,eyes:'angry',mouth:'shout',brow:'angry',lx:-.9,aL:[-150,430],aR:[150,470]}:{sit:1,eyes:'wide',mouth:'flat',brow:'sad',ly:-.6,aL:[-112,560],aR:[112,560]});return stage(t);}
    if(t<10.32){ST.lej=1;const x=lp(3.4,1.6,cl((t-9.3)/1.0));TO([x,0,.6],{...run(t),lean:-.35,eyes:'huge',mouth:'shout',brow:'sad',lx:-.8,aL:[-165,300],aR:[165,330],sweat:1});return stage(t);}
    const si=t>=11.95,L=[[NA,-1.2,.3,0],[LU,-.42,.45,0],[MT,.4,.45,0],[X5,1.18,.3,0],[X1,-.82,-.75,.62],[X2,0,-.75,.62],[TO,.82,-.75,.62]];
    ST.bn=1;L.forEach(([Q,x,z,y],i)=>{const n=t>10.5+i*.16;Q([x,y,z],si?{eyes:'wide',mouth:i%2?'o':'flat',brow:i%2?'up':'skew',lx:[.7,.5,-.5,-.7,.5,0,-.5][i],aL:t>12.5?[-150,440,.3]:[-112,570],aR:t>12.5?[150,440,.3]:[112,570]}:{eyes:'dot',mouth:'flat',brow:'up',bob:n?-26*Math.exp(-(t-10.5-i*.16)*7):0,...(n?{aR:[140,250,.2]}:{})},y);});return stage(t);}
  if(t<21.7){ST.sky='g';ST.tor=.75;niev(.35);FILA();
    if(t<17.22){const v=t>=14.45;ST.on=v?[14.45,PICO[0],PICO[1]-1,PICO[2]+2,9,.8]:undefined;if(v)ST.on[0]=14.45+Math.floor((t-14.45)/1.0)*1.0;ST.sk=inR(t,13.7,14.5)||inR(t,14.5,15)?.035:0;
      TO([-.62,0,.5],{eyes:v?'huge':'wide',mouth:v?'O':'o',brow:t>16.4?'skew':'up',lx:.2,ly:-1});NA([.68,0,.3],{eyes:'wide',mouth:v?'wavy':'flat',brow:t>16.4?'skew':'up',lx:-.2,ly:-1,...(v&&t<16?{aL:[-110,250,.5],aR:[110,250,.5]}:{})});return stage(t);}
    if(t<18.7){TO([.0,0,1.0],{eyes:'wide',mouth:t>17.68?'O':'o',brow:'up',lx:0,ly:-1,aR:[150,230,.1]});return stage(t);}
    TO([-.55,0,.6],{eyes:t<20.4?'wide':'huge',mouth:t<20.4?'flat':'O',brow:t<20.4?'skew':'up',ly:-.8,lx:.4,aL:[-112,560],aR:t<20.4?[60,330,.5]:[150,420]});NA([.62,0,.45],{eyes:t<20.4?'half':'huge',mouth:t<20.4?'smirk':'o',brow:t<20.4?'skew':'up',ly:-.7,lx:-.4});return stage(t);}
  if(t<23.98){ST.sky='p';niev(1,2.2);ST.tr=[CIM+.75,.12,-1.25,2.6,.0,.25,1];return stage(t);}
  if(t<25.2){ST.sky='g';ST.tor=.8;niev(.4);FILA();TO([-.58,0,.9],{eyes:'wet',mouth:'frown',brow:'sad',lx:.8,aL:[-112,570],aR:[70,400,.5]});NA([.6,0,.8],{eyes:'wide',mouth:'o',brow:'sad',lx:-.7,aL:[-150,470,.3],aR:[150,470,.3]});RA([.03,0,-2.6],{eyes:'sad',mouth:'frown',brow:'sad',lx:.6,ly:.7,aL:[-112,580],aR:BA()});return stage(t);}
  if(t<34.53)return stage(t,porton(t));
  if(t<37.18){ST.sky='g';niev(.6,1.4);const x=lp(-1.0,-.45,(t-34.53)/2.6),n=t>36.15,y=x*PEN,go=t<35.6;ST.tr=[SUB+x-1.55,y-1.55*PEN+.05,.2,0,0,Math.atan(PEN),1];
    ST.on=t>=35.7?[35.7,SUB-1,8.5,-22,7,1]:undefined;
    TO([SUB+x,y+.02,.45],{...(go?andar(t):{}),lean:go?.25:0,eyes:n?'half':'wide',mouth:n?'smirk':'o',brow:n?'skew':'up',lx:n?.9:.3,ly:n?0:-.8,aL:[-150,560],aR:[130,500]});
    NA([SUB+x+1.02,y+.53,.3],{...(go?andar(t+.2):{}),lean:go?.2:0,eyes:n?(t>36.6?'shut':'wide'):'dot',mouth:n?'wavy':'flat',brow:n?'sad':'up',blush:n?1:0,red:n?.55*ss(t,36.15,36.5):0,lx:n?.6:.2,ly:n?0:-.6,aL:n?[-46,330,.5]:[-112,560],aR:n?[46,330,.5]:[112,560],sweat:n?1:0});return stage(t);}
  if(t<46.68)return stage(t,cima(t));
  if(t<53.86)return stage(t,antes(t));
  if(t<61.98)return stage(t,encuentro(t));
  return stage(t,vuelta(t));}
function porton(t){ST.sky='g';ST.tor=.8;niev(.45,1.2);
  if(t<26.5){const x=lp(2.6,.75,cl((t-25.2)/1.15));TO([GX+x,0,.7],{...run(t),lean:-.35,eyes:'angry',mouth:'shout',brow:'angry',lx:-.8,aL:[-150,430],aR:[165,520]});ST.tr=[GX+x+1.15,0,.6,3.14];return;}
  if(t<29.1){const e=back(cl((t-26.55)/.35)),h=t>28.0;RA([GX+lp(-1.6,-.32,e),0,.1],{eyes:h?'sad':'angry',mouth:h?'talk':'frown',brow:h?'sad':'angry',lx:.7,aL:[-175,400,.1],aR:[190,455,.1,'baston']});
    TO([GX+.95,0,.75],{eyes:h?'wet':'wide',mouth:h?'flat':'o',brow:h?'sad':'up',lx:-.8,ly:-.2,tilt:.05});ST.tr=[GX+2.1,0,.6,3.14];return;}
  if(t<31.42){const s=t>30.1;TO([GX+.42,0,.85],{eyes:s?'huge':'wide',mouth:s?'O':'flat',brow:'up',lx:s?-.8:.6,aL:[-112,560]});NA([GX+1.12,0,.62],{eyes:s?'wide':'half',mouth:'talk',brow:s?'up':'skew',lx:-.8,tilt:-.14,aL:[-92,322,.4],aR:[112,560]});
    RA([GX-.62,0,-.45],{eyes:'sad',mouth:'frown',brow:'sad',lx:-.7,ly:.7,aL:[-112,580],aR:BA()});return;}
  if(t<33.7){const m=t>32.5;RA([GX-.62,0,.15],{eyes:m?'wet':'sad',mouth:m?'frown':'talk',brow:'sad',lx:.7,aL:BA(-122),aR:[158,470,.1,'tazon']});
    TO([GX+.75,0,.35],{eyes:m?'wet':'sad',mouth:m?'cry':'flat',brow:'sad',lx:m?-.2:-.7,ly:m?.4:0,aL:[-112,570]});return;}
  const u=cl((t-33.74)/.68),x=lp(.9,.15,u),y=Math.sin(Math.min(1,u*.86)*Math.PI)*1.75+u*.5,z=lp(.6,-1.9,u);
  TO([GX+x,y,z],{eyes:'angry',mouth:'shout',brow:'angry',ly:-.4,aL:[-160,330],aR:[160,330],sq:u<.1?.12:-.08,walk:t*20},0);
  RA([GX-.98,0,.3],{eyes:'huge',mouth:'shout',brow:'sad',lx:.8,ly:-.6,aL:BA(-122),aR:[185,330,.1]});NA([GX+1.25,0,.45],{eyes:'huge',mouth:'O',brow:'up',lx:-.8,ly:-.6,...UP});ST.pu=[33.74,GX+.55,.05,.5,.28];}
function cima(t){ST.sky='t';niev(.8,1.6);cimaR();ST.tapa=t<39.35?1:1-ss(t,39.35,39.6);const c=CIM;
  if(t<38.3){const k=cl((t-37.18)/.8);TO([c+lp(-1.35,-.42,k),0,.35],{...(k<1?andar(t):{}),eyes:'wide',mouth:'o',brow:'up',lx:.8,ly:.5,aL:[-112,560]});NA([c-1.35+.3*k,0,-.1],{eyes:'wide',mouth:'flat',brow:'sad',lx:.7,...(k<1?andar(t+.3):{}),aL:[60,470,.5],aR:[-60,490,.5]});return;}
  if(t<40.9){if(t>39.3)TO([c+.05,-.38,.35],{eyes:'wide',mouth:'o',brow:'up',lx:.9,ly:.7,aL:[-112,560],aR:t<39.7?[240,455,.05]:[190,510,.1]},null);return;}
  if(t<42.1){TO([c-.3,0,.6],{eyes:'huge',mouth:'shout',brow:'up',lx:.2,aL:[-150,330],aR:[150,330]});NA([c+.62,0,.1],{eyes:'huge',mouth:'O',brow:'up',lx:-.6,aL:[-60,340,.5],aR:[60,340,.5]});ST.lr=0;return;}
  if(t<43.98){const v=t>43.0;ST.on=v?[43.0,c+2,7,-24,6,1.1]:undefined;ST.sk=v?.03:0;TO([c-.5,0,.4],{eyes:v?'huge':'wide',mouth:v?'O':'flat',brow:'up',lx:v?.5:.2,ly:-1,aL:[-112,560],aR:v?[150,400]:[112,560]});NA([c+.42,0,.1],{eyes:'wide',mouth:'wavy',brow:'sad',lx:-.5,ly:-.8,aL:[60,440,.5],aR:[-60,460,.5]});return;}
  const v=t>44.9;ST.on=v?[44.9+Math.floor((t-44.9)/.9)*.9,c+2,7,-24,6,1.1]:undefined;ST.lr=0;TO([c-.05,0,.6],{eyes:v?(t>45.7?'wet':'huge'):'wide',mouth:v?(t>45.7?'cry':'O'):'o',brow:t>45.7?'sad':'up',ly:-.7,lx:.1,aL:v?[-60,360,.5]:[-112,560],aR:v?[60,360,.5]:[112,560]});}
function antes(t){ST.sky='p';const c=CIM;
  if(t<49.72){niev(1,2);const x0=c-.12;
    if(t<48.45){const j=Math.sin(t*26)*.02;ST.tr=[c+.62+j,.16,-.55,2.85,0,.22,1.05];TO([x0-.02,0,.05],{eyes:t<47.55?'shut':'wet',mouth:'shout',brow:'sad',lx:t<47.55?0:.1,ly:-.3,tear:1,aL:t<47.55?[-60,316,.4]:BO,aR:t<47.55?[60,316,.4]:BO2,tilt:Math.sin(t*18)*.02});return;}
    if(t<48.95){const u=ss(t,48.55,48.9);ST.tr=[c+.62-u*.35,.16*(1-u),lp(-.55,.35,u),2.85,0,.22*(1-u),1.05];ST.pu=[48.6,c+.6,.1,-.1,.5];TO([x0-.1-u*.2,0,.35],{eyes:'squint',mouth:'grin',brow:'angry',lean:-.4*u,aL:[70,540,.2],aR:[165,540,.2]});return;}
    const u=(t-48.95)/.77,x=c+.1-u*u*4.2;ST.tr=[x,.02,.5,3.14,0,0,1.15];TO([x+.12,.24,.6],{sit:1,eyes:'happy',mouth:'grin',brow:'up',lx:-.5,lean:-.2,...UP});return;}
  if(t<51.0){ST.sky='pd';ST.b26=1;niev(.4);FILA();TO([0,0,1.1],FIESTA(t));NA([-1.05,0,.3],FIESTA(t,{f:1,lx:.6}));LU([1.05,0,.3],FIESTA(t,{f:2,lx:-.6}));X5([-.62,0,-.8],FIESTA(t,{f:.5}));X2([.66,0,-.8],FIESTA(t,{f:1.6}));ST.cf=[49.8,0,3.6,-4,1.3];return;}
  niev(1,2.6);
  if(t<52.7){const x=lp(-.9,.35,(t-51)/1.7),y=x*PEN;RA([SUB+x,y+.02,.3],{...andar(t),lean:.3,eyes:'wide',mouth:'shout',brow:'sad',lx:.8,ly:-.4,aL:[-62,316,.4],aR:[165,400,.1]});ST.li=[SUB+x+.5,y+.5,.55,.3,0,Math.sin(t*7)*.12,1.15];return;}
  const f=cl((t-52.98)/.42),f2=f*f,rot=t>=53.4;RA([c+lp(-.2,-.78,f),lp(0,.36,f2),.2],{eyes:t<52.98?'wide':'huge',mouth:t<52.98?'o':'shout',brow:'up',lx:.4,rz:-1.42*f2,aL:[-165,330],aR:t<52.98?[165,400,.1]:[165,300],walk:t<52.98?t*13:1.2},0);
  const v=cl((t-52.98)/.42);if(!rot)ST.li=[c+lp(.32,1.0,v),lp(.5,.05,v)+Math.sin(v*Math.PI)*.9,.55,0,0,-v*5,1.35];else{cimaR();ST.tapa=0;ST.pu=[53.4,c+.9,.05,-.1,.4];}}
function encuentro(t){ST.sky='t';niev(1,1.8);const c=CIM;cimaR();ST.tapa=0;
  if(t<55.0){const k=cl((t-53.95)/1.05),z=lp(-3.2,-1.0,k);RA([c+.66,-.25*(1-k),z],{...andar(t*.8),eyes:'squint',mouth:'flat',brow:'sad',tint:k<.8?'#5a6698':undefined,lean:.1,aL:[-150,330,.3],aR:BA(130)},0);
    TO([c-.72,0,.5],{eyes:'wide',mouth:'o',brow:'up',lx:.9,ly:-.1});return;}
  if(t<56.7){const h=t>55.9;RA([c+.1,0,.2],{eyes:h?'wet':'shut',mouth:h?'smile':'wavy',brow:'sad',lx:-.5,sweat:1,bob:-Math.abs(Math.sin(t*5))*10,aL:[-112,570],aR:BA(130),...(t<55.55?andar(t*.8):{})});return;}
  if(t<59.88){const r=t>57.95;TO([c-.62,0,.4],{eyes:'wet',mouth:r?(t>59.2?'cry':'flat'):'talk',brow:'sad',lx:.8,ly:t>59.2?.5:-.2,aL:[-112,570],aR:r?[112,570]:[150,470,.2]});RA([c+.52,0,.1],{eyes:r?'sad':'wet',mouth:inR(t,58,58.35)||inR(t,58.7,59.6)?'talk':'flat',brow:'sad',lx:-.8,ly:.1,aL:r?[-160,440,.2]:[-112,570],aR:BA()});ST.lr=0;return;}
  const e=ss(t,60.35,60.7);TO([c+lp(-.62,-.06,e),0,.32],{...(inR(t,60.35,60.7)?run(t):{}),eyes:e>.9?'shut':'wet',mouth:t<61.6&&!inR(t,60.3,60.65)?'talk':'smile',brow:'sad',lx:.8,tear:1,tilt:.14*e,aL:e>.8?[110,520,.3]:[-112,570],aR:e>.8?[160,450,.2]:[112,570]});
  RA([c+.52,0,.1],{eyes:e>.9?'shut':'wet',mouth:e>.9?'smile':'flat',brow:'sad',lx:-.7,tear:e>.9?1:0,tilt:-.1*e,aL:e>.8?[-150,480,.3]:[-112,570],aR:BA()});ST.lr=0;NA([c+1.32,0,-.75],{eyes:'wet',mouth:'smile',brow:'sad',lx:-.8,aL:[-50,470,.5],aR:[50,470,.5]});}
const tres=(t,x,y,z,o={})=>{ST.tr=[x,y,z,-1.571,0,o.rx||0,1.5];const b=q=>Math.sin(t*17+q)*.03;const G={eyes:'happy',mouth:'grin',brow:'up'};
  RA([x-.02,y+1.28+b(0),z-.5],{sit:1,...G,mouth:'shout',eyes:'wide',aL:[-190,250],aR:[190,250,.2]},null);NA([x+.52,y+.55+b(1),z-.12],{sit:1,...G,lx:.2,aR:[165,300],aL:[-90,560]},null);TO([x-.24,y+.42+b(2),z+.18],{sit:1,...G,mouth:'shout',aL:[-165,310],aR:[80,540]},null);};
function vuelta(t){
  if(t<63.0){ST.sky='f';ST.baja=t-62;niev(.35);tres(t,BAJ+Math.sin(t*4)*.12,-.05,0,{rx:-.36});return;}
  ST.sky='f';
  const pub=(L)=>L.forEach(([Q,x,z,f,l])=>Q([x,0,z],FIESTA(t,{f,lx:l})));
  if(t<64.85){const k=1-Math.pow(1-cl((t-63)/1.7),2),z=lp(-7.5,.3,k);tres(t,0,0,z);pub([[LU,-1.35,.2,0,.8],[MT,1.4,.2,1,-.8],[X5,-1.5,-1.6,2,.8],[X2,1.6,-1.6,.5,-.8]]);ST.pu=[64.2,0,.1,.9,.7];return;}
  const q=t>=66.1;ST.noar=q;
  TO([-.42,0,1.0],q?{eyes:'happy',mouth:'smile',brow:'up',lx:.7,aL:[-112,560],aR:[70,470,.4,'tazon']}:{eyes:'shut',mouth:'shout',brow:'up',ly:-.6,aL:BO,aR:BO2,bob:-Math.abs(Math.sin(t*9))*16});
  RA([.55,0,.75],q?{eyes:'happy',mouth:'grin',brow:'up',lx:-.7,aL:[-70,470,.4,'tazon'],aR:BA()}:{eyes:'happy',mouth:'grin',brow:'up',lx:-.5,aL:[-150,330],aR:BA()});
  pub([[NA,-1.32,.1,0,.6],[LU,1.4,.1,1,-.6],[X1,-.75,-.9,2,.2],[X5,.12,-1.1,.5,0],[MT,.95,-.9,1.4,-.2]]);ST.cf=[65.0,0,3.4,-3,1.6];}
function stage(t){if(DRY)return;RAYO=stepMontana(PL,t,ST,cam)||0;}
const c=CIM;
const SH=[
 {t:-.01,cut:1,p:[0,1.15,8.6],l:[0,2.3,0]},
 {t:1.55,cut:1,p:[.1,1.5,8.2],p2:[.1,1.5,7.7],l:[.1,2.25,0]},
 {t:2.58,p:[0,1.7,6.4],p2:[0,2.0,4.0],l:[0,5.2,-14],l2:[0,5.8,-14],d:.45},
 {t:4.0,cut:1,p:[.1,1.35,8.4],p2:[.1,1.35,8.0],l:[.1,2.65,0],sh:4.02},
 {t:5.05,cut:1,p:[0,1.0,6.9],p2:[0,1.0,6.4],l:[0,2.6,0],l2:[0,2.75,0]},
 {t:6.75,p:[0,1.0,6.2],p2:[0,1.0,5.9],l:[0,2.75,0],d:.3,sh:7.37},
 {t:8.15,cut:1,p:[0,1.7,8.3],p2:[-.3,1.7,7.9],l:[0,1.65,0],l2:[-.3,1.65,0]},
 {t:9.3,cut:1,p:[2.5,1.5,6.6],p2:[1.7,1.5,6.2],l:[2.4,1.5,0],l2:[1.5,1.5,0]},
 {t:10.32,cut:1,p:[0,2.0,9.4],p2:[0,2.0,9.0],l:[0,1.75,0]},
 {t:13.24,cut:1,p:[0,1.1,7.6],p2:[0,1.1,7.3],l:[0,2.6,0],sh:14.47},
 {t:17.22,cut:1,p:[.2,1.6,6.2],p2:[.35,1.75,5.7],l:[.2,2.6,-3],l2:[.45,2.8,-3]},
 {t:18.7,cut:1,p:[0,1.35,7.0],p2:[0,1.35,6.6],l:[0,2.15,0]},
 {t:21.7,cut:1,tr:'PaperTear',td:.45,p:[c+.2,1.6,7.4],p2:[c+.35,1.45,6.2],l:[c+.2,1.9,-.5],l2:[c+.35,1.6,-.5]},
 {t:23.98,cut:1,p:[0,1.55,7.0],p2:[0,1.55,6.6],l:[0,1.5,0]},
 {t:25.2,cut:1,p:[GX+.7,1.6,8.4],p2:[GX+.4,1.6,8.0],l:[GX+.7,1.75,0],l2:[GX+.4,1.75,0]},
 {t:26.5,p:[GX+.3,1.6,7.2],p2:[GX+.3,1.6,6.8],l:[GX+.3,1.65,0],d:.3},
 {t:29.1,cut:1,p:[GX+.45,1.45,6.4],p2:[GX+.5,1.45,5.9],l:[GX+.45,1.4,0]},
 {t:31.42,cut:1,p:[GX+.08,1.5,6.7],p2:[GX+.08,1.5,6.3],l:[GX+.08,1.6,0]},
 {t:33.7,cut:1,p:[GX+.1,1.2,8.0],l:[GX+.1,2.1,0]},
 {t:34.53,cut:1,p:[SUB-.3,1.2,8.2],p2:[SUB+.1,1.4,7.8],l:[SUB-.3,1.75,0],l2:[SUB+.1,1.9,0]},
 {t:37.18,cut:1,p:[c+.08,1.7,7.8],p2:[c+.1,1.6,7.3],l:[c+.08,1.5,0]},
 {t:38.3,cut:1,p:[c+1.0,.95,4.3],p2:[c+1.0,.85,3.7],l:[c+.98,.62,0],l2:[c+.98,.55,0]},
 {t:39.4,p:[c+1.02,.7,3.4],p2:[c+1.04,.62,3.0],l:[c+1.0,.5,0],d:.35},
 {t:40.9,cut:1,p:[c+.1,1.5,5.2],p2:[c+.1,1.5,4.7],l:[c+.1,1.45,0]},
 {t:42.1,cut:1,p:[c,1.0,7.6],p2:[c,1.0,7.2],l:[c,2.35,0],sh:43.02},
 {t:43.98,cut:1,p:[c,1.35,5.6],p2:[c,1.35,4.9],l:[c,1.95,0],l2:[c,1.9,0]},
 {t:46.68,cut:1,tr:'PaperTear',td:.4,p:[c+.2,1.8,8.4],p2:[c+.2,1.7,7.9],l:[c+.2,1.6,0]},
 {t:47.55,p:[c-.1,1.4,4.4],p2:[c-.1,1.38,3.9],l:[c-.1,1.3,0],d:.3},
 {t:48.45,cut:1,p:[c-.1,1.5,6.6],p2:[c-.5,1.5,6.6],l:[c-.1,1.3,0],l2:[c-.5,1.3,0]},
 {t:49.72,cut:1,p:[0,1.7,8.4],p2:[0,1.7,7.7],l:[0,2.1,0]},
 {t:51.0,cut:1,p:[SUB-.3,1.3,7.4],p2:[SUB+.3,1.5,7.0],l:[SUB-.3,1.35,0],l2:[SUB+.3,1.6,0]},
 {t:52.7,cut:1,p:[c+.1,1.5,7.4],l:[c+.1,1.3,0],sh:53.4},
 {t:53.86,cut:1,p:[c-.1,1.5,7.2],p2:[c-.1,1.5,6.7],l:[c-.1,1.5,0]},
 {t:55.0,cut:1,p:[c+.3,.5,3.0],p2:[c+.3,.5,2.8],l:[c+.3,.34,0]},
 {t:55.85,p:[c+.1,1.5,4.9],p2:[c+.1,1.5,4.6],l:[c+.1,1.5,0],d:.5},
 {t:56.7,cut:1,p:[c-.08,1.5,6.0],p2:[c-.05,1.5,5.4],l:[c-.05,1.45,0]},
 {t:59.88,cut:1,p:[c+.25,1.55,6.6],p2:[c+.3,1.5,5.7],l:[c+.25,1.45,0]},
 {t:61.98,cut:1,tr:'SplatterWipe',td:.35,p:[BAJ+.1,1.0,6.8],p2:[BAJ+.1,1.0,6.2],l:[BAJ+.1,1.75,0]},
 {t:63.0,cut:1,p:[0,1.5,9.4],p2:[0,1.5,8.6],l:[0,2.0,0]},
 {t:64.85,cut:1,p:[0,1.35,8.4],p2:[0,1.4,7.9],l:[0,1.9,0]},
 {t:66.1,cut:1,p:[0,1.9,8.6],p2:[0,1.95,8.0],l:[0,2.15,0]},
 {t:LOOP,cut:1,p:[0,1.15,8.6],l:[0,2.3,0]},
];
