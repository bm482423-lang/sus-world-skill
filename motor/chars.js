// 2D bean-head cutouts. units: canvas 640x780, feet y=765, head centre (320,250) r=150
export const CW=640,CH=840,INK='#2b1d1a';
const OW=17;
const P=(c,f)=>{c.beginPath();f(c);};
function fs(c,fill,lw=OW,st=INK){if(fill){c.fillStyle=fill;c.fill();}if(lw){c.lineWidth=lw;c.strokeStyle=st;c.stroke();}}
const ell=(c,x,y,a,b,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,7);};
export const LOOKS={
 tomi:{shirt:'#f7c600',pants:'#1f67c1',shoe:'#fff',hair:'cap',capc:'#0b9444'},
 nacho:{shirt:'#e2141f',pants:'#f4f4f4',shoe:'#ffc91f',hair:'afro',num:'10',stripe:'#fff'},
 lu:{shirt:'#f0b400',pants:'#f0b400',shoe:'#1f67c1',hair:'buns',dress:1},
 ramon:{shirt:'#f08a1d',pants:'#5b4632',shoe:'#4a3326',hair:'old',apron:1,glasses:1,stache:1},
 mateo:{shirt:'#00a7c4',pants:'#00a7c4',shoe:'#ff3b77',hair:'spiky',hood:1},
 viejo:{shirt:'#5b9db0',pants:'#5b9db0',shoe:'#d9799b',hair:'spiky',hc:'#ececf2',hood:1,old:1},
 tviejo:{shirt:'#c9a227',pants:'#2f5687',shoe:'#fff',hair:'old',hc:'#ececf2',old:1},
 tviejo2:{shirt:'#c9a227',pants:'#2f5687',shoe:'#fff',hair:'cap',capc:'#0b9444',hc:'#ececf2',old:1},
 nviejo:{shirt:'#e2141f',pants:'#f4f4f4',shoe:'#ffc91f',hair:'afro',hc:'#d6d6de',num:'10',stripe:'#fff',stache:1},
 luvieja:{shirt:'#f0b400',pants:'#f0b400',shoe:'#1f67c1',hair:'buns',hc:'#d6d6de',dress:1,glasses:1},
 ramonB:{shirt:'#f08a1d',pants:'#5b4632',shoe:'#4a3326',hair:'old',glasses:1,stache:1,wr:1,susp:1},
 m50:{shirt:'#f08a1d',pants:'#5b4632',shoe:'#4a3326',hair:'old',hc:'#6d5a50',sc:'#5a4438',glasses:1,stache:1,susp:1},
 m30:{shirt:'#f08a1d',pants:'#5b4632',shoe:'#4a3326',hair:'side',hc:'#3a2318',sc:'#3a2318',stache:1,susp:1},
 m20:{shirt:'#f08a1d',pants:'#5b4632',shoe:'#4a3326',hair:'side',hc:'#2a1710',sc:'#2a1710',stache:2,susp:1},
 r70:{shirt:'#e8559c',pants:'#e8559c',shoe:'#fff',hair:'bun',hc:'#f1f1f6',dress:1,glasses:1,wr:2,fl:1},
 r60:{shirt:'#e8559c',pants:'#e8559c',shoe:'#fff',hair:'bun',hc:'#b9b9c6',dress:1,glasses:1,wr:1,fl:1},
 r50:{shirt:'#e8559c',pants:'#e8559c',shoe:'#fff',hair:'bun',hc:'#8d7468',dress:1,wr:1,fl:1},
 r40:{shirt:'#e8559c',pants:'#e8559c',shoe:'#fff',hair:'bun',hc:'#7a4326',dress:1,fl:1},
 r30:{shirt:'#e8559c',pants:'#e8559c',shoe:'#fff',hair:'loose',hc:'#5e2f1a',dress:1,fl:1,lash:1},
 r20:{shirt:'#e8559c',pants:'#e8559c',shoe:'#fff',hair:'loose',hc:'#35190f',dress:1,fl:1,lash:1},
 r10:{shirt:'#e8559c',pants:'#e8559c',shoe:'#fff',hair:'buns',hc:'#35190f',dress:1,fl:1},
 mama:{shirt:'#19a59a',pants:'#19a59a',shoe:'#fff',hair:'loose',hc:'#4a2412',dress:1,lash:1,band:'#ff5a7a',ear:1},
 melchor:{shirt:'#c2183c',pants:'#c2183c',shoe:'#ffd23e',hair:'none',crown:'#ffd23e',gem:'#e2141f',dress:1,ermine:1},
 gaspar:{shirt:'#1f8a50',pants:'#1f8a50',shoe:'#ffd23e',hair:'none',crown:'#ffd23e',gem:'#2c7be5',dress:1,ermine:1,bc:'#b5622a'},
 baltasar:{shirt:'#6a35c0',pants:'#6a35c0',shoe:'#ffd23e',hair:'none',crown:'#ffd23e',gem:'#1fb58a',turb:'#ff8a2e',dress:1,ermine:1,skin:'#9a6540',bc:'#241612'},
 rnino:{shirt:'#f08a1d',pants:'#5b4632',shoe:'#4a3326',hair:'side',hc:'#2a1710',glasses:1,susp:1},
 tbebe:{shirt:'#8fd3ff',pants:'#8fd3ff',shoe:'#8fd3ff',hair:'cap',capc:'#0b9444'},
 chema:{shirt:'#2f8f86',pants:'#4a4f6a',shoe:'#e0263a',hair:'old',hc:'#ececf2',apron:2,glasses:1,stache:1,wr:1,beret:'#5a3a86'},
 mar:{shirt:'#ffffff',pants:'#2c5fa8',shoe:'#ffc91f',hair:'loose',hc:'#b5482a',lash:1,rayas:'#2c6fd6',band:'#ffc91f'},
 abuelo:{shirt:'#24407e',pants:'#5a4a3a',shoe:'#2b1d1a',hair:'old',hc:'#ececf2',stache:1,wr:1,beret:'#1b2f60'},
 meche:{shirt:'#ff7a1a',pants:'#33507e',shoe:'#fff',hair:'bun',hc:'#dcdce6',wr:2,chaleco:1,ear:1},
 pablo:{shirt:'#3f9a78',pants:'#3d4468',shoe:'#7a4a24',hair:'side',hc:'#2a1a16',banda:1,ojeras:1},
 x1:{shirt:'#8e44ad',pants:'#34495e',shoe:'#fff',hair:'beanie',capc:'#e67e22',scarf:'#ffd34d'},
 x2:{shirt:'#ff6fae',pants:'#7a2d8c',shoe:'#fff',hair:'long',hc:'#c8691c',scarf:'#4cc3ff'},
 x3:{shirt:'#2e8b57',pants:'#2b3a55',shoe:'#e2141f',hair:'flat',hc:'#1d1512',scarf:'#ff5a4d'},
 x4:{shirt:'#d35400',pants:'#5b4632',shoe:'#2b1d1a',hair:'beanie',capc:'#2c7be5',scarf:'#fff'},
 x5:{shirt:'#16a085',pants:'#16a085',shoe:'#ffc91f',hair:'buns',hc:'#e0a526',dress:1},
};
function santaHat(c,cx,cy,wob=0){ // sits on top of head
  c.save();c.translate(cx,cy);
  P(c,c=>{c.moveTo(-128,-70);c.bezierCurveTo(-110,-190,-10,-240,70+wob*20,-205);c.bezierCurveTo(140+wob*30,-170,175+wob*30,-110,178+wob*36,-60+Math.abs(wob)*6);c.bezierCurveTo(150,-110,130,-120,122,-70);c.closePath();});fs(c,'#d9141e');
  ell(c,180+wob*36,-42,30,30);fs(c,'#fff',13);
  P(c,c=>{c.roundRect(-148,-100,296,52,26);});fs(c,'#fff',15);
  c.restore();
}
let BDC='#fff';
function beard(c,cx,cy,dr=0,rot=0){
  c.save();c.translate(cx,cy+dr);c.rotate(rot);
  P(c,c=>{c.moveTo(-140,10);
    const n=[[-150,70],[-128,125],[-88,168],[-35,196],[20,198],[72,176],[118,132],[146,76],[140,10]];
    let px=-140,py=10;for(const[x,y]of n){c.quadraticCurveTo((px+x)/2+(px+x)/2*.16,(py+y)/2+16,x,y);px=x;py=y;}
    c.bezierCurveTo(100,44,60,38,0,44);c.bezierCurveTo(-60,38,-100,44,-140,10);});fs(c,BDC,14);
  c.lineWidth=6;c.strokeStyle=BDC==='#fff'?'#c9ced8':'rgba(0,0,0,.28)';c.lineCap='round';
  for(const[x,y]of[[-80,95],[-20,140],[45,120],[90,80],[-40,80]]){P(c,c=>{c.arc(x,y,17,.3,2.4);});c.stroke();}
  // moustache
  P(c,c=>{c.moveTo(0,30);c.bezierCurveTo(-30,4,-80,14,-98,50);c.bezierCurveTo(-60,66,-20,64,0,44);c.bezierCurveTo(20,64,60,66,98,50);c.bezierCurveTo(80,14,30,4,0,30);});fs(c,BDC,11);
  c.restore();
}
export const FOTO={img:null};
// instant camera, 300x230 centred on 0,0. out: 0..1 how much of a print has come out below
export function camara(c,out=0,img){c.lineJoin=c.lineCap='round';
  if(out>0){c.save();c.beginPath();c.rect(-140,96,280,500);c.clip();c.translate(0,96-250+250*out);P(c,c=>{c.roundRect(-104,0,208,250,8);});fs(c,'#fff',11);if(img)c.drawImage(img,-88,16,176,176);c.restore();}
  P(c,c=>{c.roundRect(-60,-142,120,50,16);});fs(c,'#3a3f55',12);P(c,c=>{c.roundRect(-150,-105,300,205,30);});fs(c,'#fff3dc',15);P(c,c=>{c.roundRect(-150,52,300,50,16);});fs(c,'#3a3f55',12);
  ['#e2141f','#ff8a2e','#ffd23e','#2fb86a','#2c7be5'].forEach((q,i)=>{c.fillStyle=q;c.fillRect(-18+i*8,-98,8,146);});
  ell(c,0,-18,66,66);fs(c,'#3a3f55',13);ell(c,0,-18,42,42);fs(c,'#14202e',9);ell(c,-14,-32,14,11);c.fillStyle='#bfe9ff';c.fill();P(c,c=>{c.roundRect(-132,-86,62,42,8);});fs(c,'#ffe98a',9);ell(c,108,-62,20,20);fs(c,'#e2141f',9);}
