import numpy as np,subprocess,json
SR=48000;D=2172/30;N=int(round(D*SR))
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
S={k:norm(load(f'a/{k}.mp3')) for k in 'gasp whoosh run kick pop sob dun hit poof flare scrape ninos burst retumba trineo nieve glass tapa'.split()}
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
W('retumba',.0,-10,1,0,1.4);W('gasp',.1,-15,1.1);W('whoosh',.95,-11,1.1);W('whoosh',1.55,-15,1.1);W('pop',2.1,-13,1.1);ding(2.12,-23);W('whoosh',2.6,-14,.8);W('retumba',3.15,-9,.9)
W('retumba',3.98,-5,1);W('hit',4.0,-9,.8);W('gasp',4.7,-15,1.1);W('whoosh',5.05,-14,1.1);W('pop',5.9,-11,1);W('dun',6.45,-12,1);W('whoosh',6.75,-10,.7);W('retumba',7.36,-3,.75);W('kick',7.36,-5,.5);W('retumba',7.88,-7,.9)
W('whoosh',8.35,-12,1.2);W('nieve',8.45,-9,1,-.2,.85);W('whoosh',9.28,-14,1.2);W('nieve',9.32,-8,1.1,0,1.0)
for i in range(7): W('pop',10.5+i*.16,-14+i*.4,.9+i*.06)
ding(12.0,-15);W('pop',12.22,-11,1.1);W('gasp',12.5,-15,1.1);W('whoosh',13.24,-14,1);W('retumba',13.65,-7,.9)
W('hit',14.46,-10,.8);W('retumba',14.46,-9,1);W('pop',15.7,-14,.8);W('whoosh',17.22,-12,1.1);W('dun',17.7,-10,1);W('gasp',18.2,-15,1.1);W('pop',19.0,-13);W('pop',19.4,-14,1.1);W('whoosh',20.05,-14,1.2);W('pop',20.3,-12,1.1);W('dun',20.98,-8,.85)
W('whoosh',21.72,-9,.8);W('retumba',23.0,-11,1);W('whoosh',23.98,-13,1.1);W('sob',24.8,-20,1);W('nieve',25.22,-8,1.05,.2,1.2);W('trineo',25.22,-13,1,.2,1.2);W('kick',26.58,-7,.7);W('dun',26.62,-11,.9)
W('whoosh',29.1,-16,1.2);W('dun',30.45,-10,.9);W('whoosh',31.42,-15,1);W('pop',31.76,-14,.9);W('glass',32.62,-13,1,0,.7);W('sob',32.9,-19,.95);W('whoosh',33.74,-7,1.1);W('poof',33.76,-9,1);W('poof',34.4,-13,.8)
W('nieve',34.55,-12,.9,0,1.05);W('trineo',34.55,-17,.9,-.2,1.05);W('hit',35.7,-11,.8);W('retumba',35.68,-10,1.05);boing(36.2,-16,230);boing(36.7,-18,200)
W('nieve',37.2,-13,.85,0,.85);W('whoosh',38.32,-14,.9);W('scrape',39.38,-17,1.2,0,.35);W('dun',39.98,-9,.9);W('gasp',40.92,-13,1.1);W('retumba',43.0,-6,1);W('hit',43.02,-10,.8);W('retumba',44.88,-9,.95)
W('whoosh',46.68,-9,.8);W('dun',47.84,-6,.8);W('kick',47.84,-6,.6);W('poof',48.6,-10,1.1);W('trineo',48.95,-9,1.1,-.2,.8);W('ninos',49.74,-12,1,0,1.25);W('burst',49.8,-13,1.1)
W('whoosh',51.0,-12,.8);W('nieve',51.1,-15,.8,0,1.5);W('whoosh',52.95,-11,1);W('glass',53.38,-6,.95);W('kick',53.4,-4,.6);W('whoosh',53.9,-14,.7);W('nieve',54.1,-17,.7,.3,.9);W('tapa',55.1,-12,.8);W('tapa',55.55,-13,.8)
W('sob',57.7,-18,1);W('dun',59.3,-15,.75);W('nieve',60.36,-15,1.1,0,.35);W('sob',61.65,-18,1);W('whoosh',61.98,-7,1);W('trineo',62.0,-7,1.05,0,2.7);W('ninos',63.1,-11,1.05,0,1.7);W('poof',64.2,-9,.9)
W('burst',64.95,-9,1);W('ninos',64.98,-10,1,0,1.6);ding(65.45,-16);W('whoosh',66.1,-15,1.2);W('pop',66.14,-13);W('pop',66.95,-13,1.1);W('pop',67.68,-11,1.2);ding(67.68,-19);W('pop',68.56,-13);W('pop',69.12,-13,1.1);W('pop',69.7,-11,1.2);W('whoosh',70.4,-13,1.1);W('gasp',70.6,-16,1.1);W('whoosh',72.0,-14,1.2)
# ambience: changes with the place
T=np.arange(N)/SR
def env(P):return np.interp(T,[p[0] for p in P],[p[1] for p in P])
def bucle(f):
    q=load(f);q*=.09/np.sqrt((q**2).mean());cf=SR;l=q.copy();l[:cf]=q[:cf]*np.linspace(0,1,cf)[:,None]+q[-cf:]*np.linspace(1,0,cf)[:,None];l=l[:-cf];return np.tile(l,(int(N/len(l))+2,1))[:N].copy()
