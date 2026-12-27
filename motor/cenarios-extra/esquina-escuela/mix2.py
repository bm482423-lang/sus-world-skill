import numpy as np,subprocess,json
SR=48000;D=2184/30;N=int(round(D*SR))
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
S={k:norm(load(f'a/{k}.mp3')) for k in 'gasp whoosh run kick pop sob dun hit splash ladrido poof bell flare scrape tapa paraguas cruje lona ninos silbato puerta burst campana'.split()}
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
def patter(a,b,g,p0=0,p1=0,sp=.085): steps(a,b,sp,g,p0,p1);steps(a+.03,b,sp*1.13,g-3,p1,p0)
W('paraguas',.03,-9);W('gasp',.12,-14,1.1);ding(.5,-22);W('whoosh',1.55,-14,1.1);steps(1.75,2.95,.17,-14,-.3,.3);W('whoosh',2.2,-17,1.3);W('pop',3.09,-12,1.2);W('pop',4.0,-13,.8);W('dun',4.98,-13,.9);W('whoosh',5.6,-13,.8);W('dun',5.75,-9,.8)
W('splash',7.09,-7,1,0,1);W('whoosh',7.09,-10,1);W('paraguas',8.45,-13,1.1);W('whoosh',9.11,-8,1.1);W('pop',9.12,-9,1);W('gasp',9.25,-14,1.1);W('paraguas',10.1,-8,1);W('ladrido',10.9,-11,1,.1,.7);W('whoosh',11.62,-12,1.2);W('paraguas',12.1,-9,1.05);ding(12.2,-20);W('whoosh',13.0,-14,.8);W('dun',14.5,-14,1.1);ding(14.6,-20)
W('silbato',15.62,-15,1);steps(15.9,17.8,.16,-15);W('ninos',17.9,-14,1,0,1.9);boing(17.9,-17,260);boing(18.38,-17,300);boing(18.86,-17,260);boing(19.34,-17,320);W('whoosh',19.86,-16,1);W('scrape',20.0,-21,1.3,0,.5);W('whoosh',21.45,-11,1);W('paraguas',21.8,-8,1)
W('whoosh',22.6,-13,1.2);ding(22.62,-21);W('pop',24.75,-10,1.1);tone(24.76,520,780,.3,-20);W('whoosh',25.78,-13,.9);W('dun',27.02,-8,.8);W('cruje',28.0,-13,1,0,2.4);W('cruje',30.88,-5,1.05,0,1.6);W('kick',31.98,-5,.6);W('dun',32.0,-7,1);W('lona',32.0,-13,1.2,0,.6)
W('whoosh',32.63,-14,1);
for q in(33.0,33.4,33.8,34.2,34.6): thud(q,-9)
W('pop',33.6,-12,.8);W('run',35.07,-9,1.1,-.3,1.1);W('whoosh',36.05,-9,1.2);W('kick',36.17,-3,.8);W('hit',36.17,-6,1);W('gasp',36.3,-13,1.2,.3);W('whoosh',36.5,-10,.7);W('lona',36.84,-1,1);W('kick',36.86,-4,.5);W('poof',36.9,-9,1);boing(37.6,-18,180)
W('pop',38.34,-12,1.1);W('whoosh',38.4,-14,1.2,.3);W('whoosh',40.24,-12,.8);W('dun',41.1,-6,.9);tone(41.1,880,880,.35,-15,'z',dec=2);W('whoosh',41.86,-14,.9);W('sob',42.6,-19,.9);W('dun',43.6,-13,.75);W('carton',46.05,-15,1) if 'carton' in S else None;W('tapa',46.05,-13,1);W('bell',46.7,-17,.9,0,1);W('sob',48.0,-19,1)
for q in(49.35,49.6,49.85,50.1,50.35,50.6): tone(q,1500,700,.05,-22)
W('sob',51.05,-14,1);W('dun',52.36,-12,.8);W('splash',53.1,-9,1,0,.8);W('sob',53.5,-18,1.05);steps(54.5,55.2,.17,-13,-.4,-.1);W('sob',56.95,-15,.95);W('flare',57.0,-15,1,0,.5)
for q in(57.4,58.2,58.94): W('puerta',q,-6,1.15,0,.33);W('pop',q+.36,-12,1.2);W('whoosh',q-.03,-16,1.3)
W('whoosh',59.66,-13,1);W('campana',59.8,-17,1,0,1.2);ding(61.5,-14);tone(61.5,1046,1046,.4,-16,dec=2);W('whoosh',62.22,-14,1);W('hit',62.5,-13,1);W('gasp',63.3,-14,1.1);W('ninos',63.7,-8,1,0,2.2);W('silbato',64.2,-17,1.05);tick(65.5,-18);W('paraguas',65.86,-4,.9);W('poof',65.88,-9,1.1);ding(65.95,-15);W('whoosh',66.1,-14,1.2);W('pop',66.5,-9,1.1)
W('ninos',66.9,-15,1,0,3);steps(67.0,71.4,.16,-18);W('pop',66.92,-12);W('pop',67.72,-12,1.1);W('pop',68.5,-10,1.2);ding(68.5,-19);W('pop',69.3,-12);W('pop',69.95,-12,1.1);W('pop',70.6,-10,1.2);W('silbato',71.0,-17,1);W('whoosh',71.55,-12,1.1);W('gasp',71.75,-15,1.1);W('whoosh',72.55,-14,1.2)
# ambience: changes with the place
T=np.arange(N)/SR
def env(P):return np.interp(T,[p[0] for p in P],[p[1] for p in P])
def bucle(f):
    q=load(f);q*=.09/np.sqrt((q**2).mean());cf=SR;l=q.copy();l[:cf]=q[:cf]*np.linspace(0,1,cf)[:,None]+q[-cf:]*np.linspace(1,0,cf)[:,None];l=l[:-cf];return np.tile(l,(int(N/len(l))+2,1))[:N].copy()