export function drawProp(c,k,x,y,t){
  c.save();c.translate(x,y);c.lineJoin=c.lineCap='round';
  if(k==='cable'){for(const[w,q]of[[22,INK],[10,'#4a3f8a']]){c.lineWidth=w;c.strokeStyle=q;P(c,c=>{c.moveTo(0,20);c.bezierCurveTo(-60,90,50,150,-10,230);c.quadraticCurveTo(-50,290,-150,300-0);});c.stroke();}P(c,c=>{c.roundRect(-26,-34,52,56,12);});fs(c,'#f4f4f8',11);for(const q of[-12,12]){P(c,c=>{c.rect(q-5,-66,10,30);});fs(c,'#c8ccd8',7);}}
  if(k==='bell'){c.rotate(Math.sin(t*40)*.5);P(c,c=>{c.moveTo(-8,0);c.lineTo(-8,-34);c.lineTo(8,-34);c.lineTo(8,0);});fs(c,'#7a4a1f',9);P(c,c=>{c.moveTo(-40,-34);c.bezierCurveTo(-30,-50,-34,-92,0,-94);c.bezierCurveTo(34,-92,30,-50,40,-34);c.closePath();});fs(c,'#ffcf2e',11);ell(c,0,-30,9,9);fs(c,'#8a5a10',7);}
  if(k==='sopa'||k==='sopa0'){c.scale(1.15,1.15); // bowl, full or empty, with steam
    P(c,c=>{c.moveTo(-88,-30);c.bezierCurveTo(-78,34,-46,50,-34,56);c.lineTo(34,56);c.bezierCurveTo(46,50,78,34,88,-30);c.closePath();});fs(c,'#fbf8f0',13);c.save();c.clip();c.fillStyle='#2f7bdc';c.fillRect(-100,-8,200,15);c.restore();ell(c,0,-30,88,22);fs(c,k==='sopa'?'#ff9a24':'#dfe3ee',12);
    if(k==='sopa'){for(const[x,y,q]of[[-46,-32,'#ff5c1a'],[8,-38,'#5cb842'],[46,-29,'#ff5c1a'],[-14,-25,'#ffe699']]){ell(c,x,y,12,7);c.fillStyle=q;c.fill();}for(const q of[-34,4,40]){const w=Math.sin(t*3+q)*8;P(c,c=>{c.moveTo(q,-66);c.quadraticCurveTo(q+16+w,-88,q,-108);c.quadraticCurveTo(q-14-w,-126,q+4,-146);});c.lineWidth=10;c.strokeStyle='rgba(255,255,255,.85)';c.stroke();}}}
  if(k==='cazo'){c.rotate(.25);P(c,c=>{c.moveTo(0,-70);c.lineTo(0,110);});c.lineWidth=26;c.strokeStyle=INK;c.stroke();c.lineWidth=11;c.strokeStyle='#c3ccdc';c.stroke();ell(c,0,122,40,30);fs(c,'#c3ccdc',11);}
  if(k==='salv'||k==='salb'){c.scale(.95,.95);if(k==='salv')c.rotate(Math.PI-.35);else c.rotate(2.5); // salt shaker, held upside down
    P(c,c=>{c.moveTo(-36,-44);c.lineTo(36,-44);c.lineTo(46,58);c.lineTo(-46,58);c.closePath();});fs(c,'#f7f7ff',12);c.save();c.clip();c.fillStyle='#3380e6';c.fillRect(-60,-16,120,46);c.restore();P(c,c=>{c.moveTo(-40,-44);c.bezierCurveTo(-40,-98,40,-98,40,-44);c.closePath();});fs(c,'#bdc7e0',12);for(const[x,y]of[[-15,-64],[0,-74],[15,-64]]){ell(c,x,y,4.5,4.5);c.fillStyle=INK;c.fill();}}
  if(k==='zana'){c.rotate(.5);P(c,c=>{c.moveTo(-26,-34);c.quadraticCurveTo(0,-52,26,-34);c.quadraticCurveTo(18,30,0,82);c.quadraticCurveTo(-18,30,-26,-34);});fs(c,'#ff7a1a',12);c.lineWidth=6;c.strokeStyle='#c9500a';P(c,c=>{c.moveTo(-14,-8);c.lineTo(2,-6);c.moveTo(12,20);c.lineTo(0,22);});c.stroke();for(const r of[-.5,0,.5]){c.save();c.translate(0,-42);c.rotate(r);ell(c,0,-26,10,28);fs(c,'#46b04a',9);c.restore();}}
  if(k==='papa'){ell(c,0,0,48,38,.3);fs(c,'#e0b070',12);c.fillStyle='#a87838';for(const[x,y]of[[-18,-8],[12,6],[20,-14],[-6,16]]){ell(c,x,y,4,3);c.fill();}}
  if(k==='dulce'){c.rotate(Math.sin(t*3)*.08-.2);for(const d of[-1,1]){P(c,c=>{c.moveTo(d*32,0);c.lineTo(d*78,-28);c.lineTo(d*68,0);c.lineTo(d*78,28);c.closePath();});fs(c,'#ff6fae',11);}ell(c,0,0,40,36);fs(c,'#ff3b77',12);c.lineWidth=9;c.strokeStyle='#fff';P(c,c=>{c.arc(0,0,20,-1.2,3.4);});c.stroke();}
  if(k==='nota'){c.rotate(-.06);P(c,c=>{c.roundRect(-52,-66,104,132,6);});fs(c,'#fff6da',11);c.lineWidth=7;c.strokeStyle='#7557cc';for(const y of[-36,-10,16]){P(c,c=>{c.moveTo(-32,y);c.lineTo(32,y+3);});c.stroke();}ell(c,0,60,15,15);c.fillStyle=INK;c.fill();}
  if(k.startsWith('zap:')){const[,q,sc,fl]=k.split(':');c.scale((+sc||.6)*(fl?-1:1),+sc||.6);c.translate(-180,-190);zapato2d(c,q);}
  if(k.startsWith('caja')){c.scale(1.1,1.1);regalo2d(c,'#2c7be5','#ffd23e');}
  if(k==='aguja'){c.rotate(-.5);P(c,c=>{c.moveTo(0,-14);c.bezierCurveTo(60,-90,-70,-60,-40,60);});c.lineWidth=8;c.strokeStyle='#e0263a';c.stroke();P(c,c=>{c.moveTo(0,34);c.lineTo(0,-78);});c.lineWidth=18;c.strokeStyle=INK;c.stroke();c.lineWidth=8;c.strokeStyle='#dfe8f2';c.stroke();}
  if(k==='martillo'){c.rotate(.2);P(c,c=>{c.roundRect(-9,-110,18,130,6);});fs(c,'#b9783f',10);P(c,c=>{c.roundRect(-52,-142,104,44,10);});fs(c,'#8d99b5',12);}
  if(k==='tijeras'){const o=.25+.22*Math.abs(Math.sin(t*9));for(const q of[-1,1]){c.save();c.rotate(-1.2+q*o);P(c,c=>{c.moveTo(-9,10);c.lineTo(-7,-110);c.lineTo(9,10);c.closePath();});fs(c,'#dfe8f2',9);ell(c,q*6,30,20,24);c.lineWidth=16;c.strokeStyle=INK;c.stroke();c.lineWidth=7;c.strokeStyle='#ffb02e';c.stroke();c.restore();}}
  if(k==='baston'){P(c,c=>{c.moveTo(0,196);c.lineTo(0,-34);c.bezierCurveTo(0,-82,-58,-82,-58,-34);});c.lineWidth=33;c.strokeStyle=INK;c.stroke();c.lineWidth=16;c.strokeStyle='#c9793a';c.stroke();P(c,c=>{c.moveTo(0,186);c.lineTo(0,197);});c.lineWidth=18;c.strokeStyle='#fff';c.stroke();ell(c,0,0,22,22);fs(c,INK,0);}
  if(k==='tazon'){c.scale(1.15,1.15);P(c,c=>{c.ellipse(60,-36,30,32,0,0,7);});c.lineWidth=30;c.strokeStyle=INK;c.stroke();c.lineWidth=13;c.strokeStyle='#ffcc33';c.stroke();P(c,c=>{c.moveTo(-58,-88);c.lineTo(58,-88);c.lineTo(48,14);c.quadraticCurveTo(46,26,34,26);c.lineTo(-34,26);c.quadraticCurveTo(-46,26,-48,14);c.closePath();});fs(c,'#ffcc33',12);c.fillStyle='#e8303a';c.fillRect(-50,-44,100,24);ell(c,0,-88,58,17);fs(c,'#6a3418',10);for(const[x,y]of[[-24,-96],[8,-102],[30,-92]]){P(c,c=>{c.roundRect(x-15,y-13,30,24,8);});fs(c,'#fff',8);}
    c.lineCap='round';for(const q of[-22,20]){const w=Math.sin(t*3+q)*8;P(c,c=>{c.moveTo(q,-124);c.quadraticCurveTo(q+16+w,-146,q,-166);c.quadraticCurveTo(q-14-w,-184,q+4,-204);});c.lineWidth=9;c.strokeStyle='rgba(255,255,255,.85)';c.stroke();}}
  if(k==='bandeja'||k==='bandeja0'){ell(c,0,4,104,18);fs(c,'#dfe6f2',11);if(k==='bandeja')for(const x of[-58,0,58]){P(c,c=>{c.roundRect(x-24,-56,48,56,9);});fs(c,'#ffcc33',9);ell(c,x,-56,23,8);fs(c,'#6a3418',7);}}
  if(k==='ball'){ell(c,0,0,46,46);fs(c,'#f4efe6',12);c.fillStyle=INK;for(let i=0;i<5;i++){const a=i*1.257-1.57;ell(c,Math.cos(a)*34,Math.sin(a)*34,11,11);c.fill();}ell(c,0,0,15,15);c.fill();}
  if(k==='jar'){P(c,c=>{c.roundRect(-52,-110,104,120,20);});fs(c,'#cfeefb',11);c.save();P(c,c=>{c.roundRect(-46,-104,92,108,16);});c.clip();for(let i=0;i<11;i++){ell(c,-34+(i%4)*23,-6-Math.floor(i/4)*17,14,11);fs(c,'#ffcf2e',5);}c.restore();P(c,c=>{c.roundRect(-58,-128,116,24,8);});fs(c,'#c0392b',9);P(c,c=>{c.rect(-48,-92,96,34);});fs(c,'#fff',6);c.fillStyle=INK;c.font='23px Lilita';c.textAlign='center';c.fillText('VENTANA',0,-67);}
  if(k==='cuaderno'){c.rotate(-.1);P(c,c=>{c.roundRect(-52,-66,104,128,7);});fs(c,'#5e2442',12);c.fillStyle='#e0ad3d';c.fillRect(22,-60,13,116);P(c,c=>{c.moveTo(-38,-60);c.lineTo(-38,56);});c.lineWidth=5;c.strokeStyle='#3a1228';c.stroke();ell(c,-10,62,15,15);c.fillStyle=INK;c.fill();}
  if(k==='tape'){ell(c,0,0,38,38);fs(c,'#e8c56a',12);ell(c,0,0,15,15);fs(c,'#fff6da',9);P(c,c=>{c.rect(26,-10,58,24);});fs(c,'#f3dc97',8);}
  if(k==='huevo'){c.translate(0,-46);c.scale(.78,.78);huevo2d(c,0,0,t);}
  if(k==='farol'){c.translate(0,60);c.scale(1.2,1.2);const G=c.createRadialGradient(0,0,10,0,0,96);G.addColorStop(0,'rgba(255,214,100,.55)');G.addColorStop(1,'rgba(255,214,100,0)');c.fillStyle=G;c.beginPath();c.arc(0,0,96,0,7);c.fill();P(c,c=>{c.arc(0,-34,24,Math.PI,0);});c.lineWidth=8;c.strokeStyle=INK;c.stroke();P(c,c=>{c.roundRect(-24,-24,48,54,10);});fs(c,'#ffe07a',10);P(c,c=>{c.moveTo(-32,-22);c.lineTo(32,-22);c.lineTo(16,-42);c.lineTo(-16,-42);c.closePath();});fs(c,'#e2701f',9);P(c,c=>{c.roundRect(-32,28,64,16,5);});fs(c,'#e2701f',9);}
  if(k==='cap'){c.translate(0,14);c.scale(.62,.62);P(c,c=>{c.moveTo(-110,20);c.bezierCurveTo(-110,-120,110,-120,110,14);c.closePath();});fs(c,'#0b9444',18);P(c,c=>{c.moveTo(-104,22);c.bezierCurveTo(-190,14,-206,44,-190,56);c.bezierCurveTo(-120,46,-40,40,110,22);c.closePath();});fs(c,'#0b9444',16);ell(c,0,-86,13,9);fs(c,'#0b9444',10);}
  if(k==='vaso'){c.scale(1.25,1.25);P(c,c=>{c.moveTo(-32,-62);c.lineTo(32,-62);c.lineTo(24,18);c.lineTo(-24,18);c.closePath();});fs(c,'#eaf7ff',11);P(c,c=>{c.moveTo(-26,-38);c.lineTo(26,-38);c.lineTo(20,12);c.lineTo(-20,12);c.closePath();});c.fillStyle='#4ab4ff';c.fill();c.fillStyle='rgba(255,255,255,.8)';c.fillRect(-18,-32,7,34);}
  if(k==='mug'){P(c,c=>{c.roundRect(-30,-52,60,66,10);});fs(c,'#e2141f',10);ell(c,0,-50,27,9);fs(c,'#5b3018',7);}
  if(k==='phone'){c.rotate(-.5);P(c,c=>{c.roundRect(-20,-74,40,108,16);});fs(c,'#8f2230',11);ell(c,-4,-72,25,20);fs(c,'#8f2230',11);ell(c,-4,34,25,20);fs(c,'#8f2230',11);}
  if(k.startsWith('p:')){const[,key,half]=k.split(':');c.translate(half==='L'?-14:half==='R'?14:0,-34);c.rotate(half==='L'?-.25:half==='R'?.25:-.04);paper(c,key,210,142,half==='L'?-1:half==='R'?1:0);}
  if(k==='alto'){P(c,c=>{c.roundRect(-9,-120,18,150,6);});fs(c,'#e9c07a',10);c.translate(0,-176);const O=r=>P(c,c=>{for(let i=0;i<8;i++){const a=Math.PI/8+i*Math.PI/4;c[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r);}c.closePath();});O(88);fs(c,'#fff',12);O(74);c.fillStyle='#e2141f';c.fill();c.fillStyle='#fff';c.font='54px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText('ALTO',0,4);}
  if(k==='marker'){c.rotate(.5);P(c,c=>{c.roundRect(-9,-44,18,70,6);});fs(c,'#0e9a43',8);P(c,c=>{c.rect(-5,26,10,14);});fs(c,'#0e9a43',6);}
  if(k==='suit'){c.rotate(Math.sin(t*5)*.03);const w=96,y=26,h=118; // brown suitcase, his orange sleeve sticks out
    P(c,c=>{c.moveTo(-26,y);c.bezierCurveTo(-26,-14,26,-14,26,y);});c.lineWidth=20;c.strokeStyle=INK;c.stroke();c.lineWidth=8;c.strokeStyle='#5a2f1a';c.stroke();
    P(c,c=>{c.moveTo(w-14,y+54);c.quadraticCurveTo(w+34,y+58,w+26,y+118);});c.lineWidth=42;c.strokeStyle=INK;c.stroke();c.lineWidth=26;c.strokeStyle='#f08a1d';c.stroke();P(c,c=>{c.moveTo(w+10,y+112);c.lineTo(w+42,y+116);});c.lineWidth=16;c.strokeStyle='#fff';c.stroke();
    P(c,c=>{c.roundRect(-w,y,2*w,h,16);});fs(c,'#9a5a30',13);c.fillStyle='#5a2f1a';for(const x of[-62,40]){c.fillRect(x,y+6,22,h-12);}c.fillStyle='#ffd23e';for(const x of[-58,44])c.fillRect(x,y+18,14,18);ell(c,-10,y+72,20,20);fs(c,'#4cc3ff',7);}
  if(k==='cam'){c.scale(.62,.62);camara(c);}
  if(k==='camL'){c.scale(.8,.8);camara(c);}
  if(k==='foto'&&FOTO.img){c.rotate(-.08);P(c,c=>{c.roundRect(-74,-150,148,178,8);});fs(c,'#fff',9);c.drawImage(FOTO.img,-62,-138,124,124);}
  if(k==='catalejo'){c.rotate(-.5);for(const[x,w,h,q]of[[-30,66,44,'#7a4a24'],[36,60,56,'#ffcf2e'],[96,62,70,'#7a4a24'],[152,20,82,'#ffcf2e']]){P(c,c=>{c.roundRect(x,-h/2,w,h,8);});fs(c,q,11);}}
  if(k==='caballito')caballito(c,0,50,.62);
  if(k==='trapo'||k==='trapoL'){ // string round the wrist with a scrap of burst red balloon
    c.lineWidth=15;c.strokeStyle=INK;P(c,c=>{c.arc(0,-4,20,0,7);});c.stroke();c.lineWidth=7;c.strokeStyle='#fff';c.stroke();P(c,c=>{c.moveTo(0,14);c.quadraticCurveTo(14,40,2,58);});c.lineWidth=13;c.strokeStyle=INK;c.stroke();c.lineWidth=6;c.strokeStyle='#fff';c.stroke();
    c.translate(2,56);c.rotate(Math.sin(t*3)*.12);P(c,c=>{c.moveTo(-8,0);c.quadraticCurveTo(-44,20,-40,62);c.lineTo(-22,48);c.lineTo(-10,82);c.lineTo(6,52);c.lineTo(26,74);c.lineTo(30,40);c.quadraticCurveTo(34,14,10,0);c.closePath();});fs(c,'#e2141f',10);c.fillStyle='rgba(255,255,255,.75)';ell(c,-18,26,6,11,.4);c.fill();}
  if(k==='lapiz'){c.rotate(.5);lapiz(c,.62);}
  if(k==='hoja'){c.rotate(-.08);c.translate(0,-50);hojita(c);}
  if(k.startsWith('cera')){const L=+(k.split(':')[1]||1);c.rotate(+(k.split(':')[2]||.5));P(c,c=>{c.moveTo(-13,22);c.lineTo(-13,-20-L*66);c.lineTo(-6,-42-L*66);c.lineTo(6,-42-L*66);c.lineTo(13,-20-L*66);c.lineTo(13,22);c.closePath();});fs(c,'#e0263a',9);c.fillStyle='#ffd9cf';c.fillRect(-9,-14-L*56,18,L*56+10);} // red wax crayon: cera:length:angle
  if(k.startsWith('lint')){c.rotate(+(k.split(':')[1]||0));P(c,c=>{c.roundRect(-16,-46,32,84,9);});fs(c,'#2c7be5',10);P(c,c=>{c.moveTo(-17,-44);c.lineTo(-31,-82);c.lineTo(31,-82);c.lineTo(17,-44);c.closePath();});fs(c,'#ffc91f',10);ell(c,0,-83,30,9);fs(c,'#fff6cf',7);} // flashlight, points up: lint:angle
  if(k==='uva')uva(c,0,-14,24);
  if(k==='rey')rey(c,0,-6,1.25);if(k==='rey2'){rey(c,-34,-6,1.1);rey(c,34,-6,1.1);}
  if(k==='cereza'){P(c,c=>{c.moveTo(0,-20);c.quadraticCurveTo(6,-60,34,-76);});c.lineWidth=9;c.strokeStyle='#3f8f3a';c.stroke();ell(c,0,0,30,28);fs(c,'#f01838',10);ell(c,-10,-10,7,6);c.fillStyle='#fff';c.fill();}
  if(k==='tamal'){ell(c,0,18,104,26);fs(c,'#fff',11);for(const[x,y,r]of[[-46,-8,-.2],[46,-8,.2],[0,-40,0]]){c.save();c.translate(x,y);c.rotate(r);P(c,c=>{c.moveTo(-40,-22);c.lineTo(-62,-36);c.lineTo(-58,34);c.lineTo(-40,22);c.quadraticCurveTo(0,34,40,22);c.lineTo(58,34);c.lineTo(62,-36);c.lineTo(40,-22);c.quadraticCurveTo(0,-34,-40,-22);});fs(c,'#f0d27a',10);c.lineWidth=5;c.strokeStyle='#b98a2c';P(c,c=>{c.moveTo(-28,-6);c.lineTo(28,-6);c.moveTo(-28,8);c.lineTo(28,8);});c.stroke();c.restore();}for(let i=0;i<3;i++){c.globalAlpha=.6;P(c,c=>{const x=-34+i*34;c.moveTo(x,-78);c.quadraticCurveTo(x+14*Math.sin(t*4+i),-100,x,-124);});c.lineWidth=9;c.strokeStyle='#fff';c.stroke();c.globalAlpha=1;}}
  if(k==='bolsa'){c.save();c.scale(1.35,1.35);P(c,c=>{c.moveTo(-52,-20);c.bezierCurveTo(-84,60,-40,78,0,78);c.bezierCurveTo(40,78,84,60,52,-20);c.closePath();});fs(c,'#b0407a',11);ell(c,0,-20,54,18);fs(c,'#3a1428',11);ell(c,0,36,15,15);fs(c,'#ffd23e',7);const q=(t*.8)%1,x=Math.sin(t*7)*22,y=-50-q*80;c.lineWidth=5;c.strokeStyle=INK;const w=Math.abs(Math.sin(t*26))*18+6;for(const s of[-1,1]){ell(c,x+s*w*.7,y,w,14,s*.4);fs(c,'#e8e2d4',6);}ell(c,x,y,5,13);c.fillStyle=INK;c.fill();c.restore();}
  if(k==='moneda'){ell(c,0,-10,26,26);fs(c,'#ffd23e',10);ell(c,0,-10,14,14);fs(c,'#ffe98a',5,'#b98a2c');}
  if(k==='antorcha'||k==='antorcha0'){P(c,c=>{c.moveTo(-13,80);c.lineTo(-19,-70);c.lineTo(19,-70);c.lineTo(13,80);c.closePath();});fs(c,'#8a5a30',11);P(c,c=>{c.roundRect(-30,-104,60,46,12);});fs(c,k==='antorcha'?'#5a3a24':'#2a2424',11);if(k==='antorcha')llama(c,0,-92,1,t);else for(let i=0;i<4;i++){const q=(t*.7+i/4)%1;c.globalAlpha=(1-q)*.8;ell(c,Math.sin(q*7+i)*16,-110-q*110,14+q*22,14+q*22);fs(c,'#dfe3ee',7);c.globalAlpha=1;}ell(c,0,0,17,17);c.fillStyle=INK;c.fill();}
  if(k==='leche'){P(c,c=>{c.moveTo(-18,-112);c.lineTo(18,-112);c.lineTo(18,-82);c.quadraticCurveTo(40,-66,40,-40);c.lineTo(40,30);c.quadraticCurveTo(40,42,28,42);c.lineTo(-28,42);c.quadraticCurveTo(-40,42,-40,30);c.lineTo(-40,-40);c.quadraticCurveTo(-40,-66,-18,-82);c.closePath();});fs(c,'#fff',11);P(c,c=>{c.rect(-22,-124,44,20);});fs(c,'#e2141f',9);P(c,c=>{c.rect(-34,-30,68,36);});c.fillStyle='#4aa8ff';c.fill();c.fillStyle='#fff';c.font='25px Lilita';c.textAlign='center';c.fillText('LECHE',0,-3);}
  if(k==='balde'){P(c,c=>{c.arc(0,-10,46,Math.PI,0);});c.lineWidth=9;c.strokeStyle=INK;c.stroke();P(c,c=>{c.moveTo(-54,-8);c.lineTo(54,-8);c.lineTo(40,86);c.lineTo(-40,86);c.closePath();});fs(c,'#6fa8d8',12);ell(c,0,-8,54,14);fs(c,'#bfeaff',9);}
  if(k==='gato'){c.scale(.8,.8);gato(c,0,60,t,{});}
  if(k==='sombrero'){c.scale(1.05,1.05);sombrero(c,0,30);}
  if(k==='paja'){c.strokeStyle=INK;for(const[w,q]of[[15,INK],[7,'#ffd65a']]){c.lineWidth=w;c.strokeStyle=q;for(let i=0;i<9;i++){const a=-2.6+i*.26;P(c,c=>{c.moveTo(0,10);c.quadraticCurveTo(Math.cos(a)*40,-20+Math.sin(a)*30,Math.cos(a)*84,Math.sin(a)*80);});c.stroke();}}}
  if(k==='tel'||k==='tel0'){c.rotate(k==='tel'?.12:0);P(c,c=>{c.roundRect(-17,-84,34,168,15);});fs(c,'#d9202b',11);for(const q of[-72,72]){P(c,c=>{c.roundRect(-16,q-27,58,54,17);});fs(c,'#d9202b',11);}P(c,c=>{c.roundRect(-10,-78,20,156,10);});c.fillStyle='#d9202b';c.fill();c.fillStyle='rgba(255,255,255,.4)';c.fillRect(-9,-58,6,116);if(k==='tel'){ell(c,0,0,17,17);c.fillStyle=INK;c.fill();}}
  if(k==='cono'||k==='cono0'){c.rotate(.06);P(c,c=>{c.moveTo(-40,-34);c.lineTo(40,-34);c.lineTo(0,74);c.closePath();});fs(c,'#e2a14e',11);c.save();c.clip();c.lineWidth=5;c.strokeStyle='#a8682a';for(let i=-4;i<5;i++){P(c,c=>{c.moveTo(i*20-60,-40);c.lineTo(i*20+40,80);c.moveTo(i*20+60,-40);c.lineTo(i*20-40,80);});c.stroke();}c.restore();P(c,c=>{c.roundRect(-46,-46,92,20,9);});fs(c,'#f0b765',9);
    if(k==='cono'){ell(c,0,-88,56,50);fs(c,'#ff8ac0',11);P(c,c=>{c.moveTo(-50,-62);c.quadraticCurveTo(-38,-30,-24,-54);c.quadraticCurveTo(-8,-22,8,-52);c.quadraticCurveTo(26,-28,50,-62);});c.fillStyle='#ff8ac0';c.fill();c.lineWidth=9;c.strokeStyle=INK;c.stroke();c.fillStyle='rgba(255,255,255,.7)';ell(c,-20,-106,13,9,-.5);c.fill();c.lineWidth=6;for(const[x,y,q]of[[14,-108,'#fff'],[28,-84,'#ffd23e'],[-6,-80,'#fff'],[-32,-82,'#ffd23e']]){c.strokeStyle=q;P(c,c=>{c.moveTo(x-6,y-4);c.lineTo(x+6,y+4);});c.stroke();}ell(c,4,-140,14,14);fs(c,'#e2141f',8);}
    ell(c,0,18,15,15);c.fillStyle=INK;c.fill();}
  if(k.startsWith('plato:'))plato(c,0,0,1,+k.slice(6));
  if(k==='perro'){c.scale(.82,.82);perro(c,0,170,t,{eyes:'shut'});}
  if(k==='perro2'){c.scale(.82,.82);perro(c,0,170,t,{eyes:'dot'});}
  if(k==='mtorta'||k==='mtorta2'){const q=k==='mtorta'?-1:1;c.scale(1.25*q,1.25);c.save();c.beginPath();c.moveTo(-90,-80);c.lineTo(0,-80);for(let i=0;i<5;i++)c.lineTo(i%2?9:-5,-60+i*24);c.lineTo(-90,60);c.closePath();c.clip();P(c,c=>{c.moveTo(-60,0);c.bezierCurveTo(-60,-52,60,-52,60,0);c.closePath();});fs(c,'#dd9a45',10);P(c,c=>{c.rect(-62,0,124,14);});fs(c,'#59b548',7);P(c,c=>{c.roundRect(-60,16,120,22,10);});fs(c,'#dd9a45',10);c.restore();}
  if(k==='torta'){P(c,c=>{c.moveTo(-60,0);c.bezierCurveTo(-60,-52,60,-52,60,0);c.closePath();});fs(c,'#dd9a45',10);P(c,c=>{c.rect(-62,0,124,14);});fs(c,'#59b548',7);P(c,c=>{c.roundRect(-60,16,120,22,10);});fs(c,'#dd9a45',10);}
  c.restore();
}

// handwritten paper: PAPERS[key] = text lines, ink, font, burnt edges, heart
export const PAPERS={final:{l:['LA FINAL','QUE PERDIMOS'],c:'#c0392b',f:'Marker'},tomi:{l:['TOMI'],c:'#8e2fd0',f:'Brush',burn:1,heart:1},tomi0:{l:['TOMI'],c:'#8e2fd0',f:'Brush',heart:1},lu:{l:['LU'],c:'#0e9a43',f:'Marker'},mudo:{l:['MAÑANA','ME MUDO'],c:'#0e9a43',f:'Marker',burn:1},mudo0:{l:['MAÑANA','ME MUDO'],c:'#0e9a43',f:'Marker'},blank:{l:[],c:'#000',f:'Marker'},backb:{l:[],c:'#8e2fd0',f:'Brush',burn:1,heart:2},pelo:{l:['TENGO MUCHO','PELO'],c:'#8f2230',f:'Marker'},green:{l:['MAÑ'],c:'#0e9a43',f:'Marker',burn:2}};
export function paper(c,key,w,h,half=0){ // centred on 0,0
  const k=PAPERS[key],b=k.burn||0;c.save();c.lineJoin=c.lineCap='round';
  if(half){c.beginPath();const s=half;c.moveTo(s*w,-h);c.lineTo(0,-h);for(let i=0;i<=8;i++)c.lineTo((i%2?1:-1)*w*.03,-h/2+h*i/8);c.lineTo(0,h);c.lineTo(s*w,h);c.closePath();c.clip();}
  const E=[];const n=13;let r=11+key.length*7;const R=()=>{r=(r*16807)%2147483647;return r/2147483647;};
  const side=(x0,y0,x1,y1,q)=>{for(let i=0;i<n;i++){const u=i/n;const j=q&&i?R()*q:0;const dx=y1-y0,dy=x0-x1,l=Math.hypot(dx,dy);E.push([x0+(x1-x0)*u-dx/l*j,y0+(y1-y0)*u-dy/l*j]);}};
  const W=w/2,H=h/2;side(-W,-H,W,-H,b===2?h*.2:b?h*.07:0);side(W,-H,W,H,b?w*.12:0);side(W,H,-W,H,b?h*.12:0);side(-W,H,-W,-H,b===2?w*.1:b?w*.03:0);
  const P0=()=>{c.beginPath();E.forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](x,y));c.closePath();};
  P0();c.fillStyle='#fffaf0';c.fill();c.save();P0();c.clip();
  c.strokeStyle='#bcd3ea';c.lineWidth=Math.max(1,h*.008);for(let y=-H+h*.2;y<H;y+=h*.15){c.beginPath();c.moveTo(-W,y);c.lineTo(W,y);c.stroke();}
  if(b){for(const[lw,col]of[[h*.34,'rgba(196,140,70,.35)'],[h*.2,'rgba(120,66,28,.6)'],[h*.1,'#2a1510']]){P0();c.lineWidth=lw;c.strokeStyle=col;c.stroke();}}
  c.fillStyle=k.c;c.textAlign='center';c.textBaseline='middle';const L=k.l.length;let fs=L>1?h*.33:h*.6;c.font=`${fs}px ${k.f}`;const mw=Math.max(1,...k.l.map(t=>c.measureText(t).width));if(mw>w*.8)fs*=w*.8/mw;c.font=`${fs}px ${k.f}`;
  k.l.forEach((t,i)=>c.fillText(t,k.heart===1?-w*.05:0,(i-(L-1)/2)*h*.36));
  if(k.heart){const s=k.heart===2?h*.3:h*.13,x=k.heart===2?0:w*.36,y=k.heart===2?0:-h*.2;c.beginPath();c.moveTo(x,y+s*.8);c.bezierCurveTo(x-s*1.5,y-s*.2,x-s*.7,y-s*1.1,x,y-s*.35);c.bezierCurveTo(x+s*.7,y-s*1.1,x+s*1.5,y-s*.2,x,y+s*.8);c.fill();}
  c.restore();P0();c.lineWidth=Math.max(5,h*.045);c.strokeStyle=INK;c.stroke();if(b){P0();c.lineWidth=h*.016;c.strokeStyle='#ff8a1f';c.stroke();}
  c.restore();}
