const KITS=[]; // ready-made models for the background, from kits.sh: ['kaykit-city/bench']
const GLB=[]; // objects made with Sculta, loaded before the set is built: ['sculta/faro.glb']
// ---------- time
const CRAC=15.72,SKY=16.86,HOLE=22.36,PUSH=28.36,LAND=29.72,FB=[33.36,38.3],FB2=[43.35,46.12],BOOM=50.32,END=DUR,LOOP=54.98;
const inR=(t,r)=>t>=r[0]&&t<r[1];
const isFB=t=>inR(t,FB),isFB2=t=>inR(t,FB2),isAgo=t=>inR(t,[40.62,43.35]);
const calm=t=>isFB(t)||isFB2(t)||isAgo(t);
const ruinOf=t=>calm(t)||t<SKY?0:t<24.9?Math.max(0,(t-23)*.12):.23+(t-24.9)*.95;
const flick=(t,a,b,sp)=>t>a&&t<b?Math.abs(Math.sin((t-a)*sp)):0;
// everybody's marks
const TM=[-.86,0,.75],NM=[1.02,0,.75],RT=[.38,0,-.5];
function acts(t){
  const post=t>=BOOM&&t<END;
  const ballAt=()=>{if(calm(t)||t<9)return null;
    if(t<PUSH){const q=(t-10.75)*1.7,amp=t<10.82?4.2:t<12.5?1.0:2.9;return[(t>=10.82&&t<12.5?.55:.75)+Math.sin(q-1.2)*amp,3.1+.5*Math.pow(Math.sin(q-1.2),2),-8.2,-Math.sin(q-1.2)*.32,0];}
    if(t<49.55)return[7,3.6,-8.2,-.4,0];
    if(t<BOOM){const k=(t-49.55)/(BOOM-49.55);return[lp(5.2,.1,k),lp(4.6,1.9,Math.sin(k*1.57)),lp(-8.4,-.5,k*k*.6+k*.4),lp(-.5,0,k),lp(.2,-.35,k)];}
    const u=t-BOOM;return[lp(.1,1.2,1-Math.exp(-u*1.2)),1.9+.9*(1-Math.exp(-u*1.6)),lp(-.4,-6.8,1-Math.exp(-u*1.1)),Math.sin(u*2)*.07,-.1+Math.sin(u*2.2)*.09];};
  const armOn=t>=HOLE+.1&&t<PUSH+.25&&!calm(t);const ak=armOn?back(cl((t-HOLE-.1)/.3))*(1-ss(t,PUSH+.05,PUSH+.25)):0;
  const reach=[.02+Math.sin(t*9)*.02,1.12+Math.sin(t*7)*.03,.62];
  stepMirror(PL,t,{sec:t+20,crack:calm(t)?0:t<CRAC?(t>3.3?.0:0):lp(.22,.42,ss(t,16,22))+.38*ss(t,24,28),hole:calm(t)||t<HOLE?0:back(cl((t-HOLE)/.14))*1.0*lp(1,1.25,ss(t,PUSH-.1,PUSH)),burst:post?t-BOOM:-1,ball:ballAt(),sky:calm(t)||t<SKY?-1:t-SKY,ruin:ruinOf(t),armK:ak,armA:[.38,1.02,-.42],armB:reach,nw:cam.position.z<-.2&&cam.getWorldDirection(new T.Vector3()).z>0&&(inR(t,[14.98,18.66])||inR(t,[25.1,26.92])),hole2:t>=HOLE&&!calm(t)?t-HOLE:-1});
  tomiM(t);nacho(t);if(!post||1)tomiR(t);
}
// Tomi of the mirror (the one we follow)
function tomiM(t){if((t>=BOOM&&t<END))return;let p=TM,s={eyes:'dot',mouth:'smile',brow:'up',lx:.8},F=1,tint;
  const S0={eyes:'happy',mouth:'grin',brow:'up',aL:[-150,300],aR:[118,540],lx:0,blush:1};
  if(t<2.44){p=[.05,0,1.4];const k=ss(t,1.72,1.86);s=t<1.72?{...S0,bob:Math.sin(t*4)*3,aL:[-150,300+Math.sin(t*10)*22*ss(t,.05,.3)]}:{eyes:'huge',mouth:'O',brow:'up',lx:.9*k,aL:[-140,350],aR:[140,350],sq:.12*Math.exp(-(t-1.72)*7)*Math.cos((t-1.72)*30)};}
  else if(t<5.12){s=t<3.25?{eyes:'wide',mouth:'o',brow:'skew',lx:.9,aL:[-165,250+Math.sin(t*16)*45]}:{eyes:'huge',mouth:'wavy',brow:'up',lx:.9,lean:-.25,sq:.05*flick(t,3.3,4.9,8),aL:[-120,420],aR:[110,430]};}
  else if(t<8.42)s={eyes:t<6.7?'dot':'wide',mouth:t<6.7?'o':'wavy',brow:t<6.7?'up':'skew',lx:t<6.7?.95:.7,aL:t>7.5?[-150,330]:0};
  else if(t<12.5){if(t>9.6)return;s={eyes:t<10.8?'wide':'huge',mouth:t<10.8?'flat':'O',brow:'up',lx:.9,aL:t>10.8?[-140,340]:0,aR:t>10.8?[135,350]:0,sweat:t>10.8};}
  else if(t<14.98){p=[-.42,0,2.6];const k=ss(t,12.55,12.85);s={eyes:'wide',mouth:t<14.1?'wavy':'flat',brow:t<14.1?'up':'skew',lx:sw(t,[[12.5,0],[12.75,-.95],[13.4,.95],[14.0,0]]),sweat:1,lean:lp(0,-.15,k)};}
  else if(t<18.66){p=t>16.3?[-.62,0,3.4]:[-.55,0,2.7];const c=t-CRAC;s=c<0?{eyes:'dot',mouth:'smirk',brow:'',lx:.3,aL:[-150,400],aR:[150,400]}:{eyes:'huge',mouth:c<.8?'O':'o',brow:'up',lx:.1,ly:-1*ss(c,.15,.35),hy:-8*ss(c,.15,.35),aL:[-150,330],aR:[150,330],sq:.14*Math.exp(-c*7)*Math.cos(c*30),sweat:1};}
  else if(t<21.85){if(t<20.46)return;s={eyes:t<20.5?'wide':'wet',mouth:t<20.5?'o':'frown',brow:t<20.5?'skew':'sad',lx:.9,sweat:1};}
  else if(t<25.1){if(t<HOLE+.42||inR(t,[23.56,24.74]))return;s={eyes:t<HOLE?'wide':'huge',mouth:t<HOLE?'o':'O',brow:'up',lx:.9,sweat:1,aL:[-130,360],aR:[118,400],sq:t>HOLE?-.1*Math.exp(-(t-HOLE)*6):0};}
  else if(t<26.92){p=[-.6,0,2.9];s={eyes:'huge',mouth:'wavy',brow:'sad',lx:Math.sin(t*7)*.8,ly:-.6,aL:[-150,290+Math.sin(t*30)*10],aR:[150,290-Math.sin(t*30)*10],sweat:1,hx:Math.sin(t*50)*3};}
  else if(t<FB[0]){p=[-.42,0,.98];const g=ss(t,27.1,27.35);
    s=t<PUSH-.1?{eyes:t<27.62?'wide':'wet',mouth:t<27.62?'flat':t<28.0?'frown':'smile',brow:t<27.62?'up':'sad',lx:t<27.62?.7:.95,lean:.15,aR:[lp(112,238,g),lp(560,482,g)],aL:[-110,520]}
      :{eyes:'squint',mouth:'shout',brow:'angry',lx:.95,lean:.8*(1-ss(t,28.9,29.2)),aR:[250,430],aL:[190,470,.1],armBack:'L',hx:0};if(t>=PUSH-.1)p=[-.42+.35*ss(t,PUSH-.1,PUSH+.05),0,1.0];}
  else if(isFB(t)){if(t>37.3)return;p=[-.8,0,2.2];s={...S0,lx:.4,aL:[-160,280+Math.sin(t*10)*22]};}
  else if(t<40.62){p=[.25,0,.55];const k=t-39.74;s={eyes:t<39.7?'wide':'wet',mouth:t<39.7?'o':t<40.1?'O':'frown',brow:t<39.7?'up':'sad',lx:sw(t,[[38.3,-.8],[38.95,.8],[39.5,0]]),aL:[-128,330,.7],aR:[128,330,.7],sq:k>0?.08*Math.exp(-k*7)*Math.cos(k*30):0};}
  else if(isAgo(t)){p=[-.62,0,.75];s={...S0,lx:.3,aL:[-112,560],aR:[118,540]};}
  else if(isFB2(t)){p=[-.48,Math.abs(Math.sin(t*8))*.16,1.5];s={eyes:'happy',mouth:'grin',brow:'up',blush:1,lx:.4,aL:[-170,240+Math.sin(t*9)*20],aR:[170,250-Math.sin(t*9)*20]};}
  else if(t<BOOM){p=[-.1,0,.5];s={eyes:t<48.5?'wet':t<49.5?'wet':'happy',mouth:'smile',brow:'sad',lx:0,tear:t>47.8,aR:[165,250+Math.sin(t*11)*38],aL:[-125,350]};if(t>49.95)s={...s,eyes:'shut'};}
  C('tomi','mt',...p,s,p[1]?0:undefined,tint,F);}
