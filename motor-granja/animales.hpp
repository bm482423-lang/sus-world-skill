// Lucera (la vaca), Pita (gallina de patas larguísimas, amiga) y la oveja del cuello largo (no tan amiga).
#pragma once
#include "criatura.hpp"
const V CREMA=col(0xf0dcc0),NEGRO=col(0x2b211f),ROSA=col(0xe59a92),PEZ=col(0x54423a);
struct Pose{V pos;float yaw=0,walk=0,go=0;float ny=0,np=0;float hy=0,hp=0,hr=0;float earL=0,earR=0,open=1,brow=0,mouth=0,smile=0;V look=V(0,1.5f,9);float breath=0,cuello=0,glow=0,scale=1,hombro=0,roll=0,ala=0;};
inline float star(float x,float y,float r){float a=atan2f(x,y),s=TAU/5;a=abs(a-s*roundf(a/s));float R=length(V(x,y,0));V p(R*sin(a),R*cos(a),0),A(0,r,0),B(r*.46f*sin(s/2),r*.46f*cos(s/2),0);V e=B-A;return (e.x*(p.y-A.y)-e.y*(p.x-A.x))/length(e);}
inline float heart(float x,float y){x=abs(x);y+=.35f;if(x+y>1)return sqrt(sq(x-.25f)+sq(y-.75f))-.3536f;float m=.5f*max(x+y,0.f);return sqrt(min(sq(x)+sq(y-1),sq(x-m)+sq(y-m)))*(x>y?1:-1);}
struct Leg{V hip,knee,foot;};
inline Axes escala(Axes A,float s){A.x=A.x*s;A.y=A.y*s;A.z=A.z*s;return A;}
inline void ik(const Leg&L,V tgt,float dir,float&a,float&b){ // ángulos nuevos respecto a la pose de reposo, plano yz
 auto an=[](V d){return atan2f(d.z,-d.y);};float l1=length(L.knee-L.hip),l2=length(L.foot-L.knee);V d=tgt-L.hip;d.x=0;float D=min(length(d),(l1+l2)*.9995f);
 float base=an(d),k=acosf(clip((l1*l1+D*D-l2*l2)/(2*l1*D),-1,1));float t1=base+dir*k;V kn=L.hip+V(0,-cos(t1),sin(t1))*l1;V u=unit(d)*D+L.hip-kn;a=-(t1-an(L.knee-L.hip));b=-(an(u)-an(L.foot-L.knee));}
