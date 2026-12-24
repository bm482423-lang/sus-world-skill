let SC=1;
const END=DUR,LOOP=62.72;
const inR=(t,a,b)=>t>=a&&t<b;
const TO=[-1.0,0,.6],NA=[1.05,0,.6],DOG=[.3,0,.85];
// flashbacks: how each thing left Nacho's corner / the first bell / the shared torta
const isFB=t=>inR(t,25.17,26.97)||inR(t,42.86,44.6)||inR(t,45.08,47.05);
const HERO=1.46,BICI=1.98,PUM=12.98,CASA=14.86,BACK=53.86;
// small toys: kind, x,z beside Tomi, x,z beside Nacho, time it lands
const TOYS=[['robot',-.2,-.9,2.0,-1.3,15.2],['skate',-2.9,.9,3.35,1.0,15.32],['trofeo',-3.3,-.5,3.5,-1.3,15.44],['guitarra',-2.75,-1.35,2.8,-1.6,15.56],['tambor',.25,-1.6,4.2,-.4,15.68],['mochila',-3.9,.4,4.6,.6,15.8],['casco',-1.75,1.25,2.6,1.35,15.92],['cometa',-4.1,-1.3,5.1,-1.3,16.04]];
const drop=(t,a,h=7,d=.42)=>{const k=cl((t-a+d)/d);if(t<a)return h*(1-k*k);return Math.abs(Math.sin((t-a)*11))*.35*Math.exp(-(t-a)*6);};
const arc=(t,a,d,p,q,h)=>{const k=cl((t-a)/d),e=k*k*(3-2*k);const y=k<1?lp(p[1],q[1],e)+Math.sin(k*Math.PI)*h:q[1]+Math.abs(Math.sin((t-a-d)*11))*.2*Math.exp(-(t-a-d)*7);return[lp(p[0],q[0],e),y,lp(p[2],q[2],e),k];};
const B_L=[-2.35,0,.0],B_R=[3.0,0,.1],BA_L=[-.15,.32,1.2],BA_R=[2.75,.32,1.15],H_L=[-1.5,0,-3.4],H_R=[4.0,0,-3.2];
const up=(t,a,p)=>{const u=t-a;return u<0?[p[0]+(u>-.25?Math.sin(t*70)*.03:0),p[1],p[2]]:u>.6?null:[p[0],p[1]+u*u*26,p[2]];};
function things(t){let bike,ball,house;
  if(t<HERO)bike=[.5,1.12-.2*t,.35,-.38+.16*t,-.25];
  else if(isFB(t)||(t>LOOP&&0)){bike=[...B_R,0,-.2];ball=[...BA_R,Math.PI];house=[...H_R];
    if(t<27){bike=up(t,26.35,B_R);if(bike)bike.push(0,-.2);ball=up(t,25.98,BA_R);if(ball)ball.push(.15);house=up(t,25.55,H_R);if(house)house.push(0,0);}}
  else{
    bike=t<BACK?[B_L[0],drop(t,BICI,6,.36),B_L[2],t<BICI?-.3*(BICI-t)/.36:0,0]:null;
    ball=t<PUM-.36?[...BA_R,Math.PI]:t<BACK?[BA_L[0],.32+drop(t,PUM,7,.36),BA_L[2],Math.PI,0]:null;
    if(inR(t,21.2,30)){const k=ss(t,21.4,22.1);ball=[BA_L[0],.32,BA_L[2],Math.PI*(1-k),0];}
    house=t<13.45?[...H_R]:t<CASA-.4?null:t<BACK?[H_L[0],drop(t,CASA,10,.4),H_L[2],0,t>CASA?.3*Math.exp(-(t-CASA)*7)*Math.cos((t-CASA)*26):0]:null;
    if(t>=BACK){const b=arc(t,BACK,.62,B_L,B_R,2.2),c=arc(t,BACK+.12,.6,BA_L,BA_R,2.4),h=arc(t,BACK+.3,.72,H_L,H_R,3.2);bike=[b[0],b[1],b[2],-6.283*ss(b[3],0,1),0];ball=[c[0],c[1],c[2],0,-9*c[3]];const u=t-BACK-1.02;house=[h[0],h[1],h[2],-.25*Math.sin(h[3]*6.283),u>0?.3*Math.exp(-u*7)*Math.cos(u*26):0];}
  }
  const leaf=t<23.1||isFB(t)&&t<27&&0?0:t<24?cl((t-23.1)/.45):1;
  const bellOn=inR(t,4.2,6.6)||inR(t,49.6,51);const bell=bellOn?Math.sin(t*5.4)*.55:Math.sin(t*2)*.05;
  const fw=t>53?[54.4,54.75,55.2,57.4,58.1,59.8,60.2,60.6,61.0,61.4,61.8,62.2,62.6,63.0].map((a,i)=>[a,[-3.4,2.8,-.6,1.4,-2.6,-2.4,2.2,.1,-3.2,3.3,-1,1.6,-2.4,2.7][i],[7.6,8.8,9.6,8.2,9.2,7.6,8.4,9.6,9.0,7.8,8.6,9.4,8,9][i],-11,1.5]):inR(t,4.2,6.6)?[[4.3,-3,8.2,-11,1.4],[4.8,.6,9.4,-11,1.3]]:[];
  stepAzotea(PL,t,{bike,ball,house,leaf,bell,fw});
  // toys
  const fb=isFB(t);TOYS.forEach(([k,x,z,X,Z,a],i)=>{let p=null;
    if(t<HERO)return;
    if(fb){if(t>27)p=[X,0,Z];else p=up(t,25.7+i*.11,[X,0,Z]);}
    else if(t<a-.34)return;else if(t<BACK)p=[x,drop(t,a,6,.34),z];else p=arc(t,BACK+.06+i*.045,.6,[x,0,z],[X,0,Z],1.8+(i%3)*.5);
    if(!p)return;const near=t>18.2&&t<BACK&&!wideShot(t)&&z>.3;if(near)return;
    put('toy'+k,p[0],p[1],p[2],g=>{g.clearRect(0,0,CW,CH);g.save();g.translate(320,825);toy(g,k);g.restore();},k,{s:1,gy:0,rz:p[1]>.4&&!fb?Math.sin(t*9+i)*.5:0});});
  // Nacho's plate on the crate
  PL.crate.visible=t>=HERO&&t<56.4&&!inR(t,45.08,47.05);if(PL.crate.visible)put('platoN',1.95,.62,.38,g=>{g.clearRect(0,0,CW,CH);g.save();g.translate(320,795);plato(g,0,0,1,fb&&t<43.35?12:11);g.restore();},fb&&t<43.35?'12':'11',{cast:false});
}
const wideShot=t=>inR(t,14.6,16.3)||inR(t,46.9,50)||inR(t,53.7,56.4);
function acts(t){things(t);tomi(t);nacho(t);vecinos(t);dogs(t);dust(t);}
const hold=n=>[118,470,.4,'plato:'+n],holdL=n=>[-118,470,.4,'plato:'+n];
const CLAP=t=>{const k=.5+.5*Math.sin(t*22);return{aL:[-8-34*k,470,.7],aR:[8+34*k,470,.7]};};
function tomi(t){let p=TO,s;const eat=(a,n)=>{const k=ss(t,a-.35,a);return{aR:t<a+.12?[lp(130,34,k),lp(430,305,k),.35,t<a?'uva':0]:[118,540],aL:holdL(n)};};
  if(t<HERO){p=[-.42,0,1.95];const k=ss(t,.15,.7);s={eyes:'huge',mouth:t<.8?'O':'O',brow:'up',lx:.85,ly:-.1,aR:[lp(66,120,k),lp(345,420,k),.35,t<.62?'uva':0],aL:holdL(12)};}
  else if(t<3){const h=t>BICI;p=h?[lp(-.75,-1.0,ss(t,1.98,2.15)),Math.max(0,Math.sin(cl((t-1.98)/.4)*Math.PI))*.3,.6]:[-.75,0,.6];s={eyes:h?(t<2.6?'huge':'happy'):'wide',mouth:h?(t<2.6?'O':'grin'):'o',brow:'up',lx:-.85,ly:h?.2:-.9,aL:h?[-165,300]:[-112,540],aR:h&&t>2.6?[165,300]:hold(11)};}
  else if(t<4.26){p=[-1.0,0,.6];s={eyes:'happy',mouth:'grin',brow:'up',lx:-.7,aL:[-160,300],aR:hold(11)};}
  else if(t<8.49){s={eyes:'dot',mouth:'smile',brow:'up',lx:.2,ly:-.5,aR:hold(11)};}
  else if(t<11.63)return;
  else if(t<12.62){s={eyes:t<12.1?'happy':'shut',mouth:t<11.95?'talk':t<12.2?'O':'smirk',brow:'up',blush:1,...eat(12.15,10)};}
  else if(t<13.4){s={eyes:'wide',mouth:t<12.98?'o':'grin',brow:'up',lx:.7,ly:t<12.98?-.8:.7,aL:holdL(10),aR:[150,360]};}
  else if(t<14.4){s={eyes:'happy',mouth:t<13.8?'talk':t<14.1?'O':'grin',brow:'up',blush:1,...eat(14.05,9)};}
  else if(t<16.3){p=[-1.0,Math.max(0,Math.sin(cl((t-CASA)/.4)*Math.PI))*.45,.6];s={eyes:t<CASA?'huge':t<15.3?'huge':'happy',mouth:t<15.3?'O':'grin',brow:'up',lx:-.2,ly:t<CASA?-.9:-.2,aL:[-165,t>15.3?270:340],aR:[165,t>15.3?270:340]};}
  else if(t<18.2)return;
  else if(t<20){p=[-1.25,0,.35];s={eyes:t<19.3?'dot':'wide',mouth:t<19.3?'smile':'flat',brow:t<19.3?'up':'skew',lx:-.9,ly:.5,aR:hold(1),lean:-.2};}
  else if(t<23.96)return;
  else if(t<26.97)return;
  else if(t<28.4){s={eyes:'dot',mouth:'flat',brow:'sad',ly:.8,aR:hold(1)};}
  else if(t<31.55){const b=t>30.9;s={eyes:b?'wet':'happy',mouth:b?'grin':'smile',brow:'up',lx:.5,ly:-.5,blush:1,aR:[60,470,.6,'uva'],aL:[-60,480,.6]};}
  else if(t<33.5){const k=ss(t,31.6,32.2),st=t>32.62;s={eyes:st?'wide':'shut',mouth:st?'o':'O',brow:st?'sad':'up',lx:st?.95:0,aR:[lp(120,50,k),lp(450,350,k)+(st?10*Math.sin(t*50)*Math.exp(-(t-32.62)*4):0),.35,'uva'],aL:[-112,560]};}
  else if(t<37.08)return;
  else if(t<38.97){const q=t>38.14;s={eyes:q?'wide':'huge',mouth:q?'flat':'O',brow:q?'skew':'up',lx:.85,aR:[120,470,.4,'uva'],aL:q?[-40,350,.5]:[-140,350],sq:.08*Math.exp(-(t-37.08)*6)*Math.cos((t-37.08)*28)};}
  else if(t<41.7)return;
  else if(t<42.86){p=[-.55,0,.6];s={eyes:'wet',mouth:t<42.7?'talk':'frown',brow:'sad',lx:.9,aR:[165,430,.2,'uva']};}
  else if(t<44.6)return;
  else if(t<45.08)return;
  else if(t<47.05){p=[-.5,0,.6];const k=ss(t,45.5,45.95);s={eyes:'happy',mouth:t>46?'grin':'smile',brow:'up',lx:.8,blush:1,aL:[-70,470,.6,'mtorta'],aR:[lp(60,175,k),lp(470,420,k),.3,t<46?'mtorta2':0]};}
  else if(t<50.8){s={eyes:'wet',mouth:'frown',brow:'sad',lx:.8,aR:hold(1)};}
  else if(t<52.17){const k=ss(t,51.1,51.6);s={eyes:t<51.2?'angry':'shut',mouth:t<51.62?(t>51.3?'O':'zip'):'smirk',brow:'angry',aR:t<51.72?[lp(130,34,k),lp(450,305,k),.35,t<51.6?'uva':0]:[118,540],aL:[-112,560]};}
  else if(t<53.74){s={eyes:'shut',mouth:'shout',brow:'sad',ly:-.5,tear:1,tilt:-.03,aL:[-150,250],aR:[150,250]};}
  else if(t<55.05){s={eyes:'wide',mouth:'O',brow:'up',lx:lp(-.6,.9,ss(t,53.8,54.6)),ly:-.6,aL:[-150,350],aR:[150,350]};}
  else if(t<56.44){s={eyes:'wet',mouth:'smile',brow:'sad',lx:0,ly:.6,aL:[-112,570],aR:[118,470,.4,'plato:0']};}
  else if(t<59.6){p=[-.55,0,.6];s={eyes:t<57.3?'wide':'wet',mouth:t<57.3?'o':'grin',brow:'up',lx:.85,ly:.3,tear:t>58.3,aR:t>58?[125,470,.35,'plato:6']:[100,560],aL:[-112,560]};}
  else {p=[-.62,0,.6];const b=t*8;s={eyes:'happy',mouth:'grin',brow:'up',lx:.6,blush:1,bob:-Math.abs(Math.sin(b))*8,aL:[-165,280+Math.sin(b)*16],aR:[130,440,.3]};}
  C('tomi','to',...p,{...s,party:undefined},p[1]?0:undefined);}
