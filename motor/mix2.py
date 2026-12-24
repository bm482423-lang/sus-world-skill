import numpy as np,subprocess,json
SR=48000;D=1688/30;N=int(round(D*SR))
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
S={k:norm(load(f'a/{k}.mp3')) for k in 'glass gasp whoosh run kick pop sob dun freeze fall scrape bang skycrack burst ball vortex'.split()}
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
W('whoosh',.82,-11,1.1);W('bang',1.5,-7,1.05,0,.9);W('dun',1.6,-9,1.1);W('gasp',1.75,-14,1.1,-.2)
W('whoosh',2.36,-16,1);W('bang',3.26,-3,1.0);W('bang',4.3,-4,.94,.2);W('kick',3.32,-14,.8)
W('whoosh',4.98,-11,.95);W('pop',5.3,-16);W('whoosh',6.7,-18,.8);W('dun',7.12,-12,.8);W('pop',7.12,-12,.7)
W('whoosh',9.5,-14,.9);W('ball',9.3,-2,.95,.2);W('dun',10.9,-9,.75);W('ball',11.3,-9,.8,-.2,1.2)
W('whoosh',12.36,-10,.95);W('run',12.6,-18,1);W('whoosh',13.25,-19,.8)
for q in range(4): tick(13.45+q*.4,-18)
W('glass',15.70,-5,.8);W('kick',15.71,-3,.5);W('freeze',15.75,-10,.8);W('gasp',15.95,-15,1)
W('burst',16.84,-6,.6);W('kick',16.86,-2,.42);W('skycrack',16.95,-6,1);W('dun',17.68,-8,.8)
for i in range(3): tone(18.9+i*.5,70,45,.15,-10)
W('bang',20.5,-10,1);W('whoosh',21.75,-14,1.1);W('glass',22.34,-4,1.0);W('kick',22.36,-4,.55);W('burst',22.38,-13,1.25);W('pop',22.5,-13,.9)
W('dun',24.78,-12,1);W('vortex',24.0,-3,1.25,0,5.2);W('kick',25.3,-5,.42);W('fall',26.0,-6,.7)
W('whoosh',26.8,-13,1);tone(27.3,98,96,1.0,-17,'z')
W('whoosh',28.22,-6,.8);W('kick',28.38,-5,.6);W('pop',28.42,-10,.7);W('whoosh',28.6,-8,1.2)
W('whoosh',29.4,-12,1.1);W('fall',29.82,-8,1.2,-.2,.9);boing(29.9,-17,170)
W('dun',31.86,-13,.95);W('whoosh',33.28,-13,1.4);W('glass',33.36,-13,1.3);W('whoosh',35.56,-14,1.5)
for q in range(3): tick(35.66+q*.24,-13)
W('whoosh',36.36,-14,1.4);W('pop',36.42,-14,.8);W('whoosh',37.28,-12,1.2);W('dun',37.42,-8,1)
for i in range(3): tone(38.45+i*.42,70,45,.16,-9)
W('kick',39.74,-3,.45);W('dun',39.76,-6,.7);W('whoosh',40.5,-11,.75);W('sob',41.8,-16,.9);W('freeze',43.3,-17,1.4);W('whoosh',43.3,-13,1.2);W('whoosh',46.0,-11,.9)
W('run',46.25,-13,1,0,.7);W('pop',46.95,-15,.7);W('sob',47.2,-20,1.1)
W('bang',48.7,-17,.9);W('ball',49.35-.9,-2,1.0,-.3);W('burst',50.3,1,1.0);W('kick',50.32,-1,.4);W('fall',50.4,-3,.7)
W('whoosh',51.35,-20,.8);W('pop',51.45,-17,1.2);W('pop',52.4,-13);W('pop',53.22,-13,1.25);W('whoosh',54.9,-14,1);W('freeze',55.1,-15,1.3);W('whoosh',55.85,-10,1.15)
# ambience: changes with the place
amb=load('a/plaza.mp3');amb*=.09/np.sqrt((amb**2).mean())
L=len(amb);cf=SR;loop=amb.copy();loop[:cf]=amb[:cf]*np.linspace(0,1,cf)[:,None]+amb[-cf:]*np.linspace(1,0,cf)[:,None];loop=loop[:-cf]
A=np.tile(loop,(int(N/len(loop))+2,1))[:N].copy()
T=np.arange(N)/SR
def env(P):return np.interp(T,[p[0] for p in P],[p[1] for p in P])
A*=(env([(0,.8),(16.8,.8),(16.9,.15),(29.3,.1),(29.5,.8),(38.2,.8),(38.4,.1),(40.5,.1),(40.7,.5),(D,.8)]))[:,None]
r=np.random.default_rng(4);w=np.cumsum(r.normal(0,1,(N,2)),0);w-=np.stack([np.convolve(w[:,c],np.ones(4801)/4801,'same') for c in(0,1)],1);w*=.012/np.sqrt((w**2).mean())
A+=w*env([(0,0),(16.8,0),(17,1),(28.6,1.2),(29.4,0),(38.3,0),(38.5,.8),(40.5,.8),(40.6,0),(D,0)])[:,None]
# music: story arc + hard drops
m=load('a/music.mp3')[:N];m=np.pad(m,((0,N-len(m)),(0,0)));m*=.1/np.sqrt((m**2).mean())
M=env([(0,1.5),(9,1.5),(20,1),(D,1)])*env([(0,.9),(1.5,.9),(1.62,.35),(2.4,.85),(14.9,.85),(15.6,.4),(15.72,0),(16.8,0),(17.7,.8),(27,.95),(28.3,.9),(29.6,.55),(37.3,.65),(38.2,.12),(39.7,.0),(40.6,.0),(41,.85),(48.4,.9),(50.25,.6),(50.33,0),(51.2,.1),(51.8,.75),(D,.85)])
v=load('a/voice2.wav')[:N];v=np.pad(v,((0,max(0,N-len(v))),(0,0)));v*=.13/np.sqrt((v[np.abs(v[:,0])>.004]**2).mean())
# small room/plaza reflections so the voice is not bone dry
wet=np.zeros_like(v)
for d,g in((.017,.10),(.029,.075),(.047,.055),(.083,.035)):
    k=int(d*SR);wet[k:]+=v[:-k][:,::-1]*g
