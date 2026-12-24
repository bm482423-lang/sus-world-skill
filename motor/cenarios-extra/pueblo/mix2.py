import numpy as np,subprocess,json
SR=48000;D=1950/30;N=int(round(D*SR))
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
S={k:norm(load(f'a/{k}.mp3')) for k in 'gasp whoosh run kick pop sob dun freeze bang burst bell fireworks poof campana ladrido uva casa suitcase scrape camara ring cohete rewind miau splash apaga paja flare bell'.split()}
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
W('pop',.05,-12,1);W('dun',.05,-12,.9);W('gasp',1.25,-10,1.1);boing(1.25,-20,240);W('whoosh',2.17,-10,1.1);thud(2.6,-1);steps(2.65,4.7,.11,-13,-.2,.3);W('pop',4.05,-10,1.2)
W('rewind',4.72,-15,1.2,0,.5);W('pop',4.8,-13,1);W('fireworks',5.3,-18,1);W('paja',6.2,-9,1,0,1.3);W('pop',8.02,-11,.9);W('flare',7.55,-15,1,0,.9);W('whoosh',8.71,-15,1);W('kick',8.72,-9,.7);W('campana',8.02,-19,1,0,1.2)
W('whoosh',9.98,-14,1);W('dun',10.1,-8,.85);W('gasp',10.3,-15,.8);W('dun',12.9,-10,.75);steps(13.5,14.65,.11,-14,-.4,.4);W('pop',14.72,-13,1);W('whoosh',15.3,-11,1.1)
steps(15.7,16.85,.11,-14,-.4,0);W('whoosh',17.05,-12,1.1);W('pop',17.38,-9,1.2);tick(17.4,-12);W('gasp',17.45,-14,1.2);W('whoosh',17.95,-11,1.1);steps(18.0,18.35,.09,-13)
W('splash',18.5,-7,1,0,2.4);W('splash',19.6,-12,1.1,.2,1.6);W('pop',20.55,-12,1);ding(20.88,-20)
steps(21.4,22.75,.11,-13,-.4,.2);W('cohete',22.15,-8,1.1,.3,.75);W('kick',22.85,-3,.6);W('bang',22.85,-9,1,0,1);W('flare',22.95,-10,1,.1,1.5);W('gasp',23.1,-14,1.1)
W('whoosh',24.25,-12,.8);W('paja',24.5,-7,1.2,0,.5);thud(24.56,-1);W('whoosh',24.62,-12,1.2);W('hit',25.16,-12,.8);steps(25.32,25.95,.12,-15,-.5,-.1)
W('whoosh',27.14,-16,1);W('paja',28.6,-17,1,0,.6)
for i in range(4):
    z=[29.71,29.93,30.38,30.61][i];tone(z,95,48,.17,-7,dec=5);W('kick',z,-12,.5)