function nacho(t){let p=NA,s;const hug=(e,m,o={})=>({eyes:e,mouth:m,brow:'sad',aL:[8,470,.75,'perro'],aR:[-46,505,.6],...o});
  if(t<HERO)return;
  if(t<3){s={eyes:t<BICI?'dot':'happy',mouth:t<BICI?'smile':'grin',brow:'up',lx:-.8,...(t>2.2?CLAP(t):{})};}
  else if(t<8.49)s={eyes:'happy',mouth:'smile',brow:'up',lx:-.6};
  else if(t<11.63)return;
  else if(t<12.62)return;
  else if(t<13.4)s={eyes:'happy',mouth:'grin',brow:'up',lx:-.7,...CLAP(t)};
  else if(t<14.4)return;
  else if(t<18.2)s={eyes:'happy',mouth:'grin',brow:'up',lx:-.75,blush:1,...CLAP(t)};
  else if(t<23.96)return;
  else if(t<25.17){s={eyes:'dot',mouth:'smile',brow:'sad',lx:-.4,aL:[-128,560],aR:[128,560]};}
  else if(t<26.97){p=[1.7,0,.5];s={eyes:t<25.5?'dot':'happy',mouth:'smile',brow:t>25.5?'sad':'up',lx:.6,ly:-.5,aL:[-112,560],aR:[lp(112,165,ss(t,25.6,25.9)),lp(560,300+Math.sin(t*12)*24,ss(t,25.6,25.9))]};}
  else if(t<32.5)return;
  else if(t<37.08)s=hug('shut','frown',{tear:t>35.3,tilt:-.07});
  else if(t<38.97)return;
  else if(t<41.7)return;
  else if(t<42.86){p=[.75,0,.6];s=hug('wet','smile',{lx:-.8});}
  else if(t<44.6){p=[1.1,0,.6];const k=ss(t,43.0,43.35);s={eyes:t<43.0?'dot':'shut',mouth:t<43.45&&t>43.05?'O':'smile',brow:'up',blush:1,lx:-.5,aR:t<43.5?[lp(130,34,k),lp(430,305,k),.35,t<43.4?'uva':0]:[46,470,.7],aL:t<43.5?[-112,560]:[-46,470,.7]};}
  else if(t<45.08){p=[.75,0,.6];s=hug('wet','talk',{lx:-.8,tear:1});}
  else if(t<47.05){p=[.62,0,.6];const g=t>46;s={eyes:g?'happy':'wet',mouth:g?'grin':'o',brow:'up',lx:-.8,blush:g,aL:[g?-60:-110,g?450:440,.4,g?'mtorta2':0],aR:[112,560]};}
  else if(t<50.8)s=hug('wet','smile',{lx:-.7});
  else if(t<53.74)return;
  else if(t<55.05)s={eyes:'huge',mouth:'O',brow:'up',lx:.7,ly:-.8,aL:[-150,330],aR:[150,330]};
  else if(t<56.44)return;
  else if(t<59.6){const k=ss(t,56.44,57.0);p=[lp(2.4,.62,k),0,.6];s={eyes:'happy',mouth:t<57.2?'smile':'grin',brow:'up',lx:-.8,blush:1,walk:k<1&&k>0?t*20:0,aL:[-125,470,.35,'plato:'+(t<57.9?11:6)],aR:[118,t>57.3&&t<58?440:560]};}
  else {p=[.66,0,.6];const b=t*8+1.4;s={eyes:'happy',mouth:'grin',brow:'up',lx:-.6,blush:1,bob:-Math.abs(Math.sin(b))*8,aL:[-130,440,.3],aR:[165,280+Math.sin(b)*16]};}
  C('nacho','na',...p,s);}
