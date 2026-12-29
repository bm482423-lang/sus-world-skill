# python3 mix.py [music gain in dB, 0]. Only this video's sounds; the library is sonido.py
import sys
from sonido import *
# effects: put(file,t,dB,speed,pan -1..1,maxd=seconds) steps(from,to,every,dB) tone(t,f0,f1,d,dB) latido(a,b,every0,every1,dB) zumbido(a,b,Hz,dB) tick ding boing bubbles
put('dun',.02,-15,.75);put('whoosh',72,-18)
latido(41,44,.9,.5,-14);zumbido(24,43,46,-20)
# ambience that never stops (wind, fire, rain): bucle(file)*env([(t,level)...])
A=bucle('a/viento.mp3')*env([(0,.15),(24,.4),(43.9,.6),(44,0),(45,.5),(D,.15)])[:,None]
# music: (file, in, out, fade in, fade out, dB, start inside the file). Between them, silence
CUES=[]
# total silences: (from, to, level 0.02)
Z=[(43,44,.02)]
final(CUES,A,Z,float(sys.argv[1]) if len(sys.argv)>1 else 0)
