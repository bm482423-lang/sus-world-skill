// The man who measures: very tall and thin, 2D like the other characters. Canvas CW x CH, feet at y 825, head at (320+hx, 172+hy).
// s: hx, hy (bends the back), sil 0..1 (dark shape, only the eyes glow), eyes dot|wide|shut|big, mouth line|smile|o|talk, lx, ly, aL/aR [dx from 320, y, finger angle], walk, tilt, hat (0 = none), sweat
import {CW,CH,INK} from './chars.js';
const P=(c,f)=>{c.beginPath();f(c);},E=(c,x,y,a,b,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,7);};
const fs=(c,f,w,st=INK)=>{if(f){c.fillStyle=f;c.fill();}if(w){c.lineWidth=w;c.strokeStyle=st;c.stroke();}};
const mix=(a,b,k)=>{const h=q=>[1,3,5].map(i=>parseInt(q.slice(i,i+2),16)),A=h(a),B=h(b);return`rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join()})`;};
// tall hat, brim centre at 0,0
export function sombreroAlto(c,q=a=>a,ink=INK){c.lineJoin=c.lineCap='round';
  P(c,c=>{c.moveTo(-58,0);c.bezierCurveTo(-54,-50,-70,-104,-60,-132);c.quadraticCurveTo(0,-150,62,-130);c.bezierCurveTo(70,-100,54,-50,58,0);c.closePath();});fs(c,q('#2c2f4c'),12,ink);
  c.save();c.clip();c.fillStyle=q('#8d2f45');c.fillRect(-80,-34,160,26);c.fillStyle='rgba(255,255,255,.08)';c.fillRect(-46,-140,18,150);c.restore();
  E(c,0,2,104,19);fs(c,q('#2c2f4c'),12,ink);}