inline V step(V f,float ph,float go,float st,float lift){ph=frac(ph);const float du=.64f;float z=ph<du?mix(st/2,-st/2,ph/du):mix(-st/2,st/2,soft((ph-du)/(1-du)));float y=ph<du?0:lift*sin(PI*(ph-du)/(1-du));return f+V(0,y,z)*go;}
template<class F>inline void ear(Stage&S,F place,V out,V in,float len,float wid,float fl,float t,unsigned seed){
 auto e=[&](float a,float b){float f=sin(a),h=cos(a),r=cos(b),y=sin(b);return V(len*(.5f+.5f*y),wid*r*f*(1-.25f*y),.10f*wid*h*r-.55f*wid*sq(r*h)*ss(-.1f,.4f,h));};
 auto ccol=[&](float a,float b){return mix(out,in,ss(.42f,.66f,cos(a)*cos(b)));};
 S.mesh(48,30,[&](float u,float v){float a=u*TAU,b=(v-.5f)*PI;return Point{place(e(a,b)),ccol(a,b)*.85f,V(a,b,0),PELT};});
 for(int i=0;i<9000;++i){RNG R{seed+i*77u};float a=R.r()*TAU,b=asinf(R.s());V q=e(a,b),n=unit(cross(e(a+.01f,b)-e(a-.01f,b),e(a,b+.01f)-e(a,b-.01f)));V p=place(q),N=unit(place(q+n*.01f)-p),G=unit(place(q+V(.01f,.002f*sin(a)*4,0))-p);float k=cos(a)*cos(b);Skin::strand(S,p,N,G,fl*(k>.6f?.45f:1),.0022f,ccol(a,b),0,seed+i,t);}
}
struct Vaca{
 static inline V OSC=NEGRO;V osc=NEGRO;
 Skin body,udder,head;Leg L[4];Blobs HB;
 static float dot2(V p){return norm2(p);}
 static V bodyCol(V p,V){float w=.05f*fbm3(p*7,2);float s=p.x<0?31:0;float n=noise3(p*1.75f+V(3.3f+s,1.7f,.6f))+.25f*noise3(p*4+V(s))+w;
  float x=abs(p.x);float k=ss(.17f,.23f,n)*ss(.60f,.72f,p.y);
  k=max(k,ss(.02f,-.02f,p.y>1.f?.10f-gauss((p.z-.38f)/.28f)*.42f*ss(.9f,1.2f,p.y+w*2):1));           // manta del hombro
  k=max(k,ss(.62f,.72f,p.z+w)*ss(1.38f,1.50f,p.y+w*2));                                             // cuello oscuro
  float hz=(p.z+.92f)/.42f,hy=(p.y-1.20f)/.42f;float near=ss(.75f,.62f,length(V(hz,hy,0)));k*=1-near*ss(.1f,.2f,x);
  k=max(k,ss(.03f,-.03f,heart(hz,hy)+w)*ss(.12f,.2f,x));                                           // corazón en la cadera
  k*=1-ss(.66f,.56f,p.y+w);return mix(CREMA,OSC,k);}
 static V headCol(V p,V){float w=.012f*fbm3(p*18,2);float mz=ss(.50f,.55f,p.z-.55f*max(0.f,p.y+.04f)+w+.34f*ss(-.10f,-.26f,p.y));V c=mix(OSC,CREMA,mz);
  float st=star(p.x,p.y-.235f,.125f)+w*.4f;if(p.z>.05f)c=mix(c,CREMA,ss(.006f,-.006f,st));
  float no=ss(.10f,-.02f,sq(p.x/.245f)+sq((p.y+.125f)/.15f)-1+w*3)*ss(.50f,.58f,p.z);c=mix(c,ROSA*(.92f+.3f*fbm3(p*40,2)),no);return c;}
 static float nose(V p){return ss(.10f,-.02f,sq(p.x/.245f)+sq((p.y+.125f)/.15f)-1)*ss(.50f,.58f,p.z);}
 Vaca(V oscuro=NEGRO){OSC=osc=oscuro;
  Blobs b{ball({0,1.27f,-.82f},{.40f,.42f,.46f},0,.2f),ball({0,1.16f,-.22f},{.47f,.49f,.72f},0,.25f),ball({0,1.23f,.36f},{.37f,.48f,.42f},0,.2f),{{0,1.42f,.42f},{0,1.98f,.86f},.31f,.215f,1,.22f},ball({0,1.02f,.62f},{.20f,.26f,.18f},0,.2f)};
  for(float x:{-1.f,1.f}){b.push_back(ball({x*.235f,1.44f,.38f},{.155f,.23f,.19f},x>0?4:2,.13f));if(x>0)b.push_back(ball({.25f,1.40f,.40f},{.21f,.21f,.23f},4,.12f));}
  for(int i=0;i<4;++i){float x=(i&1)?1:-1;bool fr=i<2;Leg&l=L[i];if(fr)l={{.23f*x,1.05f,.40f},{.23f*x,.64f,.43f},{.23f*x,.10f,.40f}};else l={{.25f*x,1.12f,-.86f},{.25f*x,.68f,-1.02f},{.25f*x,.10f,-.94f}};
   int u=2+i*2;b.push_back({l.hip,l.knee,fr?.21f:.28f,fr?.115f:.125f,u,.14f});b.push_back(ball(l.knee,V(fr?.118f:.12f),u+1,.08f));b.push_back({l.knee,l.foot+Y*.08f,.098f,.082f,u+1,.06f});b.push_back(ball(l.foot+Y*.06f,{.105f,.085f,.108f},u+1,.06f));}
  body.build(b,.03f,bodyCol,[](V p,V n){float leg=ss(.85f,.6f,p.y);return Hair{unit(V(0,-.4f-1.5f*leg,-1+leg)+n*.01f),.026f+.012f*ss(.3f,.15f,p.y)*ss(.05f,.1f,p.y)+.012f*ss(1.5f,1.7f,p.y)};},170000);
  Blobs u{ball({0,.80f,-.50f},{.21f,.17f,.23f},0,.05f)};for(float x:{-.09f,.09f})for(float z:{-.60f,-.40f})u.push_back({{x,.68f,z},{x*1.1f,.59f,z},.036f,.026f,0,.05f});
  udder.build(u,.022f,[](V p,V){return ROSA*(.95f+.2f*noise3(p*9));},[](V,V){return Hair{Y,0};},0,SKIN);
  HB={ball({0,.10f,.0f},{.285f,.29f,.29f},0,.1f),{{0,.05f,.14f},{0,-.12f,.46f},.235f,.185f,0,.16f},ball({0,-.135f,.545f},{.262f,.175f,.175f},0,.10f),ball({0,-.265f,.44f},{.175f,.095f,.19f},1,.09f),ball({0,.27f,-.02f},{.17f,.12f,.16f},0,.12f)};
  for(float d:{-1.f,1.f}){HB.push_back(ball({d*.195f,.225f,.19f},{.10f,.055f,.09f},0,.07f));HB.push_back(ball({d*.17f,-.05f,.22f},{.12f,.12f,.15f},0,.08f));}
  head.build(HB,.0155f,headCol,[](V p,V n){V g=unit(V(p.x*1.2f,p.y*.6f+.25f,-1));return Hair{g,(.036f+.012f*ss(.2f,-.1f,p.z))*(1-nose(p))*ss(.115f,.18f,length(V(abs(p.x)-.156f,p.y-.108f,p.z-.262f)))-.002f};},120000);head.hw=.0019f;
 }
 Bone H,Cu;V eyeW(float d)const{return H(V(d*.156f,.108f,.262f));}
 float lip(float x,float s)const{return -.228f+(.25f+s*1.1f)*x*x;}
 void draw(Stage&S,const Pose&P,float t,int pass){
  static vector<Bone> b;static Bone J;static vector<Bone> hb;
  Axes A=escala(Axes{}.turn(Y,P.yaw),P.scale);float br=.012f*sin(t*2.2f)+P.breath;
  if(pass==0){
   float bob=P.go*(.018f*cos(P.walk*TAU*2)-.035f);Bone B{A,V(0),P.pos+Y*bob};B.A=B.A.turn(Axes{}.turn(Y,P.yaw).z,.025f*P.go*sin(P.walk*TAU)+P.roll+.13f*P.hombro);b.assign(10,B);
   b[1]=B.child({0,1.45f,.40f},Y,P.ny);b[1]=[&]{Bone c=b[1];V w=c.A.x;c.A=c.A.turn(w,-P.np+br);return c;}();
   Cu=b[1];const float ph[4]={.25f,.75f,0,.5f};
   for(int i=0;i<4;++i){float a,c;float hu=i==1?P.hombro:0;V f=step(L[i].foot,P.walk+ph[i],P.go,.66f,.17f)-Y*bob;f.y-=.13f*hu;ik(L[i],f,i<2?1:-1,a,c);int u=2+i*2;b[u]=B.child(L[i].hip,X,a);b[u].pos+=B.A(V(.07f,.34f,.05f))*hu;Bone lo=B.child(L[i].hip,X,c);lo.piv=L[i].knee;lo.pos=b[u](L[i].knee);b[u+1]=lo;}
   body.pose(S,b);udder.pose(S,b);
   for(int i=0;i<4;++i){auto&q=b[3+i*2];V f=L[i].foot;for(float d:{-1.f,1.f})S.mesh(18,8,[&](float u,float v){float a=u*TAU,r=v<.75f?1-.22f*v/.75f:.78f*(1-(v-.75f)*4);float y=min(v/.75f,1.f)*.15f;return Point{q(V(f.x+d*.056f+.064f*r*cos(a),y,f.z+.025f+.125f*r*sin(a)-.03f*y/.1f)),PEZ*(.7f+.5f*v),V(a*3,y*30,0),SKIN};});}
   H=Bone{A.turn(A.y,P.ny+P.hy),V(0),b[1](V(0,2.06f,.96f))};H.A=H.A.turn(H.A.x,-P.hp).turn(H.A.z,0);H.A=H.A.turn(H.A.z,P.hr);
   J=H.child({0,-.10f,.18f},X,P.mouth*.42f);hb={H,J};head.pose(S,hb);
   for(float d:{-1.f,1.f}){eye(S,eyeW(d),.106f,H.A,d,P.look,P.open,P.brow,mix(col(0x80645c),osc*1.2f,ss(.03f,.15f,P.open)),col(0x8a4a1c),.50f,false,P.glow);

    V n=surf(HB,{d*.105f,-.10f,.95f},-Z);Axes R=H.A.turn(H.A.y,d*.45f).turn(H.A.z,-d*.30f);S.oval(H(n+V(0,0,-.012f)),V(.047f,.030f,.022f),col(0x3a1416),DARK,R,20);S.oval(H(n+V(-d*.008f,.034f,-.012f)),V(.055f,.014f,.02f),ROSA*1.02f,SKIN,R,18);}
   float W=.205f;auto mo=[&](float u,float v){float x=(2*u-1)*W,y=lip(x,P.smile);V a=surf(HB,{x,y,.95f},-Z);V hi=H(a),lo=J(a-Y*.004f);lo=mix(hi,lo,pow(sat(sin(PI*clip(u,.0f,1))),.55f));return mix(hi,lo,v)+H.A.z*(.006f+.02f*sin(PI*v)*P.mouth);};
   if(P.mouth>.03f)S.mesh(40,12,[&](float u,float v){return Point{mo(u,v),mix(col(0x2a0a10),col(0xd86a6c),ss(.55f,.7f,v-1.2f*sq(u-.5f))),V(u,v,0),WET};});
   for(float v:{0.f,1.f})S.pipe(40,6,[&](float u){return Point{mo(u,v),col(0x5a2a28),V(.0035f+.0045f*sin(PI*u),0,0),DARK};});
  }
  auto ep=[&](float d,float an){return [=,this](V q){q=rot(q,X,-.35f);q=rot(q,Z,an);q=rot(q,Y,-.25f);q.x*=d;return H(V(d*.225f,.195f,-.03f)+q);};};
  float fl=.10f*gauss((frac(t*.37f)-.5f)/.03f)*sin(t*38);
  auto tail=[&](float u){V p=mix(V(0,1.45f,-1.24f),V(0,.62f,-1.42f),u);p.z-=.16f*sin(u*PI);p.x+=.16f*u*u*sin(t*1.7f-u*2)+.05f*P.go*sin(P.walk*TAU)*u;return b[0](p);};
  if(pass==0){tube(S,tail,[](float u){return .05f-.025f*u;},[this](float u){return u<.35f?osc:CREMA;},24,PELT);
   for(float d:{-1.f,1.f})(void)d;}
  if(pass==1){body.fur(S,t);head.fur(S,t,2.2f);
   tubeFur(S,tail,[](float u){return .05f-.025f*u;},[this](float u){return u<.35f?osc:CREMA;},5000,.05f,.0025f,0,t,99);
   for(int i=0;i<2600;++i){RNG R{5000u+i*31u};float u=.80f+.2f*R.r();V p=tail(u),e=p+V(R.s()*.10f,-.34f-.16f*R.r(),R.s()*.10f-.02f)+X*(.05f*sin(t*1.7f-3));V m=mix(p,e,.5f)+V(R.s(),0,R.s())*.05f;V c=mix(CREMA,osc,ss(.35f,.7f,R.r()))*(.6f+.6f*R.r());c=light(unit(V(R.s(),.2f,R.s())),unit(S.eye.p-p),c,S.shade(p,.02f),.8f)+foco(p,Y,c);S.hair(p,m,.0035f,c,.95f,true);S.hair(m,e,.0025f,c,.9f,true);}
   // flequillo crema, mechones rizados
   for(int k=0;k<84;++k){RNG R{900u+k*17u};float a=R.r()*TAU,q=sqrt(R.r());V r0(q*.15f*cos(a),.36f+.02f*R.s(),-.02f+q*.12f*sin(a));V dir=unit(V(r0.x*5+R.s()*.5f,1.f,.25f+R.s()*.5f));float ln=R.span(.13f,.24f),cr=R.span(2.4f,4.2f),ph=R.r()*TAU;V sx=ortho(dir),sy=cross(dir,sx);
    for(int i=0;i<85;++i){V j=R.v()*.011f;float br2=.45f+.75f*R.r();V pr=0;for(int n=0;n<=16;++n){float u=n/16.f;V p=r0+j*(1.6f-1.35f*u*u)+V(0,-.03f*(1-u),0)+dir*(ln*u)+(sx*cos(ph+u*cr*2)+sy*sin(ph+u*cr*2))*((.036f+.012f*u)*min(1.f,u*3))+V(r0.x*1.6f,-.05f,.06f)*(u*u*.5f)+X*(.012f*u*sin(t*2+k));V p0=p-V(0,.36f,0);p=H(p);if(n){V m=H.A(unit(V(p0.x*1.2f,.10f,p0.z)+j*14+(sx*cos(ph+u*cr*2)+sy*sin(ph+u*cr*2))*.22f));V c=(light(m,unit(S.eye.p-p),CREMA*1.05f*br2,S.shade(p,.03f),.35f+.65f*u)+foco(p,m,CREMA*br2))*(.55f+.55f*u);S.hair(pr,p,.0021f*(1-.5f*u),c,.95f,true);}pr=p;}}}
   for(float d:{-1.f,1.f})for(int i=0;i<12;++i){RNG R{300u+i*7u+(d>0?500u:0u)};V p=surf(HB,{d*R.span(.12f,.21f),R.span(-.22f,-.14f),.9f},-Z);V e=p+V(d*R.span(.08f,.18f),R.span(-.10f,.03f),R.span(.03f,.1f));S.hair(H(p),H(e),.0014f,M.key*.4f+M.amb*.4f,.6f);}
  }
  if(pass==1||pass==0)for(float d:{-1.f,1.f}){float an=(d<0?P.earL:P.earR)+.12f+fl*(d>0?1:0);if(pass==0){Stage&Q=S;auto pl=ep(d,an);auto e=[&](float a,float b2){float f=sin(a),h=cos(a),r=cos(b2),y=sin(b2);return V(.40f*(.5f+.5f*y),.145f*r*f*(1-.25f*y),-(h>0?.045f:.085f)*sq(r*h));};
    Q.mesh(48,30,[&](float u,float v){float a=u*TAU,q=(v-.5f)*PI;return Point{pl(e(a,q)),mix(osc,ROSA*.8f,ss(.42f,.66f,cos(a)*cos(q)))*.85f,V(a,q,0),PELT};});}
   else {earFur(S,ep(d,an),t,d>0?70000u:90000u);}}
 }
 template<class F>void earFur(Stage&S,F place,float t,unsigned seed){
  auto e=[&](float a,float b2){float f=sin(a),h=cos(a),r=cos(b2),y=sin(b2);return V(.40f*(.5f+.5f*y),.145f*r*f*(1-.25f*y),-(h>0?.045f:.085f)*sq(r*h));};
  for(int i=0;i<12000;++i){RNG R{seed+i*77u};float a=R.r()*TAU,b=asinf(R.s());V q=e(a,b),n=unit(cross(e(a+.01f,b)-e(a-.01f,b),e(a,b+.01f)-e(a,b-.01f)));V p=place(q),N=unit(place(q+n*.01f)-p);if(dot(N,unit(S.eye.p-p))<0&&cos(a)>0)continue;V G=unit(place(q+V(.01f,.006f*sin(a),0))-p);float k=cos(a)*cos(b);Skin::strand(S,p,N,G,k>.6f?.018f:.042f,.002f,mix(osc,ROSA*.8f,ss(.42f,.66f,k)),0,seed+i,t);}
 }
};
struct Gallina{ // Pita: cuerpo de gallina, patas de dos metros
 Skin body;Blobs B;Bone H;
 Gallina(){B={ball({0,.0f,0},{.24f,.24f,.33f},0,.12f),ball({0,.12f,-.30f},{.10f,.20f,.13f},0,.15f),{{0,.08f,.20f},{0,.40f,.30f},.15f,.095f,1,.14f},ball({0,.47f,.32f},{.105f,.11f,.115f},1,.06f)};
  body.build(B,.018f,[](V p,V){float n=noise3(p*V(14,14,9));V c=mix(col(0xc4682c),col(0xf2d9a8),ss(.12f,.42f,p.y+.05f*n));c=mix(c,col(0x3a2020),ss(-.22f,-.34f,p.z+.04f*n));return c*(.85f+.3f*n);},[](V p,V){return Hair{unit(V(p.x*.4f,-.55f,-1+.9f*ss(.2f,.45f,p.y))),.055f+.05f*ss(.2f,-.25f,p.z)-.03f*ss(.38f,.5f,p.y)};},60000);body.hw=.004f;}
 void draw(Stage&S,const Pose&P,float t,int pass){
  static vector<Bone> b;const float LEG=1.95f;Axes A=Axes{}.turn(Y,P.yaw);float bob=P.go*.05f*cos(P.walk*TAU*2)+.10f*P.hombro;Bone Bd{A.turn(A.z,P.roll+.35f*P.hombro),V(0),P.pos+Y*(LEG+bob)};
  if(pass==1){body.fur(S,t,1.6f);return;}
  Bone N=Bd.child({0,.08f,.18f},X,-P.np+.06f*sin(P.walk*TAU*2)*P.go);N.pos+=A.z*(.05f*P.go*sin(P.walk*TAU*2));b={Bd,N};H=N;H.A=H.A.turn(A.y,P.hy);H.A=H.A.turn(H.A.z,P.hr);H.piv={0,.40f,.30f};H.pos=N(H.piv);b[1]=N;
  body.B=B;b.push_back(H);body.pose(S,{Bd,H.A.x.x==9?H:Bone{H.A,V(0,.40f,.30f),H.pos}});Bone&K=H;
  for(float d:{-1.f,1.f})eye(S,K(V(d*.066f,.50f,.375f)),.043f,H.A.turn(H.A.y,d*.5f),d,P.look,P.open,P.brow,col(0xe8b080),col(0xe07a10),.42f,false,P.glow,0);
  for(float sg:{0.f,1.f})S.pipe(10,10,[&](float u){return Point{K(V(0,.455f-sg*(.012f+.05f*P.mouth*u)-.02f*u,.41f+.13f*u)),col(0xe9a63a)*(1-.25f*sg),V((sg>0?.026f:.036f)*(1.02f-u),0,0),SKIN};});
  for(int i=0;i<4;++i)S.oval(K(V(0,.585f+.018f*sin(i*1.1f),.41f-.055f*i)),V(.018f,.048f,.034f),col(0xd23a2c),SKIN,H.A,14);for(float d:{-1.f,1.f})S.oval(K(V(d*.022f,.385f,.425f)),V(.018f,.042f,.02f),col(0xc8342a),SKIN,H.A,12);
  for(float d:{-1.f,1.f}){Axes R=Bd.A.turn(Bd.A.z,d*(.15f+1.5f*P.ala)-d*0.f);V c=Bd(V(d*.20f,.10f,.02f));S.oval(c+R(V(d*.03f,-.17f,-.04f)),V(.05f,.21f,.15f),col(0xb85a22),PELT,R,20);}
  for(int i=0;i<2;++i){float d=i?1:-1;V hip=Bd(V(d*.11f,-.18f,-.02f));V f=step(V(d*.13f,.03f,.04f),P.walk+.5f*i,P.go,1.0f,.45f);V ft=P.pos+A(f);V m=mix(hip,ft,.5f);float need=.5f*sqrt(max(0.f,sq(1.92f)-norm2(ft-hip)));V kn=m-A.z*max(.05f,need);V cl=col(0xdc9a35);
   S.pipe(14,8,[&](float u){return Point{mix(hip,kn,u),cl*.9f,V(.026f+.022f*gauss((u-1)/.06f)+.03f*ss(.2f,0,u),0,0),SKIN};});S.pipe(14,8,[&](float u){return Point{mix(kn,ft,u),cl,V(.024f+.02f*gauss(u/.06f),0,0),SKIN};});
   for(float a:{-.5f,0.f,.5f,PI})S.pipe(8,7,[&](float u){float l=a>3?.10f:.20f;return Point{ft+A(V(sin(a)*l*u,.018f*sin(u*PI)-.02f*u,cos(a)*l*u)),cl,V(.020f*(1.1f-u),0,0),SKIN};});}
 }
};
struct Oveja{ // cuello que crece sin parar (Pose.cuello en metros)
 Skin body,head,legs;Blobs HB;Leg L[4];Bone H;
 Oveja(){Blobs b;RNG R{42};b.push_back(ball({0,.88f,-.1f},{.38f,.36f,.58f},0,.1f));for(int i=0;i<70;++i){float y=R.s(),a=R.r()*TAU,r=sqrt(1-y*y);b.push_back(ball(V(0,.90f,-.1f)+V(.38f*r*cos(a),.36f*y,.60f*r*sin(a)),V(R.span(.10f,.15f)),0,.05f));}
  for(float x:{-1.f,1.f}){b.push_back(ball({x*.27f,1.12f,.26f},{.17f,.17f,.18f},x>0?4:2,.06f));b.push_back(ball({x*.33f,.98f,.30f},V(.13f),x>0?4:2,.06f));}
  auto lana=[](V p,V){return col(0xd9d2c4)*(.8f+.3f*noise3(p*8));};body.build(b,.03f,lana,[](V p,V){return Hair{unit(V(noise3(p*9),-.5f+noise3(p*9+V(5)),noise3(p*9+V(9)))),.06f,.7f};},90000);body.hw=.003f;
  Blobs l;for(int i=0;i<4;++i){float x=(i&1)?.19f:-.19f,z=i<2?.28f:-.48f;L[i]={{x,.72f,z},{x,.40f,z+(i<2?.03f:-.04f)},{x,.04f,z}};int u=2+i*2;l.push_back({L[i].hip,L[i].knee,.09f,.055f,u,.05f});l.push_back({L[i].knee,L[i].foot,.05f,.042f,u+1,.04f});l.push_back(ball(L[i].foot,{.05f,.05f,.06f},u+1,.03f));}
  auto neg=[](V p,V){return col(0x241d20)*(.9f+.3f*noise3(p*12));};legs.build(l,.018f,neg,[](V,V n){return Hair{unit(V(0,-1,-.1f)),.02f};},20000);
  HB={ball({0,.05f,0},{.135f,.15f,.15f},0,.06f),{{0,.02f,.08f},{0,-.10f,.33f},.115f,.075f,0,.08f},ball({0,-.11f,.35f},{.082f,.066f,.066f},0,.05f),ball({0,-.15f,.24f},{.07f,.04f,.12f},1,.04f)};
  head.build(HB,.011f,neg,[](V p,V){return Hair{unit(V(p.x,.3f,-1)),.018f*ss(.062f,.10f,length(V(abs(p.x)-.082f,p.y-.058f,p.z-.098f)))-.001f};},40000);head.hw=.0016f;}
 V n0,n1,n2,n3;
 void draw(Stage&S,const Pose&P,float t,int pass){
  auto neck=[&](float u){V p=bez(n0,n1,n2,n3,u);return p+H.A.x*(.05f*P.cuello*.3f*sin(u*5+t*1.3f)*sin(u*PI));};auto nr=[&](float u){return P.scale*(mix(.17f,.095f,ss(0,.35f,u))+.012f*sin(u*(20+P.cuello*22)));};auto nc=[&](float u){return mix(col(0xd9d2c4),col(0x8f8580),u)*(.75f+.25f*sin(u*(20+P.cuello*22)));};
  if(pass==1){body.fur(S,t,1.4f);legs.fur(S,t);head.fur(S,t,2);tubeFur(S,neck,nr,nc,9000+9000*P.cuello,.05f,.0032f,.6f,t,31);
   for(int i=0;i<7000;++i){RNG R{777u+i*3u};float a=R.r()*TAU,y=R.r();V m(sqrt(1-y*y)*cos(a),y,sqrt(1-y*y)*sin(a));V p=V(0,.13f,-.05f)+m*V(.12f,.10f,.12f);Skin::strand(S,H(p),H.A(m),H.A(R.v()),.05f,.003f,col(0xd9d2c4),.8f,i,t);}return;}
  Axes A=Axes{}.turn(Y,P.yaw);A=escala(A.turn(A.z,P.roll+.16f*P.hombro),P.scale);float sc=P.scale;Bone B{A,V(0),P.pos};vector<Bone> b(10,B);const float ph[4]={.25f,.75f,0,.5f};
  for(int i=0;i<4;++i){float a,c;float hu=i==1?P.hombro:0;V f=step(L[i].foot,P.walk+ph[i],P.go,.4f,.1f);f.y-=.10f*hu;ik(L[i],f,i<2?1:-1,a,c);int u=2+i*2;b[u]=B.child(L[i].hip,X,a);b[u].pos+=B.A(V(.06f,.30f,.04f))*hu;Bone lo=B.child(L[i].hip,X,c);lo.piv=L[i].knee;lo.pos=b[u](L[i].knee);b[u+1]=lo;}
  body.pose(S,b);legs.pose(S,b);
  // la cabeza está donde diga np/ny: arriba y hacia delante, o cayendo (np negativo)
  n0=B(V(0,1.0f,.36f));V up=unit(A.y*cos(P.np)+A.z*sin(P.np)+A.x*sin(P.ny));float l=(.34f+P.cuello)*sc;V tip=B(V(0,1.12f,.52f))+up*l;H=Bone{A.turn(A.y,P.hy),V(0),tip};H.A=H.A.turn(H.A.x,-P.hp);H.A=H.A.turn(H.A.z,P.hr);
  n3=H(V(0,-.02f,-.06f));n1=n0+(A.y*.8f+A.z*.35f)*(l*.45f/sc);n2=n3-H.A.z/sc*(.12f+.2f*P.cuello*sat(P.np-1))-A.y/sc*(l*.25f*(P.np>1.3f?-1.6f:1.f));
  tube(S,neck,nr,nc,60,PELT);head.pose(S,{H,H.child({0,-.08f,.08f},X,P.mouth*.6f)});S.oval(H(V(0,.13f,-.05f)),V(.13f,.10f,.13f),col(0xb8b0a4),PELT,H.A,24);
  for(float d:{-1.f,1.f}){eye(S,H(V(d*.082f,.058f,.098f)),.060f,H.A,d,P.look,P.open,P.brow,col(0x241d20),col(0xe8b437),.55f,true,P.glow,0);
   S.oval(H(V(d*.21f,.06f,-.03f)),V(.11f,.022f,.05f),col(0x2c2326),PELT,H.A.turn(H.A.z,-d*(.25f+.06f*sin(t*3))),20);V n=surf(HB,{d*.03f,-.09f,.6f},-Z);S.oval(H(n),V(.014f,.008f,.008f),col(0x050304),DARK,H.A.turn(H.A.z,d*.5f),10);}
  // sonrisa demasiado ancha, con dientes de persona
  if(P.smile>.02f){auto mo=[&](float u,float v){float x=(2*u-1)*.098f,y=-.128f+9*P.smile*x*x-(.004f+.062f*P.smile)*(v-.5f)*sin(PI*clip(u,.02f,.98f));V a=surf(HB,{x*1.05f,y,.7f},-Z);return H(a+V(0,0,.022f));};
   S.mesh(140,24,[&](float u,float v){float e=.9f*gauss((frac(u*9+.5f)-.5f)/.07f)+gauss((v-.5f)/.06f)+ss(.07f,.0f,min(u,1-u))+ss(.1f,0,min(v,1-v));return Point{mo(u,v),mix(V(.75f,.68f,.5f),V(.05f,.02f,.02f),sat(e)),V(u,v,0),SKIN};});}
 }
};

