let SC=1,QM=1,SIDE=0; // SIDE: 1 top half (year 2027), 2 bottom half (11:50)
const END=DUR;
const inR=(t,a,b)=>t>=a&&t<b;
const CC=(sc,...a)=>{SC=sc;C(...a);SC=1;};
const K=.94;
const PT=[.12,0,1.15];
// replays: [from, to, story time at start, story time at end]
const RM=[[39.6,41.38,11.0,12.2],[41.38,42.95,16.4,17.75],[52.55,53.6,28.0,25.9]];
const remap=t=>{for(const[a,b,x,y]of RM)if(t>=a&&t<b)return lp(x,y,(t-a)/(b-a));return t;};
const replay=t=>RM.findIndex(([a,b])=>t>=a&&t<b);
const SPLIT=[[34.0,39.6],[50.15,51.85]];
const isSplit=t=>SPLIT.some(([a,b])=>t>=a&&t<b);
let ST; // stage state for this frame
// Tomi with the handset at his ear. o.cone: 1 full, 2 empty, 0 none
function phoneTomi(s,o={}){const p=o.p||PT,y=p[1];CC(K,'tomi',o.key||'to',p[0],p[1],p[2],{...s,aL:[-157,268,.55,'tel'],aR:o.cone?[126,440,.5,o.cone===2?'cono0':'cono']:(s.aR||[118,560])},p[1]>0?0:undefined);
  ST.hook=0;ST.cord=[p[0]-157/400*K-.01,y+(765-268-92)/400*K,p[2]+.02];}