A=bucle('a/plaza.mp3')*env([(0,.3),(8,.3),(13,.3),(21.6,.2),(21.8,0),(24,.15),(26,.05),(34,0),(49.6,0),(49.8,.3),(50.9,.3),(51.1,0),(62.9,0),(63.2,.4),(D,.3)])[:,None]+bucle('a/viento.mp3')*env([(0,.15),(2.5,.3),(6.7,.35),(7.4,.6),(21.6,.55),(21.8,1),(23.9,1),(24.1,.5),(34.5,.7),(37.2,1),(46.6,1),(49.6,1),(49.8,.2),(51,1.1),(53.8,1),(56.7,.7),(61.9,.5),(62.1,.6),(63.1,.15),(D,.15)])[:,None]
# music: story arc + hard drops
m=load('a/music.mp3');_e=np.abs(m).max(1);m=m[max(0,np.argmax(_e>.03)-480):][:N];m=np.pad(m,((0,N-len(m)),(0,0)));m*=.1/np.sqrt((m**2).mean())
# the generated music has a quiet middle and a loud end: level it (2 s window) before the story arc
_r=np.sqrt(np.convolve((m**2).mean(1)[::480],np.ones(200)/200,'same'));_g=np.clip((.1/np.maximum(_r,.01))**.75,.4,3);m=m*np.interp(np.arange(N),np.arange(len(_g))*480,_g)[:,None]
M=env([(0,1.15),(3.6,1),(4.0,.5),(5,.6),(5.1,1),(8,1),(8.3,1.15),(11.6,1.1),(11.85,.5),(13.2,.6),(14.4,.4),(17.2,.5),(17.4,.8),(20.4,.7),(20.9,.4),(21.8,.8),(25,.8),(25.2,1.15),(28,.9),(29.2,.65),(31.4,.65),(33.6,.7),(33.8,1.2),(35.6,.8),(37,.8),(39.5,.7),(40.9,.9),(42.9,.35),(46.6,.4),(47.7,.35),(48.4,.8),(50.9,1),(52.7,1),(53.4,.35),(55,.7),(56.7,.65),(60,.75),(61.9,.9),(62.1,1.3),(64.8,1.1),(65,1.25),(66.2,.9),(70.3,.9),(70.5,1.05),(D,1.15)])
v=load('a/voice2.wav')[:N];v=np.pad(v,((0,max(0,N-len(v))),(0,0)));v*=.13/np.sqrt((v[np.abs(v[:,0])>.004]**2).mean())
# small room/plaza reflections so the voice is not bone dry
wet=np.zeros_like(v)
for d,g in((.017,.10),(.029,.075),(.047,.055),(.083,.035)):
    k=int(d*SR);wet[k:]+=v[:-k][:,::-1]*g
v=v+wet
# echo of the mountain: the lines it shouts come back three times, darker each time
def eco(a,b,k=1.):
    i,j=int(a*SR),int(b*SR);q=v[i:j].copy();n=int(.03*SR);q[:n]*=np.linspace(0,1,n)[:,None];q[-n:]*=np.linspace(1,0,n)[:,None]
    for r,(d,g) in enumerate(((.25,.42),(.52,.24),(.80,.13))):
        w=max(5,8+r*7);q2=np.stack([np.convolve(q[:,c],np.ones(w)/w,'same') for c in(0,1)],1);p=i+int(d*SR);e=min(N,p+len(q2));ECO[p:e]+=q2[:e-p]*g*k*np.array([1-.3*(r%2),.7+.3*(r%2)])
ECO=np.zeros_like(v)
for a_,b_,k_ in((.86,1.5,.6),(3.98,4.75,1),(14.48,16.95,.7),(35.7,36.98,.8),(43.02,43.8,1),(44.9,46.4,.8),(64.86,65.85,.6)): eco(a_,b_,k_)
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
SFX=fx*1.08*(10**(-10.5*duck/20))[:,None]+ECO*(10**(-5*duck/20))[:,None]
AMB=A*.72*(10**(-14*duck/20))[:,None]  # fire, wind, crowd: constant sounds mask speech, so they drop the most
import voicecheck;voicecheck.check(v,MUS,SFX,AMB)
mix=v+MUS+SFX+AMB

x=np.tanh(mix*1.4)/1.2
x.astype(np.float32).tofile('mix.f32')
for n,q in(('voz',v),('musica',MUS),('sfx',SFX),('amb',AMB)):print(n,round(20*np.log10(np.sqrt((q**2).mean())+1e-9),1))
b=load('a/music.mp3');print('music env',[round(20*np.log10(np.sqrt((b[i*SR*2:(i+1)*SR*2]**2).mean())+1e-9)) for i in range(30)])
subprocess.run('ffmpeg -v error -y -f f32le -ar 48000 -ac 2 -i mix.f32 -af loudnorm=I=-14:TP=-1.2:LRA=9,volume=0.2dB,alimiter=limit=0.84:level=0 -ar 48000 mix.wav',shell=True)
print(subprocess.run('ffmpeg -i mix.wav -af ebur128=peak=true -f null - 2>&1|tail -12|grep -E "I:|Peak:|LRA:"',shell=True,capture_output=True,text=True).stdout, N/SR)
