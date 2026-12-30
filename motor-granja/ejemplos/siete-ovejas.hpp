// Prueba "Hoy hay siete": A cara, B paseo con Pita, C rebaño de noche, D lo que baja detrás.
struct Escena{Vaca vaca;Gallina pita;Oveja ov[7];Granja g;
 const float tA=4.1f,tB=6.9f,tC=11.9f;
 Frame frame(Stage&S,float t){Pose p,q,o[7];bool C=t>=tB,cow=t<tB||t>=tC,hen=t>=tA&&t<tB,shp=C;V at,ey;float w;
  auto K=[&](float a,float b){return ss(a,b,t);};
  M=C?NOCHE:mix(TARDE,NOCHE,.42f*K(tA,tB));
  float bl=1-bump1(t,1.9f)-bump1(t,3.55f)-bump1(t,12.55f);
  if(t<tA){p.yaw=.95f;p.ny=-.35f;p.hy=-.52f+.10f*sin(t*.9f)+.12f*K(2.2f,2.7f);p.hr=-.10f+.22f*K(.7f,1.3f)-.16f*K(2.2f,2.7f);p.hp=.05f*sin(t*1.7f);at=V(.78f,1.98f,.75f);ey=V(1.5f-.25f*K(0,tA),2.05f,6.2f-.6f*K(0,tA));w=1.75f-.2f*K(0,tA);
   p.look=mix(ey+Y*.1f,V(9,1.6f,5),K(2.0f,2.25f));p.open=1.02f*bl;p.brow=.55f+.3f*K(2,2.4f);p.smile=.5f*K(.4f,1)*(1-K(2.0f,2.5f));p.earL=.1f+.18f*K(2.1f,2.35f);p.earR=.1f+.10f*sin(t*2);}
  else if(t<tB){float v=.66f/.64f*.95f,s=t-tA;p.go=1;p.walk=s*.95f;p.yaw=PI/2;p.pos=V(-1.5f+v*s,0,.4f);p.ny=-.12f;p.hy=-.25f-.2f*K(5,5.6f);p.np=.12f;p.hp=.05f*sin(s*6);p.earL=p.earR=.12f*sin(s*6);p.look=V(p.pos.x+3,2.2f,4);p.open=1;p.smile=.4f;p.brow=.4f;
   q.go=1;q.walk=s*.64f+.2f;q.yaw=PI/2;q.pos=V(.95f+v*s,0,-.35f);q.hy=-.5f*K(5,5.5f);q.look=V(q.pos.x+4,1.8f,5);q.open=1.1f;at=V(-.25f+v*s*.9f,1.55f,-.2f);ey=V(-.1f+v*s*.8f,1.2f,10);w=4.4f;}
  else {const V P[7]={{-1.65f,0,-1.5f},{-.35f,0,-.6f},{1.15f,0,-.9f},{2.0f,0,-2.2f},{-1.05f,0,-2.7f},{1.05f,0,-3.0f},{.2f,0,-2.3f}};const float Yw[7]={.7f,-.3f,.35f,-.7f,.2f,-.2f,0};
   for(int i=0;i<7;++i){o[i].pos=P[i];o[i].yaw=Yw[i];o[i].cuello=.02f;o[i].np=1.1f;o[i].hp=-.55f+.06f*sin(t*2.2f+i*2);o[i].look=V(P[i].x,0,3);o[i].open=.62f;o[i].hy=.12f*sin(t*.8f+i);}
   auto&m=o[6];float up=soft((t-8.6f)/2.7f);m.np=mix(1.1f,.06f,K(8.2f,9.1f));m.cuello=.05f+2.3f*up;m.hp=mix(-.55f,-.30f,K(8.2f,9));m.glow=1.3f*K(8.3f,9.0f);m.open=mix(.6f,1.15f,K(8.3f,9.f));m.hr=.45f*K(10.7f,11.2f);m.smile=K(10.9f,11.4f);
   at=V(.2f,mix(1.7f,2.35f,K(8.7f,10.9f)),-1.7f);ey=V(.5f,mix(1.0f,.8f,K(8.7f,10.9f)),7.5f);w=5.f-.4f*K(tB,8.6f)-.2f*K(8.7f,10.9f);m.look=ey;
   if(t>=tC){float d=t-tC;p.pos=V(-.68f,0,-.8f);p.yaw=.25f;p.ny=-.1f;p.hy=-.2f+.16f*K(14.1f,14.4f);p.hr=.05f;float h=.012f*sin(t*41)*K(12.8f,13.4f);p.hy+=h;p.open=(1.05f+.32f*K(12.7f,12.95f))*bl;p.brow=1.1f;p.smile=-.85f*K(12.8f,13.1f);p.earL=p.earR=.1f-.55f*K(12.7f,13.0f);p.mouth=.30f*K(12.8f,13.1f)+.4f*K(14.15f,14.4f);
    at=V(-.14f,2.16f,.2f);ey=V(-.05f,2.12f,5.4f-.5f*K(tC,15));w=1.62f-.12f*K(tC,15);p.look=mix(ey,V(6.f,2.6f,3.f),K(12.95f,13.15f));
    for(int i=0;i<7;++i){o[i].pos=V(0,-50,-60);}
    m.pos=V(.48f,0,-1.05f);m.yaw=-.1f;m.np=.15f;m.cuello=mix(2.3f,1.02f,soft((d-.55f)/1.7f));m.hp=mix(-.6f,-.05f,soft((d-.6f)/1.6f));m.hr=.12f+.55f*K(13.7f,14.1f);m.glow=1.4f;m.open=1.2f;m.smile=1;m.look=mix(ey,vaca.eyeW(1),0);m.np=.22f;m.hy=.0f;}}
  S.aim(ey,at,w);S.light(M.keyDir,at,C&&t<tC?9:7,2048);float foc=length(ey-at);
  g.solido(S);auto dr=[&](int s){if(cow)vaca.draw(S,p,t,s);if(hen)pita.draw(S,q,t,s);if(shp)for(int i=0;i<7;++i)if(o[i].pos.y>-1)ov[i].draw(S,o[i],t+i*.7f,s);};dr(0);
  S.resolve([&](int k,V q,V N,V E,Film a){return pinta(S,k,q,N,E,a);},cielo);
  g.roble(S,V(6.6f,0,-13),1);g.hierba(S,at,t);dr(1);pestanas(S);niebla(S,t);return S.print(foc,t<tB?6:4.5f,9,.06f,.012f,.35f,C?1.25f:1);}
 static float bump1(float t,float a){return gauss((t-a)/.055f);}
};
