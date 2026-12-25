import numpy as np,subprocess,json
SR=48000;D=1944/30;N=int(round(D*SR))
def load(f,rate=1.0,af=None):
    a=['ffmpeg','-v','error','-i',f]
    fl=[]
    if rate!=1: fl.append(f'asetrate=44100*{rate},aresample=48000')
    if af: fl.append(af)
    if fl:a+=['-af',','.join(fl)]
    x=np.frombuffer(subprocess.run(a+['-f','f32le','-ac','2','-ar','48000','-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy();return x
def norm(x,p=.9):
    # trim leading silence so hits land on the frame
    e=np.abs(x).max(1);i=np.argmax(e>e.max()*.06);x=x[max(0,i-96):];return x*(p/np.abs(x).max())
db=lambda d:10**(d/20)
S={k:norm(load(f'a/{k}.mp3')) for k in 'gasp whoosh run kick pop sob dun freeze bang burst bell fireworks poof campana ladrido uva casa suitcase scrape camara ring cohete rewind miau splash apaga esfuma muerde otromundo lever'.split()}
click=S['suitcase'];_j=np.argmax(np.abs(click).max(1));click=click[max(0,_j-300):];click.astype(np.float32).tofile('hit.f32');subprocess.run('ffmpeg -v error -y -f f32le -ar 48000 -ac 2 -i hit.f32 -ar 44100 -b:a 192k a/hit.mp3',shell=True);S['hit']=norm(load('a/hit.mp3'))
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
def grape(t,g=-9): W('uva',t,g,1.1,0,.8)
def thud(t,g=0): W('kick',t,-4+g,.6);W('hit',t,-9+g,.9)
def snap(t,g=-5): W('camara',t,g,1,0,1.1);tone(t+.02,3200,1200,.12,g-14)
def ringp(t,g,d=.95): W('ring',t,g,1,-.3,d)
def poofin(t,g=-7): W('esfuma',t,g,1);W('poof',t+.05,g-4,1)
def back_(t): W('esfuma',t,-9,1.35);W('pop',t+.12,-9,1.2);ding(t+.15,-19)
def bite(t,g=-5): W('muerde',t+.34,g,1);W('muerde',t+.5,g-2,1.12)
W('pop',.05,-12,1);W('esfuma',.05,-12,1.2);W('gasp',.1,-13,1.1);W('whoosh',1.15,-14,1.1);W('pop',1.6,-11,1.3)
poofin(1.98,-5);W('dun',2.4,-9,.9);W('whoosh',3.0,-14,1);W('whoosh',3.7,-14,1.15);W('pop',4.35,-13,.7);W('whoosh',5.5,-14,1);tick(6.1,-14);back_(7.25);boing(7.85,-21,220);W('kick',8.35,-14,.7)
W('dun',8.55,-9,.8);W('gasp',9.4,-15,.8);W('whoosh',10.25,-14,.9);W('pop',12.2,-10,1);poofin(13.35,-12);W('pop',14.05,-10,1.2);ding(14.95,-20)
W('kick',15.6,-14,.8);boing(15.9,-22,260)
for i,z in enumerate([17.5,17.62,17.95,18.1,18.42,18.55]): W('pop',z,-13,1.25+.06*i)
for z in (17.72,18.2,18.66): W('whoosh',z,-15,1.4);bite(z,-4)
W('gasp',17.6,-12,1.05);W('dun',19.05,-8,.85);W('pop',19.65,-11,1);W('kick',19.8,-12,1);W('whoosh',21.3,-13,1);W('pop',21.4,-10,.7);W('pop',22.1,-11,1)
W('dun',22.85,-7,.75);W('scrape',23.3,-15,.8,.3);W('whoosh',24.83,-14,1)
for i in range(6): W('pop',26.2+i*.14,-14,1+i*.07)
W('rewind',27.6,-14,1.2,0,.5);[W('pop',27.8+i*.35,-14,1.2) for i in range(6)];bite(27.9,-13);bite(28.9,-13);ding(30.42,-18);W('esfuma',31.25,-11,.8);W('whoosh',32.3,-15,.9);W('glass',33.2,-17,1.2,0,.5)
W('whoosh',34.13,-14,1);W('pop',35.7,-11,1.1);tick(36.2,-14);W('pop',36.72,-10,1.3);poofin(37.15,-5);W('gasp',37.3,-12,1.1);W('otromundo',37.6,-3,1);W('dun',38.75,-10,.7)
W('sob',39.0,-13,1.1);W('whoosh',39.36,-12,1);W('whoosh',40.02,-12,1.1);[(W('camara',z,-14,1,0,.4),W('whoosh',z,-13,1.2)) for z in (40.62,41.03,41.44)];W('kick',41.2,-9,1);W('whoosh',41.86,-13,.9)
bite(42.2,-7);W('sob',42.95,-13,1);W('dun',43.55,-7,.8)
W('rewind',44.35,-13,1.2,0,.5);W('pop',44.55,-11,1.1);W('pop',45.6,-10,.9);W('kick',45.62,-12,.9);W('whoosh',46.55,-14,1);W('pop',47.0,-10,.75);W('uva',47.72,-18,1.3,0,.4);poofin(48.03,-9)
W('otromundo',48.55,-12,1.25);W('whoosh',49.1,-15,1);W('pop',50.0,-10,1.2);back_(50.58);W('bell',50.95,-10,1);W('gasp',50.7,-14,1.2);W('whoosh',51.95,-14,1);W('dun',52.45,-9,.8);W('gasp',53.2,-14,.9)
W('pop',53.85,-14,1.1);W('whoosh',55.72,-14,1);tick(56.15,-14);back_(56.88);W('bell',57.0,-11,1.1);W('fireworks',57.35,-15,1);W('burst',57.35,-13,1.1,0,1)
for i,z in enumerate([58.25,58.5,58.75,59.0,59.3,59.55]): tone(z,1900+i*90,2100+i*90,.16,-18,dec=5);tone(z+.05,2500+i*90,2600+i*90,.2,-20,dec=5)
W('pop',60.1,-12,1);W('pop',60.94,-10,1);W('pop',61.7,-10,1.2);W('fireworks',61.0,-18,1)
W('rewind',63.42,-16,1.1,0,.4);W('pop',63.9,-11,1.3);W('esfuma',64.1,-9,1)
# ambience: changes with the place
amb=load('a/plaza.mp3');amb*=.09/np.sqrt((amb**2).mean())
L=len(amb);cf=SR;loop=amb.copy();loop[:cf]=amb[:cf]*np.linspace(0,1,cf)[:,None]+amb[-cf:]*np.linspace(1,0,cf)[:,None];loop=loop[:-cf]
A=np.tile(loop,(int(N/len(loop))+2,1))[:N].copy()
T=np.arange(N)/SR
def env(P):return np.interp(T,[p[0] for p in P],[p[1] for p in P])
A*=env([(0,.45),(1.9,.45),(2.3,.25),(7.2,.25),(7.6,.45),(8.5,.3),(15.6,.45),(16.7,.3),(17.4,.12),(24.8,.2),(27.7,.4),(31.2,.3),(34.1,.2),(37.2,.2),(37.7,.02),(44.4,.02),(44.6,.4),(47.7,.15),(48.6,.02),(50.5,.02),(50.9,.5),(52.4,.2),(56.8,.2),(57.3,.6),(63.4,.6),(63.6,.45),(D,.45)])[:,None]
# music: story arc + hard drops
m=load('a/music.mp3');_e=np.abs(m).max(1);m=m[max(0,np.argmax(_e>.03)-480):][:N];m=np.pad(m,((0,N-len(m)),(0,0)));m*=.1/np.sqrt((m**2).mean())
# the generated music has a quiet middle and a loud end: level it (2 s window) before the story arc
_r=np.sqrt(np.convolve((m**2).mean(1)[::480],np.ones(200)/200,'same'));_g=np.clip((.1/np.maximum(_r,.01))**.75,.4,3);m=m*np.interp(np.arange(N),np.arange(len(_g))*480,_g)[:,None]
M=env([(0,1.1),(1.9,1.0),(2.1,.45),(4.8,.55),(7.2,.6),(7.4,1.15),(8.4,1.0),(8.55,.55),(15.5,.7),(15.7,1.1),(16.5,1.0),(16.8,.3),(19.3,.3),(19.5,.7),(24.8,.8),(27.7,1.0),(31.2,.9),(34.1,.7),(37.1,.9),(37.3,.15),(38.4,.35),(41.8,.8),(43.5,1.1),(44.4,.8),(47.7,.6),(48.7,.5),(50.4,.7),(50.6,1.25),(52.3,1.0),(52.5,.4),(55.6,.6),(56.8,.6),(56.95,1.3),(60,1.1),(63.4,1.0),(D,1.1)])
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
MUS=m*(M*db(1.2)*10**(-9*duck/20))[:,None]*.95*1.35
SFX=fx*1.3*(10**(-10.5*duck/20))[:,None]
AMB=A*.8*(10**(-14*duck/20))[:,None]  # fire, wind, crowd: constant sounds mask speech, so they drop the most
import voicecheck;voicecheck.check(v,MUS,SFX,AMB)
mix=v+MUS+SFX+AMB

x=np.tanh(mix*1.4)/1.2
x.astype(np.float32).tofile('mix.f32')
for n,q in(('voz',v),('musica',MUS),('sfx',SFX),('amb',AMB)):print(n,round(20*np.log10(np.sqrt((q**2).mean())+1e-9),1))
b=load('a/music.mp3');print('music env',[round(20*np.log10(np.sqrt((b[i*SR*2:(i+1)*SR*2]**2).mean())+1e-9)) for i in range(30)])
subprocess.run('ffmpeg -v error -y -f f32le -ar 48000 -ac 2 -i mix.f32 -af loudnorm=I=-14:TP=-1.2:LRA=9,volume=0.2dB,alimiter=limit=0.84:level=0 -ar 48000 mix.wav',shell=True)
print(subprocess.run('ffmpeg -i mix.wav -af ebur128=peak=true -f null - 2>&1|tail -12|grep -E "I:|Peak:|LRA:"',shell=True,capture_output=True,text=True).stdout, N/SR)