A=bucle('a/plaza.mp3')*env([(0,.45),(7.0,.45),(7.15,.08),(22.5,.08),(22.65,.45),(27,.3),(36,.2),(41,.25),(50,.2),(53,.05),(54.4,.2),(59.6,.4),(D,.45)])[:,None]+bucle('a/lluvia.mp3')*env([(0,0),(7.0,0),(7.2,.75),(22.5,.75),(22.65,0),(53.0,0),(53.2,.6),(54.35,.6),(54.5,0),(D,0)])[:,None]
# music: story arc + hard drops
m=load('a/music.mp3');_e=np.abs(m).max(1);m=m[max(0,np.argmax(_e>.03)-480):][:N];m=np.pad(m,((0,N-len(m)),(0,0)));m*=.1/np.sqrt((m**2).mean())
# the generated music has a quiet middle and a loud end: level it (2 s window) before the story arc
_r=np.sqrt(np.convolve((m**2).mean(1)[::480],np.ones(200)/200,'same'));_g=np.clip((.1/np.maximum(_r,.01))**.75,.4,3);m=m*np.interp(np.arange(N),np.arange(len(_g))*480,_g)[:,None]
M=env([(0,1.2),(4.9,1.1),(5.6,.6),(7,.5),(7.3,.95),(12.9,1),(14.2,.7),(15.6,1),(19.8,.9),(20.2,.6),(22.5,.7),(22.7,1),(24.6,.6),(26.9,.6),(30.8,.8),(31.8,.4),(32,1.1),(35,1.1),(36.1,1.2),(36.2,.2),(36.8,.2),(37,.7),(39.8,.7),(41.1,.35),(41.9,.45),(46,.6),(51,.7),(56.5,.8),(57.4,.95),(59.7,.8),(62.2,.5),(63.2,.5),(63.4,1.15),(66.9,1.1),(D,1.2)])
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
MUS=m*(M*db(1.2)*10**(-9*duck/20))[:,None]*.95*1.2
SFX=fx*1.08*(10**(-10.5*duck/20))[:,None]
AMB=A*.72*(10**(-14*duck/20))[:,None]  # fire, wind, crowd: constant sounds mask speech, so they drop the most
import voicecheck;voicecheck.check(v,MUS,SFX,AMB)
mix=v+MUS+SFX+AMB

x=np.tanh(mix*1.4)/1.2
x.astype(np.float32).tofile('mix.f32')
for n,q in(('voz',v),('musica',MUS),('sfx',SFX),('amb',AMB)):print(n,round(20*np.log10(np.sqrt((q**2).mean())+1e-9),1))
b=load('a/music.mp3');print('music env',[round(20*np.log10(np.sqrt((b[i*SR*2:(i+1)*SR*2]**2).mean())+1e-9)) for i in range(30)])
subprocess.run('ffmpeg -v error -y -f f32le -ar 48000 -ac 2 -i mix.f32 -af loudnorm=I=-14:TP=-1.2:LRA=9,volume=0.2dB,alimiter=limit=0.84:level=0 -ar 48000 mix.wav',shell=True)
print(subprocess.run('ffmpeg -i mix.wav -af ebur128=peak=true -f null - 2>&1|tail -12|grep -E "I:|Peak:|LRA:"',shell=True,capture_output=True,text=True).stdout, N/SR)