function eyes(c,k,lx,ly,t){
  const X=62,Y=-8;c.lineCap='round';c.lineJoin='round';c.strokeStyle=c.fillStyle=INK;
  for(const s of[-1,1]){const x=s*X,y=Y;c.save();c.translate(x,y);
    let e=k;if(k==='wink')e=s<0?'half':'dot';
    if(e==='dot'||e==='sad'){ell(c,lx*20,ly*14,16,25);c.fill();c.fillStyle='#fff';ell(c,lx*20+4,ly*14-9,4.5,6);c.fill();}
    if(e==='wide'){ell(c,0,0,43,43);fs(c,'#fff',11);ell(c,lx*20,ly*20,13,13);c.fillStyle=INK;c.fill();}
    if(e==='huge'){ell(c,s*4,-6,56,58);fs(c,'#fff',12);ell(c,s*4+lx*24,-6+ly*24,9,9);c.fillStyle=INK;c.fill();}
    if(e==='wet'){ell(c,0,0,36,40);fs(c,INK,0);c.fillStyle='#fff';ell(c,-10,-13,13,14);c.fill();ell(c,11,12,7,8);c.fill();}
    c.lineWidth=11;
    if(e==='happy'){P(c,c=>{c.arc(0,14,30,Math.PI*1.12,Math.PI*1.88);});c.stroke();}
    if(e==='shut'){P(c,c=>{c.arc(0,-10,28,Math.PI*.15,Math.PI*.85);});c.stroke();}
    if(e==='squint'){P(c,c=>{c.moveTo(26*s,-22);c.lineTo(-20*s,2);c.lineTo(26*s,24);});c.stroke();}
    if(e==='line'){P(c,c=>{c.moveTo(-28,0);c.lineTo(28,0);});c.stroke();}
    if(e==='half'||e==='angry'){P(c,c=>{c.arc(lx*10,0,21,0,Math.PI);});c.fillStyle=INK;c.fill();P(c,c=>{c.moveTo(-32,e==='angry'?-s*-7:0);c.lineTo(32,e==='angry'?s*-7:0);});c.stroke();}
    c.restore();}
}
let BC=INK,BW=12;
function brows(c,k,t){c.lineWidth=BW;c.lineCap='round';c.strokeStyle=BC;
  for(const s of[-1,1]){c.save();c.translate(s*64,-74);c.scale(s,1);
    P(c,c=>{if(k==='up'){c.moveTo(-32,-8);c.quadraticCurveTo(4,-34,36,-4);}
     else if(k==='angry'){c.moveTo(-36,22);c.quadraticCurveTo(0,8,34,-12);}
     else if(k==='sad'){c.moveTo(-32,-16);c.quadraticCurveTo(0,-12,34,12);}
     else if(k==='skew'){if(s<0){c.moveTo(-34,18);c.lineTo(34,4);}else{c.moveTo(-30,-16);c.quadraticCurveTo(4,-34,36,-8);}}
     else if(k==='none'){}
     else{c.moveTo(-30,0);c.quadraticCurveTo(2,-16,34,2);}});c.stroke();c.restore();}
}
function teeth(c,w,h){c.save();c.clip();c.fillStyle='#fff';c.fillRect(-w,-4,2*w,h);c.strokeStyle=INK;c.lineWidth=4;for(let x=-w;x<w;x+=24){P(c,c=>{c.moveTo(x,-4);c.lineTo(x,h-4);});c.stroke();}P(c,c=>{c.moveTo(-w,h-4);c.lineTo(w,h-4);});c.stroke();c.restore();}
function mouth(c,k,t,open=1){
  c.save();c.translate(0,64);c.lineWidth=11;c.lineCap=c.lineJoin='round';c.strokeStyle=INK;
  if(k==='talk'){const o=[.25,.9,.5,1,.3,.75][Math.floor(t*11)%6];ell(c,0,6,30+8*(1-o),6+24*o);fs(c,'#4a0f12',9);if(o>.6){c.save();c.clip();ell(c,0,30*o,22,13);c.fillStyle='#e85b62';c.fill();c.restore();}}
  else if(k==='shout'){const o=.85+.15*Math.sin(t*38);P(c,c=>{c.moveTo(-62,-22);c.quadraticCurveTo(0,-40,62,-22);c.bezierCurveTo(74,62*o,34,80*o,0,80*o);c.bezierCurveTo(-34,80*o,-74,62*o,-62,-22);});fs(c,'#4a0f12',11);c.save();c.clip();c.fillStyle='#fff';c.fillRect(-70,-44,140,34);ell(c,0,74*o,38,24);c.fillStyle='#e85b62';c.fill();c.restore();c.lineWidth=11;c.stroke();}
  else if(k==='grin'){P(c,c=>{c.moveTo(-84,-14);c.quadraticCurveTo(0,8,84,-14);c.bezierCurveTo(66,60,28,64,0,64);c.bezierCurveTo(-28,64,-66,60,-84,-14);c.closePath();});fs(c,'#2b0f10',11);teeth(c,84,26);P(c,c=>{c.moveTo(-84,-14);c.quadraticCurveTo(0,8,84,-14);});c.stroke();}
  else if(k==='gap'){P(c,c=>{c.moveTo(-84,-14);c.quadraticCurveTo(0,8,84,-14);c.bezierCurveTo(66,60,28,64,0,64);c.bezierCurveTo(-28,64,-66,60,-84,-14);c.closePath();});fs(c,'#2b0f10',11);c.save();c.clip();c.fillStyle='#fff';c.fillRect(-84,-14,50,32);c.fillRect(34,-14,50,32);c.fillStyle='#e85b62';ell(c,0,60,34,20);c.fill();c.restore();P(c,c=>{c.moveTo(-84,-14);c.quadraticCurveTo(0,8,84,-14);});c.stroke();}
  else if(k==='chupon'){ell(c,0,4,44,32);fs(c,'#ff7ad1',10);ell(c,0,4,18,18);fs(c,'#ffd23e',9);}
  else{P(c,c=>{
    if(k==='smile')c.arc(0,-22,46,.5,Math.PI-.5);
    if(k==='o'){c.ellipse(0,8,20,26,0,0,7);}
    if(k==='O'){c.ellipse(0,14,34,46,0,0,7);}
    if(k==='flat'){c.moveTo(-26,4);c.lineTo(26,4);}
    if(k==='frown')c.arc(0,40,40,Math.PI+.55,-.55);
    if(k==='smirk'){c.moveTo(-34,10);c.quadraticCurveTo(14,24,42,-12);}
    if(k==='wavy'){c.moveTo(-42,4);for(let i=0;i<7;i++)c.lineTo(-35+i*12,(i%2?10:-8)+4);}
    if(k==='cry'){c.moveTo(-44,30);c.bezierCurveTo(-30,-14,30,-14,44,30);c.bezierCurveTo(20,16,-20,16,-44,30);}
    if(k==='zip'){c.moveTo(-40,4);c.lineTo(40,4);for(let i=-3;i<=3;i++){c.moveTo(i*12,-6);c.lineTo(i*12,14);}}
  });if('oO'.includes(k)||k==='cry'){c.fillStyle='#2b0f10';c.fill();}c.stroke();}
  c.restore();
}
function hairBack(c,L,s){
  if(L.hair==='afro'&&!s.santa||s.afro>0){const g=s.santa?s.afro:1;c.fillStyle='#1d1417';for(let i=0;i<17;i++){const a=Math.PI*.80+i/16*Math.PI*1.4;const r=158+26*g;ell(c,Math.cos(a)*r*.98,Math.sin(a)*r-14,46*g+4,46*g+4);fs(c,L.hc||'#1d1417',6,L.hc?'#a9a9b6':'#3a2a2c');}}
  if(L.hair==='buns'){const h=L.hc||'#3b2016';for(const x of[-172,172]){ell(c,x,16,46,58);fs(c,h);}}
  if(L.hair==='bun'){ell(c,0,-186,62,54);fs(c,L.hc,14);P(c,c=>{c.arc(0,-186,34,.4,3.6);});c.lineWidth=6;c.strokeStyle='rgba(0,0,0,.22)';c.stroke();}
  if(L.hair==='loose'){P(c,c=>{c.moveTo(-160,-40);c.bezierCurveTo(-216,90,-206,190,-176,236);c.bezierCurveTo(-140,214,-120,232,-96,214);c.lineTo(96,214);c.bezierCurveTo(120,232,140,214,176,236);c.bezierCurveTo(206,190,216,90,160,-40);});fs(c,L.hc);}
  if(L.hair==='long'){P(c,c=>{c.moveTo(-168,-20);c.bezierCurveTo(-200,120,-190,190,-150,210);c.lineTo(150,210);c.bezierCurveTo(190,190,200,120,168,-20);});fs(c,L.hc);}
}
// egg with a zigzag crack (g 0..1) and an eye that looks out (o 0..1), centred, about 150 x 190
export function huevo2d(c,g=0,o=0,t=0){c.save();c.lineJoin=c.lineCap='round';P(c,c=>{c.moveTo(0,-98);c.bezierCurveTo(58,-98,82,-20,82,22);c.bezierCurveTo(82,70,44,92,0,92);c.bezierCurveTo(-44,92,-82,70,-82,22);c.bezierCurveTo(-82,-20,-58,-98,0,-98);});fs(c,'#fdf6e3',14);c.save();c.clip();c.fillStyle='#7cc48a';for(const[x,y,r]of[[-46,-14,13],[40,-34,11],[52,34,15],[-24,62,12],[-6,-62,9],[-62,38,9]]){ell(c,x,y,r,r*.85);c.fill();}c.fillStyle='rgba(120,90,150,.16)';ell(c,40,40,80,90);c.fill();c.restore();
  if(g>0){const L=[[-78,-4],[-52,14],[-34,-10],[-12,12],[8,-12],[30,14],[50,-8],[80,10]],n=Math.max(2,Math.ceil(g*8));c.lineWidth=9;c.strokeStyle=INK;P(c,c=>{L.slice(0,n).forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](x,y));});c.stroke();c.lineWidth=6;if(g>.5){P(c,c=>{c.moveTo(-34,-10);c.lineTo(-44,-36);c.moveTo(30,14);c.lineTo(38,42);});c.stroke();}}
  if(o>0){c.save();c.scale(o,o);P(c,c=>{c.moveTo(-40,2);c.lineTo(-18,-20);c.lineTo(6,-26);c.lineTo(34,-10);c.lineTo(40,14);c.lineTo(14,30);c.lineTo(-20,26);c.closePath();});fs(c,'#12101c',8);ell(c,0,2,15,15);c.fillStyle='#ffd83a';c.fill();ell(c,Math.sin(t*3)*4,2,4,12);c.fillStyle=INK;c.fill();c.restore();}c.restore();}
