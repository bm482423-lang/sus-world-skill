import numpy as np,subprocess,json
SR=48000;D=1941/30;N=int(round(D*SR))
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
S={k:norm(load(f'a/{k}.mp3')) for k in 'gasp whoosh run kick pop sob dun freeze bang burst bell fireworks poof campana ladrido uva casa suitcase scrape camara ring cohete rewind'.split()}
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
# opening: his own voice on the phone
W('gasp',.05,-13,1.1);W('pop',.1,-13,.9);W('dun',2.22,-9,1);W('pop',3.05,-13,1);W('whoosh',2.98,-15,1.1);W('pop',4.6,-10,1.1)
W('whoosh',5.38,-13,1);W('pop',5.55,-13,1);W('whoosh',6.94,-14,1.1);W('pop',7.1,-11,1)
for i in range(6): tick(7.5+i*.18,-24)
W('whoosh',8.54,-15,1);W('pop',10.42,-12,.9);W('gasp',11.3,-13,1.15);boing(11.36,-20,240);W('poof',11.77,-5,.8);W('kick',11.77,-6,.7);W('dun',12.5,-13,1.1)
W('whoosh',13.2,-14,1);W('pop',13.3,-13,1);W('burst',14.6,-17,1,0,.6);W('dun',15.24,-10,.9)
# Mateo and the rocket
W('whoosh',16.32,-13,1);W('pop',16.6,-12,1.1);steps(16.5,17.8,.2,-19,-.3,.2);W('kick',17.98,-3,.5);W('dun',17.98,-7,.85)
W('whoosh',18.8,-13,1.1);steps(18.9,19.6,.09,-14,-.6,0);thud(19.62,-3);W('whoosh',20.28,-15,1)
W('scrape',21.95,-13,1.2,-.3,.5);W('scrape',22.5,-12,1.0,.3,.6);boing(22.52,-20,170)
W('whoosh',23.35,-10,.85);W('hit',23.95,-6,1.3);tick(23.95,-10);W('gasp',24.2,-16,1.1);W('whoosh',25.06,-14,1);tone(25.3,300,900,.5,-26,'z',dec=1);W('burst',25.8,-15,1.4,0,.5)
W('cohete',26.6,-3,1,0,2.4);W('kick',26.62,-3,.5);W('bang',26.62,-9,.9,0,1.2)
W('campana',28.3,-8,1,0,2.4);W('fireworks',28.6,-14,1)
W('whoosh',28.95,-14,1);W('dun',30.3,-9,.8);W('whoosh',30.86,-13,1.1);steps(30.95,32.05,.09,-14,.7,-.3)
for i in range(4): tone(32.45+i*.14,[941,1209,697,1477][i],[941,1209,697,1477][i],.09,-19,dec=1)
tone(33.15,425,425,.5,-26,dec=.3);W('whoosh',33.94,-13,1);W('pop',34.05,-12,1);W('gasp',35.2,-15,1.15)
W('dun',36.95,-8,.75);W('pop',38.45,-12,1);W('pop',38.7,-12,1.15);ding(38.5,-21)
# what really happened
W('rewind',39.5,-15,1.2,0,.5);W('gasp',39.95,-15,1.15);W('poof',40.45,-9,.8);W('pop',40.95,-11,.9);W('whoosh',41.32,-14,1);W('whoosh',42.88,-14,1);W('pop',43.87,-10,1.1);ding(43.9,-21)
W('whoosh',44.55,-12,.9);W('pop',44.65,-12,.9);W('pop',45.1,-12,1);W('hit',45.3,-9,1);W('whoosh',46.45,-10,.9);W('kick',47.0,-5,.6);W('dun',47.65,-5,.8);W('kick',47.65,-4,.5)
W('whoosh',48.42,-15,1);W('whoosh',50.08,-14,1.1);W('pop',50.88,-12,1.2);W('hit',52.0,-8,1.2);tick(52.0,-10)
W('rewind',52.52,-7,1,0,1.1)
W('pop',53.62,-12,1.1);ding(53.75,-20);W('whoosh',54.72,-14,1);W('cohete',55.72,-6,1.05,.2,1.6);W('whoosh',56.22,-15,1);W('fireworks',56.75,-10,1);W('pop',57.46,-11,1.2);W('fireworks',57.84,-9,.95,.2)
ringp(59.0,-9);ringp(60.5,-12);ringp(62.0,-12);ringp(63.5,-12,.45)
W('pop',61.52,-11);W('pop',62.2,-11,1.25);W('hit',63.98,-11,1.2);W('pop',64.12,-13,.9)
# ambience: changes with the place
amb=load('a/olas.mp3');amb*=.09/np.sqrt((amb**2).mean())
L=len(amb);cf=SR;loop=amb.copy();loop[:cf]=amb[:cf]*np.linspace(0,1,cf)[:,None]+amb[-cf:]*np.linspace(1,0,cf)[:,None];loop=loop[:-cf]
A=np.tile(loop,(int(N/len(loop))+2,1))[:N].copy()
T=np.arange(N)/SR
def env(P):return np.interp(T,[p[0] for p in P],[p[1] for p in P])
A*=env([(0,.45),(5.4,.6),(12,.45),(16.4,.6),(23,.45),(26.6,.3),(29,.5),(34,.3),(44.5,.12),(48.5,.35),(52.5,.2),(53.6,.6),(58.8,.6),(D,.45)])[:,None]
# music: story arc + hard drops
m=load('a/music.mp3');_e=np.abs(m).max(1);m=m[max(0,np.argmax(_e>.03)-480):][:N];m=np.pad(m,((0,N-len(m)),(0,0)));m*=.1/np.sqrt((m**2).mean())
# the generated music has a quiet middle and a loud end: level it (2 s window) before the story arc
_r=np.sqrt(np.convolve((m**2).mean(1)[::480],np.ones(200)/200,'same'));_g=np.clip((.1/np.maximum(_r,.01))**.75,.4,3);m=m*np.interp(np.arange(N),np.arange(len(_g))*480,_g)[:,None]
M=env([(0,1.2),(2.2,.9),(5.4,1.1),(8.6,1.15),(11.7,1.1),(11.77,.35),(13.2,.8),(16.4,1.1),(20.3,1.05),(23.3,1.15),(25.1,.7),(26.2,.5),(26.7,1.2),(28.1,.8),(29,.6),(30.9,1),(34,.8),(36.8,.75),(36.95,.12),(38.4,.35),(39.6,.6),(44.6,.7),(46.4,.8),(47.65,1.05),(48.5,.4),(50.1,.4),(52.5,.5),(53.6,1.1),(57.8,1.25),(58.8,.9),(59.0,.35),(60.7,.9),(63.7,1.1),(D,1.2)])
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
