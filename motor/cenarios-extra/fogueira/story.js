// ---------- time (words.json)
const END=DUR,LOOP=61.8;
const ONE=53.6,RIP=54.72;
const inR=(t,a,b)=>t>=a&&t<b;
const isFB=t=>inR(t,20.9,22.2)||inR(t,46.42,51.95);
const FL=[11.55,14.42,21.62,48.6,51.0]; // paper reaches the fire
const flareOf=t=>Math.max(0,...FL.map(a=>t<a?0:Math.exp(-(t-a)*2.6)*Math.min(1,(t-a)/.06)));
const TP=[-.36,0,1.15],LP=[.56,0,.8],TF=[-1.0,0,-.3];
const fly=(t,a,b,p,q,h,s=1)=>{if(t<a||t>b)return;const k=(t-a)/(b-a);const v=hop(t,a,b,p,q,h);return[v[0],v[1],v[2],Math.sin(t*9)*.5,Math.sin(t*7)*.6,t*5,s*(1-.35*k)];};
const FT=[0,.75,-1.05];
function acts(t){
  const P={};let bag=[-1.92,0,.12,.25],tag=3.3,txt='23:52',col='#ffd23e';
  if(t>34)txt='23:59';if(t>=36.95){txt='10';col='#ff5a4d';}if(t>=37.66)txt='9';if(t>=38.33)txt='8';if(t>=39)txt=t<39.7?'7':t<40.6?'6':'5';if(t>=41.9)txt='4';
  if(t>=52.28)txt='3';if(t>=53.08)txt='2';if(t>=53.5)txt='1';if(t>=ONE+.3){txt='¡2027!';col='#58ff8a';}
  if(isFB(t)){txt='23:40';col='#ffd23e';}
  P.blank=fly(t,10.3,11.6,[-1.3,2.3,.6],FT,.35,1.1);
  P.final=fly(t,14.12,14.48,[1.15,1.05,-.75],FT,.35);
  if(t<20.9||inR(t,46.42,49.7))P.tomi0=fly(t,47,47,FT,FT,0);
  if(inR(t,16.5,18.5))P.backb=[-.56,.17,-.1,-1.0,.1,.18,1.0];
  if(inR(t,20.9,22.2))P.tomi0=fly(t,21.2,21.68,[.78,1.0,-.5],FT,.4);
  if(inR(t,46.42,49.7))P.mudo0=fly(t,48.1,48.62,[-.72,1.0,-.5],FT,.4);
  if(inR(t,49.7,51.95))P.tomi0=fly(t,50.55,51.02,[.78,1.0,-.5],FT,.4);
  if(inR(t,39.7,42.75))P.green=[.06,.26,-.42,-.85,0,-.16,1.1];
  if(inR(t,45.4,46.42)){bag=[-1.92,0,.12,.12];tag=lp(2.8,0,back(cl((t-45.5)/.4)));}
  else if(t>46.42)tag=0;
  if(t<16||isFB(t)&&t<30)bag=t<16?bag:null;
  if(t>=56.55||t<6.2)bag=null;
  if(isFB(t)&&t>40)bag=[-1.92,0,.12,.25];
  const fwOn=t>=ONE+.3;const fw=fwOn?[54,54.25,54.6,55.05,55.5,55.9,56.5,57.0,57.5,58.1,58.6,59.2,59.8,60.4]:[];
  PL.banner.visible=t>=1.62;if(t<1.62||t>58.5)txt='';
  const flare=flareOf(t);
  stepFogata(PL,t,{txt,col,flare,tag,bag,fw,papers:P});
  put('flame',FIRE[0],.16,FIRE[2],g=>drawFlame(g,t,flare),t.toFixed(3),{s:1.28,cast:false});
  tomi(t);lu(t);ramon(t);crowd(t);
}
const LAUGH={eyes:'happy',mouth:'grin',brow:'up',blush:1};
function tomi(t){let p=TP,s;
  if(t<1.62)s={eyes:'huge',mouth:'O',brow:'up',lx:lp(0,.45,ss(t,.25,.6)),aL:[-140,350],aR:[140,350],sq:0,bob:Math.sin(t*4)*3};
  else if(t<2.62)return;
  else if(t<3.55)s={...LAUGH,lx:.6,tiltAdd:Math.sin(t*22)*.05,bob:Math.abs(Math.sin(t*16))*-9,aL:[-60,540,.9],aR:[70,540,.9]};
  else if(t<4.2)return;
  else if(t<5.72)s={eyes:t<4.9?'happy':'dot',mouth:t<4.9?'grin':t<5.3?'smile':'flat',brow:t<4.9?'up':'skew',lx:.8,aL:[-118,560],aR:[118,560]};
  else if(t<6.36)s={eyes:'huge',mouth:'O',brow:'up',lx:.4,aL:[-150,330],aR:[150,330],sweat:1,sq:.14*Math.exp(-(t-5.72)*7)*Math.cos((t-5.72)*30)};
  else if(t>=8&&t<10.2)return;
  else if(t<10.2)s={eyes:'wide',mouth:'wavy',brow:'sad',lx:.6,aL:[-118,560]};
  else if(t<12.1){p=[-1.5,0,-.1];s={eyes:'wide',mouth:t>11.5?'O':'o',brow:'up',lx:.9,ly:-.3};}
  else if(t<16.0)return;
  else if(t<18.5){p=TF;s={eyes:'wide',mouth:t<17?'flat':'o',brow:'up',lx:.45,ly:t<16.9?0:1,lean:.15*ss(t,16.8,17.3),aL:[-118,560]};}
  else if(t<20.9){p=TF;s={eyes:t<20?'wide':'huge',mouth:t<19.7?'flat':'wavy',brow:'sad',lx:sw(t,[[18.5,-.5],[18.9,.5],[19.3,-.4],[19.8,.2]]),ly:.9,aL:[-78,500,.5],aR:[52,500,.5,'p:backb'],tiltAdd:.04};}
  else if(t<22.2)return;
  else if(t<22.9){p=TF;s={eyes:'wet',mouth:'frown',brow:'sad',lx:.2,ly:.6,aL:[-78,520,.5],aR:[52,520,.5,'p:tomi']};}
  else if(t<26.25){p=[-.72,0,-.25];const k=ss(t,23.4,23.75)*(1-ss(t,24.95,25.2));s={eyes:t<25.4?'wide':'dot',mouth:t<25.4?'zip':'o',brow:t<25.4?'up':'skew',lx:-.8,sq:.06*k*Math.abs(Math.sin(t*9)),lean:-.18*k,aR:t>25.4?[165,340]:[112,560],aL:[-105,560]};}
  else if(t<28.52){p=[-1.05,0,-.35];s={eyes:'dot',mouth:'o',brow:'skew',lx:-.9,ly:.9,lean:-.1};}
  else if(t<31.45){p=TF;const k=ss(t,28.75,29.3);s={eyes:t<30.6?'wide':'huge',mouth:t<30.6?'o':'wavy',brow:'skew',lx:Math.sin(t*3)*.4,ly:.7,ink:1,aL:[lp(-112,-140,k),lp(560,390+Math.sin(t*5)*8,k),.4],aR:[lp(112,140,k),lp(560,390-Math.sin(t*5)*8,k),.4]};}
  else if(t<33.25){p=TF;s={eyes:'wet',mouth:t<32.5?'frown':'cry',brow:'sad',ly:.3,lx:.1,tear:t>32.4,aL:[-104,570],aR:[104,570],hy:6};}
  else if(t<35.25){p=TF;s={eyes:'angry',mouth:'zip',brow:'angry',ly:.8,tear:t<34.2,aL:[-46,500,.5,'p:'+(t>34.5?'lu':'blank')],aR:[lp(20,54,.5+.5*Math.sin(t*20)),478+Math.sin(t*31)*8,.5,'marker'],ink:0};}
  else if(t<36.36){p=[-.42,0,1.1];s={eyes:'wet',mouth:'wavy',brow:'sad',lx:.8,aL:[-60,520,.5,'p:lu'],aR:[112,560]};}
  else if(t<36.95){p=TF;s={eyes:'angry',mouth:'frown',brow:'angry',lx:.6,red:.2,aL:[-112,540],aR:[90,440,.4,'p:lu']};}
  else if(t>=37.66&&t<38.33)return;
  else if(t<39.75){p=[-1.12,0,-.45];const k=ss(t,38.95,39.4);s={eyes:t<39?'angry':'squint',mouth:'zip',brow:'angry',lx:.8,sweat:1,lean:.25*k,aL:[-112,540],aR:[lp(150,225,k),lp(380,400,k)+Math.sin(t*26)*4,.2,'p:lu']};}
  else if(t<41.9)return;
  else if(t<42.7)return;
  else if(t<43.95){p=[-1.12,0,-.45];s={eyes:'huge',mouth:t<43.4?'o':'O',brow:'up',lx:.3,ly:.6,sweat:1,aL:[-130,400],aR:[130,470,.4,'p:lu'],sq:.1*Math.exp(-(t-42.7)*6)*Math.cos((t-42.7)*28)};}
  else if(t<46.42){p=[-1.05,0,-.35];s={eyes:'wet',mouth:'O',brow:'sad',lx:-.9,ly:.8};}
  else if(t<49.7){p=[-1.1,0,-.42];const th=48.1;s=t<th?{eyes:'wet',mouth:t<47.6?'cry':'wavy',brow:'sad',lx:.7,ly:.2,tear:1,ink:1,aL:[-104,560],aR:[lp(70,160,ss(t,47.6,48)),lp(500,380,ss(t,47.6,48)),.3,'p:mudo0']}
      :t<48.8?{eyes:'squint',mouth:'cry',brow:'sad',lx:.8,tear:1,ink:1,aL:[-104,560],aR:[210,400,.1]}:{eyes:t<49.1?'dot':'happy',mouth:t<49.1?'flat':'smile',brow:'up',lx:0,ink:1,aL:[-104,560],aR:[112,560]};}
  else if(t<51.95)return;
  else if(t<54.3){p=[-1.12,0,-.45];const j=Math.sin(t*34)*4;s={eyes:'wet',mouth:t<53.5?'wavy':'zip',brow:'sad',lx:.7,ly:.2,sweat:1,tear:t>52.8,aL:[-112,540],aR:[205+j,405+j,.2,'p:lu']};}
  else if(t<56.55){p=[-.78,0,.55];const k=t<RIP?0:ss(t,RIP,RIP+.16);const dn=ss(t,55.6,56.1);s={eyes:t<RIP?'squint':t<55.5?'wet':'happy',mouth:t<RIP?'zip':'smile',brow:'sad',tear:1,lx:.1,aL:t<RIP?[-30,440,.5,'p:lu']:[lp(lp(-40,-165,k),-108,dn),lp(lp(440,360,k),560,dn),.4,dn<.3?'p:lu:L':0],aR:t<RIP?[40,440,.5]:[lp(lp(40,165,k),108,dn),lp(lp(440,360,k),560,dn),.4,dn<.3?'p:lu:R':0]};}
  else{const k=ss(t,56.55,57.25);p=[lp(-1.7,TP[0],k),Math.abs(Math.sin(t*13))*.06*(k<1?1:0),TP[2]];const h=ss(t,57.3,57.6)*(1-ss(t,60.6,61));s={walk:k<1&&k>0?t*18:0,eyes:t<58.5?'wet':t<61.2?'dot':'wide',mouth:inR(t,57.25,58.3)?'talk':'smile',brow:t<58.4?'sad':'up',lx:.75,blush:1,aL:[-112,560],aR:[lp(112,185,h),lp(560,440+Math.sin(t*6)*6,h),.3]};}
  C('tomi','mt',...p,s,p[1]?0:undefined);}
