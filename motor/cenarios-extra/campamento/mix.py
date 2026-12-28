import sys
GG=float(sys.argv[1])
import numpy as np,subprocess,json,re
SR=48000;D=2214/30;N=int(round(D*SR))
def load(f,rate=1.0,af=None):
    a=['ffmpeg','-nostdin','-v','error','-i',f]
    fl=[]
    if rate!=1: fl.append(f'asetrate=44100*{rate},aresample=48000')
    if af: fl.append(af)
    if fl:a+=['-af',','.join(fl)]
    x=np.frombuffer(subprocess.run(a+['-f','f32le','-ac','2','-ar','48000','-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy();return x
def norm(x,p=.9):
    # trim leading silence so hits land on the frame
    e=np.abs(x).max(1);i=np.argmax(e>e.max()*.06);x=x[max(0,i-96):];return x*(p/np.abs(x).max())
db=lambda d:10**(d/20)
S={k:norm(load(f'a/{k}.mp3')) for k in 'gasp whoosh pop dun hit tapa nieve cruje paso crayon canta_mal opera1 poof burst susto glass freeze sob ronquido cascara chillido apagafuego patitas fall toc lona'.split()}
fx=np.zeros((N,2),np.float32)
def put(k,t,g,rate=1,pan=0,maxd=None):
    x=S[k] if rate==1 else norm(load(f'a/{k}.mp3',rate));x=x.copy()
    if maxd: n=int(maxd*SR);x=x[:n];f=min(len(x),2400);x[-f:]*=np.linspace(1,0,f)[:,None]
    x=x*db(g)*np.array([min(1,1-pan),min(1,1+pan)]);i=int(t*SR);x=x[:max(0,N-i)];fx[i:i+len(x)]+=x
def tone(t,f0,f1,d,g,kind='sine',pan=0,dec=4):
    n=int(d*SR);u=np.arange(n)/SR;f=f0*(f1/f0)**(u/d);ph=2*np.pi*np.cumsum(f)/SR;y=np.sin(ph)+(.3*np.sin(2*ph)+.12*np.sin(3*ph) if kind!='sine' else 0)
    y*=np.exp(-dec*u/d)*np.minimum(1,u/.004)*np.minimum(1,(d-u)/.01)*db(g);i=int(t*SR);y=y[:N-i];fx[i:i+len(y)]+=np.stack([y*min(1,1-pan),y*min(1,1+pan)],1)
def boing(t,g,f=190): 
    n=int(.42*SR);u=np.arange(n)/SR;y=np.sin(2*np.pi*(f*u+ (26*np.sin(2*np.pi*13*u)/(2*np.pi*3))*np.exp(-5*u)))*np.exp(-8*u)*db(g);i=int(t*SR);fx[i:i+n]+=y[:N-i,None][:n]
def steps(a,b,sp,g,pan0=0,pan1=0):
    r=np.random.default_rng(int(a*100));t=a
    while t<b:
        n=int(.05*SR);y=r.normal(0,1,n)*np.exp(-np.arange(n)/SR*90);y=np.convolve(y,np.ones(14)/14,'same')*db(g+r.uniform(-2,2));p=pan0+(pan1-pan0)*(t-a)/(b-a);i=int(t*SR);fx[i:i+n]+=np.stack([y*(1-max(0,p)),y*(1+min(0,p))],1);t+=sp*r.uniform(.92,1.08)
W=put
def tick(t,g,p=0): tone(t,2600,2200,.03,g,pan=p);tone(t+.004,900,700,.04,g-4,pan=p)
def ding(t,g=-19):
    for i,f in enumerate((1320,1660,1980,2640)): tone(t+i*.05,f,f*1.01,.35,g,dec=6)
def bubbles(a,b,g):  # pot on the stove, soft
    r=np.random.default_rng(5);t=a
    while t<b: f=r.uniform(260,520);tone(t,f,f*1.7,.07,g+r.uniform(-4,2),pan=r.uniform(0,.3),dec=5);t+=r.uniform(.07,.2)
def latido(a,b,sp0,sp1,g):  # heartbeat, faster and faster
    t=a
    while t<b: k=(t-a)/(b-a);tone(t,62,44,.16,g,dec=5);tone(t+.17,54,40,.18,g-4,dec=5);t+=sp0+(sp1-sp0)*k
def zumbido(a,b,f,g):  # low drone that swells
    n=int((b-a)*SR);u=np.arange(n)/SR;y=(np.sin(2*np.pi*f*u)+.6*np.sin(2*np.pi*f*1.06*u)+.25*np.sin(2*np.pi*f*2.02*u))*np.sin(np.pi*np.minimum(1,u/(b-a)))**.7*db(g);i=int(a*SR);fx[i:i+n]+=y[:N-i,None]
# 1 the lie: the egg cracks under the cap
W('dun',.02,-15,.75);put('cascara',.75,-11,maxd=1.1);put('cascara',2.75,-8,1.1,maxd=1.0);put('cascara',3.72,-3,.9,maxd=1.3);W('susto',3.8,-20,1.2)
W('nieve',4.72,-14,1.5,0,.25)
for i in range(6): W('paso',4.5+i*.2,-20,1.0,.5-i*.05)
put('cascara',9.3,-6,1.15,maxd=.8);W('toc',10.58,-14,1.5);W('gasp',11.45,-19,1.1)
for i in range(7): W('toc',12.35+i*.36+(i%2)*.09,-19,2.0,-.3 if i%2 else .3)
put('patitas',13.2,-15,1.3,maxd=1.9)
# 2 before
W('whoosh',15.3,-19,.9);W('pop',18.98,-20,.9);W('whoosh',19.55,-25,1.2);W('nieve',20.1,-20,1.4,0,.25)
W('whoosh',20.93,-19,1.1);W('dun',23.62,-9,.6)
for i in range(10): W('paso',24.9+i*.26,-19,1.2,-.3+i*.06)
W('nieve',28.1,-17,1.5,0,.25);W('cascara',28.45,-15,1.3);W('dun',29.95,-9,.55)
put('patitas',31.0,-6,1.05,-.5,maxd=2.0)
# 3 night
for i in range(5): W('paso',33.0+i*.18,-21,1.2,-.2)
W('nieve',37.35,-12,1.0,-.2,.4);W('apagafuego',37.58,-2);W('poof',37.62,-13,.7)
zumbido(39.9,42.9,46,-20);W('whoosh',40.1,-20,.7)
for i in range(8): W('paso',42.95+i*.13,-13,1.4,.3-i*.07)
W('fall',43.98,-9);W('hit',44.12,-8,.7);W('nieve',44.15,-11,.8,0,.5)
for t in(44.75,45.05): W('nieve',t,-20,1.2,-.3,.25)
put('patitas',45.2,-19,1.3,-.3,maxd=.5)
for i in range(6): W('paso',46.25+i*.17,-16,1.4,-.1-i*.05)
W('lona',46.95,-14)
for t in(48.9,51.2): W('ronquido',t,-23,1.0,-.35,1.2)
for i in range(5): W('paso',55.0+i*.17,-20,1.3,-.4)
W('nieve',56.35,-18,1.4,-.4,.3)
# 4 the eyes in silence, then the beak
tone(59.95,96,92,.42,-25,dec=2)
W('burst',60.42,-13,.6);W('dun',60.42,-3,.6);W('hit',60.43,-6,.6);put('chillido',60.40,-1,.8,maxd=1.0);W('gasp',60.95,-20,1.0)
latido(64.2,66.2,.8,1.1,-14)
for i in range(5): W('paso',66.3+i*.22,-20,1.0,.5-i*.05)
put('patitas',71.2,-14,1.2,maxd=.5);W('dun',71.32,-12,.6)
W('whoosh',72.28,-18,1.0);put('cascara',72.95,-9,maxd=.75)
# ambience: fire by day, wind that grows, nothing at the reveal
T=np.arange(N)/SR
def env(P):return np.interp(T,[p[0] for p in P],[p[1] for p in P])
def bucle(f):
    q=load(f);q*=.09/np.sqrt((q**2).mean());cf=SR;l=q.copy();l[:cf]=q[:cf]*np.linspace(0,1,cf)[:,None]+q[-cf:]*np.linspace(1,0,cf)[:,None];l=l[:-cf];return np.tile(l,(int(N/len(l))+2,1))[:N].copy()
A=bucle('a/camp.mp3')*env([(0,.3),(15.2,.25),(15.5,.4),(24.5,.25),(28,.05),(33,.15),(36.5,.45),(37.55,.45),(37.7,0),(72.3,0),(72.6,.3),(D,.3)])[:,None]
A+=bucle('a/viento.mp3')*env([(0,.15),(9,.3),(15.2,.3),(15.5,.05),(21,.4),(29.7,.45),(32.5,.75),(37.6,.6),(39.8,.85),(48,.6),(52,.5),(55,.35),(58.8,.25),(59.1,0),(61.8,0),(63.5,.45),(72.3,.4),(72.7,.15),(D,.15)])[:,None]
# music: one cue per scene, silence everywhere else. (file, enters, leaves, fade in, fade out, dB, start in the file)
CUES=[('m1sospecha',0,9.35,.02,.08,-1,0),('m1sospecha',12.3,15.25,.3,.15,0,12),('m2ternura',15.35,20.95,.4,.12,0,0),('m3amenaza',24.8,29.7,.8,.06,-1,1.5),('m3amenaza',32.95,40.0,.6,.15,1,12.5),('m4carrera',42.9,47.3,.03,.5,2,0),('m5noche',48.1,54.6,.8,1.2,-1,2),('m6bicho',63.9,66.5,.05,.7,1,6.4),('m6bicho',71.3,72.3,.03,.1,0,13),('m1sospecha',72.35,D,.2,.02,-2,12)]
m=np.zeros((N,2),np.float32)
for f,t0,t1,fi,fo,g,o in CUES:
    x=load(f'a/{f}.mp3');e=np.abs(x).max(1);x=x[max(0,int(np.argmax(e>e.max()*.05))-96)+int(o*SR):][:int((t1-t0)*SR)]
    if len(x)<int((t1-t0)*SR)-SR//10:print('CURTA',f,t0,len(x)/SR)
    b=np.fft.rfft(x,axis=0);q=np.fft.rfftfreq(len(x),1/SR);y=np.fft.irfft(b*((q>200)&(q<4000))[:,None],len(x),axis=0)
    x=x*min(.05/np.sqrt((y**2).mean()),.16/np.sqrt((x**2).mean()))*db(g)  # same loudness on a phone, then the scene's own level
    n=len(x);x=x*(np.minimum(1,np.arange(n)/(fi*SR))*np.minimum(1,np.arange(n)[::-1]/(fo*SR)))[:,None];i=int(t0*SR);x=x[:N-i];m[i:i+len(x)]+=x.astype(np.float32)
M=1
v=load('a/voice2.wav')[:N];v=np.pad(v,((0,max(0,N-len(v))),(0,0)));v*=.13/np.sqrt((v[np.abs(v[:,0])>.004]**2).mean())
# small room/plaza reflections so the voice is not bone dry
wet=np.zeros_like(v)
for d,g in((.017,.10),(.029,.075),(.047,.055),(.083,.035)):
    k=int(d*SR);wet[k:]+=v[:-k][:,::-1]*g
v=v+wet
# voice clarity: less low rumble, a little presence
def eq(x,f): 
    X=np.fft.rfft(x,axis=0);q=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X*f(q)[:,None],len(x),axis=0).astype(np.float32)
bell=lambda q,f0,w,g:10**(g/20*np.exp(-.5*(np.log2(np.maximum(q,1)/f0)/w)**2))
_c=np.convolve(np.abs(v[:,0]),np.ones(2400)/2400,'same');v=v*np.clip((.07/np.maximum(_c,.012))**.35,.75,1.5)[:,None]  # evens out quiet words
v=eq(v,lambda q:np.clip((q-50)/50,0,1)*bell(q,2800,.8,2.5))
m=eq(m,lambda q:bell(q,2200,1.3,-9))  # hole in the music where the words live
# duck music and effects under voice: the gain drops 80 ms before a word and comes back slowly
a=np.abs(v[:,0]);h=480;a=a[:len(a)//h*h].reshape(-1,h).max(1);on=(a>.03).astype(float)
on=np.array([on[max(0,i-25):i+9].max() for i in range(len(on))]);on=np.convolve(np.pad(on,8,'edge'),np.ones(17)/17,'valid')
duck=np.interp(np.arange(N),np.arange(len(on))*h+h/2,on)
MUS=m*(db(GG)*10**(-7*duck/20))[:,None]
SFX=fx*1.08*(10**(-10.5*duck/20))[:,None]
AMB=A*.72*(10**(-14*duck/20))[:,None]  # fire, wind, crowd: constant sounds mask speech, so they drop the most
import voicecheck;voicecheck.check(v,MUS,SFX,AMB)
mix=v+MUS+SFX+AMB

_z=np.interp(T,[59.3,59.45,59.9,59.95,60.36,60.4],[1,.02,.02,.5,.5,1]);mix=mix*_z[:,None]  # half a second of nothing, the eyes open, then the beak
x=np.tanh(mix*1.4)/1.2
x.astype(np.float32).tofile('mix.f32')
for n,q in(('voz',v),('musica',MUS),('sfx',SFX),('amb',AMB)):print(n,round(20*np.log10(np.sqrt((q**2).mean())+1e-9),1))
MUS.astype(np.float32).tofile('mus.f32')
# one fixed gain up to -14 LUFS, so the silences stay silent
def lufs(f,o=''): return float(re.findall(r'I: +(-?[\d.]+) LUFS',subprocess.run(f'ffmpeg -nostdin {o} -i {f} -af ebur128 -f null - 2>&1',shell=True,capture_output=True,text=True).stdout)[-1])
_g=-14-lufs('mix.f32','-f f32le -ar 48000 -ac 2')
for _ in range(2):
    subprocess.run(f'ffmpeg -nostdin -v error -y -f f32le -ar 48000 -ac 2 -i mix.f32 -af volume={_g}dB,alimiter=limit=0.84:level=0 -ar 48000 mix.wav',shell=True);_g+=-14-lufs('mix.wav')
print(subprocess.run('ffmpeg -nostdin -i mix.wav -af ebur128=peak=true -f null - 2>&1|tail -12|grep -E "I:|Peak:|LRA:"',shell=True,capture_output=True,text=True).stdout, N/SR)