// Nacho (exists only in the mirror... until he is pushed out)
function nacho(t){let p=NM,s={eyes:'happy',mouth:'grin',brow:'up',lx:-.4},rz=0,gy=0;
  if(t<5.12){if(t<2.44)return;p=[1.75,0,1.6];if(t<9)return;}
  if(t<8.42)s={eyes:t<5.9?'happy':'dot',mouth:t<5.9?'grin':'smile',brow:'up',lx:t<5.9?0:-.6,aR:[165,270+Math.sin(t*13)*40*(t<7.4?1:.3)],aL:[-112,560]};
  else if(t<12.5){if(t>9.6)return;s={eyes:t<10.9?'dot':'wide',mouth:t<10.9?'o':'O',brow:'up',lx:-.7,aL:t>10.9?[-140,340]:0,aR:t>10.9?[140,340]:0};}
  else if(t<14.98){if(t<14.1)return;p=[.95,0,3.0];s={eyes:'dot',mouth:'flat',brow:'skew',lx:-.8,aR:[150,400],aL:[-150,400]};}
  else if(t<18.66){p=t>16.3?[.62,0,3.5]:[.62,0,2.8];const c=t-CRAC;s=c<0?{eyes:'happy',mouth:'smile',brow:'up',lx:-.4,aR:[140,360]}:{eyes:'huge',mouth:'O',brow:'up',ly:-ss(c,.2,.4),hy:-8*ss(c,.2,.4),aL:[-165,250],aR:[165,250],sq:.14*Math.exp(-c*7)*Math.cos(c*30),sweat:1};}
  else if(t<21.85){if(t<20.46)return;s={eyes:'wide',mouth:'wavy',brow:'sad',lx:-.8,sweat:1};}
  else if(t<25.1){if(t<HOLE+.42||inR(t,[23.56,24.74]))return;s={eyes:'huge',mouth:t<HOLE?'o':'O',brow:'up',lx:-.9,sweat:1,aL:[-120,400],aR:[140,340]};}
  else if(t<26.92){p=[.62,0,3.0];s={eyes:'huge',mouth:'shout',brow:'sad',ly:-.6,lx:-.3,aL:[-160,260+Math.sin(t*28)*16],aR:[160,260-Math.sin(t*28)*16],sweat:1};}
  else if(t<PUSH){p=[.98,0,1.35];s={eyes:t<27.7?'huge':'wet',mouth:'wavy',brow:'sad',lx:-.9,sweat:1,aL:[-105,440],aR:[105,440]};}
  else if(t<29.45){const k=cl((t-PUSH)/.55);p=[lp(.98,.42,Math.min(1,k*1.6)),Math.sin(k*3.14)*.5+.15*k,lp(1.2,-1.7,k)];rz=k*.45;gy=null;s={eyes:'huge',mouth:'shout',brow:'up',lx:-.5,aL:[-200,300],aR:[200,300]};if(k>=1)return;}
  else if(t<FB[0]){const k=cl((t-29.45)/.42);p=[lp(.35,-.46,k),Math.abs(Math.sin(k*3.14))*.75*(1-k*.3),lp(-.4,-2.5,k)];rz=k<1?lp(2.4,0,k):0;gy=k<1?null:0;
    s=t<30.9?{eyes:k<1?'squint':'wide',mouth:k<1?'shout':'wavy',brow:'up',lx:0,sq:k>=1?.32*Math.exp(-(t-29.87)*6)*Math.cos((t-29.87)*22):0,aL:[-190,380],aR:[190,380],sit:k>=1&&t<30.7}:{eyes:t<31.8?'wide':'huge',mouth:t<31.8?'o':'O',brow:'up',lx:t<31.4?-.8:.6,ly:-.3};}
  else if(isFB(t)){if(t>37.3)return;p=t>36.42&&t<37.36?[0,0,2.1]:[.5,0,2.2];s={eyes:'happy',mouth:'grin',brow:'up',lx:-.3,aR:t>36.42&&t<37.36?[135,560]:[165,260+Math.sin(t*12)*35],aL:[-135,560]};}
  else if(t<40.62)return;
  else if(isAgo(t)){p=[.62,0,.75];s={eyes:'happy',mouth:'grin',brow:'up',lx:-.3,aR:[165,250+Math.sin(t*9)*28],aL:[-112,560]};}
  else if(isFB2(t)){p=[.5,Math.abs(Math.sin(t*8+1.2))*.16,1.5];s={eyes:'happy',mouth:'grin',brow:'up',blush:1,lx:-.4,aL:[-170,250-Math.sin(t*9)*20],aR:[170,240+Math.sin(t*9)*20]};}
  else if(t<48.42){const k=ss(t,46.2,46.95);p=[lp(-1.5,-.32,k),Math.abs(Math.sin(t*14))*.07*(k<1?1:0),-2.6];s={walk:k<1?t*20:0,eyes:t<46.9?'wet':'shut',mouth:'smile',brow:'sad',lx:.8,lean:.45*k,tear:t>47,aR:[lp(150,215,k),lp(380,505,k)],aL:[lp(-150,-110,k),540],tiltAdd:.1*k};}
  else if(t<BOOM){p=[-1.05,0,-2.5];s={eyes:'wet',mouth:t<49.6?'cry':'O',brow:'sad',lx:.8,tear:1,aR:[165,260+Math.sin(t*10)*30]};}
  else{const u=t-BOOM;p=[-1.25,0,-2.9];s=u<.95?{eyes:'squint',mouth:'zip',brow:'sad',lean:-.4,aL:[-60,330],aR:[60,320],lx:.3}:{eyes:'wet',mouth:t<54?'frown':'o',brow:'sad',lx:.8,ly:.5,tear:u<3.4,aL:[-105,540]};}
  C('nacho','mn',...p,{...s,},gy,undefined,1);const b=pool.get('mn');if(rz)b.mesh.rotateZ(-rz);}
