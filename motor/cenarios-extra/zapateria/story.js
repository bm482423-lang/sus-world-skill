let SC=1;const END=DUR;
const inR=(t,a,b)=>t>=a&&t<b;
const CC=(sc,...a)=>{SC=sc;C(...a);SC=1;};
const K=.94,SOCK='#8fd3ff';
const remap=t=>t;
let ST;
// ---------- shoes: one texture per kind, one small plane per shoe
const zpool=new Map(),ZT={},zgeo=new T.PlaneGeometry(.9,.75);zgeo.translate(0,.28,0);
const ztex=k=>{if(!ZT[k]){const c=document.createElement('canvas');c.width=720;c.height=600;const x=c.getContext('2d');x.scale(2,2);zapato2d(x,k);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.minFilter=T.LinearMipmapLinearFilter;ZT[k]=t;}return ZT[k];};
function Z(id,k,x,y,z,o={}){let b=zpool.get(id);if(!b){const m=new T.Mesh(zgeo,new T.MeshBasicMaterial({transparent:true,alphaTest:.05,toneMapped:false,side:T.DoubleSide}));m.castShadow=true;m.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,alphaTest:.5});const h=new T.Mesh(new T.CircleGeometry(.3,20),new T.MeshBasicMaterial({color:'#1c1838',transparent:true,opacity:.3,depthWrite:false}));h.rotation.x=-Math.PI/2;scene.add(m,h);b={m,h};zpool.set(id,b);}
  b.used=1;const s=o.s||.62,m=b.m;m.visible=true;m.material.map=m.customDepthMaterial.map=ztex(k);m.position.set(x,y,z);m.rotation.set(0,Math.atan2(cam.position.x-x,cam.position.z-z),0);m.rotateZ(o.rz||0);const q=o.sq||0;m.scale.set(s*(o.dir===-1?-1:1)*(1+q*.5),s*(1-q),s);
  b.h.visible=o.gy!==undefined;if(o.gy!==undefined){const k=s/.62/(1+Math.max(0,y-o.gy)*1.2);b.h.position.set(x,o.gy+.05,z-.02);b.h.scale.set(k,k*.45,1);}}
// a pair walking on its own; st = stride (0 = marching in place)
function MP(id,k,x,y,z,t,o={}){const d=o.dir||1,s=o.s||.62,st=o.st??.3,sp=o.sp||2.4,h=o.h||0;for(const q of[0,1]){const u=((t*sp+q*.5+h)%1+1)%1,w=u<.5,v=w?u*2:(u-.5)*2,off=w?lp(-.5,.5,v*v*(3-2*v)):lp(.5,-.5,v),l=w?Math.sin(v*Math.PI):0;
  Z(id+q,k,x+d*off*st*s/.62+(o.gap||0)*(q-.5),y+l*.17*s/.62,z+(q?.0:-.17*s/.62),{s,dir:d,rz:d*(w?lp(-.42,.32,v)*Math.sin(v*Math.PI):0),gy:o.gy===null?undefined:o.gy??y,sq:w?0:.07*Math.sin(v*Math.PI)});}}
