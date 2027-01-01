// El del techo: altísimo, en cuclillas en la punta del tejado. sube 0..1 estira el cuello.
#pragma once
struct Alto{Skin body,head;Blobs HB;Bone H;V n0,n1,n2,n3;
 Alto(){Blobs b={{{0,.38f,-.10f},{0,1.22f,.22f},.20f,.24f,0,.15f},ball({0,1.28f,.20f},{.36f,.16f,.19f},0,.12f),ball({0,.34f,-.08f},{.26f,.22f,.24f},0,.12f)};
  body.build(b,.03f,[](V p,V){return col(0x2a2530)*(.8f+.4f*noise3(p*9));},[](V p,V){return Hair{unit(V(p.x*.4f,-1,-.3f)),.085f};},50000);body.hw=.0035f;
  HB={ball({0,.02f,0},{.185f,.235f,.19f},0,.06f),ball({0,-.16f,.06f},{.15f,.11f,.15f},0,.08f)};for(float d:{-1.f,1.f})HB.push_back(ball({d*.085f,.10f,.14f},{.07f,.045f,.05f},0,.05f));
  head.build(HB,.013f,[](V p,V){return mix(col(0xd8cdb6),col(0x3a3440),ss(.10f,-.10f,p.z+.05f*noise3(p*14)))*(.85f+.25f*noise3(p*16));},[](V p,V){return Hair{unit(V(p.x,-.4f,-1)),.012f+.05f*ss(.05f,-.1f,p.z)};},26000);head.hw=.0018f;}
 void draw(Stage&S,V pos,float yaw,float sc,float sube,float hy,float hr,float open,float smile,V look,float t,int pass,float mano=0){
  auto nr=[&](float u){return sc*(.085f-.02f*u+.008f*sin(u*26));};auto nc=[&](float u){return mix(col(0x2a2530),col(0x5a5058),u);};auto neck=[&](float u){return bez(n0,n1,n2,n3,u);};
  if(pass==1){body.fur(S,t,1.3f);head.fur(S,t,1.5f);tubeFur(S,neck,nr,nc,9000,.05f,.003f,0,t,57);return;}
  Axes A=escala(Axes{}.turn(Y,yaw),sc);Bone B{A,V(0),pos};body.pose(S,{B});float r=.02f*sin(t*1.9f);
  V hp(.10f*sin(t*.9f),1.72f+1.05f*sube+r,.42f+.12f*sube);H=Bone{Axes{}.turn(Y,yaw+hy),V(0),B(hp)};H.A=H.A.turn(H.A.x,.16f+.22f*sube);H.A=escala(H.A.turn(H.A.z,hr),sc*1.18f);
  n0=B(V(0,1.26f,.20f));n3=H(V(0,-.14f,-.05f));n1=n0+Y*(sc*(.25f+.4f*sube))-A.z*(.10f+.3f*sube);n2=n3-Y*(sc*(.2f+.35f*sube))-A.z*(.12f);tube(S,neck,nr,nc,40,PELT);head.pose(S,{H});
  for(float d:{-1.f,1.f})eye(S,H(V(d*.082f,.055f,.150f)),.060f,H.A,d,look,open,-.3f,col(0xb8ab98),col(0xf2e6b0),.16f,false,1.f,0);
  for(float d:{-1.f,1.f})S.oval(H(surf(HB,{d*.022f,-.055f,.6f},-Z)),V(.008f,.016f,.008f)*sc,V(.015f),DARK,H.A,10);
  if(smile>.02f){auto mo=[&](float u,float v){float x=(2*u-1)*.135f,y=-.150f+3.6f*smile*x*x-(.004f+.060f*smile)*(v-.5f)*sin(PI*clip(u,.02f,.98f));return H(surf(HB,{x*1.05f,y,.7f},-Z)+V(0,0,.012f));};
   S.mesh(170,26,[&](float u,float v){float e=.95f*gauss((frac(u*13+.5f)-.5f)/.08f)+gauss((v-.5f)/.06f)+ss(.05f,.0f,min(u,1-u))+ss(.1f,0,min(v,1-v));return Point{mo(u,v),mix(V(.82f,.76f,.60f),V(.05f,.02f,.02f),sat(e)),V(u,v,0),SKIN};});}
  V k=col(0x2c2732);auto limb=[&](V a,V m,V e,float r0){S.pipe(26,10,[&](float u){V p=u<.5f?mix(a,m,u*2):mix(m,e,u*2-1);p=mix(p,bez(a,m,m,e,u),.35f);return Point{B(p),k*(.8f+.4f*noise(u*30,r0*90)),V(sc*(r0*(1-.45f*u)+.012f*gauss((u-.5f)/.08f)),0,0),PELT};});};
  for(float d:{-1.f,1.f}){limb({d*.20f,.34f,-.02f},{d*.62f,1.12f,.42f},{d*.34f,-.02f,.34f},.085f);V h(d*.50f,.02f+(d>0?mano*1.35f:0),.60f+(d>0?mano*.25f:0));limb({d*.34f,1.26f,.20f},{d*.86f,.72f+(d>0?mano*.25f:0),.42f},h,.066f);
   for(int f=-1;f<=2;++f){V q=h+V((f-.5f)*.055f,d>0&&mano>.5f?.24f:.01f,d>0&&mano>.5f?.05f:.13f),z=q+V((f-.5f)*.05f+(d>0?mano*.05f*sin(t*7+f):0),d>0&&mano>.5f?.22f:-.27f,.03f);S.pipe(12,7,[&](float u){return Point{B(bez(h,q,q,z,u)),k*.8f,V(sc*.024f*(1.08f-u*.85f),0,0),PELT};});}}
 }};
// la mano que baja desde arriba. c = punta del dedo más largo
inline void manoBaja(Stage&S,V c,float t,float e=1){V k=col(0x2c2732);V o=c+Y*(.92f*e);auto P=[&](float a,float b){return o+X*(a*e)+Y*(b*e);};
 S.oval(P(0,.02f),V(.100f,.20f,.06f)*e,k,PELT,{},20);S.pipe(16,10,[&](float w){return Point{P(.02f+.16f*w*w,.08f+1.9f*w),k*(.8f+.4f*noise(w*40,3)),V(.050f*e,0,0),PELT};});
 const float an[5]={-1.0f,-.34f,-.07f,.20f,.55f},ln[5]={.50f,.78f,.90f,.80f,.62f},bx[5]={-.08f,-.065f,-.02f,.03f,.075f};
 for(int i=0;i<5;++i){float a=an[i]+.07f*sin(t*2.3f+i*.9f),q=.18f*sin(t*1.7f+i);V b=P(bx[i],-.06f),m=b+V(sin(a)*.62f,-cos(a)*.52f,.10f)*(ln[i]*e),z=m+V(sin(a*.25f+q*.3f)*.35f,-.50f,-.04f)*(ln[i]*e);
  S.pipe(30,10,[&](float w){V p=w<.5f?mix(b,m,w*2):mix(m,z,w*2-1);p=mix(p,bez(b,m,m,z,w),.5f);return Point{p,k*(.8f+.4f*noise(w*30,i*7)),V(e*(.036f*(1.05f-.60f*w)+.008f*gauss((w-.5f)/.07f)-.012f*ss(.88f,1.f,w)),0,0),PELT};});}}
