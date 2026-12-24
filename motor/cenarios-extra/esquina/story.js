let SC=1;
// ---------- time (words.json)
const END=DUR,LOOP=63.15,MXX=200;
const inR=(t,a,b)=>t>=a&&t<b;
const RM=[.58,0,.75],RO=[-.52,0,.95],CR=[3.28,0,.75],CM=[2.14,0,.85];
const MINI=t=>inR(t,8.91,12.23)||inR(t,13.86,15.93)||inR(t,22.16,22.74)||inR(t,51.77,53.4)||t>=57.38;
const isFB=t=>inR(t,12.23,13.86)||inR(t,44.52,48.35);
// lap finished: [t, x, y, z, number]
const POOF=[[.35,-.66,.6,60],[13.33,RO[0],RO[2],60],[19.77,RO[0],RO[2],50],[22.8,RO[0],RO[2],40],[31.72,RO[0],RO[2],30],[33.04,RO[0],RO[2],20],[53.48,-.55,.95,50],[54.22,-.55,.95,30],[54.8,-.55,.95,20]];
const age=t=>t<.42?'r70':t<12.23?'r60':t<13.4?'r70':t<19.84?'r60':t<22.87?'r50':t<31.79?'r40':t<33.11?'r30':'r20';
const hage=t=>t<53.55?'ramonB':t<54.29?'m50':t<54.87?'m30':'m20';
const SUIT=[118,520,.4,'suit'],SUITL=[-128,520,.4,'suit'];
function acts(t){
  const mini=MINI(t);let lap=0,out3=0,bag=null;
  if(t<12.23)lap=ss(t,9.1,11.7);else if(t<15.93)lap=1;else if(t<23)lap=cl((t-22.16)/.55);else if(t<53.4)lap=((t-51.77)/.54)%1;else out3=cl((t-58.0)/2.2);
  if((inR(t,38.05,41.5)||inR(t,42.95,44.52))){const k=cl((t-38.1)/.32),y=t<38.42?lp(.75,0,k*k):Math.abs(Math.sin((t-38.42)*13))*.13*Math.exp(-(t-38.42)*7);const o=t>42.9?2.2:back(cl((t-38.86)/.35))*2.2;bag=[2.72,y,1.9,.12,o,t<38.42?-.5*(1-k):0];}
  const shut=t<35.2?0:ss(t,35.25,36.25);
  const fw=t>=60?[60.1,60.5,60.95,61.4,61.8,62.2,62.6,63,63.4,63.8].map((a,i)=>[a,MXX+4.85+[-3.4,3.6,-1.2,2.4,-4.2,4.4,.4,-2.6,3,-.6][i],[9.6,10.6,12.2,9,11.4,12,10,12.6,11.5,9.4][i],-26,2.3]):[];
  stepEsquina(PL,t,{shut:isFB(t)?0:shut,lap,out:out3,bag,fw,mini});
  SC=1;if(mini){miniActs(t,lap);SC=1;return;}
  rosa(t);ramon(t);crowd(t);poofs(t);
}
function miniActs(t,lap){SC=t<57?1.75:1.2;
  if(t>=57.38){const k=cl((t-57.5)/(63.4-57.5));const P=u=>u<.12?[lp(2.6,4.85,u/.12),4.85]:u<.42?[4.85,lp(4.85,-4.85,(u-.12)/.3)]:[4.85,lp(-4.85,-15.5,(u-.42)/.58)];
    const turn=ss(t,57.5,58.1);const[x,z]=P(k);const o=.53;const b=t*13;
    C('m20','ms',MXX+x-o,0,z,{walk:b,eyes:t<59?'happy':'dot',mouth:'smile',brow:'up',lx:.7,blush:1,aL:SUITL,aR:[118,520,.2]},0);
    C('r20','rs',MXX+x+o,0,z,{walk:b+1.5,eyes:t<59?'happy':'happy',mouth:'grin',brow:'up',lx:-.6,blush:1,aL:[-118,520,.2]},0);return;}
  const he=t>50,[x,z]=loopPos(t>13.8&&t<16?.05:lap);const who=he?'ramonB':t<15.93?(t<12?'r70':'r60'):'r50';
  C(who,'mw',MXX+x,0,z+(Math.abs(z)>4?.35:0),{walk:t*(he||t>20?26:15),eyes:'happy',mouth:he?'grin':'smile',brow:'up',lx:.5,sweat:he,aR:SUIT},0);
  if(he)C('r20','mr',MXX+2.2,0,7.0,{eyes:'happy',mouth:'grin',brow:'up',lx:-.5,blush:1,aL:[-150,300+Math.sin(t*14)*30],aR:[150,300-Math.sin(t*14)*30]},0);}