// The Tomi behind the glass (the real one)
function tomiR(t){if(inR(t,[14.98,18.66])||inR(t,[25.1,26.92]))return;let p=[...RT],s;
  const bang=(a,b)=>{if(!(t>a&&t<b))return[[-196,262,.5],[196,262,.5]];const q=(t-a)*2.6%2;const k=Math.pow(Math.abs(Math.cos(q*3.14)),3);return q<1?[[-196,262-70*(1-k),.5],[196,262,.5]]:[[-196,262,.5],[196,262-70*(1-k),.5]];};
  if(t<2.44){p=[.92,0,-.45];const k=ss(t,.9,1.0);const g=t>1.55;s={eyes:'huge',mouth:'shout',brow:'sad',lx:-.35,hx:Math.sin(t*60)*(g?6:2.5),aL:[-150,275+Math.sin(t*19)*24],aR:[150,275-Math.sin(t*19)*24],red:g?.45:.2,sq:g?-.07*Math.exp(-(t-1.55)*3):0,tear:1};}
  else if(t<5.12){const q=bang(3.2,5.1);s={eyes:t<3.2?'wide':'squint',mouth:t<3.2?'wavy':'shout',brow:'sad',lx:-.6,aL:q[0],aR:q[1],red:.25,sweat:1,hy:t>3.2?-4*Math.abs(Math.sin((t-3.2)*8.1)):0};}
  else if(t<8.42)p=[-.32,0,-.5],s={eyes:'wet',mouth:'cry',brow:'sad',lx:t<6.8?-.5:.6,aL:[-196,262,.5],aR:[196,262,.5],tear:1};
  else if(t<12.5){const k=back(ss(t,9.55,9.85));p=t<10.82?[lp(.05,-.1,ss(t,9.3,9.7)),0,-.5]:[-.62,0,-1.0];s={eyes:'huge',mouth:t<9.6?'talk':'shout',brow:'sad',lx:t>9.7&&t<10.7?.9:t>10.82?.9:-.3,aL:[-196,262,.5],aR:[lp(196,232,k),lp(262,330-Math.sin(t*16)*16,k)],sweat:1};}
  else if(t<18.66)s={eyes:'wet',mouth:'cry',brow:'sad',lx:-.4,aL:[-196,262,.5],aR:[196,262,.5],tear:1};
  else if(t<21.85)s={eyes:'wet',mouth:t<20.5?'cry':'talk',brow:'sad',lx:-.35,tear:1,aL:t<20.5?[-196,262,.5]:[-175,300+Math.sin(t*14)*40],aR:t<20.5?[196,262,.5]:[-20+Math.sin(t*14)*46,400]};
  else if(t<HOLE){const k=ss(t,22.2,HOLE);s={eyes:'angry',mouth:'shout',brow:'angry',lx:-.3,red:.4,aL:[-150,420],aR:[lp(215,20,k),lp(260,420,k)]};}
  else if(t<PUSH+.3)s={eyes:'huge',mouth:t>23.55&&t<25.1?'shout':'wavy',brow:'sad',lx:-.6,lean:-.2,aL:[-150,360],aR:[12,430,.1],sweat:1,tear:t>27};
  else if(t<29.45)s={eyes:'wide',mouth:'O',brow:'up',lx:-.6,aL:[-150,330],aR:[150,330]};
  else if(t<FB[0]){p=[.52,0,-2.2];s={eyes:t<30.9?'huge':'wet',mouth:t<30.9?'O':'smile',brow:t<30.9?'up':'sad',lx:-.9,aL:[-150,360],aR:[150,360],tear:t>31};}
  else if(isFB(t))return;
  else if(t<40.62)return;
  else if(isAgo(t)){p=[0,0,-2.0];s={eyes:t<41.55?'half':'wet',mouth:'frown',brow:'sad',lx:.0,ly:.7,tear:t>41.9,aL:[-104,570],aR:[104,570],bob:Math.sin(t*2)*2,hy:6};}
  else if(isFB2(t))return;
  else if(t<48.42){const k=ss(t,46.2,46.95);p=[lp(1.3,.32,k),Math.abs(Math.sin(t*14+1))*.07*(k<1?1:0),-2.65];s={walk:k<1?t*20:0,eyes:t<46.9?'wet':'shut',mouth:'smile',brow:'sad',lx:-.8,lean:-.45*k,tear:t>47,aL:[lp(-150,-215,k),lp(380,480,k)],aR:[lp(150,110,k),540],tiltAdd:-.1*k};}
  else if(t<BOOM){p=[-1.75,0,-2.9];s={eyes:'wet',mouth:t<49.6?'frown':'O',brow:'sad',lx:.8,tear:1};}
  else{const u=t-BOOM;p=[-.35,0,-3.1];if(u<.95)p=[-2.0,0,-3.2];s=u<.95?{eyes:'squint',mouth:'zip',brow:'sad',lean:-.4,aL:[-60,330],aR:[60,320],lx:.3}:{eyes:'wet',mouth:t<54?'wavy':'o',brow:'sad',lx:t<53?0:.8,ly:.5*ss(t,53.5,54),tear:u<3.4,aL:[-108,540]};}
  C('tomi','rt',...p,s,0,undefined,0);}