function lu(t){let p=LP,s;
  if(t<1.62)s={eyes:'dot',mouth:'flat',brow:'skew',lx:-lp(0,.95,ss(t,0,.3)),aR:[58,372,.9],aL:[-108,560],tiltAdd:.07};
  else if(t<2.62)s={eyes:t<2.3?'dot':'half',mouth:'talk',brow:'skew',lx:-.8,aL:[-165,400+Math.sin(t*12)*14],aR:[112,560],tiltAdd:.06};
  else if(t<3.55)s={eyes:'dot',mouth:'flat',brow:'skew',lx:-.9};
  else if(t<4.2)s={eyes:'half',mouth:'flat',brow:'skew',lx:-.5,aL:[70,500,.6],aR:[-70,520,.6]};
  else if(t<5.72)s={eyes:'dot',mouth:'flat',brow:'skew',lx:-.8,lean:.12*ss(t,4.9,5.4),aL:[-108,560],aR:[100,480]};
  else if(t<6.36)return;
  else if(t>=8&&t<10.2)return;
  else if(t<10.2)s={eyes:'dot',mouth:'flat',brow:'skew',lx:-.6};
  else if(t<20.9){if(t<16)return;p=[1.75,0,-2.7];s={...LAUGH,lx:.5};}
  else if(t<22.2){p=[1.1,0,-.45];const b=t<21.2;s={eyes:b?'half':'squint',mouth:'zip',brow:'angry',lx:-.8,aR:[112,560],aL:b?[-140,390,.3,'p:tomi0']:[-215,400,.1]};}
  else if(t<36.9){p=inR(t,35.25,36.36)?[.75,0,-.1]:[1.75,0,-2.7];s={...LAUGH,lx:.6,aR:[165,300+Math.sin(t*11)*40],aL:[-112,560],bob:Math.abs(Math.sin(t*9))*-8};}
  else if(t<49.7){if(isFB(t))return;p=[1.75,0,-2.7];s={...LAUGH,lx:-.3,aR:[170,250+Math.sin(t*12)*30],aL:[-170,250-Math.sin(t*12)*30]};}
  else if(t<51.95){p=[1.1,0,-.45];s=t<50.55?{eyes:'wet',mouth:'cry',brow:'sad',lx:-.6,ly:.3,tear:1,aR:[112,560],aL:[lp(-70,-160,ss(t,50.1,50.45)),lp(500,380,ss(t,50.1,50.45)),.3,'p:tomi0']}:t<51.2?{eyes:'squint',mouth:'cry',brow:'sad',lx:-.8,tear:1,aL:[-210,400,.1],aR:[112,560]}:{eyes:t<51.5?'wide':'dot',mouth:'flat',brow:t<51.5?'up':'skew',lx:0,aL:[-112,560],aR:[112,560]};}
  else if(t<56.55){p=[1.75,0,-2.7];s={...LAUGH,lx:-.3,aR:[170,250+Math.sin(t*12)*30],aL:[-170,250-Math.sin(t*12)*30]};}
  else {const h=ss(t,59.4,59.9);s={eyes:t<57.6?'happy':'dot',mouth:t<57.6?'smile':t<59.4?'flat':'smile',brow:t<59.4&&t>57.6?'skew':'up',lx:t<57.4?.4:-.85,ly:t<57.4?-.5:0,blush:t>59.4?1:0,aR:[108,560],aL:[lp(-108,-120,h),lp(560,540,h)],tiltAdd:t>57.6?.06:0};}
  C('lu','lu',...p,s);}