function vecinos(t){ // Lu and don Ramón
  if(t<HERO||inR(t,16.3,46.9)||inR(t,11.63,12.62)||inR(t,55,59.6))return;
  let a,b,L=[-3.3,0,-.9],M=[-4.3,0,-.9];
  if(inR(t,3,4.26)){L=[-3.0,0,.5];M=[-3.95,0,.3];a={eyes:'wide',mouth:'flat',brow:'skew',lx:.9,aR:hold(12)};b={eyes:'wide',mouth:'o',brow:'up',lx:.9,aL:holdL(12)};}
  else if(inR(t,8.49,9.97)){L=[-3.0,0,.5];const k=ss(t,8.7,8.95),n=t>9.6;a={eyes:n?(t>9.8?'half':'dot'):t<9.05?'shut':'wide',mouth:n?'frown':t<9.05?'O':'o',brow:n?'skew':'up',ly:n?0:-.8,aR:t<9.05?[lp(130,34,k),lp(430,305,k),.35,'uva']:[150,n?540:380],aL:n?[-112,560]:t<9.05?holdL(11):[-150,380]};b=null;}
  else if(inR(t,9.97,11.63)){M=[-3.95,0,.3];const k=ss(t,10.1,10.35),n=t>11.14;b={eyes:n?'shut':t<10.45?'shut':'wide',mouth:n?'frown':t<10.45?'O':'smile',brow:n?'sad':'up',ly:n?.3:-.7,aR:t<10.45?[lp(130,34,k),lp(430,305,k),.35,'uva']:n?[112,560]:[120,170,.3],aL:t<10.45?holdL(11):n?[-112,560]:[-120,170,.3]};}
  else if(t>59.6){L=[-1.75,0,-.5];M=[1.85,0,-.5];const q=t*7;a={eyes:'happy',mouth:'grin',brow:'up',lx:.4,bob:-Math.abs(Math.sin(q))*8,aL:[-150,290],aR:[150,290]};b={eyes:'happy',mouth:'smile',brow:'up',lx:-.4,bob:-Math.abs(Math.sin(q+1))*8,aL:[-150,300],aR:[150,300]};}
  else{const w=inR(t,14.4,16.3)||t>53.7;a={eyes:w?'wide':'dot',mouth:w?'O':'smile',brow:'up',lx:.7,ly:w?-.5:0,aR:w?[150,340]:hold(11)};b={eyes:w?'wide':'dot',mouth:w?'o':'smile',brow:'up',lx:.7,ly:w?-.5:0,aL:w?[-150,340]:holdL(11)};}
  if(a&&!inR(t,9.97,11.63))C('lu','lu',...L,a);if(b)C('ramon','rm',...M,b);}
