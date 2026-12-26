// "Y si de tu regalo de Reyes saliera una MANO": the box is a door, and the gift was Tomi
let SC=1;const END=DUR;
const inR=(t,a,b)=>t>=a&&t<b;
const CC=(sc,...a)=>{SC=sc;C(...a);SC=1;};
const K=.94,remap=t=>t;
let ST;
const TO=(p,s,gy=0,key='to')=>CC(K,'tomi',key,...p,s,gy);
const NA=(p,s,gy=0,key='na')=>CC(.96,'nacho',key,...p,s,gy);
const LU=(p,s,gy=0,key='lu')=>CC(.92,'lu',key,...p,s,gy);
const MT=(p,s,gy=0)=>CC(.94,'mateo','ma',...p,s,gy);
const MR=(p,s,gy=0,key='mr')=>CC(.9,'mar',key,...p,s,gy);
const AB=(p,s,gy=0)=>CC(1.04,'abuelo','ab',...p,s,gy);
const run=t=>({walk:t*24,bob:-Math.abs(Math.sin(t*12))*14});
const UP={aL:[-150,310],aR:[150,310]};
const HP={eyes:'happy',mouth:'grin',brow:'up'};
const TX=-.45,BX=.66,LID=[1.72,0,-.55,0]; // Tomi, his box, where the lid ends up
// hand out of a box; p = [dx,height] in world units from the middle of the box
const MANO=(id,x,z,t,o,s=1.6)=>put('it_m'+id,x,o.y||0,z,g=>mano2d(g,o,t),JSON.stringify(o)+(o.wig?t.toFixed(3):''),{s,cast:o.cast!==false});
const q3=v=>Math.round(v*300)/300;
const M1=(t,o)=>{o.p=o.p.map(q3);if(o.rot)o.rot=q3(o.rot);if(o.bend)o.bend=q3(o.bend);MANO('a',BX-(o.ox||0),0,t,o);};
const caja=(o={})=>({x:BX,z:0,lid:LID,...o});
const sprite=(id,x,y,z,s,f,o={})=>put('it_'+id,x,y,z,g=>{g.clearRect(0,0,CW,CH);g.save();g.translate(320,825);g.lineJoin=g.lineCap='round';f(g);g.restore();},o.sig||id,{s,rz:o.rz,gy:o.gy,cast:o.cast});
const OLA=(t,y,s,x=0)=>put('it_ola',x,y,-3.0,g=>ola2d(g,t),t.toFixed(3),{s,cast:false});
const amigos=(t)=>{NA([2.7,0,-.75],{eyes:'happy',mouth:'grin',brow:'up',lx:-.2,aL:[-60,430,.4],aR:[60,410,.4,'casco']});};
const adios={cap:0};
const rel=(wx,wy,cx,k=K)=>[Math.round((wx-cx)/k*400),Math.round(765-wy/k*400)]; // world point -> arm target
function acts(t){ST={sky:'m'};
  if(t<.62||t>=62.98){ // the cover
    const e=t>=62.98,u=e?0:t;ST.on=0;ST.a=caja();TO([TX,0,.05],{eyes:'huge',mouth:'O',brow:'up',lx:.35,ly:.1,bob:0,tilt:-.05+Math.sin(u*44)*.012*ss(u,.02,.2),aL:[-150,390],aR:[96,470,.3]});
    M1(t,{p:[.02,1.36],bend:.12,rot:Math.sin(u*15)*.24,pose:'open',wig:0});return stage(t);}
  if(t<3.54){ // opening it
    const k=ss(t,1.0,1.45),out=back((t-1.8)/.3),h=t>1.84;const L=k>0?[lp(BX,LID[0],k*k),lp(BH-.1,0,k)+Math.sin(k*Math.PI)*1.25,lp(0,LID[2],k),-k*k*6.283]:[BX,BH-.1+Math.max(0,Math.sin((t-.62)*22))*.03,0,0];
    ST.a=caja({lid:L});ST.on=0;amigos(t);const j=h?Math.sin(cl((t-1.84)/.35)*Math.PI)*.22:0;
    TO([TX-(h?.12*ss(t,1.84,2.1):0),j,.05],h?{eyes:'huge',mouth:t<2.7?'shout':'o',brow:'up',lx:.7,ly:.1,aL:[-150,360],aR:[130,420],tilt:Math.sin(t*44)*.012}:{eyes:t<1?'happy':'wide',mouth:'grin',brow:'up',lx:.6,ly:.6,aL:k>0?[-120,470]:[-30,470,.4],aR:k>0?[150,340+k*40]:rel(BX-.3,.72,TX)});
    if(t>1.78){const w=Math.sin(t*13)*.22*ss(t,2.1,2.4);M1(t,{p:[.06,lp(.35,1.25,out)],bend:.12,rot:t>2.66?w*.3+Math.sin(t*9)*.12:w,pose:t>2.75?'dedo':'open',wig:t<2.66?1:0});}return stage(t);}
  if(t<4.86){ // Reyes morning, wide
    ST.a=caja();amigos(t);LU([3.75,0,-.35],{eyes:'happy',mouth:'smile',brow:'up',lx:-.4,aL:[-110,430,.3],aR:[120,470]});
    TO([TX,0,.05],{eyes:'wide',mouth:'o',brow:'up',lx:.7,ly:.1,aL:[-112,560],aR:[120,500]});M1(t,{p:[.05,1.2],bend:.1,rot:Math.sin(t*10)*.2,wig:1});return stage(t);}
  if(t<7.56){ // waves, steals the cap, gone
    ST.a=caja();const g1=ss(t,5.75,6.15),hold=t>=6.18,k=ss(t,6.42,6.95);
    const cap=[TX-BX+.06,1.66];const p=!hold?[lp(.05,cap[0],g1),lp(1.2,1.62,g1)]:[lp(cap[0],.0,ss(k,0,.6)),k<.55?lp(1.62,1.45,k/.55):lp(1.45,-.1,(k-.55)/.45)];
    TO([TX,0,.05],t<6.2?{eyes:t<5.7?'happy':'wide',mouth:t<5.7?'smile':'o',brow:'up',lx:t<5.7?.7:.3,ly:t<5.7?0:-.8,aL:[-112,560],aR:t<5.7?[165,330+Math.sin(t*14)*24]:[120,500]}:{cap:0,eyes:'huge',mouth:t<6.9?'shout':'O',brow:'up',lx:.7,ly:lp(-.4,.8,k),aL:[-160,330],aR:[160,330]});
    if(k<1)M1(t,{p,bend:lp(.1,.2,g1)*(1-k),rot:g1<.5?Math.sin(t*14)*.25:hold?-.1-k*.2:0,pose:g1>.6?'agarra':'open',prop:hold?'cap':undefined,py:hold?46:undefined,ps:hold?q3(lp(1,.5,ss(k,.35,.75))):undefined,up:1,ox:.6,wig:g1<.2?1:0});return stage(t);}
  if(t<8.61){ST.a=caja();const k=ss(t,7.6,8.0);TO([TX+.08*k,0,.05],{cap:0,eyes:'wide',mouth:'o',brow:'skew',lx:.7,ly:1,lean:.35*k,tilt:.16*k,hy:12*k,aL:[-100,540],aR:rel(BX-.42,.74,TX+.08)});return stage(t);}
  if(t<9.8){ST.a=caja({luz:.0});ST.on=0;return stage(t);}
  if(t<13.24){ // the cap comes back wet, with a starfish
    const up=back((t-10.5)/.35),c=t>11.34;ST.a=caja();TO([TX,0,.05],{cap:0,eyes:t<10.5?'half':'huge',mouth:t<10.5?'flat':'O',brow:t<10.5?'skew':'up',lx:.7,ly:t<10.5?.6:0,aL:[-112,560],aR:t<10.5?[60,415,.6]:[140,380]});
    if(t>10.48)M1(t,{wet:1,p:[.02,lp(.2,1.02,up)],bend:.1,rot:Math.sin(t*5)*.06,pose:'agarra',prop:'capM',py:112,up:1});return stage(t);}
  if(t<14.72){ // a piece of rosca goes in
    ST.a=caja();const k=cl((t-14.16)/.36);TO([TX,0,.05],{eyes:'dot',mouth:'smile',brow:'up',lx:.6,ly:.7,aL:[-112,560],aR:k<=0?[lp(80,215,ss(t,13.5,14.0)),lp(430,380,ss(t,13.5,14.0)),.3]:[215,360]});
    const w=k<=0?[lp(TX+.24,BX-.55,ss(t,13.5,14.0)),lp(.86,.98,ss(t,13.5,14.0))]:[lp(BX-.55,BX,k),lp(.98,.1,k*k)+Math.sin(k*Math.PI)*.42];if(k<1)sprite('ros',w[0],w[1],.08,1,g=>{g.translate(0,-30);roscaPedazo(g,.72);},{rz:-k*4});return stage(t);}
  if(t<16.43){ST.a=caja();const u=back((t-14.86)/.32);TO([TX,0,.05],{eyes:t<15.7?'wide':'half',mouth:t<15.7?'o':'flat',brow:t<15.7?'up':'skew',lx:.7,ly:.2,aL:[-112,560],aR:[120,500]});
    if(t>14.84)M1(t,{p:[-.02,lp(.2,1.05,u)],bend:.12,pose:'palma',prop:'migas',rot:Math.sin(t*4)*.04});return stage(t);}
  if(t<19.18){ST.a=caja();const q=t>18.52;TO([TX,0,.05],{eyes:q?'wide':'dot',mouth:q?'o':'flat',brow:q?'skew':'up',lx:q?Math.sin((t-18.5)*9)*.9:.6,ly:q?0:.5,aL:q?[-175,400,.6]:[-112,560],aR:q?[165,390,.6]:[112,540]});return stage(t);}
  if(t<20.5){ST.a=caja();const k=ss(t,19.2,19.6);TO([lp(TX,-.2,k),0,-.02],{eyes:t<19.9?'shut':'wide',mouth:'o',brow:'up',lx:.5,lean:.3*k,tilt:.3*k,hy:34*k,aL:[-112,560],aR:[70,410,.5]});return stage(t);}
  if(t<22.64){ST.a=caja({luz:LUZF(t)});TO([TX-.1,0,.05],{eyes:'huge',mouth:'o',brow:'up',lx:.8,ly:.6,aL:[-140,420],aR:[130,440]},0);return stage(t);}
  if(t<23.94){ // playing
    ST.a=caja();if(t<23.34){const u=(t-22.64)/.35,k=u%1,b=Math.floor(u)%2,A=[TX+.42,1.05],B=[BX+.02,1.42];const p=b?[lp(B[0],A[0],k),lp(B[1],A[1],k)]:[lp(A[0],B[0],k),lp(A[1],B[1],k)];sprite('bal',p[0],p[1]+Math.sin(k*Math.PI)*.42,.12,1,g=>drawProp(g,'ball',0,-20,0),{rz:t*9});
      TO([TX,Math.abs(Math.sin(t*9))*.05,.05],{...HP,lx:.6,aL:[-150,360],aR:[178,320+Math.sin(u*Math.PI)*20]});M1(t,{p:[.05,1.15],bend:.1,rot:-.3+Math.sin(u*Math.PI)*.18});}
    else{const k=ss(t,23.34,23.52),r=ss(t,23.72,23.94);TO([TX,Math.sin(k*Math.PI)*.1,.05],{...HP,lx:.6,aL:[-150,330],aR:[lp(150,lp(225,180,r),k),lp(400,250,k)]});M1(t,{p:[lp(.1,lp(-.42,-.2,r),k),lp(1.0,1.36,k)],bend:.14,rot:-.1});}return stage(t);}
  if(t<26.26){ST.a=caja();const u=back((t-24.35)/.35);TO([TX,0,-.05],{eyes:t<25.4?'dot':'wide',mouth:'o',brow:t<25.4?'up':'sad',lx:.8,ly:.1,aL:[-112,560],aR:[120,500]});if(t>24.33)M1(t,{p:[.0,lp(.1,1.0,u)],bend:.1,pose:'agarra',prop:'nota',py:152,up:1,rot:Math.sin(t*4)*.05});return stage(t);}
  if(t<28.03){ST.a=caja({luz:.55});ST.on=.5;TO([TX,0,.05],{eyes:t<27.25?'wide':'wet',mouth:t<27.25?'o':'frown',brow:'sad',lx:.7,ly:.8,tilt:.06,aL:[-112,560],aR:rel(BX-.42,.76,TX)});return stage(t);}
  if(t<29.5){ // the wave
    ST.a=caja({wet:t>29.2?1:0});const k=ss(t,28.05,28.8);if(t<29.3)OLA(t,lp(-9.4,-3.6,k),lp(4.4,4.9,ss(t,28.7,29.2)),.3);
    const s=t>28.5;TO([TX,0,.05],{...(s?{eyes:'huge',mouth:'shout',brow:'up',tilt:Math.sin(t*44)*.014,...UP}:{eyes:'wide',mouth:'o',brow:'up',lx:.5,ly:-.6,aL:[-118,540],aR:[118,540]})});NA([-1.55,0,-.3],s?{eyes:'huge',mouth:'O',brow:'up',lx:.3,...UP}:{eyes:'wide',mouth:'o',brow:'up',lx:.6,ly:-.5,aL:[-118,540],aR:[118,540]});return stage(t);}
  if(t<31.39){const k=ss(t,30.5,31.2);ST.a=caja({wet:1,lean:.12+.38*k,sag:.05+.2*k+Math.sin(t*9)*.012,jit:1,luz:.4});ST.on=0;ST.gota=1;TO([TX-.15,0,-.1],{eyes:'huge',mouth:'O',brow:'sad',lx:.7,ly:.9,aL:[-90,270],aR:[90,270],sweat:1});return stage(t);}
  if(t<33.47){ // she holds on
    ST.a=caja({wet:1,lean:.42,sag:.22,jit:1,luz:.4});ST.on=0;const w=t>32.7?Math.sin(t*62)*.012:0,k=ss(t,31.45,31.8),P=[lp(-.1,-.55,k)+w,lp(.7,.95,k)];TO([TX-.12,0,.05],{eyes:t<32.7?'wide':'wet',mouth:t<32.7?'o':'frown',brow:'sad',lx:.8,ly:.5,sweat:1,aL:[-112,540],aR:rel(BX+P[0]-.08,P[1]+.02,TX-.12)});M1(t,{wet:1,p:P,bend:.18,pose:'agarra',rot:-.1});return stage(t);}
  if(t<34.94){ST.a=caja({wet:1,lean:.45,sag:.25,jit:1,luz:.4});ST.on=0;const w=Math.sin(t*50)*.01;NA([-1.35+w,0,.12],{...SHOUT_,lx:.8,tilt:.06,aL:[-160,330],aR:rel(TX-.35,.72,-1.35,.96)});TO([TX+.05,0,0],{eyes:'angry',mouth:'zip',brow:'angry',lx:.6,ly:.5,lean:-.12,sweat:1,aL:[-112,540],aR:rel(BX-.6,.97,TX+.05)});M1(t,{wet:1,p:[-.5+w,.95],bend:.18,pose:'agarra',rot:-.1});return stage(t);}
  if(t<37.08){const k=ss(t,35.0,37);ST.a=caja({wet:1,lean:.48+.2*k,sag:.27+.13*k,jit:1.4,luz:.5-.4*k});ST.on=0;ST.gota=1;const w=Math.sin(t*55)*.01;TO([TX,0,0],{eyes:t<35.9?'wide':'wet',mouth:'wavy',brow:'sad',lx:t<35.9?.7:0,ly:.6,sweat:1,aL:[-112,540],aR:rel(BX-.55,.88,TX)});M1(t,{wet:1,p:[-.45+w,.86-.1*k],bend:.18,pose:'agarra',rot:-.1});return stage(t);}
  if(t<39.1){ // in he goes
    const d=t>38.62,c=ss(t,38.74,38.98);ST.a=caja({wet:1,lean:.6+1.0*c,fr:lp(.35,1,c),sag:.3+.45*c,jit:d?0:1.2,luz:d?.9*(1-c):.35});ST.on=0;NA([-1.32,0,-.55],{eyes:'huge',mouth:t<38?'o':'shout',brow:'up',lx:.7,...(t>37.9?UP:{aL:[-118,540],aR:[118,540]})});
    if(t<38.3)M1(t,{wet:1,p:[-.05+Math.sin(t*50)*.01,lp(.82,.1,ss(t,38.02,38.3))],bend:.1,pose:'open',rot:Math.sin(t*9)*.15});
    if(t<38.05){const q=ss(t,37.15,37.7),b=ss(t,37.85,38.05);TO([TX,0,.05],{eyes:t<37.7?'shut':'angry',mouth:t<37.7?'o':'zip',brow:t<37.7?'up':'angry',lx:.6,sq:-.07*q+.2*b,aL:[-150,500-60*q],aR:[150,500-60*q]});}
    else if(t<38.72){const P=kf(t,[[38.05,[TX,0,0]],[38.27,[.0,1.4,-1.4]],[38.44,[BX,2.35,-3.14]],[38.72,[BX,-.25,-3.14]]]);TO([P[0],P[1],0],{eyes:'shut',mouth:'zip',brow:'angry',rz:P[2],bob:0,aL:[-50,-10,.1],aR:[50,-10,.1]},null);}
    return stage(t);}
  ST.on=undefined;const B0={x:RX+.55,z:.25,lid:[RX+1.9,0,-.4,0]};
  if(t<40.84){ST.b={...B0,luz:t<39.6?.6*(1-ss(t,39.2,39.6)):0};const u=back((t-39.16)/.4);TO([RX+.55,lp(-1.7,.03,u),.25],{eyes:t<39.8?'huge':'wide',mouth:'o',brow:'up',lx:-.8,ly:.05,aL:[-130,420],aR:[130,420]},null);
    const w=t>40.0;MR([RX-.75,w?0:Math.sin(cl((t-39.2)/.35)*Math.PI)*.16,.2],w?{eyes:'wet',mouth:'smile',brow:'up',lx:.7,blush:1,aL:[-60,430,.5],aR:[60,430,.5]}:{eyes:'huge',mouth:'O',brow:'up',lx:.7,...UP});return stage(t);}
  if(t<42.59){MR([IX+.2,0,.6],{eyes:'dot',mouth:'flat',brow:'sad',lx:.6,aL:[-112,560],aR:[112,560]});AB([IX-1.0,0,.2],{eyes:'happy',mouth:'smile',brow:'up',aL:[-112,560],aR:[112,540]});return stage(t);}
  if(t<46.49){ // that same morning, from her side
    const k=ss(t,43.75,44.25),h=t>45.0,out=back((t-44.98)/.3);ST.b={...B0,lid:k>0?[lp(RX+.55,RX+1.9,k*k),lp(BH-.1,0,k)+Math.sin(k*Math.PI)*1.15,lp(.25,-.4,k),-k*k*6.283]:[RX+.55,BH-.1,.25,0]};
    MR([RX-.62,h?Math.sin(cl((t-45.02)/.35)*Math.PI)*.18:0,.3],h?{eyes:'huge',mouth:t<45.8?'shout':'O',brow:'up',lx:.7,...UP}:{eyes:k>0?'wide':'happy',mouth:'grin',brow:'up',lx:.6,ly:.6,aL:[-112,500],aR:k>0?[150,350]:rel(RX+.25,.72,RX-.62,.9)});
    if(t>44.96){const o={m:'tomi',p:[q3(.02),q3(lp(.2,1.12,out))],bend:.1,rot:q3(t<45.7?Math.sin(t*13)*.2:0),pose:t>45.7?'agarra':'open',prop:t>45.7?'rosca':undefined,py:78,up:1};MANO('b',RX+.55,.25,t,o);}return stage(t);}
  if(t<49.94){ST.b={...B0};if(t<47.5)TO([RX+.45,0,-.9],{eyes:'wide',mouth:'o',brow:'up',lx:-.8,ly:-.4,aL:[-112,540],aR:[112,560]});return stage(t);}
  if(t<51.25){ // the clues again
    if(t<50.38){ST.a=caja();M1(t,{wet:1,p:[.02,1.02],bend:.1,pose:'agarra',prop:'capM',py:112,up:1});}
    else if(t<50.8){ST.a=caja({luz:1});ST.on=1;TO([TX-.1,0,.05],{eyes:'huge',mouth:'o',brow:'up',lx:.8,ly:.6,aL:[-140,420],aR:[130,440]});}
    else{ST.a=caja();M1(t,{p:[0,1.0],bend:.1,pose:'agarra',prop:'nota',py:152,up:1});}return stage(t);}
  if(t<52.46){const j=i=>Math.abs(Math.sin(t*8+i))*.07;TO([RX-.1,j(0),.5],{...HP,blush:1,lx:-.4,tilt:.05,aL:[-150,430,.2],aR:[150,330]});MR([RX-.95,j(1),.35],{...HP,blush:1,tear:1,lx:.5,tilt:.1,aL:[-150,330],aR:[150,440,.2]});
    sprite('mono',RX-.1+.03,1.62+j(0),.52,1,g=>{for(const q of[-1,1]){g.beginPath();g.ellipse(q*52,-46,50,32,q*-.42,0,7);g.fillStyle='#ffd23e';g.fill();g.lineWidth=14;g.strokeStyle=INK;g.stroke();}g.beginPath();g.arc(0,-34,22,0,7);g.fill();g.stroke();});return stage(t);}
  if(t<54.8){const a=ss(t,52.5,52.95);ST.b={...B0,x:RX-1.4,z:.5,lid:0};ST.b=undefined;TO([RX+lp(.2,.78,a),0,-1.25],{eyes:t<53.3?'wide':'huge',mouth:t<53.3?'o':'O',brow:'up',lx:.9,ly:-.1,...(a<1?{walk:t*20}:{}),aL:[-118,540],aR:t>53.9?[190,300,.15]:[130,440]});MR([RX+3.05,0,-1.15],{eyes:'happy',mouth:'smile',brow:'up',lx:-.7,aL:[-118,520],aR:[112,560]});return stage(t);}
  ST.night=1;ST.sky='n';ST.on=t<55.35?0:t<56.22?ss(t,55.35,55.5):undefined;
  if(t<56.22){TO([-.55,.42,-1.75],{sit:1,eyes:'half',mouth:'flat',brow:'',lx:.2,ly:-.3,aL:[-118,560],aR:[118,560]},null);return stage(t);}
  if(t<58.08){const w=Math.sin(t*7);MR([IX+.7,0,.8],{eyes:'sad',mouth:'frown',brow:'sad',lx:.7,ly:-.2,aL:[-112,560],aR:[165+w*22,300]});return stage(t);}
  ST.night=0;ST.sky='m';const j=i=>Math.abs(Math.sin(t*8+i))*.1;
  if(t<59.97){const x=lp(8.3,6.4,ss(t,57.8,59.6)),y=-.28+Math.sin(t*2.2)*.05;ST.barca=x;const bz=2.95;const f=(F,dx,i,s)=>F([IX+x+dx,y+j(i)*.5,bz+(i%2)*.12],s,null);
    f(LU,-1.55,1,{...HP,lx:-.4,aL:[-160,300],aR:[150,320]});f(TO,-.82,2,{...HP,lx:-.5,...UP});f(NA,.0,3,{...HP,lx:-.4,...UP});f(MT,.8,4,{...HP,lx:-.4,aL:[-150,330],aR:[150,320]});
    MR([IX+3.55,.07+j(5)*1.6,1.1],{eyes:'happy',mouth:'grin',brow:'up',tear:1,lx:.6,...UP});AB([IX+2.65,0,.75],{...HP,lx:.6,aL:[-112,560],aR:[165,320+Math.sin(t*9)*20]});return stage(t);}
  { MR([IX+.05,j(0),1.7],{...HP,blush:1,lx:-.3,tilt:-.04,aL:[-140,430,.2],aR:[140,430,.2]});TO([IX-.85,j(1),1.6],{...HP,blush:1,lx:.4,tilt:.05,aL:[-150,330],aR:[140,440,.2]});NA([IX+.95,j(2),1.55],{...HP,lx:-.4,aL:[-140,440,.2],aR:[150,320]});LU([IX-1.55,j(3),.85],{...HP,...UP});MT([IX+1.6,j(4),.8],{...HP,...UP});AB([IX-.4,0,.1],{...HP,...UP});return stage(t);}
}
const SHOUT_={eyes:'angry',mouth:'shout',brow:'angry'};
function stage(t){stepFaro(PL,t,ST,cam);}
// ---------- camera
const CV={p:[.16,1.5,5.3],l:[.16,1.5,0]};
const SH=[
 {t:-1,...CV},
 {t:.62,cut:1,p:[0.15,1.5,6.96],l:[.15,1.1,0],p2:[0.1,1.4,5.68],l2:[.1,1.12,0],sh:1.84},
 {t:2.66,cut:1,p:[.6,1.35,3.4],l:[.6,1.22,0],p2:[.68,1.35,2.9],l2:[.68,1.28,0]},
 {t:3.54,cut:1,p:[.2,2.6,10.5],l:[1.2,1.35,-1],p2:[1.0,2.3,9.4],l2:[1.4,1.25,-1],f:38},
 {t:4.86,cut:1,p:[0.08,1.45,6.26],l:[.08,1.18,0],p2:[0.05,1.4,5.8],l2:[.05,1.2,0],sh:6.2},
 {t:7.56,cut:1,p:[0.1,1.6,5.34],l:[.1,1.1,0],p2:[0.25,1.75,4.29],l2:[.25,.98,0]},
 {t:8.61,cut:1,p:[BX,3.4,1.75],l:[BX,.2,0],p2:[BX+.03,2.35,.95],l2:[BX,.1,-.02],f:40},
 {t:9.8,cut:1,p:[0.1,1.45,6.03],l:[.1,1.15,0],p2:[0.12,1.4,5.45],l2:[.12,1.15,0],sh:10.6},
 {t:11.34,cut:1,p:[.6,1.5,4.0],l:[.66,1.32,0],p2:[.68,1.5,3.3],l2:[.7,1.38,0]},
 {t:13.24,cut:1,p:[0.05,1.4,5.8],l:[.08,1.1,0],p2:[0.15,1.5,5.34],l2:[.15,1.05,0]},
 {t:14.72,cut:1,p:[0.15,1.4,5.45],l:[.15,1.15,0],p2:[.12,1.4,4.8],l2:[.12,1.15,0]},
 {t:16.43,cut:1,p:[0.1,1.4,6.26],l:[.1,1.15,0],p2:[0.1,1.4,5.8],l2:[.1,1.15,0]},
 {t:19.18,cut:1,p:[0.15,1.3,5.1],l:[.15,1.0,0],p2:[0.2,1.2,4.29],l2:[.2,.95,0]},
 {t:20.5,cut:1,p:[-.05,1.7,7.2],l:[.6,1.95,-5],p2:[.05,1.75,6.5],l2:[.65,2.0,-5],f:38},
 {t:22.64,cut:1,p:[0.1,1.4,6.03],l:[.1,1.2,0],p2:[0.1,1.4,5.57],l2:[.1,1.2,0],sh:23.53},
 {t:23.94,cut:1,p:[.12,1.45,5.0],l:[.12,1.15,0],p2:[.66,1.5,3.5],l2:[.66,1.42,0],hold:25.5},
 {t:26.26,cut:1,p:[.05-0.05,1.6,4.83],l:[.05-0.05,1.05,0],p2:[-.12-0.05,1.45,3.68],l2:[-.12-0.05,1.1,0]},
 {t:28.03,cut:1,p:[-.2,1.3,8.2],l:[-.2,2.0,-1],p2:[-.2,1.15,7.2],l2:[-.2,2.0,-1],f:42,sh:29.04},
 {t:29.5,cut:1,p:[.45,1.5,4.0],l:[.45,.75,0],p2:[.55,1.3,3.2],l2:[.55,.62,0],sh:30.7},
 {t:31.39,cut:1,p:[0.05-0.08,1.4,5.24],l:[.05-0.08,1.02,0],p2:[0.1-0.08,1.3,4.14],l2:[.1-0.08,1.02,0]},
 {t:33.47,cut:1,p:[-.5,1.35,6.4],l:[-.45,1.15,0],p2:[-.5,1.3,5.6],l2:[-.45,1.15,0],sh:34.25},
 {t:34.94,cut:1,p:[.2+0.02,1.35,5.16],l:[.2+0.02,.95,0],p2:[.05+0.02,1.3,4.2],l2:[.05+0.02,1.0,0]},
 {t:37.08,cut:1,p:[-.15,1.3,8.2],l:[-.15,1.35,0],p2:[-.02,1.35,7.4],l2:[-.02,1.4,0],f:38,sh:38.72},
 {t:39.1,cut:1,p:[RX-.1,1.55,6.38],l:[RX-.1,1.2,0],p2:[RX-.1,1.5,5.7],l2:[RX-.1,1.2,0],sh:39.25},
 {t:39.98,cut:1,p:[RX-.5,1.45,4.0],l:[RX-.6,1.18,.2],p2:[RX-.68,1.42,3.4],l2:[RX-.72,1.2,.2]},
 {t:40.84,cut:1,p:[IX-.4,1.5,8.4],l:[IX-.8,2.1,-1],p2:[IX-.2,3.6,14.6],l2:[IX-.6,3.3,-1],f:44},
 {t:42.59,cut:1,p:[RX-.05,1.6,6.79],l:[RX-.05,1.2,0],p2:[RX,1.5,5.62],l2:[RX,1.2,0],sh:45.05},
 {t:46.49,cut:1,p:[RX-.3,1.8,3.6],l:[RX-.35,1.85,-2],p2:[RX-.53,1.95,.45],l2:[RX-.55,1.95,-2.1],hold:48.5},
 {t:49.94,cut:1,p:[.62,1.5,3.8],l:[.68,1.35,0],p2:[.66,1.5,3.4],l2:[.7,1.38,0]},
 {t:50.38,cut:1,p:[-.05,1.72,6.9],l:[.6,1.95,-5],p2:[0,1.75,6.5],l2:[.62,1.98,-5],f:38},
 {t:50.8,cut:1,p:[.64,1.5,3.8],l:[.66,1.4,0],p2:[.66,1.5,3.5],l2:[.66,1.42,0]},
 {t:51.25,cut:1,p:[RX-.45,1.35,6.72],l:[RX-.45,1.25,0],p2:[RX-.4,1.4,5.15],l2:[RX-.4,1.3,0],sh:52.02},
 {t:52.46,cut:1,p:[RX+1.7,1.6,6.4],l:[RX+1.6,1.55,-2],p2:[RX+2.0,1.85,.6],l2:[RX+2.4,1.9,-20],f:40,hold:54.6},
 {t:54.8,cut:1,p:[.0,1.5,6.6],l:[.55,1.9,-5],p2:[.1,1.6,5.8],l2:[.7,2.1,-5],f:40},
 {t:56.22,cut:1,p:[IX-.5,1.6,9.0],l:[IX-.5,2.1,-1],p2:[IX+.1,1.5,6.6],l2:[IX+.1,1.6,-1],f:40},
 {t:58.08,cut:1,p:[IX+4.9,1.7,14.6],l:[IX+4.8,1.5,0],p2:[IX+4.75,1.5,13.7],l2:[IX+4.65,1.35,0],f:42},
 {t:59.97,cut:1,p:[IX+0,1.3,10.2],l:[IX+0,2.05,1],p2:[IX,1.3,9.5],l2:[IX,2.0,1],f:42},
 {t:62.98,cut:1,...CV,hold:99}];
