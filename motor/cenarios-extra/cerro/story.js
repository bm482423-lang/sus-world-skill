let SC=1;const END=DUR;
const inR=(t,a,b)=>t>=a&&t<b;
const CC=(sc,...a)=>{SC=sc;C(...a);SC=1;};
const K=.94;
const RM=[[59.06,59.66,33.3,33.9]];
const remap=t=>{for(const[a,b,x,y]of RM)if(t>=a&&t<b)return lp(x,y,(t-a)/(b-a));return t;};
let ST;
const TO=(p,s,gy=0,key='to')=>CC(K,'tomi',key,...p,s,gy);
const RA=(p,s,gy=0)=>CC(1.08,'ramon','rm',...p,s,gy);
const ry=t=>Math.abs(Math.sin(t*12))*.1;
const WHO=['melchor','gaspar','baltasar'];
const CAMEL=(i,x,z,o={})=>{const s=o.s||1.5;put('cam'+i,x,o.y||0,z,g=>camello(g,WHO[i],i,o,NOW),NOW.toFixed(3),{s,gy:o.gy===undefined?(o.y||0):o.gy,flip:o.dir<0});};
const it=(k,x,y,z,s,f,o={})=>put('it_'+k,x,y,z,g=>{g.clearRect(0,0,CW,CH);f(g);},o.sig||k,{s,gy:o.gy,rz:o.rz});
const GIFT=(x,y,z,col,s=.8,k='rg')=>it(k,x,y,z,s,g=>regalo(g,320,822,1,col),{sig:col,gy:y});
const HORSE=(x,y,z,s=1,rock=0)=>it('hr',x,y,z,s,g=>caballito(g,320,815,1.05,rock),{sig:rock.toFixed(3),gy:y});
const EST=(x,y,z,s,rz=0)=>it('est',x,y,z,s,g=>{g.save();g.translate(320,430);g.lineJoin='round';for(const[r,c]of[[250,'#8d97ae'],[196,'#c9cfdf']]){g.beginPath();for(let i=0;i<10;i++){const a=i*.62832-1.5708,q=i%2?r*.48:r;g[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q);}g.closePath();g.fillStyle=c;g.fill();if(r===250){g.lineWidth=20;g.strokeStyle=INK;g.stroke();}}g.restore();},{rz});
const crank=(x,s,a,sh=0)=>[(HUB[0]+Math.sin(a)*CR-x)*400/s,765-(HUB[1]+Math.cos(a)*CR+sh)*400/s,.25];
const CX=HX+.18,CZ=.06; // who cranks stands here
const OLD=[['rnino',.8,7],['m20',1,17],['m30',1.04,27],['m50',1.06,47],['ramon',1.08,60]];
const bed=X=>X-1.05;
const inBed=(who,X,s,sc=K,dy=0)=>CC(sc,who,'bd_'+who,bed(X),-.13*sc+dy,-1.22,{bob:0,...s},null);
function kings(t,x,o={}){const d=o.dir||1,sp=o.sp||9;for(let i=0;i<3;i++)CAMEL(i,x-d*i*(o.gap||2.5),(o.z||0)-(i%2)*.5,{walk:o.stop?0:t*sp+i*1.3,dir:d,s:o.s,y:o.y,eye:o.eye,k:{eyes:'dot',mouth:'flat',brow:'up',...(o.k||{})}});}
function acts(t){ST={star:1,ang:0,hill:t>18.35?.5:0};
  if(t<1.82||t>=63.29){const e=t>=63.29,w=e?1:1;ST.hill=0; // cover
    const k={eyes:'wide',mouth:'O',brow:'up',lx:.35,ly:-.9,bob:0,tilt:.03};
    CAMEL(0,.13,0,{k,tilt:-.1});CAMEL(1,-1.0,-1.5,{k:{...k,eyes:'happy',mouth:'O',tilt:-.04}});CAMEL(2,1.15,-1.9,{k:{...k,mouth:'o'}});return stage(t);}
  if(t<2.98){const off=t>2.46;ST.star=off?Math.max(0,.9*(1-(t-2.46)/.16))+(inR(t,2.66,2.72)?.5:0):1+.35*(t>2.3?Math.sin(t*60):0);ST.shake=t>2.2?1:0;kings(t,lp(.9,1.9,(t-1.82)/1.16),{s:1.15,stop:off,k:{eyes:off?'huge':'happy',mouth:off?'O':'smile',ly:-.8,lx:-.2},eye:off?'x':0});return stage(t);}
  if(t<3.82){ST.star=0;const n=['shout','O','wavy'];for(const[i,x,z]of[[0,.13,0],[1,-1.15,-1.3],[2,1.3,-1.5]])CAMEL(i,x,z,{eye:'x',tilt:.1*Math.sin(t*9),k:{eyes:'huge',mouth:n[i],brow:'up',lx:Math.sin(t*9+i*2),ly:-.4,bob:0,sweat:1}});return stage(t);}
  if(t<4.99){ST.star=0;return stage(t);}
  if(t<7.01){ST.star=0;for(let i=0;i<3;i++){const a=t*1.7+i*2.094,x=Math.cos(a)*1.55,z=Math.sin(a)*1.5-.6;CAMEL(i,x,z,{dir:Math.sin(a)>0?-1:1,walk:t*11+i,s:1.05,eye:'x',k:{eyes:i===1?'squint':'wide',mouth:'wavy',brow:'skew',lx:Math.sin(t*8+i)}});}return stage(t);}
  if(t<8.33){ST.star=0;ST.sign=1;kings(t,lp(1.5,-1.0,(t-7.01)/1.32),{dir:-1,s:1.15,k:{eyes:'dot',mouth:'smirk',lx:.6},gap:1.9});return stage(t);}
  if(t<14.48||inR(t,16.54,18.14)||inR(t,19.59,20.02)){ // Tomi in bed, looking out of the window
    ST.bT=1;ST.star=t<10.64?0:t<11.74?.42*ss(t,10.7,11.2):t<18.2?.42+.1*Math.sin(t*13):.5;ST.shake=t>11.74&&t<18?1:0;
    const s=t<9.51?{eyes:'wide',mouth:'o',brow:'up',lx:.9,ly:-.1,aL:[-120,470],aR:[120,470]}:t<10.64?{eyes:'wet',mouth:'cry',brow:'sad',tear:1,lx:0,aL:[-120,470],aR:[120,470]}:t<12.87?{eyes:'wide',mouth:'smile',brow:'up',lx:.9,ly:-.2,aL:[-120,470],aR:[120,470]}:t<14.48?{eyes:'squint',mouth:'flat',brow:'skew',lx:.5,tilt:.05,aL:[96,336,.5],aR:[92,288,.3,'catalejo']}:{eyes:'huge',mouth:'O',brow:'up',lx:.3,ly:-.2,tilt:Math.sin(t*44)*.015,aL:[-150,380],aR:[150,380]};
    inBed('tomi',60,s);return stage(t);}
  if(t<19.59){ // through the spyglass, then the hill appears
    ST.star=.55+.12*Math.sin(t*13);ST.shake=t<16.5?.7:.4;ST.cloud=t<16.54?lp(-6.8,7.5,(t-14.6)/1.94):null;ST.hill=t<16.54?0:.001+ss(t,18.35,18.8);ST.tin=1;ST.halo=t<16.54?.45:.7;return stage(t);}
  if(t<20.83){ST.star=.5;const h=hop(t,20.02,20.5,[58.95,.5,-.2],[60.35,0,.75],.6),a=t<20.5;TO(a?h:[lp(60.35,62.4,(t-20.5)/.33),ry(t),.75],{eyes:'angry',mouth:'zip',brow:'angry',lx:.6,walk:t*22,lean:a?.1:.3,aL:[-160,a?330:440],aR:[160,a?330:440]},a?null:0);return stage(t);}
  if(t<21.63){ST.star=.45;return stage(t);} // the empty bed
  if(t<24.39){ST.bL=1;ST.star=.9;const k=ss(t,22.2,22.8);inBed('lu',240,{eyes:'shut',mouth:'smile',brow:'',tilt:.1+Math.sin(t*2)*.02},K,.02);CC(1.12,'gaspar','gs',240.95,0,.0,{beard:1,eyes:'happy',mouth:'smile',brow:'up',lx:-.5,aL:[lp(-60,-150,k),lp(430,560,k)],aR:[lp(60,118,k),lp(430,550,k)]},0);GIFT(lp(240.9,240.18,k),lp(.75,.02,k),.95,'#e2453c',.72);return stage(t);}
  if(t<25.14){ST.star=.35;ST.shake=1;ST.hill=.75;TO([lp(-.75,.75,(t-24.39)/.75),ry(t),0],{eyes:'angry',mouth:'zip',brow:'angry',lx:.4,ly:-.4,walk:t*24,lean:.3,aL:[-150,440],aR:[150,440]});return stage(t);}
  ST.hill=.4;
  if(t<32.56){const slow=t<30.53;ST.ang=slow?t*1.1+Math.sin(t*5)*.18:33.6+(t-30.53)*lp(2,9,ss(t,31.2,32.2));ST.star=slow?.16+.08*Math.sin(t*9):lp(.2,.95,ss(t,31.5,32.1));ST.shake=slow?.6:.2;
    const sh=t<28.65,a=crank(CX,1.08,ST.ang,.31);
    if(t>27.49)RA([CX,-.31,CZ],{kneel:1,eyes:t<28.65?'line':t<31.4?'sad':'happy',mouth:inR(t,30.53,32.4)?'talk':'wavy',brow:t<31.4?'sad':'up',sweat:t<31.4,lx:t<28.65?.4:t<30.5?-.5:t<31.4?-.7:0,ly:t<28.65?.6:0,lean:.1,tilt:.05,aR:a,aL:[-104,570]},null);
    if(t>29.59)TO([lp(118.55,118.95,ss(t,29.4,29.7)),0,.35],{eyes:t<30.53?'angry':t<31.7?'dot':'huge',mouth:t<30.45?'talk':t<31.7?'o':'O',brow:t<30.53?'angry':'up',lx:.7,ly:t>31.7?-.7:0,aL:[-112,560],aR:t<30.53?[200,400,.3]:[112,560]});
    return stage(t);}
  if(t<41.84){ST.day=0; // sixty years ago
    if(t<35.28){ST.nostar=1;ST.star=0;CC(.8,'rnino','rn',24.05,0,1.2,{eyes:'wet',mouth:t<34.1?'o':'cry',brow:'sad',lx:.7,ly:-.1,tear:t>34.3,aL:[-112,560],aR:t<34.3?[150,300+Math.sin(t*9)*26]:[112,560]},0);kings(t,lp(26.0,29.6,(t-32.56)/2.72),{s:.72,z:-.9,gap:1.35,k:{eyes:'wide',mouth:'wavy',brow:'skew'}});return stage(t);}
    if(t<36.97){ST.nostar=1;ST.star=0;ST.hill=.75;const x=lp(-.85,.9,(t-35.28)/1.69),y=ry(t);CC(.8,'rnino','rn',x,y,0,{eyes:'angry',mouth:'zip',brow:'angry',lx:.4,ly:-.4,walk:t*16,lean:.12,aL:[-130,20,.2],aR:[150,20,.2]},0);EST(x+.05,y+.88,-.06,1.25,Math.sin(t*12)*.05);return stage(t);}
    if(t<38.87){ST.ang=t*(t<38.2?5:10);ST.star=t<38.3?.05:lp(.2,1.25,ss(t,38.3,38.55));CC(.8,'rnino','rn',CX+.05,0,CZ,{eyes:t<38.3?'squint':'happy',mouth:t<38.3?'zip':'grin',brow:t<38.3?'angry':'up',ly:t<38.3?0:-.6,aR:crank(CX+.05,.8,ST.ang),aL:t<38.3?[-60,560]:[-150,300]},0);return stage(t);}
    const i=Math.min(4,Math.floor((t-38.87)/.53)),o=OLD[i];ST.ang=t*8;ST.star=1.05;CC(o[1],o[0],'ag'+i,CX,0,CZ,{eyes:t>41.0?'half':i>2?'dot':'happy',mouth:i<2?'smile':'flat',brow:i<3?'up':'sad',lx:.4,aR:crank(CX,o[1],ST.ang),aL:[-90,580],tilt:.03*i},0);return stage(t);}
  if(t<43.15){ST.star=.8;return stage(t);} // his bed, never used on this night
  if(t<44.45){ST.star=.35;ST.ang=t*1.5;RA([CX,0,CZ],{eyes:'sad',mouth:'smile',brow:'sad',lx:-.3,aR:crank(CX,1.08,ST.ang),aL:[-90,580]});TO([118.95,0,.35],{eyes:'wet',mouth:'o',brow:'sad',lx:.6});return stage(t);}
  if(t<46.89){const off=t>46.4,u=Math.min(t,46.3);ST.ang=6+(u-44.45)*2.2*(1-(u-44.45)/4)+Math.sin(u*26)*.06;ST.star=off?Math.max(0,.4*(1-(t-46.4)/.14)):.4+.14*Math.sin(t*21);ST.shake=1;const f=ss(t,46.1,46.4);
    RA([CX-.02,lp(0,-.31,f),CZ],{kneel:f>.4?1:0,eyes:f>.4?'shut':'squint',mouth:f>.4?'wavy':'zip',brow:'sad',red:.5*(1-f),sweat:1,lean:lp(.15,-.1,f),tilt:Math.sin(t*46)*.014+f*.12,aR:f<.5?crank(CX,1.08,ST.ang):[118,585],aL:f<.5?[(HUB[0]-CX)*400/1.08-80,470,.2]:[-118,585]},f>.4?null:0);if(t<46.2||1)TO([118.75,0,-.1],{eyes:'huge',mouth:off?'O':'o',brow:'up',lx:.6,ly:off?-.8:0,aL:off?[-150,360]:[-112,560],aR:off?[150,360]:[112,560]});return stage(t);}
  if(t<47.95){ST.star=0;ST.nostar=0;kings(t,lp(.6,-1.6,(t-46.89)/1.06),{dir:-1,s:1.0,gap:1.7,k:{eyes:'sad',mouth:'frown',brow:'sad'}});return stage(t);}
  if(t<50.08){ST.star=0;ST.ang=8.1;const b=t>49.35;RA([CX,-.31,CZ],{kneel:1,eyes:'shut',mouth:'wavy',brow:'sad',tilt:.12,aR:[118,585],aL:[-118,585]},null);TO([118.95,0,.3],{eyes:b?'sad':'wide',mouth:b?'frown':'o',brow:b?'sad':'up',lx:b?.9:-.9,ly:b?.2:.5});return stage(t);}
  if(t<54.16){const go=t>51.0,b=t>52.06;ST.ang=8.1+(go?Math.pow(Math.max(0,t-51.0),1.7)*7:0);ST.star=b?lp(.6,1.6,back(cl((t-52.06)/.5))):.5*ss(t,51.3,52.0);ST.hill=b?.7:.4;
    if(t<53.24){if(t<51.0){RA([119.2,0,-.1],{eyes:'wide',mouth:'o',brow:'up',lx:.5,aL:[-112,560],aR:[112,560]});TO([CX+.02,0,.1],{eyes:'happy',mouth:'talk',brow:'up',lx:-.6,aL:[-190,420,.3],aR:crank(CX+.02,K,ST.ang)});}
      else{TO([CX+.02,0,CZ],{eyes:b?'happy':'angry',mouth:b?'grin':'zip',brow:b?'up':'angry',lx:.2,ly:b?-.4:0,lean:.1,aR:crank(CX+.02,K,ST.ang),aL:[-90,560]});RA([118.95,0,-.35],{eyes:b?'wet':'wide',mouth:b?'smile':'o',brow:'up',lx:.5,ly:b?-.7:0,aL:b?[-60,430]:[-112,560],aR:b?[60,430]:[112,560]});}}
    else kings(t,lp(-1.6,.5,(t-53.24)/.92),{s:1.1,sp:14,gap:1.8,k:{eyes:'happy',mouth:'grin',brow:'up',ly:-.6}});return stage(t);}
  ST.day=1;ST.star=0;ST.hill=1;
  if(t<55.94){TO([60.55,0,.7],{eyes:t<55.1?'half':'dot',mouth:t<55.1?'flat':'smile',brow:t<55.1?'skew':'up',ly:t<55.1?.7:0,lx:-.5,tilt:.05,aL:t<55.1?[-112,560]:[-112,560],aR:t<55.1?[172,300,.5]:[112,560]});return stage(t);}
  if(t<60.11){const c=t>57.0;ST.bR=1;const w=t>56.6;
    inBed('ramon',180,{eyes:!w?'shut':c?'wet':'huge',mouth:!w?'smile':c?'smile':'O',brow:w?'up':'',lx:w?.8:0,ly:w?.3:0,tear:t>57.9,tilt:w?0:.1,aL:w?[-120,455]:undefined,aR:w?[120,455]:undefined},1.08,-.04);HORSE(180.72,.02,.5,.95,Math.sin(t*3)*.05);return stage(t);}
  { // sunrise on the hill, both
    const j=Math.abs(Math.sin(t*7))*.06;TO([CX-.1,j,CZ],{eyes:'happy',mouth:'grin',brow:'up',blush:1,lx:-.3,aL:[-190,330+Math.sin(t*7)*20],aR:[150,300+Math.sin(t*7+1)*20]});RA([118.9,0,-.05],{eyes:'happy',mouth:'smile',brow:'up',lx:.5,aL:[-112,560],aR:[190,360,.3]});HORSE(119.55,0,.95,.62,Math.sin(t*4)*.07);return stage(t);}
}
function stage(t){stepCerro(PL,t,ST);}
// ---------- camera
const SH=[
 {t:-1,p:[0,2.25,3.9],l:[0,3.05,0],p2:[0,2.25,3.75]},
 {t:1.82,cut:1,p:[.1,1.1,8.4],l:[.1,3.3,0],p2:[.1,1.0,8.0],l2:[.1,3.4,0],f:44,sh:2.46},
 {t:2.98,cut:1,p:[0,2.3,5.4],l:[0,2.35,0],p2:[0,2.3,4.9]},
 {t:3.82,cut:1,p:[24.8,7.5,17],l:[24.8,2.9,-3],p2:[24.8,5.6,14.5],l2:[24.8,2.6,-3],f:44},
 {t:4.99,cut:1,p:[0,3.6,8.6],l:[0,1.2,-.6],p2:[0,3.0,7.8],l2:[0,1.2,-.6],f:42},
 {t:7.01,cut:1,p:[-.9,1.5,8.2],l:[-.9,1.6,-.5],p2:[-1.1,1.5,7.7],l2:[-1.1,1.6,-.5],f:40},
 {t:8.33,cut:1,p:[59.8,1.7,6.2],l:[59.8,1.5,-1],p2:[59.8,1.65,5.6],l2:[59.8,1.5,-1],f:46},
 {t:9.51,cut:1,p:[58.95,1.25,2.6],l:[58.95,1.22,-1.2],p2:[58.95,1.22,2.1]},
 {t:10.64,cut:1,p:[60.1,1.6,4.4],l:[60.1,1.6,-1.4],p2:[60.6,1.7,2.9],l2:[60.7,1.75,-1.6],f:40},
 {t:11.74,cut:1,p:[61.05,1.9,.9],l:[61.35,2.02,-1.7],p2:[61.05,1.92,.2],l2:[61.3,2.05,-1.7]},
 {t:12.87,cut:1,p:[59.05,1.25,2.7],l:[59.08,1.2,-1.2],p2:[59.05,1.25,2.2]},
 {t:14.48,cut:1,p:[0,2,6],l:[0,15.05,-40],p2:[0,2,6],l2:[0,15.15,-40],f:12,f2:11},
 {t:16.54,cut:1,p:[58.95,1.2,2.5],l:[58.95,1.18,-1.2],p2:[58.95,1.18,1.9],sh:16.6},
 {t:18.14,cut:1,p:[0,2,6],l:[0,15.0,-40],p2:[0,2,6],l2:[0,8.6,-40],f:12,f2:34,hold:19.05},
 {t:19.59,cut:1,p:[59.6,1.6,6.2],l:[59.6,1.3,-.5],p2:[60.0,1.5,5.6],l2:[60.0,1.2,-.3],f:42},
 {t:20.83,cut:1,p:[59.0,1.9,3.3],l:[58.95,.85,-.8],p2:[59.0,1.75,2.7],l2:[58.95,.85,-.8]},
 {t:21.63,cut:1,p:[239.95,1.6,6.6],l:[239.95,1.3,-.6],p2:[239.95,1.55,6.1],l2:[239.95,1.25,-.6],f:45},
 {t:23.35,cut:1,p:[239.0,1.3,2.8],l:[238.98,1.1,-1.2],p2:[238.98,1.25,2.2],l2:[238.96,1.1,-1.2]},
 {t:24.39,cut:1,p:[0,1.0,5.2],l:[0,2.6,-2],p2:[0,1.0,4.8],l2:[0,2.8,-2],f:44},
 {t:25.14,cut:1,p:[119.7,1.0,7.4],l:[120,4.0,-1.4],p2:[119.9,1.1,6.4],l2:[120,3.7,-1.4],f:42},
 {t:26.68,cut:1,p:[120.95,1.3,3.0],l:[120.95,1.1,-.3],p2:[120.95,1.25,2.5]},
 {t:27.49,cut:1,p:[120.2,1.2,5.4],l:[120.2,1.2,-.3],p2:[120.25,1.15,4.7],l2:[120.25,1.1,-.3]},
 {t:28.65,cut:1,p:[120.2,1.2,3.0],l:[120.22,1.2,0],p2:[120.2,1.2,2.5],sh:28.7},
 {t:29.59,cut:1,p:[119.6,1.4,5.4],l:[119.62,1.25,0],p2:[119.62,1.35,4.9]},
 {t:30.53,cut:1,p:[120.3,1.3,3.7],l:[120.3,1.2,0],p2:[120.35,1.3,3.3]},
 {t:31.62,cut:1,p:[119.75,1.0,7.6],l:[119.85,2.5,-.6],p2:[119.8,1.0,7.9],l2:[119.85,2.7,-.6],f:42},
 {t:32.56,cut:1,p:[24.6,1.3,6.6],l:[24.6,1.35,0],p2:[24.4,1.25,5.9],l2:[24.4,1.25,0],f:40},
 {t:35.28,cut:1,p:[0,1.0,5.6],l:[0,2.5,-2],p2:[0,1.0,5.2],l2:[0,2.6,-2],f:44},
 {t:36.97,cut:1,p:[120.1,1.2,5.0],l:[120.3,1.5,-.4],p2:[120.05,1.0,7.6],l2:[120.1,2.7,-.8],f:42,sh:38.35},
 {t:38.87,cut:1,p:[120.3,1.35,4.5],l:[120.32,1.35,0],p2:[120.3,1.35,3.9]},
 {t:41.84,cut:1,p:[179.6,1.8,4.8],l:[179.5,1.2,-.8],p2:[179.2,1.7,3.6],l2:[179.1,1.05,-.8],f:40},
 {t:43.15,cut:1,p:[119.62,1.4,4.9],l:[119.62,1.3,0],p2:[119.62,1.4,4.5]},
 {t:44.45,cut:1,p:[120.4,1.35,3.4],l:[120.4,1.3,0],p2:[120.4,1.3,2.9]},
 {t:46.1,cut:1,p:[119.8,1.0,7.6],l:[119.85,2.6,-.6],p2:[119.8,1.0,7.2],l2:[119.85,2.5,-.6],f:42,sh:46.42},
 {t:46.89,cut:1,p:[-.3,1.6,8.0],l:[-.3,2.0,-1],p2:[-.7,1.6,7.6],l2:[-.7,2.0,-1],f:42},
 {t:47.95,cut:1,p:[118.0,3.5,-5.6],l:[118.2,-9.5,-20],p2:[119.6,-3.5,-8.6],l2:[120.6,-11.4,-17],f:46},
 {t:49.0,cut:1,p:[118.95,1.3,3.1],l:[118.95,1.2,.3],p2:[118.98,1.3,2.8]},
 {t:49.6,cut:1,p:[119.62,1.4,5.2],l:[119.62,1.15,0],p2:[119.65,1.35,4.8]},
 {t:50.08,cut:1,p:[119.72,1.4,5.0],l:[119.72,1.2,0],p2:[119.75,1.35,4.6]},
 {t:51.0,cut:1,p:[120.5,1.3,3.7],l:[120.5,1.2,0],p2:[120.5,1.25,3.2]},
 {t:52.06,cut:1,p:[119.8,1.0,6.4],l:[119.85,2.3,-.6],p2:[119.8,.9,8.6],l2:[119.85,3.1,-.6],f:42,sh:52.1},
 {t:53.24,cut:1,p:[-.2,1.0,8.6],l:[-.2,3.2,0],p2:[0,1.0,8.2],l2:[0,3.3,0],f:44},
 {t:54.16,cut:1,p:[59.95,1.5,5.4],l:[59.95,1.2,0],p2:[60.05,1.45,4.9],l2:[60.05,1.2,0],f:42},
 {t:55.1,cut:1,p:[60.55,1.4,3.8],l:[60.55,1.25,.7],p2:[60.55,1.4,3.5]},
 {t:55.94,cut:1,p:[179.98,1.7,6.7],l:[179.98,1.2,-.5],p2:[179.98,1.6,6.2],l2:[179.98,1.1,-.5],f:44},
 {t:57.08,cut:1,p:[180.8,.98,4.3],l:[180.8,.62,.5],p2:[180.8,.92,3.8]},
 {t:58.2,cut:1,p:[178.95,1.3,2.7],l:[178.95,1.15,-1.2],p2:[178.95,1.28,2.2]},
 {t:59.66,cut:1,p:[179.98,1.6,6.2],l:[179.98,1.1,-.5],p2:[179.98,1.6,5.9],f:44},
 {t:60.11,cut:1,p:[119.62,1.5,8.2],l:[119.62,2.35,-.6],p2:[119.62,1.5,7.7],l2:[119.62,2.3,-.6],f:42},
 {t:63.29,cut:1,p:[0,1.9,7.4],l:[0,3.0,0],p2:[0,1.9,7.2]},
 {t:63.5,p:[0,2.25,3.9],l:[0,3.05,0],d:.85},
];