const casco=(c,q)=>{P(c,c=>{c.moveTo(-26,-12);c.lineTo(-6,-24);c.lineTo(20,-16);c.lineTo(28,6);c.lineTo(8,18);c.lineTo(-4,8);c.lineTo(-20,16);c.closePath();});fs(c,q||'#fdf6e3',9);};
// the creature sits on the head exactly like the cap: o eyes 0..1, p beak 0..1 (both 0 = the cap)
function bichoGorra(c,b,t,col){const o=b.o||0,p=b.p||0,r=1+(b.r||0)*.03*Math.sin(t*3.2);c.save();c.translate(0,-70);c.scale(2-r,r);c.translate(0,70);
  if(b.g>0)for(const q of[-1,1])for(const d of[-15,0,15]){P(c,c=>{c.moveTo(q*118+d,-74);c.lineTo(q*122+d*1.3,-74+34*b.g);});c.lineWidth=17;c.strokeStyle=INK;c.stroke();c.lineWidth=8;c.strokeStyle='#ffb02e';c.stroke();}
  if(p>0){P(c,c=>{c.moveTo(-158,-66);c.quadraticCurveTo(0,-120,150,-84);c.lineTo(140,-74+44*p);c.quadraticCurveTo(0,-84+92*p,-150,-52+40*p);c.closePath();});fs(c,'#6a1020',12);c.save();c.clip();ell(c,0,-50+60*p,74,30);c.fillStyle='#ff6a78';c.fill();c.fillStyle='#fff';for(let x=-140;x<150;x+=40){P(c,c=>{c.moveTo(x-15,-104);c.lineTo(x,-70+10*p);c.lineTo(x+15,-104);});c.fill();}c.restore();
    c.save();c.translate(0,52*p);P(c,c=>{c.moveTo(-154,-62);c.bezierCurveTo(-90,-84,70,-94,146,-84);c.bezierCurveTo(156,-72,150,-62,142,-58);c.bezierCurveTo(60,-60,-70,-54,-154,-42);c.closePath();});fs(c,'#0b8a3e',13);c.restore();}
  P(c,c=>{c.moveTo(-150,-72);c.bezierCurveTo(-140,-205,130,-215,146,-84);c.bezierCurveTo(60,-112,-60,-104,-150,-72);});fs(c,col,15);
  c.lineWidth=5;c.strokeStyle='#075c2a';for(const x of[-70,0,70]){P(c,c=>{c.moveTo(0,-180);c.quadraticCurveTo(x*1.25,-150,x*1.15,-100);});c.stroke();}
  if(o>0)for(const q of[-1,1]){const X=q*56,Y=-136;ell(c,X,Y,37,37*o+1);fs(c,'#ffd83a',11);if(o>.25){ell(c,X+(b.lx||0)*12,Y+(b.ly||0)*8,b.w||8,27*o);c.fillStyle=INK;c.fill();ell(c,X+(b.lx||0)*12+9,Y-13*o,6,6);c.fillStyle='#fff';c.fill();}}
  c.save();c.translate(0,-20*p);P(c,c=>{c.moveTo(-162,-62);c.bezierCurveTo(-90,-108,70,-118,152,-92);c.bezierCurveTo(160,-80,158,-72,150,-68);c.bezierCurveTo(60,-88,-70,-82,-162,-46);c.closePath();});fs(c,col,13);if(o>0){c.fillStyle=INK;for(const q of[-1,1]){ell(c,q*20,-90,5*o,4*o);c.fill();}}c.restore();
  ell(c,-2,-184,13,9);fs(c,col,9);c.restore();}
function hairFront(c,L,s,t){
  const h=L.hc||'#3b2016';
  if(L.hair==='cap'&&s.pelo){P(c,c=>{c.moveTo(-146,-44);c.bezierCurveTo(-160,-120,-110,-176,-60,-166);c.lineTo(-34,-192);c.lineTo(-10,-170);c.lineTo(22,-196);c.lineTo(44,-168);c.bezierCurveTo(110,-172,160,-120,146,-44);c.quadraticCurveTo(120,-84,96,-92);c.lineTo(72,-70);c.lineTo(40,-98);c.lineTo(8,-72);c.lineTo(-26,-98);c.lineTo(-62,-70);c.lineTo(-92,-94);c.quadraticCurveTo(-126,-80,-146,-44);});fs(c,'#7a4316',14);}
  if(s.trozos)for(const[x,y,r]of[[-66,-150,.3],[20,-176,-.5],[84,-138,1.1]]){c.save();c.translate(x,y);c.rotate(r);c.scale(.8,.8);casco(c);c.restore();}
  if(s.huevo){c.save();c.translate(0,-138);c.rotate((s.capR||0)*.6);huevo2d(c,s.huevo[0],s.huevo[1],t);c.restore();}
  if(s.pata!==undefined){const x=s.pata*110;for(const d of[-14,0,14]){P(c,c=>{c.moveTo(x+d*.5,-96);c.lineTo(x+d,-58+6*Math.sin(t*20+d));});c.lineWidth=17;c.strokeStyle=INK;c.stroke();c.lineWidth=8;c.strokeStyle='#ffb02e';c.stroke();}}
  if(L.hair==='cap'&&s.bicho)bichoGorra(c,s.bicho,t,L.capc);
  else if(L.hair==='cap'&&s.cap!==0){c.save();c.translate(0,-(s.capY||0));c.rotate(s.capR||0);
    P(c,c=>{c.moveTo(-150,-72);c.bezierCurveTo(-140,-205,130,-215,146,-84);c.bezierCurveTo(60,-112,-60,-104,-150,-72);});fs(c,L.capc,15);
    c.lineWidth=5;c.strokeStyle='#075c2a';for(const x of[-70,0,70]){P(c,c=>{c.moveTo(0,-180);c.quadraticCurveTo(x*1.25,-150,x*1.15,-100);});c.stroke();}
    P(c,c=>{c.moveTo(-162,-62);c.bezierCurveTo(-90,-108,70,-118,152,-92);c.bezierCurveTo(160,-80,158,-72,150,-68);c.bezierCurveTo(60,-88,-70,-82,-162,-46);c.closePath();});fs(c,L.capc,13);
    ell(c,-2,-184,13,9);fs(c,L.capc,9);c.restore();}
  if(L.hair==='afro'&&!s.santa){c.fillStyle='#1d1417';for(let i=0;i<7;i++){ell(c,-108+i*36,-128+Math.abs(i-3)*11,30,26);fs(c,L.hc||'#1d1417',0);}}
  if(['buns','long','flat','bun','loose'].includes(L.hair)){P(c,c=>{c.moveTo(-154,-28);c.bezierCurveTo(-170,-190,170,-190,154,-28);c.bezierCurveTo(140,-90,100,-104,40,-98);c.bezierCurveTo(-30,-92,-120,-104,-154,-28);});fs(c,h,14);P(c,c=>{c.arc(0,10,132,-2.1,-1.3);});c.lineWidth=6;c.strokeStyle='rgba(255,255,255,.22)';c.stroke();}
  if(L.hair==='side'){P(c,c=>{c.moveTo(-158,-8);c.bezierCurveTo(-190,-120,-120,-214,10,-206);c.bezierCurveTo(120,-212,186,-120,158,-8);c.bezierCurveTo(150,-50,138,-78,112,-96);c.bezierCurveTo(40,-78,-40,-86,-84,-120);c.bezierCurveTo(-118,-92,-146,-56,-158,-8);});fs(c,h,14);P(c,c=>{c.moveTo(-70,-150);c.quadraticCurveTo(20,-120,100,-136);});c.lineWidth=6;c.strokeStyle='rgba(255,255,255,.22)';c.stroke();}
  if(L.band){P(c,c=>{c.moveTo(-150,-66);c.bezierCurveTo(-120,-176,120,-176,150,-66);});c.lineWidth=44;c.strokeStyle=INK;c.stroke();c.lineWidth=22;c.strokeStyle=L.band;c.stroke();}
  if(L.ear)for(const q of[-1,1]){ell(c,q*150,58,15,15);fs(c,'#ffd23e',8);}
  if(L.fl){c.save();c.translate(104,-120);for(let i=0;i<5;i++){const a=i*1.257;ell(c,Math.cos(a)*24,Math.sin(a)*24,19,19);fs(c,'#e2141f',8);}ell(c,0,0,14,14);fs(c,'#ffd23e',7);c.restore();}
  if(s.hoodUp>0){c.save();c.translate(0,-(1-s.hoodUp)*150);c.scale(1,s.hoodUp*.7+.3);c.beginPath();c.ellipse(0,-6,186,184,0,0,7);c.ellipse(0,12,137,128,0,0,7,true);c.fillStyle=L.shirt;c.fill('evenodd');c.lineWidth=15;c.strokeStyle=INK;ell(c,0,-6,186,184);c.stroke();c.lineWidth=11;ell(c,0,12,137,128);c.stroke();c.restore();}
  if(L.hair==='spiky'&&!(s.hoodUp>.6)){P(c,c=>{c.moveTo(-196,-62);c.lineTo(-120,-104);c.lineTo(-150,-172);c.lineTo(-74,-150);c.lineTo(-50,-226);c.lineTo(0,-168);c.lineTo(52,-228);c.lineTo(76,-150);c.lineTo(152,-172);c.lineTo(122,-104);c.lineTo(196,-62);c.closePath();});fs(c,L.hc||'#7a4316',13);}
  if(L.hair==='old'){for(const x of[-158,158]){ell(c,x,4,26,38);fs(c,L.hc||'#c9c9cf',12);}
    if(s.elf){P(c,c=>{c.moveTo(-126,-78);c.bezierCurveTo(-90,-170,-20,-230,60,-236);c.bezierCurveTo(100,-180,120,-130,126,-78);c.closePath();});fs(c,'#1c9a4b',15);P(c,c=>{c.moveTo(-140,-60);for(let i=0;i<7;i++){c.lineTo(-120+i*40,-32-(i%2)*2);c.lineTo(-100+i*40,-66);}c.lineTo(140,-92);c.lineTo(-140,-92);c.closePath();});fs(c,'#e2141f',12);ell(c,64,-238,20,20);fs(c,'#ffcf2e',10);}}
  if(L.beret){ell(c,-6,-128,136,52,-.06);fs(c,L.beret,15);P(c,c=>{c.moveTo(-4,-176);c.lineTo(6,-202);});c.lineWidth=13;c.strokeStyle=INK;c.stroke();}
  if(L.crown){if(L.turb){P(c,c=>{c.moveTo(-160,-50);c.bezierCurveTo(-190,-190,190,-190,160,-50);c.bezierCurveTo(70,-100,-70,-100,-160,-50);});fs(c,L.turb,15);c.lineWidth=7;c.strokeStyle='rgba(120,40,0,.5)';for(const q of[-1,1]){P(c,c=>{c.moveTo(q*110,-78);c.quadraticCurveTo(q*60,-130,-q*10,-146);});c.stroke();}}
    const y=L.turb?-50:0;P(c,c=>{c.moveTo(-122,-86+y);c.lineTo(-142,-206+y);c.lineTo(-78,-158+y);c.lineTo(-44,-232+y);c.lineTo(0,-164+y);c.lineTo(44,-232+y);c.lineTo(78,-158+y);c.lineTo(142,-206+y);c.lineTo(122,-86+y);c.quadraticCurveTo(0,-128+y,-122,-86+y);});fs(c,L.crown,15);for(const[x,Y]of[[-142,-210],[-44,-236],[44,-236],[142,-210]]){ell(c,x,Y+y,15,15);fs(c,L.gem,8);}for(const x of[-66,0,66]){ell(c,x,-128-(x?0:6)+y,14,14);fs(c,L.gem,8);}}
  if(L.hair==='beanie'){P(c,c=>{c.moveTo(-146,-60);c.bezierCurveTo(-150,-215,150,-215,146,-60);c.closePath();});fs(c,L.capc,15);P(c,c=>{c.roundRect(-156,-96,312,44,20);});fs(c,'#fff',13);ell(c,0,-186,30,28);fs(c,'#fff',12);}
}
export function drawChar(c,who,s,t){if(who==='mun')return drawDoll(c,s,t);
  const L=LOOKS[who];c.clearRect(0,0,CW,CH);c.save();c.translate(0,60);c.lineJoin=c.lineCap='round';
  const sq=s.sq||0; // squash
  c.translate(320,765);c.scale(1+sq*.5,1-sq);c.translate(-320,-765);
  const bob=s.bob||0,lean=s.lean||0,hx=320+lean*60+(s.hx||0),hy=250+bob+(s.hy||0);
  // legs
  const lp=s.walk||0,by=600;
  c.strokeStyle=INK;c.lineWidth=17;const pc=s.santa?'#2b1d1a':s.shoe||L.shoe;
  if(s.kneel){for(const d of[-1,1]){const x=320+d*40;P(c,c=>{c.moveTo(x-d*6,by-24);c.quadraticCurveTo(x+d*30,by+6,x+d*34,by+30);c.lineTo(x-d*4,by+34);});c.lineWidth=52;c.strokeStyle=INK;c.stroke();c.lineWidth=28;c.strokeStyle=L.pants||'#5a4636';c.stroke();}}
  else for(const d of[-1,1]){const sw=lp?Math.sin(lp+(d>0?Math.PI:0)):0,lift=lp?Math.max(0,Math.cos(lp+(d>0?Math.PI:0)))*26:0;
    c.lineWidth=17;c.strokeStyle=INK;const fx=320+d*38+sw*48,fy=(s.sit?728:754)-lift;P(c,c=>{c.moveTo(320+d*36,by-20+bob*.4);if(s.sit)c.quadraticCurveTo(320+d*66,by+50,fx+d*10,fy-6);else c.lineTo(fx,fy-4);});c.stroke();
    const FX=fx+(s.sit?d*14:d*8);
    if(s.bare){ell(c,FX+d*6,fy-4,44,21);fs(c,'#fdfdfb',10);c.lineWidth=5;for(let i=0;i<4;i++){P(c,c=>{c.moveTo(FX+d*(16+i*9),fy+13);c.lineTo(FX+d*(16+i*9),fy+3);});c.stroke();}}
    else if(s.big){ell(c,FX+d*6,fy-4,46,23);fs(c,pc,10);P(c,c=>{c.rect(FX+d*2-9,fy-22,18,15);});fs(c,'#ffd23e',5);}
    else{ell(c,FX,fy,30,13);fs(c,pc,8);if(s.shoe){c.fillStyle='rgba(255,255,255,.75)';c.fillRect(FX-5,fy-9,10,18);}}}
  const arm=(a,d)=>{if(!a)a=[d*112,585];const x0=320+d*72+lean*24,y0=432+bob*.7,x1=320+a[0],y1=a[1];
    const mx=(x0+x1)/2,my=(y0+y1)/2,dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||1,bend=(a[2]??.32)*Math.max(60,190-l*.55);
    const ex=mx+d*Math.abs(dy)/l*bend+(Math.abs(dx)/l)*0,ey=my+Math.abs(dx)/l*bend;
    c.lineWidth=s.santa?34:18;c.strokeStyle=INK;P(c,c=>{c.moveTo(x0,y0);c.quadraticCurveTo(ex,ey,x1,y1);});c.stroke();
    if(s.santa){c.lineWidth=20;c.strokeStyle='#d9141e';c.stroke();ell(c,x1,y1,17,17);fs(c,'#fff',9);}
    else{ell(c,x1,y1,15,15);c.fillStyle=INK;c.fill();if(s.ink){const d2=x1<320?-1:1;for(const q of[-2.35,-1.85,-1.4,-.9,-.05]){const Q=d2>0?-Math.PI-q:q,l=q>-.5?22:30;const X=x1+Math.cos(Q)*l,Y=y1+Math.sin(Q)*l;c.strokeStyle=INK;c.lineWidth=17;P(c,c=>{c.moveTo(x1,y1);c.lineTo(X,Y);});c.stroke();c.lineWidth=11;c.strokeStyle='#22d466';P(c,c=>{c.moveTo(x1+Math.cos(Q)*l*.62,y1+Math.sin(Q)*l*.62);c.lineTo(X,Y);});c.stroke();}ell(c,x1,y1,17,17);c.fillStyle=INK;c.fill();}}
    if(a[3])drawProp(c,a[3],x1,y1,t);};
  const back=s.armBack||'';if(back.includes('L'))arm(s.aL,-1);if(back.includes('R'))arm(s.aR,1);
  // body
  c.save();c.translate(320+lean*18,bob*.6);
  const body=c=>{c.moveTo(-66,392);c.bezierCurveTo(-96,430,-104,520,-98,556);c.bezierCurveTo(-92,622,92,622,98,556);c.bezierCurveTo(104,520,96,430,66,392);c.closePath();};
  P(c,body);c.fillStyle=s.santa?'#d9141e':L.shirt;c.fill();c.save();c.clip();
  if(s.santa){c.fillStyle='#fff';c.fillRect(-16,370,32,240);c.fillRect(-120,574,240,50);c.fillStyle='#231a18';c.fillRect(-120,508,240,34);c.fillStyle='#ffcf2e';c.fillRect(-28,502,56,46);c.fillStyle='#231a18';c.fillRect(-15,514,30,22);}
  else{ if(!L.dress){c.fillStyle=L.pants;c.fillRect(-120,540,240,90);c.fillStyle=INK;c.fillRect(-120,536,240,6);}
    if(L.rayas){c.fillStyle=L.rayas;for(let y=408;y<530;y+=36)c.fillRect(-120,y,240,17);}
    if(L.stripe){c.fillStyle='#fff';c.fillRect(-120,446,240,26);c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=12;c.font='92px Lilita';c.textAlign='center';c.strokeText(L.num,0,560);c.fillText(L.num,0,560);}
    if(L.dress){c.fillStyle='rgba(120,80,0,.45)';c.fillRect(-120,520,240,18);c.fillStyle='#fff';for(const y of[438,480]){ell(c,0,y,9,9);fs(c,'#fff',5);}}
    if(L.old){c.fillStyle='#8a6a4a';c.strokeStyle=INK;c.lineWidth=5;for(const[x,y,w]of[[-70,470,44],[34,548,40]]){c.beginPath();c.rect(x,y,w,w*.8);c.fill();c.setLineDash([9,7]);c.stroke();c.setLineDash([]);}}
    if(L.hood){c.lineWidth=7;c.strokeStyle='#fff';P(c,c=>{c.moveTo(-18,400);c.lineTo(-18,450);c.moveTo(18,400);c.lineTo(18,450);});c.stroke();}
    if(L.chaleco){for(const q of[-1,1]){c.fillStyle='#fff27a';c.fillRect(q*52-13,380,26,150);}c.fillStyle='#fff27a';c.fillRect(-120,482,240,24);c.strokeStyle=INK;c.lineWidth=6;P(c,c=>{c.moveTo(0,392);c.lineTo(0,536);});c.stroke();c.lineWidth=5;c.strokeStyle='#2c7be5';P(c,c=>{c.moveTo(-34,392);c.quadraticCurveTo(-20,440,16,448);c.quadraticCurveTo(34,430,38,392);});c.stroke();ell(c,16,456,14,14);fs(c,'#ffd23e',7);}
    if(L.banda){c.save();c.translate(-6,466);c.rotate(.62);c.fillStyle='#ffcf2e';c.fillRect(-160,-25,320,50);c.strokeStyle=INK;c.lineWidth=7;c.strokeRect(-160,-25,320,50);c.fillStyle='#a8202c';c.font='34px Lilita';c.textAlign='center';c.textBaseline='middle';c.fillText('GANADOR',0,2);c.restore();}
    if(L.susp){c.strokeStyle='#7d1f2e';c.lineWidth=16;for(const q of[-1,1]){P(c,c=>{c.moveTo(q*44,380);c.lineTo(q*50,545);});c.stroke();}}
    if(L.apron){const AP=L.apron===2?'#a8673a':'#f3f0ea';c.beginPath();c.roundRect(-66,404,132,250,14);fs(c,AP,8);P(c,c=>{c.rect(-28,500,56,40);});c.lineWidth=5;c.stroke();}}
  const g=c.createLinearGradient(-100,0,100,0);g.addColorStop(0,'rgba(0,0,0,.16)');g.addColorStop(.3,'rgba(255,255,255,.10)');g.addColorStop(.7,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.14)');c.fillStyle=g;c.fillRect(-120,380,240,250);
  c.restore();P(c,body);c.lineWidth=OW;c.strokeStyle=INK;c.stroke();
  c.restore();
  // head
  c.save();c.translate(hx,hy);c.rotate(s.tilt||0);
  hairBack(c,L,s);
  ell(c,0,0,150,150);c.fillStyle=L.skin||'#fdfdfb';c.fill();
  {const g=c.createRadialGradient(-20,-30,60,0,0,155);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.8,'rgba(190,190,205,.12)');g.addColorStop(1,'rgba(150,150,170,.35)');c.fillStyle=g;c.fill();}
  if(s.red){c.fillStyle=`rgba(255,40,30,${s.red*.55})`;c.fill();}
  if(s.blush){c.fillStyle='rgba(255,110,120,.4)';ell(c,-100,44,26,15);c.fill();ell(c,100,44,26,15);c.fill();}
  ell(c,0,0,150,150);c.lineWidth=OW+2;c.strokeStyle=INK;c.stroke();
  const lx=s.lx||0,ly=s.ly||0;
  c.save();c.translate(lx*16,ly*10);
  const bl=s.blink&&!['wide','huge','happy','squint','shut','line','wet'].includes(s.eyes);
  eyes(c,bl?'line':(s.eyes||'dot'),lx,ly,t);brows(c,s.brow||'',t);if(L.old){const o=c.strokeStyle;BC='#ececf2';BW=9;brows(c,s.brow||'',t);BC=INK;BW=12;}
  if(L.ojeras||s.ojeras){c.strokeStyle='rgba(112,84,150,.75)';c.lineWidth=9;for(const q of[-1,1]){P(c,c=>{c.arc(q*62,4,50,.5,Math.PI-.5);});c.stroke();}}
  if(L.glasses){c.lineWidth=7;c.strokeStyle='#6b6b73';for(const x of[-62,62]){ell(c,x,8,42,40);c.stroke();}P(c,c=>{c.moveTo(-20,6);c.lineTo(20,6);});c.stroke();}
  if(L.wr){c.strokeStyle='#a5a0aa';c.lineWidth=5;for(const q of[-1,1]){P(c,c=>{c.moveTo(q*104,8);c.lineTo(q*124,0);c.moveTo(q*104,20);c.lineTo(q*124,22);if(L.wr>1){c.moveTo(q*70,64);c.quadraticCurveTo(q*84,78,q*76,96);c.moveTo(q*38,42);c.quadraticCurveTo(q*62,54,q*86,42);}});c.stroke();}}
  if(L.lash&&!['happy','shut','squint'].includes(s.eyes)){c.strokeStyle=INK;c.lineWidth=8;for(const q of[-1,1])P(c,c=>{c.moveTo(q*84,-26);c.lineTo(q*104,-40);c.moveTo(q*90,-12);c.lineTo(q*112,-20);}),c.stroke();}
  const hasB=s.beard>0;
  if(L.old){P(c,c=>{c.moveTo(-128,34);c.bezierCurveTo(-150,120,-112,206,-64,232);c.lineTo(-58,262);c.lineTo(-22,250);c.lineTo(6,306);c.lineTo(30,250);c.lineTo(62,262);c.lineTo(68,226);c.bezierCurveTo(116,200,148,120,128,34);c.bezierCurveTo(90,66,60,30,0,34);c.bezierCurveTo(-60,30,-90,66,-128,34);});fs(c,'#ececf2',12);c.lineWidth=6;c.strokeStyle='#b4b7c6';for(const[x,y]of[[-70,130],[-24,180],[40,190],[80,120],[-10,232]]){P(c,c=>{c.moveTo(x,y);c.quadraticCurveTo(x+6,y+22,x-2,y+44);});c.stroke();}
    c.strokeStyle='#8f8a94';c.lineWidth=5;for(const q of[-1,1]){P(c,c=>{c.moveTo(q*96,14);c.lineTo(q*120,6);c.moveTo(q*96,24);c.lineTo(q*118,26);c.moveTo(q*34,-112);c.quadraticCurveTo(0,-120,-q*4,-116);});c.stroke();}}
  if(!hasB)mouth(c,s.mouth||'flat',t);
  if(L.stache){c.save();if(L.stache===2){c.translate(0,14);c.scale(.62,.6);}P(c,c=>{c.moveTo(0,34);c.bezierCurveTo(-26,24,-66,34,-78,60);c.bezierCurveTo(-40,62,-16,58,0,50);c.bezierCurveTo(16,58,40,62,78,60);c.bezierCurveTo(66,34,26,24,0,34);});fs(c,L.sc||'#77737a',8);c.restore();}
  c.restore();
  if(s.tear){for(const x of[-66,66]){const q=((t*1.1+(x>0?.45:0))%1);c.save();c.translate(x*1.1+lx*16,34+q*100);c.globalAlpha=Math.min(1,(1-q)*3);P(c,c=>{c.moveTo(0,-26);c.bezierCurveTo(22,4,16,22,0,22);c.bezierCurveTo(-16,22,-22,4,0,-26);});fs(c,'#6cc7ff',7);c.restore();}}
  if(hasB){const talk=s.mouth==='talk'?Math.abs(Math.sin(t*22))*9:0;BDC=L.bc||'#fff';beard(c,lx*14,28+talk,0,s.beardR||0);BDC='#fff';
    if(s.mouth==='talk'||s.mouth==='O'){ell(c,lx*14,92+talk*.5,20,7+talk);fs(c,'#4a0f12',7);}}
  hairFront(c,L,s,t);
  if(s.party){P(c,c=>{c.moveTo(-72,-128);c.lineTo(14,-300);c.lineTo(84,-122);c.quadraticCurveTo(4,-150,-72,-128);});fs(c,s.party,14);c.fillStyle='#fff';for(const[x,y]of[[-22,-168],[34,-160],[6,-216],[16,-256]]){ell(c,x,y,11,11);c.fill();}ell(c,14,-302,24,22);fs(c,'#ffd23e',11);}
  if(s.casca>0){const q=s.casca;c.save();c.translate(q<1?-34+34*q:0,q<1?-70+100*q*q:30);c.rotate(q<1?q*5:.2);casco(c);c.restore();}
  if(s.hat>0)santaHat(c,0,s.hatY?-s.hatY:0,s.hw||0);
  if(s.santa&&s.hat>0&&!(s.afro>0)){for(const[x,y]of[[-148,-46],[-158,-18],[150,-44],[160,-16]]){ell(c,x,y,19,19);fs(c,'#1d1417',5,'#3a2a2c');}} // clue: curls
  if(s.sweat){for(const[x,y,p]of[[128,-86,0],[-134,-60,.4],[150,-20,.7]]){const q=(t*1.3+p)%1;c.save();c.translate(x,y+q*60);c.globalAlpha=1-q*q;P(c,c=>{c.moveTo(0,-24);c.bezierCurveTo(20,2,14,20,0,20);c.bezierCurveTo(-14,20,-20,2,0,-24);});fs(c,'#7fd0ff',7);c.restore();}}
  c.restore();
  if(L.scarf&&!s.santa&&!s.sun){P(c,c=>{c.roundRect(240,388+bob*.6,160,32,15);});fs(c,L.scarf,11);P(c,c=>{c.roundRect(352,404+bob*.6,30,74,9);});fs(c,L.scarf,10);}
  if(!back.includes('L'))arm(s.aL,-1);if(!back.includes('R'))arm(s.aR,1);
  if(s.ojo!==undefined){if(s.osc>0){c.save();c.globalCompositeOperation='source-atop';c.fillStyle=`rgba(6,5,20,${s.osc})`;c.fillRect(0,-60,CW,CH);c.restore();}
    c.save();c.translate(hx+(s.lx||0)*16,hy+(s.ly||0)*10);c.rotate(s.tilt||0);for(const q of[-1,1]){const X=q*62,Y=-8,o=s.ojo;const g=c.createRadialGradient(X,Y,8,X,Y,86);g.addColorStop(0,'rgba(190,255,120,.75)');g.addColorStop(1,'rgba(190,255,120,0)');c.fillStyle=g;c.beginPath();c.arc(X,Y,86,0,7);c.fill();ell(c,X,Y,46,46*o+1);fs(c,'#d8ff6a',10);if(o>.3){ell(c,X,Y,7,33*o);c.fillStyle=INK;c.fill();}}c.restore();}
  if(s.corte){c.save();c.clearRect(-40,s.corte,CW+80,CH);c.restore();}
  if(s.ice>0){c.globalAlpha=s.ice*.62;P(c,c=>{c.moveTo(120,70);c.lineTo(330,22);c.lineTo(520,80);c.lineTo(556,430);c.lineTo(520,764);c.lineTo(118,764);c.lineTo(84,400);c.closePath();});fs(c,'#8fdcff',12,'#e9fbff');c.globalAlpha=s.ice*.9;c.strokeStyle='#fff';c.lineWidth=14;P(c,c=>{c.moveTo(150,130);c.lineTo(130,330);c.moveTo(186,118);c.lineTo(172,220);c.moveTo(500,520);c.lineTo(486,690);});c.stroke();c.globalAlpha=1;}
  c.restore();
}
export {beard,santaHat};