struct Bicho{ // lo que va sentado: pelo negro, brazos largos. Con S.sombra=true solo existe en la sombra
 Skin body;V ojo[2];float E=1.6f;
 Bicho(){Blobs b={ball({0,.17f,0},{.13f,.17f,.12f},0,.06f),ball({0,.41f,.03f},{.135f,.125f,.125f},1,.04f)};for(float d:{-1.f,1.f})b.push_back({{d*.09f,.50f,.02f},{d*.17f,.66f,.0f},.035f,.012f,1,.03f});
  body.build(b,.015f,[](V p,V){return col(0x17131a)*(.8f+.4f*noise3(p*20));},[](V p,V){return Hair{unit(V(p.x,-.6f,-.5f)),.035f};},30000);}
 // pos = donde se sienta; mano = de donde se agarra (mundo)
 void draw(Stage&S,V pos,float yaw,float t,V m0,V m1,float cab,int pass,V mira){
  if(pass==1){body.fur(S,t,2);return;}
  Axes A=escala(Axes{}.turn(Y,yaw),E);Bone B{A,V(0),pos};Bone H=B.child({0,.30f,.02f},Z,.12f*sin(t*2.3f)+cab*.5f);H.A=H.A.turn(H.A.y,cab);body.pose(S,{B,H});V k=V(.012f,.009f,.014f);
  for(int i=0;i<2;++i){float d=i?1:-1;V s=B(V(d*.11f,.27f,.03f)),h=i?m1:m0,c=(s+h)*.5f+Y*.16f+A.x*(d*.06f);S.pipe(16,7,[&](float u){return Point{bez(s,c,c,h,u),k,V(.030f-.008f*u,0,0),PELT};});for(int f=-1;f<=1;++f)S.pipe(4,5,[&](float u){return Point{h+(unit(h-c)+A.x*(f*.5f))*(.07f*u),k,V(.018f*(1.05f-u),0,0),PELT};});
   V r=B(V(d*.08f,.06f,.06f)),e=r+A.z*.20f-Y*.05f+A.x*(d*.05f),z=e-Y*(.20f+.02f*sin(t*5+i*2));S.pipe(14,7,[&](float u){return Point{bez(r,e,e,z,u),k,V(.034f-.012f*u,0,0),PELT};});
   ojo[i]=H(V(d*.055f,.43f,.125f));if(!S.sombra)eye(S,H(V(d*.055f,.43f,.105f)),.042f,H.A,d,mira,1.3f,0,V(.01f),col(0xf0ead0),.22f,false,.9f,0);}
 }
};
struct Espanta{ // espantapájaros de paja
 V hombro;
 void draw(Stage&S,V pos,float yaw,float h,float t,int pass,float cabeza=0){
  Axes A=Axes{}.turn(Y,yaw);Bone B{A,V(0),pos};V tela=col(0x3f5f7a),saco=col(0xc9a873),paja=col(0xd8b04a),mad=col(0x6a4d34);
  auto brazo=[&](float d,float u){float k=d>0?h:0;V a(d*.17f,1.52f+.20f*k,0),m(d*.42f,1.50f+.10f*k,.02f),e(d*.74f,1.40f-.10f*k,.03f);return B(bez(a,m,m,e,u));};hombro=brazo(1,.12f);
  Bone C=B.child({0,1.62f,0},Z,cabeza-.10f*h);
  if(!pass){S.pipe(6,9,[&](float u){return Point{B(V(0,1.7f*u-.1f,-.05f)),mad,V(.045f,0,0),WOOD};});
   S.mesh(48,24,[&](float u,float v){float a=u*TAU,y=mix(.82f,1.62f,v),r=mix(.25f,.17f,v)+.016f*sin(a*7+v*5);r*=v>.92f?1-(v-.92f)*9:1;V p(r*1.12f*cos(a)+(cos(a)>0?.05f*h*v:0),y+(cos(a)>0?.13f*h*sq(v):0),r*.72f*sin(a));bool q=(int(floorf(a*5+.2f))+int(y*11))&1;return Point{B(p),q?tela:tela*.62f,p,SKIN};});
   for(float d:{-1.f,1.f})S.pipe(20,12,[&](float u){V c=tela*((int(u*9)&1)?1.f:.66f);return Point{brazo(d,u),c,V(.085f+.012f*u+.008f*sin(u*30),0,0),SKIN};});
   S.mesh(48,28,[&](float u,float v){float a=u*TAU,b=(v-.5f)*PI;V p(.185f*cos(a)*cos(b)*(1-.12f*sin(b)),1.82f+.205f*sin(b)+.006f*sin(a*9),.175f*sin(a)*cos(b));return Point{C(p),saco*(.85f+.25f*noise3(p*22)),p,SKIN};});
   for(float d:{-1.f,1.f})S.oval(C(V(d*.07f,1.86f,.160f)),V(.030f,.030f,.014f),V(.012f),DARK,C.A,16);
   S.pipe(22,6,[&](float u){float x=(2*u-1)*.10f;return Point{C(V(x,1.755f+1.8f*x*x,.158f-1.6f*x*x)),V(.02f,.012f,.01f),V(.006f,0,0),DARK};});for(int i=-3;i<=3;++i){float x=i*.028f;S.pipe(3,5,[&](float u){return Point{C(V(x,1.735f+1.8f*x*x+.04f*u,.166f-1.6f*x*x)),V(.02f,.012f,.01f),V(.004f,0,0),DARK};});}
   S.mesh(40,16,[&](float u,float v){float a=u*TAU,r=v<.4f?mix(.36f,.20f,v/.4f):mix(.19f,.05f,(v-.4f)/.6f);float y=v<.4f?.02f*sin(a*3)+.02f:.02f+.30f*(v-.4f)/.6f;return Point{C(V(r*cos(a),1.95f+y,r*sin(a)*.95f-.02f)),paja*(v>.38f&&v<.5f?V(.5f,.2f,.15f):V(.62f)),V(a,v,0),SKIN};});}
  else for(int i=0;i<900;++i){RNG R{4000u+i*13u};int k=i%4;V p,d;if(k<2){float s=k?1:-1;p=brazo(s,1);d=unit(brazo(s,1)-brazo(s,.85f))+R.v()*.55f;}else if(k==2){float a=R.r()*TAU;p=B(V(.22f*cos(a),.84f,.15f*sin(a)));d=V(cos(a)*.3f,-1,sin(a)*.3f)+R.v()*.3f;}else{float a=R.r()*TAU;p=C(V(.13f*cos(a),1.63f,.11f*sin(a)));d=V(cos(a),-.45f,sin(a))+R.v()*.4f;}
   V l=light(unit(R.v()+Y*.4f+(S.eye.p-p)*.1f),unit(S.eye.p-p),paja*(.6f+.6f*R.r()),S.shade(p,.03f),.9f);S.hair(p,p+unit(d)*R.span(.12f,.24f),.0045f,l,1,true);}
 }
};