// ---------- camera
const C0={p:[.42,1.46,5.2],l:[.42,1.40,0]};
const SH=[
 {t:-1,...C0,p2:[.42,1.46,5.02]},
 {t:.92,p:[.86,1.5,3.0],l:[.9,1.42,0],p2:[.88,1.48,2.1],d:.32,sh:1.6},
 {t:2.44,cut:1,p:[-.15,1.6,6.3],l:[-.1,1.4,0],p2:[-.15,1.6,5.7]},
 {t:3.24,p:[.2,1.55,3.6],l:[.25,1.38,0],p2:[.25,1.5,3.0],d:.2,sh:3.32},
 {t:4.3,cut:1,p:[-.35,1.5,4.9],l:[-.3,1.38,0],p2:[-.3,1.5,4.4],sh:4.36},
 {t:5.12,whip:1,p:[.08,1.65,8.3],l:[.08,1.45,0],p2:[.08,1.6,7.7]},
 {t:6.74,p:[.52,1.55,5.6],l:[.52,1.42,0],p2:[.54,1.55,5.1],d:.45},
 {t:8.42,cut:1,p:[.0,1.6,6.2],l:[.05,1.42,0],p2:[.05,1.55,5.4]},
 {t:9.7,p:[.1,1.6,2.6],l:[.35,1.7,-3],p2:[.1,1.65,1.6],l2:[.5,1.9,-3],d:.5},
 {t:10.82,cut:1,p:[-.1,1.5,2.4],l:[.35,2.35,-8],p2:[-.05,1.5,1.7],l2:[.4,2.5,-8],sh:10.95},
 {t:12.5,whip:1,p:[-.38,1.55,.35],l:[-.36,1.42,2.6],p2:[-.36,1.55,.6]},
 {t:13.32,cut:1,p:[.2,2.0,3.1],l:[.1,2.1,10],p2:[-.5,2.0,3.3],l2:[-.5,2.1,10]},
 {t:14.98,cut:1,p:[.03,1.55,-2.6],l:[.03,1.5,2.7],p2:[.03,1.55,-2.4]},
 {t:CRAC,p:[.03,1.5,-2.0],l:[.03,1.5,2.7],p2:[.03,1.45,-1.8],l2:[.03,1.6,2.7],d:.1,sh:CRAC},
 {t:16.42,cut:1,p:[0,1.2,4.2],l:[0,6.6,13],p2:[0,1.2,4.6],l2:[0,7.8,13],sh:SKY},
 {t:17.5,cut:1,p:[0,.7,-4.6],l:[0,2.75,3.4],p2:[0,.65,-5.6],l2:[0,3.0,3.4],sh:17.72},
 {t:18.66,cut:1,p:[.25,1.55,2.6],l:[.36,1.38,-.5],p2:[.3,1.5,2.0],l2:[.38,1.36,-.5]},
 {t:20.46,cut:1,p:[.05,1.6,5.6],l:[.08,1.4,0],p2:[.08,1.55,5.0]},
 {t:21.85,cut:1,p:[.35,1.5,3.0],l:[.38,1.35,0],p2:[.36,1.45,2.7],sh:HOLE},
 {t:HOLE+.42,p:[-.05,1.5,4.3],l:[.05,1.35,0],p2:[0,1.5,4.0],d:.3},
 {t:23.56,cut:1,p:[.3,1.45,2.7],l:[.38,1.33,-.4],p2:[.3,1.42,2.3]},
 {t:24.74,p:[.05,1.55,5.5],l:[.08,1.35,0],p2:[.08,1.5,5.2],d:.25,sh:24.8},
 {t:25.1,cut:1,p:[0,.8,-4.6],l:[0,2.6,3.0],p2:[0,.7,-5.8],l2:[0,3.1,3.0],sh:25.3},
 {t:26.92,cut:1,p:[.2,1.5,4.6],l:[.2,1.32,.4],p2:[.2,1.45,4.2]},
 {t:27.56,cut:1,p:[-.12,1.5,3.5],l:[-.1,1.36,.9],p2:[-.12,1.48,3.0]},
 {t:28.2,cut:1,p:[.15,1.55,4.9],l:[.2,1.35,0],p2:[.2,1.5,4.5],sh:PUSH+.02},
 {t:29.42,cut:1,p:[.05,1.5,-8.4],l:[.0,1.3,-1.5],p2:[0,1.45,-7.8],sh:29.88},
 {t:30.92,cut:1,p:[-.35,1.5,-5.6],l:[-.35,1.38,-2.5],p2:[-.45,1.5,-5.1]},
 {t:31.84,cut:1,p:[0,1.9,-2.6],l:[0,2.35,-11],p2:[0,2.1,-4.6],l2:[0,2.55,-11]},
 {t:FB[0],cut:1,p:[0,2.1,4.6],l:[0,2.55,11],p2:[0,2.0,3.2],l2:[0,2.45,11]},
 {t:35.62,cut:1,p:[1.75,3.0,7.4],l:[1.95,3.5,10.2],p2:[1.8,3.1,7.9]},
 {t:36.42,cut:1,p:[0,1.0,.1],l:[0,.52,2.1],p2:[0,.95,.35],l2:[0,.48,2.1]},
 {t:37.36,cut:1,p:[0,2.6,10.3],l:[0,3.2,0],p2:[0,2.8,8.4],l2:[0,3.7,0],sh:37.45},
 {t:FB[1],cut:1,p:[.15,1.5,-4.6],l:[.2,1.45,0],p2:[.2,1.45,-2.6],l2:[.24,1.36,0],sh:39.78},
 {t:40.62,whip:1,p:[.7,1.7,-7.8],l:[.3,1.7,0],p2:[.5,1.65,-6.6],l2:[.2,1.6,0]},
 {t:41.9,cut:1,p:[.1,1.35,-4.7],l:[.02,1.28,-2],p2:[.05,1.35,-4.2]},
 {t:FB2[0],cut:1,p:[0,1.6,-4.2],l:[0,1.45,1.5],p2:[0,1.5,-1.5],l2:[0,1.4,1.5]},
 {t:FB2[1],whip:1,p:[0,1.5,-7.2],l:[0,1.3,-2.6],p2:[0,1.45,-6.0],l2:[0,1.24,-2.6]},
 {t:48.42,cut:1,p:[-.1,1.5,-4.0],l:[-.1,1.38,.4],p2:[-.1,1.45,-2.9]},
 {t:49.55,cut:1,p:[-.75,2.0,-10.3],l:[-.6,1.9,-1],p2:[-.75,1.95,-9.9],sh:BOOM},
 {t:51.3,p:[-.84,1.7,-9.2],l:[-.82,1.75,-2],p2:[-.82,1.7,-8.7],d:.5},
 {t:LOOP,p:[.72,1.5,-5.0],l:[.72,.0,-3.2],p2:[.74,1.15,-4.1],l2:[.74,0,-3.3],d:.38},
];