const NOAM={eyes:'happy',mouth:'smile',brow:'up',blush:1};
function rosa(t){let p=RO,s,who=age(t),w=0;const suit=SUIT;const arr=(a,x0=-1.7,d=.42)=>{const k=ss(t,a-d,a);w=k<1&&k>0?t*22:0;return[lp(x0,RO[0],k),0,RO[2]];};
  if(t<1.77){p=[-.66,0,.6];s=t<.42?{eyes:'dot',mouth:'smile',brow:'up',lx:.5,aL:SUITL}:{eyes:t<.9?'wide':'happy',mouth:t<.9?'O':'grin',brow:'up',lx:.1,aL:SUITL,aR:[lp(112,150,ss(t,.5,.8)),lp(560,360,ss(t,.5,.8))],sq:.1*Math.exp(-(t-.42)*6)*Math.cos((t-.42)*28)};}
  else if(t<3.72){const h=ss(t,1.9,2.2);s={eyes:t<2.4?'wide':'happy',mouth:t<2.4?'o':'grin',brow:'up',lx:t<2.4?-.6:.1,ly:t<2.4?.6:0,blush:1,aL:[lp(-112,-165,h),lp(560,330+Math.sin(t*9)*10,h)],aR:suit,bob:t>3.17?-Math.abs(Math.sin((t-3.17)*9))*14:0};}
  else if(t<5.94)return;
  else if(t<7.4){p=[lp(1.25,2.45,(t-5.94)/1.46),0,1.0];s={...NOAM,walk:t*13,lx:.8,aL:SUITL};}
  else if(t<12.23)return;
  else if(t<13.86){p=arr(13.2,-1.5,.95);s=t<13.4?{...NOAM,lx:.5,walk:w,aR:suit}:{eyes:'wide',mouth:'O',brow:'up',lx:0,aR:suit,aL:[-160,340],sq:.1*Math.exp(-(t-13.4)*6)*Math.cos((t-13.4)*28)};}
  else if(t<16.64){const k=ss(t,15.95,16.2);s={eyes:'dot',mouth:t>15.93&&t<16.55?'talk':'smile',brow:'up',lx:.9,blush:1,aL:SUITL,aR:[lp(112,205,k),lp(560,430,k),.2]};}
  else if(t<18.03)return;
  else if(t<19.3){p=[lp(1.2,2.7,(t-18.03)/1.27),0,1.0];s={eyes:'dot',mouth:t<18.5?'flat':'smile',brow:'',lx:.8,walk:t*15,aL:SUITL};}
  else if(t<21.52){p=arr(19.7);const k=ss(t,21.0,21.2);s=t<19.84?{...NOAM,walk:w,lx:.6,aL:SUITL}:t<21?{eyes:t<20.3?'wide':'happy',mouth:t<20.3?'O':'grin',brow:'up',lx:t<20.3?0:.5,aL:SUITL,blush:1}:{eyes:'dot',mouth:'talk',brow:'up',lx:.9,aL:SUITL,aR:[lp(112,205,k),lp(560,430,k),.2]};}
  else if(t<22.16)return;
  else if(t<24.86){p=arr(22.74,-1.5,.12);s={eyes:t<23.1?'wide':'wet',mouth:t<23.1?'o':'frown',brow:t<23.1?'up':'sad',lx:.8,aL:SUITL};if(t>23.6)return;}
  else if(t<31.65)return;
  else if(t<33.62){s=t<33.11?{eyes:'wet',mouth:'frown',brow:'sad',lx:.6,aL:SUITL}:{eyes:t<33.35?'wide':'wet',mouth:t<33.35?'o':'frown',brow:'sad',lx:.8,tear:t>33.2,aL:SUITL};}
  else if(t<35.15){p=[lp(-1.0,-.55,0),0,.6];if(t<34.43)p=[lp(1.4,2.6,(t-33.62)/.81),0,1.0];else return;s={eyes:'wet',mouth:'frown',brow:'sad',lx:.8,walk:t*12,aL:SUITL};}
  else if(t<37.06)return;
  else if(t<38.05){p=CR;const g=t>37.35;s={eyes:g?'huge':'wet',mouth:g?'O':'frown',brow:g?'up':'sad',lx:g?-.8:.7,walk:g?0:t*12,aL:[-132,520,.4,g&&t>37.9?0:'suit']};}
  else if(t<44.52){p=CR;s={eyes:t<39.6?'wide':'wet',mouth:t<38.9?'O':t<41.5?'frown':t<43?'cry':'wavy',brow:t<38.9?'up':'sad',lx:-.7,ly:t<39.6?.7:.1,tear:t>41.5,aL:t>41.5?[-52,500,.6]:[-120,540],aR:t>41.5?[52,500,.6]:[120,540]};}
  else if(t<48.35){[['r60',-1.75,44.6],['r50',-.9,45.72],['r40',-.05,46.55],['r30',.8,47.15],['r20',1.65,47.42]].forEach(([k,x,a],i)=>{if(t<a)return;const q=back(cl((t-a)/.25)),cr=i>1;
      C(k,'L'+k,x,0,.6-(i%2)*.25,{eyes:cr?'wet':'dot',mouth:t<a+.6?'talk':i<1?'smile':cr?'frown':'flat',brow:cr?'sad':'up',lx:.6,tear:i>2,sq:(1-q)*.6,aL:SUITL,aR:[190,430,.2]});});return;}
  else if(t<50.45)return;
  else if(t<51.77){p=CR;s={eyes:t<51?'wet':'wide',mouth:t<51?'wavy':'o',brow:'up',lx:-.8,tear:t<51.2,aL:[-112,550]};}
  else if(t<55.42){p=[.58,0,.75];const b=t*12;s={eyes:'happy',mouth:'grin',brow:'up',lx:-.7,blush:1,bob:-Math.abs(Math.sin(b))*10,aL:[-160,300+Math.sin(b)*30],aR:[160,300-Math.sin(b)*30]};}
  else {p=[.58,0,.75];const j=t>56.85?Math.abs(Math.sin((t-56.85)*9))*.16:0;const h=t>56.85;p=[p[0],j,p[2]];s={eyes:h?'happy':'wet',mouth:h?'shout':'smile',brow:'up',lx:-.7,blush:1,tear:!h,aL:h?[-165,250]:[-60,500,.6],aR:h?[165,250]:[60,500,.6]};}
  C(who,'ro',...p,s,p[1]?0:undefined);}