export function drawMan(c,s,t){
  const k=s.sil||0,D='#0f1230',q=a=>mix(a,D,k),ink=mix(INK,'#080a1e',k);c.clearRect(0,0,CW,CH);c.save();c.lineJoin=c.lineCap='round';
  const hx=320+(s.hx||0),hy=172+(s.hy||0)+Math.sin(t*1.5)*2.5,nx=320+(s.hx||0)*.6,ny=290+(s.hy||0)*.86;
  // legs
  for(const d of[-1,1]){const w=s.walk?Math.sin(s.walk+(d>0?Math.PI:0)):0,l=s.walk?Math.max(0,Math.cos(s.walk+(d>0?Math.PI:0)))*22:0,x=320+d*26+w*34;P(c,c=>{c.moveTo(320+d*22,690);c.lineTo(x,808-l);});c.lineWidth=30;c.strokeStyle=ink;c.stroke();c.lineWidth=14;c.strokeStyle=q('#3a3d5c');c.stroke();E(c,x+d*13,812-l,34,13);fs(c,q('#1d1c2c'),8,ink);}
  const arm=(a,d)=>{const x0=nx+d*50,y0=ny+34,x1=320+a[0],y1=a[1],dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||1,b=Math.max(26,150-l*.32),ex=(x0+x1)/2+d*Math.abs(dy)/l*b,ey=(y0+y1)/2+Math.abs(dx)/l*b*.7;
    P(c,c=>{c.moveTo(x0,y0);c.quadraticCurveTo(ex,ey,x1,y1);});c.lineWidth=50;c.strokeStyle=ink;c.stroke();c.lineWidth=28;c.strokeStyle=q('#343a62');c.stroke();
    const g=a[2]??Math.PI/2;c.save();c.translate(x1,y1);c.rotate(g-Math.PI/2);
    for(const[i,f]of[-.62,-.2,.2,.62].entries()){const L=i===0||i===3?50:62;P(c,c=>{c.moveTo(f*24,8);c.quadraticCurveTo(f*44,30,f*(a[3]?20:52),L);});c.lineWidth=25;c.strokeStyle=ink;c.stroke();}
    E(c,0,2,29,27);fs(c,q('#e9e4da'),10,ink);
    for(const[i,f]of[-.62,-.2,.2,.62].entries()){const L=i===0||i===3?50:62;P(c,c=>{c.moveTo(f*24,8);c.quadraticCurveTo(f*44,30,f*(a[3]?20:52),L);});c.lineWidth=11;c.strokeStyle=q('#e9e4da');c.stroke();}
    c.restore();};
  const aL=s.aL||[-96,600],aR=s.aR||[96,600];
  if(s.back)arm(s.back==='L'?aL:aR,s.back==='L'?-1:1);
  // long coat, from the bent shoulders to the hem
  const co=c=>{c.moveTo(nx-46,ny-6);c.bezierCurveTo(nx-86,ny+10,nx-66,ny+120,274,560);c.quadraticCurveTo(252,670,232,742);c.quadraticCurveTo(320,770,408,742);c.quadraticCurveTo(388,670,366,560);c.bezierCurveTo(nx+66,ny+120,nx+86,ny+10,nx+46,ny-6);c.quadraticCurveTo(nx,ny-24,nx-46,ny-6);c.closePath();};
  P(c,co);fs(c,q('#343a62'),15,ink);c.save();P(c,co);c.clip();c.fillStyle=q('#272b4c');P(c,c=>{c.moveTo(nx+16,ny-20);c.bezierCurveTo(nx+30,ny+160,330,560,346,780);c.lineTo(470,780);c.lineTo(470,ny);c.closePath();});c.fill();
  if(k<.95){c.lineWidth=7;c.strokeStyle=ink;P(c,c=>{c.moveTo(nx+4,ny+30);c.bezierCurveTo(nx+8,ny+170,322,560,324,770);});c.stroke();for(let i=0;i<4;i++){const u=i/4,y=ny+90+(560-ny)*u,x=nx+4+(318-nx)*u;E(c,x-16,y,8,8);c.fillStyle=q('#e8b84a');c.fill();}}c.restore();
  // collar and neck
  P(c,c=>{c.moveTo(nx-20,ny+4);c.quadraticCurveTo((nx+hx)/2-16,(ny+hy)/2+20,hx-16,hy+50);c.lineTo(hx+16,hy+50);c.quadraticCurveTo((nx+hx)/2+16,(ny+hy)/2+20,nx+20,ny+4);c.closePath();});fs(c,q('#c9c6d4'),11,ink);
  P(c,c=>{c.moveTo(nx-54,ny-2);c.lineTo(nx-34,ny-46);c.lineTo(nx,ny+22);c.lineTo(nx+34,ny-46);c.lineTo(nx+54,ny-2);c.lineTo(nx+4,ny+54);c.closePath();});fs(c,q('#454c7c'),11,ink);
  // head
  c.save();c.translate(hx,hy);c.rotate(s.tilt||0);
  const he=c=>{c.moveTo(-62,-50);c.bezierCurveTo(-76,20,-50,92,0,98);c.bezierCurveTo(50,92,76,20,62,-50);c.closePath();};P(c,he);fs(c,q('#e6e3ec'),13,ink);
  c.save();P(c,he);c.clip();if(k<1){const g=c.createLinearGradient(0,-60,0,70);g.addColorStop(0,`rgba(38,34,78,${.8*(1-k)})`);g.addColorStop(1,'rgba(38,34,78,0)');c.fillStyle=g;c.fillRect(-90,-70,180,180);c.fillStyle=`rgba(120,112,150,${.4*(1-k)})`;for(const d of[-1,1]){E(c,d*46,44,13,30,d*.3);c.fill();}}c.restore();
  const lx=(s.lx||0)*9,ly=(s.ly||0)*8,e=s.eyes||'dot',bl=((t+.7)%4.3)<.1&&!s.fijo;
  for(const d of[-1,1]){const x=d*28,y=-6,R=e==='big'?27:e==='wide'?23:18;
    if(k>.5){if(s.glow===0)continue;c.globalAlpha=s.glow??1;E(c,x,y,24,25);c.fillStyle='rgba(235,240,255,.22)';c.fill();E(c,x,y,13,bl?2:14);c.fillStyle='#eef2ff';c.fill();E(c,x+lx*.6,y+ly*.6,4,5);c.fillStyle=D;if(!bl)c.fill();c.globalAlpha=1;continue;}
    E(c,x,y,R+8,R+9);c.fillStyle='rgba(44,36,84,.62)';c.fill();
    if(e==='shut'||bl){P(c,c=>{c.arc(x,y-6,16,.4,2.74);});c.lineWidth=8;c.strokeStyle=INK;c.stroke();}
    else{E(c,x,y,R,R+1);fs(c,'#fffef4',7);E(c,x+lx,y+ly,e==='big'?5:6,e==='big'?5:6);c.fillStyle=INK;c.fill();}}
  if(k<=.5){const m=s.mouth||'line';c.strokeStyle=INK;c.lineWidth=7;
    if(m==='smile'){P(c,c=>{c.moveTo(-46,42);c.quadraticCurveTo(0,94,46,42);c.quadraticCurveTo(0,62,-46,42);c.closePath();});fs(c,'#fffdf0',8);c.lineWidth=4;for(const x of[-26,-13,0,13,26])P(c,c=>{c.moveTo(x,50);c.lineTo(x,74-Math.abs(x)*.3);}),c.stroke();}
    else if(m==='o'){E(c,0,60,15,19);fs(c,'#3a0f2c',8);}
    else if(m==='talk'){E(c,0,58,24,4+11*[.3,.9,.5,1,.35,.7][Math.floor(t*10)%6]);fs(c,'#3a0f2c',8);}
    else{P(c,c=>{c.moveTo(-26,58);c.quadraticCurveTo(0,54,26,59);});c.stroke();}
    if(s.sweat)for(const[x,y,p]of[[78,-20,0],[-82,0,.5]]){const u=(t*1.3+p)%1;c.save();c.translate(x,y+u*50);c.globalAlpha=1-u*u;P(c,c=>{c.moveTo(0,-20);c.bezierCurveTo(16,2,12,16,0,16);c.bezierCurveTo(-12,16,-16,2,0,-20);});fs(c,'#7fd0ff',6);c.restore();}}
  if(s.hat!==0){c.translate(0,-44);c.scale(1.02,.86);sombreroAlto(c,q,ink);}
  c.restore();
  if(s.back!=='L')arm(aL,-1);if(s.back!=='R')arm(aR,1);
  if(s.libro){const[x,y]=[320+aL[0],aL[1]+30];c.save();c.translate(x,y);c.rotate(-.12);P(c,c=>{c.roundRect(-62,-46,124,84,7);});fs(c,q('#4d1f38'),10,ink);P(c,c=>{c.roundRect(-54,-58,108,80,5);});fs(c,q('#fbeec8'),8,ink);c.restore();}
  c.restore();}