function dogs(t){ // the puppy, when nobody holds it
  if(t<HERO||inR(t,8.49,12.62)||inR(t,13.4,14.4)||inR(t,18.2,42.86)||inR(t,44.6,53.74)||inR(t,55.05,56.44))return;let p=DOG,o={eyes:'dot',tongue:1};
  if(inR(t,42.86,44.6))p=[.35,0,.8];if(inR(t,56.44,59.6)){p=[lp(2.0,.04,ss(t,56.5,57.1)),Math.abs(Math.sin(t*14))*.07*(t<57.1?1:0),.95];}if(t>=59.6)p=[.02,Math.abs(Math.sin(t*9))*.08,1.0];
  put('dog',...p,g=>{g.clearRect(0,0,CW,CH);perro(g,320,825,t,{...o,wag:16});},t.toFixed(2),{s:.92,gy:0});}
function drawPoof(g,u){g.clearRect(0,0,CW,CH);const r=rnd(9);const e=1-Math.pow(1-u,3);g.save();g.translate(320,600);g.lineJoin='round';const B=[];for(let i=0;i<13;i++){const a=i/13*6.283+r()*.3,d=(60+r()*50)+e*150;B.push([Math.cos(a)*d*1.2,Math.sin(a)*d*.8,(80+r()*40)*(1-u*u)]);}
  g.fillStyle='#8a5a9c';for(const[x,y,q]of B){g.beginPath();g.arc(x,y,Math.max(1,q+9),0,7);g.fill();}for(const[x,y,q]of B){g.fillStyle='#fff4e4';g.beginPath();g.arc(x,y,Math.max(0,q-3),0,7);g.fill();}g.restore();}