export function uva(c,x,y,r,half){c.save();c.translate(x,y);if(half){c.beginPath();c.rect(-r*2,-r*2,r*2,r*4);c.clip();}ell(c,0,0,r,r*1.1);fs(c,'#8fd14a',r*.32);c.fillStyle='rgba(255,255,255,.75)';ell(c,-r*.34,-r*.4,r*.2,r*.3,.5);c.fill();if(half){c.fillStyle='#d9f2a6';c.fillRect(-r*.16,-r,r*.2,r*2);c.lineWidth=r*.28;c.strokeStyle=INK;c.beginPath();c.moveTo(-r*.12,-r*1.05);c.lineTo(-r*.12,r*1.05);c.stroke();}c.restore();}
export function plato(c,x,y,s,n){c.save();c.translate(x,y);c.scale(s,s);ell(c,0,0,92,30);fs(c,'#fff',11);ell(c,0,-3,62,17);c.fillStyle='#dbe6f5';c.fill();const L=[[-44,-14],[-15,-12],[15,-12],[44,-14],[-30,-30],[0,-30],[30,-30],[-16,-50],[16,-50],[0,-68],[-46,-34],[46,-34]].slice(0,n);if(n===1)L[0]=[0,-16];for(const[a,b]of L)uva(c,a,b,17);c.restore();}
export function perro(c,x,y,t,o={}){ // sitting puppy, base at x,y
  c.save();c.translate(x,y);c.lineJoin=c.lineCap='round';const w=Math.sin(t*(o.wag||9))*.35;
  c.save();c.translate(74,-52);c.rotate(w);P(c,c=>{c.moveTo(0,0);c.quadraticCurveTo(56,-10,60,-70);});c.lineWidth=38;c.strokeStyle=INK;c.stroke();c.lineWidth=20;c.strokeStyle='#c98a4c';c.stroke();c.restore();
  P(c,c=>{c.moveTo(-62,-150);c.bezierCurveTo(-96,-70,-92,-8,-70,0);c.lineTo(76,0);c.bezierCurveTo(98,-20,94,-80,60,-150);c.closePath();});fs(c,'#c98a4c',14);ell(c,0,-52,40,46);c.fillStyle='#ffe9c4';c.fill();for(const q of[-38,38]){ell(c,q,-6,28,16);fs(c,'#ffe9c4',10);}
  c.save();c.translate(0,-198);c.rotate(o.tilt||0);ell(c,0,0,100,86);fs(c,'#c98a4c',15);ell(c,44,-14,38,40);c.fillStyle='#fff3dc';c.fill();
  for(const q of[-1,1]){P(c,c=>{c.moveTo(q*62,-66);c.bezierCurveTo(q*140,-84,q*146,20,q*112,46);c.bezierCurveTo(q*88,40,q*84,-10,q*62,-66);});fs(c,'#7a4a24',13);}
  if(o.eyes==='shut'){c.lineWidth=10;c.strokeStyle=INK;for(const q of[-42,42]){P(c,c=>{c.arc(q,-18,17,.4,2.74);});c.stroke();}}else for(const q of[-42,42]){ell(c,q,-10,15,19);c.fillStyle=INK;c.fill();ell(c,q+4,-17,5,6);c.fillStyle='#fff';c.fill();}
  ell(c,0,30,42,30);fs(c,'#ffe9c4',8);ell(c,0,16,17,12);c.fillStyle=INK;c.fill();if(o.tongue){P(c,c=>{c.roundRect(-13,40,26,40,12);});fs(c,'#ff7a8a',8);}P(c,c=>{c.moveTo(-18,38);c.quadraticCurveTo(-8,48,0,36);c.quadraticCurveTo(8,48,18,38);});c.lineWidth=7;c.strokeStyle=INK;c.stroke();c.restore();
  P(c,c=>{c.roundRect(-58,-128,116,22,10);});fs(c,'#e2141f',9);ell(c,0,-104,15,15);fs(c,'#ffd23e',7);c.restore();}
// small toys that rain down. base at 0,0
export function toy(c,k){c.lineJoin=c.lineCap='round';
  if(k==='skate'){P(c,c=>{c.moveTo(-120,-50);c.quadraticCurveTo(-96,-32,-70,-32);c.lineTo(70,-32);c.quadraticCurveTo(96,-32,120,-50);});c.lineWidth=36;c.strokeStyle=INK;c.stroke();c.lineWidth=16;c.strokeStyle='#4aa8ff';c.stroke();for(const x of[-58,58]){ell(c,x,-14,18,18);fs(c,'#ffd23e',10);}}
  if(k==='guitarra'){c.save();c.rotate(.18);P(c,c=>{c.rect(-12,-300,24,170);});fs(c,'#7a4a24',12);P(c,c=>{c.roundRect(-24,-340,48,50,10);});fs(c,'#7a4a24',12);P(c,c=>{c.moveTo(0,-170);c.bezierCurveTo(70,-170,58,-110,56,-100);c.bezierCurveTo(110,-60,80,0,0,0);c.bezierCurveTo(-80,0,-110,-60,-56,-100);c.bezierCurveTo(-58,-110,-70,-170,0,-170);});fs(c,'#f08a1d',14);ell(c,0,-86,24,24);fs(c,'#5a2f1a',9);c.restore();}
  if(k==='robot'){for(const x of[-34,34]){P(c,c=>{c.rect(x-15,-46,30,44);});fs(c,'#8a98b8',11);}P(c,c=>{c.roundRect(-66,-150,132,108,16);});fs(c,'#47d16c',13);P(c,c=>{c.roundRect(-52,-236,104,78,16);});fs(c,'#b9c7da',13);for(const x of[-22,22]){ell(c,x,-200,12,12);fs(c,'#ffd23e',7);}ell(c,0,-98,20,20);fs(c,'#ff4b3e',9);P(c,c=>{c.moveTo(0,-236);c.lineTo(0,-262);});c.lineWidth=10;c.stroke();ell(c,0,-270,11,11);fs(c,'#ff4b3e',7);}
  if(k==='tambor'){P(c,c=>{c.moveTo(-86,-120);c.lineTo(-80,-14);c.quadraticCurveTo(0,22,80,-14);c.lineTo(86,-120);});fs(c,'#8e44ad',13);ell(c,0,-120,86,28);fs(c,'#fff6da',13);c.lineWidth=8;c.strokeStyle='#ffd23e';P(c,c=>{c.moveTo(-78,-86);for(let i=1;i<7;i++)c.lineTo(-78+i*26,i%2?-14:-80);});c.stroke();}
  if(k==='mochila'){P(c,c=>{c.roundRect(-72,-176,144,174,44);});fs(c,'#1f67c1',14);P(c,c=>{c.roundRect(-50,-84,100,66,16);});fs(c,'#4aa8ff',10);P(c,c=>{c.arc(0,-178,24,Math.PI,0);});c.lineWidth=13;c.strokeStyle=INK;c.stroke();}
  if(k==='trofeo'){for(const q of[-1,1]){ell(c,q*62,-150,28,30);c.lineWidth=14;c.strokeStyle=INK;c.stroke();}P(c,c=>{c.moveTo(-62,-200);c.lineTo(62,-200);c.bezierCurveTo(60,-110,30,-84,0,-80);c.bezierCurveTo(-30,-84,-60,-110,-62,-200);});fs(c,'#ffd23e',13);P(c,c=>{c.rect(-12,-80,24,40);});fs(c,'#e0a526',11);P(c,c=>{c.roundRect(-52,-42,104,40,8);});fs(c,'#7a4a24',12);}
  if(k==='casco'){P(c,c=>{c.moveTo(-90,-8);c.bezierCurveTo(-100,-150,100,-150,90,-8);c.closePath();});fs(c,'#ff7ad1',14);c.lineWidth=12;c.strokeStyle='#fff';for(const x of[-36,0,36]){P(c,c=>{c.moveTo(x*.6,-104);c.quadraticCurveTo(x*1.2,-70,x*1.3,-28);});c.stroke();}}
  if(k==='cometa'){P(c,c=>{c.moveTo(0,-250);c.lineTo(84,-150);c.lineTo(0,-10);c.lineTo(-84,-150);c.closePath();});fs(c,'#ff4b3e',13);P(c,c=>{c.moveTo(0,-250);c.lineTo(0,-10);c.moveTo(-84,-150);c.lineTo(84,-150);});c.lineWidth=8;c.strokeStyle='#ffd23e';c.stroke();}
}

