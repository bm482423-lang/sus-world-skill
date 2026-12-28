h=open('head0.js').read()
def r(a,b):
    global h
    assert a in h,a
    h=h.replace(a,b)
r("import {drawChar,drawProp,santaHat,beard,CW,CH,INK} from './chars.js';","import {drawChar,drawProp,santaHat,beard,LOOKS,CW,CH,INK} from './chars.js';")
r("import {clockPlaza,stepPlaza} from './clock.js';","import {igluSet,stepIglu,TX,MX,MZ,CAJA,NS,arcoP,SITIO} from './iglu.js';\nimport {punta} from './dibujos.js';");r("NF=1854","NF=2247");r("out,o2,gl,words,wm;","out,o2,gl,wm;")
r("{gy:gy??0,tint}","{gy:gy===null?undefined:gy??0,tint:s.tint||tint,s:SC,rz:s.rz}")
open('main.js','w').write(h+open('vivo.js').read()+open('story.js').read()+open('post.js').read())
