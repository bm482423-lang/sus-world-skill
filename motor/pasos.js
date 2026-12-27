// Transitions between shots, from gl-transitions (pasos.json). In story.js: {t:12.4,cut:1,tr:'PaperTear',td:.7,p:...}
import * as T from 'three';
import {FullScreenQuad} from 'three/examples/jsm/postprocessing/Pass.js';
import LIST from './pasos.json';
export function makePasos(R,W,H){
  const quad=new FullScreenQuad(),mats=new Map(),tex=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return new T.CanvasTexture(c);},A=tex(),B=tex();
  const load=(t,src)=>{t.image.getContext('2d').drawImage(src,0,0);t.needsUpdate=true;};
  const make=name=>{const d=LIST.find(x=>x.name===name);if(!d)throw new Error('no transition '+name+': '+LIST.map(x=>x.name).join(' '));
    const u={progress:{value:0},ratio:{value:W/H},A:{value:A},B:{value:B}};for(const[n,p]of Object.entries(d.params)){const v=p.default;u[n]={value:Array.isArray(v)?new T['Vector'+v.length](...v):v};}
    return new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 _u;void main(){_u=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader:`varying vec2 _u;uniform float progress,ratio;uniform sampler2D A,B;vec4 getFromColor(vec2 p){return texture2D(A,p);}vec4 getToColor(vec2 p){return texture2D(B,p);}\n${d.glsl}\nvoid main(){gl_FragColor=transition(_u);}`});};
  // from, to: canvases; k 0..1. The result is left in the renderer's canvas.
  return(name,k,from,to)=>{if(!mats.has(name))mats.set(name,make(name));load(A,from);load(B,to);const m=mats.get(name);m.uniforms.progress.value=k;quad.material=m;R.setRenderTarget(null);quad.render(R);};}