W('dun',31.35,-8,.9);W('gasp',31.4,-13,1.15);W('whoosh',32.2,-13,.9);steps(32.3,34.3,.14,-13,-.6,-.1);W('flare',32.3,-16,1,-.3,1.5);W('dun',33.9,-9,.75)
W('whoosh',34.45,-11,1);thud(34.8,-3);W('kick',35.52,-6,.7);W('dun',35.55,-12,1)
W('whoosh',36.85,-16,.9);W('paja',38.4,-14,1,0,.6);W('paja',39.1,-9,.95,0,.9);W('pop',40.75,-9,1.2);W('pop',40.95,-9,1.35);W('miau',41.77,-3,1);W('pop',41.78,-11,1)
W('pop',42.6,-12,.9);W('hit',43.05,-8,1.2);W('pop',44.05,-10,1.2);ding(44.08,-20)
W('rewind',44.6,-14,1.2,0,.5);W('whoosh',45.5,-14,1.2);W('paja',46.0,-10,1,0,.7)
W('rewind',46.92,-10,1,0,.6);W('flare',47.1,-14,1,0,1.6);W('camara',48.84,-13,1,0,.5);W('pop',48.95,-13,1.2);W('camara',49.34,-13,1,0,.5);W('splash',49.4,-14,1.1,0,.5);W('camara',49.82,-13,1,0,.4);W('paja',49.85,-11,1.2,0,.4);W('pop',50.35,-10,1.2)
W('campana',50.95,-9,1,0,2.8);W('fireworks',51.1,-14,1);W('whoosh',51.6,-14,1);W('paja',52.03,-11,1,0,.6);W('campana',52.72,-13,1,0,2);W('dun',52.75,-13,.7)
W('flare',54.95,-13,.9,-.3,1.3);W('whoosh',56.3,-11,1.1);W('splash',56.88,-4,1.15,-.2,1.2);W('apaga',57.0,-5,1,-.2,1.6);W('gasp',57.1,-14,.8)
W('scrape',57.8,-13,1.3,0,.35);W('whoosh',58.12,-9,.9);W('fireworks',58.2,-11,1);W('hit',58.7,-10,.8,.5);W('pop',59.4,-11,1.1);W('fireworks',59.95,-10,1);W('pop',60.86,-11,1);W('pop',61.46,-11,1.2);W('fireworks',61.9,-12,.95,.2)
W('rewind',63.05,-17,1.1,0,.4);W('pop',63.15,-13,1);W('dun',64.22,-8,.95);W('pop',64.24,-10,1.1)
# ambience: changes with the place
amb=load('a/plaza.mp3');amb*=.09/np.sqrt((amb**2).mean())
L=len(amb);cf=SR;loop=amb.copy();loop[:cf]=amb[:cf]*np.linspace(0,1,cf)[:,None]+amb[-cf:]*np.linspace(1,0,cf)[:,None];loop=loop[:-cf]
A=np.tile(loop,(int(N/len(loop))+2,1))[:N].copy()
T=np.arange(N)/SR
def env(P):return np.interp(T,[p[0] for p in P],[p[1] for p in P])
A*=env([(0,.4),(4.7,.4),(4.9,.55),(9.9,.55),(10.1,.25),(18.3,.3),(21.4,.2),(29.3,.1),(32.1,.1),(32.4,.5),(35.5,.45),(36,.15),(46,.1),(50.9,.1),(51.1,.5),(52.7,.3),(57,.3),(58,.6),(62.9,.6),(63.2,.35),(D,.4)])[:,None]
# music: story arc + hard drops
m=load('a/music.mp3');_e=np.abs(m).max(1);m=m[max(0,np.argmax(_e>.03)-480):][:N];m=np.pad(m,((0,N-len(m)),(0,0)));m*=.1/np.sqrt((m**2).mean())
# the generated music has a quiet middle and a loud end: level it (2 s window) before the story arc
_r=np.sqrt(np.convolve((m**2).mean(1)[::480],np.ones(200)/200,'same'));_g=np.clip((.1/np.maximum(_r,.01))**.75,.4,3);m=m*np.interp(np.arange(N),np.arange(len(_g))*480,_g)[:,None]
M=env([(0,1.2),(1.23,.9),(2.17,1.2),(4.7,1.15),(9.9,1.0),(10.03,.45),(13.4,.6),(13.5,1.15),(22.8,1.2),(22.9,.8),(25.2,.9),(25.4,.6),(29.4,.4),(29.6,.1),(30.9,.1),(31.05,.9),(32.2,1.15),(35.4,1.0),(35.5,.35),(38.5,.5),(40.6,.35),(41.75,.12),(42.5,.3),(43.7,.9),(46.9,.8),(50.9,.9),(52.6,.7),(53,.35),(56.2,.45),(56.9,.6),(57.05,1.2),(59.9,1.3),(63,1.1),(63.1,.6),(64.2,.5),(D,1.2)])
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