function ramon(t){let p=RM,s,who=t<35.15?'ramon':hage(t);
  if(t<1.77){p=[.27,0,1.72];s={eyes:'huge',mouth:'O',brow:'up',lx:-.85,aL:[-150,330],aR:[150,330],bob:Math.sin(t*4)*3};}
  else if(t<3.72)return;
  else if(t<5.94){p=[.1,0,.75];const r=Math.sin(t*16);s={eyes:t<4.5?'huge':'shut',mouth:t<4.5?'O':'wavy',brow:'up',lx:t<4.5?-.7:0,sweat:1,tiltAdd:t>4.5&&t<5.4?r*.06:0,aL:t<4.5?[-140,350]:[-78,290+r*8,.6],aR:t<4.5?[140,350]:[78,290-r*8,.6]};if(t>5.4)s={eyes:'huge',mouth:'O',brow:'up',lx:.8,sweat:1,aL:[-140,350],aR:[140,350]};}
  else if(t<7.4){p=[.05,0,-.2];s={eyes:'wide',mouth:'o',brow:'skew',lx:.9};}
  else if(t<12.23)return;
  else if(t<13.86){s={eyes:t<13.4?'happy':'huge',mouth:t<13.4?'smile':'O',brow:'up',lx:-.8};}
  else if(t<18.03){const k=ss(t,17.25,17.5);s=t<16.64?{eyes:'dot',mouth:'smile',brow:'skew',lx:-.8,sweat:1}:{eyes:t<17.3?'happy':'dot',mouth:t<17.2||inR(t,17.33,18)?'talk':'smile',brow:'up',lx:t<17.3?-.7:.7,sweat:t>17.3,aL:t<17.3?[-150,340+Math.sin(t*14)*12]:[-112,560],aR:[lp(112,190,k),lp(560,420,k),.2]};}
  else if(t<19.3)return;
  else if(t<21.52){s={eyes:'wide',mouth:'o',brow:'up',lx:-.8,sweat:t>20.5};}
  else if(t<22.16){s={eyes:'half',mouth:'talk',brow:'skew',lx:.7,sweat:1,aL:[-150,350],aR:[180,430,.2,'mug']};}
  else if(t<23.6){s={eyes:'huge',mouth:'O',brow:'up',lx:-.8,sweat:1};}
  else if(t<27.91){p=[0,0,.75];const n=t<24.86?0:t<25.6?1:t<26.22?2:3;s={eyes:t<24.86?'dot':t<26.22?'wide':'huge',mouth:t<24.86?'zip':t<26.22?'o':t<27.03?'O':'cry',brow:t<26.22?'skew':'sad',lx:t<24.86?.3:0,ly:t<24.86?.3:-.9,sweat:n>1,tear:t>27.03,aL:t>27.03?[-140,340]:[-90,470+Math.sin(t*12)*8,.6],aR:t>27.03?[140,340]:[66,460,.6]};}
  else if(t<29.32){s={eyes:'wide',mouth:'wavy',brow:'sad',lx:sw(t,[[27.9,.8],[28.3,-.8],[28.7,.8],[29,-.6]]),sweat:1,aR:[150,440+Math.sin(t*18)*12,.3,'mug'],aL:[-150,440-Math.sin(t*18)*12]};}
  else if(t<31.65)return;
  else if(t<33.62){s={eyes:t<33?'wet':'huge',mouth:t<33?'frown':'O',brow:'sad',lx:-.85,sweat:1};}
  else if(t<34.43)return;
  else if(t<35.15){p=[0,0,.75];s={eyes:'angry',mouth:'zip',brow:'angry',lx:.5,aL:[-60,470,.6],aR:[60,470,.6]};}
  else if(t<36.39){p=[0,0,-1.05];const k=ss(t,35.25,36.2);s={eyes:'squint',mouth:'zip',brow:'angry',aL:[lp(-205,-170,k),lp(70,540,k),.2],aR:[lp(205,170,k),lp(70,540,k),.2],sq:.08*k,sweat:1};}
  else if(t<37.06){p=[lp(-.4,1.6,(t-36.39)/.67),Math.abs(Math.sin(t*16))*.08,1.0];s={eyes:'wide',mouth:'shout',brow:'sad',lx:.9,lean:.5,tiltAdd:.1,walk:t*26,sweat:1,aL:[-150,430+Math.sin(t*26)*50],aR:[160,430-Math.sin(t*26)*50]};}
  else if(t<38.05){const k=ss(t,37.06,37.35);p=[lp(1.2,CM[0],k),0,CM[2]];s={eyes:'wet',mouth:k<1?'shout':'O',brow:'sad',lx:.8,walk:k<1?t*26:0,sweat:1,aR:[lp(150,190,k),430,.2],lean:.2};}
  else if(t<44.52){p=CM;s={eyes:t<41?'wide':'wet',mouth:t<41?'o':t<43.2?'frown':'cry',brow:t<41?'up':'sad',lx:t<41.5?.6:.8,ly:t<41.5?.8:0,tear:t>42.9,aL:[-112,560],aR:t>42.95?[60,500,.6]:[130,470]};}
  else if(t<48.35)return;
  else if(t<50.45){p=CM;s={eyes:'wet',mouth:t<49.6?'frown':'talk',brow:'sad',lx:lp(.5,0,ss(t,49,49.5)),ly:.4,tear:1,hy:8,aL:[-108,570],aR:[108,570]};}
  else if(t<51.77){p=CM;const k=ss(t,50.6,51.1);s={eyes:t<51?'wet':'angry',mouth:t<51?'zip':'smile',brow:t<51?'sad':'angry',lx:.7,sq:.12*Math.sin(Math.PI*k),aR:[lp(150,135,k),lp(600,500,k),.3,k>.35?'suit':0],aL:[-112,560]};}
  else{const L=[[53.48,.16],[54.22,.2],[54.8,.2]];let k=1;for(const[a,d]of L)if(t>=a-d&&t<a)k=(t-a+d)/d;p=[lp(-1.6,-.55,k),0,.95];const a=ss(t,56.2,56.45);
    s=t<54.87?{eyes:t<53.5?'happy':'wide',mouth:'grin',brow:'up',lx:.5,walk:k<1?t*26:0,aL:SUITL,blush:1}:t<55.5?{eyes:'wide',mouth:'O',brow:'up',lx:0,aL:SUITL,aR:[150,340]}:{eyes:t<56.85?'dot':'happy',mouth:inR(t,56.24,56.8)?'talk':t<56.85?'smile':'grin',brow:'up',lx:.9,blush:1,aL:SUITL,aR:[lp(112,205,a),lp(560,430,a),.2]};}
  C(who,'ra',...p,s,p[1]?0:undefined);}