// a pair at rest
const RP=(id,k,x,y,z,o={})=>{const s=o.s||.62;for(const q of[0,1])Z(id+q,k,x+(q-.5)*.34*s/.62,y+(o.h||0),z+(q?.06:-.06),{s,rz:o.rz||0,gy:o.gy===null?undefined:o.gy??y,sq:o.sq||0,dir:o.dir});};
const TY=['nachoP','g1P','luP','g2P','g3P','g4P','g5P','g6P','g1P','g3P','nachoP','g2P','g5P','g4P'];
const parade=(t,x0,sp,n=12,o={})=>{for(let i=0;i<n;i++)MP('pa'+i,TY[i],x0+sp*t-(i%7)*.92-(i>6?.45:0),0,(o.z||1.0)+(i>6?.85:0)+Math.sin(i*2.1)*.12,t,{h:i*.37,st:.36,sp:2.7});};
const box2=(id,x,y,z,a,b,s=1)=>put('it_'+id,x,y,z,g=>{g.clearRect(0,0,CW,CH);g.save();g.translate(320,825-100*s*1.6);g.scale(s*1.6,s*1.6);g.translate(0,12);regalo2d(g,a,b);g.restore();},a+s,{gy:y});
const TO=(p,s,gy=0,key='to')=>CC(K,'tomi',key,...p,{shoe:SOCK,...s},gy);
const NA=(p,s,gy=0,key='na')=>CC(.96,'nacho',key,...p,{shoe:'#ffb3c0',...s},gy);
const LU=(p,s,gy=0)=>CC(.92,'lu','lu',...p,{shoe:'#c8f0a0',...s},gy);
const MA=(p,s,gy=0)=>CC(.94,'mateo','ma',...p,s,gy);
const CH_=(p,s,gy=0)=>CC(1.06,'chema','ch',...p,s,gy);
const run=t=>({walk:t*24,bob:-Math.abs(Math.sin(t*12))*14});
const ry=t=>Math.abs(Math.sin(t*12))*.1;
const UP={aL:[-150,310],aR:[150,310]};
const IN=.36,ZI=-1.7,SY=1.01,SZ=-.5; // standing inside a window; top of the sill
const kidsIn=(t,o={})=>{const L=[['tomi',TO],['nacho',NA],['lu',LU]];L.forEach(([w,f],i)=>{if(o.no===i)return;f([WX[i],IN,ZI],{eyes:'huge',mouth:i%2?'O':'shout',brow:'up',lx:.6,ly:.5,...UP,...o.s},null);});};
const SHOUT={eyes:'angry',mouth:'shout',brow:'angry'};
// the pile on don Chema's sill: [x,y] per shoe
const PILE=[];{for(const[r,n]of[[0,6],[1,5],[2,4],[3,3]])for(let i=0;i<n;i++)PILE.push([(i-(n-1)/2)*.37,r*.27]);}
const pile=(t,t0,from=0)=>{for(let i=from;i<PILE.length;i++){const a=t0+(i-from)*.055,k=cl((t-a)/.42),[X,Y]=PILE[i],x0=CX+((i*1.37)%5-2.5)*.85,z0=1.0+((i*.73)%1)*1.1;const x=lp(x0,CX+X,k),y=lp(0,SY+Y,k)+Math.sin(k*Math.PI)*.75,z=lp(z0,SZ+(3-Math.round(Y/.27))*.05,k);
  Z('pi'+i,TY[(i*5)%14],x,k<=0?Math.abs(Math.sin(t*9+i))*.09:y,z,{s:.62,rz:k>0&&k<1?-k*6.283:0,gy:k<=0?0:undefined,dir:i%2?1:-1,sq:k>=1?.12*Math.max(0,1-(t-a-.42)*6):0});}};
