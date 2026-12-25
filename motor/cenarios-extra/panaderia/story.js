let SC=1;const END=DUR;
const inR=(t,a,b)=>t>=a&&t<b;
const RM=[];const remap=t=>t;let ST;
const K=.94,Z=-.35,GT='#7d93ea';
const P_=(sc,who,key,x,y,z,s,gy,tint)=>{SC=sc;C(who,key,x,y+(key[0]==='p'||ST.mesa===0?0:.2),z,s,gy,tint);SC=1;};
const TO=(x,s,z=Z,y=0,ti)=>P_(K,'tomi','to',x,y,z,s,0,ti),NA=(x,s,z=Z,y=0,ti)=>P_(K,'nacho','na',x,y,z,s,0,ti),LU=(x,s,z=Z,y=0,ti)=>P_(K,'lu','lu',x,y,z,s,0,ti),RA=(x,s,z=Z-.05,y=0,ti)=>P_(1.06,'ramon','ra',x,y,z,s,0,ti);
const[XR,XN,XT,XL]=SEATS;
const it=(k,key,x,y,z,s,f,sig=k)=>put('it_'+key,x,y,z,g=>{g.clearRect(0,0,CW,CH);f(g);},sig,{s});
const doll=(x,z,y=TOP)=>it('rey','rey',x,y-.02,z,.5,g=>rey(g,320,700,3));
const UP=(t,i=0)=>[-150,300+Math.sin(t*9+i)*26],UPR=(t,i=0)=>[150,300+Math.sin(t*9+i+1)*26];
const passers=(t,ti)=>{[['x3',-3.6,-1.9,1],['x2',3.5,-2.1,-1]].forEach(([w,x,z,d],i)=>P_(.92,w,'ps'+i,x+Math.sin(t*.35+i)*.25*d,0,z,{eyes:'happy',mouth:'smile',brow:'up',lx:-d*.4},0,ti));};
const SB=[[0,17.72],[1,18.2],[19,18.66]],SCH=[17.5,17.62,17.95,18.1,18.42,18.55];
const wow={eyes:'huge',mouth:'O',brow:'up'},lau=(t,i)=>({eyes:'happy',mouth:'grin',brow:'up',bob:Math.abs(Math.sin(t*11+i))*-12,tilt:Math.sin(t*7+i)*.06});
const POOF=[[2.32,XN,1.0],[7.3,XN,1.0],[37.6,XT,1.0],[48.35,XL,1.0],[50.95,XL,1.0],[56.95,XT,1.0]].map(([a,x,y])=>[a,x,y+.2]);
function cover(t,van){
  NA(XN,{eyes:'huge',mouth:'O',brow:'up',lx:.35,ly:-.1,van,bob:0,tilt:-.03,aL:[-160,395],aR:[92,470,.5]},Z);
  TO(XT,{eyes:'huge',mouth:'shout',brow:'up',lx:-.7,bob:0,tilt:.06,aL:[-160,330],aR:[160,330]});}
