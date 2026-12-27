let SC=1,QM=1;
const END=DUR,LOOP=64.52;
const inR=(t,a,b)=>t>=a&&t<b;
const PCAM={p:[0,2.5,7.4],l:[0,1.3,0],f:55};
const CC=(sc,...a)=>{SC=sc;C(...a);SC=1;};
const K=.94,M=1.12; // kids, mum
const FL=[4.72,11.86,53.1,59.72]; // camera flashes
// full-screen 2D segments: nothing of the 3D world is visible, so it is not drawn
const FULL=[[1.02,4.1],[12.22,12.96],[16.45,18.49],[23.8,29.28],[37.28,42.45],[46.2,50.86],[51.39,52.62],[63.64,DUR]];
const isFull=t=>FULL.some(([a,b])=>t>=a&&t<b);
const FUT=t=>inR(t,52.62,53.71)||t>=53.71;
const NAC=[-1.0,0,0],LUX=[1.0,0,0],RAM=[1.75,0,-.75],ROS=[-1.75,0,-.75],MID=[0,0,.1];
const HATS={nacho:'#4cc3ff',ramon:'#ff8a2e'};
function group(t,o={}){const f=o.f,n={eyes:'happy',mouth:'grin',brow:'up',blush:1,...o.all};
  CC(K,'nacho','na',...(o.na||NAC),{...n,aL:[-120,560],aR:[150,300],...(f?{party:HATS.nacho}:{}),...o.nacho},0);
  CC(K,'lu','lu',...(o.lu||LUX),{...n,aL:[-150,300],aR:[118,560],...o.lup},0);
  CC(1.08,'ramon','rm',...(o.rm||RAM),{...n,mouth:'smile',aL:[-118,560],aR:[118,560],...(f?{party:HATS.ramon}:{}),...o.ramon},0);
  CC(1.04,'r60','ro',...(o.ro||ROS),{...n,mouth:'smile',aL:[-118,560],aR:[118,560],...o.rosa},0);}
const CRY={eyes:'shut',mouth:'wavy',brow:'sad',tear:1,tilt:-.05,aR:[24,470,.7],aL:[-24,470,.7]};
// what the camera saw one year later: mum in Tomi's place, his shadow on the floor
function sceneFut(t){stepPatio(PL,t,{year:2028,sh:'t',prints:11,fw:[]});group(t,{f:1,nacho:{eyes:'happy'}});CC(M,'mama','ma',...MID,CRY,0);}
// the old photos: Tomi grows, mum's shadow on the floor
const OLD=[[2017,.46,'tbebe','chupon'],[2018,.52,'tbebe','grin'],[2019,.6,'tomi','smile'],[2020,.66,'tomi','grin'],[2021,.72,'tomi','smile'],[2022,.77,'tomi','gap'],[2023,.82,'tomi','grin'],[2024,.86,'tomi','smile'],[2025,.9,'tomi','grin'],[2026,.93,'tomi','grin']];
function sceneOld(i){const[y,s,who,m]=OLD[i];stepPatio(PL,i,{year:y,sh:'m',prints:0,fw:[]});const P=[{aL:[-110,470],aR:[110,470]},{aL:[-150,300],aR:[150,300]},{aL:[-112,560],aR:[150,280]},{aL:[-60,480,.8],aR:[60,480,.8]}][i%4];
  CC(s,who,'to',0,0,.5,{eyes:i===4?'wink':i%2?'happy':'dot',mouth:m,brow:'up',blush:1,...P,...(i===7?{party:'#ff5a7a'}:{})},0);
  if(i>2){CC(s,'nacho','na',-1.0,0,.1,{eyes:'happy',mouth:'grin',brow:'up',aL:[-112,560],aR:[112,560]},0);CC(s,'lu','lu',1.0,0,.1,{eyes:i%2?'dot':'happy',mouth:'smile',brow:'up',aL:[-112,560],aR:[112,560]},0);}
  CC(1.08,'ramon','rm',i>2?1.75:1.15,0,-.75,{eyes:'dot',mouth:'smile',brow:'up'},0);CC(1.04,'r60','ro',i>2?-1.75:-1.15,0,-.75,{eyes:'happy',mouth:'smile',brow:'up'},0);}
