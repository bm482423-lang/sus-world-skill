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
S={k:norm(load(f'a/{k}.mp3')) for k in 'gasp whoosh run kick pop sob dun freeze bang burst bell fireworks poof campana ladrido uva casa suitcase scrape camara ring cohete rewind miau splash apaga paja flare manivela camello estrella_on estrella_off'.split()}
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
def crankfx(t,d,g,r=1): W('manivela',t,g,r,.1,d)
# hook: the star shines, then dies
W('pop',.05,-12,1);W('estrella_on',.06,-14,1,0,1.6);steps(1.85,2.4,.13,-15,-.3,.1);W('estrella_off',2.44,-5,1,0,1.4);W('kick',2.46,-5,.6);W('camello',2.98,-9,1,.2,.9);W('gasp',3.0,-13,1)
W('whoosh',3.8,-15,.9);ding(3.9,-24);steps(5.0,6.95,.12,-14,-.4,.4);W('camello',5.6,-14,1.2,-.4,.8);W('hit',6.2,-13,.9);W('whoosh',7.0,-14,1.1);steps(7.1,8.3,.14,-15,.4,-.4)
W('pop',8.36,-13,1);W('pop',9.62,-11,1);W('dun',9.95,-11,1);W('kick',10.0,-8,.7)
W('estrella_on',10.72,-13,1.2,.2,1.1);tone(11.75,1500,1300,.12,-24);tone(12.0,1500,1250,.12,-24);tone(12.3,1600,1200,.14,-22);W('whoosh',12.9,-15,1.2);tick(13.2,-14)
W('whoosh',14.5,-12,.8)
W('dun',15.93,-9,.9);W('pop',15.95,-11,1);W('gasp',16.56,-11,1.1);boing(16.6,-20,240);W('whoosh',18.3,-9,.9);W('dun',18.8,-9,.8);W('pop',18.86,-11,1.1)
W('paja',19.62,-11,1.2,0,.4);W('whoosh',20.0,-13,1.2);thud(20.5,-4);steps(20.55,20.85,.09,-13);W('dun',21.05,-10,.75)
W('flare',21.62,-18,1.2,0,.5);W('pop',22.8,-11,1.1);ding(22.92,-21);W('dun',23.72,-13,.7)
W('whoosh',24.37,-12,1.1);steps(24.4,25.1,.1,-12,-.4,.3);W('whoosh',25.14,-14,.8);W('hit',25.95,-13,.7);crankfx(26.7,.95,-7);crankfx(27.6,1.0,-14,.9);W('gasp',28.68,-11,1);W('kick',28.68,-5,.6);W('dun',28.7,-10,1)
W('whoosh',29.55,-15,1.2);steps(29.6,29.9,.1,-14,-.4,-.2);crankfx(30.8,.75,-14,1.05);W('estrella_on',31.55,-6,1,0,1.5);W('campana',31.75,-17,1.2,0,1.5)
# sixty years ago
W('rewind',32.5,-13,1.1,0,.5);steps(32.8,35.1,.16,-18,.1,.5);W('camello',33.6,-15,1.1,.4,.8);W('pop',34.32,-14,.9);W('whoosh',35.26,-14,1.1);steps(35.3,36.9,.13,-13,-.4,.4)
crankfx(36.97,1.35,-8,1.15);W('estrella_on',38.32,-6,1,0,1.4);W('kick',38.32,-8,.7)
for i in range(5): z=38.87+i*.53;W('pop',z,-12,1.35-i*.12);tick(z+.02,-13)
W('whoosh',41.82,-15,.8);W('dun',42.5,-11,.75);W('pop',42.5,-13,.8);crankfx(43.2,.9,-17,.8);W('dun',43.8,-12,.9)
crankfx(44.45,1.75,-9,.8);W('gasp',45.2,-16,.8);W('hit',46.15,-10,.6);W('estrella_off',46.38,-4,1,0,1.4);W('kick',46.4,-3,.55)
steps(46.95,47.9,.14,-15,.3,-.4);W('camello',47.1,-14,.95,-.2,.8);W('whoosh',47.93,-11,.8);W('pop',48.35,-11,1.1);W('whoosh',48.98,-15,1.2)
W('pop',50.1,-14,1);W('kick',50.98,-7,.8);crankfx(51.0,1.1,-6,1.2);W('whoosh',51.6,-13,1.1);W('estrella_on',52.05,-2,1,0,2.4);W('bang',52.06,-12,1,0,1);W('campana',52.1,-11,1,0,2.4);steps(53.3,54.1,.1,-13,-.4,.3);W('camello',53.35,-15,1.2,.1,.7)
# morning
W('flare',54.12,-19,1.3,0,.4);W('pop',54.52,-12,.8);W('pop',55.12,-13,1.1);W('whoosh',55.92,-15,1);W('gasp',56.62,-13,1.1);W('pop',57.08,-10,1.1);ding(57.12,-19);W('hit',57.7,-17,1.3);W('paja',58.25,-16,1,0,.5);W('rewind',59.02,-15,1.2,0,.45);W('dun',59.1,-14,1);W('pop',59.68,-13,1)
W('pop',60.13,-12,1);W('pop',61.26,-10,1);W('pop',61.64,-10,1.2);W('whoosh',63.25,-13,1);W('estrella_on',63.4,-11,1,0,1.2);W('pop',64.15,-13,1.1)
# ambience: changes with the place
amb=load('a/viento.mp3');amb*=.09/np.sqrt((amb**2).mean())
L=len(amb);cf=SR;loop=amb.copy();loop[:cf]=amb[:cf]*np.linspace(0,1,cf)[:,None]+amb[-cf:]*np.linspace(1,0,cf)[:,None];loop=loop[:-cf]
A=np.tile(loop,(int(N/len(loop))+2,1))[:N].copy()
T=np.arange(N)/SR
def env(P):return np.interp(T,[p[0] for p in P],[p[1] for p in P])
A*=env([(0,.35),(2.4,.35),(2.6,.65),(8.25,.6),(8.4,.12),(14.4,.12),(14.6,.6),(16.5,.6),(16.6,.12),(18.1,.12),(18.3,.5),(19.5,.5),(19.65,.12),(24.3,.12),(24.45,.7),(41.7,.6),(41.9,.12),(43.1,.12),(43.2,.6),(46.4,.6),(46.6,.9),(50,.8),(52,.6),(54.1,.4),(54.2,.1),(60,.1),(60.2,.3),(63.2,.3),(D,.35)])[:,None]
# music: story arc + hard drops
m=load('a/music.mp3');_e=np.abs(m).max(1);m=m[max(0,np.argmax(_e>.03)-480):][:N];m=np.pad(m,((0,N-len(m)),(0,0)));m*=.1/np.sqrt((m**2).mean())
# the generated music has a quiet middle and a loud end: level it (2 s window) before the story arc
_r=np.sqrt(np.convolve((m**2).mean(1)[::480],np.ones(200)/200,'same'));_g=np.clip((.1/np.maximum(_r,.01))**.75,.4,3);m=m*np.interp(np.arange(N),np.arange(len(_g))*480,_g)[:,None]
M=env([(0,1.2),(2.38,1.2),(2.46,.15),(3.7,.3),(3.9,.9),(9.4,.9),(9.6,.5),(10.6,.4),(10.8,.7),(14.4,.75),(14.6,.45),(15.9,.45),(16.0,1.1),(18.1,1.1),(18.7,1.2),(20.8,1.1),(21.1,.7),(24.3,.7),(24.45,1.2),(26.6,.9),(26.8,.35),(28.5,.35),(28.7,1),(30.4,.7),(31.4,.6),(31.6,1.2),(32.5,1.0),(36.9,.9),(38.3,1.0),(38.4,1.25),(41.7,1.1),(41.9,.4),(44.4,.45),(46.3,.8),(46.42,.08),(47.9,.2),(50.9,.4),(51.1,.9),(52.0,1),(52.1,1.4),(54.1,1.3),(54.3,.6),(56.9,.6),(57.1,1.0),(63.1,1.1),(D,1.2)])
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
MUS=m*(M*db(1.2)*10**(-9*duck/20))[:,None]*.95*.82
SFX=fx*1.1*(10**(-10.5*duck/20))[:,None]
AMB=A*1.05*(10**(-14*duck/20))[:,None]  # fire, wind, crowd: constant sounds mask speech, so they drop the most
import voicecheck;voicecheck.check(v,MUS,SFX,AMB)
mix=v+MUS+SFX+AMB

x=np.tanh(mix*1.4)/1.2
x.astype(np.float32).tofile('mix.f32')
for n,q in(('voz',v),('musica',MUS),('sfx',SFX),('amb',AMB)):print(n,round(20*np.log10(np.sqrt((q**2).mean())+1e-9),1))
b=load('a/music.mp3');print('music env',[round(20*np.log10(np.sqrt((b[i*SR*2:(i+1)*SR*2]**2).mean())+1e-9)) for i in range(30)])
subprocess.run('ffmpeg -v error -y -f f32le -ar 48000 -ac 2 -i mix.f32 -af loudnorm=I=-14:TP=-1.2:LRA=9,volume=0.2dB,alimiter=limit=0.84:level=0 -ar 48000 mix.wav',shell=True)
print(subprocess.run('ffmpeg -i mix.wav -af ebur128=peak=true -f null - 2>&1|tail -12|grep -E "I:|Peak:|LRA:"',shell=True,capture_output=True,text=True).stdout, N/SR)
