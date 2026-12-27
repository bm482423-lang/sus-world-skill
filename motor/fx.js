// Light: contact shadow (N8AO, CC0), soft far background and richer colour, on top of the normal render.
// The normal picture is copied from the canvas, so glows and transparencies look exactly as without it.
import * as T from 'three';
import {N8AOPass} from 'n8ao';
import {FullScreenQuad} from 'three/examples/jsm/postprocessing/Pass.js';
export function makeFx(R,scene,cam,W,H,o={}){
  const ao=new N8AOPass(scene,cam,W,H),q=ao.configuration;ao.setQualityMode('Medium');
  Object.assign(q,{aoRadius:o.radius??.7,distanceFalloff:.6,intensity:o.shadow??3,color:new T.Color('#3a1f4a'),gammaCorrection:false,halfRes:false,transparencyAware:true,renderMode:1});
  const aoT=new T.WebGLRenderTarget(W,H),pic=new T.FramebufferTexture(W,H);
  const m=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{tC:{value:pic},tA:{value:aoT.texture},tD:{value:null},n:{value:.1},f:{value:90},foc:{value:5},px:{value:new T.Vector2(1/W,1/H)},blur:{value:o.blur??6}},
  vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`uniform sampler2D tC,tA,tD;uniform float n,f,foc,blur;uniform vec2 px;varying vec2 u;
  float dz(vec2 p){float d=texture2D(tD,p).x;return n*f/(f-d*(f-n));}
  float coc(float z){return clamp((z-foc-7.)/16.,0.,1.);} // sharp up to 7 units behind the character
  vec3 pix(vec2 p){return texture2D(tC,p).rgb*pow(texture2D(tA,p).rgb,vec3(.4545));}
  void main(){float k=coc(dz(u))*blur;vec3 s=pix(u);float w=1.;
   if(k>.4){for(int i=1;i<22;i++){float a=float(i)*2.39996,r=sqrt(float(i)/21.)*k;vec2 p=u+vec2(cos(a),sin(a))*r*px;float q=step(.08,coc(dz(p)));s+=pix(p)*q;w+=q;}s/=w;}
   float l=dot(s,vec3(.2126,.7152,.0722));s=mix(vec3(l),s,1.07);
   s*=mix(vec3(.98,.98,1.03),vec3(1.02,1.01,.985),smoothstep(.15,.7,l));
   vec2 v=u-.5;s*=1.-.08*smoothstep(.35,.8,length(v*vec2(.8,1.)));
   gl_FragColor=vec4(s,1.);}`});
  const quad=new FullScreenQuad(m);
  return{render(foc){R.setRenderTarget(null);R.render(scene,cam);R.copyFramebufferToTexture(pic);
    ao.render(R,aoT,null,0,false);m.uniforms.tD.value=ao.beautyRenderTarget.depthTexture;m.uniforms.n.value=cam.near;m.uniforms.f.value=cam.far;m.uniforms.foc.value=foc;
    R.setRenderTarget(null);quad.render(R);}};}