const front=(t,j=1)=>{for(let i=0;i<14;i++)RP('fr'+i,TY[i],CX+((i%7)-3)*.78+(i>6?.3:0),0,i>6?1.75:.95,{h:j*Math.max(0,Math.sin(t*8+i*1.3))*.07,dir:i%7>3?-1:1});};
const asleep={sit:1,bare:1,eyes:'shut',mouth:'o',brow:'',tilt:.24,hy:26,bob:0};
const CHS=[69.25,.27,-.55];
function acts(t){ST={sky:'n'};
  if(t<1.97||t>=63.11){ // the cover
    const e=t>=63.11,wk=e?t>63.85:1,x=e?.02:lp(.02,.7,ss(t,.75,1.95));
    if(wk)MP('tz','tomiP',x,SY,SZ+.08,e?0:t,{s:.84,st:.34,gap:.42,sp:2.2,gy:SY-.02});else RP('tz','tomiP',x,SY,SZ+.08,{s:.84,gy:SY-.02});
    TO([.1,IN+.02,ZI+.15],{eyes:wk?'huge':'happy',mouth:wk?'O':'smile',brow:'up',lx:wk?-.1+ss(t,.8,1.9)*(e?0:.8):0,ly:.75,bob:0,tilt:wk&&!e?Math.sin(t*44)*.012*ss(t,.02,.2):0,aL:wk?[-165,330]:[-112,560],aR:wk?[165,330]:[112,560]},null);
    return stage(t);}
  if(t<3.34){const l=t>2.7;TO([-.2,l?0:Math.max(0,Math.sin((t-1.97)*9))*.08,.7],{eyes:l?'huge':'wide',mouth:l?'O':'o',brow:'up',lx:l?0:.7,ly:1,hy:l?16:0,tilt:l?Math.sin(t*46)*.012:.05,aL:l?[-150,470]:[-150,380],aR:l?[150,470]:[150,380]});
    MP('tz','tomiP',lp(.75,3.0,(t-1.97)/1.37),0,.35,t,{st:.4,sp:2.8});return stage(t);}
  if(t<4.15){const x=lp(3.0,5.4,(t-3.34)/.81);MP('tz','tomiP',x,0,1.3,t,{st:.42,sp:3,s:.7});TO([x-1.25,ry(t),.35],{...SHOUT,brow:'up',eyes:'wide',lx:.7,...run(t),lean:.25,aL:[-60,430],aR:[165,400]});return stage(t);}
  if(t<5.28){ST.star=[7.6,10.6,-14];NA([WX[1],IN,ZI],{eyes:'happy',mouth:'grin',brow:'up',lx:.3,ly:-.6},null);RP('nz','nacho',WX[1],SY,SZ);TO([3.6,0,2.6],{eyes:'wide',mouth:'o',brow:'up',lx:.6,ly:-1,tilt:.06,aL:[-118,540],aR:[190,230,.2]});return stage(t);}
  if(t<8.97){ST.sky='d'; // that afternoon
    if(t<7.44){const n=t<5.28;const put_=ss(t,5.45,5.95);
      TO([WX[0],IN,ZI+.1],{eyes:'happy',mouth:n?'grin':'smile',brow:'up',ly:n?0:.6,aL:n?[-150,300+Math.sin(t*8)*20]:[lp(-90,-70,put_),lp(360,500,put_),.4],aR:n?[112,560]:[lp(90,70,put_),lp(360,500,put_),.4]},null);
      RP('tz','tomiH',WX[0]+.05,SY+(n?0:lp(.5,0,back(put_))),SZ+.1,{s:n?.62:.9,gy:SY-.02});
      if(n){NA([WX[1],IN,ZI],{eyes:'happy',mouth:'grin',brow:'up',aL:[-150,300+Math.sin(t*8)*20]},null);LU([WX[2],IN,ZI],{eyes:'happy',mouth:'smile',brow:'up',aR:[150,300+Math.sin(t*8)*20]},null);RP('nz','nacho',WX[1],SY,SZ);RP('lz','lu',WX[2],SY,SZ);}}
    else CC(.92,'x3','x3w',17.6,IN,ZI+.1,{eyes:'sad',mouth:'frown',brow:'sad',ly:.8,aL:[-80,500],aR:[80,500]},null);
    return stage(t);}
  if(t<10.92){const i=t<10.21?1:2,a=i===1?9.0:10.24,f=i===1?NA:LU,x=WX[i],k=cl((t-a-.12)/.45);
    f([x,IN,ZI+.1],{eyes:'huge',mouth:i===1?'O':'shout',brow:'up',lx:.6,ly:.8,...UP,tilt:Math.sin(t*44)*.012},null);
    const ty=i===1?'nachoP':'luP';if(k<1){const p=hop(t,a+.12,a+.57,[x-.1,SY,SZ+.05],[x+.85,0,1.0],.35);RP('nz',ty,p[0],p[1],p[2],{s:.8,rz:-Math.sin(k*3.14)*.4,gy:null});}else MP('nz',ty,x+.85+(t-a-.57)*1.6,0,1.0,t,{s:.8,st:.4,sp:2.8});return stage(t);}
  if(t<12.29){kidsIn(t);parade(t-10.92,6.6,2.1,14,{z:1.1});return stage(t);}
  if(t<14.26){const s=t>13.2;MA([WX[3],IN,ZI+.1],{eyes:s?'half':'wide',mouth:s?'smirk':'o',brow:s?'skew':'up',lx:s?0:-.5,ly:.7,aL:s?[-170,400,.6]:[-112,540],aR:s?[170,400,.6]:[112,540]},null);RP('mz','mateo',WX[3],SY,SZ+.08,{s:.9,gy:SY-.02});parade(t-12.29,9.6,2.6,7,{z:1.0});return stage(t);}
  if(t<15.53){const u=t-14.26,x=2.2+u*2.3;MP('tz','tomiP',x+1.6,0,.95,t,{st:.4,sp:2.9,s:.7});const j=cl((t-14.75)/.4);
    if(t<14.75)TO([x-.1,ry(t),.8],{...SHOUT,lx:.8,...run(t),lean:.35,aL:[60,420],aR:[190,400]});else TO([lp(x-.1,x-.45,j),Math.sin(j*Math.PI)*.6+.12*j,.85],{...SHOUT,mouth:j<1?'shout':'grin',eyes:j<1?'angry':'happy',lx:.3,rz:-1.42*j,aL:[-50,-10,.1],aR:[40,-20,.1]},0);return stage(t);}
  if(t<16.92){const u=t-15.53,x=5.2+u*6.2,w=Math.sin(t*19);MP('tz','tomiP',x+1.5,.02,.95,t,{st:.5,sp:4.4,s:.72});TO([x-.42,.22+Math.abs(w)*.14,.9],{eyes:'huge',mouth:'shout',brow:'up',lx:0,ly:-.4,rz:-1.42+w*.07,walk:t*30,aL:[-50,-12,.1],aR:[40,-22,.1]},0);
    parade(u,10.4,5.4,6,{z:1.7});return stage(t);}
  if(t<17.84){parade(t-16.92,37.4,3.4,14,{z:1.0});TO([lp(34.6,36.9,(t-16.92)/.92),.24,.4],{eyes:'huge',mouth:'O',brow:'up',rz:-1.42,walk:t*30,aL:[-50,-12,.1],aR:[40,-22,.1]},0);return stage(t);}
  if(t<19.32){front(t,1-ss(t,18.3,18.8));TO([CX-1.3,0,.1],{eyes:'wide',mouth:'o',brow:'skew',lx:.7,aR:[170,440,.3]});return stage(t);}
  if(t<20.84){return stage(t);}
  if(t<22.03){return stage(t);}
  if(inR(t,22.03,23.77)||inR(t,36.72,37.67)){ST.sky='m';ST.day=1;ST.door=.9;const q=Math.sin(t*16);CH_([CX+.95,Math.abs(q)*.03,.9],{...SHOUT,big:1,red:.25,tilt:Math.sin(t*30)*.02,aR:[175,280+q*26,.4,'martillo'],aL:[-160,430]});
    if(t<23.77){const k=ss(t,22.4,23.77);[['x1',-1.1],['x5',-1.9]].forEach(([w,d],i)=>CC(.8,w,'hu'+i,CX+d-k*1.6,ry(t+i),1.3+i*.4,{eyes:'wide',mouth:'shout',brow:'up',lx:.4,...run(t+i),lean:-.3,...UP},0));}return stage(t);}
  if(t<24.72){front(t,0);TO([CX-.9,0,2.3],{...SHOUT,lx:.4,tilt:Math.sin(t*40)*.012,aL:[-118,520],aR:[205,300,.2]});NA([CX+.1,0,2.0],{eyes:'wide',mouth:'O',brow:'up',lx:.2,aL:[-60,400],aR:[60,400]});LU([CX+1.0,0,2.25],{eyes:'wide',mouth:'wavy',brow:'sad',lx:.2,aL:[-50,330],aR:[50,330]});return stage(t);}
  if(t<25.77){ST.door=ss(t,24.95,25.55);TO([CX+1.45,0,.55],{eyes:'wide',mouth:'zip',brow:'skew',lx:.7,aR:[180,470,.2],aL:[-118,550]});NA([CX+.5,0,.95],{eyes:'wide',mouth:'wavy',brow:'sad',lx:.7});return stage(t);}
  if(t<27.78){ST.in=1;const b=Math.sin(t*3.2);CH_(CHS,{...asleep,hy:26+b*6,sq:b*.012,aL:[-70,560,.4],aR:[128,540,.4,'aguja']},.02);return stage(t);}
  if(t<33.61){ST.in=1;CH_(CHS,{...asleep,aL:[-70,560,.4],aR:[128,540,.4,'aguja']},.02);TO([70.75,0,.95],{eyes:t<28.7?'dot':'wide',mouth:'o',brow:'up',lx:.4,ly:.9,aL:[-118,550],aR:[96,440,.4,'zap:tomiP:.62']});return stage(t);}
  if(t<36.72){ST.in=1;Z('cz0','corte',71.05,.98,-.4,{s:.62});Z('cz1','corte',71.56,.98,-.33,{s:.62,dir:-1});return stage(t);}
  if(t<39.67){ST.in=1;CH_(CHS,{sit:1,bare:1,eyes:'dot',mouth:'smile',brow:'sad',lx:.3,ly:.8,aL:[-40,470,.4,'zap:rojo:.6'],aR:[lp(130,96,Math.abs(Math.sin(t*4.5))),440,.4,'tijeras']},.02);return stage(t);}
  if(t<41.52){TO([WX[0],IN,ZI-.2],{eyes:'shut',mouth:'o',tilt:.16,bob:Math.sin(t*3)*4},null);const q=Math.sin(t*9);RP('tz','tomiP',WX[0]-.1,SY,SZ+.05,{s:.72,gy:SY-.02});CH_([1.05,0,.25],{bare:1,eyes:'happy',mouth:'smile',brow:'up',lx:-.6,ly:.2,aL:[-190+q*16,390-Math.abs(q)*50,.4,'aguja'],aR:[112,560]});return stage(t);}
  if(t<44.55){ST.lleno=1;if(t<42.97)pile(t,99);else pile(t,42.97);TO([CX-1.4,0,.35],{eyes:t<43?'dot':'huge',mouth:t<43?'flat':'O',brow:'up',lx:.8,ly:0,aL:t<43?[-118,550]:[-150,330],aR:t<43?[118,550]:[150,330]});return stage(t);}
  if(t<45.93){ST.star=[42.4,14.3,-30];put('it_rey',40.6+(t-44.55)*.7,6.4,-20,g=>{g.clearRect(0,0,CW,CH);g.save();g.translate(0,520);reyes2d(g,t);g.restore();},t.toFixed(2),{s:4.2,cast:false});return stage(t);}
  ST.lleno=1;
  if(t<50.94){pile(t,0,0);const put_=ss(t,49.05,49.4);
    if(t<48.3)TO([CX-.75,0,1.6],{eyes:'sad',mouth:t<47.3?'flat':'frown',brow:'sad',lx:.2,ly:.9,aL:[-52,450,.4,'zap:tomiP:.6:1'],aR:[52,450,.4,'zap:tomiP:.6']});
    else if(t<49.05)TO([CX-.75,0,1.6],{eyes:'wet',mouth:'zip',brow:'sad',ly:.6,aL:[-52,430,.4,'zap:tomiP:.6:1'],aR:[52,430,.4,'zap:tomiP:.6']});
    else if(t<49.84){const p=hop(t,49.1,49.5,[CX-.6,1.2,1.2],[CX,SY+1.08,SZ+.1],.45);RP('tz','tomiP',...p,{s:.68,gy:null,sq:t>49.5?.15*Math.max(0,1-(t-49.5)*6):0});TO([CX-1.0,0,1.1],{eyes:'happy',mouth:'smile',brow:'sad',lx:.6,ly:-.7,aL:[-118,550],aR:[190,250,.2]});}
    else{RP('tz','tomiP',CX,SY+1.08,SZ+.1,{s:.68,gy:null});const j=i=>Math.abs(Math.sin(t*8+i))*.16,H={eyes:'happy',mouth:'grin',brow:'up'};TO([CX-.55,j(0),1.9],{...H,...UP});NA([CX+.45,j(1),1.8],{...H,...UP});LU([CX+1.35,j(2),1.6],{...H,...UP});CC(.88,'x1','c1',CX-1.5,j(3),1.6,{...H,...UP,shoe:'#ffd98a'},0);CC(.88,'x5','c2',CX+2.0,j(4),1.0,{...H,...UP,shoe:'#ffd98a'},0);}
    return stage(t);}
  ST.sky='m';ST.day=1;
  if(t<52.65){ST.in=1;const w=t>52.0;CH_(CHS,w?{sit:1,bare:1,eyes:'huge',mouth:'O',brow:'up',lx:.7,ly:-.2,sq:-.05*Math.max(0,Math.sin((t-52)*9))*(t<52.4),aL:[-150,430],aR:[150,430]}:{...asleep,aL:[-70,560,.4],aR:[128,540,.4,'aguja']},.02);return stage(t);}
  if(t<54.49){ST.gifts=1;ST.door=1;const k=ss(t,52.7,53.0);CH_([CX+2.35,Math.max(0,Math.sin((t-53)*8))*.1*(t>53?1:0),1.5],{bare:1,eyes:'huge',mouth:'O',brow:'up',lx:-.8,ly:-.1,tilt:Math.sin(t*40)*.01,aL:[-170,300],aR:[170,300]});return stage(t);}
  ST.lleno=1;ST.door=1;
  if(t<55.55){const g=ss(t,54.6,55.0),H={eyes:'happy',mouth:'grin',brow:'up'};CH_([CX,0,1.3],{bare:1,eyes:'happy',mouth:'smile',brow:'up',lx:.5,aR:[lp(120,190,g),lp(430,410,g),.3,'caja'],aL:[-112,560]});LU([CX+1.15,Math.abs(Math.sin(t*7))*.06,1.5],{...H,lx:-.5,aL:[-150,380],aR:[150,320]});NA([CX-1.15,Math.abs(Math.sin(t*7+1))*.06,1.5],{...H,aL:[-60,460,.4],aR:[60,440,.4,'caja']});return stage(t);}
  if(t<59.6){const o=t>58.15,j=t>58.85;if(t<57.3){box2('caja1',CX-.15,0,1.75,'#2c7be5','#ffd23e',1.25);RP('tz','tomiP',CX-.15,.72,1.8,{s:.8,gy:null,h:Math.max(0,Math.sin((t-56.5)*8))*.05*(t>56.5&&t<57)});CH_([CX+.95,0,1.0],{bare:1,eyes:'dot',mouth:'o',brow:'up',lx:-.6,ly:.8,aL:[-150,420],aR:[112,560]});TO([CX-1.2,0,1.0],{eyes:'happy',mouth:'smile',brow:'up',lx:.6,aR:[150,440]});}
    else{CH_([CX+.45,j?Math.abs(Math.sin(t*7))*.04:0,1.4],{bare:1,eyes:o?'wet':'wide',mouth:j?'grin':o?'O':'o',brow:o?'sad':'up',tear:j,blush:j,ly:.6,...(o?{aL:[-70,400,.4,'zap:rojo:.8:1'],aR:[70,400,.4,'zap:rojo:.8']}:{aL:[-60,500,.4],aR:[0,470,.4,'caja']})});TO([CX-.75,0,1.0],{eyes:o?'happy':'dot',mouth:o?'grin':'smile',brow:'up',lx:.6,aL:[-118,550],aR:[118,550]});}
    return stage(t);}
  { const j=i=>Math.abs(Math.sin(t*7+i))*.07,H={eyes:'happy',mouth:'grin',brow:'up'};CH_([CX+.42,j(0),1.4],{...H,big:1,blush:1,lx:-.4,tilt:-.05,aL:[-170,470,.2],aR:[150,320+Math.sin(t*7)*20]});TO([CX-.6,j(1)*.6,1.5],{shoe:'#2c7be5',...H,blush:1,lx:.4,tilt:.06,aL:[-150,330+Math.sin(t*7)*20],aR:[128,500]});NA([CX-1.35,j(2),.6],{shoe:'#ffd23e',...H,...UP});LU([CX+1.4,j(3),.7],{shoe:'#ff8ac0',...H,...UP});return stage(t);}
}
function stage(t){stepZap(PL,t,ST,cam);}
// ---------- camera
const SH=[
 {t:-1,p:[.1,1.85,3.05],l:[.1,1.98,-1.2],p2:[.14,1.82,2.75],l2:[.12,1.94,-1.2]},
 {t:1.97,cut:1,p:[.1,1.35,4.6],l:[.05,1.15,.5],p2:[-.05,.95,3.3],l2:[-.1,.72,.6]},
 {t:3.34,cut:1,p:[3.2,.75,4.6],l:[2.9,.85,.9],p2:[5.4,.65,4.4],l2:[5.1,.8,.9]},
 {t:4.15,cut:1,p:[4.4,2.2,13.5],l:[4.4,3.4,-1],p2:[4.4,2.0,12.3],l2:[4.4,3.0,-1],f:44},
 {t:5.28,cut:1,p:[.1,1.75,3.6],l:[.05,1.9,-1],p2:[.05,1.7,3.2],l2:[.05,1.85,-1]},
 {t:7.44,cut:1,p:[17.6,1.75,4.4],l:[17.6,1.8,-1],p2:[17.6,1.7,3.4],l2:[17.6,1.7,-1]},
 {t:8.97,cut:1,p:[4.7,1.5,5.2],l:[4.7,1.4,-.6],p2:[5.1,1.3,4.8],l2:[5.1,1.2,-.6],sh:9.0},
 {t:10.21,cut:1,p:[9.0,1.5,5.0],l:[9.1,1.4,-.6],p2:[9.5,1.3,4.7],l2:[9.5,1.25,-.6],sh:10.24},
 {t:10.92,cut:1,p:[4.6,.75,6.6],l:[4.4,1.35,-.4],p2:[6.4,.65,6.0],l2:[6.2,1.25,-.4],f:46},
 {t:12.29,cut:1,p:[13.1,1.6,5.0],l:[13.2,1.5,-.8],p2:[13.2,1.6,3.5],l2:[13.2,1.6,-.9]},
 {t:14.26,cut:1,p:[3.4,1.1,6.0],l:[3.3,1.05,.9],p2:[6.5,1.0,5.6],l2:[6.3,.9,.9],f:40},
 {t:15.53,cut:1,p:[6.1,.9,5.4],l:[6.2,.8,.9],p2:[14.7,.8,5.1],l2:[14.8,.75,.9],f:42,sh:15.6},
 {t:16.92,cut:1,p:[36.6,1.5,6.8],l:[36.6,1.3,0],p2:[38.6,1.3,6.4],l2:[38.6,1.3,0],f:42},
 {t:17.84,cut:1,p:[CX-.2,1.7,8.8],l:[CX-.2,1.7,-.5],p2:[CX,1.6,7.8],l2:[CX,1.6,-.5],f:42},
 {t:19.32,cut:1,p:[CX,1.75,5.2],l:[CX,1.75,-1],p2:[CX,1.75,4.0],l2:[CX,1.75,-1]},
 {t:20.84,cut:1,p:[CX+.4,1.4,6.2],l:[CX+.4,2.9,-.8],p2:[CX+.3,1.6,5.2],l2:[CX+.3,3.1,-.8],f:42},
 {t:22.03,cut:1,p:[CX+.5,1.5,6.4],l:[CX+.5,1.35,.5],p2:[CX+1.0,1.45,5.0],l2:[CX+1.0,1.3,.6],f:40},
 {t:23.77,cut:1,p:[CX+.1,1.3,8.6],l:[CX+.1,1.35,1],p2:[CX,1.3,8.0],l2:[CX,1.35,1],f:38,sh:24.12},
 {t:24.72,cut:1,p:[CX+1.5,1.45,5.2],l:[CX+1.4,1.35,-.5],p2:[CX+1.8,1.4,4.4],l2:[CX+1.7,1.3,-.5],f:40},
 {t:25.77,cut:1,p:[69.8,1.8,5.6],l:[69.8,1.75,-.8],p2:[69.45,1.55,4.0],l2:[69.4,1.45,-.8],f:42},
 {t:26.96,cut:1,p:[69.3,.8,2.8],l:[69.3,.55,-.4],p2:[69.3,.6,2.0],l2:[69.3,.36,-.4]},
 {t:27.78,cut:1,p:[70.45,1.45,5.0],l:[70.45,1.35,.2],p2:[70.85,1.4,4.4],l2:[70.85,1.3,.4],f:40},
 {t:33.61,cut:1,p:[71.0,2.1,3.0],l:[71.3,1.2,-.5],p2:[71.3,1.7,2.1],l2:[71.3,1.16,-.4],hold:35.4},
 {t:36.72,cut:1,p:[CX+.95,1.1,4.6],l:[CX+.95,1.0,.8],p2:[CX+.95,.7,3.4],l2:[CX+.95,.62,.9],f:38},
 {t:37.67,cut:1,p:[69.4,1.6,3.9],l:[69.4,1.35,-.6],p2:[69.35,1.5,3.2],l2:[69.35,1.35,-.6],f:38},
 {t:39.67,cut:1,p:[.5,1.6,5.4],l:[.5,1.5,-.4],p2:[.4,1.6,4.4],l2:[.4,1.45,-.4],f:40},
 {t:41.52,cut:1,p:[CX-.3,1.0,7.6],l:[CX-.3,1.35,0],p2:[CX-.2,1.1,7.0],l2:[CX-.2,1.4,0],f:40},
 {t:42.97,cut:1,p:[CX,1.5,6.6],l:[CX,1.5,-.5],p2:[CX,1.65,4.4],l2:[CX,1.65,-.5],f:42,sh:43},
 {t:44.55,cut:1,p:[41,8.2,5],l:[41,10.6,-20],p2:[41.2,8.4,3.5],l2:[41.2,10.6,-20],f:38},
 {t:45.93,cut:1,p:[CX-.3,1.55,6.4],l:[CX-.3,1.5,0],p2:[CX-.5,1.5,5.0],l2:[CX-.5,1.55,.4],f:40},
 {t:48.3,cut:1,p:[CX-.75,1.3,3.9],l:[CX-.75,1.2,1.5],p2:[CX-.75,1.25,3.6],l2:[CX-.75,1.2,1.5]},
 {t:49.05,cut:1,p:[CX-.5,1.6,6.2],l:[CX-.5,1.65,-.2],p2:[CX-.4,1.7,5.7],l2:[CX-.4,1.7,-.2],f:40},
 {t:49.84,cut:1,p:[CX+.2,1.0,7.6],l:[CX+.2,1.55,.5],p2:[CX+.2,1.1,7.0],l2:[CX+.2,1.6,.5],f:42},
 {t:50.94,cut:1,p:[69.7,1.7,4.6],l:[69.7,1.55,-.7],p2:[69.5,1.55,3.8],l2:[69.45,1.45,-.7],f:40},
 {t:52.65,cut:1,p:[CX+1.3,1.5,6.4],l:[CX+1.3,1.4,.2],p2:[CX+.95,1.6,9.4],l2:[CX+.95,1.75,.2],f:42,hold:53.6,sh:52.7},
 {t:54.49,cut:1,p:[CX,1.4,8.2],l:[CX,1.25,1],p2:[CX,1.35,7.5],l2:[CX,1.25,1],f:38},
 {t:55.55,cut:1,p:[CX-.1,1.2,5.2],l:[CX-.1,1.1,1.2],p2:[CX-.1,1.0,4.3],l2:[CX-.1,1.0,1.2],f:40},
 {t:57.3,cut:1,p:[CX+.1,1.4,4.9],l:[CX+.15,1.25,1.2],p2:[CX+.4,1.3,3.9],l2:[CX+.42,1.2,1.3],f:38,sh:58.85},
 {t:59.6,cut:1,p:[CX,1.3,8.2],l:[CX,1.95,1],p2:[CX,1.3,7.8],l2:[CX,1.9,1],f:42},
 {t:63.11,cut:1,p:[.1,1.85,3.05],l:[.1,1.98,-1.2],hold:99}];
