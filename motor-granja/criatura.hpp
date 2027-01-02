// Animales con pelo hechos de bolas: lista de "blobs" -> malla suave -> huesos -> pelo.
#pragma once
#include "lens.hpp"
#include <functional>
enum Mat{PELT=1,EYE,SKIN,WET,DARK,GROUND,WOOD,GLOW,LEAF};
struct Mood{V keyDir,key,amb,bounce,rimDir,rim,fog;float fogD=0,night=0;};
inline Mood M;
inline Mood mix(const Mood&a,const Mood&b,float t){Mood m;m.keyDir=unit(mix(a.keyDir,b.keyDir,t));m.key=mix(a.key,b.key,t);m.amb=mix(a.amb,b.amb,t);m.bounce=mix(a.bounce,b.bounce,t);m.rimDir=unit(mix(a.rimDir,b.rimDir,t));m.rim=mix(a.rim,b.rim,t);m.fog=mix(a.fog,b.fog,t);m.fogD=mix(a.fogD,b.fogD,t);m.night=mix(a.night,b.night,t);return m;}
inline V light(V N,V E,V base,float sh,float ao,float fur=1){
 float d=sat((dot(N,M.keyDir)+.25f)/1.25f)*sh, r=sat(.35f+.65f*dot(N,M.rimDir)),f=sq(sat(1-abs(dot(N,E))));
 V c=base*(M.key*d+M.amb*(.55f+.45f*N.y)*ao+M.bounce*sat(-N.y*.6f+.35f)*ao);
 return c+M.rim*(base*.7f+V(.03f))*(r*(.15f+1.9f*f*fur))*(.4f+.6f*sh)*ao;
}
// Luz de bola (Foco): ilumina lo cercano, sin sombra. VIENTO inclina el pelo y la hierba.
struct Foco{V p,c;float r=2;bool on=false;};inline Foco FOCO;inline V VIENTO;
inline V foco(V p,V N,V base){if(!FOCO.on)return 0;V d=FOCO.p-p;float q=norm2(d);return base*FOCO.c*(sat(dot(N,unit(d))*.7f+.3f)/(1+q/sq(FOCO.r)));}
struct Bone{Axes A;V piv,pos;V operator()(V p)const{return pos+A(p-piv);}
 Bone child(V pv,V axis,float a)const{Bone b;b.piv=pv;b.pos=(*this)(pv);b.A=A;V w=unit(A(axis));b.A.x=rot(A.x,w,a);b.A.y=rot(A.y,w,a);b.A.z=rot(A.z,w,a);return b;}};