const camUp=(x=0)=>({aR:[lp(118,30,x),lp(470,262,x),.55,'cam'],aL:[lp(-112,-56,x),lp(560,290,x),.6]});
const BR=33.03; // the camera is up, about to be smashed
function acts(t){
  const fut=FUT(t);
  const fw=t>=60.23?[60.3,60.6,61.0,61.35,61.7,62.0,62.3,62.6,60.45,61.15,61.9,62.75].map((a,i)=>[a,[-3.6,3.2,-.8,2.2,-2.8,.6,3.6,-1.8,1.2,-3.4,2.9,-.4][i],[10.4,11.6,12.6,10.8,12.2,11,12.4,10.2,13,11.4,9.8,12.6][i],-14,1.8]):[];
  const sh=fut?(inR(t,58.45,60.23)?'t':''):(inR(t,4.1,8.57)||inR(t,10.36,12.22)?'m':'');
  FOTO.img=t<27.6?THUMB:PHOS;
  stepPatio(PL,t,{year:fut?2028:2027,sh,line:cam.position.z<8.8,prints:fut?11:10,fw,swing:inR(t,33.5,37.3)?1:0});
  const T_=(p,s,sc=K)=>CC(sc,'tomi','to',...p,s,p[1]>0?0:undefined);
  const MA=(p,s)=>CC(M,'mama','ma',...p,s,0);
  if(t<1.02){ // cover: Tomi with the photo where he is missing
    T_([-.34,0,1.6],{eyes:'huge',mouth:'O',brow:'up',lx:.75,ly:.5,sweat:1,aL:[-150,330],aR:[157,562,.3]});return;}
  if(t<5.23){const u=t>FL[0]+.1;group(t);T_(MID.map((v,i)=>i===2?.3:v),{eyes:'happy',mouth:'grin',brow:'up',blush:1,aL:[-165,270],aR:[165,270],sq:.05*Math.sin(t*9)});return;}
  if(t<6.08){MA([0,0,7.2],{eyes:'happy',mouth:'grin',brow:'up',blush:1,...camUp(.12),aL:[-60,470,.6]});return;}
  if(t<8.57){const q=Math.sin(t*55)*.012;group(t);T_([-.12+q,0,2.3],{eyes:'huge',mouth:t<6.9?'O':'wavy',brow:'sad',sweat:1,lx:.35,ly:-.6,tilt:q*2,aL:[-150,330],aR:[150,330]});return;}
  if(t<8.58){group(t,{nacho:{aR:[150,300+Math.sin(t*10)*16]},lup:{aL:[-150,300+Math.sin(t*11)*16]}});T_([0,0,.3],{eyes:'happy',mouth:t<7.2?'grin':'smile',brow:'up',blush:1,aL:[-60,480,.8],aR:[60,480,.8]});return;}
  if(t<10.36){const k=ss(t,9.0,9.35);MA([0,0,7.2],{eyes:'happy',mouth:'grin',brow:'up',blush:1,...camUp(.12+.1*Math.sin(t*5)*(k)),aL:[-60,470,.6]});return;}
  if(t<12.22){const k=ss(t,10.87,11.5),j=cl((t-10.87)/.63);group(t);T_([0,Math.abs(Math.sin(j*Math.PI*2))*.22,lp(.3,2.2,k)],{eyes:t>11.4?'happy':'dot',mouth:t>11.4?'grin':'smirk',brow:'up',blush:1,walk:j>0&&j<1?t*22:0,aL:[-lp(112,175,ss(t,11.4,11.6)),lp(560,300,ss(t,11.4,11.6))],aR:[lp(112,175,ss(t,11.4,11.6)),lp(560,300,ss(t,11.4,11.6))]});return;}
  if(t<14.31){CC(K,'lu','lu',.85,0,.6,{eyes:t<13.55?'dot':'wide',mouth:t<13.55?'flat':'o',brow:t<13.55?'skew':'up',lx:t<13.55?-.6:-.3,ly:t<13.55?.7:-1,aL:[-70,470,.5,'foto'],aR:[t<13.55?112:165,t<13.55?560:230]},0);
    T_([-.55,0,.4],{eyes:'wide',mouth:'wavy',brow:'sad',lx:.7,ly:.5,aL:[-112,560],aR:[112,560]});return;}
  if(t<16.45){group(t,{all:{eyes:'dot',mouth:'smile'}});return;}
  if(t<21.8){MA([0,0,7.2],{eyes:'wide',mouth:'o',brow:'skew',ly:.6});return;}
  if(t<23.8){const k=t>22.69;T_([0,0,.6],{eyes:k?'wet':'wide',mouth:k?'frown':'o',brow:'sad',lx:k?0:-.4,ly:k?0:.6,tear:t>23.1,aL:[-70,470,.6],aR:[70,470,.6,'foto']});return;}
  if(t<31.41){const q=Math.sin(t*58)*.016;T_([q,0,.6],{eyes:t<29.9?'huge':'wide',mouth:t<29.9?'wavy':'frown',brow:t<30.7?'sad':'angry',lx:t<29.9?0:.7,sweat:1,tilt:q*2,aL:[-60,500,.7],aR:[60,500,.7]});return;}
  if(t<37.28){ // grabs the camera and lifts it
    const g=ss(t,31.55,31.9),u=ss(t,32.3,BR-.2),d=ss(t,34.0,34.35);const y=lp(lp(470,470,g),-20,u);const shk=u>.9&&d<.1?Math.sin(t*50)*5:0;
    const p=[lp(-1.7,-.55,ss(t,31.41,31.8)),0,lp(6.4,7.1,ss(t,31.41,31.8))];
    if(t<34.9)T_(p,{eyes:t>33.97?'wide':'angry',mouth:t>33.97?'o':u>.4?'shout':'zip',brow:t>33.97?'up':'angry',lx:t>33.97?.2:.7,ly:t>33.97?-.9:u>.5?-.4:0,walk:t<31.8?t*24:0,tear:t<33.9&&u>.5,armBack:'LR',aL:[lp(-90,-104,u)+shk,lp(480,20,u),.3],aR:[lp(130,104,u)+shk,lp(470,20,u),.3,g>.5&&u<=0?'camL':0]});
    if(u>0&&t<34.9)put('it_big',p[0]-shk*.002,lp(-.18,.98,u),p[2]-.06,g=>{g.clearRect(0,0,CW,CH);g.save();g.translate(320,420);g.scale(.85,.85);camara(g);g.restore();},'c',{rz:shk*.01,cast:false});
    if(t<33.8)MA([.75,0,7.2],{eyes:g<.5?'wide':'huge',mouth:g<.5?'o':'O',brow:'up',lx:-.8,ly:-u*.6,...(g<.5?camUp(.1):{aL:[-160,340],aR:[160,340]})});return;}
  if(t<45.25){const tm=t>43.33;MA([.5,0,7.2],{eyes:tm?(t<44.7?'dot':'happy'):'wide',mouth:tm?(t<44.95?'talk':'smile'):'o',brow:tm?'sad':'up',lx:-.7,ly:.35,blush:tm,aL:tm?[-150,430,.3]:[-112,560],aR:[112,560]});
    T_([-.62,0,7.2],{eyes:'wet',mouth:t<43.25?'talk':'frown',brow:'sad',lx:.75,ly:-.6,aL:[-112,560],aR:[70,490,.5,'cam']});return;}
  if(t<46.2){T_([0,0,7.2],{eyes:t<45.9?'dot':'wide',mouth:'flat',brow:t<45.9?'sad':'skew',lx:.3,ly:.8,aL:[-80,480,.6],aR:[70,470,.6,'foto']});return;}
  if(t<51.39){const k=ss(t,50.9,51.1);T_([0,0,7.2],{eyes:'huge',mouth:'O',brow:'up',lx:0,ly:-.7*k,aL:[lp(-112,-165,k),lp(540,190,k)],aR:[lp(112,165,k),lp(540,175,k)]});return;}
  if(t<53.71){T_([0,0,7.2],{eyes:'happy',mouth:'grin',brow:'up',blush:1,...camUp(1)});return;}
  if(t<56.39){ // one year later: they all run to pose
    const r=(a,X,z)=>{const k=ss(t,54.0+a,55.0+a);return[lp(X[0]+(X[0]<0?-3.6:3.6),X[0],k),Math.abs(Math.sin(t*13+a*9))*.14*(k<1&&k>0?1:0),X[2]];};const W=t<55.5?{walk:t*20}:{};
    group(t,{f:1,na:r(0,NAC),lu:r(.12,LUX),rm:r(.22,RAM),ro:r(.3,ROS),nacho:W,lup:W,ramon:W,rosa:W});
    const s=t>56.03;T_([0,0,3.4],{eyes:s?'happy':'dot',mouth:s?'smile':'smirk',brow:'up',blush:1,lx:s?0:.5*Math.sin(t*3),tilt:s?Math.sin((t-56.03)*20)*.1:0,aL:[-60,500,.8],aR:[60,500,.8]});return;}
  if(t<58.45){const g=ss(t,56.6,56.95),n=t>57.24;MA([.72,0,7.2],{eyes:t>57.9?'wet':'wide',mouth:t>57.9?'o':'smile',brow:t>57.9?'sad':'up',lx:-.8,ly:.3,...(g<.5?camUp(.05):{aL:t>57.9?[-30,440,.6]:[-130,440],aR:t>57.9?[30,440,.6]:[118,560]})});
    T_([-.6,0,7.2],{eyes:'happy',mouth:t<58.35&&n?'talk':'grin',brow:'up',blush:1,lx:.8,ly:-.4,aL:g>.5?[-70,470,.6]:[-112,560],aR:g>.5?[60,470,.6,'cam']:[lp(112,190,g*2),lp(560,440,g*2)]});return;}
  if(t<60.23){sceneFutLive(t);return;}
  if(t<63.64){const b=t*8;const B=(o)=>-Math.abs(Math.sin(b+o))*8;group(t,{f:1,nacho:{bob:B(0),aL:[-165,280]},lup:{bob:B(1),aR:[165,280]},ramon:{bob:B(2)},rosa:{bob:B(3)}});
    MA([.34,0,.3],{eyes:'happy',mouth:'grin',brow:'up',tear:1,blush:1,bob:B(1.5),lx:-.5,aL:[-90,430,.5],aR:[112,560]});T_([-.36,0,.6],{eyes:'happy',mouth:'grin',brow:'up',blush:1,bob:B(.6),lx:.5,aL:[-160,300],aR:[80,440,.5]});}
}
function sceneFutLive(t){group(t,{f:1});CC(M,'mama','ma',...MID,t<58.77?{eyes:'wet',mouth:'smile',brow:'sad',aL:[-lp(90,24,ss(t,58.5,58.75)),lp(540,470,ss(t,58.5,58.75)),.7],aR:[lp(90,24,ss(t,58.5,58.75)),lp(540,470,ss(t,58.5,58.75)),.7]}:CRY,0);}
// ---------- camera
const SH=[
 {t:-1,p:[-.02,1.32,6.35],l:[-.02,1.32,0],p2:[0,1.34,6.0],l2:[0,1.34,0]},
 {t:1.02,cut:1,...PCAM},
 {t:4.1,cut:1,p:[0,1.7,7.6],l:[0,1.3,0],p2:[0,1.55,6.6],l2:[0,1.25,0],f:38},
 {t:5.23,cut:1,p:[0,1.35,2.6],l:[0,1.55,7.2],p2:[0,1.42,3.1],l2:[0,1.5,7.2],f:38},
 {t:6.08,cut:1,p:[0,1.55,7.7],l:[0,1.5,0],p2:[0,1.55,7.2],l2:[0,1.5,0],f:38},
 {t:8.57,cut:1,p:[0,1.35,2.6],l:[0,1.55,7.2],p2:[0,1.42,3.3],l2:[0,1.5,7.2],f:38},
 {t:10.36,cut:1,p:[0,1.9,8.6],l:[0,1.4,0],p2:[0,1.7,7.6],l2:[0,1.25,1],f:40},
 {t:12.22,cut:1,...PCAM},
 {t:12.96,cut:1,p:[.12,1.45,5.8],l:[.12,1.3,0],p2:[.15,1.42,5.3]},
 {t:14.31,cut:1,p:[0,1.7,5.6],l:[0,1.9,-3.6],p2:[0,2.5,3.7],l2:[0,2.8,-3.6],f:42},
 {t:16.45,cut:1,...PCAM},
 {t:18.49,cut:1,p:[0,1.5,3.2],l:[0,1.4,7.2],p2:[0,1.5,3.8]},
 {t:21.8,cut:1,p:[0,1.45,5.2],l:[0,1.4,.6],p2:[0,1.42,4.3],l2:[0,1.35,.6]},
 {t:23.8,cut:1,...PCAM},
 {t:29.28,cut:1,p:[0,1.35,4.6],l:[0,1.4,.6],p2:[0,1.35,3.7],l2:[0,1.38,.6]},
 {t:31.41,cut:1,p:[.08,1.1,1.7],l:[.08,1.4,7.2],p2:[.05,.9,2.1],l2:[.05,1.75,7.2],f:40},
 {t:33.8,cut:1,p:[-.62,1.35,3.3],l:[-.72,1.75,7.2],p2:[-.45,1.6,3.7],l2:[-.4,1.9,9.4],f:36},
 {t:34.9,cut:1,p:[-2.4,1.9,5.6],l:[-2.1,2.2,9.4],p2:[2.2,2.0,5.4],l2:[2.0,2.25,9.4],f:40},
 {t:37.28,cut:1,...PCAM},
 {t:42.45,cut:1,p:[-.04,1.45,1.7],l:[-.04,1.4,7.2],p2:[-.04,1.45,2.0]},
 {t:43.33,cut:1,p:[.12,1.5,2.4],l:[.12,1.45,7.2],p2:[.2,1.5,3.1],l2:[.2,1.45,7.2]},
 {t:45.25,cut:1,p:[0,1.45,3.2],l:[0,1.25,7.2],p2:[0,1.45,3.8],l2:[0,1.15,7.2]},
 {t:46.2,cut:1,...PCAM},
 {t:50.86,cut:1,p:[0,1.4,3.4],l:[0,1.5,7.2],p2:[0,1.4,3.9],l2:[0,1.55,7.2]},
 {t:51.39,cut:1,...PCAM},
 {t:52.62,cut:1,p:[0,1.1,2.9],l:[0,1.45,7.2],p2:[0,1.2,3.6],l2:[0,1.45,7.2],f:38},
 {t:53.71,cut:1,p:[0,3.6,9.6],l:[0,2.7,-3.6],p2:[0,1.7,8.8],l2:[0,1.45,0],f:42},
 {t:56.39,cut:1,p:[.05,1.45,1.4],l:[.05,1.4,7.2],p2:[.05,1.45,1.8]},
 {t:58.45,cut:1,p:[0,1.7,4.6],l:[0,1.45,0],p2:PCAM.p,l2:PCAM.l,f:40,f2:55,hold:59.4},
 {t:60.23,cut:1,p:[0,1.9,7.6],l:[0,2.35,0],p2:[0,1.8,8.6],l2:[0,2.6,0],f:42},
 {t:63.64,cut:1,...PCAM},
];
