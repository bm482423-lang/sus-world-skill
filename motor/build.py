h=open('head0.js').read()
def r(a,b):
    global h
    assert a in h,a
    h=h.replace(a,b)
r("import {clockPlaza,stepPlaza} from './clock.js';","import {mirrorSet,stepMirror} from './mirror.js';");r("NF=1854","NF=1688");r("out,o2,gl,words,wm;","out,o2,gl,wm;")
r("function C(who,key,x,y,z,s,gy,tint){","function C(who,key,x,y,z,s,gy,tint,flip){if(flip){const n=v=>v?[-v[0],v[1],v[2],v[3]]:0;s={...s,lx:-(s.lx||0),lean:-(s.lean||0),hx:-(s.hx||0),aL:n(s.aR),aR:n(s.aL),armBack:s.armBack==='L'?'R':s.armBack==='R'?'L':''};}")
r("{gy:gy??0,tint}","{gy:gy===null?undefined:gy??0,tint,flip}")
open('main.js','w').write(h+open('vivo.js').read()+open('story.js').read()+open('post.js').read())
