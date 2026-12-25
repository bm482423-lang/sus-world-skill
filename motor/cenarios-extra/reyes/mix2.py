import numpy as np,subprocess,json
SR=48000;D=1920/30;N=int(round(D*SR))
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
S={k:norm(load(f'a/{k}.mp3')) for k in 'gasp whoosh run kick pop sob dun freeze bang burst bell fireworks poof campana ladrido uva casa suitcase scrape camara ring cohete rewind miau splash apaga paja flare bell losa timbre globo borra scribble glass peel burst skycrack'.split()}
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
W('dun',.04,-12,.9);W('pop',.05,-14,1);W('whoosh',.85,-12,.8,0,.9);tone(1.0,1500,260,1.15,-20,dec=.5);W('losa',2.2,-2);thud(2.2,-2);W('globo',2.38,-9,1.1,.2,.6);boing(2.42,-17,170);W('gasp',2.5,-15,1.1)
W('globo',3.4,-10,1,.2,1.1);W('scrape',4.1,-16,1.2,.2,.45)
W('whoosh',4.72,-15,1);W('campana',4.8,-17,1.1,0,1.6);W('pop',5.0,-14,1.2,-.3);W('pop',5.5,-15,1.35,.3);ding(5.9,-23);W('pop',6.4,-15,1.1,.1);W('pop',6.8,-15,1.4,-.3)
W('whoosh',7.18,-15,1.1);W('pop',7.5,-14,.9);W('whoosh',8.18,-15,1);W('globo',8.4,-16,1.2,0,.6);W('hit',8.97,-7,1.1);W('whoosh',9.6,-13,.8);W('losa',9.94,-4,.9);W('kick',9.94,-6,.6)
W('whoosh',10.35,-15,1);W('scribble',10.5,-15,1,0,.5);W('pop',10.92,-10,1.1);W('globo',11.6,-16,1.1,0,.5);W('whoosh',12.2,-11,.8,0,.4);W('losa',12.52,-2,1.1);thud(12.52,-3);boing(12.75,-19,150)
W('whoosh',13.12,-15,1.1);W('pop',13.4,-14,.8);W('dun',13.75,-13,1);tone(14.65,300,1300,.6,-19,kind='x',dec=.6);W('pop',15.1,-13,1.4)
W('paja',15.66,-13,1.2,0,.4);W('scribble',16.45,-10,1.1,0,.45);W('scribble',17.05,-9,1,0,.8);W('pop',17.85,-13,1.2)
W('whoosh',18.17,-14,1);W('globo',18.5,-11,.9,0,1);W('scrape',19.2,-14,.9,0,.45);W('pop',19.7,-7,.9);W('whoosh',19.72,-11,1.2)
W('pop',20.3,-15,1);W('hit',21.2,-15,1.2);W('pop',21.65,-14,.8);W('whoosh',22.5,-12,1.1);tone(22.6,420,1250,1.55,-23,dec=.4);ding(23.8,-22);W('dun',24.28,-13,1.2);tone(24.34,1500,280,.5,-19,dec=.5);W('losa',24.87,-1,.95);thud(24.87,-2);W('gasp',24.95,-15,1)
W('skycrack',25.35,-8,1,.3,.9);W('pop',26.02,-11,1.3);W('dun',26.05,-12,.8)
W('paja',27.0,-13,1.2,0,.4);W('pop',27.22,-12,1.2);ding(27.96,-19);W('rewind',28.28,-16,1.2,0,.4);W('timbre',28.6,-12,1,0,1.1);W('pop',29.4,-15,1.2)
W('paja',29.87,-13,1.2,0,.4);tick(30.1,-13);W('whoosh',30.78,-13,1.1);W('scribble',31.25,-11,1,0,.4);W('dun',32.2,-9,.8)
W('whoosh',32.72,-11,1.1);W('pop',33.52,-15,.9);W('globo',34.1,-18,1.2,.2,.5);W('uva',35.05,-12,1.3,0,.6);tone(35.35,1600,700,.18,-20)
W('rewind',35.75,-14,1.1,0,.5);W('globo',36.6,-12,1.2,0,.65);W('burst',37.25,-6,1.2);W('hit',37.25,-8,1.2);W('gasp',37.35,-13,1.2);W('hit',37.72,-14,.9)
W('rewind',37.85,-17,1.3,0,.3);W('whoosh',38.0,-17,.8);W('dun',39.45,-9,.75);W('sob',39.7,-14,1.1,0,.5);W('whoosh',40.25,-17,1);W('sob',40.9,-18,1.1,0,.6)
W('rewind',41.93,-12,1,0,.5);W('scribble',42.05,-13,1,0,.35);W('camara',42.74,-13,1,0,.4);W('skycrack',42.85,-13,1,.2,.6);W('whoosh',43.5,-11,.9);W('dun',43.9,-5,.8);W('kick',43.9,-6,.6)
W('rewind',44.38,-14,1.2,0,.4);W('pop',44.52,-10,1);W('scribble',44.7,-13,1,0,.7);W('paja',45.55,-13,1.2,0,.4)
for i in range(3): W('pop',45.85+i*.42,-14,.8+.12*i)
W('borra',48.05,-6,1,0,1);W('whoosh',49.05,-14,1);W('pop',49.6,-11,1.2);W('paja',50.31,-13,1.2,0,.4);W('scribble',50.5,-9,1,0,.65);W('hit',51.19,-11,1.3);W('hit',51.36,-10,1.4);ding(51.5,-20)
W('globo',51.75,-12,.9,0,.7);W('whoosh',52.48,-6,1);W('campana',52.55,-8,1.1,0,2.2);W('fireworks',52.6,-12,1);ding(52.75,-18);W('pop',53.0,-13,1.3)
W('whoosh',53.33,-14,.9);W('ladrido',53.7,-21,1.2,-.4,.5);W('gasp',54.0,-15,1.2);W('pop',55.95,-9,1);W('timbre',55.7,-8,1,.1,1.2);W('pop',56.12,-9,1.25)
W('whoosh',56.95,-14,1.1);W('timbre',57.2,-13,1.1,-.2,1.1);W('pop',58.45,-10,1);W('pop',59.02,-10,1.2);W('timbre',59.75,-12,1,.2,1.1)
W('rewind',60.7,-14,1.1,0,.5);W('pop',60.78,-12,1);W('scribble',61.4,-13,1,0,.7);ding(62.2,-21);W('paja',62.38,-13,1.2,0,.4);W('scribble',62.5,-11,1.1,0,.35);W('scribble',63.08,-9,1,0,.24);W('losa',63.36,-4,1);thud(63.36,-4)
# ambience: changes with the place
amb=load('a/plaza.mp3');amb*=.09/np.sqrt((amb**2).mean())
L=len(amb);cf=SR;loop=amb.copy();loop[:cf]=amb[:cf]*np.linspace(0,1,cf)[:,None]+amb[-cf:]*np.linspace(1,0,cf)[:,None];loop=loop[:-cf]
A=np.tile(loop,(int(N/len(loop))+2,1))[:N].copy()
T=np.arange(N)/SR
def env(P):return np.interp(T,[p[0] for p in P],[p[1] for p in P])
A*=env([(0,.4),(4.7,.4),(4.9,.6),(7,.6),(13,.4),(15.6,.2),(22,.4),(25,.35),(27,.15),(33.4,.35),(35.8,.3),(37.8,.05),(40.3,.12),(44,.1),(52.4,.15),(52.6,.7),(53.3,.4),(53.6,.2),(60.7,.3),(63.3,.4),(D,.4)])[:,None]
# music: story arc + hard drops
m=load('a/music.mp3');_e=np.abs(m).max(1);m=m[max(0,np.argmax(_e>.03)-480):][:N];m=np.pad(m,((0,N-len(m)),(0,0)));m*=.1/np.sqrt((m**2).mean())
# the generated music has a quiet middle and a loud end: level it (2 s window) before the story arc
_r=np.sqrt(np.convolve((m**2).mean(1)[::480],np.ones(200)/200,'same'));_g=np.clip((.1/np.maximum(_r,.01))**.75,.4,3);m=m*np.interp(np.arange(N),np.arange(len(_g))*480,_g)[:,None]
M=env([(0,1.1),(2.15,1.0),(2.3,.8),(4.7,1.15),(9.6,1.0),(9.9,.5),(10.4,1.05),(12.4,.9),(12.6,.5),(13.2,1.0),(22.4,1.1),(24.25,1.2),(24.4,.4),(25.4,.6),(27,.9),(31.2,.8),(32.2,.45),(33.5,.6),(37.2,.6),(37.35,.25),(39.4,.35),(41.9,.6),(43.4,.9),(43.6,.3),(44.5,.7),(47.4,.8),(51.6,.7),(52.4,.35),(52.55,1.4),(56.9,1.2),(60.6,1.15),(62.3,1.0),(63.2,.7),(63.4,.9),(D,1.1)])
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
MUS=m*(M*db(1.2)*10**(-9*duck/20))[:,None]*.95*1.65
SFX=fx*1.5*(10**(-10.5*duck/20))[:,None]
AMB=A*.8*(10**(-14*duck/20))[:,None]  # fire, wind, crowd: constant sounds mask speech, so they drop the most
import voicecheck;voicecheck.check(v,MUS,SFX,AMB)
mix=v+MUS+SFX+AMB

x=np.tanh(mix*1.4)/1.2
x.astype(np.float32).tofile('mix.f32')
for n,q in(('voz',v),('musica',MUS),('sfx',SFX),('amb',AMB)):print(n,round(20*np.log10(np.sqrt((q**2).mean())+1e-9),1))
b=load('a/music.mp3');print('music env',[round(20*np.log10(np.sqrt((b[i*SR*2:(i+1)*SR*2]**2).mean())+1e-9)) for i in range(30)])
subprocess.run('ffmpeg -v error -y -f f32le -ar 48000 -ac 2 -i mix.f32 -af loudnorm=I=-14:TP=-1.2:LRA=9,volume=0.2dB,alimiter=limit=0.84:level=0 -ar 48000 mix.wav',shell=True)
print(subprocess.run('ffmpeg -i mix.wav -af ebur128=peak=true -f null - 2>&1|tail -12|grep -E "I:|Peak:|LRA:"',shell=True,capture_output=True,text=True).stdout, N/SR)