// flat rocket for bubbles and cards, 200 x 420 centred
export function cohete2d(c,fire=0,t=0){c.save();c.lineJoin=c.lineCap='round';if(fire){P(c,c=>{c.moveTo(-46,140);c.quadraticCurveTo(-30,230,0,270+Math.sin(t*50)*22);c.quadraticCurveTo(30,230,46,140);});fs(c,'#ff7a1f',12);P(c,c=>{c.moveTo(-22,140);c.quadraticCurveTo(-12,190,0,214);c.quadraticCurveTo(12,190,22,140);});c.fillStyle='#ffd23e';c.fill();}
  for(const q of[-1,1]){P(c,c=>{c.moveTo(q*50,40);c.lineTo(q*104,120);c.lineTo(q*104,160);c.lineTo(q*50,130);c.closePath();});fs(c,'#2f7de0',13);}P(c,c=>{c.rect(-54,-100,108,240);});fs(c,'#e2141f',14);c.fillStyle='#fff';c.fillRect(-47,-78,94,24);c.fillRect(-47,92,94,24);P(c,c=>{c.moveTo(-70,-100);c.lineTo(70,-100);c.lineTo(0,-215);c.closePath();});fs(c,'#ffd23e',14);c.restore();}

// ---- muneco de Ano Viejo: burlap head, button eyes, stitched mouth, straw
const STR=[['#2b1d1a',15],['#ffd65a',7]];
export function llama(c,x,y,k,t){c.save();c.translate(x,y);c.scale(k,k);const w=i=>Math.sin(t*(17+i*5)+i*2);
  for(const[q,h,b]of[['#ff6a1f',150,46],['#ffb02e',104,32],['#fff3b0',58,18]]){P(c,c=>{c.moveTo(-b,0);c.bezierCurveTo(-b*1.5,-h*.4,-b*.3+w(1)*9,-h*.55,w(0)*14,-h-w(2)*12);c.bezierCurveTo(b*.5+w(3)*9,-h*.6,b*1.5,-h*.4,b,0);c.quadraticCurveTo(0,b*.7,-b,0);});if(h===150)fs(c,q,12);else{c.fillStyle=q;c.fill();}}c.restore();}
function tuft(c,x,y,a,n=7,l=44,sp=1.5,cl='#ffd65a'){c.save();c.translate(x,y);c.rotate(a);c.lineCap='round';for(const[q,w]of[[INK,15],[cl,7]]){c.strokeStyle=q;c.lineWidth=w;for(let i=0;i<n;i++){const b=(i/(n-1)-.5)*sp,L=l*(.75+((i*37)%10)/22);P(c,c=>{c.moveTo(0,0);c.lineTo(Math.sin(b)*L,-Math.cos(b)*L);});c.stroke();}}c.restore();}
export function sombrero(c,x,y){c.save();c.translate(x,y);ell(c,0,0,236,46);fs(c,'#e9b44c',15);P(c,c=>{c.moveTo(-122,-4);c.bezierCurveTo(-118,-120,-84,-142,-30,-126);c.bezierCurveTo(-8,-118,8,-118,30,-126);c.bezierCurveTo(84,-142,118,-120,122,-4);c.quadraticCurveTo(0,30,-122,-4);});fs(c,'#f2c465',14);P(c,c=>{c.moveTo(-121,-30);c.quadraticCurveTo(0,4,121,-30);c.lineTo(122,-2);c.quadraticCurveTo(0,34,-122,-2);c.closePath();});fs(c,'#c2183c',10);c.lineWidth=5;c.strokeStyle='rgba(140,84,20,.55)';for(const q of[-190,-150,150,190]){P(c,c=>{c.moveTo(q,-6);c.lineTo(q*.93,12);});c.stroke();}c.restore();}
export function gatoCara(c,x,y,k,t,o={}){c.save();c.translate(x,y);c.scale(k,k);c.rotate(o.tilt||0);const F='#59607e',e=o.eyes||'open';
  for(const q of[-1,1]){P(c,c=>{c.moveTo(q*84,-30);c.lineTo(q*92,-124);c.lineTo(q*22,-82);c.closePath();});fs(c,F,14);P(c,c=>{c.moveTo(q*74,-52);c.lineTo(q*80,-98);c.lineTo(q*44,-76);c.closePath();});c.fillStyle='#ff9fb4';c.fill();}
  ell(c,0,0,104,86);fs(c,F,15);c.lineWidth=9;c.strokeStyle='#3b415c';for(const q of[-22,0,22]){P(c,c=>{c.moveTo(q,-76);c.lineTo(q*.8,-48);});c.stroke();}
  if(e==='shut'){c.lineWidth=10;c.strokeStyle=INK;for(const q of[-46,46]){P(c,c=>{c.arc(q,-6,22,.35,2.8);});c.stroke();}}else for(const q of[-46,46]){ell(c,q,0,30,33);fs(c,'#a8f06a',9);ell(c,q,2,18,26);c.fillStyle=INK;c.fill();ell(c,q+7,-10,8,9);c.fillStyle='#fff';c.fill();}
  ell(c,0,44,38,25);c.fillStyle='#fff';c.fill();P(c,c=>{c.moveTo(-11,28);c.lineTo(11,28);c.lineTo(0,40);c.closePath();});c.fillStyle='#ff7a93';c.fill();
  if(o.miau){ell(c,0,56,15,17*o.miau+3);fs(c,'#7a1524',8);}else{P(c,c=>{c.moveTo(-20,46);c.quadraticCurveTo(-9,57,0,42);c.quadraticCurveTo(9,57,20,46);});c.lineWidth=7;c.strokeStyle=INK;c.stroke();}
  c.lineWidth=5;c.strokeStyle=INK;for(const q of[-1,1])for(const d of[-6,10]){P(c,c=>{c.moveTo(q*60,38+d*.5);c.lineTo(q*122,30+d*1.6);});c.stroke();}c.restore();}
export function gato(c,x,y,t,o={}){c.save();c.translate(x,y);const F='#59607e';const w=Math.sin(t*4)*.25,sh=o.cold?Math.sin(t*60)*3:0;c.translate(sh,0);
  c.save();c.translate(58,-30);c.rotate(w);P(c,c=>{c.moveTo(0,0);c.bezierCurveTo(60,6,70,-50,44,-86);});c.lineWidth=36;c.strokeStyle=INK;c.stroke();c.lineWidth=19;c.strokeStyle=F;c.stroke();c.restore();
  P(c,c=>{c.moveTo(-48,-112);c.bezierCurveTo(-82,-50,-74,0,-54,0);c.lineTo(58,0);c.bezierCurveTo(80,-6,78,-60,46,-112);c.closePath();});fs(c,F,13);ell(c,0,-42,28,36);c.fillStyle='#fff';c.fill();for(const q of[-26,26]){ell(c,q,-4,21,13);fs(c,'#fff',9);}
  gatoCara(c,0,-150,.92,t,o);c.restore();}
function drawDoll(c,s,t){c.clearRect(0,0,CW,CH);c.save();c.translate(0,60);c.lineJoin=c.lineCap='round';const sq=s.sq||0;c.translate(320,765);c.scale(1+sq*.5,1-sq);c.translate(-320,-765);
  const bob=s.bob||0,lean=s.lean||0,hx=320+lean*60,hy=250+bob,SH='#7b4bc4',SH2='#5a2f9c',lp=s.walk||0,by=600;
  for(const d of[-1,1]){const sw=lp?Math.sin(lp+(d>0?Math.PI:0)):0,lift=lp?Math.max(0,Math.cos(lp+(d>0?Math.PI:0)))*26:0;const fx=320+d*46+sw*48,fy=(s.sit?734:752)-lift;const L=()=>P(c,c=>{c.moveTo(320+d*44,by-14+bob*.4);if(s.sit)c.quadraticCurveTo(320+d*74,by+46,fx+d*10,fy-14);else c.lineTo(fx,fy-16);});L();c.lineWidth=58;c.strokeStyle=INK;c.stroke();tuft(c,fx+(s.sit?d*10:0),fy-14,Math.PI,6,26,1.6);L();c.lineWidth=36;c.strokeStyle='#8a5a34';c.stroke();}
  const arm=(a,d)=>{if(!a)a=[d*138,575];const x0=320+d*88+lean*24,y0=436+bob*.7,x1=320+a[0],y1=a[1];
    if(d>0&&s.manco){tuft(c,x0+4,y0+4,1.9,8,46,1.9,'#d9a83a');P(c,c=>{c.arc(x0-6,y0,27,0,7);});fs(c,SH2,11);return;}
    const mx=(x0+x1)/2,my=(y0+y1)/2,dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||1,bend=(a[2]??.32)*Math.max(60,190-l*.55),ex=mx+d*Math.abs(dy)/l*bend,ey=my+Math.abs(dx)/l*bend;
    tuft(c,x1,y1,Math.atan2(y1-ey,x1-ex)+Math.PI/2,6,34,1.5);const Q=()=>P(c,c=>{c.moveTo(x0,y0);c.quadraticCurveTo(ex,ey,x1,y1);});Q();c.lineWidth=54;c.strokeStyle=INK;c.stroke();Q();c.lineWidth=32;c.strokeStyle=SH;c.stroke();
    if(d>0){c.lineWidth=34;c.strokeStyle='#ffd23e';c.save();c.lineCap='butt';P(c,c=>{c.moveTo(lerpQ(x0,ex,x1,.2),lerpQ(y0,ey,y1,.2));c.lineTo(lerpQ(x0,ex,x1,.38),lerpQ(y0,ey,y1,.38));});c.stroke();c.restore();c.lineWidth=6;c.strokeStyle=INK;for(const k of[.2,.38]){const X=lerpQ(x0,ex,x1,k),Y=lerpQ(y0,ey,y1,k),A=Math.atan2(y1-y0,x1-x0)+Math.PI/2;P(c,c=>{c.moveTo(X+Math.cos(A)*17,Y+Math.sin(A)*17);c.lineTo(X-Math.cos(A)*17,Y-Math.sin(A)*17);});c.stroke();}}
    if(a[3])drawProp(c,a[3],x1,y1,t);if(d>0&&s.burn){llama(c,x1,y1+18,.8*s.burn,t);llama(c,(x1+ex)/2,(y1+ey)/2+14,.55*s.burn,t+.4);}};
  const back=s.armBack||'';if(back.includes('L'))arm(s.aL,-1);if(back.includes('R'))arm(s.aR,1);
  // body: checked shirt, round belly
  const pu=1+(s.pulse||0)*.05;c.save();c.translate(320+lean*18,bob*.6);c.translate(0,520);c.scale(pu,pu);c.translate(0,-520);
  const body=c=>{c.moveTo(-74,392);c.bezierCurveTo(-112,430,-142,500,-134,556);c.bezierCurveTo(-124,630,124,630,134,556);c.bezierCurveTo(142,500,112,430,74,392);c.closePath();};
  P(c,body);c.fillStyle=SH;c.fill();c.save();c.clip();c.fillStyle='rgba(60,20,110,.55)';for(let x=-126;x<140;x+=56)c.fillRect(x,380,22,260);for(let y=396;y<640;y+=54)c.fillRect(-150,y,300,20);c.fillStyle='rgba(255,214,90,.55)';for(let x=-104;x<140;x+=56)c.fillRect(x,380,5,260);
  if(s.wet){c.fillStyle='rgba(20,40,120,.42)';c.beginPath();c.rect(-160,370,320,270);c.ellipse(0,524,84,74,0,0,7,true);c.fill('evenodd');}
  const g=c.createLinearGradient(-130,0,130,0);g.addColorStop(0,'rgba(0,0,0,.2)');g.addColorStop(.35,'rgba(255,255,255,.12)');g.addColorStop(1,'rgba(0,0,0,.18)');c.fillStyle=g;c.fillRect(-150,380,300,260);c.restore();
  if(!s.open){c.lineWidth=6;c.strokeStyle=INK;P(c,c=>{c.moveTo(0,420);c.lineTo(0,606);});c.stroke();for(const y of[452,506,560]){ell(c,0,y,11,11);fs(c,'#ffd23e',6);}}
  P(c,body);c.lineWidth=OW;c.strokeStyle=INK;c.stroke();
  if(s.open>0){const o=s.open,cy=518;c.save();c.translate(0,cy);for(const q of[-1,1]){P(c,c=>{c.moveTo(q*62*o,-88*o);c.quadraticCurveTo(q*150*o,-40,q*128*o,60*o);c.quadraticCurveTo(q*90*o,60*o,q*66*o,76*o);c.closePath();});fs(c,'#a57be6',12);}
    ell(c,0,0,88*o,92*o);fs(c,'#4a2c14',13);c.save();ell(c,0,0,84*o,88*o);c.clip();tuft(c,-70,-60,2.2,7,60,2);tuft(c,70,-60,-2.2,7,60,2);c.restore();
    if(s.cat>0){const k=s.cat;c.save();c.beginPath();c.rect(-200,-260,400,260+66*o);c.clip();gatoCara(c,0,k<1?lerpQ2(130,74,k):lerpQ2(74,-6,k-1),.78,t,{eyes:s.catE,miau:s.miau,tilt:s.catT||0});c.restore();}
    for(const x of[-58,-20,20,58])tuft(c,x*o,84*o,x*.006,7,46,1.7);c.restore();}
  c.restore();
  if(!s.nohat||1){} 
  // neck straw + head
  tuft(c,hx-40,hy+158,2.5,7,40,1.6);tuft(c,hx+40,hy+158,-2.5,7,40,1.6);
  c.save();c.translate(hx,hy);c.rotate(s.tilt||0);if(s.nohat){tuft(c,-20,-140,-.2,9,52,1.7);tuft(c,40,-134,.4,7,44,1.4);}
  ell(c,0,0,152,150);c.fillStyle=s.wet?'#b98c50':'#dcb16c';c.fill();c.save();c.clip();c.strokeStyle='rgba(120,74,24,.22)';c.lineWidth=4;for(let i=-150;i<160;i+=20){P(c,c=>{c.moveTo(i,-160);c.lineTo(i,160);c.moveTo(-160,i);c.lineTo(160,i);});c.stroke();}const q=c.createRadialGradient(-30,-40,50,0,0,160);q.addColorStop(0,'rgba(255,240,200,.35)');q.addColorStop(1,'rgba(90,50,10,.32)');c.fillStyle=q;c.fillRect(-160,-160,320,320);c.restore();
  ell(c,0,0,152,150);c.lineWidth=OW+2;c.strokeStyle=INK;c.stroke();
  P(c,c=>{c.roundRect(70,-6,66,58,8);});c.save();c.rotate(.1);fs(c,'#e2566f',9);c.restore();for(const x of[-96,96]){ell(c,x,50,25,17);c.fillStyle='rgba(226,60,60,.4)';c.fill();}
  const lx=s.lx||0,ly=s.ly||0,E=s.eyes||'dot';c.save();c.translate(lx*14,ly*8);
  for(const d of[-1,1]){let e=E;if(e==='uno')e=d<0?'x':'wide';c.save();c.translate(d*62,-14);
    if(e==='x'){c.lineCap='round';for(const[w,k]of[[24,INK],[11,'#c2183c']]){c.lineWidth=w;c.strokeStyle=k;P(c,c=>{c.moveTo(-23,-23);c.lineTo(23,23);c.moveTo(23,-23);c.lineTo(-23,23);});c.stroke();}}
    else if(e==='happy'){c.lineWidth=13;c.strokeStyle=INK;P(c,c=>{c.arc(0,14,31,Math.PI*1.1,Math.PI*1.9);});c.stroke();}
    else{const R=e==='huge'?56:e==='wide'?48:0,b=e==='huge'?25:e==='wide'?27:34;if(R){ell(c,0,0,R,R+2);fs(c,'#fff',12);}c.save();c.translate(lx*(R?R-b-6:0),ly*(R?R-b-6:0));ell(c,0,0,b,b);fs(c,d<0?'#2c7be5':'#1c9a4b',9);c.fillStyle=INK;for(const[x,y]of[[-1,-1],[1,-1],[-1,1],[1,1]]){ell(c,x*b*.27,y*b*.27,b*.15,b*.15);c.fill();}c.restore();if(e==='tierno'){}}
    if(s.brow){c.lineWidth=13;c.strokeStyle='#5a3414';c.scale(d,1);P(c,c=>{if(s.brow==='sad'){c.moveTo(-34,-76);c.quadraticCurveTo(0,-72,36,-50);}else if(s.brow==='angry'){c.moveTo(-34,-48);c.lineTo(34,-74);}else{c.moveTo(-34,-68);c.quadraticCurveTo(0,-94,34,-68);}});c.stroke();}c.restore();}
  const m=s.mouth||'flat';c.lineWidth=11;c.strokeStyle=INK;if(m==='O'||m==='o'){ell(c,0,78,m==='O'?30:20,m==='O'?36:22);fs(c,'#3a1a10',11);}
  else{const f=x=>m==='smile'?92-x*x*.007:m==='frown'?66+x*x*.007:m==='wavy'?78+Math.sin(x*.16)*9:78;P(c,c=>{for(let x=-62;x<=62;x+=4)c[x===-62?'moveTo':'lineTo'](x,f(x));});c.stroke();c.lineWidth=8;for(let x=-50;x<=50;x+=25){P(c,c=>{c.moveTo(x-3,f(x)-15);c.lineTo(x+3,f(x)+15);});c.stroke();}}
  c.restore();if(!s.nohat)sombrero(c,0,-104);
  if(s.wet){for(const[x,y,p]of[[-120,60,0],[120,70,.4],[-40,140,.7],[60,146,.2]]){const q=(t*1.4+p)%1;c.globalAlpha=1-q;c.save();c.translate(x,y+q*90);P(c,c=>{c.moveTo(0,-24);c.bezierCurveTo(20,2,14,20,0,20);c.bezierCurveTo(-14,20,-20,2,0,-24);});fs(c,'#7fd0ff',7);c.restore();c.globalAlpha=1;}}
  c.restore();if(!back.includes('L'))arm(s.aL,-1);if(!back.includes('R'))arm(s.aR,1);c.restore();}
