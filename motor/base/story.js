// ---------- STORY. Skeleton: change everything here. It all depends only on t (seconds of the finished video).
import {crearSet,stepSet} from './set.js';
const SET=crearSet,KITS=[],GLB=['pino','tienda'].map(n=>`sculta/${n}.glb`);   // every Sculta object used by the set
const LOOP=72;                                                                // start of the bridge back to the cover
const TITULO=[[[['Y quién ','#fff'],['MIRA','#ffd21f']],398,146],[[['detrás de Tomi','#fff']],548,120]]; // lines: [[text,colour]...], y, size
const COLW={mira:'#ffd21f',miedo:'#ff5a4d'};                                  // caption colours, lower case; never the clue
const capY=t=>1610;                                                           // height of the captions, lower/higher where a face is
Object.assign(LUZ,{});Object.assign(CIELO,{});                                // extra moods; ready ones in luz.js
let SC=1,ST={},TIN='#fff';
const inR=(t,a,b)=>t>=a&&t<b;
const mk1=(who,key=who)=>(x,y,z,k,s,gy)=>{SC=k;C(who,key,x,y,z,s,gy===undefined?(y>.3?null:0):gy,s.tint||TIN);SC=1;};
const tomi=mk1('tomi'),nacho=mk1('nacho');
const tiemb=(t,k=3)=>Math.sin(t*46)*k;
const BAJA=[[-112,560],[112,560]];                                            // hands down
// seconds from words.json
const N2=6,N3=24,N4=44,FIN=52;
const nivel=t=>1+ss(t,N2,N2+3)+ss(t,N3,N3+3)+ss(t,N4,N4+2);                    // R15: 1..4
const amb=t=>(nivel(t)-1)/3*(1-ss(t,FIN,FIN+3));                              // 0..1
const portada=t=>tomi(0,0,1.6,.94,{eyes:'huge',mouth:'wavy',brow:'sad',lx:.7,ly:0,sweat:1,aL:[-150,250,.4],aR:[150,250,.4]});
function acts(t){
  const a=amb(t);ST={sky:a<.5?['d','c',a*2]:['c','n',a*2-1],niebla:[9,lp(34,20,a),'#'+mzc('#b9c9ee','#1c2a62',a).getHexString()],luz:[0,1.8,3,3*a]};
  TIN='#'+mzc('#fff','#b4c4f4',a).getHexString();
  if(t<1.5||t>=LOOP)portada(t);else escena(t);
  if(!DRY)stepSet(PL,t,ST,cam);}
function escena(t){
  const w=ss(t,3,5);
  tomi(lp(0,-.6,w),0,lp(1.6,.6,w),.92,{eyes:t<N2?'dot':'wide',mouth:inR(t,3,5)?'talk':'flat',brow:t<N2?'up':'sad',lx:.6,ly:0,walk:w>0&&w<1?t*12:0,aL:BAJA[0],aR:BAJA[1],hx:t>N4?tiemb(t):0});
  nacho(1,0,.4,.94,{eyes:'dot',mouth:'smile',brow:'',lx:-.6,ly:0});}
// shots: t start, d seconds to travel there (no cut), p->p2 camera, l->l2 looks at, f lens. cut:1 / whip:1 / cut:1,tr:'PaperTear',td:.6 change place. sh: second of a shake
const SH=[
 {t:0,p:[0,1.5,4.9],p2:[0,1.5,4.8],l:[0,1.56,1.6],f:36},
 {t:1.6,d:1.6,p:[.2,1.55,7],p2:[.2,1.5,6],l:[.2,1.4,.6],f:38},
 {t:20,d:1.4,p:[1.2,1.6,7.4],p2:[1.2,1.5,5.6],l:[1.2,1.4,0],f:38},
 {t:N4,d:1.4,p:[-.3,.7,5],p2:[-.3,.6,4.4],l:[-.3,1.5,.4],f:38},
 {t:LOOP,cut:1,tr:'PaperTear',td:.6,p:[0,1.5,4.9],l:[0,1.56,1.6],f:36},
];
