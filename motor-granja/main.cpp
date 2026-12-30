#include "granja.hpp"
#ifndef HIST
#define HIST "historia.hpp"
#endif
#include HIST
int main(int c,char**v){initNoise();int w=atoi(v[1]),h=atoi(v[2]),ss_=atoi(v[3]);Escena e;for(int i=4;i<c;++i){float t=atof(v[i])/30.f;eyes.clear();Stage S(w,h,ss_);Frame f=e.frame(S,t);char n[256];snprintf(n,256,"%s/%05d.ppm",getenv("OUT")?getenv("OUT"):".",atoi(v[i]));if(!freopen(n,"wb",stdout))return 1;printf("P6\n%d %d\n255\n",w,h);f.write(.0039f,atoi(v[i]));fflush(stdout);}}
