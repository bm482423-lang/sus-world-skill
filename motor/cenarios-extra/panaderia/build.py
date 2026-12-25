import re
h=open('head0.js').read()
def r(a,b):
    global h
    assert a in h,a
    h=h.replace(a,b)
r("import {drawChar,drawProp,santaHat,beard,CW,CH,INK} from './chars.js';","import {drawChar,drawProp,santaHat,beard,cohete2d,gato,gatoCara,rey,esfuma,silueta,corazon,toy,CW,CH,INK} from './chars.js';")
r("import {clockPlaza,stepPlaza} from './clock.js';","import {panSet,stepPan,SEATS,TOP,CHERRY} from './panaderia.js';");r("NF=1854","NF=1944");r("out,o2,gl,words,wm;","out,o2,gl,wm;")
h=re.sub(r"function C\(who.*?\n\s*const bt",lambda m:"function C(who,key,x,y,z,s,gy,tint){let h=0;for(const c of key)h=(h*31+c.charCodeAt(0))%997;\n  const bt",h,flags=re.S)
r("{gy:gy??0,tint}","{gy:gy===null?undefined:gy??0,tint,s:SC}")
r("JSON.stringify([s.aL,s.aR]).includes('bell')","/tamal|bolsa/.test(JSON.stringify([s.aL,s.aR]))")
r('/400*(o.s||1);','/400*(o.s||1);')
r("g=>drawChar(g,who,p,NOW)","g=>{drawChar(g,who,p,NOW);if(p.van)esfuma(g,p.van);}");r("p.tear||","p.tear||")
open('main.js','w').write(h+open('story.js').read()+open('post.js').read())
