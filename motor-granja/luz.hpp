// Episodio LUZ: la bola de luz, el campanario de mamá (collar + campana), montones de heno y la boca del señuelo.
#pragma once
#include "granja.hpp"
// bola de luz: on 0..1. Poner antes de dibujar; halo() al final.
inline void bola(Stage&S,V p,float r,float on,float fuerza=1,float alcance=2.2f){V c=mix(V(1.9f,1.25f,.55f),V(2.2f,2.0f,1.5f),.35f);FOCO={p,V(2.6f,1.75f,.85f)*(fuerza*on),alcance,on>.01f};bool k=S.cast;S.cast=false;S.oval(p,V(r),on>.02f?c*(.25f+.75f*on):V(.05f,.05f,.06f),on>.02f?GLOW:SKIN,{},36);S.cast=k;}
inline void halo(Stage&S,V p,float r,float on,float k=1){if(on<.01f)return;V q=S.eye.scan(p);if(q.z<.1f)return;float R=r*S.eye.f/q.z;V c=V(1.0f,.66f,.30f)*(on*k);int x0=max(0.f,q.x-R*9),x1=min(S.w-1.f,q.x+R*9),y0=max(0.f,q.y-R*9),y1=min(S.h-1.f,q.y+R*9);
 for(int y=y0;y<=y1;++y)for(int x=x0;x<=x1;++x){float d=len(x-q.x,y-q.y)/R;if(d>9)continue;float a=.42f*expf(-sq(max(0.f,d-.9f))*.9f)+.20f*expf(-d*.62f)*ss(9,5,d);S.image.px[x+y*S.w]+=c*a;}}
// campana de bronce colgando de p (arriba), balanceada
inline void campana(Stage&S,V p,float s,float an,float an2=0){Axes A=Axes{}.turn(Z,an).turn(X,an2);V br=col(0xc08a3a);
 S.mesh(28,16,[&](float u,float v){float a=u*TAU,y=-v*.24f,r=(.045f+.075f*ss(0,.25f,v)+.022f*sq(v))*(v<.03f?0:1);return Point{p+A(V(r*1.15f*cos(a),y,r*.85f*sin(a)))*s,br*(v>.9f?1.3f:.95f),V(a,v,0),SKIN};});
 S.oval(p+A(V(.02f*sin(an*3),-.255f,0))*s,V(.032f*s),col(0x4a3520),SKIN,A,12);S.pipe(10,6,[&](float u){float a=PI*u;return Point{p+A(V(.035f*cos(a),.035f*sin(a),0))*s,br*.7f,V(.010f*s,0,0),SKIN};});}
// collar de cuero en el cuello de una Vaca ya dibujada (Cu = hueso del cuello)
inline void collar(Stage&S,const Vaca&v,float an,bool conCampana,float an2=0){V c(0,1.66f,.60f),ad=unit(V(0,.56f,.44f)),fr=unit(V(0,-.62f,.79f));float sc=length(v.Cu.A.x);auto R=[&](float a){return v.Cu(c+X*(.305f*cos(a))+fr*(.325f*sin(a)));};V w=v.Cu.A(ad);
 S.mesh(48,6,[&](float u,float q){V p=R(u*TAU);return Point{p+w*((q-.5f)*.10f)+unit(p-v.Cu(c))*(.022f*sc*sin(PI*q)),col(0x8c2f22)*(.85f+.3f*sin(PI*q)),V(u*9,q,0),SKIN};});
 if(conCampana)campana(S,v.Cu(c+fr*.375f)-Y*(.02f*sc),1.15f*sc,an,an2);
 else S.oval(v.Cu(c+fr*.365f),V(.030f,.045f,.02f)*sc,col(0xb08a4a),SKIN,{},12);}
inline void heno(Stage&S,V c,float r,int pass,unsigned seed){c.y=suelo(c.x,c.z)-.03f;auto P=[&](float a,float b){float q=cos(b),y=sin(b);return c+V(r*q*cos(a)*(1+.1f*noise(a*2+seed,b*3)),r*.72f*y*(1+.12f*noise(a*3,seed*1.f)),r*.9f*q*sin(a));};
 if(!pass){S.mesh(40,16,[&](float u,float v){return Point{P(u*TAU,v*PI/2),col(0xb98a34)*.7f,V(u*20,v*9,0),SKIN};});return;}
 for(int i=0;i<4200;++i){RNG R{seed*977u+i*7u};float a=R.r()*TAU,b=asinf(R.r());V p=P(a,b),n=unit(p-c+Y*.05f);V d=unit(R.v()+n*.55f);V k=col(0xe6bc58)*(.55f+.65f*R.r());S.hair(p,p+d*(r*R.span(.14f,.34f)),.006f,light(unit(n+R.v()*.4f),unit(S.eye.p-p),k,S.shade(p,.03f),.8f)+foco(p,n,k),1,true);}}
