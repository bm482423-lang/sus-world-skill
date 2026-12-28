// Red crayon drawings on snow and ice. Everything is drawn once at the start; the films only clip or count.
import {drawChar,LOOKS,CW,CH} from './chars.js';
export const ROJO='#d3202e';
const R=s=>()=>{s=(s*16807)%2147483647;return s/2147483647;};
export const hoja=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.lineCap=g.lineJoin='round';f(g);return c;};
// wax grain: small holes in what is drawn
export function grano(g,w,h,k=.05,seed=7){const r=R(seed);g.save();g.globalCompositeOperation='destination-out';const n=w*h*k/9;for(let i=0;i<n;i++){g.globalAlpha=.35+r()*.6;g.fillRect(r()*w,r()*h,1+r()*3.4,1+r()*2.2);}g.restore();}
// one wobbly crayon line through points
export function linea(g,P,w=16,seed=3,j=3){const r=R(seed);for(let k=0;k<2;k++){g.globalAlpha=k?.55:1;g.lineWidth=w*(k?.7:1);g.beginPath();P.forEach(([x,y],i)=>{const a=x+(r()-.5)*j*(1+k),b=y+(r()-.5)*j*(1+k);i?g.lineTo(a,b):g.moveTo(a,b);});g.stroke();}g.globalAlpha=1;}
const arco=(x,y,a,b,s=0,e=6.4,n=22)=>[...Array(n+1)].map((_,i)=>{const q=s+(e-s)*i/n;return[x+Math.cos(q)*a,y+Math.sin(q)*b];});
// a character of the engine turned into a crayon drawing: outlines solid, hair and clothes hatched
function cera(who,pose,k=1.5){LOOKS.cera={...LOOKS[who],hc:'#8a8a8a'};if(who==='tomi')LOOKS.cera.capc='#8a8a8a';delete LOOKS.cera.scarf;
  const c=hoja(CW*k,CH*k,g=>{g.scale(k,k);drawChar(g,'cera',{bob:0,tilt:0,...pose},.4);}),g=c.getContext('2d'),w=c.width,h=c.height,I=g.getImageData(0,0,w,h),D=I.data;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,a=D[i+3],l=(D[i]*.3+D[i+1]*.59+D[i+2]*.11),s=Math.max(D[i],D[i+1],D[i+2])-Math.min(D[i],D[i+1],D[i+2]);let q=0;
    const d=(x+y*.8+Math.sin(y*.05)*5)%17,e=(x*.7-y+4000+Math.sin(x*.04)*6)%25;
    if(a>90){if(l<78)q=1;else if(s<18&&l<170)q=d<11?.95:.18;else if(s>90)q=e<9?.75:.07;}
    D[i]=211;D[i+1]=32;D[i+2]=46;D[i+3]=255*q;}
  g.putImageData(I,0,0);grano(g,w,h,.05);return c;}
