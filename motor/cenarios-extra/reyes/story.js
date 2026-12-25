let SC=1;const END=DUR;
const inR=(t,a,b)=>t>=a&&t<b;
const CC=(sc,...a)=>{SC=sc;C(...a);SC=1;};
const K=.94;
// replays: [from, to, story time at start, story time at end]
const RM=[[41.95,42.75,20.55,21.35],[42.75,43.5,25.95,26.7]];
const remap=t=>{for(const[a,b,x,y]of RM)if(t>=a&&t<b)return lp(x,y,(t-a)/(b-a));return t;};
let ST;
const TO=(p,s,gy=0,key='to')=>CC(K,'tomi',key,...p,s,gy);
const LU=(p,s,gy=0,key='lu')=>CC(K,'lu',key,...p,{aL:[-124,560,.32,'trapo'],...s},gy);
const RA=(p,s,gy=0)=>CC(1.08,'ramon','rm',...p,s,gy);
const GL=(i,l,b,o={})=>ST.gl.push({i,l,b,...o});
const run=t=>({walk:t*24,bob:-Math.abs(Math.sin(t*12))*14});
const ry=t=>Math.abs(Math.sin(t*12))*.1;
const UPA={aL:[-150,300],aR:[150,300]};
// a line of neighbours letting their balloons go
const crowd=(t,m='smile',o={})=>[['nacho',-2.35,-2.5],['x3',2.55,-2.6],['x1',-3.5,-2.0],['x5',3.7,-2.1],['mateo',-1.2,-3.0],['x2',4.6,-2.7],['x4',-4.5,-2.7]].forEach(([w,x,z],i)=>{x+=o.x||0;const up=o.up?((t*.42+i*.29)%1.6):0;
  if(o.no&&o.no.includes(i))return;
  CC(.88,w,'pc'+i,x,o.jump?Math.abs(Math.sin(t*7+i))*.12:0,z,{eyes:m==='smile'?'happy':'wide',mouth:m==='smile'?(i%2?'grin':'smile'):m,brow:'up',lx:o.lx??(x<0?.5:-.5),ly:o.up?-.7:0,aL:[-112,560],aR:o.up||o.jump?[128,300+Math.sin(t*5+i)*12]:[112,560],...o.f},0);
  if(o.up){const y=1.35+Math.max(0,up-.35)*3.6;GL(i+7,[x+.31,y,z+.12],[x+.36,y+1.3,z+.05]);}});
// Tomi's balloon: the letter is the weight, the balloon strains above it
const TG=(l,h=1.62,o={})=>GL(0,l,[l[0]+(o.dx||0),l[1]+h,l[2]-.12+(o.dz||0)],o);
const STUCK={rl:.32,rx:-.25,top:.12};
const stuck=(t,o={})=>TG([CR[0],.13,CR[2]],1.55,{...STUCK,rz:Math.sin(t*3)*.06,dx:Math.sin(t*2.2)*.03,...o});
const cover=(e,t)=>{ST.cr=1;ST.sky=1;TG([CR[0],.2,CR[2]-.1],1.32,{...STUCK,rz:.05,dx:.03,dz:-.35});
  TO([.14,0,.25],{eyes:'huge',mouth:'O',brow:'up',lx:.55,ly:.1,bob:0,tilt:-.05,aL:[-168,340],aR:[150,330]});};
