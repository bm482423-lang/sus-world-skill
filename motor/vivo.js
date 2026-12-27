// ---------- lively motion (joined into main.js by build.py). OPT.mov and OPT.fx switch motion and light.
// When a pose jumps, the arms, gaze and tilt swing to the new one, the body squashes and the eyes blink.
// Each frame replays the last 0.6 s without drawing, so frames can still be rendered alone and in any order.
let DRY=0,HIST={},FX=null;const OPT=window.OPT={mov:1,fx:1};
const MOV=[['lx',.25],['ly',.25],['tilt',.05],['lean',.08],['hy',8]];
function past(t){HIST={};let a=0;for(const s of SH)if(s.t<=t&&(s.cut||s.whip))a=s.t;a=Math.max(0,a,t-.6);DRY=1;for(let k=Math.floor((t-a)*FPS+1e-6);k>0;k--){NOW=t-k/FPS;acts(NOW);}DRY=0;NOW=t;}
function alive(key,p){if(p.fijo)return;const now={t:NOW,p:{...p}};let h=[...(HIST[key]||[]),now];for(let i=h.length-1;i>0;i--)if(h[i].t-h[i-1].t>1.5/FPS){h=h.slice(i);break;}if(h.length<2)return;
  const get=q=>[...MOV.map(m=>q[m[0]]||0),...(q.aL||[-112,585]).slice(0,2),...(q.aR||[112,585]).slice(0,2)],n=MOV.length,lim=i=>i<n?MOV[i][1]:45;
  let g=get(h[0].p);const x=g.map(()=>0),v=g.map(()=>0),K=620,D=27,S=4,dt=1/FPS/S;let chg=-9;
  for(let i=1;i<h.length;i++){const q=get(h[i].p);
    for(let k=0;k<x.length;k++){const arm=k<n?0:n+((k-n)>>1)*2;const jump=arm?Math.hypot(q[arm]-g[arm],q[arm+1]-g[arm+1])>45:Math.abs(q[k]-g[k])>lim(k);if(jump)x[k]-=q[k]-g[k];
      for(let j=0;j<S;j++){v[k]+=(-x[k]*K-v[k]*D)*dt;x[k]+=v[k]*dt;}}
    g=q;const A=h[i-1].p,B=h[i].p;if(A.eyes!==B.eyes||(A.mouth!==B.mouth&&A.mouth!=='talk'&&B.mouth!=='talk'))chg=h[i].t;}
  MOV.forEach(([k],i)=>{if(Math.abs(x[i])>1e-3)p[k]=(p[k]||0)+x[i];});
  const arm=(a,d,i)=>{if(Math.hypot(x[i],x[i+1])<.5)return a;const b=[...(a||[d*112,585])];b[0]=Math.round((b[0]+x[i])*2)/2;b[1]=Math.round((b[1]+x[i+1])*2)/2;return b;};p.aL=arm(p.aL,-1,n);p.aR=arm(p.aR,1,n+2);
  const u=NOW-chg;if(u>=0&&u<.5){p.sq=(p.sq||0)+.11*Math.exp(-u*7)*Math.cos(u*21);if(u<1.5/FPS)p.eyes='line';}}
// Use instead of R.render(scene,cam) when the picture goes to the video.
function paint(c){if(!OPT.fx)return R.render(scene,cam);FX??=makeFx(R,scene,cam,W,H);FX.render(Math.max(2.5,Math.hypot(c.p.x-c.l.x,c.p.z-c.l.z)));}
