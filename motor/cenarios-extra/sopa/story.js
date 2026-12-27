let SC=1; // scale of the next character
const KITS=[],GLB=['casat','fondoc','estufa','olla','plato','cuchara','salero','mesa','vecina','pata','farola','puerta','cabana'].map(n=>`sculta/${n}.glb`);
LOOKS.tomi.scarf='#e2303a';LOOKS.nacho.scarf='#2c7be5';LOOKS.ramonB.scarf='#2f9e57';
const LOOP=72.55,inR=(t,a,b)=>t>=a&&t<b;
// moments
const CAE=6.05,DA=9.35,MANANA=12.98,DIA=23.5,NOCHE=28.9,CLANG=40.95,DENTRO=41.4,ABRE=44.15,ENTRA=45.5,SAL=51.35,ECHA=55.25,BEBE=56.55,NOTAS=59.08,OCASO=68.12;
const TOC=[41.75,42.45,43.15],PASOS=[30.75,31.35,31.95,32.5];
const AX=-4.5; // alley between Tomi's house and Nacho's
let ST={};
const mk1=(who,k,key)=>(x,y,z,s,gy)=>{SC=k;C(who,key||who,x,y,z,s,gy===undefined?(y>.3?null:0):gy);SC=1;};
const tomi=mk1('tomi',.94),nacho=mk1('nacho',.96),ramon=mk1('ramonB',1.06),tomiK=mk1('tomi',.94,'tomik'),tomiN=mk1('tomi',.94,'tomin'),tomiF=mk1('tomi',.94,'tomif');
const mon=(x,y,z,s,k,tint)=>put('mon',x,y,z,g=>drawMonst(g,k,NOW),JSON.stringify(k)+NOW.toFixed(2),{s,tint,cast:false});
const BZ=[-88,478,.5],bowl=(k='sopa')=>({aL:BZ,aR:[8,505,.5,k]});
const vapB=(p,k=1)=>[p[0],p[1]+.14,p[2],k];
const full=(k,o)=>({p:PT[k],full:1,...o}),empty=(k,o)=>({p:PT[k],full:0,...o});
function acts(t){
  ST={sky:['a','a',0],nev:.55,vap:[],bowls:{}};
  if(t<MANANA)antes(t);else if(t<DIA)manana(t);else if(t<NOCHE-.05)cocina(t);else if(t<DENTRO)noche(t);else if(t<NOTAS)dentro(t);else if(t<OCASO)notas(t);else ocaso(t);
  for(const k in ST.bowls){const b=ST.bowls[k];if(b.full&&!b.frio)ST.vap.push(vapB(b.p,k==='v'?.7:1));}
  if(!DRY)stepSopa(PL,t,ST,cam);}
// pose of the cover, also the last picture
function portada(t){
  tomi(-2.86,0,2.2,{eyes:'wide',mouth:'wavy',brow:'up',lx:-.75,ly:-.1,...bowl()});
  mon(AX+.42,-1.55,-3.4,2.35,{sil:1,glow:1,lx:.5,ly:.3,bob:Math.sin(t*1.4)*6});}