function ramon(t){let p=[1.42,0,-.75],s;const party='#4cc3ff';
  if(inR(t,12.1,16.02)){const th=14.1;s=t<th?{eyes:'wet',mouth:t<13.5?'frown':'cry',brow:'sad',lx:-.6,tear:1,aR:[112,560],aL:[lp(-80,-150,ss(t,13.35,13.55)),lp(500,470,ss(t,13.35,13.55)),.3,'p:final']}
     :t<14.6?{eyes:'squint',mouth:'cry',brow:'sad',lx:-.8,aL:[-215,380,.1],aR:[112,560]}:{eyes:t<14.85?'dot':t<15.3?'happy':'dot',mouth:t<14.8?'flat':t<15.3?'smile':'talk',brow:t<15.3?'up':'skew',lx:t<15.2?0:-.2,aL:t>15.25?[-165,360]:[-112,560],aR:t>15.25?[165,360]:[112,560],blush:t>14.85};}
  else if(inR(t,22.9,26.2)){const k=ss(t,23.35,23.7)*(1-ss(t,24.95,25.25));p=[lp(-1.75,-1.28,ss(t,22.9,23.6)),0,-.42];s={eyes:'happy',mouth:t<23.95||t>25.2?'smile':'talk',brow:'up',lx:.7,blush:1,lean:.25*k,walk:t<23.55?t*16:0,aR:[lp(112,205,k),lp(560,460+Math.sin(t*20)*8*k,k),.2],aL:[-112,lp(560,430,k)]};}
  else if(t<12.1){p=[2.1,0,-2.2];s={eyes:'happy',mouth:'smile',brow:'up',lx:-.4};}
  else if(isFB(t))return;
  else{p=[2.45,0,-2.2];s={...LAUGH,lx:-.4,aL:t>53.8?[-165,260+Math.sin(t*13)*30]:0,aR:t>53.8?[165,260-Math.sin(t*13)*30]:0};}
  C('ramon','ra',...p,{...s,party});}