// LA BOCA. ab 0..1 abierta. o = centro del labio de abajo (suelo). Mira hacia +Z. Media anchura 5.2, alto 6.2
struct Boca{V o;float ab=1,tie=0;float W=5.2f;
 V lab(bool up,float th,float a)const{float s=pow(max(0.f,sin(th)),.62f),x=W*cos(th);float y=up?1.5f+.75f*a+.10f+4.3f*a*s:1.5f+.75f*a-(1.15f+.75f*a)*s+.10f;return o+V(x+tie*.06f*sin(th*7),y,.55f*s*(up?.9f:1.15f));}
 static V fade(V c,V p){return c;}
 V fuera(bool up,float th,float v)const{V C=o+V(0,1.9f+1.5f*ab,-.5f),l=lab(up,th,ab);float s=1+.62f*sin(min(1.f,v*1.15f)*PI*.5f);V d=l-C;return C+V(d.x*s*(1-.18f*v),d.y*(1+(up?.75f:.35f)*sin(v*PI*.5f)),d.z-.2f-7.0f*(1-cos(v*PI*.5f)));}
 void draw(Stage&S,float t)const{float a=ab;V C=o+V(0,1.9f+1.5f*a,-.5f);V piel=col(0x3c3a4c),carne=col(0x6e1c26);
  for(int up=0;up<2;++up){
   // piel por fuera
   S.mesh(90,34,[&](float u,float v){float th=PI*u;V l=lab(up,th,a);float s=1+.62f*sin(min(1.f,v*1.15f)*PI*.5f);V d=l-C;V p=C+V(d.x*s*(1-.18f*v),d.y*(1+(up?.75f:.35f)*sin(v*PI*.5f)),d.z-.2f-7.0f*(1-cos(v*PI*.5f)));float n=noise3(p*1.6f)+.5f*noise3(p*4);p+=unit(d+V(0,0,.3f))*(.13f*n*ss(0,.15f,v));return Point{p,piel*(.75f+.45f*n)+carne*(.5f*ss(.10f,0,v)),p,SKIN};});
   // por dentro: paladar y suelo de la boca
   S.mesh(70,26,[&](float u,float v){float th=PI*u;V l=lab(up,th,a);V d=l-C;float s=1-.25f*v-.75f*cube(v);V p=C+V(d.x*s,d.y*s,d.z-7.5f*v);p.y+=.09f*sin(v*40)*up*(1-v);return Point{p,mix(carne,col(0x1c0408),ss(.15f,.9f,v)),V(u,v,0),up?SKIN:SKIN};});
   S.pipe(64,12,[&](float u){float th=PI*u;V p=lab(up,th,a);return Point{p,carne*(1.0f+.3f*noise(u*40,up*9)),V(.17f+.06f*sin(th)+.03f*noise(u*25,up*5),0,0),SKIN};});
   // dientes
   int N=up?25:22;for(int i=0;i<N;++i){RNG R{unsigned(70+up*40+i)};float u=(i+.5f+.3f*R.s())/N,th=PI*mix(.06f,.94f,u);V b=lab(up,th,a)+V(0,0,-.10f-.22f*R.r());float L=(up?1.25f:1.0f)*R.span(.40f,1.65f)*(.35f+.75f*sin(th))*(.45f+.55f*min(1.f,a*1.6f));if(!up&&abs(u-.5f)<.17f)L*=.45f;V dn=up?-Y:Y;V e=b+dn*L+V(R.s()*.16f-.10f*cos(th),0,.12f-.35f*R.r()),m=mix(b,e,.5f)+V(0,0,.22f*L);
    S.pipe(12,9,[&](float q){return Point{bez(b,m,m,e,q),mix(col(0xa08a5c),col(0xf0e8cc),ss(0,.5f,q)),V((.15f+.05f*R.r()*0)*(1.03f-q)*(.75f+.4f*L),0,0),SKIN};});}}
  S.oval(o+V(0,.42f+.3f*a,-2.6f),V(2.9f,.38f,2.9f),col(0x7e2832),SKIN,{},36);
 }
 void ojos(Stage&S,V mira,float open)const{for(float d:{-1.f,1.f}){V e=fuera(1,PI*(.5f-d*.19f),.30f)+V(0,.28f,.15f);S.oval(e-V(0,0,.25f),V(.82f,.80f,.7f),col(0x3c3a4c)*.8f,LEAF,{},24);eye(S,e+V(0,0,.1f),.56f,Axes{},d,mira,open,-1.25f,col(0x34323f),col(0xe8e090),.13f,true,1.3f,0);}}
 V frente()const{return fuera(1,PI*.5f,.42f)-V(0,.15f,0);}
 // tallo: de la frente a la bola
 void tallo(Stage&S,V fin,V tiron=0)const{V a=frente();V b=a+V(0,2.6f,2.2f),c=fin+V(0,3.0f,.5f)+tiron;S.pipe(60,8,[&](float u){return Point{bez(a,b,c,fin,u),mix(col(0x4a4658),col(0x8a7a70),u),V(mix(.16f,.022f,pow(u,.45f)),0,0),SKIN};});}
};
