import numpy as np,subprocess,json
SR=48000;D=1915/30;N=int(round(D*SR))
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
S={k:norm(load(f'a/{k}.mp3')) for k in 'gasp whoosh run kick pop sob dun freeze bang burst bell fireworks poof campana ladrido uva casa suitcase scrape'.split()}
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
# opening: bite, bike out of the sky
grape(.55,-8);W('whoosh',1.5,-11,.8);thud(1.98);W('bang',1.98,-14,1,-.2,.8);ding(2.1,-20);W('gasp',2.35,-16,1.1);W('whoosh',2.95,-15,1.1);W('dun',3.75,-13,.9)
W('campana',4.4,-11,1,.2,3.2);W('whoosh',5.05,-11,1.1);W('whoosh',6.25,-14,1)
for i in range(6): tick(6.4+i*.12,-18,-.3+.1*i)
# Lu, don Ramon: nothing
W('whoosh',8.45,-15,1.2);grape(8.9,-13);tone(9.6,330,170,.4,-17,'z');W('whoosh',9.92,-15,1);grape(10.3,-13);tone(11.14,300,140,.5,-16,'z')
# ball, house, toys
W('whoosh',11.58,-15,1.1);grape(12.05,-10);W('whoosh',12.6,-11,1.1);thud(12.98,2);boing(13.05,-17,170);W('whoosh',13.36,-15,1.1);grape(13.95,-11)
W('whoosh',14.4,-8,.7);W('casa',14.86,-5,1,0,1.8);W('kick',14.86,-2,.45)
for i in range(8): W('pop',15.2+i*.12,-14,.8+.07*i,-.4+.1*i)
W('whoosh',16.26,-15,1.1);W('dun',17.5,-17,1.1)
# clues
W('whoosh',18.16,-15,1);W('whoosh',19.95,-14,1.1);W('hit',20.71,-9,1.1);W('dun',20.75,-11,1)
W('whoosh',21.18,-14,1.2);W('scrape',21.45,-16,1.4,0,.6);W('hit',22.05,-10,1.2)
W('whoosh',22.42,-14,.95);W('whoosh',23.1,-9,.85);W('hit',23.45,-10,1.05)
W('kick',23.98,-6,.6);W('hit',24.45,-7,.8);W('dun',24.48,-6,.8)
W('whoosh',25.13,-10,.8)
for t,x in((25.55,.75),(25.98,1),(26.35,1.15)): W('whoosh',t,-9,x);W('pop',t,-10,x)
W('kick',26.04,-5,.5)
# the last grape, the dog
W('whoosh',26.93,-14,.9);tone(27.2,196,185,1.1,-20,'z');W('whoosh',28.36,-15,1.1);ding(28.7,-22);W('pop',30.95,-11,1.1);W('ladrido',31.02,-11,1.15,0,.5)
W('whoosh',31.5,-15,1);W('dun',32.62,-10,1);W('whoosh',33.36,-10,.9);W('ladrido',34.2,-21,1.35,.2,.5);W('sob',35.3,-15,1.1,.1)
W('kick',37.08,-5,.5);W('gasp',37.2,-14,1.05,-.1);W('whoosh',38.12,-15,1.2)
W('whoosh',38.93,-14,1);W('pop',39.95,-10,1.1);W('hit',40.8,-9,1.1);W('dun',41.42,-8,.85)
W('whoosh',41.68,-15,1);W('whoosh',42.82,-14,.85);grape(43.35,-13);W('sob',44.75,-15,1,.2);W('whoosh',45.04,-15,.9);W('pop',46.0,-12,.9)
W('whoosh',47.02,-14,.9);W('hit',47.9,-12,1);tone(48.0,300,150,.35,-18,'z');W('pop',49.2,-9,1.2);ding(49.25,-20)
# last bell, the choice, everything goes back
W('campana',49.86,-5,1,0,3.6);W('whoosh',50.76,-13,1.1);grape(51.55,-8);W('kick',52.17,-7,.6);W('whoosh',53.3,-9,.8)
for i in range(8): W('whoosh',53.9+i*.09,-13,.9+.07*i,-.5+.12*i)
thud(54.48,-1);boing(54.6,-19,180);W('casa',54.88,-7,1.05,.4,1.5);W('kick',54.88,-4,.5)
for i in range(7): W('pop',54.55+i*.06,-15,.8+.07*i,.3)
W('fireworks',54.4,-13,1)
# half and half
W('whoosh',55.0,-15,1);W('whoosh',56.4,-15,1.1);steps(56.44,57,.16,-14,.6,.2);W('ladrido',56.95,-13,1.2,.1,.5)
W('scrape',57.3,-18,1.5,0,.3);W('pop',57.9,-9,1);W('pop',58.47,-10,1.1);W('pop',58.9,-10,1.25);W('sob',58.45,-20,1.2)
W('whoosh',59.55,-13,1.1);W('fireworks',59.85,-10,1);W('pop',60.94,-10);W('pop',61.42,-10,1.25);W('fireworks',61.9,-14,.93,.2)
W('whoosh',62.7,-9,.9);W('pop',62.95,-12,1.2)
# ambience: changes with the place
amb=load('a/plaza.mp3');amb*=.09/np.sqrt((amb**2).mean())
L=len(amb);cf=SR;loop=amb.copy();loop[:cf]=amb[:cf]*np.linspace(0,1,cf)[:,None]+amb[-cf:]*np.linspace(1,0,cf)[:,None];loop=loop[:-cf]
A=np.tile(loop,(int(N/len(loop))+2,1))[:N].copy()
T=np.arange(N)/SR
def env(P):return np.interp(T,[p[0] for p in P],[p[1] for p in P])
A*=env([(0,.55),(14.8,.5),(16.3,.4),(25.1,.25),(27,.25),(33.3,.2),(47,.2),(49.8,.3),(53.7,.5),(59.6,.7),(D,.55)])[:,None]
# music: story arc + hard drops
m=load('a/music.mp3');_e=np.abs(m).max(1);m=m[max(0,np.argmax(_e>.03)-480):][:N];m=np.pad(m,((0,N-len(m)),(0,0)));m*=.1/np.sqrt((m**2).mean())
M=env([(0,1.3),(3.9,1.2),(5,1.1),(9.5,1.1),(9.62,.5),(10,1.1),(11.1,1.1),(11.16,.45),(11.7,1.1),(14.86,1.35),(17.5,1.1),(18.3,.7),(20.7,.75),(23.9,.9),(24.5,1.25),(26.9,1.2),(27.05,.4),(28.5,.7),(31,.9),(32.6,.25),(33.5,.6),(37,.85),(38.2,.5),(41.42,.7),(47,.8),(49.8,.2),(50.7,.35),(52.2,1),(53.7,1.35),(55.1,1),(56.4,1.1),(59.6,1.3),(D,1.3)])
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
SFX=fx*1.3*(10**(-7*duck/20))[:,None]
AMB=A*.8*(10**(-14*duck/20))[:,None]  # fire, wind, crowd: constant sounds mask speech, so they drop the most
import voicecheck;voicecheck.check(v,MUS,SFX,AMB)
mix=v+MUS+SFX+AMB

x=np.tanh(mix*1.4)/1.2
x.astype(np.float32).tofile('mix.f32')
for n,q in(('voz',v),('musica',MUS),('sfx',SFX),('amb',AMB)):print(n,round(20*np.log10(np.sqrt((q**2).mean())+1e-9),1))
b=load('a/music.mp3');print('music env',[round(20*np.log10(np.sqrt((b[i*SR*2:(i+1)*SR*2]**2).mean())+1e-9)) for i in range(30)])
subprocess.run('ffmpeg -v error -y -f f32le -ar 48000 -ac 2 -i mix.f32 -af loudnorm=I=-14:TP=-1.2:LRA=9,volume=0.2dB,alimiter=limit=0.84:level=0 -ar 48000 mix.wav',shell=True)
print(subprocess.run('ffmpeg -i mix.wav -af ebur128=peak=true -f null - 2>&1|tail -12|grep -E "I:|Peak:|LRA:"',shell=True,capture_output=True,text=True).stdout, N/SR)