function crowd(t){const fw=t>=ONE+.3,cd=inR(t,36.95,39.7)||inR(t,52.25,ONE+.3);
  [['x1',-2.35,-2.5,'#ff7ad1'],['x2',-1.55,-3.2,'#ffd23e'],['x3',-.62,-3.55,'#58d66b'],['x5',1.0,-3.45,'#ff5a4d'],['x4',-3.1,-3.3,'#4aa8ff']].forEach(([w,x,z,h],i)=>{
    if(isFB(t)&&i!==2&&i!==4)return;const b=t*(cd?11:fw?9:5)+i*1.3;const up=cd||fw;
    const s={party:h,eyes:fw?'happy':cd?'wide':'happy',mouth:cd?'shout':fw?'grin':i%2?'smile':'grin',brow:'up',lx:x<0?.5:-.5,ly:up?-.4:0,aL:up?[-165,250+Math.sin(b)*35]:[-112,555],aR:up?[165,250-Math.sin(b)*35]:i%2?[150,430+Math.sin(b)*10]:[112,555]};
    C(w,w,x,up?Math.abs(Math.sin(b))*.14:0,z,s,0);});}
// ---------- camera
const C0={p:[.02,1.42,5.65],l:[.02,1.5,0]};
const SH=[
 {t:-1,...C0,p2:[.03,1.42,5.35]},
 {t:1.62,cut:1,p:[.5,1.45,3.5],l:[.54,1.36,0],p2:[.5,1.42,3.1]},
 {t:2.62,cut:1,p:[-.4,1.4,3.75],l:[-.4,1.34,0],p2:[-.4,1.4,3.4]},
 {t:3.55,cut:1,p:[.52,1.38,3.05],l:[.55,1.3,0],p2:[.52,1.36,2.8]},
 {t:4.2,cut:1,p:[.07,1.5,5.7],l:[.08,1.35,0],p2:[.07,1.45,5.2]},
 {t:5.72,cut:1,p:[-.38,1.42,3.3],l:[-.42,1.34,0],p2:[-.4,1.42,2.95],sh:5.8},
 {t:6.36,whip:1,p:[1.2,3.2,8.6],l:[0,3.1,-4],p2:[.5,2.7,7.6],l2:[0,3.0,-4]},
 {t:8.0,cut:1,p:[.3,1.9,4.4],l:[0,1.25,-1.6],p2:[0,1.6,3.4],l2:[0,1.05,-1.5]},
 {t:10.2,cut:1,p:[-.5,1.8,3.9],l:[-.55,1.4,-1],p2:[-.35,1.6,3.3],l2:[-.4,1.2,-1.2]},
 {t:11.5,p:[-.1,1.5,2.7],l:[-.1,1.15,-1.4],p2:[-.05,1.45,2.5],d:.2,sh:11.55},
 {t:12.1,whip:1,p:[1.0,1.55,3.5],l:[1.02,1.32,-.8],p2:[1.05,1.5,3.1]},
 {t:13.45,cut:1,p:[1.2,1.35,2.15],l:[1.24,1.16,-.8],p2:[1.2,1.33,1.9]},
 {t:14.1,cut:1,p:[.8,1.55,3.7],l:[.8,1.3,-.8],p2:[.85,1.55,3.5],sh:14.44},
 {t:15.0,p:[1.4,1.5,2.5],l:[1.42,1.36,-.8],p2:[1.4,1.48,2.1],d:.35},
 {t:16.02,whip:1,p:[-.8,1.6,3.3],l:[-.82,1.3,-.4],p2:[-.78,1.55,2.8]},
 {t:17.12,cut:1,p:[-.52,1.05,1.35],l:[-.55,.22,-.15],p2:[-.54,.85,.95],l2:[-.56,.17,-.12]},
 {t:18.5,cut:1,p:[-.95,1.5,2.6],l:[-.95,1.22,-.3],p2:[-.95,1.45,2.05]},
 {t:20.9,cut:1,p:[.82,1.55,3.5],l:[.78,1.28,-.8],p2:[.84,1.5,3.25],sh:21.64},
 {t:22.2,cut:1,p:[-1.0,1.45,1.95],l:[-1.0,1.24,-.3],p2:[-1.0,1.45,1.7]},
 {t:22.9,cut:1,p:[-1.0,1.55,3.6],l:[-1.0,1.28,-.3],p2:[-1.0,1.5,3.2]},
 {t:25.35,cut:1,p:[-.7,1.45,2.2],l:[-.72,1.34,-.3],p2:[-.7,1.45,2.0]},
 {t:26.25,p:[-1.45,1.35,3.0],l:[-1.5,.95,-.1],p2:[-1.72,1.1,2.8],l2:[-1.78,.68,0],d:.45},
 {t:27.65,p:[-1.9,1.0,2.7],l:[-1.9,.55,.1],p2:[-1.9,.95,2.4],d:.4},
 {t:28.52,cut:1,p:[-1.0,1.5,2.7],l:[-1.0,1.2,-.3],p2:[-1.0,1.4,2.2]},
 {t:30.55,cut:1,p:[-.84,1.15,1.85],l:[-.84,1.12,-.3],p2:[-.8,1.12,1.6],l2:[-.8,1.1,-.3]},
 {t:31.45,cut:1,p:[-.7,1.6,4.0],l:[-.72,1.3,-.4],p2:[-.85,1.5,2.7],l2:[-.88,1.32,-.4]},
 {t:33.25,cut:1,p:[-1.0,1.65,2.4],l:[-1.0,1.12,-.3],p2:[-1.0,1.6,2.1]},
 {t:35.25,cut:1,p:[.08,1.5,5.6],l:[.08,1.35,0],p2:[.12,1.5,5.2]},
 {t:36.36,cut:1,p:[-.92,1.45,2.0],l:[-.94,1.3,-.3],p2:[-.92,1.42,1.8]},
 {t:36.95,cut:1,p:[0,2.3,5.6],l:[0,3.1,-4],p2:[0,2.3,5.1],sh:37.0},
 {t:37.66,cut:1,p:[-1.7,1.7,1.4],l:[-1.6,1.55,-3.2],p2:[-1.6,1.7,1.1],sh:37.7},
 {t:38.33,cut:1,p:[-.8,1.55,3.3],l:[-.8,1.3,-.8],p2:[-.78,1.5,2.9],sh:38.37},
 {t:39.75,cut:1,p:[.05,1.5,1.9],l:[.05,.35,-.5],p2:[.05,1.15,1.1],l2:[.06,.28,-.45]},
 {t:41.85,p:[.06,.85,.62],l:[.06,.27,-.42],p2:[.06,.78,.5],d:.3},
 {t:42.7,cut:1,p:[-.95,1.42,1.9],l:[-.96,1.3,-.6],p2:[-.95,1.4,1.6],sh:42.75},
 {t:45.4,cut:1,p:[-1.7,1.0,1.9],l:[-1.84,.6,.1],p2:[-1.8,.85,1.35],l2:[-1.84,.56,.1],sh:45.55},
 {t:46.42,cut:1,p:[-.82,1.55,3.4],l:[-.82,1.28,-.8],p2:[-.92,1.5,2.6],l2:[-.95,1.28,-.8]},
 {t:48.0,p:[-.75,1.55,3.2],l:[-.75,1.28,-.8],p2:[-1.02,1.48,2.3],l2:[-1.04,1.3,-.8],d:.3,sh:48.62},
 {t:49.7,cut:1,p:[.8,1.55,3.3],l:[.8,1.28,-.8],p2:[1.02,1.48,2.2],l2:[1.04,1.3,-.8],sh:51.02},
 {t:51.95,cut:1,p:[0,2.2,5.6],l:[-.1,2.7,-4],p2:[-.1,2.0,4.8],sh:52.32},
 {t:53.05,cut:1,p:[-.85,1.5,2.9],l:[-.85,1.3,-.8],p2:[-.88,1.48,2.5],sh:53.12},
 {t:54.3,cut:1,p:[-.7,1.3,4.6],l:[-.6,1.75,-1],p2:[-.72,1.3,4.0],sh:RIP},
 {t:55.5,p:[-.78,1.4,3.5],l:[-.74,1.5,-.4],p2:[-.78,1.4,3.2],d:.4},
 {t:56.55,cut:1,p:[.05,1.3,5.9],l:[.05,1.75,-1],p2:[.05,1.35,5.4]},
 {t:58.5,p:[.05,1.4,5.6],l:[.05,1.85,-1],p2:[.05,1.4,5.3],d:.5},
];