const DUST=[[BICI,-2.35,.3,.9],[PUM,-.15,1.4,.6],[CASA,-2.6,-1.9,1.7],[CASA+.03,-.3,-1.9,1.7],[25.55,4,-1.8,1.6],[25.98,2.75,1.3,.6],[26.35,3,.4,.9],[BACK+.62,3,.4,.8],[BACK+1.02,3.2,-1.8,1.5],[BACK+1.04,5,-1.8,1.5]];
function dust(t){DUST.forEach(([a,x,z,s],i)=>{const u=(t-a)/.55;if(u<0||u>=1)return;put('dust'+i,x,(s<1?-.12:-.35)*s,z,g=>drawPoof(g,u),t.toFixed(3),{s,cast:false});});}
// ---------- camera
const SH=[
 {t:-1,p:[-.16,1.42,6.35],l:[-.16,1.42,0],p2:[-.17,1.42,6.15],l2:[-.17,1.42,0]},
 {t:HERO,cut:1,p:[-1.3,1.7,7.4],l:[-1.3,1.55,0],p2:[-1.4,1.6,6.9],l2:[-1.4,1.4,0],sh:BICI},
 {t:3.0,cut:1,p:[-3.45,1.5,5.4],l:[-3.45,1.4,0],p2:[-3.4,1.45,4.9],l2:[-3.4,1.35,0]},
 {t:4.26,cut:1,p:[-1.2,2.9,1.6],l:[-1.7,3.5,-8],p2:[-.4,3.3,1.0],l2:[.2,4.6,-9]},
 {t:5.1,whip:1,p:[2.4,5.0,0],l:[3.4,7.6,-12.5],p2:[2.6,5.6,-1.6],l2:[3.4,7.6,-12.5]},
 {t:6.3,cut:1,p:[-1.0,1.5,5.0],l:[-1.0,1.3,0],p2:[-1.0,1.5,4.6]},
 {t:8.49,cut:1,p:[-3.0,1.5,4.5],l:[-3.0,1.4,0],p2:[-3.0,1.45,4.1],l2:[-3.0,1.36,0]},
 {t:9.97,cut:1,p:[-3.95,1.5,4.3],l:[-3.95,1.4,0],p2:[-3.95,1.45,3.9],l2:[-3.95,1.36,0]},
 {t:11.63,cut:1,p:[-1.0,1.5,4.6],l:[-1.0,1.4,0],p2:[-1.0,1.45,4.1],l2:[-1.0,1.36,0]},
 {t:12.62,cut:1,p:[-.1,1.6,6.9],l:[-.1,1.5,0],p2:[-.1,1.45,6.4],l2:[-.1,1.3,0],sh:PUM},
 {t:13.4,cut:1,p:[-1.0,1.5,4.3],l:[-1.0,1.4,0],p2:[-1.0,1.45,3.9],l2:[-1.0,1.36,0]},
 {t:14.4,cut:1,p:[-1.1,1.0,8.6],l:[-1.2,2.5,-1],p2:[-1.0,1.5,9.6],l2:[-1.0,1.75,-1],sh:CASA},
 {t:16.3,cut:1,p:[.95,1.5,5.0],l:[.95,1.3,0],p2:[.98,1.45,4.2],l2:[.98,1.22,0]},
 {t:18.2,cut:1,p:[-1.65,1.5,4.9],l:[-1.65,1.2,0],p2:[-1.95,1.35,4.0],l2:[-2.0,1.02,0]},
 {t:20.0,cut:1,p:[-2.3,.95,2.6],l:[-2.27,.72,0],p2:[-2.26,.85,1.45],l2:[-2.25,.6,0]},
 {t:21.2,cut:1,p:[-.15,.75,3.9],l:[-.15,.36,1.2],p2:[-.15,.62,2.9],l2:[-.15,.3,1.2]},
 {t:22.44,cut:1,p:[-1.5,2.7,3.0],l:[-1.5,2.6,-3],p2:[-1.38,2.9,2.95],l2:[-1.38,2.85,-3]},
 {t:23.96,cut:1,p:[1.05,1.3,5.0],l:[1.05,.72,0],p2:[1.05,1.15,3.4],l2:[1.05,.62,0]},
 {t:25.17,cut:1,p:[2.95,1.8,9.4],l:[2.95,1.75,0],p2:[3.0,1.9,9.8],l2:[3.0,2.1,0]},
 {t:26.97,cut:1,p:[-1.0,1.5,4.6],l:[-1.0,1.2,0],p2:[-1.0,1.5,4.2]},
 {t:28.4,cut:1,p:[-1.0,1.5,5.0],l:[-1.0,1.5,0],p2:[-1.0,1.5,4.5],l2:[-1.0,1.46,0]},
 {t:31.55,cut:1,p:[-1.0,1.45,4.0],l:[-1.0,1.24,0],p2:[-1.0,1.42,3.3],l2:[-1.0,1.24,0]},
 {t:33.4,whip:1,p:[1.05,1.5,4.9],l:[1.05,1.3,0],p2:[1.05,1.42,3.4],l2:[1.05,1.12,0]},
 {t:37.08,cut:1,p:[-1.0,1.45,3.9],l:[-1.0,1.24,0],p2:[-1.0,1.42,3.5]},
 {t:38.97,cut:1,p:[1.95,1.7,2.6],l:[1.95,.7,.3],p2:[1.95,1.5,2.1]},
 {t:41.7,cut:1,p:[.1,1.5,6.2],l:[.1,1.35,0],p2:[.1,1.45,5.7]},
 {t:42.86,cut:1,p:[1.0,1.5,5.4],l:[1.0,1.5,0],p2:[1.0,1.5,5.0]},
 {t:44.6,cut:1,p:[.75,1.45,4.3],l:[.75,1.25,0],p2:[.75,1.42,4.0]},
 {t:45.08,cut:1,p:[.06,1.5,5.8],l:[.06,1.3,0],p2:[.06,1.45,5.2],l2:[.06,1.28,0]},
 {t:47.05,cut:1,p:[0,1.7,7.2],l:[0,1.7,0],p2:[0,1.65,6.7],l2:[0,1.65,0]},
 {t:49.82,cut:1,p:[2.6,5.4,-1.6],l:[3.4,7.6,-12.5],p2:[2.8,6,-3.4],l2:[3.4,7.9,-12.5]},
 {t:50.8,cut:1,p:[-1.0,1.45,4.2],l:[-1.0,1.24,0],p2:[-1.0,1.42,3.5]},
 {t:52.17,cut:1,p:[-1.0,.7,4.6],l:[-1.0,1.5,0],p2:[-1.0,.8,5.2],l2:[-1.0,1.6,0]},
 {t:53.74,cut:1,p:[.5,1.5,11.6],l:[.5,2.4,0],p2:[1.1,1.7,11.2],l2:[1.1,2.2,0],sh:BACK+1.02},
 {t:55.05,cut:1,p:[-1.0,1.6,6.2],l:[-1.0,1.4,0],p2:[-1.0,1.7,7.2],l2:[-1.0,1.4,0]},
 {t:56.44,cut:1,p:[.05,1.5,6.0],l:[.05,1.3,0],p2:[.05,1.45,5.4],l2:[.05,1.28,0]},
 {t:59.6,cut:1,p:[.02,1.6,6.6],l:[.02,1.95,0],p2:[.02,1.7,7.3],l2:[.02,2.1,0]},
];