const dangling=t=>{const a=Math.sin(t*3.4)*.12;ST.hook=0;const x=-.8+a,y=.62;ST.cord=[x,y+.2,.75];put('it_tel',x,y-.27,.76,g=>{g.clearRect(0,0,CW,CH);g.save();g.translate(320,680);g.rotate(Math.PI);const f=drawProp;f(g,'tel0',0,0,0);g.restore();},'t',{rz:a*1.4,s:.9,cast:false});};
const SH_F=t=>({capR:.13,capY:8,sweat:1});
const crowd=(t,k)=>{const b=o=>k?-Math.abs(Math.sin(t*7+o))*12:0;const L=[['x1',4.6,-3.4],['x5',6.0,-3.7],['x3',9.6,-3.7],['x2',10.6,-3.3]];L.forEach(([w,x,z],i)=>CC(.86,w,'cr'+i,x,0,z,{eyes:'happy',mouth:i%2?'grin':'smile',brow:'up',bob:b(i),aL:k||i===1?[-150,300+Math.sin(t*6+i)*20]:[-112,560],aR:k||i===2?[150,300+Math.sin(t*7+i)*20]:[112,560]},0));};
const ramon=(t,s={},p=[PAD[0]-1.35,0,PAD[2]+.1])=>CC(1.08,'ramon','rm',...p,{eyes:'dot',mouth:'smile',brow:'up',...s},0);
const mateo=(p,s,gy=0)=>CC(K,'mateo','mt',...p,s,gy===null?undefined:gy);
// flight of Mateo: height at story time t
const T0=26.62;
const fly=t=>{const u=Math.max(0,t-T0);return[8.05+Math.sin(u*5)*.1*u,u<.3?u*.5:.15+Math.pow(u-.3,1.75)*5.2,-.3-u*.5];};
function acts(t){
  ST={min:50,hook:1};const night=t>=T0&&t<52.5||SIDE===1;if(night)ST.min=60;
  if(t<11.3||SIDE===2){ // on the phone, 11:50
    if(SIDE===2){const odd=t>50;const sc=t>35.1;
      phoneTomi(odd?{eyes:t<50.9?'dot':'half',mouth:t<51.2?'flat':'smirk',brow:'skew',lx:-.4,tilt:t>51.2?.08:0}:{eyes:t<34.75?'dot':'huge',mouth:t<34.75?'smile':'O',brow:'up',lx:-.4,bob:sc?Math.sin(t*50)*2:0},{cone:1,key:'t2'});return stage(t);}
    const s=t<3.04?{eyes:'huge',mouth:'O',brow:'up',lx:-.7,ly:.1,sweat:1,tilt:.05+Math.sin(t*42)*.012*(t>.05?1:0)}
      :t<5.44?{eyes:'huge',mouth:t<4.3?'o':'wavy',brow:'up',lx:t<4.4?-.8:.3,ly:0,tilt:Math.sin(t*40)*.012}
      :t<8.63?{eyes:'wide',mouth:'flat',brow:'skew',lx:-.4}
      :t<9.47?{eyes:'happy',mouth:'grin',brow:'up',blush:1,bob:-Math.abs(Math.sin(t*15))*13,tilt:Math.sin(t*11)*.07}
      :t<10.44?{eyes:'half',mouth:'smirk',brow:'skew',lx:-.5}
      :{eyes:'dot',mouth:'smirk',brow:'skew',lx:.7,ly:.9,tilt:.07};
    phoneTomi(s,{cone:1});if(t>5&&t<8.7)crowd(t,0);return stage(t);}
  if(t<16.38){ // the fright, PLAF, the warning
    const j=cl((t-11.3)/.42),h=Math.sin(j*Math.PI)*.26,air=t<11.72;
    if(t<12.5)phoneTomi({eyes:'huge',mouth:'O',brow:'up',lx:air?-.6:.6,ly:air?0:1,sq:air?-.05:t<11.84?.09:0},{p:[PT[0],h,PT[2]],cone:2});
    else if(t<13.27)phoneTomi({eyes:'wide',mouth:'flat',brow:'sad',lx:t<12.9?.8:-.3,ly:t<12.9?.6:0},{cone:2});
    else phoneTomi({eyes:t<15.24?'wide':'huge',mouth:t<14.6?'flat':t<15.24?'wavy':'O',brow:t<14.6?'skew':'up',lx:t<15.9?-.7:.9,ly:0,sweat:t>14.2,tilt:t>15.24?Math.sin(t*45)*.012:0},{cone:2});
    const k=cl((t-11.36)/.41),x0=PT[0]+126/400*K,y0=(765-352)/400*K;
    if(t<11.77)ST.scoop=[lp(x0,.62,k),lp(y0+h*.8,.1,k*k)+Math.sin(k*Math.PI)*.42,PT[2]+.12+k*.25];else ST.splat=[.62,PT[2]+.37];return stage(t);}
  if(t<18.87){ // Mateo carries the giant rocket towards don Ramon
    const k=(t-16.38),x=lp(6.9,8.6,k/2.49),b=Math.abs(Math.sin(t*8))*.07;
    mateo([x,b,0],{eyes:'happy',mouth:'grin',brow:'up',blush:1,walk:t*9,lean:-.12,tilt:-.05,armBack:'',aL:[70,440,.6],aR:[176,470,.25]});
    ST.rk=[x+.52,1.46+b,-.14,0,0,-.05+Math.sin(t*8)*.03];ramon(t,{aL:[-160,290+Math.sin(t*9)*22],mouth:'grin'},[10.15,0,-1.5]);crowd(t,0);return stage(t);}
  if(t<20.34){ // Tomi runs and grabs it
    const k=ss(t,18.8,19.62),x=lp(4.6,7.45,k),go=t<19.6;
    CC(K,'tomi','to',x,go?Math.abs(Math.sin(t*15))*.12:0,.25,{eyes:'wide',mouth:'shout',brow:'angry',lx:.7,walk:go?t*24:0,lean:go?.25:.1,tilt:go?.08:0,aL:go?[-150,470+Math.sin(t*24)*60]:[70,360,.4],aR:go?[150,470-Math.sin(t*24)*60]:[176,450,.3]},0);
    mateo([8.75,0,0],{eyes:t>19.5?'wide':'dot',mouth:t>19.5?'o':'smile',brow:'up',lx:-.7,aL:[-176,470,.25],aR:[-70,440,.5]});ST.rk=[8.2,1.46,-.12,0,0,go?0:Math.sin(t*30)*.03];crowd(t,0);return stage(t);}
  if(t<21.86){mateo([8.75,0,0],{eyes:'wide',mouth:'talk',brow:'sad',lx:-.6,tilt:Math.sin(t*9)*.05,aL:[-176,440,.25],aR:[-60,360,.5]});ST.rk=[8.2,1.46,-.12,0,0,.03*Math.sin(t*12)];
    CC(K,'tomi','to',7.45,0,.25,{eyes:'angry',mouth:'zip',brow:'angry',lx:.7,aL:[70,360,.4],aR:[176,450,.3]},0);crowd(t,0);return stage(t);}
  if(t<23.35){ // tug of war, rocket lying between them
    const w=t<22.5?-.17*ss(t,21.95,22.2):lp(-.17,.2,ss(t,22.5,22.85)),j=Math.sin(t*46)*.012,x=8.1+w+j;ST.rk=[x,.92,-.1,0,0,-Math.PI/2+.04*Math.sin(t*20)];
    const L=t<22.5;CC(K,'tomi','to',x-1.12,0,.42,{eyes:L?'angry':'squint',mouth:L?'grin':'wavy',brow:'angry',lx:.5,lean:L?-.35:.2,tilt:L?-.16:.1,sweat:1,aL:[150,372,.3],aR:[196,392,.2]},0);
    mateo([x+1.12,0,.42],{eyes:L?'squint':'angry',mouth:L?'wavy':'zip',brow:'angry',lx:-.5,lean:L?-.2:.35,tilt:L?-.1:.16,sweat:1,aL:[-196,392,.2],aR:[-150,372,.3]});crowd(t,0);return stage(t);}
  if(t<T0){ // it flips up behind him and catches his hood, the fuse touches the candle
    const k=ss(t,23.4,23.95),d=ss(t,25.15,25.8);ST.rk=[lp(8.1,8.05,k),lp(1.35,1.92,k)+Math.sin(k*Math.PI)*.35-d*.25,-.75,0,0,lp(-Math.PI/2,.1,k)-.1*d];
    if(t>25.1)ST.rk[2]=lp(-.1,.62,ss(t,25.1,25.6));
    const c=t>23.95;if(!inR(t,25.12,26.24)){mateo([8.05,0,0],{eyes:c?'wide':'squint',mouth:c?(t>26.2?'O':'wavy'):'O',brow:'up',lx:c?.8:0,ly:c?-.4:-.9,tilt:c?Math.sin(t*30)*.03:0,aL:[-150,c?400:270],aR:[150,c?400:270]});if(t<25.12)crowd(t,0);}
    if(t>26.24)ST.rk[2]=-.75;ST.fuse=t>25.8;return stage(t);}
  if(t<28.05){ // lift off
    const[x,y,z]=fly(t),q=Math.sin(t*34);mateo([x,y,z],{eyes:'huge',mouth:'shout',brow:'up',tilt:q*.06,walk:t*30,ly:.6,aL:[-168,300+q*50],aR:[168,300-q*50]},null);ST.rk=[x,y+1.75,z-.62,0,0,Math.sin(t*13)*.05];ST.flame=1.1;
    ST.trail=[];for(let i=0;i<24;i++){const a=t-(i+(t*20%1))*.036;if(a<T0-.05)continue;const f=fly(a),u=t-a;ST.trail.push([f[0]+Math.sin(i*2.4)*.22*(1+u),Math.max(.12,f[1]-.45-u*.6),f[2]-.6+Math.cos(i*3.1)*.2,.7+u*1.5]);}
    CC(K,'tomi','to',6.7,0,.5,{eyes:'huge',mouth:'O',brow:'up',lx:.4,ly:-1,aL:[-160,330],aR:[165,300]},0);crowd(t,0);return stage(t);}
  if(t<29.0){dangling(t);const u=t-28.05;const x=lp(.55,2.35,u/.95),y=lp(3.9,5.6,u/.95);mateo([x*2.2-1.2,y*1.5-1.1,-7],{eyes:'huge',mouth:'shout',brow:'up',walk:t*30,aL:[-168,290],aR:[168,300]},null);ST.rk=[x*2.2-1.2,y*1.5+.5,-7.3,0,0,-.42];ST.flame=1.2;ST.trail=[];for(let i=0;i<22;i++)ST.trail.push([x*2.2-1.5-i*.42,y*1.5-1.9-i*.62,-7.3,.5+i*.05]);
    ST.min=t<28.35?59:60;ST.fw=[[28.5,-3,8.5,-20,1],[28.65,6.5,7,-20,1]];return stage(t);}
  if(t<30.9){dangling(t);ST.fw=FWs(t);return stage(t);}
  if(t<32.32){dangling(t);const k=ss(t,30.75,32.1);CC(K,'tomi','to',lp(2.9,.35,k),Math.abs(Math.sin(t*14))*.13,lp(2.0,1.15,k),{eyes:'wide',mouth:'shout',brow:'sad',lx:-.7,walk:t*24,lean:-.25,tilt:-.08,...SH_F(t),aL:[-150,470+Math.sin(t*24)*60],aR:[150,470-Math.sin(t*24)*60]},0);return stage(t);}
  if(t<34.0){const n=t<33.0?Math.floor((t-32.45)/.14):0,tap=t>32.45&&t<33.0;ST.cord=0;phoneTomi({eyes:'wide',mouth:'wavy',brow:'sad',lx:-.7,ly:tap?.2:0,...SH_F(t)},{p:[-.28,0,.75]});if(tap)ST.ring=.5;ST.fw=FWs(t);return stage(t);}
  if(SIDE===1){const m=t>36.89;
    phoneTomi(t>50?{eyes:t<50.85?'dot':'happy',mouth:t<51.8?(t<50.75||t>50.88?'talk':'smile'):'smile',brow:'up',lx:.4,capR:.13,capY:8,aR:[118,560]}:{eyes:t<34.8?'wide':m?'huge':'wide',mouth:t<34.8?'wavy':m?(t<37.9?'flat':'o'):'shout',brow:m?'up':'sad',tear:!m,lx:m?0:-.5,tilt:m?0:Math.sin(t*38)*.02,aR:m?[118,560]:[150,300+Math.sin(t*20)*25],...SH_F(t)},{key:'t1'});return stage(t);}
  if(inR(t,42.95,44.61)){const k=ss(t,42.9,43.9),b=k<1?Math.abs(Math.sin(t*9))*.07:0;const x=lp(9.4,10.75,k);mateo([x,b,-.3],{eyes:'happy',mouth:'grin',brow:'up',blush:1,walk:k<1?t*10:0,aL:[70,440,.6],aR:[176,470,.25]});ST.rk=[x+.52,1.46+b,-.44,0,0,-.04];ramon(t,{eyes:'happy',mouth:'grin',aL:[-lp(150,175,k),400+Math.sin(t*8)*15],aR:[165,330]},[PAD[0]-1.0,0,-.3]);return stage(t);}
  if(t<52.55){ // he understands; breathes; hangs up
    if(t>51.85){ST.hook=1;const q=t<52.1;CC(K,'tomi','to',.12,0,1.0,{eyes:'dot',mouth:'smile',brow:'up',lx:-.7,capR:.13,capY:8,aL:q?[-168,470,.3]:[-112,560],aR:[118,560]},0);if(q)ST.ring=.35;return stage(t);}
    const br=ss(t,48.9,49.35)-ss(t,49.4,49.75);phoneTomi(t<48.55?{eyes:t<47.6?'wide':'huge',mouth:t<47.6?'o':'O',brow:'up',capR:.13,capY:8,aR:[118,560]}:{eyes:t<49.6?'shut':'dot',mouth:t<49.4?'o':'flat',brow:t<49.6?'sad':'',sq:-.05*br,bob:-10*br,lx:0,capR:.13,capY:8,aR:[118,560]});return stage(t);}
  if(t<54.78){ST.hook=1;const b=Math.sin((t-53.7)*13);CC(K,'tomi','to',...PT,{eyes:'happy',mouth:t<54.2?'smile':'grin',brow:'up',blush:1,tilt:.06+b*.03,aL:[-112,560],aR:[lp(126,96,ss(t,53.7,54)),lp(440,372,ss(t,53.7,54)),.8,'cono']},0);return stage(t);}
  if(t<58.82){ // midnight as it should be
    ST.min=60;const u=t-55.75,up=u>0;if(t<57.84||up)ST.rk=up&&u>1.3?0:[PAD[0],up?1.55+Math.pow(u,1.8)*7:1.55,PAD[2],0,0,0];if(up&&u<1.3){ST.flame=1.1;ST.trail=[];for(let i=0;i<24;i++){const a=u-(i+(t*12%1))*.055;if(a<0)continue;ST.trail.push([PAD[0]+Math.sin(i*2.4)*.22,Math.max(.2,.4+Math.pow(a,1.8)*7),PAD[2]-.2+Math.cos(i*3.1)*.2,.5+(u-a)*1.2]);}}
    const j=t>56.9?Math.abs(Math.sin(t*8)):0;
    ramon(t,{eyes:up?'happy':'dot',mouth:'grin',ly:up?-.6:0,aR:up?[165,280]:[176,520,.2],aL:[-150,up?290:470],bob:-j*8},[PAD[0]-1.3,0,PAD[2]+.35]);
    mateo([10.55,t>56.9?j*.12:0,.1],{eyes:up?'happy':'dot',mouth:'grin',brow:'up',blush:1,lx:t<56?.7:0,ly:up&&t<56.9?-.8:0,aL:up?[-165,280]:[-112,560],aR:up?[165,280]:[118,560]},t>56.9&&j>.1?0:0);
    if(t>57.84)CC(K,'tomi','to',9.45,Math.abs(Math.sin(t*8+1))*.12,.35,{eyes:'happy',mouth:'grin',brow:'up',blush:1,aL:[-165,280],aR:[130,430,.5,'cono']},0);
    ST.fw=[56.75,57.0,57.35,57.85,58.0,58.2,58.4,58.55,57.6,58.3].map((a,i)=>[a,[13,10.4,14.5,8.4,12.4,10.2,14.2,9,11.6,11.2][i],[8.2,7.4,6.8,7.6,8.6,6.6,7.5,8.6,7.2,9][i],-12,1]);crowd(t,1);return stage(t);}
  // the phone rings again
  ST.min=60;ST.ring=RING(t);ST.fw=FWs(t);
  const g=ss(t,63.7,64.05),e=ss(t,64.05,64.4);
  if(t<60.69){if(t>59.2)CC(K,'tomi','to',PT[0]+.35,0,1.0,{eyes:'wide',mouth:'o',brow:'up',lx:-.8,aL:[-112,560],aR:[126,440,.5,'cono']},0);return stage(t);}
  if(t<63.72)mateo([1.02,0,.7],{eyes:'wide',mouth:'wavy',brow:'skew',lx:-.8,aL:[-130,420],aR:[118,560]});
  if(t<64.05)CC(K,'tomi','to',...PT,{eyes:'wide',mouth:t<62?'flat':'wavy',brow:t<62?'skew':'up',lx:-.8,sweat:1,tilt:.05*g,aL:[lp(-112,-176,g),lp(560,330,g),.4],aR:[126,440,.5,'cono']},0);
  else phoneTomi({eyes:e<.5?'wide':'huge',mouth:e<.5?'flat':'O',brow:'up',lx:-.7,ly:.1,sweat:1,tilt:.05},{cone:1});
  stage(t);
}
const FWs=t=>{const n=Math.floor(t/.42),L=[];for(let i=0;i<6;i++){const q=n-i,r=rnd(q*37+11);r();L[q%14]=[q*.42,-7+r()*16,6.5+r()*5,-24,1+r()*.5];}return L;};
const RING=t=>{const u=(t-59.0)%1.5;return t<63.95&&t>59&&u<.95?1:0;};
function stage(t){if(ST.trail&&ST.trail.length>26)ST.trail.length=26;stepPlaya(PL,t,ST);}
// ---------- camera
const SH=[
 {t:-1,p:[-.3,1.32,6.35],l:[-.3,1.26,1.15],p2:[-.28,1.36,5.75],l2:[-.28,1.28,1.15]},
 {t:3.04,cut:1,p:[-.12,1.3,4.75],l:[-.12,1.28,1.15],p2:[-.08,1.32,4.35],l2:[-.08,1.3,1.15]},
 {t:5.44,cut:1,p:[1.6,2.2,10.6],l:[.5,1.9,0],p2:[.6,2.0,9.2],l2:[.35,1.85,0],f:40},
 {t:7.0,cut:1,p:[1.0,2.3,4.4],l:[1.7,2.95,-.75],p2:[1.55,2.75,2.5],l2:[1.75,3.05,-.75]},
 {t:8.6,cut:1,p:[.1,1.35,5.2],l:[.05,1.25,1.15],p2:[.1,1.35,4.8]},
 {t:10.4,cut:1,p:[.3,1.25,4.9],l:[.1,1.12,1.15],p2:[.35,1.2,4.6],l2:[.14,1.1,1.15]},
 {t:11.72,cut:1,p:[.75,1.0,5.6],l:[.4,.78,1.3],p2:[.7,.95,5.1],l2:[.42,.7,1.3],sh:11.77,f:40},
 {t:12.5,cut:1,p:[.1,1.35,4.7],l:[.1,1.27,1.15],p2:[.1,1.35,4.45]},
 {t:13.27,cut:1,p:[-.2,1.4,5.7],l:[-.2,1.3,1.15],p2:[-.1,1.36,4.9],l2:[-.1,1.3,1.15]},
 {t:15.2,cut:1,p:[.1,1.32,3.7],l:[.08,1.3,1.15],p2:[.1,1.32,3.3],sh:15.24},
 {t:16.38,cut:1,p:[6.9,1.7,7.2],l:[7.9,1.45,-.3],p2:[8.6,1.6,6.8],l2:[9.0,1.45,-.3],f:42},
 {t:17.95,cut:1,p:[8.4,.35,3.9],l:[8.6,.9,0],p2:[8.9,.3,3.5],l2:[8.95,1.75,0],f:46,sh:17.98},
 {t:18.87,cut:1,p:[6.3,1.4,6.6],l:[6.4,1.2,.2],p2:[8.05,1.35,5.6],l2:[8.05,1.2,.1],f:42,sh:19.66},
 {t:20.34,cut:1,p:[8.55,1.35,3.9],l:[8.55,1.28,0],p2:[8.5,1.35,3.5]},
 {t:21.86,cut:1,p:[8.1,1.2,8.9],l:[8.1,1.15,.2],p2:[8.1,1.15,8.3],f:42},
 {t:23.35,cut:1,p:[8.05,1.4,5.6],l:[8.05,1.55,0],p2:[8.05,1.45,4.4],l2:[8.05,1.5,0],f:40,sh:23.95},
 {t:25.12,cut:1,p:[8.3,.75,2.9],l:[8.03,.62,.7],p2:[8.2,.65,2.4],l2:[8.02,.56,.7],f:36},
 {t:26.24,cut:1,p:[7.6,.7,6.4],l:[7.7,1.3,0],p2:[7.6,.6,7.0],l2:[7.8,1.5,0],f:44,fol:1},
 {t:28.05,cut:1,p:[1.1,2.0,4.6],l:[1.62,3.35,-.75],p2:[1.3,2.2,3.9],l2:[1.7,3.4,-.75],f:44},
 {t:29.0,cut:1,p:[.2,1.5,5.6],l:[-.9,1.5,0],p2:[-.5,1.35,3.7],l2:[-1.0,1.3,0]},
 {t:30.9,cut:1,p:[-1.0,1.3,5.4],l:[1.9,1.3,1.6],p2:[-.4,1.35,5.4],l2:[.1,1.3,1.1],f:42},
 {t:32.32,cut:1,p:[.1,1.55,3.6],l:[-.4,1.4,.3],p2:[.0,1.5,3.5]},
 {t:34.0,cut:1,p:[.12,1.45,4.75],l:[.05,1.33,1.15],p2:[.1,1.42,4.4],l2:[.05,1.31,1.15]},
 {t:42.95,cut:1,p:[10.5,1.6,6.8],l:[10.6,1.35,-.3],p2:[11.5,1.5,5.9],l2:[11.6,1.35,-.3],f:42},
 {t:44.61,cut:1,p:[.12,1.4,5.0],l:[.1,1.2,1.15],p2:[.12,1.4,4.6]},
 {t:48.5,cut:1,p:[.12,1.35,4.2],l:[.08,1.27,1.15],p2:[.12,1.35,3.7]},
 {t:50.15,cut:1,p:[.12,1.45,4.6],l:[.05,1.32,1.15],p2:[.1,1.42,4.4]},
 {t:51.85,cut:1,p:[-.2,1.5,5.0],l:[-.5,1.4,.4],p2:[-.25,1.5,4.6],l2:[-.52,1.4,.4]},
 {t:53.6,cut:1,p:[.3,1.35,5.0],l:[.2,1.22,1.15],p2:[.3,1.32,4.5]},
 {t:54.78,cut:1,p:[11.9,1.3,6.2],l:[12.2,1.35,-1],p2:[11.8,1.0,6.4],l2:[12.3,2.6,-1],f:44,sh:55.76},
 {t:56.28,cut:1,p:[10.6,1.3,5.6],l:[10.6,1.45,.1],p2:[10.55,1.3,4.6],l2:[10.55,1.35,.1],f:38},
 {t:57.84,cut:1,p:[10.9,1.5,7.4],l:[10.9,2.4,-1],p2:[10.9,1.5,8.2],l2:[10.9,2.7,-1],f:46},
 {t:58.82,cut:1,p:[-.6,1.5,4.4],l:[-1.05,1.55,0],p2:[-.35,1.5,4.0],l2:[-.8,1.5,.2]},
 {t:60.69,cut:1,p:[.2,1.5,7.8],l:[.16,1.85,.6],p2:[.15,1.5,7.3],l2:[.14,1.8,.6]},
 {t:63.72,p:[-.3,1.32,6.35],l:[-.3,1.26,1.15],d:.85},
];
