let SC=1;const END=DUR;
const inR=(t,a,b)=>t>=a&&t<b;
const CC=(sc,...a)=>{SC=sc;C(...a);SC=1;};
const K=.94;
// replays: [from, to, story time at start, story time at end]
const RM=[[46.95,48.86,22.62,24.2],[48.86,49.36,17.3,17.85],[49.36,49.84,19.3,19.9],[49.84,50.32,24.45,24.95]];
const remap=t=>{for(const[a,b,x,y]of RM)if(t>=a&&t<b)return lp(x,y,(t-a)/(b-a));return t;};
let ST;
const D=(p,s,gy=0,key='mu')=>CC(1,'mun',key,...p,s,gy);
const TO=(p,s,gy=0,key='to')=>CC(K,'tomi',key,...p,s,gy);
const RA=(p,s,gy=0)=>CC(1.08,'ramon','rm',...p,s,gy);
const G=(x,y,z,o={},s=.62,k='gt')=>put('it_'+k,x,y,z,g=>{g.clearRect(0,0,CW,CH);gato(g,320,820,NOW,o);},NOW.toFixed(2),{s,gy:o.gy??y,rz:o.rz});
const run=t=>({walk:t*24,bob:-Math.abs(Math.sin(t*12))*14});
const ry=t=>Math.abs(Math.sin(t*12))*.1;
const HUG={aL:[34,506,.5],aR:[-34,548,.5]};
const WAVE=(t,i)=>[-150,290+Math.sin(t*6+i)*24];
const plazaCrowd=(t,m='smile',o={})=>[['x1',-2.6,-2.6],['x3',2.7,-2.7],['x5',3.7,-3.2],['x4',-3.7,-3.1],['nacho',-1.95,-3.4],['x2',2.0,-3.6]].forEach(([w,x,z],i)=>CC(.86,w,'pc'+i,x,o.jump?Math.abs(Math.sin(t*7+i))*.13:0,z,{eyes:m==='smile'?'happy':'wide',mouth:m==='smile'?(i%2?'grin':'smile'):m,brow:'up',lx:x<0?.5:-.5,aL:o.jump||i%3===0&&m==='smile'?WAVE(t,i):[-112,560],aR:o.jump?[150,300+Math.sin(t*7+i)*24]:[112,560]},0));
const mob=(t,x,s={})=>[['x1',-1.1,-.9],['x4',-2.0,-.5],['x3',-1.55,.15],['x5',-2.75,-1.1]].forEach(([w,dx,z],i)=>CC(.95,w,'mb'+i,x+dx,s.go?Math.abs(Math.sin(t*9+i*2))*.08:0,z,{eyes:'angry',mouth:'shout',brow:'angry',lx:.6,walk:s.go?t*13+i:0,aL:[-118,540],aR:i%2?[150,300+Math.sin(t*9+i)*22]:[128,330+Math.sin(t*9+i)*16,.4,s.out?'antorcha0':'antorcha'],...s.f},0));
const bott=(x,z)=>put('it_leche',x,-.02,z,g=>{g.clearRect(0,0,CW,CH);g.save();g.translate(320,755);g.scale(1.2,1.2);drawProp(g,'leche',0,10,0);g.restore();},'l',{s:.8,gy:0});
const FWs=(t,z=-22,dx=0)=>{const n=Math.floor(t/.4),L=[];for(let i=0;i<6;i++){const q=n-i,r=rnd(q*37+11);r();L[q%14]=[q*.4,-7+dx+r()*16,9+r()*5,z,1+r()*.5];}return L;};
const BEATS=[29.71,29.93,30.38,30.61],beat=t=>BEATS.reduce((a,b)=>a+(t>=b?Math.exp(-(t-b)*13):0),0);
const AX=26.0; // where the doll is cornered
const arrive={eyes:'sad',mouth:'o',brow:'sad'};
function acts(t){ST={min:50};
  if(t<2.17||t>=63.08){ // the cover: one eye open, then both
    const e=t>=63.08,wk=e?t>64.22:1;if(e)ST.min=20;ST.sign=0;
    D(SEAT,{sit:1,eyes:!wk?'x':t<1.23||e?'uno':'huge',mouth:t<1.23||e?'flat':'O',brow:!wk?'':'up',lx:wk?.7:0,ly:0,tilt:!wk?.12:t>1.23&&t<1.7?Math.sin(t*50)*.03:.02,bob:0,sq:e?0:-.05*Math.max(0,Math.sin((t-1.23)*9))*(t>1.23&&t<1.6),...HUG},null,'mc');
    TO([.98,.5,-.45],{eyes:wk?'huge':'dot',mouth:wk?'O':'smile',brow:'up',lx:-.8,ly:-.1,bob:0,tilt:wk?.06:.02,aL:wk?[-150,330]:[-112,560],aR:wk?[150,330]:[112,560]},.5);
    return stage(t);}
  if(t<3.29){ // jumps down and runs
    const a=t<2.6,[x,y,z]=a?hop(t,2.17,2.6,SEAT,[.35,0,.7],.55):[lp(.35,3.5,(t-2.6)/.69),ry(t),.7];
    D([x,y,z],{eyes:'huge',mouth:'O',brow:'up',lx:.6,...(a?{walk:t*20}:run(t)),lean:a?0:.3,tilt:a?0:.08,...HUG},a?null:0);
    TO([.98,.5,-.45],{eyes:'huge',mouth:'shout',brow:'up',lx:t<2.7?-.4:.8,tilt:Math.sin(t*40)*.02,aL:[-150,330],aR:[150,330]},.5);plazaCrowd(t,'O');return stage(t);}
  if(t<4.75){const x=lp(3.4,7.2,(t-3.29)/1.46);D([x,ry(t),.4],{eyes:'wide',mouth:'wavy',brow:'sad',lx:.3,ly:t>4.05?.9:0,...run(t),lean:.25,tilt:.06,...HUG});return stage(t);}
  if(t<10.03){ // that afternoon: how they made him
    if(t<8.71)ST.min=-180;const st=inR(t,6.14,7.47),base={sit:1,eyes:'x',mouth:'flat',tilt:.1,bob:0};
    D(SEAT,{...base,open:st?1:0,sq:st?.02*Math.sin(t*16):0,aL:[-150,570],aR:[150,570],armBack:'LR'},null,'mc');
    if(t<6.14){ST.sign=0;RA([-1.45,0,.1],{eyes:'happy',mouth:'smile',brow:'up',aR:[150,470],aL:[-112,560]});CC(K,'lu','lu',1.35,Math.abs(Math.sin(t*8))*.08,.1,{eyes:'happy',mouth:'grin',brow:'up',aL:[-150,300],aR:[150,300]},0);TO([2.15,0,-.2],{eyes:'happy',mouth:'grin',brow:'up'});plazaCrowd(t);}
    else if(st){const q=Math.sin((t-6.14)*12);RA([-.92,.5,-.42],{eyes:'happy',mouth:'grin',brow:'up',lx:.6,ly:.5,lean:.15,aL:[-60,560],aR:[215+q*40,470+q*20,.3,'paja']},.5);CC(K,'lu','lu',1.02,.5,-.42,{eyes:'happy',mouth:'grin',brow:'up',lx:-.6,ly:.4,aL:[-190-q*34,500-q*24,.3,'paja'],aR:[120,480]},.5);}
    else{if(t<8.71)ST.sign=0;RA([-1.3,0,.25],{eyes:t<8.71?'dot':'happy',mouth:'grin',brow:'up',lx:.5,aR:[150,370+Math.sin(t*5)*10,.4,'antorcha'],aL:[-112,560]});CC(K,'lu','lu',1.35,0,.2,{eyes:'happy',mouth:'smile',brow:'up',lx:-.4,aL:[-150,300+Math.sin(t*8)*20],aR:[112,560]},0);plazaCrowd(t,'smile',{jump:t>8.71});}
    return stage(t);}
  if(t<13.45){ST.sign=0; // empty chair. The old man knows the rule
    RA([-.75,0,.5],{eyes:t<11.6?'huge':'wide',mouth:t<10.8?'O':t<11.6?'wavy':t>11.65&&t<13.1?'talk':'flat',brow:t<11.6?'up':'sad',lx:t<11.6?.4:.7,ly:0,sweat:1,tilt:t<11.6?Math.sin(t*46)*.012:.04,aL:[-118,550],aR:[205,450+Math.sin(t*40)*4,.3,'antorcha']});
    TO([.72,0,.55],{eyes:'wide',mouth:'o',brow:t<11.6?'up':'skew',lx:t<11.6?.4:-.7,ly:0});return stage(t);}
  if(t<14.69){const x=lp(6.4,9.0,(t-13.45)/1.24);D([x,ry(t),.4],{eyes:'wide',mouth:'frown',brow:'sad',lx:.1,ly:1,...run(t),lean:.2,tilt:.1,...HUG});return stage(t);}
  if(t<15.63){ST.sign=0;const go=t>15.3,x=.72+(go?Math.pow((t-15.3)*4.5,2):0);TO([x,go?ry(t):0,.55],{eyes:t<15?'half':'angry',mouth:t<15?'flat':'zip',brow:t<15?'skew':'angry',lx:.6,ly:t<15?-.5:0,tilt:t<15?.09:0,...(go?{walk:t*26,lean:.4,aL:[-150,440],aR:[150,440]}:t<15?{aR:[70,350,.6]}:{})});return stage(t);}
  if(t<18.32){ // steals the milk
    const x=t<16.85?lp(6.9,9.1,(t-15.63)/1.22):t>17.95?lp(9.1,12.2,(t-17.95)/.4):9.1,go=t<16.85||t>17.95,h=t>17.36;ST.bot=h?0:1;
    CC(.9,'x2','ven',9.55,0,-2.1,{eyes:h?'huge':t>16.7?'wide':'happy',mouth:h?'O':t>16.7?'o':'smile',brow:'up',lx:-.3,ly:h?.3:0,aL:h?[-150,320]:[-112,560],aR:h?[150,320]:[112,560]},0);
    D([x,go?ry(t):0,-.55],{eyes:'wide',mouth:h?'smile':'flat',brow:'up',lx:t<17.8?.7:-.2,ly:t<17?0:.2,...(go?run(t):{}),lean:go?.25:0,aL:[10,530,.5],aR:t<17.0?[-20,550,.5]:h?[lp(190,150,ss(t,17.4,17.7)),lp(430,330,ss(t,17.4,17.7)),.3,'leche']:[lp(60,175,ss(t,17.0,17.36)),lp(540,425,ss(t,17.0,17.36)),.3]});
    if(t>17.7)TO([lp(6.9,8.0,(t-17.7)/.6),ry(t),.2],{eyes:'wide',mouth:'shout',brow:'angry',lx:.7,walk:t*24,lean:.25,aL:[-150,460],aR:[150,460]});return stage(t);}
  if(t<20.54){ST.bot=0;const x=lp(15.3,18.6,ss(t,18.2,20.6)),w=t>18.7;D([x,.12+Math.abs(Math.sin(t*7))*.06,-.35],{nohat:1,wet:w?1:0,eyes:w?'happy':'wide',mouth:'wavy',brow:'sad',walk:t*12,lean:.12,tilt:Math.sin(t*9)*.05,aL:[4,520,.6,'sombrero'],aR:[150,250+Math.sin(t*9)*12,.4,'leche']},null);
    if(t>19.6)TO([lp(14.0,14.9,(t-19.6)/.9),ry(t),.9],{eyes:'wide',mouth:'shout',brow:'up',lx:.7,walk:t*24,lean:.25,aL:[-150,460],aR:[150,460]});return stage(t);}
  if(t<21.34){ST.bot=0;const k=ss(t,20.6,20.85);D([20.1,0,.4],{nohat:1,wet:1,eyes:'dot',mouth:'smile',brow:'up',ly:1,aL:[lp(4,-215,k),lp(520,560,k),.3,'sombrero'],aR:[165,430,.3,'leche']});return stage(t);}
  if(t<25.3){ST.bot=0; // the firework, the arm
    const x=t<22.75?lp(22.2,AX,cl((t-21.34)/1.41)):AX,go=t<22.75,b=t>22.85,rip=t>24.56,pull=ss(t,24.2,24.5);
    if(!go)bott(AX-.78,.0);
    D([x,go?ry(t):0,-.4],rip?{manco:1,eyes:t<24.95?'squint':'wide',mouth:t<24.95?'wavy':'flat',brow:t<24.95?'angry':'sad',lx:t<24.95?0:.7,ly:0,lean:-.25*(1-ss(t,24.6,25)),tilt:-.12*(1-ss(t,24.6,25)),aL:[lp(120,20,ss(t,24.6,24.95)),lp(430,520,ss(t,24.6,24.95)),.4]}
      :b?{burn:pop(t,22.85,.2),eyes:'huge',mouth:t<23.6?'O':'wavy',brow:t<23.6?'up':'angry',lx:t<23.45?.9:t<23.95?0:.8,ly:t<23.45?-.1:t<23.95?1:0,tilt:t<24.2?Math.sin(t*44)*.02:.1*pull,lean:.2*pull,aR:[lp(188,170,pull),lp(330,400,pull),.25],aL:[lp(16,128,pull),lp(525,440,pull),.4]}
      :{eyes:'wide',mouth:'flat',brow:'sad',lx:.5,...run(t),lean:.25,aL:[10,520,.5,'leche'],aR:[150,440+Math.sin(t*24)*40]});
    if(rip){const u=t-24.56,k=cl(u/.6);put('it_brazo',lp(AX+.45,28.1,k),lp(.3,-.55,k*k)+Math.sin(k*Math.PI)*1.0,-.2,g=>{g.clearRect(0,0,CW,CH);brazo(g,NOW,1);},t.toFixed(3),{rz:k<1?-u*14:-8.4});}
    if(!b&&t>22.2){const k=(t-22.2)/.65;put('it_coh',lp(24.4,AX+.42,k),lp(4.4,.12,k),-.1,g=>{g.clearRect(0,0,CW,CH);g.save();g.translate(320,420);g.scale(.6,.6);g.rotate(2.75);cohete2d(g,1,NOW);g.restore();},t.toFixed(3),{});}
    return stage(t);}
  ST.bot=0;
  if(t<50.95){const arm=()=>put('it_brazo',28.1,-.55,-.2,g=>{g.clearRect(0,0,CW,CH);brazo(g,NOW,t<34);},t<34?t.toFixed(2):'b',{rz:-8.4});if(t<32.2)arm();if(t>=25.3)bott(AX+.95,-.1);
    const hold={aL:[14,520,.5]};
    if(t<27.14){const k=ss(t,25.2,26.0);TO([lp(23.4,24.85,k),k<1?ry(t):0,.0],{eyes:t<26.2?'wide':'dot',mouth:k<1?'o':inR(t,26.2,27.05)?'talk':'flat',brow:t<26.2?'up':'skew',lx:.7,walk:k<1?t*24:0,lean:k<1?.25:0,aL:[-118,550],aR:t>26.2?[185,470,.3]:[140,460]});
      D([AX,0,-.4],{manco:1,eyes:'wide',mouth:'wavy',brow:'sad',lx:-.8,tilt:.04+Math.sin(t*40)*.01,...hold});return stage(t);}
    if(t<32.21){const k=ss(t,28.45,29.1),q=beat(t),L=t>31.05;TO([25.14,0,-.2],{eyes:L?'huge':t<29.6?'dot':'wide',mouth:L?'O':t<29.6?'flat':'o',brow:'up',lx:.6,ly:t<31.05?.7:0,tilt:L?Math.sin(t*40)*.012:0,aL:L?[-150,340]:[-118,550],aR:[lp(180,L?250:262,k),lp(470,506,k),.25]});
      D([AX,0,-.4],{manco:1,eyes:'dot',mouth:k>.9?'smile':'flat',brow:'sad',lx:-.6,ly:.3,pulse:q,aL:[lp(-150,-42,k),lp(480,470,k),.4]});return stage(t);}
    if(t<34.42){const x=lp(22.9,24.9,(t-32.21)/2.2);mob(t,x,{go:1});RA([x-.2,Math.abs(Math.sin(t*9))*.07,.3],{eyes:'angry',mouth:'shout',brow:'angry',lx:.6,walk:t*13,aR:[150,300+Math.sin(t*9)*16,.4,'antorcha'],aL:[-150,420]});return stage(t);}
    if(t<36.85){const sh=t>35.5;mob(t,23.75,{f:sh?{eyes:'wide',mouth:'o',brow:'up'}:{}});RA([23.65,0,.2],{eyes:sh?'wide':'angry',mouth:sh?'o':'shout',brow:sh?'up':'angry',lx:.7,aR:[110,330,.4,'antorcha'],aL:[-118,550]});
      TO([lp(25.3,24.95,ss(t,34.42,34.8)),0,.35],{eyes:'angry',mouth:sh?'shout':'zip',brow:'angry',lx:sh?-.3:-.7,tilt:sh?Math.sin(t*38)*.012:0,aL:[-250,440,.2],aR:[250,440,.2]});
      D([AX+.05,0,-.5],{manco:1,eyes:'wide',mouth:'wavy',brow:'sad',lx:-.7,...hold});return stage(t);}
    if(t<42.55){const o=back(ss(t,39.05,39.75)),c=t<40.3?.02:t<41.77?lp(.02,1,back((t-40.75)/.4)):1+back((t-41.77)/.25);
      TO([25.05,0,-.25],{eyes:t>41.77?'huge':'dot',mouth:t>41.77?'O':t>39.7?'o':'smile',brow:'up',lx:.7,ly:t>39.2?.7:0,aL:[-118,550],aR:[118,550]});
      D([AX,0,-.4],{manco:1,open:t>39.05?o:0,cat:t>40?c:0,miau:t>41.77?Math.max(0,Math.sin((t-41.77)*5)):0,catT:t>41.77?Math.sin(t*7)*.08:0,eyes:t<38.4?'wide':'dot',mouth:t<37.9?'flat':'smile',brow:t<37.9?'sad':'up',lx:t<39?-.7:0,ly:t>39?1:0,tilt:t<39?-.06:.05,aL:t<39?[lp(14,-60,ss(t,38.4,38.9)),lp(520,470,ss(t,38.4,38.9)),.4]:[-168,500,.4]},0);return stage(t);}
    if(t<44.62){const f={eyes:'wet',mouth:'smile',brow:'up',aL:[-118,550],aR:[118,550]};mob(t,23.75,{f});RA([23.75,0,.2],{eyes:'wide',mouth:'o',brow:'sad',lx:.7,aR:[128,520,.4,'antorcha'],aL:[-60,390,.6]});
      TO([25.05,0,-.25],{eyes:'happy',mouth:'grin',brow:'up',blush:1,lx:.6,ly:.6,aL:[20,400,.5],aR:[60,400,.5]});
      D([AX,0,-.4],{manco:1,open:1,cat:2,catT:Math.sin(t*4)*.1,eyes:'happy',mouth:'smile',brow:'up',ly:.6,tilt:-.05,aL:[-150,540,.4]});return stage(t);}
    if(t<46.95){ST.min=5;ST.sign=0; // the cold night before
      const j=cl((t-45.5)/.5),inn=t>=46.0;D(SEAT,{sit:1,eyes:'x',mouth:'flat',tilt:.1,bob:0,open:.95,cat:inn?lp(1.7,1.35,ss(t,46.1,46.6)):0,catE:t>46.35?'shut':undefined,aL:[-150,570],aR:[150,570],armBack:'LR'},null,'mc');
      if(!inn){const p=t<45.5?[lp(1.5,.95,ss(t,44.62,45.3)),0,.35]:hop(t,45.5,46.0,[.95,0,.35],[.05,.72,-.55],.45);G(p[0],p[1],p[2],{cold:1,eyes:t<45?'open':'open',gy:t<45.5?0:undefined},lp(.6,.5,j));}return stage(t);}
    // after the replays
    D([AX,0,-.4],{manco:1,open:1,cat:2,catE:'shut',catT:.1,eyes:'happy',mouth:'smile',brow:'up',ly:.8,tilt:-.08,aL:[-40,574,.5]});return stage(t);}
  // midnight
  ST.min=60;
  if(t<54.81){const w=t<51.6,h=hop(t,51.6,52.05,[.55,0,.35],SEAT,.45),x=w?lp(1.9,.55,(t-50.95)/.65):0;
    D(w?[x,ry(t)*.5,.35]:h,{manco:1,sit:t>52?1:0,walk:w?t*12:0,eyes:t<52.7?'dot':'x',mouth:t<52.9?'smile':'flat',brow:t<52.7?'up':'',lx:t<52.7&&t>52?.7:0,ly:t<52.7&&t>52?.3:0,tilt:lp(0,.17,ss(t,52.7,53.3)),bob:t>53?0:undefined??0,aL:[lp(20,-150,ss(t,52.8,53.3)),lp(520,572,ss(t,52.8,53.3)),.4]},w?0:null,'mc');
    TO([1.42,0,.0],{eyes:t>53.4?'sad':'dot',mouth:t>53.4?'frown':'smile',brow:t>53.4?'sad':'up',tear:t>53.9,lx:-.7,ly:-.3,aL:[-36,470,.5],aR:[30,490,.5,'gato']});ST.fw=FWs(t,-24).map(f=>f);if(t<53.4)plazaCrowd(t,'o');return stage(t);}
  if(t<57.68){const wet=t>57.0,th=ss(t,54.9,55.7),sw=t>56.34;
    D(SEAT,{manco:1,sit:1,eyes:'x',mouth:'flat',tilt:.17,bob:0,aL:[-150,572]},null,'mc');G(.98,.5,-.5,{eyes:'open',gy:.5},.5);
    RA([-1.28,0,.3],{eyes:wet?'huge':'sad',mouth:wet?'O':'flat',brow:wet?'up':'sad',sweat:wet,lx:wet?0:.6,ly:-.2,aR:wet?[120,300,.4,'antorcha0']:[lp(120,140,th),lp(500,270,th),.4,'antorcha'],aL:wet?[-150,380]:[-112,560]});
    if(sw){const k=ss(t,56.75,57.0);TO([lp(1.7,.3,ss(t,56.34,56.7)),t<56.7?ry(t):0,.85],{eyes:'angry',mouth:'shout',brow:'angry',lx:-.8,walk:t<56.7?t*24:0,lean:lp(-.05,-.35,k),aL:[lp(40,-215,k),lp(480,400,k),.3,'balde'],aR:[lp(120,-60,k),480,.4]});}
    plazaCrowd(t,wet?'O':'o');return stage(t);}
  ST.fw=FWs(t,-20,0);
  if(t<58.9){const k=ss(t,57.85,58.1),u=Math.max(0,t-58.15);ST.sign=t<57.85?1:u>0?[u*5.2,1.35+u*5.5-u*u*3,1.6+u,u*11]:[lp(0,.15,k),lp(.36,1.7,k),1.5,0];
    D(SEAT,{manco:1,sit:1,eyes:'x',mouth:'flat',tilt:.17,bob:0,aL:[-150,572]},null,'mc');G(-.98,.5,-.5,{eyes:'open',gy:.5},.5);
    TO([.15,0,.55],{eyes:u>0?'happy':'angry',mouth:u>0?'grin':'zip',brow:'angry',lx:.4,lean:u>0?.2:0,aL:u>0?[60,330,.4]:[-60,lp(560,240,k),.4],aR:u>0?[200,300,.3]:[60,lp(560,240,k),.4]});plazaCrowd(t,'smile',{jump:1});return stage(t);}
  { // he stays
    ST.sign=0;
    const j=t>59.9?Math.abs(Math.sin(t*7))*.06:0;D(SEAT,{manco:1,sit:1,open:1,cat:1.65,catE:'shut',catT:.06+Math.sin(t*2)*.03,eyes:'x',mouth:'smile',tilt:.1,bob:0,aL:[-140,574]},null,'mc');
    TO([.94,.5,-.42],{eyes:'happy',mouth:t<59.9?'smile':'grin',brow:'up',blush:1,lx:-.5,tilt:-.1,aL:[-205,470,.3],aR:[118,540]},.5);RA([-1.3,j,-.1],{eyes:'happy',mouth:'grin',brow:'up',lx:.4,aL:[-150,300+Math.sin(t*7)*20],aR:[118,550]});plazaCrowd(t,'smile',{jump:1});return stage(t);}
}
function stage(t){stepPueblo(PL,t,ST);}
// ---------- camera
const SH=[
 {t:-1,p:[.42,1.75,4.0],l:[.42,2.1,-.7],p2:[.4,1.78,3.8],l2:[.4,2.08,-.7]},
 {t:1.23,cut:1,p:[.12,1.95,2.5],l:[.05,1.98,-.7],p2:[.08,1.95,2.2],sh:1.25},
 {t:2.17,cut:1,p:[.7,1.6,6.6],l:[.6,1.5,-.3],p2:[2.4,1.4,6.2],l2:[2.3,1.25,.2],f:42},
 {t:3.29,cut:1,p:[3.5,1.15,4.5],l:[3.5,1.05,.4],p2:[7.2,.95,3.4],l2:[7.2,.9,.4]},
 {t:4.75,cut:1,p:[.2,2.4,9.6],l:[.2,2.3,-1.5],p2:[.1,2.0,8.4],l2:[.1,1.95,-1.5],f:44},
 {t:6.14,cut:1,p:[.05,1.7,3.9],l:[.03,1.62,-.6],p2:[.03,1.6,3.4],l2:[.03,1.52,-.6]},
 {t:7.47,cut:1,p:[-.5,1.6,6.2],l:[-.5,1.6,0],p2:[-.45,1.6,5.7],l2:[-.45,1.6,0],f:38},
 {t:8.71,cut:1,p:[.0,.55,2.6],l:[0,.5,-.3],p2:[0,.7,5.0],l2:[0,1.75,-.8],f:42},
 {t:10.03,cut:1,p:[-.4,1.65,5.2],l:[-.35,1.6,.3],p2:[-.5,1.6,4.2],l2:[-.5,1.5,.4]},
 {t:11.6,cut:1,p:[-.02,1.5,6.4],l:[-.02,1.35,.5],p2:[-.02,1.45,5.9]},
 {t:13.45,cut:1,p:[6.4,1.2,3.3],l:[6.4,1.1,.4],p2:[9.0,.95,2.7],l2:[9.0,.95,.4]},
 {t:14.69,cut:1,p:[.8,1.35,3.6],l:[.76,1.3,.5],p2:[.85,1.35,3.4]},
 {t:15.63,cut:1,p:[8.6,1.6,5.4],l:[8.6,1.45,-1],p2:[9.1,1.5,4.8],l2:[9.1,1.4,-1],f:38},
 {t:17.0,cut:1,p:[9.35,1.45,3.5],l:[9.35,1.3,-.8],p2:[9.35,1.45,3.2],l2:[9.35,1.35,-.8]},
 {t:18.32,cut:1,p:[16.2,1.5,6.4],l:[16.0,1.35,-.5],p2:[17.9,1.4,5.6],l2:[17.9,1.3,-.5],f:40},
 {t:20.54,cut:1,p:[20.1,1.05,3.6],l:[20.1,1.0,.4],p2:[20.1,.95,3.0],l2:[20.1,.85,.4]},
 {t:21.34,cut:1,p:[23.4,1.7,6.4],l:[23.4,1.7,-.5],p2:[25.7,1.5,5.4],l2:[25.8,1.6,-.5],f:42},
 {t:22.85,cut:1,p:[26.1,1.4,3.5],l:[26.15,1.3,-.4],p2:[26.1,1.4,3.0],l2:[26.15,1.25,-.4],sh:22.87},
 {t:24.2,cut:1,p:[26.3,1.3,4.6],l:[26.3,1.2,-.4],p2:[26.6,1.3,5.2],l2:[26.7,1.2,-.4],f:40,sh:24.58},
 {t:25.3,cut:1,p:[25.3,1.4,5.2],l:[25.35,1.3,-.2],p2:[25.45,1.35,4.3],l2:[25.45,1.25,-.2]},
 {t:27.14,cut:1,p:[25.6,1.25,3.9],l:[25.58,1.1,-.3],p2:[25.68,1.05,3.1],l2:[25.65,.95,-.3]},
 {t:29.62,cut:1,p:[25.8,.8,2.0],l:[25.84,.68,-.3],p2:[25.8,.75,1.7],l2:[25.86,.67,-.3]},
 {t:31.05,cut:1,p:[25.3,1.35,3.2],l:[25.3,1.25,-.2],p2:[25.25,1.35,2.7],l2:[25.25,1.24,-.2],sh:31.4},
 {t:32.21,cut:1,p:[22.7,.7,5.4],l:[22.0,1.45,-.3],p2:[23.9,.65,4.9],l2:[23.4,1.45,-.3],f:46},
 {t:34.42,cut:1,p:[24.72,1.4,7.8],l:[24.72,1.45,0],p2:[24.75,1.35,7.2],l2:[24.75,1.4,0],f:42},
 {t:35.5,cut:1,p:[25.1,1.2,3.9],l:[25.1,1.15,.2],p2:[25.1,1.2,3.4],sh:35.52},
 {t:36.85,cut:1,p:[25.65,1.4,3.9],l:[25.6,1.3,-.3],p2:[25.8,1.35,3.2],l2:[25.75,1.2,-.3]},
 {t:38.95,cut:1,p:[25.95,1.1,3.0],l:[25.95,1.0,-.4],p2:[26,.95,2.4],l2:[26,.8,-.4]},
 {t:40.05,cut:1,p:[26,.8,1.75],l:[26,.72,-.4],p2:[26,.78,1.35],l2:[26,.71,-.4]},
 {t:42.55,cut:1,p:[24.9,1.4,6.0],l:[24.9,1.25,-.1],p2:[25.1,1.35,5.4],l2:[25.1,1.2,-.1],f:42},
 {t:43.65,cut:1,p:[25.75,1.1,2.8],l:[25.8,1.0,-.4],p2:[25.95,.95,2.2],l2:[25.95,.88,-.4]},
 {t:44.62,cut:1,p:[.62,1.4,5.6],l:[.6,1.55,-.3],p2:[.45,1.4,5.0],l2:[.4,1.6,-.4]},
 {t:46.05,cut:1,p:[.05,1.5,2.4],l:[.02,1.5,-.8],p2:[.02,1.45,2.0],l2:[.02,1.42,-.8]},
 {t:50.32,cut:1,p:[25.95,1.15,2.5],l:[25.97,1.05,-.4],p2:[25.95,1.1,2.2]},
 {t:50.95,cut:1,p:[.9,1.9,7.2],l:[.6,2.3,-1.2],p2:[.6,1.8,5.6],l2:[.5,1.8,-.8],f:42},
 {t:53.4,cut:1,p:[.75,1.7,5.2],l:[.72,1.6,-.5],p2:[.72,1.7,4.7],l2:[.7,1.6,-.5]},
 {t:54.81,cut:1,p:[-.55,1.5,6.3],l:[-.55,1.6,-.2],p2:[-.5,1.5,5.8],l2:[-.5,1.55,-.2],f:40,sh:57.02},
 {t:57.68,cut:1,p:[.2,1.4,6.2],l:[.2,1.6,-.4],p2:[.2,1.4,6.8],l2:[.2,1.9,-.4],f:42},
 {t:58.9,cut:1,p:[.42,1.65,4.3],l:[.44,1.5,-.6],p2:[.42,1.65,4.0],l2:[.44,1.5,-.6]},
 {t:59.9,cut:1,p:[-.02,1.9,8.2],l:[-.02,2.6,-.8],p2:[-.02,1.9,7.7],l2:[-.02,2.5,-.8],f:40},
 {t:63.08,cut:1,p:[.1,1.7,5.6],l:[.1,1.95,-.7],p2:[.1,1.7,5.4]},
 {t:63.45,p:[.42,1.75,4.0],l:[.42,2.1,-.7],d:.75},
];