const lerpQ=(a,b,c,k)=>(1-k)*(1-k)*a+2*k*(1-k)*b+k*k*c,lerpQ2=(a,b,k)=>a+(b-a)*Math.min(1,Math.max(0,k));
export function brazo(c,t,f){c.save();c.translate(320,420);P(c,c=>{c.moveTo(-90,0);c.quadraticCurveTo(0,40,90,0);});c.lineCap='round';tuft(c,90,0,1.6,7,40,1.6);tuft(c,-90,0,-1.6,7,40,1.6);P(c,c=>{c.moveTo(-90,0);c.quadraticCurveTo(0,40,90,0);});c.lineWidth=54;c.strokeStyle=INK;c.stroke();c.lineWidth=32;c.strokeStyle='#7b4bc4';c.stroke();if(f){llama(c,60,10,1,t);llama(c,0,26,.8,t+.3);llama(c,-60,14,.6,t+.7);}c.restore();}
export function corazon(c,r,col='#ff3b50'){P(c,c=>{c.moveTo(0,r*.95);c.bezierCurveTo(-r*1.7,-r*.1,-r*.9,-r*1.25,0,-r*.42);c.bezierCurveTo(r*.9,-r*1.25,r*1.7,-r*.1,0,r*.95);});fs(c,col,r*.17);}

// a shoe seen from the side, toe to the right, in a 360x300 box with the ground at y=262.
// key = type + optional P (red patch) or H (hole)
export const ZAP={tomi:{c:'#2c7be5',s:'t'},nacho:{c:'#ffc91f',s:'t'},lu:{c:'#ff7ad1',s:'f'},mateo:{c:'#19d3c5',s:'t',brillo:1},g1:{c:'#3aa655',s:'b'},g2:{c:'#9b6bd0',s:'t'},g3:{c:'#ff8a2e',s:'t'},g4:{c:'#9a6238',s:'b'},g5:{c:'#5fc9e8',s:'f'},g6:{c:'#6f7c95',s:'t'},rojo:{c:'#e0263a',s:'r'},corte:{c:'#e0263a',s:'r',corte:1}};
export function zapato2d(c,key){const m=/^(.*?)([PH]?)$/.exec(key),z=ZAP[m[1]],f=m[2],st=z.s;c.save();c.lineJoin=c.lineCap='round';
  const top=st==='b'?40:st==='f'?150:st==='r'?120:98,tx=st==='b'?176:st==='f'?120:168;
  const up=c=>{c.moveTo(38,232);c.bezierCurveTo(30,190,48,top+50,50,top);if(st==='f'){c.quadraticCurveTo(86,top+44,150,top+46);c.quadraticCurveTo(214,top+44,250,top+26);c.bezierCurveTo(312,top+34,330,206,326,232);}else{c.quadraticCurveTo(108,top+20,tx,top-6);c.bezierCurveTo(tx+14,134,214,150,252,162);c.bezierCurveTo(312,176,332,204,328,232);}c.closePath();};
  // dark inside
  ell(c,(50+(st==='f'?230:tx))/2,top+(st==='f'?26:6),(st==='f'?92:(tx-50)/2),st==='f'?24:18);fs(c,'#3a2230',13);
  P(c,up);fs(c,z.c,16);c.save();P(c,up);c.clip();c.fillStyle='rgba(255,255,255,.2)';ell(c,110,150,54,90,.3);c.fill();c.fillStyle='rgba(0,0,0,.14)';c.fillRect(20,206,330,40);
  if(st==='t'){ell(c,318,236,66,52);fs(c,'#fff',12);c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=9;P(c,c=>{c.moveTo(60,214);c.quadraticCurveTo(120,206,150,150);c.lineTo(180,150);c.quadraticCurveTo(150,226,60,234);c.closePath();});c.fill();}
  if(st==='r'){c.fillStyle='rgba(120,0,24,.45)';ell(c,322,232,70,46);c.fill();}
  if(z.corte){c.globalCompositeOperation='source-over';}
  c.restore();
  if(st==='t'||st==='b'){for(let i=0;i<3;i++){const x=tx+6+i*24,y=(st==='b'?120:124)+i*(st==='b'?16:13);for(const[w,q]of[[17,INK],[9,'#fff']]){c.lineWidth=w;c.strokeStyle=q;P(c,c=>{c.moveTo(x-22,y+20);c.lineTo(x+16,y-2);});c.stroke();}}}
  if(st==='f'){for(const[w,q]of[[34,INK],[18,z.c]]){c.lineWidth=w;c.strokeStyle=q;P(c,c=>{c.moveTo(150,206);c.quadraticCurveTo(140,150,176,140);});c.stroke();}ell(c,152,184,12,12);fs(c,'#ffd23e',7);}
  if(st==='r'){P(c,c=>{c.roundRect(176,132,56,46,8);});fs(c,'#ffd23e',10);P(c,c=>{c.roundRect(192,146,24,18,4);});fs(c,z.c,7);}
  if(st==='b'){P(c,c=>{c.roundRect(36,top-14,150,34,14);});fs(c,'#fff3dc',12);}
  if(z.corte){const q=(x,y,w,h,a)=>{c.save();c.translate(x,y);c.rotate(a);c.globalCompositeOperation='destination-out';c.fillStyle='#000';c.fillRect(-w/2,-h/2,w,h);c.globalCompositeOperation='source-over';c.beginPath();c.rect(-w/2,-h/2,w,h);c.lineWidth=9;c.strokeStyle=INK;c.stroke();c.restore();};q(96,176,64,56,.1);q(262,204,58,40,.12);q(166,200,44,46,-.1);}
  // sole
  P(c,c=>{c.roundRect(26,226,312,36,16);});fs(c,st==='t'?'#fff':st==='r'?'#5a2320':'#e8cfa0',14);if(st==='r'){P(c,c=>{c.rect(34,238,70,32);});fs(c,'#5a2320',12);}
  if(st==='t'){c.fillStyle=z.c;c.fillRect(44,243,276,6);}
  const px=st==='f'?262:224,py=st==='b'?190:190;
  if(f==='H'){P(c,c=>{for(let i=0;i<14;i++){const a=i*.449,r=i%2?1:.72;c.lineTo(px+Math.cos(a)*42*r,py+Math.sin(a)*34*r);}c.closePath();});fs(c,'#2a1520',10);ell(c,px+4,py+6,17,14);c.fillStyle='#ffd9b0';c.fill();}
  if(f==='P'){c.save();c.translate(px,py);c.rotate(.14);P(c,c=>{c.roundRect(-44,-34,88,64,10);});fs(c,'#e0263a',11);c.lineWidth=7;c.strokeStyle='#fff3dc';for(const q of[-26,0,26]){P(c,c=>{c.moveTo(q,-44);c.lineTo(q,-26);c.moveTo(q,22);c.lineTo(q,40);});c.stroke();}for(const q of[-10,12]){P(c,c=>{c.moveTo(-53,q);c.lineTo(-35,q);c.moveTo(35,q);c.lineTo(53,q);});c.stroke();}c.restore();}
  if(z.brillo){c.fillStyle='#fff';for(const[x,y,r]of[[96,140,17],[286,190,11]]){P(c,c=>{for(let i=0;i<8;i++){const a=i*.785,q=i%2?r*.3:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}c.closePath();});c.fill();}}
  c.restore();}
export function regalo2d(c,a,b){P(c,c=>{c.rect(-62,-50,124,100);});fs(c,a,12);c.fillStyle=b;c.fillRect(-12,-46,24,92);P(c,c=>{c.rect(-72,-74,144,34);});fs(c,a,12);c.fillStyle=b;c.fillRect(-12,-70,24,26);for(const q of[-1,1]){ell(c,q*28,-94,28,17,q*-.4);fs(c,b,10);}ell(c,0,-86,11,11);fs(c,b,8);}
// the Three Kings riding, plain silhouettes, 640x300 box
export function reyes2d(c,t){c.lineCap=c.lineJoin='round';for(let i=0;i<3;i++){c.save();c.translate(110+i*205,150+Math.sin(t*5+i)*4);c.fillStyle=c.strokeStyle='#2a1a52';
  ell(c,0,40,56,30);c.fill();ell(c,-4,14,26,24);c.fill();c.lineWidth=20;P(c,c=>{c.moveTo(46,40);c.quadraticCurveTo(84,46,82,-8);});c.stroke();ell(c,94,-14,24,13,.2);c.fill();c.lineWidth=11;for(const[x,p]of[[-40,0],[-26,2],[28,1],[42,3]]){const s=Math.sin(t*5+p*1.6+i)*12;P(c,c=>{c.moveTo(x,56);c.lineTo(x+s,116);});c.stroke();}
  P(c,c=>{c.moveTo(-30,26);c.quadraticCurveTo(-22,-34,-4,-38);c.quadraticCurveTo(16,-34,22,26);c.closePath();});c.fillStyle=['#e0263a','#2fa36b','#8e54d8'][i];c.fill();ell(c,-3,-52,19,20);c.fillStyle='#ffe9c8';c.fill();P(c,c=>{c.moveTo(-22,-62);c.lineTo(-26,-94);c.lineTo(-13,-78);c.lineTo(-3,-98);c.lineTo(8,-78);c.lineTo(20,-94);c.lineTo(16,-62);c.closePath();});c.fillStyle='#ffd23e';c.fill();c.restore();}}
// ---- Reyes: camel with rider (side view, facing right, feet at y=825), wooden horse, gift
let KC;const CAM=[['#d9a05e','#c98a48'],['#e6b678','#d49c58'],['#c48748','#ad7236']];
export function camello(c,who,i,s,t){c.clearRect(0,0,CW,CH);c.lineJoin=c.lineCap='round';const[F,F2]=CAM[i],w=s.walk||0,b=w?Math.sin(w*2)*7:Math.sin(t*2+i)*2;
  const leg=(x,ph,f)=>{const a=w?Math.sin(w+ph)*46:0,l=w?Math.max(0,Math.cos(w+ph))*24:0;const L=()=>P(c,c=>{c.moveTo(x,570+b);c.quadraticCurveTo(x+a*.2+8,690,x+a,800-l);});L();c.lineWidth=54;c.strokeStyle=INK;c.stroke();ell(c,x+a+9,805-l,36,19);fs(c,F2,11);L();c.lineWidth=32;c.strokeStyle=f;c.stroke();};
  leg(182,2.6,F2);leg(398,5.6,F2);
  P(c,c=>{c.moveTo(118,500+b);c.quadraticCurveTo(76,560,92,620+Math.sin(t*5)*8);});c.lineWidth=24;c.strokeStyle=INK;c.stroke();c.lineWidth=9;c.strokeStyle=F2;c.stroke();
  if(who){KC??=document.createElement('canvas');KC.width=CW;KC.height=CH;drawChar(KC.getContext('2d'),who,{sit:1,beard:1,bob:0,...s.k},t);c.save();c.beginPath();c.rect(0,0,CW,500);c.clip();c.drawImage(KC,285-320*.62,470+b-670*.62,CW*.62,CH*.62);c.restore();}
  const hy=s.nod||0;P(c,c=>{c.moveTo(120,520+b);c.bezierCurveTo(130,420+b,200,430+b,232,400+b);c.bezierCurveTo(262,440+b,310,440+b,344,402+b);c.bezierCurveTo(390,440+b,420,470+b,440,462+b);c.bezierCurveTo(486,440+b,486,380+b,500,300+b+hy);c.lineTo(566,320+b+hy);c.bezierCurveTo(560,440+b,530,560+b,440,600+b);c.bezierCurveTo(330,632+b,220,626+b,160,600+b);c.bezierCurveTo(126,580+b,116,550+b,120,520+b);});fs(c,F,16);
  c.save();c.translate(540,286+b+hy);c.rotate(.08+(s.tilt||0));P(c,c=>{c.moveTo(-44,-30);c.lineTo(-58,-72);c.lineTo(-20,-50);});fs(c,F2,12);P(c,c=>{c.moveTo(-52,-6);c.bezierCurveTo(-50,-62,20,-60,50,-32);c.bezierCurveTo(94,-24,98,26,66,40);c.bezierCurveTo(30,52,-40,56,-52,-6);});fs(c,F,14);
  if(s.eye==='x'){ell(c,2,-22,24,24);fs(c,'#fff',9);ell(c,6,-22,7,7);c.fillStyle=INK;c.fill();}else{ell(c,2,-20,9,13);c.fillStyle=INK;c.fill();P(c,c=>{c.moveTo(-16,-36);c.lineTo(18,-32);});c.lineWidth=11;c.strokeStyle=INK;c.stroke();}
  ell(c,74,-6,5,7);c.fillStyle=INK;c.fill();P(c,c=>{c.moveTo(34,20);c.quadraticCurveTo(56,s.eye==='x'?12:32,84,14);});c.lineWidth=9;c.strokeStyle=INK;c.stroke();P(c,c=>{c.moveTo(24,-44);c.lineTo(14,44);});c.lineWidth=20;c.strokeStyle=INK;c.stroke();c.lineWidth=9;c.strokeStyle='#e2141f';c.stroke();c.restore();
  const S=['#c2183c','#1f8a50','#6a35c0'][i];leg(152,0,F);leg(430,3.1,F);
  P(c,c=>{c.moveTo(196,426+b);c.quadraticCurveTo(288,476+b,376,426+b);c.lineTo(392,566+b);c.quadraticCurveTo(288,596+b,180,566+b);c.closePath();});fs(c,S,14);c.lineWidth=12;c.strokeStyle='#ffd23e';P(c,c=>{c.moveTo(186,536+b);c.quadraticCurveTo(288,566+b,388,536+b);});c.stroke();for(let k=0;k<6;k++){const x=192+k*38;ell(c,x,582+b+(k>0&&k<5?8:0),11,14);fs(c,'#ffd23e',7);}
  if(s.bag!==0){P(c,c=>{c.moveTo(148,470+b);c.bezierCurveTo(98,480+b,96,590+b,148,592+b);c.bezierCurveTo(206,594+b,210,490+b,170,470+b);c.closePath();});fs(c,'#b0793f',13);P(c,c=>{c.moveTo(146,486+b);c.lineTo(176,486+b);});c.lineWidth=11;c.strokeStyle='#ffd23e';c.stroke();}}
export function caballito(c,x,y,k,rock=0){c.save();c.translate(x,y);c.scale(k,k);c.rotate(rock);c.lineJoin=c.lineCap='round';const W='#c9833f',D='#9a5a26';
  P(c,c=>{c.arc(0,-330,340,.62,Math.PI-.62);});c.lineWidth=46;c.strokeStyle=INK;c.stroke();c.lineWidth=22;c.strokeStyle='#e2141f';c.stroke();
  for(const[a,b]of[[-96,-150],[96,150]]){P(c,c=>{c.moveTo(a,-150);c.lineTo(b,-30);});c.lineWidth=52;c.strokeStyle=INK;c.stroke();c.lineWidth=28;c.strokeStyle=D;c.stroke();}
  for(let i=0;i<5;i++){P(c,c=>{c.moveTo(-136,-226);c.quadraticCurveTo(-196-i*6,-190+i*8,-206+i*14,-110+i*6);});c.lineWidth=i?8:46;c.strokeStyle=i?'#ffd65a':INK;c.stroke();}
  P(c,c=>{c.moveTo(-146,-200);c.bezierCurveTo(-140,-262,-40,-250,40,-246);c.bezierCurveTo(80,-262,96,-330,112,-380);c.lineTo(128,-420);c.lineTo(152,-384);c.bezierCurveTo(206,-366,232,-320,238,-296);c.bezierCurveTo(236,-262,196,-262,176,-284);c.bezierCurveTo(168,-220,160,-160,120,-136);c.bezierCurveTo(40,-116,-70,-116,-120,-136);c.bezierCurveTo(-144,-150,-150,-176,-146,-200);});fs(c,W,18);
  c.lineWidth=5;c.strokeStyle='rgba(110,58,16,.55)';for(const q of[-176,-196]){P(c,c=>{c.moveTo(-110,q);c.quadraticCurveTo(0,q+14,110,q);});c.stroke();}
  P(c,c=>{c.moveTo(118,-398);c.bezierCurveTo(60,-370,40,-300,36,-246);c.bezierCurveTo(70,-250,96,-290,112,-350);c.closePath();});fs(c,'#ffd65a',13);
  P(c,c=>{c.moveTo(-64,-246);c.quadraticCurveTo(-10,-216,34,-244);c.lineTo(40,-176);c.quadraticCurveTo(-14,-158,-72,-178);c.closePath();});fs(c,'#2c7be5',12);ell(c,164,-340,10,13);c.fillStyle=INK;c.fill();P(c,c=>{c.moveTo(196,-292);c.lineTo(224,-296);});c.lineWidth=7;c.strokeStyle=INK;c.stroke();c.restore();}
