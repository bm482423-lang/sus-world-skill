// The soup monster, 2D like the other characters. Canvas CW x CH, feet at the bottom, eyes at (320 -+ 72, 330).
// s: sil (0..1 dark shape with glowing eyes), glow, eyes open|happy|shut|half, mouth flat|talk|grin|o, lx, ly, bob
import {CW,CH,INK} from './chars.js';
const P=(c,f)=>{c.beginPath();f(c);},E=(c,x,y,a,b,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,7);};
const fs=(c,f,w,st=INK)=>{if(f){c.fillStyle=f;c.fill();}if(w){c.lineWidth=w;c.strokeStyle=st;c.stroke();}};
const mix=(a,b,k)=>{const h=q=>[1,3,5].map(i=>parseInt(q.slice(i,i+2),16)),A=h(a),B=h(b);return`rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join()})`;};
export function drawMonst(c,s,t){
  const k=s.sil||0,D='#15103a',q=a=>mix(a,D,k),ink=mix(INK,'#0b0826',k);c.clearRect(0,0,CW,CH);c.save();c.translate(0,s.bob||0);c.lineJoin=c.lineCap='round';
  for(const d of[-1,1]){P(c,c=>{c.moveTo(320+d*120,190);c.bezierCurveTo(320+d*150,120,320+d*205,96,320+d*232,44);c.bezierCurveTo(320+d*262,120,320+d*250,190,320+d*196,236);c.closePath();});fs(c,q('#ffe9b8'),15,ink);}
  // shaggy body
  P(c,c=>{const n=34;for(let i=0;i<=n;i++){const a=-Math.PI*1.5+i/n*Math.PI*2,f=y=>y>0?1.35:1,r=i%2?1:.92+.02*Math.sin(t*3+i),x=320+Math.cos(a)*272*r*(Math.sin(a)>0?1.04:1),y=430+Math.sin(a)*285*r*f(Math.sin(a));
    i?c.quadraticCurveTo(x+Math.cos(a)*10,y-14,x,y):c.moveTo(x,y);}c.closePath();});fs(c,q('#7557cc'),17,ink);
  E(c,320,690,170,190);c.fillStyle=q('#a790ef');c.fill();
  if(k<.9){c.globalAlpha=1-k;c.strokeStyle='#5a3fae';c.lineWidth=9;for(const[x,y]of[[120,420],[150,520],[500,440],[486,540],[200,215],[430,205],[318,180]]){P(c,c=>{c.moveTo(x-16,y);c.lineTo(x,y+22);c.lineTo(x+16,y);});c.stroke();}
    for(const d of[-1,1]){E(c,320+d*168,430,36,22);c.fillStyle='rgba(255,130,170,.75)';c.fill();}c.globalAlpha=1;}
  const lx=(s.lx||0)*20,ly=(s.ly||0)*18,bl=((t+1.3)%3.1)<.11&&!s.fijo;
  for(const d of[-1,1]){const x=320+d*74,y=330,e=bl?'shut':s.eyes||'open';
    if(k>.5){if(s.glow===0)continue;const g=s.glow??1;c.globalAlpha=g;if(!bl){E(c,x,y,56,60);c.fillStyle='rgba(255,214,90,.28)';c.fill();E(c,x,y,40,44*(e==='half'?.5:1));c.fillStyle='#ffe27a';c.fill();E(c,x+lx,y+ly,12,24*(e==='half'?.5:1));c.fillStyle='#15103a';c.fill();}c.globalAlpha=1;continue;}
    if(e==='happy'||e==='shut'){P(c,c=>{e==='happy'?c.arc(x,y+22,44,Math.PI*1.12,Math.PI*1.88):c.arc(x,y-10,42,Math.PI*.14,Math.PI*.86);});c.lineWidth=16;c.strokeStyle=INK;c.stroke();}
    else{E(c,x,y,62,66);fs(c,'#fffdf2',14);E(c,x+lx,y+ly,27,31);c.fillStyle='#e8a21a';c.fill();E(c,x+lx,y+ly,16,20);c.fillStyle=INK;c.fill();E(c,x+lx-8,y+ly-10,8,9);c.fillStyle='#fff';c.fill();
      if(e==='half'){c.save();E(c,x,y,62,66);c.clip();c.fillStyle='#6246b8';c.fillRect(x-80,y-80,160,66);c.lineWidth=13;c.strokeStyle=INK;P(c,c=>{c.moveTo(x-70,y-14);c.lineTo(x+70,y-14);});c.stroke();c.restore();}}
    if(s.brow){P(c,c=>{c.moveTo(x-d*50,y-(s.brow==='sad'?112:80));c.quadraticCurveTo(x,y-104,x+d*50,y-(s.brow==='sad'?74:96));});c.lineWidth=20;c.strokeStyle='#4b3499';c.stroke();}}
  if(k<=.5){const m=s.mouth||'flat';c.save();c.translate(320,470);
    if(m==='talk'){const o=[.3,.9,.5,1,.35,.7][Math.floor(t*11)%6];E(c,0,10,86,14+44*o);fs(c,'#3a0f2c',14);c.save();c.clip();c.fillStyle='#ff7a94';E(c,0,24+44*o,56,26);c.fill();c.fillStyle='#fff8e2';for(const d of[-1,1])P(c,c=>{c.moveTo(d*62,60);c.lineTo(d*44,14);c.lineTo(d*24,66);}),c.fill();c.restore();}
    else if(m==='grin'){P(c,c=>{c.moveTo(-110,-20);c.quadraticCurveTo(0,20,110,-20);c.bezierCurveTo(92,76,40,86,0,86);c.bezierCurveTo(-40,86,-92,76,-110,-20);});fs(c,'#3a0f2c',14);c.save();c.clip();c.fillStyle='#ff7a94';E(c,0,84,58,34);c.fill();c.fillStyle='#fff8e2';for(const d of[-1,1])P(c,c=>{c.moveTo(d*70,-16);c.lineTo(d*54,34);c.lineTo(d*32,-4);}),c.fill();c.restore();}
    else if(m==='o'){E(c,0,14,38,44);fs(c,'#3a0f2c',14);}
    else{P(c,c=>{m==='smile'?c.arc(0,-40,70,.6,Math.PI-.6):(c.moveTo(-60,6),c.quadraticCurveTo(0,-6,60,6));});c.lineWidth=15;c.strokeStyle=INK;c.stroke();for(const d of[-1,1])P(c,c=>{c.moveTo(d*46,8);c.lineTo(d*36,-28);c.lineTo(d*22,6);}),fs(c,'#fff8e2',9);}
    c.restore();}
  c.restore();}
