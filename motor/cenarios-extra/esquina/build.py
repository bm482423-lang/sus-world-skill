import re
h=open('head0.js').read()
def r(a,b):
    global h
    assert a in h,a
    h=h.replace(a,b)
r("import {drawChar,drawProp,santaHat,beard,CW,CH,INK} from './chars.js';","import {drawChar,drawProp,santaHat,beard,paper,CW,CH,INK} from './chars.js';")
r("import {clockPlaza,stepPlaza} from './clock.js';","import {esquinaSet,stepEsquina,loopPos} from './esquina.js';");r("NF=1854","NF=1935");r("out,o2,gl,words,wm;","out,o2,gl,wm;")
r("const a=(q.sh===BOOM||q.sh===SKY||q.sh===CRAC?.24:.11)","const a=.1") if "const a=(q.sh===BOOM||q.sh===SKY||q.sh===CRAC?.24:.11)" in h else None
h=re.sub(r"function C\(who.*?\n\s*const bt",lambda m:"function C(who,key,x,y,z,s,gy,tint){let h=0;for(const c of key)h=(h*31+c.charCodeAt(0))%997;\n  const bt",h,flags=re.S)
r("{gy:gy??0,tint}","{gy:gy===null?undefined:gy??0,tint}")
h=h.replace('{gy:gy===null?undefined:gy??0,tint}','{gy:gy===null?undefined:gy??0,tint,s:SC}')
assert 's:SC' in h
open('main.js','w').write(h+open('story.js').read()+open('post.js').read())
m=open('main.js').read()
for a,b in(("(q.sh===BOOM||q.sh===SKY||q.sh===CRAC?.24:.11)",".1"),("if((t>24.9&&t<26.92)){","if(0){")):
    assert a in m,a
    m=m.replace(a,b)
open('main.js','w').write(m)
