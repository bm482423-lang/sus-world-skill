// La granja: cielo, prado, granero, valla y roble. Todo barato: ruido y cajas.
#pragma once
#include "animales.hpp"
inline Mood TARDE{unit(V(-.75f,.52f,.62f)),V(1.55f,1.08f,.66f),V(.30f,.36f,.50f),V(.14f,.17f,.05f),unit(V(-.6f,.5f,-.7f)),V(1.5f,.85f,.42f),V(.80f,.62f,.52f),.010f,0};
inline Mood NOCHE{unit(V(.55f,.75f,.45f)),V(.36f,.50f,.74f),V(.075f,.11f,.19f),V(.02f,.035f,.04f),unit(V(.35f,.55f,-.8f)),V(.55f,.85f,1.2f),V(.060f,.105f,.155f),.085f,1};
inline Mood DIA{unit(V(-.55f,.75f,.62f)),V(1.55f,1.32f,1.02f),V(.36f,.44f,.58f),V(.16f,.20f,.07f),unit(V(-.6f,.5f,-.7f)),V(1.2f,.95f,.6f),V(.72f,.76f,.80f),.006f,0};
inline Mood PARED{unit(V(-.24f,-.23f,1)),V(1.45f,1.02f,.62f),V(.085f,.10f,.17f),V(.10f,.06f,.03f),unit(V(.5f,.6f,-.5f)),V(.45f,.55f,.85f),V(.06f,.08f,.12f),0,1};
inline bool HAYLUNA=true;
const V LUNA=unit(V(.12f,.36f,-1));
inline float suelo(float x,float z){float d=ss(5,30,sqrt(x*x+z*z));return 1.7f*d*noise(x*.055f+9,z*.055f+3)+.8f*d+.03f*noise(x*.7f,z*.7f)-.0f;}
inline V cielo(V d){float az=atan2f(d.x,-d.z),y=d.y;
 V a=mix(mix(V(1.05f,.60f,.36f),V(.62f,.50f,.62f),ss(.0f,.16f,y)),V(.16f,.27f,.62f),ss(.10f,.62f,y));float c=ss(.05f,.42f,fbm(az*2.4f+3,y*7.5f+1,4))*ss(.03f,.12f,y)*ss(.75f,.35f,y);a=mix(a,V(1.15f,.72f,.50f),c*.75f);
 V n=mix(V(.055f,.10f,.15f),V(.006f,.013f,.034f),ss(0,.6f,y));float m=dot(d,LUNA);float cl=fbm(az*2+7,y*6,4);if(HAYLUNA)n+=V(.20f,.30f,.38f)*(expf((m-1)*22)*(.7f+.4f*cl));if(HAYLUNA)n+=V(1.25f,1.3f,1.15f)*ss(.99890f,.99900f,m)*(.8f+.35f*fbm(d.x*30,d.y*30,3));
 {float s=noise(az*260,y*290);n+=V(.7f)*ss(.90f,.97f,s)*ss(.1f,.3f,y);}n=mix(n,V(.035f,.06f,.085f),ss(.0f,.4f,cl)*.5f*ss(.999f,.9f,m));
 for(int i=0;i<3;++i){float h=.085f-.026f*i+.030f*noise(az*(2.2f+i)+i*9.f,3)+.006f*noise(az*60,i)*(i==0);if(y<h){a=mix(V(.46f,.42f,.36f),V(.17f,.21f,.07f),i*.4f+.1f);n=mix(V(.030f,.052f,.072f),V(.010f,.020f,.026f),i*.4f);}}
 return mix(a,n,M.night);}
inline void caja(Stage&S,V c,V h,V k,Axes A={},int tag=WOOD){auto P=[&](float x,float y,float z){V q(x*h.x,y*h.y,z*h.z);return Point{c+A(q),k,q+c,tag};};
 S.face(P(-1,-1,1),P(1,-1,1),P(1,1,1),P(-1,1,1));S.face(P(1,-1,-1),P(-1,-1,-1),P(-1,1,-1),P(1,1,-1));S.face(P(1,-1,1),P(1,-1,-1),P(1,1,-1),P(1,1,1));S.face(P(-1,-1,-1),P(-1,-1,1),P(-1,1,1),P(-1,1,-1));S.face(P(-1,1,1),P(1,1,1),P(1,1,-1),P(-1,1,-1));}