const LX_=2.75; // where Lu stands
const LUI={eyes:'half',mouth:'flat',brow:'skew',lx:-.3,aL:[-52,486,.6,'trapo'],aR:[52,500,.6]};
function acts(t){ST={gl:[],sky:1,cr:0,gr:0,shoes:1};
  if(t<.87||t>=63.34){cover(t>1,t);if(t<.87||t>63.6)crowd(0,'O',{no:[1,3,5]});else crowd(0,'O',{no:[1,3,5]});return stage(t);}
  if(t<3.31){ // the letter comes down like a stone and drags the balloon
    const hit=2.2,k=cl((t-.8)/(hit-.8)),y=t<hit?lp(4.6,.13,k*k):.13,u=t-hit;
    const by=t<hit?y+1.5:lp(.42,1.68,back(cl((u-.16)/.45))),sq=t<hit?-.18*k:u<.16?.42:.42*Math.exp(-(u-.16)*9)*Math.cos((u-.16)*26);
    ST.cr=t<hit?0:back(cl(u/.16));
    GL(0,[CR[0],y,CR[2]],[CR[0],t<hit?by:u<.16?lp(1.63,.42,cl(u/.08)):by,CR[2]-.14],{...STUCK,rl:t<hit?Math.sin(t*22)*.18:.32,sq,rz:t<hit?Math.sin(t*19)*.14:Math.sin(t*12)*.08});
    TO([-.35,u>0&&u<.3?Math.sin(u/.3*Math.PI)*.22:0,-.1],{eyes:t<hit?'wide':'huge',mouth:t<hit?'o':'O',brow:'up',lx:.6,ly:t<hit?lp(-1,.3,k*k):.6,tilt:t<hit?-.08:Math.sin(t*44)*.012,aL:t<hit?[-112,560]:[-150,330],aR:t<hit?[112,560]:[150,330]});
    crowd(t,t<hit?'o':'O',{no:[1,5],f:{ly:t<hit?-.6:.2}});return stage(t);}
  if(t<4.72){ // it will not move
    ST.cr=1;const q=Math.sin(t*15),l=.03*Math.max(0,q);GL(0,[CR[0],.13,CR[2]],[CR[0]+.1,1.72+l,CR[2]-.34],{...STUCK,sq:-.06*Math.max(0,q),rz:.12});
    TO([.2,l*.5,.1],{eyes:'squint',mouth:'zip',brow:'angry',lx:.5,red:.25,lean:-.12,tilt:-.06+q*.02,sweat:1,aL:[150,456-q*8,.3],aR:[236,430-q*8,.2]});crowd(t,'smile',{up:1,no:[1,5]});return stage(t);}
  if(t<7.18){crowd(t,'smile',{up:1});ST.kings=[lp(-6,3,(t-4.72)/2.5),23.5];
    RA([1.45,0,-1.2],{eyes:'happy',mouth:'grin',brow:'up',aL:[-150,310+Math.sin(t*6)*14],aR:[112,560]});CC(K,'x5','k2',-.9,Math.abs(Math.sin(t*8))*.08,-.6,{eyes:'happy',mouth:'grin',brow:'up',...UPA},0);
    const y=1.35+Math.max(0,t-5.2)*1.5;GL(3,[-.22,y,-.45],[-.18,y+1.3,-.52]);return stage(t);}
  if(t<8.2){RA([-7.95,0,-.45],{eyes:'dot',mouth:'talk',brow:'skew',lx:-.3,aL:[-215,410,.3],aR:[112,560]});return stage(t);}
  if(t<10.35){ // what a lie does to a letter
    const f=t>9.74?Math.pow((t-9.74)*3.1,2)*1.2:0,m=t>8.96?1:0;GL(3,[-6.35,1.28-f+Math.sin(t*2.2)*.04,.6],[-6.33,2.55-f+Math.sin(t*2.2)*.05,.5],{ry:Math.sin(t*1.6)*.18,sq:m&&t<9.74?.05*Math.sin(t*30):0});return stage(t);}
  if(t<13.12){ // don Ramón tries it
    const drop=t>12.2,k=cl((t-12.2)/.32),h=t>12.52,x=-6.3;RA([x-(h?.12:0),h?Math.abs(Math.sin((t-12.52)*13))*.16*Math.exp(-(t-12.52)*1.2):0,0],h?{eyes:'huge',mouth:'shout',brow:'up',tilt:Math.sin(t*36)*.03,sweat:1,aL:[-160,320],aR:[150,330],lx:.4,ly:.5}:{eyes:t<11.4?'half':'happy',mouth:t<12.15?'talk':'smile',brow:t<11.4?'up':'skew',lx:.2,tilt:.05,aL:[-150,370+Math.sin(t*5)*8,.3],aR:drop?[230,400,.2]:[236,440,.2]});
    const ly=drop?lp(.93,.12,k*k):.93;GL(1,[x+.78,ly,.2],[x+.82,h?lp(.6,1.5,back(cl((t-12.55)/.4))):ly+1.25,.05],{rl:h?.3:.04,rx:h?-.25:0,sq:h?.3*Math.exp(-(t-12.52)*8):0});if(h){ST.cr=.62*back(cl((t-12.52)/.15));ST.crp=[x+.78,0,.2];}return stage(t);}
  if(t<15.65){ST.cr=1; // caught
    const r=ss(t,14.6,15.2);stuck(t,{dz:-.2});TO([-.1,0,.1],{eyes:t<14.6?'dot':'wide',mouth:t<14.6?'wavy':'zip',brow:t<14.6?'up':'sad',lx:t<13.9?-.8:.8*Math.sin(t*5),ly:t>14.6?.2:-.2,sweat:1,red:r,tilt:.05,aL:[-56,540,.5],aR:[56,540,.5]});
    crowd(t,'flat',{no:[1,5],f:{eyes:'half',brow:'skew',lx:.35}});return stage(t);}
  if(t<18.17){ST.cr=1;stuck(t);TO([-.1,0,.1],{eyes:'sad',mouth:'flat',brow:'sad',red:.5});return stage(t);}
  if(t<20.18){ // Lu pulls with him, the letter comes loose
    const free=ss(t,19.62,19.9),q=Math.sin(t*14)*(1-free);ST.cr=1;const ly=lp(.13,.72,free)+.02*q;GL(0,[CR[0],ly,CR[2]],[CR[0],lp(1.72,2.25,free)+.03*q,CR[2]-.2],{rl:lp(.32,0,free),rx:-.25*(1-free),rz:q*.04});
    const s={eyes:free>.5?'happy':'squint',mouth:free>.5?'grin':'zip',brow:free>.5?'up':'angry'};
    TO([.22,0,.1],{...s,lx:.6,lean:-.14*(1-free),aL:[110,470-q*8,.4],aR:[262,430-q*8,.2]});LU([1.74,0,.1],{...s,lx:-.6,lean:.14*(1-free),aL:[-262,446+q*8,.2,'trapo'],aR:[-110,480+q*8,.4]});crowd(t,'smile',{no:[1,5]});return stage(t);}
  if(t<22.46){ // "I am too big for that"
    ST.cr=1;TG([.35,1.0,.35],1.35);TO([0,0,.05],{eyes:'dot',mouth:t<21.2?'flat':'o',brow:t<21.2?'skew':'up',lx:.8,aL:[-112,560],aR:[128,420,.3]});
    LU([1.55,0,.3],{eyes:t<21.55?'half':inR(t,21.55,22.05)?'line':'half',mouth:t>21.2&&t<22.3?'talk':'flat',brow:t<21.55?'skew':'up',lx:t<21.2?-.6:.5,ly:-.2,tilt:.04,aL:[-60,470,.6,'trapo'],aR:[70,498,.6]});crowd(t,'smile',{up:1,no:[1,3,5]});return stage(t);}
  if(t<25.15){ // up, up, and down again
    const h=24.86,k=cl((t-24.32)/(h-24.32)),y=t<24.32?lp(.9,4.1,ss(t,22.4,24.2)):t<h?lp(4.1,.13,k*k):.13,u=t-h;ST.cr=1;
    GL(0,[CR[0],y,CR[2]],[CR[0],u<0?y+1.4:lp(.42,1.68,back(cl((u-.08)/.4))),CR[2]-.15],{...(u<0?{rl:Math.sin(t*6)*.12}:STUCK),sq:u<0?(t>24.32?-.18*k:0):.4*Math.exp(-u*8)});
    const f=t>24.3,g=cl((y-.13)/4);TO([-.15,f?0:Math.abs(Math.sin(t*8))*.1,0],{eyes:f?'huge':'happy',mouth:f?'O':'grin',brow:'up',lx:.6,ly:lp(.5,-1,g),...UPA});
    LU([2.05,0,-.05],{eyes:f?'wide':'happy',mouth:f?'O':'smile',brow:'up',lx:-.6,ly:lp(.5,-1,g),aL:f?[-150,330,.32,'trapo']:[-124,470,.32,'trapo'],aR:[124,470]});crowd(t,f?'O':'smile',{no:[1,3,5]});return stage(t);}
  if(t<27.0){ // the crack runs to Lu
    ST.cr=1;ST.gr=ss(t,25.35,26.05);stuck(t);TO([-.2,0,0],{eyes:'wide',mouth:t<26.7?'shout':'o',brow:'up',lx:.6,ly:.4,sweat:1,...{aL:[-150,350],aR:[150,350]}});
    const j=t>26.0;LU([LX_,j&&t<26.25?Math.sin((t-26)/.25*Math.PI)*.14:0,.2],{eyes:j?'wide':'dot',mouth:j?'wavy':'o',brow:j?'sad':'up',lx:j?.7:-.7,ly:j?0:.4,sweat:j,aL:[-60,490,.6,'trapo'],aR:[60,506,.6]});crowd(t,'O',{no:[1,3,5]});return stage(t);}
  if(t<28.31){ST.cr=1;stuck(t);return stage(t);}
  if(t<29.87){TO([-19.2,Math.abs(Math.sin(t*6))*.03,-1.1],{eyes:'wet',mouth:'smile',brow:'up',blush:1,lx:.7,ly:-.2,tilt:.06,aL:[-20,470,.5],aR:[30,480,.5]});return stage(t);}
  if(t<32.62){ST.cr=1;stuck(t);return stage(t);}
  if(t<33.5){ST.cr=ST.gr=1;const k=ss(t,32.72,33.05);stuck(t,{dz:-.3});TO([0,0,.1],{eyes:k<.6?'dot':'wide',mouth:k<.6?'flat':'o',brow:k<.6?'skew':'up',lx:lp(-.7,1,k),ly:lp(.7,0,k),tilt:lp(-.08,.1,k),aL:[-112,560],aR:[112,560]});crowd(t,'smile',{no:[1,3,5]});return stage(t);}
  if(t<35.8){ST.cr=ST.gr=1; // she looks at the balloons
    const c=t>34.68;LU([LX_,0,.2],{eyes:c?'wet':'sad',mouth:c?'wavy':'flat',brow:'sad',lx:-.35,ly:-1,tilt:-.08,tear:t>34.85,aL:[-46,480,.6,'trapo'],aR:[40,486,.6]});[['x1',-.2,-2.6],['x3',1.2,-3.0],['x4',4.3,-2.8]].forEach(([w,x,z],i)=>{CC(.88,w,'pc'+i,x,0,z,{eyes:'happy',mouth:'grin',brow:'up',ly:-.7,aR:[128,300]},0);const y=1.35+((t*.8+i*.5)%2.2);GL(i+7,[x+.31,y,z+.12],[x+.36,y+1.3,z+.05]);});return stage(t);}
  if(t<37.85){ // last year: hers burst
    const b=t>37.24,x=-7.6;if(!b)GL(6,[x+.66,.92+Math.sin(t*3)*.03,.5],[x+.68,2.05+Math.sin(t*3)*.05,.35],{sq:t>36.9?-.06*Math.sin(t*50):0});else GL(6,[x+.66,lp(.92,.03,cl((t-37.3)/.4)),.55],[x,2,.3],{nob:1,rx:-1.35*cl((t-37.3)/.4),rl:.3});
    CC(K*.86,'lu','lu',x,0,.3,{eyes:b?'huge':'happy',mouth:b?'O':'grin',brow:'up',lx:.5,ly:b?-.3:-.6,aL:b?[-150,350]:[-112,540],aR:b?[150,350]:[225,450,.2]},0);[['x3',-9.0,-1.0],['x1',-5.9,-1.2]].forEach(([w,X,z],i)=>CC(.88,w,'pc'+i,X,0,z,{eyes:b?'wide':'happy',mouth:b?'o':'grin',brow:'up',lx:i?-.6:.6},0));return stage(t);}
  if(t<40.25){ST.dawn=1;ST.sky=0;const s=t>39.45;CC(K*.95,'lu','lu',HOUSE[0]-.15,0,HOUSE[2]+1.05,{eyes:s?'wet':'wide',mouth:s?'frown':'o',brow:'sad',lx:-.8,ly:.1,tilt:s?-.1:0,tear:s,aL:[-70,470,.5,'trapo'],aR:[40,490,.5]},0);return stage(t);}
  if(t<41.95){ST.cr=ST.gr=1;LU([LX_,0,.2],{eyes:'sad',mouth:'flat',brow:'sad',lx:-.5,ly:.5,tear:1,tilt:-.05,aL:[-36,466,.6,'trapo'],aR:[34,500,.6]});TO([1.62,0,-.05],{eyes:'sad',mouth:'o',brow:'sad',lx:.8,ly:.1,aL:[-112,560],aR:[146,470,.3]});return stage(t);}
  if(t<44.4){ST.cr=ST.gr=1;stuck(t);LU([LX_,0,.2],{eyes:'wide',mouth:'wavy',brow:'sad',lx:-.5,ly:.1,tear:1,tilt:Math.sin(t*40)*.008,aL:[-46,480,.6,'trapo'],aR:[40,486,.6]});return stage(t);}
  if(t<45.55){const y=.53;TO([BENCH[0]-.55,y-.41,BENCH[2]+.36],{sit:1,eyes:'dot',mouth:'smile',brow:'up',lx:-.1,ly:.9,tilt:.05,aL:[-52,560,.4,'hoja'],aR:[26+Math.sin(t*22)*9,520,.5,'lapiz']},null);
    LU([BENCH[0]+.6,y-.41,BENCH[2]+.36],{sit:1,eyes:'half',mouth:'talk',brow:'skew',lx:.8,ly:-.2,tilt:.06},null);return stage(t);}
  if(t<49.05){ST.cr=ST.gr=1;stuck(t);return stage(t);}
  if(t<50.31){ST.cr=ST.gr=1;const k=ss(t,49.15,49.6);TO([1.5,0,.1],{eyes:'happy',mouth:'smile',brow:'up',blush:1,lx:.7,aL:[-70,520,.4,'hoja'],aR:[lp(90,212,k),lp(520,440,k),.3,'lapiz']});LU([LX_+.05,0,.15],{eyes:'wet',mouth:t>49.6?'o':'flat',brow:'sad',lx:-.7,tilt:-.05,tear:t<49.8,aL:[lp(-60,-120,ss(t,49.7,50.1)),lp(500,458,ss(t,49.7,50.1)),.4,'trapo'],aR:[60,510,.5]});return stage(t);}
  if(t<51.67){ST.cr=ST.gr=1;return stage(t);}
  if(t<52.5){ // will it hold?
    ST.cr=ST.gr=1;const q=Math.sin(t*34)*.02;GL(0,[CR[0]+.35,.62+q,.5],[CR[0]+.35,1.95+q,.35],{sq:-.05,rz:q*3});TO([.32,0,.05],{eyes:'wide',mouth:'zip',brow:'up',lx:.7,ly:-.2,aL:[-20,470,.5],aR:[20,480,.5]});LU([2.3,0,.05],{eyes:'wide',mouth:'zip',brow:'up',lx:-.7,ly:-.2,aL:[-20,470,.5,'trapo'],aR:[20,480,.5]});crowd(t,'o',{no:[1,3,5],f:{ly:-.1}});return stage(t);}
  if(t<53.33){const u=t-52.5,y=.7+u*3.2+u*u*3.5;ST.sky=2;ST.my=33;ST.kings=[lp(0,6,u/.83),32];GL(0,[.95+u*.3,y,-.2-u*1.2],[1+u*.3,y+1.35,-.3-u*1.2],{rl:Math.sin(t*9)*.16});
    TO([.1,.12*Math.abs(Math.sin(t*9)),.3],{eyes:'happy',mouth:'shout',brow:'up',ly:-1,lx:.3,...UPA});LU([1.85,.12*Math.abs(Math.cos(t*9)),.3],{eyes:'happy',mouth:'grin',brow:'up',ly:-1,lx:-.3,aL:[-150,300,.32,'trapo'],aR:[150,300]});crowd(t,'smile',{jump:1,no:[1,3,5]});return stage(t);}
  if(t<56.95){ // morning
    ST.dawn=1;ST.sky=0;ST.shoes=2;const c=t>55.68;ST.tan=[HOUSE[0]-.6,0,HOUSE[2]+1.35,0,0];const j=t>54.2;
    LU([HOUSE[0]+1.0,j?Math.abs(Math.sin(t*8))*.1:0,HOUSE[2]+1.0],{eyes:t<55.6?'huge':'wet',mouth:t<55.6?'O':'grin',brow:'up',lx:-.7,ly:.2,blush:1,aL:[-150,310,.32,'trapo'],aR:[150,310]});
    if(0)TO([lp(HOUSE[0]-2.6,HOUSE[0]-1.42,ss(t,54.9,55.5)),t<55.5?ry(t):0,HOUSE[2]+1.0],{eyes:t<55.5?'wide':'happy',mouth:'grin',brow:'up',lx:.7,...(t<55.5?{walk:t*24}:{}),...UPA});return stage(t);}
  if(t<60.72){ // both on it
    ST.dawn=1;ST.sky=0;ST.shoes=2;const x=lp(-9,4.4,(t-56.95)/3.77),b=Math.abs(Math.sin(t*7))*.03;ST.tan=[x,b,.6,(x+9)/.43,0,1];const w=t*9;
    TO([x+.3,.52+b,.5],{sit:1,eyes:'happy',mouth:'grin',brow:'up',lx:.5,tilt:Math.sin(t*5)*.04,walk:w,aL:[120,470,.2],aR:[168,452,.1]},null);LU([x-.56,.52+b,.47],{sit:1,eyes:'happy',mouth:'grin',brow:'up',lx:.5,blush:1,tilt:Math.sin(t*5+1)*.05,walk:w+1,aL:[-130,300+Math.sin(t*9)*20,.3,'trapo'],aR:[150,470,.2]},null);
    return stage(t);}
  // one year later
  const s=t>62.3;TO([-.1,0,.2],{eyes:t<61.6?'half':'happy',mouth:'smirk',brow:'skew',lx:t<61.6?.1:.7,ly:t<61.6?.9:-.2,tilt:.06,aL:[-46,500,.5,'hoja'],aR:[40+Math.sin(t*20)*10,470,.5,'lapiz']});crowd(t,'smile',{up:1,no:[1,5]});return stage(t);
}
function stage(t){stepReyes(PL,t,ST);}
// ---------- camera
const CV={p:[.52,1.4,4.3],l:[.52,1.33,-.1]};
const HX=HOUSE[0],HZ=HOUSE[2];
const SH=[
 {t:-1,p:CV.p,l:CV.l,p2:[.52,1.39,4.15],l2:CV.l},
 {t:.87,cut:1,p:[.25,1.0,5.6],l:[.3,3.3,0],p2:[.35,1.15,5.0],l2:[.35,1.25,0],hold:2.15,f:42,sh:2.2},
 {t:3.31,cut:1,p:[.66,1.25,4.9],l:[.66,1.18,.1],p2:[.66,1.2,4.4],l2:[.66,1.2,.1]},
 {t:4.72,cut:1,p:[.1,1.3,7.2],l:[.1,2.0,-2],p2:[.0,3.4,9.6],l2:[0,3.9,-4],f:44},
 {t:7.18,cut:1,p:[-8.8,1.75,5.8],l:[-8.8,1.75,-1.2],p2:[-8.7,1.7,5.2],l2:[-8.7,1.7,-1.2],f:40},
 {t:8.2,cut:1,p:[-6.35,1.75,5.3],l:[-6.35,1.72,.5],p2:[-6.35,1.65,4.7],l2:[-6.35,1.72,.5],sh:9.78},
 {t:10.35,cut:1,p:[-6.0,1.35,5.1],l:[-6.0,1.3,0],p2:[-6.0,1.3,4.5],l2:[-6.0,1.25,0],sh:12.52},
 {t:13.12,cut:1,p:[.2,1.4,4.6],l:[.2,1.3,0],p2:[.12,1.4,3.6],l2:[.1,1.3,0]},
 {t:14.6,cut:1,p:[-.08,1.4,2.4],l:[-.1,1.28,.1],p2:[-.1,1.38,1.9],l2:[-.1,1.28,.1]},
 {t:15.65,cut:1,p:[.3,1.4,4.2],l:[.3,1.25,0],p2:[.3,1.4,3.6]},
 {t:18.17,cut:1,p:[.98,1.3,6.4],l:[.98,1.3,0],p2:[.98,1.35,5.8],l2:[.98,1.4,0]},
 {t:20.18,cut:1,p:[1.1,1.35,4.4],l:[1.1,1.2,.2],p2:[1.55,1.3,3.1],l2:[1.55,1.12,.2]},
 {t:22.46,cut:1,p:[.95,.9,6.2],l:[.95,1.5,0],p2:[.95,1.0,6.6],l2:[.95,3.3,0],hold:24.1,f:44},
 {t:24.32,cut:1,p:[.95,1.3,7.6],l:[.95,1.9,0],p2:[.95,1.2,7.2],l2:[.95,1.45,0],sh:24.88},
 {t:25.15,cut:1,p:[.55,2.0,5.6],l:[.55,1.0,.1],p2:[2.35,1.7,5.2],l2:[2.35,.95,.1],hold:26.2,f:38},
 {t:27.0,cut:1,p:[.3,1.4,4.2],l:[.3,1.25,0],p2:[.3,1.4,3.6]},
 {t:28.31,cut:1,p:[-18.4,1.55,4.1],l:[-18.4,1.6,-1.6],p2:[-18.35,1.55,3.6],l2:[-18.35,1.6,-1.6],f:42},
 {t:29.87,cut:1,p:[.3,1.4,4.2],l:[.3,1.25,0],p2:[.3,1.4,3.4]},
 {t:32.62,cut:1,p:[.05,1.4,3.0],l:[.05,1.28,.1],p2:[.15,1.4,2.5],l2:[.15,1.28,.1]},
 {t:33.5,cut:1,p:[2.4,.75,4.4],l:[2.3,1.75,-.3],p2:[2.55,.75,3.8],l2:[2.45,1.7,-.3],f:42},
 {t:34.68,cut:1,p:[2.7,1.25,2.4],l:[2.7,1.22,.2],p2:[2.72,1.25,1.95]},
 {t:35.8,cut:1,p:[-7.28,1.25,4.9],l:[-7.28,1.35,.3],p2:[-7.28,1.3,4.4],l2:[-7.28,1.3,.3],sh:37.26},
 {t:37.85,cut:1,p:[HX-.5,1.6,2.9],l:[HX-.5,1.45,HZ+.6],p2:[HX-.62,1.6,1.4],l2:[HX-.62,1.36,HZ+.6],f:36},
 {t:40.25,cut:1,p:[2.2,1.3,5.3],l:[2.2,1.2,.1],p2:[2.25,1.25,4.6],l2:[2.25,1.12,.1]},
 {t:43.5,cut:1,p:[2.7,1.35,3.4],l:[2.7,1.22,.2],p2:[2.73,1.3,2.0],l2:[2.73,1.24,.2],hold:43.95,sh:43.92},
 {t:44.4,cut:1,p:[6.62,1.35,3.7],l:[6.62,1.3,-1.4],p2:[6.62,1.35,3.2]},
 {t:45.55,cut:1,p:[1.4,1.4,4.2],l:[1.4,1.25,0],p2:[1.4,1.4,3.6]},
 {t:49.05,cut:1,p:[2.15,1.25,4.9],l:[2.15,1.12,.1],p2:[2.15,1.25,4.4]},
 {t:50.31,cut:1,p:[1.4,1.4,4.2],l:[1.4,1.25,0],p2:[1.4,1.4,3.6]},
 {t:51.67,cut:1,p:[1.33,1.2,6.4],l:[1.33,1.35,.1],p2:[1.33,1.15,5.9]},
 {t:52.5,cut:1,p:[.95,.8,6.6],l:[.95,2.1,-2],p2:[.95,1.0,7.6],l2:[1.4,5.2,-6],f:50},
 {t:53.33,cut:1,p:[HX-.1,2.3,8.0],l:[HX-.1,2.3,HZ],p2:[HX-.2,1.7,5.6],l2:[HX-.2,1.4,HZ+1],f:40},
 {t:55.66,cut:1,p:[HX-1.5,1.35,2.0],l:[HX-.75,1.0,HZ+1.35],p2:[HX+.2,1.35,1.9],l2:[HX-.55,1.0,HZ+1.35],f:44},
 {t:56.95,cut:1,p:[-8.6,1.3,6.2],l:[-9.0,1.75,.4],p2:[4.7,1.3,6.0],l2:[4.2,1.75,.4],f:40},
 {t:60.72,cut:1,p:[0,1.4,4.0],l:[0,1.3,.1],p2:[-.05,1.4,3.3],l2:[-.05,1.3,.1]},
 {t:63.34,cut:1,...CV,p2:CV.p,l2:CV.l,sh:63.36},
];