function crowd(t){if(t>=36.39||inR(t,29.3,31.65)||inR(t,44.52,48.35)||t<1.77)return;const wait=inR(t,16.64,18.03)||inR(t,27.9,29.4);const shut=t>35.15;
  [['x1',1.5,-.35],['x5',2.2,-.75],['x3',2.9,-.35]].forEach(([w,x,z],i)=>{
    if(inR(t,5.94,7.4)&&i<3||inR(t,18,19.3)&&i<3||inR(t,33.6,34.43)&&i<3||t<16&&t>12.2&&i>2)return;if(shut&&i%2)return;
    const b=t*6+i*1.3;const s={eyes:shut?'wide':wait?(i%2?'angry':'half'):'dot',mouth:shut?'O':wait&&i%2===0?'shout':'flat',brow:shut?'up':wait?'angry':'',lx:x<0?.7:-.7,aL:wait?[-150,360+Math.sin(b)*30]:[-112,555],aR:wait&&i%2?[150,360-Math.sin(b)*30]:[112,555]};
    C(w,w,x,0,z,s,0);});}
function drawPoof(g,u){g.clearRect(0,0,CW,CH);const r=rnd(9);const e=1-Math.pow(1-u,3);g.save();g.translate(320,470);g.lineJoin='round';
  const B=[];for(let i=0;i<13;i++){const a=i/13*6.283+r()*.3,d=(70+r()*60)+e*150;B.push([Math.cos(a)*d*.9,Math.sin(a)*d*1.35,(95+r()*45)*(1-u*u)]);}if(u<.3)for(let i=0;i<5;i++)B.push([(r()-.5)*160,(r()-.5)*420,150*(1-u*2)]);
  g.fillStyle='#e0559a';for(const[x,y,q]of B){g.beginPath();g.arc(x,y,Math.max(1,q+9),0,7);g.fill();}for(const[x,y,q]of B){g.fillStyle='#fff';g.beginPath();g.arc(x,y,Math.max(0,q-3),0,7);g.fill();}
  for(let i=0;i<12;i++){const a=i/12*6.283+.2,d=120+e*(150+r()*60);const x=Math.cos(a)*d*.85,y=Math.sin(a)*d*1.25,q=30*(1-u*.7);g.save();g.translate(x,y);g.rotate(u*3+i);g.fillStyle='#ffd23e';g.strokeStyle=INK;g.lineWidth=6;g.beginPath();for(let j=0;j<8;j++){const z=j%2?q*.36:q;g.lineTo(Math.cos(j*.785)*z,Math.sin(j*.785)*z);}g.closePath();g.stroke();g.fill();g.restore();}
  g.restore();}