// ---------- 1: dusk, bowls at the doors, Nacho trips, Tomi gives his
function antes(t){
  ST.luz=22;
  if(t<1.75){ST.bowls={n:full('n'),m:full('m')};return portada(t);}
  const nk=ss(t,6.8,8.0);ST.sky=['a','n',nk];
  ST.bowls={m:full('m'),r:full('r')};
  if(t<10.35){ // Tomi puts his bowl on the step
    if(t<5.6){const w=ss(t,1.75,2.25);const down=t>2.45;if(down)ST.bowls.t=full('t');
      tomi(lp(-2.86,-2.5,w),0,lp(2.2,1.15,w),down?{eyes:'dot',mouth:t>3.5?'wavy':'smile',brow:'up',lx:t>3.2?-.9:.4,ly:t>3.2?-.4:.3}:{eyes:'dot',mouth:'smile',brow:'up',lx:.5,walk:t*13,...bowl(),sq:.08*ss(t,2.25,2.4)});
      const up=ss(t,3.0,3.9);mon(AX,lp(-3.2,-1.05,up),-3.4,2.7,{sil:1,glow:t<3.55?0:1,lx:Math.sin(t*1.1)*.7,ly:.3,bob:Math.sin(t*1.4)*6});}
    // Nacho
    const x0=NX-.62;
    if(t>4.9){
      if(t<CAE){const k=cl((t-5.0)/(CAE-5.0));nacho(lp(NX+1.7,x0+.5,k),0,1.25,{eyes:'happy',mouth:'smile',brow:'up',lx:-.7,walk:t*14,...bowl()});}
      else{const u=t-CAE,f=cl(u/.45);
        if(u<.5){const q=hop(t,CAE,CAE+.5,[x0+.3,.85,1.3],[x0-.32,.1,1.55],.55);ST.bowls.n={p:q,full:u<.32,rz:f*2.7,rx:.3,frio:1};}
        else{ST.bowls.n={p:[x0-.32,.21,1.55],full:0,rz:2.95,frio:1};ST.charco=[x0-.2,1.62,back(cl((u-.42)/.3))];}
        if(t<8.6)nacho(x0+.5,0,1.25,u<.55?{eyes:'huge',mouth:'O',brow:'up',lx:-.5,lean:-.9*Math.sin(f*2.6),aL:[-215,360],aR:[190,330],sq:.12*f}
          :t<7.15?{eyes:'wet',mouth:'cry',brow:'sad',lx:-.5,ly:.7,aL:[-120,400],aR:[120,400]}:{eyes:'huge',mouth:'wavy',brow:'sad',lx:Math.sin(t*5)*.7,ly:-.5,aL:[-105,345],aR:[105,345],sweat:1,hx:Math.sin(t*46)*2.5});
        else{const g=t>DA+.12;nacho(x0+.5,0,1.25,g?{eyes:t>9.75?'happy':'wet',mouth:'smile',brow:'up',lx:.5,blush:1,...bowl()}:{eyes:'wet',mouth:'o',brow:'sad',lx:.85,aL:[-105,420],aR:[100,430]});}
      }}
    if(t>8.0){const k=ss(t,8.05,8.85),x=lp(NX+2.6,NX+.72,k),g=t>DA+.12;
      tomi(x,0,1.3,g?{eyes:'happy',mouth:'smile',brow:'up',lx:-.6,blush:1,aL:[-150,410],aR:[118,560]}:{eyes:'dot',mouth:'smile',brow:'up',lx:-.8,walk:k<1?t*14:0,aL:[lp(-70,-128,ss(t,9.0,DA)),490,.4,'sopa'],aR:[lp(80,20,ss(t,9.0,DA)),500,.4]});}
    if(t>5.6&&t<8)ST.bowls.t=full('t');
    return;}
  // the kitchen: what is left in the pot, and an empty salt shaker
  ST.nev=ss(t,11,10.4)*.55;ST.luz=lp(24,7,ss(t,10.4,11.2));ST.int=ss(t,10.5,11.15);ST.bowls.n=empty('n');
  const hay=t>11.55;ST.bowls.k={p:[.17,.93,-1.72],full:hay};
  if(t<11.72){const q=Math.sin(t*17);tomiK(.84,0,-2.55,{eyes:'dot',mouth:'flat',brow:'skew',lx:.8,ly:.1,aR:[lp(232,275,(q+1)/2),165+q*8,.3,'cazo'],aL:[-118,520]});}
  else if(t<12.72){const q=Math.abs(Math.sin((t-11.8)*15));tomiK(.84,0,-2.55,{eyes:t<12.4?'dot':'half',mouth:'flat',brow:t<12.4?'':'skew',lx:-.8,ly:0,aL:[-232,205-q*38,.3,'salv'],aR:[116,560]});}
  else tomiK(.84,0,-2.55,{eyes:'dot',mouth:'smirk',brow:'up',lx:0,aL:[-160,430],aR:[165,420],tilt:.12});
}
// ---------- 2: the morning, one bowl is still full
function manana(t){
  ST.sky=['m','m',0];ST.nev=.25;ST.luz=6;
  ST.bowls={m:empty('m'),r:empty('r'),n:empty('n'),t:full('t',{frio:1})};
  if(t>14.4){const v=t>17.1;
    if(t<18.95)tomi(-2.72,0,1.0,v?{eyes:t<17.9?'huge':'wide',mouth:t<17.9?'o':'wavy',brow:t<17.9?'up':'sad',lx:.75,ly:.8,aL:[-120,470],aR:[120,440]}:{eyes:'happy',mouth:'smile',brow:'up',lx:.2,aL:[-118,560],aR:[118,560]});
    else{const s=t<20.7?{eyes:'wide',mouth:'o',brow:'up',lx:.85}:t<22.45?{eyes:'wide',mouth:'frown',brow:'sad',lx:.85,sweat:1}:{eyes:'huge',mouth:'wavy',brow:'sad',lx:.6,sweat:1,aL:[-100,350],aR:[100,360],hx:Math.sin(t*46)*2.5};tomi(-2.52,0,1.25,s);}
    const k=ss(t,18.35,18.95),h=t>20.7&&t<22.95;
    if(t>18.2)ramon(lp(-.2,-1.22,k),0,1.45,t<19.75?{eyes:'wide',mouth:'flat',brow:'up',lx:-.7,ly:.6,walk:k<1?t*13:0}:t<20.7?{eyes:'huge',mouth:'O',brow:'up',lx:-.7,ly:.6,aL:[-104,345],aR:[104,345],tint:'#d5ddff'}
      :t<22.4?{eyes:'wide',mouth:h?'talk':'flat',brow:'sad',lx:-.8,ly:t<21.7?.5:0,tint:'#d5ddff',sweat:1,aL:t<21.7?[-150,500]:[-120,480]}:{eyes:'huge',mouth:h?'talk':'flat',brow:'sad',lx:-.85,tint:'#d5ddff',sweat:1,aL:[-215,395,.1]});}
}
// ---------- 3: he cooks all day
function cocina(t){
  const k=ss(t,23.9,24.5);ST.sky=['m','m',0];ST.nev=.25*(1-k);ST.int=k;ST.luz=8;ST.bowls={t:full('t',{frio:1}),k:{p:[.17,.93,-1.72],full:0}};if(t>24.3)delete ST.bowls.t;
  const E=[25.55,26.5,28.25],P=['zana','papa','dulce'];
  ST.vap.push([OLLA[0],1.42,OLLA[2],1.5],[OLLA[0]-.12,1.42,OLLA[2]+.1,1.2]);
  // what he throws in, flying to the pot
  E.forEach((e,i)=>{const u=(t-e)/.42;if(u>0&&u<1){const a=[1.0,1.75,-2.4],b=[OLLA[0]-.05,1.25,OLLA[2]+.1];const q=hop(t,e,e+.42,a,b,.45);put('vuela',q[0],q[1]-.62,q[2],g=>{g.clearRect(0,0,CW,CH);drawProp(g,P[i],320,600,0);},P[i],{s:1,cast:false,rz:u*4});}});
  const M=(a,b)=>inR(t,a,b);let s;
  if(t<24.95)s={eyes:'dot',mouth:'flat',brow:'angry',lx:.75,ly:.35,aR:[252+Math.cos(t*8)*22,165+Math.sin(t*8)*10,.3,'cazo'],aL:[-118,520]};
  else if(t<E[0])s={eyes:'dot',mouth:'smile',brow:'up',lx:.7,aR:[165,lp(420,300,ss(t,25.2,25.5)),.3,'zana'],aL:[-118,520]};
  else if(t<26.1)s={eyes:'dot',mouth:'smile',brow:'up',lx:.8,ly:.3,aR:[200,400],aL:[-118,520]};
  else if(t<E[1])s={eyes:'dot',mouth:'smile',brow:'up',lx:.7,aR:[165,lp(420,300,ss(t,26.15,26.45)),.3,'papa'],aL:[-118,520]};
  else if(t<27.0)s={eyes:'dot',mouth:'smile',brow:'up',lx:.8,ly:.3,aR:[200,400],aL:[-118,520]};
  else if(t<27.95)s={eyes:'wet',mouth:'frown',brow:'sad',lx:.55,ly:.3,aR:[118,438,.3,'dulce'],aL:[-60,470]};
  else if(t<E[2])s={eyes:'shut',mouth:'frown',brow:'sad',lx:.4,aR:[lp(118,190,ss(t,27.95,28.2)),lp(438,310,ss(t,27.95,28.2)),.3,'dulce'],aL:[-118,520]};
  else s={eyes:'wet',mouth:'wavy',brow:'sad',lx:.8,ly:.3,aR:[165,430],aL:[-118,520]};
  tomiK(.84,0,-2.55,s);
}
// ---------- 4: night, steps, door by door
const dedo=(x,y,z)=>({p:[x,y,z],a:[x+.5,y+5,z+.9],dark:1,up:[0,0,1],s:1.15});
function noche(t){
  const k=ss(t,28.9,30.2);ST.sky=['m','n',k];ST.nev=.55*k;ST.luz=lp(8,13,k);ST.int=1-ss(t,28.95,29.7);
  ST.bowls={t:full('t'),n:full('n'),m:full('m'),r:full('r')};
  if(t<32.4)tomiK(1.15,.18,-.75,{eyes:'wide',mouth:'wavy',brow:'sad',lx:-.7,ly:-.1,hx:Math.sin(t*46)*2,sweat:1},null);
  // big shape between the houses: one step at a time
  if(t<33.1){let u=0;for(const p of PASOS)u+=.25*back(cl((t-p+.12)/.3));const up=ss(t,29.9,30.6);mon(AX-.1*u,lp(-4.4,-2.6,up)+u*1.7+Math.max(0,...PASOS.map(p=>.12*Math.exp(-(t-p)*7)*(t>=p?1:0))),-3.6,2.8,{sil:1,glow:t<31.3?0:1,lx:-.6,ly:.2,bob:0});}
  // a hand from above takes a bowl and gives it back empty
  const come=(key,a,b)=>{ // a: hand at the bowl, b: "come"
    if(t<a-.7||t>b+1.15)return;const P=PT[key],y0=P[1]+.42,z=P[2]+.05;
    const y=t<a?lp(y0+3.6,y0,ss(t,a-.7,a-.06)):t<b?lp(y0,y0+3.3,ss(t,a+.05,b-.02)):lp(y0+3.3,y0,ss(t,b+.32,b+.72))+(t>b+.8?ss(t,b+.8,b+1.15)*3.6:0);
    ST.pata=dedo(P[0],y,z);const F=t<b;ST.bowls[key]={p:[P[0],t<a||t>b+.72?P[1]:y-.42,P[2]],full:F};};
  if(t>b0(0))ST.bowls.m=empty('m');if(t>b0(1))ST.bowls.n=empty('n');
  come('m',33.4,34.15);come('n',35.6,36.2);
  // Tomi's: one spoonful, a stop, and the spoon falls
  if(t>36.9){const P=PT.t,sx=P[0]+.2,Y=kf(t,[[37.0,4.6],[37.75,1.3],[38.15,.88],[38.55,.88],[39.25,1.75],[40.2,1.72],[41.3,1.72]]),q=t>39.3&&t<40.55?Math.sin(t*40)*.012:0;
    if(t<40.62){ST.pata=dedo(sx+q,Y,P[2]+.12);ST.cu={p:[sx-.29+q,Y-.55,P[2]+.12],r:[0,0,1.15],s:1.35};}
    else{const v=ss(t,40.6,41.2);ST.pata=dedo(sx,1.72+v*3,P[2]+.12);const f=cl((t-40.62)/(CLANG-40.62)),h0=1.17;const b=t>CLANG?Math.abs(Math.sin((t-CLANG)*13))*.14*Math.exp(-(t-CLANG)*7):0;ST.cu={p:[sx-.29+.52*f,lp(h0,.18,f*f)+b,P[2]+.12+.32*f],r:[0,.5*f,lp(1.15,Math.PI*2,f)],s:1.35};}
  }
}
const b0=i=>[34.15,36.2][i];
// ---------- 5: inside, the camera looks at the door
const PU=[-1.75,1.3,.25]; // where the arm crosses the door
function dentro(t){
  ST.sky=['n','n',0];ST.nev=.5;ST.int=1;ST.inn=1;ST.luz=4.5;ST.fondo=0;
  ST.door=t<ABRE?0:back(cl((t-ABRE)/.9))*.97;
  const V=[-.6,.93,-1.9];ST.bowls={v:{p:V,full:1,s:1.3}};
  // shape outside: passes the window, stops at the door
  const wx=kf(t,[[41.4,1.5],[41.75,.2],[42.1,-1.85],[60,-1.85]]);const claro=ss(t,51.7,52.5);
  if(t<ABRE+8||1){const m=t<SAL?{sil:1,glow:t<ABRE?0:1,lx:.35,ly:.35}:{sil:1-claro,glow:1,lx:t<53.6?-.1:.4,ly:.45,eyes:t<BEBE+.5?'half':'open',mouth:inR(t,52.5,53.5)?'talk':'flat',brow:t<54.6?'sad':''};
    if(t>BEBE+.35&&t<58.35){m.eyes='shut';m.mouth='o';}if(t>=58.35){m.eyes='happy';m.mouth='grin';m.bob=Math.sin(t*9)*8;}
    mon(wx,-.5,1.15,1.75,m,m.sil>.5?undefined:'#cfc6f2');}
  // the arm
  const T1=[-1.12,1.45,-1.75],T2=[-1.16,1.2,-1.95];
  if(t>ENTRA&&t<52.35){const p=t<47.6?kf(t,[[ENTRA,[-1.75,1.5,1.6]],[46.3,[-1.55,1.62,-.5]],[47.2,T1]]):t<50?[T1[0],T1[1]+Math.sin(t*2.2)*.03,T1[2]]:t<SAL+.1?kf(t,[[50,T1],[51.15,T2],[51.6,T2]]):kf(t,[[SAL+.1,T2],[SAL+.45,[-1.2,1.65,-1.7]],[52.3,[-1.75,1.5,1.4]]]);ST.pata={p,a:PU};}
  const S1=[-1.16,.93,-1.95];
  if(t>50.9&&t<54.75)ST.sal={p:S1,s:1.15};
  if(t>=56.25)ST.sal={p:[-.2,.93,-1.62],s:1.15};
  if(inR(t,ECHA+.05,56.7))ST.gr={p:[V[0]+.12,1.3,V[2]-.05],t0:ECHA+.05};
  // he drinks it all
  if(t>BEBE-.55){const boca=[-1.72,.98,.55],q=t<BEBE-.1?kf(t,[[BEBE-.55,[-1.75,1.5,1.2]],[BEBE-.1,[-.77,1.35,-1.7]]]):t<57.15?kf(t,[[BEBE-.1,[-.77,1.35,-1.7]],[57.1,[boca[0]+.12,boca[1]+.45,boca[2]-.2]]]):[boca[0]+.12,boca[1]+.45+Math.sin(t*14)*.012,boca[2]-.2];
    if(t<58.5)ST.pata={p:q,a:[-1.9,1.0,2.6]};
    if(t>BEBE-.1)ST.bowls.v={p:t<57.15?[q[0]+.12,q[1]-.44,q[2]-.05]:[boca[0],boca[1],boca[2]-.25],full:t<57.4,s:1.3,rx:t>57.1?.95*ss(t,57.1,57.35):0,frio:1};if(t>58.45)ST.bowls.v={p:[-1.72,.12,-.35],full:0,s:1.3};}
  // Tomi
  const x=.2,z=-2.4;let s;
  const tk=TOC.map(a=>t-a).filter(u=>u>=0).pop();
  if(t<ABRE)s={eyes:t<TOC[0]?'wide':'huge',mouth:t<TOC[0]?'flat':'wavy',brow:'up',lx:.85,sq:tk<.4?.13*Math.exp(-tk*7)*Math.cos(tk*28):0,hy:tk<.3?-10*Math.exp(-tk*9):0,aL:[-108,360],aR:[108,360],sweat:1};
  else if(t<47.75)s={eyes:'huge',mouth:t<ENTRA+.6?'o':'O',brow:'up',lx:.85,ly:t<ENTRA?0:-.1,sweat:1,aL:[-104,345],aR:[104,345],hx:Math.sin(t*46)*3,lean:-.25*ss(t,ENTRA,47)};
  else if(t<53.75)s={eyes:'squint',mouth:'wavy',brow:'sad',lx:.3,sweat:t<49,aL:[-104,345],aR:[104,345],lean:-.25,hx:t<49?Math.sin(t*46)*2.5:0};
  else if(t<54.75)s={eyes:'wink',mouth:'o',brow:'skew',lx:.8,ly:.4,aL:[-104,380],aR:[104,380]};
  else if(t<56.25){const q=t>ECHA?Math.abs(Math.sin((t-ECHA)*15)):0;s={eyes:'dot',mouth:'smile',brow:'up',lx:.8,ly:.3,aR:[262,258-q*34,.2,'salb'],aL:[-116,540]};}
  else if(t<57.7)s={eyes:'wide',mouth:'o',brow:'up',lx:.9,ly:-.1,aL:[-120,500],aR:[120,500]};
  else s={eyes:'happy',mouth:'grin',brow:'up',lx:.5,blush:1,aL:[-170,300+Math.sin(t*13)*20],aR:[170,300-Math.sin(t*13)*20]};
  tomiN(x,Math.max(0,t>58.2?Math.abs(Math.sin((t-58.2)*7))*.12:0),z,s,0);
}
// ---------- 6: notes on the doors
function notas(t){
  ST.sky=['m','m',0];ST.nev=.2;ST.luz=6;ST.notas=1;ST.bowls={t:empty('t'),n:empty('n'),m:empty('m'),r:empty('r')};
  if(t<62)tomi(-2.62,0,1.05,{eyes:'happy',mouth:'grin',brow:'up',lx:.6,ly:-.2,blush:1,aR:[190,350],aL:[-118,560]});
  if(t>62.6){const L=t<65.5?{eyes:'dot',mouth:'smile',brow:'up',lx:-.85,ly:-.2,aL:[-112,560],aR:[112,560]}:t<66.35?{eyes:'wide',mouth:'flat',brow:'up',lx:-.85,ly:-.1}:t<67.35?{eyes:'huge',mouth:'O',brow:'up',lx:-.85,aL:[-150,420],aR:[150,420]}:{eyes:'half',mouth:'frown',brow:'angry',lx:0,ly:0,red:.35,aL:[-60,500,.5],aR:[60,520,.5]};
    ramon(RX+DX+1.12,0,1.25,L);
    if(t>66.6){const k=ss(t,66.6,67.15);nacho(lp(RX+3.2,RX+1.42,k),0,1.0,{eyes:'happy',mouth:'grin',brow:'up',lx:-.6,walk:k<1?t*14:0,aR:[60,500,.5],aL:k<1?0:[-205,400+Math.sin(t*20)*8,.1],hy:k<1?0:Math.sin(t*24)*6});}}
}
// ---------- 7: dusk again, and the loop
function ocaso(t){
  ST.nev=.55;ST.luz=22;ST.bowls={n:full('n'),m:full('m')};
  if(t>73.0)return portada(t);
  const f=ss(t,72.2,73.0),h=t<72.2;
  tomi(-2.86,0,2.2,h?{eyes:'happy',mouth:'smile',brow:'up',lx:t<70.4?.5:-.4,blush:1,...bowl()}:{eyes:'wide',mouth:'wavy',brow:'up',lx:-.75*f,ly:-.1*f,...bowl()});
  nacho(lp(-3.95,-5.4,f),0,1.7,{eyes:'happy',mouth:inR(t,68.4,70.3)?'grin':'smile',brow:'up',lx:.7,aR:inR(t,68.4,70.4)?[225,400,.1]:[8,505,.5,'sopa'],aL:inR(t,68.4,70.4)?[-118,540]:BZ});
  ramon(lp(-1.82,-.3,f),0,1.6,t<70.4?{eyes:'half',mouth:'frown',brow:'angry',lx:-.6,red:.25,aL:[-60,500,.5],aR:[60,520,.5]}:{eyes:'dot',mouth:'smile',brow:'up',lx:-.5,...bowl()});
  mon(AX+.42+.75*(1-f),lp(-.35,-1.55,f),-3.4,2.35,{sil:1,glow:1,lx:lp(.2,.5,f),ly:lp(.5,.3,f),bob:Math.sin(t*1.4)*6});
}
// ---------- camera. p, l: where from and to; p2, l2: end of the push; d: glide in; cut, tr: jumps
const SH=[
 {t:0,p:[-3.2,1.25,6.55],p2:[-3.2,1.28,6.35],l:[-3.2,1.55,2.2],l2:[-3.2,1.56,2.2],f:36},
 {t:1.6,d:.8,p:[-3.1,1.5,8.0],p2:[-3.5,1.5,7.9],l:[-2.9,1.35,0],l2:[-3.6,1.5,0],f:38},
 {t:3.0,d:.9,p:[-4.2,1.2,8.2],p2:[-4.3,1.2,7.5],l:[-4.35,2.0,-2],l2:[-4.4,2.05,-2],f:38,sh:3.95},
 {t:5.05,d:.7,p:[NX-.28,1.25,6.7],p2:[NX-.32,1.2,6.2],l:[NX-.28,1.0,1],l2:[NX-.32,1.0,1],f:38,sh:6.52},
 {t:8.35,d:.6,p:[NX+.25,1.2,6.1],p2:[NX+.25,1.2,5.7],l:[NX+.25,1.05,1],f:38},
 {t:10.12,d:1.1,p:[.8,1.6,1.4],p2:[.8,1.55,1.15],l:[.8,1.3,-2.5],l2:[.8,1.27,-2.5],f:50},
 {t:MANANA,tr:'PaperTear',td:.6,p:[MX-.6,1.7,5.0],p2:[MX-.5,1.65,4.7],l:[MX-.5,.62,.5],f:40},
 {t:13.95,d:.8,p:[NX-.6,1.7,4.8],p2:[NX-.5,1.65,4.5],l:[NX-.5,.62,.5],f:40},
 {t:15.8,d:1.25,p:[-2.25,1.35,5.6],p2:[-2.12,1.2,4.4],l:[-2.25,.85,.6],l2:[-2.12,.72,.6],f:40},
 {t:18.4,d:.7,p:[-1.88,1.25,6.5],p2:[-1.88,1.25,6.1],l:[-1.88,1.08,1.2],f:40},
 {t:DIA,d:1.0,p:[.9,1.6,1.4],p2:[.95,1.55,1.05],l:[.9,1.3,-2.5],l2:[.95,1.25,-2.5],f:49},
 {t:NOCHE,d:1.3,p:[-2.6,1.6,9.6],p2:[-3.0,1.6,9.2],l:[-2.9,1.95,0],l2:[-3.4,1.95,0],f:42,sh:30.75},
 {t:32.45,d:.95,p:[MX-.4,1.45,6.6],p2:[MX-.4,1.45,6.2],l:[MX-.4,1.3,.4],f:42},
 {t:34.6,d:.85,p:[NX-.4,1.45,6.6],p2:[NX-.4,1.45,6.2],l:[NX-.4,1.3,.4],f:42},
 {t:36.75,d:.9,p:[-1.8,1.35,5.6],p2:[-1.8,1.2,4.9],l:[-1.8,1.1,.5],l2:[-1.8,.95,.6],f:42},
 {t:DENTRO,cut:1,p:[-.72,1.5,-7.9],p2:[-.72,1.45,-7.6],l:[-.76,1.3,-1],l2:[-.76,1.28,-1],f:48},
 {t:45.3,d:.8,p:[-.72,1.45,-7.5],p2:[-.7,1.42,-6.7],l:[-.76,1.28,-1.2],l2:[-.74,1.25,-1.6],f:48},
 {t:49.8,d:.8,p:[-.7,1.5,-5.4],p2:[-.75,1.45,-4.9],l:[-.95,1.15,-1.9],l2:[-1.0,1.1,-1.9],f:42},
 {t:52.0,d:.6,p:[-1.25,1.32,-4.6],p2:[-1.25,1.32,-4.4],l:[-1.41,1.22,-1.6],l2:[-1.41,1.22,-1.6],f:42},
 {t:53.65,d:.6,p:[-.55,1.4,-6.3],p2:[-.55,1.4,-6.0],l:[-.55,1.2,-2],f:46},
 {t:56.3,d:.6,p:[-.72,1.45,-7.5],p2:[-.74,1.42,-7.2],l:[-.76,1.25,-1.2],l2:[-.76,1.22,-1.2],f:46},
 {t:NOTAS,tr:'PaperTear',td:.6,p:[-1.95,1.4,5.4],p2:[-2.4,1.45,5.7],l:[-1.95,1.2,.5],l2:[-2.4,1.22,.5],f:40},
 {t:60.9,d:1.0,p:[NX+.2,1.5,5.0],p2:[NX-.5,1.5,3.6],l:[NX-.1,1.4,0],l2:[NX-.55,1.45,0],f:38},
 {t:62.8,d:.75,p:[MX-.5,1.5,3.7],p2:[MX-.55,1.5,3.5],l:[MX-.55,1.45,0],f:38},
 {t:63.95,d:.9,p:[RX+.05,1.35,5.0],p2:[RX-.1,1.32,4.6],l:[RX+.02,1.25,.3],l2:[RX-.1,1.22,.3],f:40},
 {t:66.25,d:.8,p:[RX+.25,1.35,6.6],p2:[RX+.25,1.33,6.3],l:[RX+.25,1.2,.3],f:40},
 {t:OCASO,tr:'PaperTear',td:.6,p:[-2.9,1.35,8.6],p2:[-2.9,1.35,8.3],l:[-2.9,2.0,1.5],f:42},
 {t:72.2,d:.9,p:[-3.2,1.25,6.55],l:[-3.2,1.55,2.2],f:36},
];