// how it was drawn before: a very bad stick figure of Lu. n 0 worst .. 2
function palitos(n){return hoja(700,1000,g=>{g.strokeStyle=g.fillStyle=ROJO;const S=11+n,w=20;
  if(n===0){linea(g,arco(330,270,150,128,.3,6.9,9),w,S,26);linea(g,arco(150,190,58,44,0,7,6),w,S+1,22);linea(g,arco(545,150,40,66,0,7,6),w,S+2,22);
    linea(g,[[270,240],[276,262]],30,S+3);linea(g,[[404,214],[396,250]],30,S+4);linea(g,[[250,330],[320,318],[420,352]],w,S+5,14);
    linea(g,[[338,402],[318,690]],w,S+6,10);linea(g,[[120,560],[330,480],[610,430]],w,S+7,14);linea(g,[[318,690],[180,860]],w,S+8,10);linea(g,[[318,690],[470,820],[520,812]],w,S+9,10);}
  else if(n===1){linea(g,arco(345,270,150,146,.2,6.7,16),w,S,12);for(const x of[165,528])linea(g,arco(x,190,52,56,0,6.8,10),w,S+x,10);for(const x of[290,400])linea(g,arco(x,250,13,20,0,6.4,8),16,S+x);linea(g,arco(345,316,56,34,.2,2.9,9),w,S+5,6);
    linea(g,[[345,416],[190,760],[505,748],[345,416]],w,S+6,12);linea(g,[[300,510],[130,600]],w,S+7,9);linea(g,[[392,510],[566,585]],w,S+8,9);linea(g,[[275,760],[268,880],[225,884]],w,S+9,8);linea(g,[[418,755],[424,880],[470,880]],w,S+10,8);}
  else{linea(g,arco(350,270,158,156,.2,6.6,30),w,S,5);for(const x of[172,528]){linea(g,arco(x,250,48,60,0,6.5,16),w,S+x,5);for(let i=0;i<4;i++)linea(g,[[x-30,215+i*22],[x+30,205+i*22]],10,S+i,5);}for(const x of[290,410]){linea(g,arco(x,262,20,28,0,6.4,12),14,S+x,3);linea(g,arco(x,268,6,8,0,6.4,8),14,S+x,2);}linea(g,arco(350,316,54,36,.15,3,14),w,S+5,4);
    linea(g,[[196,190],[270,150],[420,150],[506,196]],w,S+4,6);linea(g,[[288,432],[242,740],[458,740],[412,432],[288,432]],w,S+6,6);for(let i=0;i<7;i++)linea(g,[[262+i*24,470],[250+i*28,725]],8,S+20+i,6);linea(g,[[285,480],[180,620]],w,S+7,5);linea(g,[[415,480],[520,610]],w,S+8,5);linea(g,[[306,742],[300,880],[260,884]],w,S+9,4);linea(g,[[394,742],[400,880],[440,884]],w,S+10,4);}
  g.font='120px Marker';g.textAlign='center';g.save();g.translate(350,970);g.rotate(n?0:-.08);g.fillText('LU',0,0);g.restore();grano(g,700,1000,.05);});}
// what the hand remembers: the igloo, the marks, and him alone inside
function solo(){const t=cera('tomi',{sit:1,eyes:'dot',mouth:'frown',brow:'sad',ly:.4,aL:[-70,640],aR:[70,640]},.72);return hoja(1000,1120,g=>{g.strokeStyle=ROJO;
  linea(g,arco(500,860,440,640,Math.PI,2*Math.PI,40),24,5,5);linea(g,[[40,864],[500,872],[960,862]],24,6,5);
  linea(g,arco(500,860,372,556,Math.PI,2*Math.PI,36),12,7,5);for(const a of[3.32,3.66,4.0,4.36,4.72,5.08,5.42,5.76,6.1])linea(g,[[500+Math.cos(a)*372,860+Math.sin(a)*556],[500+Math.cos(a)*440,860+Math.sin(a)*640]],12,a*9|0,4);
  for(let j=0;j<4;j++)for(let i=0;i<7;i++){const x=262+i*78,y=420+j*92,d=Math.hypot((x-500)/350,(y-860)/530);if(d>.93||(j>1&&i>1&&i<5))continue;raya5(g,x-26,y,58,5,8,i+j*9);}
  g.drawImage(t,500-t.width/2,330+0*t.height,t.width,t.height);grano(g,1000,1120,.05);});}
// five day marks: four strokes and one across. n 1..5
export function raya5(g,x,y,h,n,w,seed=1){for(let i=0;i<Math.min(4,n);i++)linea(g,[[x+i*h*.27,y-h/2],[x+i*h*.27+h*.03,y+h/2]],w,seed*7+i+1,w*.4);if(n>=5)linea(g,[[x-h*.18,y+h*.3],[x+h*1.0,y-h*.32]],w,seed*7+9,w*.4);}
export function dibujos(){return{lu:cera('lu',{eyes:'wide',mouth:'smile',brow:'up',lx:.2,aL:[-150,560],aR:[178,300,.2]}),feo:[0,1,2].map(palitos),solo:solo()};}
// path of the hand for a reveal k 0..1 : strips from right to left. Returns [x,y] 0..1 and clips g to what is already drawn
const N=8;
export const punta=k=>{const q=Math.min(.9999,Math.max(0,k))*N,i=Math.floor(q),u=q-i;return[1-(i+.5)/N,i%2?1-u:u];};
export function revela(g,im,x,y,w,h,k){if(k<=0)return;g.save();if(k<1){const q=k*N,i=Math.floor(q),u=q-i,cw=w/N,X=x+w-(i+1)*cw;g.beginPath();g.rect(x+w-i*cw,y,i*cw+1,h);if(i%2)g.rect(X,y+h*(1-u),cw+1,h*u);else g.rect(X,y,cw+1,h*u);g.clip();}g.drawImage(im,x,y,w,h);g.restore();}