function poofs(t){for(const[a,x,z]of POOF){const u=(t-a)/.5;if(u<0||u>=1)continue;put('poof',x,0,z+.25,g=>drawPoof(g,u),t.toFixed(3),{s:1.12,cast:false});}}
// ---------- the open suitcase, full screen
function maleta(g,u,t){const e=back(cl(u/.3));g.save();g.translate(W/2,860);g.scale(lp(.5,1,e)*(1+u*.03),lp(.5,1,e)*(1+u*.03));g.rotate(-.03+Math.sin(t*2)*.008);g.lineJoin=g.lineCap='round';const R=(x,y,w,h,r,f,l=16)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=f;g.fill();if(l){g.lineWidth=l;g.strokeStyle=INK;g.stroke();}};
  R(-470,-520,940,470,50,'#9a5a30',20);R(-425,-478,850,400,30,'#ffd9e4',10);g.fillStyle='rgba(224,85,154,.35)';for(let i=0;i<9;i++)for(let j=0;j<4;j++){g.beginPath();g.arc(-380+i*95,-430+j*100,13,0,7);g.fill();}
  // ticket in the lid
  g.save();g.translate(0,-275);g.rotate(.05);R(-250,-110,500,220,18,'#fff3cf',13);g.fillStyle='#1f4fa8';g.font='92px Lilita';g.textAlign='center';g.fillText('AL MAR',-10,-5);g.fillStyle='#e2141f';g.font='66px Lilita';g.fillText('2 BOLETOS',-10,78);g.restore();
  R(-470,-50,940,560,50,'#9a5a30',20);R(-425,-8,850,470,30,'#ffd9e4',10);g.fillStyle='#5a2f1a';for(const x of[-330,250]){g.fillRect(x,462,80,40);}
  // her folded dress, small, on the left
  R(-395,40,240,380,30,'#e8559c',14);g.fillStyle='#fff';for(let i=0;i<3;i++)for(let j=0;j<5;j++){g.beginPath();g.arc(-340+i*65,90+j*70,12,0,7);g.fill();}
  // his shirt: orange, suspenders, collar
  g.beginPath();g.moveTo(-70,40);g.lineTo(340,40);g.quadraticCurveTo(395,60,395,150);g.lineTo(395,300);g.lineTo(330,300);g.lineTo(330,425);g.lineTo(-60,425);g.lineTo(-60,300);g.lineTo(-125,300);g.lineTo(-125,150);g.quadraticCurveTo(-125,60,-70,40);g.closePath();g.fillStyle='#f08a1d';g.fill();g.lineWidth=16;g.strokeStyle=INK;g.stroke();
  g.strokeStyle='#7d1f2e';g.lineWidth=30;for(const x of[20,250]){g.beginPath();g.moveTo(x,52);g.lineTo(x,412);g.stroke();}
  g.beginPath();g.moveTo(60,28);g.lineTo(135,120);g.lineTo(210,28);g.closePath();g.fillStyle='#fff';g.fill();g.lineWidth=12;g.strokeStyle=INK;g.stroke();g.fillStyle='#fff';for(const y of[170,240,310]){g.beginPath();g.arc(135,y,13,0,7);g.fill();g.lineWidth=6;g.stroke();}
  // name tag
  const k=pop(t,40.92);if(k>0){g.save();g.translate(135,225);g.scale(k,k);g.rotate(-.07);R(-215,-72,430,144,20,'#fff',14);g.fillStyle='#e2141f';g.font='104px Lilita';g.textAlign='center';g.textBaseline='middle';g.fillText('RAMÓN',0,6);g.restore();}
  g.restore();}