v=v+wet*env([(0,1),(38.2,1),(38.4,1.8),(40.4,1.8),(40.6,1),(D,1)])[:,None]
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
MUS=m*(M*db(-4)*10**(-9*duck/20))[:,None]*.95
SFX=fx*.68*(10**(-7*duck/20))[:,None]
AMB=A*.26*(10**(-14*duck/20))[:,None]  # fire, wind, crowd: constant sounds mask speech, so they drop the most
import voicecheck;voicecheck.check(v,MUS,SFX,AMB)
mix=v+MUS+SFX+AMB
# loop: music tail crossfades into its own start

x=np.tanh(mix*1.05)
x.astype(np.float32).tofile('mix.f32')
for n,q in(('voz',v),('musica',MUS),('sfx',SFX),('amb',AMB)):print(n,round(20*np.log10(np.sqrt((q**2).mean())+1e-9),1))
b=load('a/music.mp3');print('music env',[round(20*np.log10(np.sqrt((b[i*SR*2:(i+1)*SR*2]**2).mean())+1e-9)) for i in range(30)])
subprocess.run('ffmpeg -v error -y -f f32le -ar 48000 -ac 2 -i mix.f32 -af loudnorm=I=-14:TP=-1.2:LRA=9 -ar 48000 mix.wav',shell=True)
print(subprocess.run('ffmpeg -i mix.wav -af ebur128=peak=true -f null - 2>&1|tail -12|grep -E "I:|Peak:|LRA:"',shell=True,capture_output=True,text=True).stdout, N/SR)
