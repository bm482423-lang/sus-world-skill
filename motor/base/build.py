# head0 + vivo + luz + story + post -> main.js. The number of frames is in the file NF
import os
NF=open('NF').read().strip();h=open('head0.js').read()
def r(a,b):
    global h
    assert a in h,a
    h=h.replace(a,b)
r("import {drawChar,drawProp,santaHat,beard,CW,CH,INK} from './chars.js';","import {drawChar,drawProp,santaHat,beard,LOOKS,CW,CH,INK} from './chars.js';")
r("import {clockPlaza,stepPlaza} from './clock.js';","");r("NF=1854","NF="+NF);r("out,o2,gl,words,wm;","out,o2,gl,wm;")
r("{gy:gy??0,tint}","{gy:gy===null?undefined:gy??0,tint:s.tint||tint,s:SC,rz:s.rz}")
open('main.js','w').write(h+''.join(open(f).read()+'\n' for f in('vivo.js','luz.js','story.js','post.js')))
