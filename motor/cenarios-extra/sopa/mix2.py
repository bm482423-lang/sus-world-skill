import numpy as np,subprocess,json,re
SR=48000;D=2238/30;N=int(round(D*SR))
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
S={k:norm(load(f'a/{k}.mp3')) for k in 'gasp whoosh pop dun hit kick tapa nieve puerta cuchara sorbo pasosm splash cruje gallo toc paso'.split()}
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
# 1 dusk
W('dun',.02,-13,.8);W('whoosh',1.5,-19,.9);W('tapa',2.45,-15,1.2);W('paso',3.95,-9,.8)
W('gasp',6.02,-15,1.1);W('hit',6.52,-9,1.1);W('splash',6.54,-13,1.2,-.1,.7);W('nieve',8.05,-15,1,.2,.8);W('pop',9.42,-14);ding(9.75,-25)
# scraping the pot, shaking an empty shaker (as low as the scraping)
for i in range(4): tone(10.95+i*.19,2300,2700,.09,-33,dec=3)
for i in range(4): tone(11.85+i*.21,3100,2900,.04,-35)
W('tapa',12.2,-30,1.6)
# 2 morning
W('gallo',13.0,-15,1,0,1.3);W('whoosh',12.95,-15,1);W('dun',17.2,-11,1);W('nieve',18.3,-16,1,.2,.7);W('gasp',20.0,-17,.8);W('dun',22.5,-13,.8)
# 3 cooking
bubbles(24.0,29.0,-29)
for a in (25.97,26.92,28.67): W('splash',a,-17,1.5,.1,.35);W('pop',a-.4,-18,1.2)
# 4 night: steps, soup, spoon
for i,a in enumerate((30.75,31.35,31.95,32.5)): W('paso',a,-6+i*1.0,.9)
W('sorbo',34.15,-8,.9,0,.95);W('sorbo',36.2,-8,.9,0,.85);W('tapa',34.87,-12,.9);W('tapa',36.92,-12,.9);W('sorbo',39.3,-15,1.05,0,.35)
W('cuchara',40.95,-1.5,1)
# 5 inside
for a in (41.75,42.45,43.15): W('toc',a,-1,.85)
W('puerta',44.15,-5,.9,.2,1.6);W('cruje',45.6,-17,.8,.2,.8)
W('tapa',51.3,-6,1.1);ding(52.0,-27)
for i in range(4): tone(55.3+i*.21,3600,3000,.05,-26);W('nieve',55.3+i*.21,-26,1.8,0,.1)
W('sorbo',56.95,-3,.8,.15,1.45);W('pop',58.42,-10,.8);ding(58.5,-17)
# 6 notes
W('whoosh',59.05,-15,1)
for a in (62.2,63.2,65.6): W('pop',a,-15,1.1)
boing(66.95,-20,200)
# 7 dusk
W('whoosh',68.1,-16,1)
for a in (68.2,68.86,70.56,71.3): W('pop',a,-15,1.05)
W('pop',69.58,-12,1.2);W('pop',71.9,-11,1.2);ding(71.9,-22);W('dun',73.5,-15,.8)
# ambience: changes with the place
T=np.arange(N)/SR
def env(P):return np.interp(T,[p[0] for p in P],[p[1] for p in P])
def bucle(f):
    q=load(f);q*=.09/np.sqrt((q**2).mean());cf=SR;l=q.copy();l[:cf]=q[:cf]*np.linspace(0,1,cf)[:,None]+q[-cf:]*np.linspace(1,0,cf)[:,None];l=l[:-cf];return np.tile(l,(int(N/len(l))+2,1))[:N].copy()