function acts(t){ST={ch:SCH,bites:SB};
  if(t<1.15){cover(t,.3+.04*Math.sin(t*9)*ss(t,0,.3));passers(0);return stage(t);}
  if(t<4.86){passers(t);RA(XR,{...(t>2.3?wow:{eyes:'dot',mouth:'smile'}),lx:.7});
    if(t<1.95){const h=t>1.62;NA(XN,{eyes:h?'happy':'wink',mouth:h?'grin':'smirk',brow:'up',lx:.3,aL:[-105,470],aR:h?[70,480,.4]:[lp(150,110,ss(t,1.35,1.62)),lp(420,470,ss(t,1.35,1.62)),.4,'rey']});}
    else if(t<2.75)NA(XN,{eyes:'huge',mouth:'O',brow:'up',lx:.3,van:lp(.27,1,ss(t,1.95,2.6)),aL:[-160,395],aR:[92,470,.5],tilt:Math.sin(t*40)*.02});
    const g=t>2.95,q=Math.sin((t-2.95)*7);TO(XT,g?{eyes:t<4.2?'wide':'huge',mouth:t<4.2?'o':'wavy',brow:'up',lx:-.8,ly:.3+q*.3,lean:-.35,aL:[-250+q*60,430+q*40,.3],aR:[130,470]}:{...wow,mouth:t>2.2?'shout':'smile',eyes:t>2.2?'huge':'dot',lx:-.7,aL:t>2.2?[-160,330]:[-110,480],aR:t>2.2?[160,330]:[110,480]});return stage(t);}
  if(t<8.5){passers(t);const b=t>7.25,k=ss(t,5.5,6.1);RA(XR,{eyes:b?'huge':'wide',mouth:b?'O':'o',brow:'up',lx:.7});
    TO(XT,{eyes:b?'happy':t<6.5?'angry':'wide',mouth:b?'grin':inR(t,6.5,7.1)?'shout':'zip',brow:b?'up':'angry',lx:-.7,lean:-.12,aR:[115,480],aL:[lp(-110,-178,k),lp(480,448,k),.3,b?'rey':0]});
    if(b)NA(XN,{eyes:t<7.9?'huge':'happy',mouth:t<7.9?'O':'grin',brow:'up',lx:.5,van:1-ss(t,7.25,7.75),aR:[lp(150,120,ss(t,7.8,8.1)),lp(440,480,ss(t,7.8,8.1)),.3],aL:t>7.9?UP(t):[-110,480],bob:t>7.9?-Math.abs(Math.sin(t*10))*16:0});return stage(t);}
  if(t<15.6){passers(t);const tk=inR(t,10.27,15.45),p=t<10.2;NA(XN,{eyes:'wide',mouth:'o',brow:'up',lx:-.8});TO(XT,{eyes:'wide',mouth:'flat',brow:'up',lx:-.8});
    const h=t>11.98&&t<14;RA(XR,{eyes:p?'huge':'wide',mouth:p?'wavy':tk?'talk':'flat',brow:p?'sad':'up',sweat:1,lx:p?0:.4,tilt:p?Math.sin(t*46)*.014:.03,aL:[-116,470],aR:t<11.9?[118,470]:t<12.6?[150,400,.3,'rey']:t<14.6?[90,470,.4]:[165,390,.3,'rey']});return stage(t);}
  if(t<19.4){const L=t<16.75,h=t>17.55;passers(t);doll(-.95,.95);
    RA(XR,L?lau(t,0):{...wow,eyes:h?'huge':'wide',mouth:h?'O':'o',lx:.8,sweat:h});NA(XN,L?{...lau(t,1),aL:UP(t)}:{...wow,mouth:h?'shout':'o',eyes:h?'huge':'dot',lx:.8,aL:h?[-150,340]:0,aR:h?[150,340]:0});TO(XT,L?{...lau(t,2),aR:[130,360]}:{...wow,eyes:h?'huge':'dot',mouth:h?'O':'o',lx:.8,aL:h?[-150,360]:0});return stage(t);}
  if(t<24.83){passers(t);const f=t>22.85;if(t<35)doll(-.95,.95);RA(XR,{eyes:f?'huge':'wide',mouth:f?'O':'flat',brow:'up',lx:f?.8:.3,ly:f?0:.4,sweat:f});NA(XN,{eyes:f?'huge':'dot',mouth:f?'wavy':'flat',brow:f?'up':'skew',lx:f?.8:-.4,ly:f?0:.6});TO(XT,{eyes:f?'huge':'half',mouth:f?'o':'flat',brow:f?'up':'skew',lx:f?.8:t<21.3?-.6:.5,ly:f?0:.5,aR:f?0:[80,360,.6]});return stage(t);}
  if(t<27.7){passers(t);doll(-.95,.95);RA(XR,{eyes:'wide',mouth:'flat',brow:'up',lx:.6});NA(XN,{eyes:'dot',mouth:'o',brow:'up',lx:.5,ly:.5});TO(XT,{eyes:t<26.1?'half':'wide',mouth:t<26.1?'flat':'o',brow:t<26.1?'skew':'up',lx:-.4,ly:1,lean:-.1,aR:[115,470],aL:[-90,500]});return stage(t);}
  if(t<34.13){ // before: she always ate the cherries first
    if(t<32.3){ST={ch:[27.8,28.15,28.5,28.85,29.2,29.55].map((v,i)=>v),bites:[],to:[XL-.02,1.32,-.2]};passers(t);RA(XR,{...lau(t,0),bob:0});NA(XN,{...lau(t,1),lx:.6});TO(XT,{...lau(t,2),lx:.7});
      const v=ss(t,31.25,32.1);if(v<1)LU(XL,t<30.4?{eyes:'happy',mouth:Math.sin(t*18)>0?'o':'grin',brow:'up',blush:1,lx:-.3,aL:[-150,420,.3,'cereza'],aR:[140,420+Math.sin(t*8)*20,.3,'cereza']}:{eyes:'happy',mouth:'grin',brow:'up',blush:1,aL:[-150,330+Math.sin(t*10)*20],aR:[140,400,.3,'cereza'],van:v});}
    else{passers(t);ST.ch=[];ST.bites=[];RA(XR,{eyes:'sad',mouth:'frown',brow:'sad',lx:.6});NA(XN,{eyes:'sad',mouth:'frown',brow:'sad',lx:.8,ly:.3,tilt:-.08});TO(XT,{eyes:'sad',mouth:'frown',brow:'sad',lx:.8,ly:.3,tilt:.08,aR:[150,455]});}
    return stage(t);}
  if(t<37.95){passers(t);const v=t>37.2;if(t<35.7)doll(-.95,.95);RA(XR,{...(v?wow:{eyes:'wide',mouth:'o',brow:'sad'}),lx:.7});NA(XN,{...(v?{eyes:'huge',mouth:'shout',brow:'up',aL:[-150,330],aR:[150,330]}:{eyes:'sad',mouth:'flat',brow:'sad'}),lx:.8});
    const h=t>36.75;if(t<37.8)TO(XT,{eyes:t<35.3?'sad':'angry',mouth:t<35.3?'frown':'zip',brow:t<35.3?'sad':'angry',lx:t<35.2?.8:0,aL:[-110,480],aR:t<35.7?[115,480]:h?[70,480,.4]:[lp(160,130,ss(t,36.4,36.75)),lp(390,460,ss(t,36.4,36.75)),.3,'rey'],van:ss(t,37.18,37.75)});return stage(t);}
  if(t<44.45){ // the other side
    ST.gh=1;
    if(inR(t,40.62,41.86)){ST.mesa=0;const n=t<41.03?0:t<41.44?1:2;const sh={eyes:'wet',mouth:'shout',brow:'sad',tear:1,aL:UP(t*1.6),aR:UPR(t*1.6)};
      if(n===0){it('cometa','toy',.95,.0,.5,.75,g=>{g.save();g.translate(320,560);toy(g,'cometa');g.restore();});NA(.95,{...lau(t,0),lx:-.3,aL:[-60,330]},.0,0,GT);TO(-.95,{...lau(t,2),lx:.5},.0,0,GT);LU(0,{...sh,lx:.6},.25);}
      if(n===1){const x=Math.sin(t*9)*.6;it('ball','bal',x,.0,.75,1,g=>drawProp(g,'ball',320,715,0));NA(-.95,{...lau(t,0),walk:t*20},0,0,GT);TO(.95,{...lau(t,2),walk:t*20},0,0,GT);LU(0,{...sh,lx:-.6},.15);}
      if(n===2){RA(-.95,{eyes:'happy',mouth:'talk',brow:'up',lx:.4},0,0,GT);NA(.95,{...lau(t,0),lx:-.3},0,0,GT);LU(0,{...sh,lx:0,tilt:Math.sin(t*30)*.04},.3);}
      return stage(t);}
    passers(t,GT);RA(XR,{eyes:'wide',mouth:'o',brow:'up',lx:.7},undefined,0,GT);NA(XN,{eyes:'huge',mouth:'wavy',brow:'up',lx:.7},undefined,0,GT);
    if(t<39.36){const s=t>38.75;TO(XT,{eyes:s?'huge':'wide',mouth:s?'O':'o',brow:'up',lx:s?.8:-.3,aL:[-112,480],aR:s?[150,360]:[70,480,.4]});LU(XL,{eyes:'wet',mouth:'shout',brow:'sad',lx:-.2,tear:1,tilt:Math.sin(t*22)*.04,aL:UP(t*1.4),aR:UPR(t*1.4)});return stage(t);}
    if(t<40.02){LU(-2.32,{eyes:'squint',mouth:'shout',brow:'angry',lx:.8,lean:.2,tilt:Math.sin(t*40)*.03,aL:[60,360,.4],aR:[190,320,.4]},-.1);return stage(t);}
    if(t<40.62){LU(.36,{eyes:'wet',mouth:'shout',brow:'sad',lx:-.8,tear:1,aL:[-200,300+Math.sin(t*26)*60],aR:[150,300-Math.sin(t*26)*60]},-.1);return stage(t);}
    if(t<43.15){ST.bites=[...SB,[3,42.2]];ST.to=[XL-.02,1.32,-.1];LU(XL,{eyes:'wet',mouth:t<42.5?'o':t<42.95?(Math.sin(t*30)>0?'flat':'o'):'shout',brow:'sad',lx:-.5,tear:1,aL:[-150,430-60*Math.abs(Math.sin(t*6))],aR:[150,320+Math.sin(t*14)*40]});TO(XT,{eyes:'sad',mouth:'o',brow:'sad',lx:.8,aR:[112,480]});return stage(t);}
    ST.bites=[...SB,[3,42.2]];LU(XL,{eyes:'wet',mouth:t<43.55?'cry':'shout',brow:'sad',tear:1,tilt:Math.sin(t*34)*.025,aL:[-180,400],aR:[180,400]});return stage(t);}
  if(t<48.7){ST={ch:[],bites:[]}; // a year ago
    const m=t>46.55,h=t>47.72;RA(XR,{eyes:'happy',mouth:'grin',brow:'up',lx:.7,aR:[150,410,.3,'tamal']});NA(XN,{...lau(t,1),lx:.8,aR:[230,380,.3]});TO(XT,{...lau(t,2),lx:.8,aL:UP(t)});passers(t);
    LU(XL,!m?{eyes:t<45.1?'wide':'huge',mouth:t<45.5?'o':'wavy',brow:'up',lx:t<45.5?.5:-.7,sweat:t>45.5,aR:[140,400,.3,'rey'],aL:[-112,480]}:!h?{eyes:'sad',mouth:'frown',brow:'sad',ly:.9,lx:-.2,aL:[-60,480,.4,'bolsa'],aR:[150,410,.3,'rey']}:{eyes:'shut',mouth:'wavy',brow:'sad',blush:1,ly:.6,tilt:.08,aL:[-40,480,.5],aR:[50,470,.5],van:ss(t,48.05,48.66)});return stage(t);}
  ST.bites=[...SB,[3,42.2]];
  if(t<50.54){ST.gh=1;passers(t,GT);const g=t>50.0,k=ss(t,49.05,49.4);TO(XT+.02,{eyes:'happy',mouth:t>49.85&&t<50.3?'talk':'smile',brow:'up',lx:.7,aL:[-110,480],aR:[lp(110,182,k),lp(480,445,k),.3,g?'rey':0]});
    LU(XL,{eyes:'wet',mouth:t<49.9?'o':'smile',brow:'sad',lx:-.7,tear:1,aR:[112,480],aL:[lp(-80,-166,ss(t,49.6,50.0)),lp(480,425,ss(t,49.6,50.0)),.3,g?0:'rey']});NA(XN,{eyes:'wide',mouth:'o',brow:'up',lx:.7},undefined,0,GT);RA(XR,{eyes:'wide',mouth:'o',brow:'up',lx:.7},undefined,0,GT);return stage(t);}
  if(t<57.3){const a=t>52.5,back_=t>56.9;passers(t);
    if(back_)TO(XT,{eyes:'happy',mouth:'grin',brow:'up',lx:.6,van:1-ss(t,56.9,57.25),aR:[165,440,.3]});
    if(inR(t,52.4,56.95))put('it_sil',XT,.2,Z+.02,g=>silueta(g,t),t.toFixed(2),{s:K,cast:false});
    const j={eyes:'happy',mouth:'grin',brow:'up'};
    RA(XR,{...(a?{eyes:'wide',mouth:'o',brow:'skew'}:j),lx:.8,aL:a?0:UP(t),aR:a?[120,400]:UPR(t)});NA(XN,{...(a?back_?{...wow}:{eyes:'wide',mouth:'frown',brow:'sad'}:j),lx:a?.7:.8,aL:a?0:UP(t,1),aR:a?0:UPR(t,1)});
    const r=t>55.7,k=ss(t,55.7,56.15);LU(XL,t<51.75?{eyes:'happy',mouth:'grin',brow:'up',blush:1,van:1-ss(t,50.6,51.15),aL:UP(t),aR:UPR(t)}:t<53.8?{eyes:'wide',mouth:'o',brow:'up',lx:-.8}:{eyes:back_?'happy':r?'angry':'dot',mouth:back_?'grin':inR(t,56.55,56.9)?'shout':r?'zip':'smirk',brow:r&&!back_?'angry':'up',lx:-.8,lean:-.1,aR:[112,480],aL:[lp(-90,-182,k),lp(480,445,k),.3,back_?'rey2':0]});return stage(t);}
  if(t<63.5){ST.conf=57;passers(t);const c=t<60.05,co=i=>c&&((t-57.4)*1.6+i*.25)%1;
    RA(XR,{...lau(t,0),aL:[-150,420,.3,'tamal'],aR:c?[150,360,.3,'moneda']:UPR(t)});NA(XN,{...lau(t,1),aL:c?[-90,370,.3,'moneda']:UP(t,1),aR:[112,480]});TO(XT,{...lau(t,2),aR:c?[100,370,.3,'moneda']:UPR(t,2),aL:[-112,480]});LU(XL,{...lau(t,3),blush:1,aL:c?[-130,360,.3,'moneda']:UP(t,3),aR:[150,430,.3,'tamal']});return stage(t);}
  ST={ch:[],bites:[]};passers(0);
  if(t<64.05){TO(XT,{eyes:'dot',mouth:'smile',brow:'up',lx:-.7,bob:0});NA(XN,{eyes:'wink',mouth:'smirk',brow:'up',lx:.35,bob:0,tilt:-.03,aL:[-110,470],aR:t<63.9?[130,440,.4,'rey']:[92,470,.5]});return stage(t);}
  cover(t,lp(0,.3,ss(t,64.05,64.6)));return stage(t);
}
function stage(t){stepPan(PL,t,ST);}
const SH=[
 {t:-1,p:[-.03,1.84,4.55],l:[-.03,1.69,0],p2:[-.03,1.82,4.35],l2:[-.03,1.67,0]},
 {t:1.15,cut:1,p:[-.3,1.47,3.0],l:[-.3,1.27,-.3],p2:[-.28,1.42,2.5],l2:[-.27,1.22,-.3],f:38},
 {t:1.95,cut:1,p:[-.05,1.77,4.6],l:[-.05,1.47,-.2],p2:[-.05,1.72,4.3],sh:2.35},
 {t:2.95,cut:1,p:[-.25,1.62,4.1],l:[-.15,1.32,-.3],p2:[-.35,1.57,3.5],l2:[-.2,1.27,-.3]},
 {t:4.86,cut:1,p:[.1,1.72,4.6],l:[0,1.37,-.2],p2:[-.05,1.62,4.0],l2:[-.05,1.32,-.2],sh:7.28},
 {t:8.5,cut:1,p:[-1.4,1.62,3.6],l:[-1.42,1.52,-.4],p2:[-1.42,1.57,2.7],l2:[-1.44,1.49,-.4]},
 {t:10.25,cut:1,p:[-.3,2.5,4.4],l:[-.2,.95,.4],p2:[-.1,2.1,3.1],l2:[-.1,.95,.5],f:42},
 {t:11.95,cut:1,p:[-1.2,1.67,4.4],l:[-1.25,1.79,-.4],p2:[-1.22,1.62,4.0],l2:[-1.27,1.77,-.4]},
 {t:15.6,cut:1,p:[-.1,1.95,9.4],l:[-.05,1.85,-.2],p2:[-.05,1.85,8.8],l2:[-.03,1.8,-.2],f:40},
 {t:16.76,cut:1,p:[.5,1.87,5.3],l:[.5,1.27,.1],p2:[.62,1.77,4.2],l2:[.72,1.17,.1],f:40},
 {t:19.4,cut:1,p:[-1.0,1.47,3.5],l:[-1.1,1.12,.6],p2:[-1.1,1.37,3.0],l2:[-1.16,1.07,.7]},
 {t:21.3,cut:1,p:[0,1.82,8.0],l:[0,1.42,.3],p2:[0,1.72,7.4],l2:[0,1.37,.3],f:40},
 {t:22.85,cut:1,p:[.7,1.82,5.2],l:[.9,1.32,-.4],p2:[1.35,1.52,3.3],l2:[1.4,1.22,-.6],f:38},
 {t:24.83,cut:1,p:[.3,1.67,3.9],l:[.38,1.32,-.2],p2:[.25,1.62,3.4],l2:[.33,1.27,-.2]},
 {t:26.08,cut:1,p:[.05,2.35,3.5],l:[0,1.0,.55],p2:[0,2.1,2.9],l2:[0,.95,.6],f:34},
 {t:27.7,cut:1,p:[.95,1.72,4.7],l:[.95,1.37,-.2],p2:[1.1,1.67,4.0],l2:[1.12,1.37,-.2]},
 {t:30.38,cut:1,p:[1.4,1.57,3.0],l:[1.4,1.42,-.3],p2:[1.4,1.52,3.6],l2:[1.4,1.37,-.3]},
 {t:32.3,cut:1,p:[.65,1.72,5.3],l:[.65,1.52,-.2],p2:[.75,1.62,4.9],l2:[.72,1.52,-.2]},
 {t:34.13,cut:1,p:[.85,1.67,4.8],l:[.85,1.32,-.3],p2:[.75,1.62,4.3],l2:[.8,1.32,-.3]},
 {t:35.24,cut:1,p:[.5,1.62,3.8],l:[.5,1.37,-.3],p2:[.5,1.52,2.7],l2:[.5,1.29,-.3]},
 {t:37.1,cut:1,p:[-.02,1.77,4.7],l:[-.02,1.47,-.2],p2:[0,1.72,4.4],sh:37.6},
 {t:37.95,cut:1,p:[.5,1.67,3.4],l:[.5,1.37,-.3],p2:[.55,1.62,3.8],l2:[.6,1.37,-.3],f:44},
 {t:38.72,cut:1,p:[.95,1.72,5.0],l:[.95,1.52,-.3],p2:[1.05,1.62,4.2],l2:[1.05,1.42,-.3],sh:38.8},
 {t:39.36,cut:1,p:[-1.85,1.62,4.4],l:[-1.88,1.37,-.3],p2:[-1.87,1.57,4.0]},
 {t:40.02,cut:1,p:[-.05,1.62,4.4],l:[-.07,1.37,-.3],p2:[-.06,1.57,4.0]},
 {t:40.62,cut:1,p:[0,1.4,7.4],l:[0,1.25,0],p2:[0,1.4,7.1],f:38},
 {t:41.86,cut:1,p:[1.0,1.82,4.9],l:[1.0,1.32,0],p2:[1.15,1.72,4.1],l2:[1.15,1.29,0]},
 {t:43.15,cut:1,p:[1.4,1.52,3.0],l:[1.4,1.37,-.3],p2:[1.4,1.47,2.2],l2:[1.4,1.37,-.3],sh:43.6},
 {t:44.45,cut:1,p:[0,2.0,9.9],l:[0,1.85,-.2],p2:[0,1.9,9.2],l2:[0,1.8,-.2],f:39},
 {t:46.55,cut:1,p:[1.35,1.57,3.5],l:[1.38,1.27,-.3],p2:[1.36,1.52,3.0],l2:[1.38,1.25,-.3]},
 {t:48.7,cut:1,p:[.95,1.67,4.5],l:[.93,1.37,-.3],p2:[.93,1.62,3.7],l2:[.93,1.32,-.3]},
 {t:50.54,cut:1,p:[1.1,1.72,4.4],l:[1.15,1.37,-.3],p2:[.6,1.82,6.0],l2:[.55,1.42,-.3],f:38,sh:50.95},
 {t:51.95,cut:1,p:[0,1.82,5.6],l:[0,1.42,-.3],p2:[.35,1.62,4.0],l2:[.4,1.32,-.4]},
 {t:53.8,cut:1,p:[1.1,1.62,4.2],l:[1.08,1.37,-.3],p2:[1.0,1.62,4.4],l2:[.95,1.37,-.3],sh:56.95},
 {t:57.3,cut:1,p:[0,1.95,9.4],l:[0,1.7,-.2],p2:[0,1.9,9.9],l2:[0,1.95,-.2],f:39},
 {t:63.5,cut:1,p:[-.03,1.67,3.7],l:[-.03,1.52,0],p2:[-.03,1.72,3.8]},
 {t:63.98,p:[-.03,1.84,4.55],l:[-.03,1.69,0],d:.55},
];