export function regalo(c,x,y,k,col='#e2141f'){c.save();c.translate(x,y);c.scale(k,k);c.lineJoin=c.lineCap='round';P(c,c=>{c.rect(-90,-150,180,150);});fs(c,col,14);c.fillStyle='#ffd23e';c.fillRect(-18,-143,36,136);P(c,c=>{c.rect(-104,-178,208,44);});fs(c,col,14);c.fillStyle='#ffd23e';c.fillRect(-18,-171,36,30);for(const q of[-1,1]){P(c,c=>{c.moveTo(0,-180);c.bezierCurveTo(q*30,-260,q*100,-240,q*70,-190);c.closePath();});fs(c,'#ffd23e',12);}c.restore();}
// the little figure baked inside the rosca. 40x70 at k=1, centred
export function rey(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k);c.lineJoin=c.lineCap='round';P(c,c=>{c.moveTo(-15,-4);c.bezierCurveTo(-24,20,-20,40,-10,42);c.lineTo(10,42);c.bezierCurveTo(20,40,24,20,15,-4);c.closePath();});fs(c,'#fff',6);P(c,c=>{c.moveTo(-15,8);c.lineTo(-27,20);c.moveTo(15,8);c.lineTo(27,20);});c.lineWidth=7;c.strokeStyle=INK;c.stroke();ell(c,0,-20,24,23);fs(c,'#fff',6);c.fillStyle=INK;for(const q of[-9,9]){ell(c,q,-20,3.4,5);c.fill();}P(c,c=>{c.arc(0,-15,8,.4,2.74);});c.lineWidth=4;c.stroke();c.fillStyle='rgba(255,110,140,.6)';for(const q of[-15,15]){ell(c,q,-12,4,3);c.fill();}P(c,c=>{c.moveTo(-17,-38);c.lineTo(-20,-60);c.lineTo(-8,-49);c.lineTo(0,-64);c.lineTo(8,-49);c.lineTo(20,-60);c.lineTo(17,-38);c.closePath();});fs(c,'#ffd23e',6);c.restore();}
// halftone dissolve from the feet up. u 0..1
export function esfuma(c,u){if(u<=0)return;if(u>=1){c.clearRect(0,0,CW,CH);return;}const S=26,P2=[];for(let j=0;j<CH/S+1;j++)for(let i=0;i<CW/S+1;i++){const x=i*S+(j%2)*S/2,y=j*S,k=u*2-1+(y/CH-.08)*1.0;const r=Math.max(0,Math.min(1,k*1.35))*S*.82;if(r>.5)P2.push([x,y,r]);}
  c.save();c.globalCompositeOperation='source-atop';c.fillStyle='#4cc9ff';for(const[x,y,r]of P2)if(r<S*.78){c.beginPath();c.arc(x,y,r+7,0,7);c.fill();}c.globalCompositeOperation='destination-out';c.beginPath();for(const[x,y,r]of P2){c.moveTo(x+r,y);c.arc(x,y,r,0,7);}c.fill();c.restore();}
// dashed outline of somebody who is there but cannot be seen
export function silueta(c,t,col='#fff'){c.clearRect(0,0,CW,CH);c.save();c.translate(0,60);c.lineCap='round';c.setLineDash([30,26]);c.lineDashOffset=-t*60;for(const[w,q]of[[20,INK],[10,col]]){c.lineWidth=w;c.strokeStyle=q;ell(c,320,250,152,152);c.stroke();P(c,c=>{c.moveTo(254,392);c.bezierCurveTo(224,430,216,520,222,556);c.bezierCurveTo(228,622,412,622,418,556);c.bezierCurveTo(424,520,416,430,386,392);});c.stroke();}c.restore();}
// pencil, tip at 0,0 pointing down-left, k = scale
export function lapiz(c,k=1){c.save();c.scale(k,k);c.lineJoin='round';P(c,c=>{c.moveTo(0,0);c.lineTo(-20,-52);c.lineTo(20,-52);c.closePath();});fs(c,'#f6d9a8',10);P(c,c=>{c.moveTo(0,0);c.lineTo(-7,-18);c.lineTo(7,-18);c.closePath();});c.fillStyle=INK;c.fill();P(c,c=>{c.rect(-20,-190,40,138);});fs(c,'#ffb800',10);c.fillStyle='rgba(255,255,255,.45)';c.fillRect(-9,-184,9,128);P(c,c=>{c.rect(-21,-212,42,24);});fs(c,'#c9d2e0',9);P(c,c=>{c.roundRect(-20,-250,40,40,12);});fs(c,'#ff8ac0',10);c.restore();}
function hojita(c){P(c,c=>{c.roundRect(-62,-76,124,152,6);});fs(c,'#fffaf0',11);c.lineCap='round';c.lineWidth=9;c.strokeStyle='#2f5fc4';for(const[y,w]of[[-40,84],[0,70],[40,88]]){P(c,c=>{c.moveTo(-44,y);c.lineTo(-44+w,y);});c.stroke();}}

// ---- the hand that comes out of a gift box. Origin = floor under the box, 250 px per world unit (board scale 1.6)
const MS=250;
export function estrellaMar(c,r,cl='#ff7a3c'){P(c,c=>{for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.5:r;c[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q);}c.closePath();});c.lineJoin='round';c.lineWidth=r*.62;c.strokeStyle=INK;c.stroke();c.lineWidth=r*.34;c.strokeStyle=cl;c.stroke();c.fillStyle=cl;c.fill();c.fillStyle='#ffd9b0';for(let i=0;i<5;i++){const a=i*Math.PI*.4-Math.PI/2;for(const q of[.35,.65,.95]){ell(c,Math.cos(a)*r*q,Math.sin(a)*r*q,r*.07,r*.07);c.fill();}}}
export function roscaPedazo(c,k=1){c.save();c.scale(k,k);const A=c=>{c.arc(0,60,84,-2.5,-.64);};P(c,A);c.lineCap='butt';c.lineWidth=74;c.strokeStyle=INK;c.stroke();P(c,c=>c.arc(0,60,84,-2.42,-.72));c.lineWidth=52;c.strokeStyle='#e2a04c';c.stroke();P(c,c=>c.arc(0,60,92,-2.3,-.84));c.lineWidth=20;c.strokeStyle='#f3c77c';c.stroke();for(const[a,q]of[[-2.1,'#e2141f'],[-1.57,'#2fa36b'],[-1.04,'#ff8a2e']]){ell(c,Math.cos(a)*88,60+Math.sin(a)*88,17,11,a+1.57);fs(c,q,6);}c.restore();}
export function notaMar(c,w,h){c.save();c.rotate(-.04);P(c,c=>c.rect(-w/2,-h/2,w,h));fs(c,'#fffaf0',9);c.fillStyle='#2c5fa8';c.textAlign='center';c.textBaseline='middle';c.font=`${h*.36}px Marker`;c.fillText('NO TE',0,-h*.2);c.fillText('VAYAS',0,h*.2);c.restore();}
const DED={open:[[[-.62,1],[-.18,1.2],[.26,1.1]],[1.3,1]],puno:[[[-.5,.42],[0,.5],[.5,.42]],[1.2,.5]],dedo:[[[-.1,1.25],[.35,.45],[.7,.4]],[1.2,.6]],agarra:[[[-.55,.38],[-.05,.46],[.45,.38]],[1.3,.6]]};
export function mano2d(c,o,t){c.clearRect(0,0,CW,CH);c.save();c.translate(320+(o.ox||0)*MS,825);c.lineCap=c.lineJoin='round';
  const X=o.p[0]*MS,Y=-o.p[1]*MS,ex=X*.25+(o.bend||0)*MS,ey=Y*.62,dir=Math.atan2(X-ex,-(Y-ey)),SK=o.wet?'#e8f4fb':'#fdfdfb';
  const hx=Math.sin(dir),hy=-Math.cos(dir),x1=X-hx*34,y1=Y-hy*34,cur=c=>{c.moveTo(0,20);c.quadraticCurveTo(ex,ey,x1,y1);};
  c.lineCap='butt';P(c,cur);c.lineWidth=66;c.strokeStyle=INK;c.stroke();P(c,cur);c.lineWidth=46;c.strokeStyle=o.m==='tomi'?'#f7c600':'#fff';c.stroke();
  if(o.m!=='tomi'){P(c,cur);c.setLineDash([17,19]);c.strokeStyle='#2c6fd6';c.stroke();c.setLineDash([]);}
  P(c,cur);c.save();c.translate(8,0);c.lineWidth=10;c.strokeStyle='rgba(43,29,26,.13)';c.stroke();c.restore();
  c.translate(X,Y);c.rotate(dir);c.save();c.translate(0,40);P(c,c=>c.roundRect(-39,-13,78,26,10));fs(c,o.m==='tomi'?'#e0a800':'#2c5fa8',9);c.restore();
  c.rotate(o.rot||0);if(o.flip)c.scale(-1,1);c.lineCap='round';const D=DED[o.pose||'open'],L=62;
  if(o.pose==='palma'){ // flat, palm up, something on it
    const B=c=>{c.moveTo(-70,-4);c.quadraticCurveTo(0,26,84,-10);};P(c,B);c.lineWidth=66;c.strokeStyle=INK;c.stroke();P(c,c=>{c.moveTo(-60,-14);c.lineTo(-86,-44);});c.lineWidth=46;c.stroke();P(c,B);c.lineWidth=46;c.strokeStyle=SK;c.stroke();P(c,c=>{c.moveTo(-60,-14);c.lineTo(-86,-44);});c.lineWidth=27;c.stroke();
    if(o.prop==='migas'){for(const[x,y,r,q]of[[-30,-32,13,'#e2a04c'],[-4,-38,17,'#f3c77c'],[26,-36,14,'#e2a04c'],[8,-58,12,'#e2a04c'],[-20,-54,9,'#e2141f'],[50,-36,9,'#f3c77c'],[34,-56,8,'#2fa36b']]){ell(c,x,y,r,r*.85);fs(c,q,7);}}
    c.restore();return;}
  const f=(a,l)=>c=>{c.moveTo(Math.sin(a)*18,-Math.cos(a)*18);c.lineTo(Math.sin(a)*(40+L*l),-Math.cos(a)*(40+L*l));},all=[...D[0],D[1]];
  const wg=(i)=>o.wig?Math.sin(t*14+i*.9)*.09:0;
  const prop=()=>{if(!o.prop)return;c.save();c.rotate(-(o.rot||0)*(o.flip?-1:1)-(o.up?dir:0));c.translate(0,-(o.py??70));if(o.prop.startsWith('cap')){c.scale(1.15*(o.ps||1),1.15*(o.ps||1));if(o.prop==='capM'){c.filter='brightness(.72) saturate(1.2)';}drawProp(c,'cap',0,0,t);c.filter='none';if(o.prop==='capM'){c.save();c.translate(12,-40);c.rotate(.2);estrellaMar(c,27);c.restore();}}
    if(o.prop==='rosca')roscaPedazo(c,.62);if(o.prop==='nota')notaMar(c,250,165);if(o.prop==='ball'){ell(c,0,0,48,48);fs(c,'#ff4b3e',11);P(c,c=>c.arc(0,0,48,-.6,.6));c.lineWidth=16;c.strokeStyle='#fff';c.stroke();ell(c,0,0,48,48);fs(c,0,11);}c.restore();};
  prop();c.strokeStyle=INK;c.lineWidth=52;all.forEach(([a,l],i)=>{P(c,f(a+wg(i),l));c.stroke();});ell(c,0,0,50,48);fs(c,INK,14);
  c.strokeStyle=SK;c.lineWidth=33;all.forEach(([a,l],i)=>{P(c,f(a+wg(i),l));c.stroke();});ell(c,0,0,46,44);c.fillStyle=SK;c.fill();
  c.lineWidth=7;c.strokeStyle=INK;for(const a of[-.4,.05]){P(c,c=>{c.moveTo(Math.sin(a)*40,-Math.cos(a)*40);c.lineTo(Math.sin(a)*58,-Math.cos(a)*58);});c.stroke();}
  if(o.pose==='puno'){P(c,c=>{c.moveTo(22,-6);c.quadraticCurveTo(2,-20,-16,-6);});c.stroke();}
  c.restore();}
// big cartoon wave seen from the front, base at the bottom of the canvas
export function ola2d(c,t){c.clearRect(0,0,CW,CH);c.save();c.lineJoin='round';const w=(x,k,p)=>Math.sin(x*k+t*p);
  const top=x=>210+w(x,.012,2)*22+w(x,.03,-3)*10+Math.abs(x-300)*.16;
  P(c,c=>{c.moveTo(-10,CH);for(let x=-10;x<=650;x+=10)c.lineTo(x,top(x));c.lineTo(650,CH);c.closePath();});const g=c.createLinearGradient(0,180,0,CH);g.addColorStop(0,'#49c3ea');g.addColorStop(.4,'#1f8fd0');g.addColorStop(1,'#1462a4');c.fillStyle=g;c.fill();c.lineWidth=9;c.strokeStyle=INK;c.stroke();
  for(let i=0;i<7;i++){c.lineWidth=13-i;c.strokeStyle='rgba(255,255,255,.4)';P(c,c=>{const x=40+i*95;c.moveTo(x+w(i,2,2)*8,330+((i*53)%90));c.quadraticCurveTo(x+34,470,x+4,640+((i*71)%110));});c.lineCap='round';c.stroke();}
  // foam curls on the crest
  const R=[];for(let i=0;i<13;i++){const x=i*54-4;R.push([x,top(x)+14+((i*37)%22),38+((i*29)%20)+Math.sin(t*6+i)*4]);}for(const[x,y,r]of R){ell(c,x,y,r+9,r+9);c.fillStyle=INK;c.fill();}for(const[x,y,r]of R){ell(c,x,y,r,r);c.fillStyle='#fff';c.fill();}
  c.strokeStyle='#a9def4';c.lineWidth=8;for(const[x,y,r]of R){P(c,c=>c.arc(x,y,r*.55,.3,2.6));c.stroke();}
  for(let i=0;i<9;i++){const q=(t*.9+i*.37)%1;ell(c,30+i*72,top(i*72)-30-q*110,(9+(i%3)*4)*(1-q),(11+(i%3)*4)*(1-q));fs(c,'#dff4ff',5);}
  c.restore();}

// Close-up, 1100x800: the man's hand pressed on the lid and Tomi's hand that lifts its fingers. o: f [index, middle, ring, little] lifted 0..1, w pulled off 0..1, d finger Tomi holds (or -1), tb trembling
export function manoCarro(c,o,t){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,1100,800);c.lineCap=c.lineJoin='round';const R='#8b7f93',D='#241a22',w=o.w||0,j=Math.sin(t*52)*(o.tb||0);
  const trazo=(L,q,k=1)=>{for(const[a,b]of[[q+16,R],[q,D]]){c.lineWidth=a*k;c.strokeStyle=b;P(c,c=>{c.moveTo(...L[0]);if(L.length===3)c.quadraticCurveTo(...L[1],...L[2]);else c.lineTo(...L[1]);});c.stroke();}};
  c.save();c.translate(w*330+j,-w*330);c.translate(700,380);c.rotate(w*.7);c.translate(-700,-380);
  trazo([[1180,120],[960,170],[760,330]],92);
  const Y=[[566,232],[505,322],[500,424],[556,520]],tips=[];
  Y.forEach(([x,y],i)=>{const f=o.f[i]+w*.5,bx=700,by=292+i*56,a=Math.atan2(y-by,x-bx),L=Math.hypot(x-bx,y-by);const q=a+f*.75,l=L*(1-.18*f),X=bx+Math.cos(q)*l,Z=by+Math.sin(q)*l;tips.push([X,Z]);trazo([[bx,by],[(bx+X)/2+f*10,(by+Z)/2-26-f*46],[X,Z]],54);c.lineWidth=7;c.strokeStyle='rgba(255,255,255,.35)';P(c,c=>{c.arc(X+6,Z-4,15,2.6,4.4);});c.stroke();});
  P(c,c=>{c.ellipse(745,378,112,142,.12,0,7);});fs(c,D,16,R);trazo([[760,470],[720,590],[640,612]],56);
  c.lineWidth=8;c.strokeStyle=R;for(let i=0;i<3;i++){P(c,c=>{c.arc(706,318+i*58,24,2.1,4.1);});c.stroke();}
  c.restore();
  if(o.d>=0||w>0){const T=w>0?[tips[1][0]+w*330,tips[1][1]-w*250]:tips[o.d],k=o.k??1,X=T[0]*k+-120*(1-k),Z=T[1]*k+560*(1-k);trazo([[-80,740],[130,660],[X-96,Z+52]],70);P(c,c=>{c.ellipse(X-84,Z+40,64,56,-.5,0,7);});fs(c,D,16,R);trazo([[X-90,Z+10],[X-50,Z-50],[X-4,Z-32]],40);trazo([[X-80,Z+70],[X-40,Z+76],[X+4,Z+34]],40);}
}