struct Granja{
 V barn=V(-5.4f,0,-11);float giro=.42f;float valla=-3.4f;bool luz=true,arbol=true;
 void solido(Stage&S){
  // suelo, más fino cerca del centro
  S.mesh(170,170,[&](float u,float v){float a=2*u-1,b=2*v-1;float x=a*(6+54*a*a),z=-10+b*(8+44*b*b);return Point{V(x,suelo(x,z),z),V(.1f),V(x,0,z),GROUND};});
  Axes A=Axes{}.turn(Y,giro);V o=barn;o.y=suelo(o.x,o.z)-.1f;auto W=[&](V p){return o+A(p);};V red=col(0x8e2f22),wh=col(0xd8cdb8),rf=col(0x4d4240);
  const float w=2.7f,h=3.2f,d=3.8f;V pf[5]={{-w,0,0},{-w,h,0},{0,h+2.5f,0},{w,h,0},{w,0,0}};V k1(-w*.72f,h+1.5f,0),k2(w*.72f,h+1.5f,0);
  auto P=[&](V p,V c){return Point{W(p),c,p,WOOD};};
  for(float z:{d,-d}){V q=Z*z;S.face(P(pf[0]+q,red),P(pf[4]+q,red),P(pf[3]+q,red),P(pf[1]+q,red));S.face(P(pf[1]+q,red),P(pf[3]+q,red),P(k2+q,red),P(k1+q,red));S.triangle(P(k1+q,red),P(k2+q,red),P(pf[2]+q,red));}
  for(float s:{-1.f,1.f}){S.face(P({s*w,0,d},red),P({s*w,0,-d},red),P({s*w,h,-d},red),P({s*w,h,d},red));V a(s*(w+.25f),h-.2f,0),b(s*w*.74f,h+1.58f,0),c(0,h+2.62f,0);V q=Z*(d+.3f);S.face(P(a+q,rf),P(a-q,rf),P(b-q,rf),P(b+q,rf));S.face(P(b+q,rf),P(b-q,rf),P(c-q,rf),P(c+q,rf));}
  auto bx=[&](V c,V e,V k,int t=WOOD){caja(S,W(c),e,k,A,t);};float f=d+.04f;
  bx({0,1.25f,f},{1.1f,1.25f,.03f},V(.004f));for(float s:{-1.f,1.f}){bx({s*1.15f,1.25f,f},{.08f,1.3f,.07f},wh);bx({s*2.62f,1.6f,f},{.08f,1.6f,.06f},wh);}bx({0,2.56f,f},{1.23f,.08f,.07f},wh);bx({0,h,f},{w,.08f,.06f},wh);
  bx({0,4.1f,f},{.5f,.5f,.03f},luz?V(1.9f,1.0f,.32f)*mix(.5f,1.f,M.night):V(.01f),luz?GLOW:WOOD);bx({0,4.1f,f+.03f},{.04f,.5f,.03f},wh);bx({0,4.1f,f+.03f},{.5f,.04f,.03f},wh);for(float s:{-1.f,1.f}){bx({s*.54f,4.1f,f},{.06f,.6f,.07f},wh);bx({0,4.1f+s*.54f,f},{.6f,.06f,.07f},wh);}
  for(int i=-9;i<=9;++i){float x=i*1.7f,z=valla-.02f*x*x*.3f;float y=suelo(x,z);Axes B=Axes{}.turn(Z,.06f*sin(i*5.1f));caja(S,V(x,y+.58f,z),{.075f,.68f,.075f},col(0x8c7a66),B);float x2=x+1.7f,z2=valla-.02f*x2*x2*.3f,y2=suelo(x2,z2);
   for(float hh:{.48f,.96f}){V p(x,y+hh,z+.08f),q(x2,y2+hh+.05f*sin(i*3+hh*9),z2+.08f);V c=(p+q)*.5f,dd=q-p;Axes R;R.x=unit(dd);R.z=unit(cross(R.x,Y));R.y=cross(R.z,R.x);caja(S,c,{length(dd)*.52f,.07f,.03f},col(0x9a8872),R);}}
  if(arbol)roble(S,V(6.6f,0,-13),0);
 }
 // pared del granero de cerca (z=-3), para el teatro de sombras. El suelo no proyecta: la luz sale de abajo.
 static constexpr float PZ=-2.95f;
 void pared(Stage&S){S.cast=false;S.mesh(90,90,[&](float u,float v){V p(-9+18*u,0,PZ+v*13);p.y=suelo(p.x,p.z);return Point{p,V(.1f),p,GROUND};});S.cast=true;V red=col(0x7c3026),wh=col(0xa89f90);
  caja(S,{0,3.4f,PZ-.15f},{9,3.7f,.15f},red);caja(S,{0,.12f,PZ+.03f},{9,.14f,.05f},wh);caja(S,{0,5.6f,PZ+.03f},{9,.09f,.05f},wh);for(float x:{-3.3f,3.3f})caja(S,{x,3.f,PZ+.03f},{.09f,3.2f,.05f},wh);}
 static V enPared(V p){V K=M.keyDir;V q=p-K*((p.z-PZ)/K.z);q.z=PZ+.012f;return q;}
 void paca(Stage&S,V c,int pass){V h(.55f,.33f,.36f);if(!pass){caja(S,c+Y*h.y,h,col(0xc79a3c));for(float x:{-.25f,.25f})caja(S,c+V(x,h.y,0),h*V(.03f,1.03f,1.03f),col(0x6a3a22));}
  else for(int i=0;i<7000;++i){RNG R{8000u+i*7u};int f=R.r()*3;V q(R.s(),R.s(),1),n=Z;if(f==1){q=V(R.s(),1,R.s());n=Y;}if(f==2){float sx=R.s()>0?1:-1;q=V(sx,R.s(),R.s());n=X*sx;}V p=c+Y*h.y+q*h;V d=unit(R.v()+n*.5f);S.hair(p,p+d*R.span(.05f,.13f),.0035f,light(unit(n+R.v()*.5f),unit(S.eye.p-p),col(0xe0b850)*(.6f+.6f*R.r()),S.shade(p,.03f),.8f),1,true);}}
 void roble(Stage&S,V o,int pass){o.y=suelo(o.x,o.z)-.1f;RNG R{61};V bark=col(0x5a4636);
  if(!pass)S.pipe(12,12,[&](float u){return Point{o+V(.25f*sin(u*3),2.9f*u,0),bark,V(.62f-.26f*u+.4f*sq(1-min(1.f,u*4)),0,0),WOOD};});
  for(int i=0;i<15;++i){float a=i*2.4f,r=.5f+1.9f*sqrt(i/15.f);V c=o+V(r*cos(a)*1.35f,3.9f+1.2f*R.s()+.9f*(1-r/2.4f),r*sin(a));float q=R.span(.95f,1.4f);V k=mix(col(0x3e5122),col(0x7d8a35),R.r());
   if(!pass){S.pipe(6,7,[&](float u){return Point{mix(o+Y*2.5f,c,u),bark,V(.2f-.12f*u,0,0),WOOD};});S.oval(c,V(q*.92f,q*.72f,q*.9f),k*.55f,LEAF,{},22);}
   else for(int j=0;j<1500;++j){RNG Q{unsigned(i*9000+j)};V n=unit(Q.v());V p=c+n*V(q,q*.8f,q)*Q.span(.88f,1.06f);V E=unit(S.eye.p-p);if(dot(n,E)<-.2f)continue;V e=p+Q.v()*.09f;V l=light(n,E,k*(.6f+.8f*Q.r()),1,.4f+.6f*sat(n.y*.5f+.5f));S.hair(p,e,.035f,l,.9f,true);}}}
 // hierba: celdas fijas en el mundo, para que no "hierva" al mover la cámara
 void hierba(Stage&S,V at,float t,float R0=7){const float cs=.22f;int r=R0/cs,cx=at.x/cs,cz=at.z/cs;
  for(int j=-r;j<=r;++j)for(int i=-r;i<=r;++i){int gx=cx+i,gz=cz+j;V c((gx+.5f)*cs,0,(gz+.5f)*cs);c.y=suelo(c.x,c.z);V s=S.eye.scan(c);if(s.z<.3f||s.x<-90||s.x>S.w+90||s.y>S.h+160)continue;
   float q=length(c-S.eye.p);int n=clip(150/(.25f+q*.32f),7,70);float fat=.0042f*(1+q*.16f);RNG R{hash32(unsigned(gx*7349+gz*91283))};
   for(int k=0;k<n;++k){V p(c.x+cs*.6f*R.s(),0,c.z+cs*.6f*R.s());p.y=suelo(p.x,p.z);float h=R.span(.045f,.11f)*(1+.5f*noise(p.x*.9f,p.z*.9f));V b(R.s()*.05f+.035f*sin(t*1.6f+p.x*1.3f+p.z)+.02f,0,R.s()*.05f);V m=p+Y*h*.55f+b*.4f,e=p+Y*h+b*1.5f;
    V k0=mix(col(0x4c6a1e),col(0xa7ae45),R.r()*.8f+.2f*noise(p.x*.6f,p.z*.6f))*mix(1.f,.55f,M.night);e+=VIENTO*(h*.8f);float sh=S.shade(p+Y*h*.6f,.02f,1.5f);V l=light(unit(Y+R.v()*.5f),unit(S.eye.p-p),k0,sh,.8f,.3f)+foco(p,Y,k0);S.hair(p,m,fat,l*.5f,.95f,true);S.hair(m,e,fat*.65f,l*1.15f,.9f,true);}
   if(R.r()<.055f){V p(c.x,c.y+.17f,c.z);V E=unit(S.eye.p-p);V l=light(Y,E,V(.9f,.88f,.82f),S.shade(p,.02f),1,.2f);Axes B=Axes{}.turn(X,.7f).turn(Y,R.s());for(int k=0;k<11;++k){float a=k*TAU/11;S.hair(p,p+B(V(cos(a),.1f,sin(a)))*.036f,.0075f,l,1,true);}S.hair(p-B.z*.008f,p+B.z*.008f+B.y*.01f,.011f,l*V(1,.62f,.08f),1,true);S.hair(p-Y*.16f,p,.003f,l*V(.2f,.3f,.08f),1,true);}}
 }
};
inline V pinta0(Stage&S,int k,V p,V N,V E,const Film&a){
 if(a.tag==EYE)return paintEye(p,E,a);if(a.tag==GLOW)return a.c;
 float sh=S.shade(p+N*.012f,.02f,1.8f),ao=1-.8f*S.occlusion(k,N,a.tag==GROUND||a.tag==WOOD?.5f:.18f);V c=a.c;
 if(a.tag==GROUND){float n=fbm(p.x*.5f,p.z*.5f,4),f=noise(p.x*9,p.z*5);c=mix(col(0x4a6420),col(0x99a13f),sat(.45f+.6f*n+.15f*f))*.75f;return light(N,E,c*mix(1.f,.55f,M.night),sh,ao,.1f);}
 if(a.tag==WOOD){float pl=frac(a.s.x*3.1f+a.s.z*3.1f);float g=fbm(a.s.x*9+a.s.z*9,a.s.y*1.3f,3);c*=(.85f+.4f*g)*(1-.45f*gauss((pl-.5f)/.04f));return light(N,E,c,sh,ao,.2f);}
 if(a.tag==LEAF)return light(N,E,c,1,ao,.3f);if(a.tag==WET)return c*(M.key*.5f+M.amb)*(.6f+.6f*a.s.y);
 V r=light(N,E,c,sh,ao,a.tag==PELT?1:.4f);if(a.tag==SKIN||a.tag==DARK){V R=reflect(-E,N);r+=(M.key*sh*.35f+M.amb*.2f)*pow(sat(dot(R,M.keyDir)),14.f);r+=c*V(.35f,.08f,.06f)*M.key*.35f*sh;}return r;
}
inline V pinta(Stage&S,int k,V p,V N,V E,const Film&a){V r=pinta0(S,k,p,N,E,a);if(a.tag==GLOW&&FOCO.on&&norm2(p-FOCO.p)<4)return mix(V(1.5f,.62f,.16f),a.c,ss(.05f,.75f,dot(N,E)));if(!FOCO.on||a.tag==GLOW)return r;if(a.tag==EYE){V d=unit(FOCO.p-p);V R=reflect(-E,N);return r+FOCO.c*(.3f*pow(sat(dot(R,d)),90.f))+foco(p,N,V(.02f));}
 V c=a.tag==GROUND?col(0x7a8a3a)*.8f:a.c;V e=foco(p,N,c);if(a.tag==WET||a.tag==SKIN)e+=FOCO.c*(.25f*pow(sat(dot(reflect(-E,N),unit(FOCO.p-p))),18.f)/(1+norm2(FOCO.p-p)/sq(FOCO.r)));return r+e*(1-.6f*S.occlusion(k,N,.25f));}
// Niebla por distancia y altura, después del pelo
inline void niebla(Stage&S,float t){if(M.fogD<=0)return;for(int j=0;j<S.h;++j)for(int i=0;i<S.w;++i){int k=j*S.w+i;if(S.z[k]>9000)continue;float d=S.z[k];if(d<2.5f)continue;V p=S.eye.unproject(i+.5f,j+.5f,d);float w=M.night>.05f?1+.55f*fbm(p.x*.35f+t*.12f,p.z*.3f+p.y*.5f,2):1;float a=1-expf(-(d-2.5f)*M.fogD*w*(.45f+.9f*expf(-max(0.f,p.y)*.55f)));S.image.px[k]=mix(S.image.px[k],M.fog,a);}}