struct Blob{V a,b;float ra,rb;int bone=0;float k=.08f;V sc=1;};
inline Blob ball(V c,V r,int bone=0,float k=.08f){return {c,c,0,0,bone,k,r};}
inline float one(const Blob&b,V p){
 if(b.ra==0){V q=(p-b.a)/b.sc;float k0=length(q),k1=length(q/b.sc);return k1<1e-6f?-min({b.sc.x,b.sc.y,b.sc.z}):k0*(k0-1)/k1;}
 V e=b.b-b.a,q=p-b.a;float h=sat(dot(q,e)/max(1e-9f,norm2(e)));V d=(q-e*h)/b.sc;return (length(d)-mix(b.ra,b.rb,h))*min({b.sc.x,b.sc.y,b.sc.z});
}
using Blobs=vector<Blob>;
inline float sdf(const Blobs&B,V p){float d=9;for(auto&b:B){float e=one(b,p),h=max(b.k-abs(d-e),0.f)/b.k;d=min(d,e)-h*h*b.k*.25f;}return d;}
inline V grad(const Blobs&B,V p,float e=.004f){return unit(V(sdf(B,p+X*e)-sdf(B,p-X*e),sdf(B,p+Y*e)-sdf(B,p-Y*e),sdf(B,p+Z*e)-sdf(B,p-Z*e)));}
inline V surf(const Blobs&B,V p,V dir){for(int i=0;i<50;++i){float d=sdf(B,p);if(d<.0008f)break;p+=dir*d*.8f;}return p;}
struct Hair{V dir;float len;float curl=0;};
using ColF=std::function<V(V,V)>;using HairF=std::function<Hair(V,V)>;
struct Skin{
 struct Vt{V p,n,c,g;float w[4];int b[4];};struct Rt{int t;float u,v;V c;float len,curl;unsigned id;};
 vector<Vt> v;vector<std::array<int,3>> f;vector<Rt> r;Blobs B;int tag=PELT;float hw=.0022f;
 void build(Blobs b,float cell,ColF col,HairF hf,int roots,int tg=PELT){
  B=b;tag=tg;V lo=9,hi=-9;for(auto&q:B){float m=max(q.ra,q.rb);V e=q.ra==0?q.sc:q.sc*m;e+=V(cell*3);lo=vmin(lo,vmin(q.a,q.b)-e);hi=vmax(hi,vmax(q.a,q.b)+e);}
  int nx=(hi.x-lo.x)/cell+2,ny=(hi.y-lo.y)/cell+2,nz=(hi.z-lo.z)/cell+2;
  auto id=[&](int x,int y,int z){return x+nx*(y+ny*z);};vector<float> g(nx*ny*nz);vector<int> ix(nx*ny*nz,-1);
  for(int z=0;z<nz;++z)for(int y=0;y<ny;++y)for(int x=0;x<nx;++x)g[id(x,y,z)]=sdf(B,lo+V(x,y,z)*cell);
  for(int z=0;z+1<nz;++z)for(int y=0;y+1<ny;++y)for(int x=0;x+1<nx;++x){
   V s=0;int n=0;float c[8];for(int i=0;i<8;++i)c[i]=g[id(x+(i&1),y+(i>>1&1),z+(i>>2))];
   for(int i=0;i<8;++i)for(int a=1;a<8;a*=2)if(!(i&a)&&(c[i]<0)!=(c[i|a]<0)){float t=c[i]/(c[i]-c[i|a]);V p(i&1,i>>1&1,i>>2),q((i|a)&1,(i|a)>>1&1,(i|a)>>2);s+=mix(p,q,t);++n;}
   if(!n)continue;V p=lo+(V(x,y,z)+s/n)*cell;for(int i=0;i<2;++i)p-=grad(B,p)*sdf(B,p);
   Vt q;q.p=p;q.n=grad(B,p);q.c=col(p,q.n);Hair h=hf(p,q.n);q.g=h.dir;
   float w[24]={};for(auto&bb:B)w[bb.bone]+=expf(-max(0.f,one(bb,p))/.035f);float sum=0;
   for(int k=0;k<4;++k){int m=0;for(int i=1;i<24;++i)if(w[i]>w[m])m=i;q.b[k]=m;q.w[k]=w[m];sum+=w[m];w[m]=-1;}
   for(int k=0;k<4;++k)q.w[k]=max(0.f,q.w[k])/sum;
   ix[id(x,y,z)]=v.size();v.push_back(q);}
  auto quad=[&](int a,int b,int c,int d){if(a<0||b<0||c<0||d<0)return;f.push_back({a,b,c});f.push_back({a,c,d});};
  for(int z=1;z+1<nz;++z)for(int y=1;y+1<ny;++y)for(int x=1;x+1<nx;++x){bool s=g[id(x,y,z)]<0;
   if(s!=(g[id(x+1,y,z)]<0))quad(ix[id(x,y,z)],ix[id(x,y-1,z)],ix[id(x,y-1,z-1)],ix[id(x,y,z-1)]);
   if(s!=(g[id(x,y+1,z)]<0))quad(ix[id(x,y,z)],ix[id(x-1,y,z)],ix[id(x-1,y,z-1)],ix[id(x,y,z-1)]);
   if(s!=(g[id(x,y,z+1)]<0))quad(ix[id(x,y,z)],ix[id(x-1,y,z)],ix[id(x-1,y-1,z)],ix[id(x,y-1,z)]);}
  vector<float> cum;float A=0;for(auto&t:f){A+=length(cross(v[t[1]].p-v[t[0]].p,v[t[2]].p-v[t[0]].p));cum.push_back(A);}
  RNG R{777};for(int i=0;i<roots;++i){int t=std::lower_bound(cum.begin(),cum.end(),R.r()*A)-cum.begin();t=min(t,int(f.size())-1);float a=R.r(),b2=R.r();if(a+b2>1){a=1-a;b2=1-b2;}
   V p=v[f[t][0]].p*(1-a-b2)+v[f[t][1]].p*a+v[f[t][2]].p*b2;V n=grad(B,p);Hair h=hf(p,n);if(h.len<=0)continue;r.push_back({t,a,b2,col(p,n),h.len,h.curl,unsigned(i)});}
 }
 vector<V> P,N,G;
 void pose(Stage&S,const vector<Bone>&b){
  int n=v.size();P.resize(n);N.resize(n);G.resize(n);vector<Node> q(n);
  for(int i=0;i<n;++i){auto&a=v[i];V p=0,m=0,g=0;for(int k=0;k<4;++k)if(a.w[k]>.004f){auto&o=b[a.b[k]];p+=o(a.p)*a.w[k];m+=o.A(a.n)*a.w[k];g+=o.A(a.g)*a.w[k];}
   P[i]=p;N[i]=unit(m);G[i]=unit(g);q[i]=S.vertex(Point{p,a.c*(tag==PELT?.8f:1.f),a.p,tag},N[i]);}
  for(auto&t:f)S.draw(q[t[0]],q[t[1]],q[t[2]]);
 }
 void fur(Stage&S,float t,float dens=1){
  // Menos pelos (y más gruesos) cuando el animal está lejos.
  float px=S.eye.f/max(.1f,S.eye.scan(P[P.size()/2]).z);float q=sat(sq(px/(S.w*.62f))*dens);int n=max(int(r.size()*q),min<int>(r.size(),9000));float fat=sqrt(r.size()/float(n));fat=min(fat,3.f);
  for(int i=0;i<n;++i){auto&a=r[i];auto&T=f[a.t];float w=1-a.u-a.v;V p=P[T[0]]*w+P[T[1]]*a.u+P[T[2]]*a.v,m=unit(N[T[0]]*w+N[T[1]]*a.u+N[T[2]]*a.v),g=G[T[0]]*w+G[T[1]]*a.u+G[T[2]]*a.v;
   strand(S,p,m,g,a.len,hw*fat,a.c,a.curl,a.id,t);}
 }
 static void strand(Stage&S,V p,V m,V g,float len,float w,V c,float curl,unsigned id,float t){
  V E=unit(S.eye.p-p);float fc=dot(E,m);if(fc<-.35f)return;
  RNG R{id*7919u+13};float q=R.r(),s=R.r();len*=.7f+.6f*q*q;g=unit(g-m*dot(g,m));
  V d=unit(g+m*(.42f+.25f*R.r())+R.v()*.16f+X*(.05f*sin(t*2.1f+p.x*3+p.z*2))+VIENTO*(.7f+.5f*sin(t*17+p.x*9+p.y*7)));
  V nn=unit(m+g*.15f+R.v()*.12f);float sh=S.shade(p+m*.02f,.02f,1.6f);
  V b=light(nn,E,c*(.72f+.5f*s),sh,.55f+.45f*q)+foco(p,nn,c*(.72f+.5f*s));
  V e=p+d*len+g*(len*.25f),o=p-m*.008f,h=mix(p,e,.5f)+m*(len*.13f);
  if(curl>0){V k=unit(cross(m,g)+R.v()*.5f);h+=k*(curl*len*(s-.5f)*2);e+=m*(curl*len*.3f)-g*(curl*len*.6f);}
  S.hair(o,h,w,b*.85f,.95f,true);S.hair(h,e,w*.6f,b*1.12f,.85f,true);
 }
};
struct Eye{V c,gaze;Axes A;float r,pupil;V dark,iris;bool bar;float glow;};
inline vector<Eye> eyes;struct Lash{V a,b;float w;};inline vector<Lash> lashes;
inline void pestanas(Stage&S){for(auto&l:lashes)S.hair(l.a,l.b,l.w,V(.01f),1,true);lashes.clear();}
// open: 0 cerrado, 1 normal, 1.35 susto. brow: + preocupado, - enfadado
inline void eye(Stage&S,V c,float r,Axes A,float d,V target,float open,float brow,V lid,V iris,float pupil=.55f,bool bar=false,float glow=0,float lash=1){
 float sc=length(A.x);A.x=A.x/sc;A.y=A.y/sc;A.z=A.z/sc;r*=sc;
 Axes R=A.turn(A.y,d*.20f);V g=unit(unit(target-c)+A.x*(d*.09f));float lim=dot(g,A.z);if(lim<.94f){V s=unit(g-A.z*lim);g=A.z*.94f+s*.341f;}
 eyes.push_back({c,g,R,r,pupil,iris*.12f,iris,bar,glow});S.oval(c,V(r),V(1),EYE,R,56,V(eyes.size()-1,0,0));
 for(float sg:{-1.f,1.f}){
  auto L=[&](float u,float v){float h=(u-.5f)*PI,k=-.06f+brow*.22f*d*sin(h)*(sg>0?-1:0)+open*(sg>0?.86f:-.80f)+.13f*(1-min(1.f,open))*cos(2*h);
   float f=mix(k,sg*1.95f,v);V n(sin(h),cos(h)*sin(f),cos(h)*cos(f));return c+R(n*(r*(1.03f+.13f*sin(PI*v))));};
  S.mesh(36,12,[&](float u,float v){return Point{L(u,v),lid*mix(.45f,1.f,ss(0,.3f,v)),R.local(L(u,v)-c),SKIN};});
  S.pipe(30,6,[&](float u){return Point{L(u,0),V(.012f,.008f,.008f),V(r*(.012f+sin(u*PI)*(sg>0?.06f:.025f)),0,0),DARK};});
  if(sg>0&&lash>0)for(int i=0;i<34;++i){float u=.08f+.84f*i/33.f;V p=L(u,0),o=unit(p-c),q=p+(o*.32f+R.y*.22f)*(r*lash*(.6f+.5f*sin(u*PI)))+R.x*((u-.5f)*r*.35f);V m=mix(p,q,.5f)+o*r*.05f;lashes.push_back({p,m,r*.035f});lashes.push_back({m,q,r*.02f});}
 }
}
inline V paintEye(V p,V E,const Film&a){
 auto&e=eyes[int(a.s.x+.5f)];V n=unit(p-e.c);float rad=sqrt(sat(1-sq(dot(n,e.gaze))))+(dot(n,e.gaze)<0?2:0);
 float az=atan2f(dot(n,e.A.y)-dot(e.gaze,e.A.y),dot(n,e.A.x)-dot(e.gaze,e.A.x));float ir=.66f;
 float pu=rad/ir;if(e.bar){float x=dot(n-e.gaze,e.A.x),y=dot(n-e.gaze,e.A.y);pu=max(abs(x)/.42f,abs(y)/.13f)*e.pupil;}
 V w=V(.80f,.76f,.70f)*(.55f+.45f*dot(n,e.A.z));V I=mix(e.dark,e.iris,sat(.45f-dot(n,e.A.y)*.9f+.25f*noise(az*9,rad*3)));
 V c=mix(I,w,ss(ir-.03f,ir+.03f,rad));c=c*mix(1.f,.25f,gauss((rad-ir)/.05f));c=mix(V(.006f),c,ss(e.pupil-.03f,e.pupil+.03f,pu));
 V b=c*(M.key*sat(.45f+.55f*dot(n,M.keyDir))*.8f+M.amb*1.1f)*(1-.55f*ss(.25f,.9f,dot(n,e.A.y)));
 V R=reflect(-E,n);b+=(M.key*.9f+M.amb*1.6f+V(.25f))*(1.5f*expf(-60*norm2(R-unit(e.A.y*.75f+e.A.x*-.35f+e.A.z*.8f))));b+=M.amb*(.12f*ss(0,.6f,R.y));
 return b+(e.iris*2.2f)*(e.glow*ss(ir+.1f,ir-.1f,rad)*ss(e.pupil-.03f,e.pupil+.05f,pu));
}
// Tubo con pelo a lo largo de una curva (cola, cuello largo, patas de ave)
template<class C,class K,class Rr>inline void tube(Stage&S,C curve,Rr rad,K col,int seg,int tag){S.pipe(seg,14,[&](float t){return Point{curve(t),col(t),V(rad(t),t,0),tag};});}
template<class C,class K,class Rr>inline void tubeFur(Stage&S,C curve,Rr rad,K col,int n,float len,float w,float curl,float t,unsigned seed){
 float px=S.eye.f/max(.1f,S.eye.scan(curve(.5f)).z)/(S.w*.62f);float q=clip(px*px,.12f,1);w*=min(3.f,1/sqrt(q));n*=q;
 for(int i=0;i<n;++i){RNG R{seed+i*131u};float u=R.r(),a=R.r()*TAU;V p=curve(u),g=unit(curve(min(1.f,u+.02f))-curve(max(0.f,u-.02f))),x=ortho(g),y=cross(g,x),m=x*cos(a)+y*sin(a);Skin::strand(S,p+m*rad(u),m,g,len,w,col(u),curl,seed+i,t);}
}