// ---------- camera
const M3=(x,y,z)=>[MXX+x,y,z];
const C0={p:[-.16,1.42,6.15],l:[-.16,1.42,0]};
const SH=[
 {t:-1,...C0,p2:[-.18,1.42,5.9],l2:[-.18,1.42,0]},
 {t:1.77,cut:1,p:[-.5,1.45,3.9],l:[-.5,1.3,0],p2:[-.5,1.42,3.35],l2:[-.5,1.24,0]},
 {t:3.72,cut:1,p:[.1,1.45,3.4],l:[.1,1.2,0],p2:[.1,1.42,3.0],l2:[.1,1.2,0]},
 {t:5.94,cut:1,p:[1.0,1.5,5.4],l:[1.0,1.35,0],p2:[1.9,1.45,5.0],l2:[2.0,1.35,0]},
 {t:7.4,cut:1,p:[0,3.4,4.6],l:[0,4.35,-2],p2:[0,2.6,5.6],l2:[0,3.5,-2]},
 {t:8.91,whip:1,p:M3(0,28.5,21.4),l:M3(0,0,-.2),p2:M3(0,26.8,20),l2:M3(0,0,0)},
 {t:12.23,cut:1,p:[.02,1.5,5.8],l:[.02,1.4,0],p2:[-.2,1.45,4.9],l2:[-.15,1.4,0]},
 {t:13.86,cut:1,p:M3(0,24,20),l:M3(0,0,-.6),p2:M3(0,22.5,18.6),l2:M3(0,0,-.6)},
 {t:15.93,cut:1,p:[-.44,1.45,3.9],l:[-.44,1.22,0],p2:[-.4,1.42,3.6]},
 {t:16.64,cut:1,p:[.7,1.45,3.8],l:[.66,1.22,0],p2:[1.02,1.5,4.3],l2:[1.05,1.3,0]},
 {t:18.03,cut:1,p:[1.5,1.6,5.2],l:[1.5,1.3,0],p2:[2.5,1.4,4.8],l2:[2.6,1.3,0]},
 {t:19.3,cut:1,p:[-.08,1.5,6.1],l:[-.08,1.4,0],p2:[-.1,1.45,5.6],sh:19.8},
 {t:21.0,cut:1,p:[-.46,1.45,3.9],l:[-.46,1.22,0],p2:[-.42,1.42,3.6]},
 {t:21.52,cut:1,p:[.72,1.45,3.6],l:[.72,1.22,0],p2:[.76,1.45,3.3]},
 {t:22.16,cut:1,p:M3(0,28.5,21.4),l:M3(0,0,-.2),p2:M3(0,27,20.2)},
 {t:22.74,cut:1,p:[-.1,1.5,4.9],l:[-.12,1.4,0],p2:[-.45,1.45,3.6],l2:[-.5,1.25,0],sh:22.83},
 {t:23.6,cut:1,p:[0,1.6,5.7],l:[0,1.42,0],p2:[0,1.55,5.3],l2:[0,1.42,0],sh:27.05},
 {t:27.91,cut:1,p:[1.5,2.0,7.0],l:[1.3,1.35,-.4],p2:[.7,1.8,6.2],l2:[.7,1.35,-.4]},
 {t:29.32,cut:1,p:[2.0,2.4,3.4],l:[2.5,2.55,-2.2],p2:[2.5,2.65,1.2],l2:[2.6,2.68,-2.2]},
 {t:31.65,cut:1,p:[-.08,1.5,6.0],l:[-.08,1.4,0],p2:[-.16,1.45,5.3],l2:[-.16,1.36,0],sh:33.07},
 {t:33.62,cut:1,p:[1.7,1.55,5.0],l:[1.7,1.3,0],p2:[2.4,1.5,4.9],l2:[2.4,1.3,0]},
 {t:34.43,cut:1,p:[0,1.4,3.7],l:[0,1.08,0],p2:[0,1.4,3.1]},
 {t:35.15,cut:1,p:[0,1.6,4.2],l:[0,1.12,-1.5],p2:[0,1.4,3.3],l2:[0,1.08,-1.5],sh:36.2},
 {t:36.39,cut:1,p:[-.2,1.3,4.5],l:[-.1,1.2,0],p2:[1.4,1.3,4.3],l2:[1.6,1.2,0],sh:36.42},
 {t:37.06,cut:1,p:[2.74,1.5,6.7],l:[2.74,1.38,0],p2:[2.74,1.45,6.5]},
 {t:38.05,cut:1,p:[2.72,2.5,6.4],l:[2.72,.95,.6],p2:[2.72,2.6,5.9],l2:[2.72,.85,.8],sh:38.42},
 {t:39.59,cut:1,p:[2.72,2.2,4.1],l:[2.72,.3,1.8],p2:[2.72,2.0,3.3],l2:[2.72,.2,1.8]},
 {t:41.5,cut:1,p:[3.28,1.45,3.9],l:[3.28,1.2,0],p2:[3.28,1.42,3.3]},
 {t:42.95,cut:1,p:[2.74,2.1,6.8],l:[2.74,1.15,0],p2:[2.74,1.95,6.3],l2:[2.74,1.2,0]},
 {t:44.52,cut:1,p:[-1.75,1.5,4.4],l:[-1.75,1.4,0],p2:[-1.75,1.5,4.2],l2:[-1.7,1.4,0]},
 {t:45.6,p:[-1.3,1.5,5.4],l:[-1.3,1.45,0],p2:[-1.25,1.5,5.6],l2:[-1.25,1.45,0],d:.35},
 {t:46.42,p:[-.85,1.6,7.4],l:[-.85,1.5,0],p2:[-.75,1.6,7.8],l2:[-.75,1.5,0],d:.4},
 {t:47.05,p:[0,1.7,12.0],l:[0,1.6,0],p2:[0,1.7,12.6],l2:[0,1.6,0],d:.5},
 {t:48.35,cut:1,p:[2.14,1.5,4.2],l:[2.14,1.25,0],p2:[2.14,1.42,3.2],l2:[2.14,1.18,0]},
 {t:50.45,cut:1,p:[2.74,1.45,6.8],l:[2.74,1.25,0],p2:[2.74,1.45,6.4],l2:[2.74,1.25,0]},
 {t:51.77,cut:1,p:M3(0,28.5,21.4),l:M3(0,0,-.2),p2:M3(0,26.8,20),l2:M3(0,0,0)},
 {t:53.4,cut:1,p:[-.08,1.5,6.1],l:[-.08,1.4,0],p2:[-.1,1.45,5.7],sh:53.5},
 {t:54.14,cut:1,p:[-.25,1.5,4.9],l:[-.25,1.4,0],p2:[-.28,1.45,4.5],sh:54.24},
 {t:54.72,cut:1,p:[-.5,1.45,4.2],l:[-.5,1.28,0],p2:[-.5,1.42,3.7],sh:54.82},
 {t:55.42,cut:1,p:[-.4,1.45,4.1],l:[-.4,1.22,0],p2:[-.44,1.42,3.6],l2:[-.44,1.2,0]},
 {t:56.85,cut:1,p:[.58,1.5,4.2],l:[.58,1.45,0],p2:[.58,1.45,3.7]},
 {t:57.38,cut:1,p:M3(4.1,7.5,15),l:M3(4.1,-.6,4.6),p2:M3(4.6,6.0,9.5),l2:M3(4.85,1.2,-6)},
 {t:60.0,p:M3(4.75,4.0,3.0),l:M3(4.85,3.6,-14),p2:M3(4.85,3.2,-3.4),l2:M3(4.85,3.9,-20),d:.9},
];