A=bucle('a/viento.mp3')*env([(0,.45),(10.2,.45),(11.1,.05),(12.9,.05),(13.1,.25),(23.6,.25),(24.5,0),(28.9,0),(30.2,.7),(41.3,.8),(41.45,.3),(44.1,.3),(45,.7),(48.7,.5),(48.9,0),(49.95,0),(50.4,.3),(54,.2),(59,.2),(59.2,.25),(68,.25),(68.2,.45),(D,.45)])[:,None]
# music: story arc + hard drops
m=load('a/music.mp3');_e=np.abs(m).max(1);m=m[max(0,np.argmax(_e>.03)-480):][:N];m=np.pad(m,((0,N-len(m)),(0,0)));m*=.1/np.sqrt((m**2).mean())
# the generated music has a quiet middle and a loud end: level it (2 s window) before the story arc
_r=np.sqrt(np.convolve((m**2).mean(1)[::480],np.ones(200)/200,'same'));_g=np.clip((.1/np.maximum(_r,.01))**.75,.4,3);m=m*np.interp(np.arange(N),np.arange(len(_g))*480,_g)[:,None]
M=env([(0,1.1),(3.9,1),(4.5,.45),(5.4,.5),(5.6,1),(11.6,.95),(11.9,.6),(12.9,.6),(13.1,1),(16.1,.9),(17.1,.35),(18.8,.35),(19,.75),(22.6,.6),(22.9,.2),(23.5,.3),(23.9,1.05),(28.2,1),(29.9,.5),(30.5,.12),(32.6,.12),(33,.55),(39.2,.5),(40.3,.15),(40.6,0),(44.1,0),(45,.35),(48.5,.45),(48.9,0),(50,0),(51,.25),(51.5,.12),(53.4,.08),(54.7,.12),(55,.7),(56.3,.9),(58,1),(58.4,1.35),(59,1.2),(62,1),(65.4,.8),(67.1,.7),(68.1,1),(70.4,1),(72.5,.9),(D,1.1)])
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
m=eq(m,lambda q:bell(q,2000,1.1,-5))  # hole in the music where the words live
# duck music and effects under voice: the gain drops 80 ms before a word and comes back slowly
a=np.abs(v[:,0]);h=480;a=a[:len(a)//h*h].reshape(-1,h).max(1);on=(a>.03).astype(float)
on=np.array([on[max(0,i-25):i+9].max() for i in range(len(on))]);on=np.convolve(np.pad(on,8,'edge'),np.ones(17)/17,'valid')
duck=np.interp(np.arange(N),np.arange(len(on))*h+h/2,on)
MUS=m*(M*db(4.2)*10**(-9*duck/20))[:,None]*.95*1.2
SFX=fx*1.08*(10**(-10.5*duck/20))[:,None]
AMB=A*.72*(10**(-14*duck/20))[:,None]  # fire, wind, crowd: constant sounds mask speech, so they drop the most
import voicecheck;voicecheck.check(v,MUS,SFX,AMB)
mix=v+MUS+SFX+AMB

_z=np.interp(T,[48.86,48.95,49.9,49.96],[1,0,0,1]);mix=mix*_z[:,None]  # a second of nothing before the reveal
x=np.tanh(mix*1.4)/1.2
x.astype(np.float32).tofile('mix.f32')
for n,q in(('voz',v),('musica',MUS),('sfx',SFX),('amb',AMB)):print(n,round(20*np.log10(np.sqrt((q**2).mean())+1e-9),1))
b=load('a/music.mp3');print('music env',[round(20*np.log10(np.sqrt((b[i*SR*2:(i+1)*SR*2]**2).mean())+1e-9)) for i in range(30)])
# one fixed gain up to -14 LUFS, so the silences stay silent
def lufs(f,o=''): return float(re.findall(r'I: +(-?[\d.]+) LUFS',subprocess.run(f'ffmpeg -nostdin {o} -i {f} -af ebur128 -f null - 2>&1',shell=True,capture_output=True,text=True).stdout)[-1])
_g=-14-lufs('mix.f32','-f f32le -ar 48000 -ac 2')
for _ in range(2):
    subprocess.run(f'ffmpeg -nostdin -v error -y -f f32le -ar 48000 -ac 2 -i mix.f32 -af volume={_g}dB,alimiter=limit=0.84:level=0 -ar 48000 mix.wav',shell=True);_g+=-14-lufs('mix.wav')
print(subprocess.run('ffmpeg -nostdin -i mix.wav -af ebur128=peak=true -f null - 2>&1|tail -12|grep -E "I:|Peak:|LRA:"',shell=True,capture_output=True,text=True).stdout, N/SR)
