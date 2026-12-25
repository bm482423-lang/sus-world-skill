import numpy as np,subprocess,json
SR=48000;D=1932/30;N=int(round(D*SR))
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
S={k:norm(load(f'a/{k}.mp3')) for k in 'gasp whoosh run kick pop sob dun freeze bang burst bell fireworks poof campana ladrido uva casa suitcase scrape camara ring cohete rewind miau splash apaga paja flare bell marcha ronquido gallo glass scribble'.split()}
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
def patter(a,b,g,p0=0,p1=0,sp=.085): steps(a,b,sp,g,p0,p1);steps(a+.03,b,sp*1.13,g-3,p1,p0)
W('pop',.05,-12,1);W('dun',.05,-13,.9);steps(.5,1.95,.2,-10,-.2,.3);W('gasp',1.25,-13,1.1);W('whoosh',1.95,-12,1.1);W('pop',2.78,-9,1.2);boing(2.8,-18,240);patter(2.1,4.1,-14,-.2,.5)
ding(4.25,-20);W('campana',4.2,-15,1,0,1.1);W('rewind',5.2,-15,1.2,0,.4);W('hit',5.92,-10,.9);W('pop',6.52,-10,1.2);ding(6.85,-22);W('dun',8.3,-8,.9);W('pop',8.33,-12,.8)
W('whoosh',8.93,-14,1);boing(9.12,-15,260);W('pop',9.57,-10,1.1);boing(10.36,-15,320);W('pop',10.81,-10,1.25);patter(10.9,12.3,-11,-.5,.5,.07);W('marcha',10.9,-12,1,0,1.4);W('pop',12.3,-13,.9);ding(13.83,-19)
steps(14.26,14.75,.1,-12,-.4,0);W('whoosh',14.75,-10,1.1);thud(15.12,0);W('scrape',15.55,-9,1.2,0,1.3);W('whoosh',15.6,-10,.9);patter(15.55,16.9,-12,-.3,.5,.065);W('marcha',16.92,-11,1,0,1.4);W('scrape',17.0,-15,1.1,-.3,.7);W('kick',18.5,-6,.7)
W('dun',19.35,-13,.7);W('bell',20.9,-16,.9,0,1);W('rewind',21.95,-15,1.2,0,.4);W('dun',22.05,-12,1);steps(22.45,23.7,.1,-14,0,-.6);W('hit',22.95,-9,.8);W('dun',24.12,-7,.8);W('flare',24.12,-14,1.1,0,1)
W('casa',24.95,-9,1,.2,.9);W('ronquido',25.95,-7,1,0,1.7);W('whoosh',26.9,-16,.9);W('pop',27.0,-13,.9)
W('pop',28.83,-10,1);W('pop',30.03,-10,1.2);ding(31.1,-19);W('pop',31.43,-11,1);W('pop',32.6,-11,1.15)
for i in range(8): W('pop',33.02+i*.05,-13,1+.07*i)
W('whoosh',33.55,-16,.8);W('dun',35.95,-10,.75);W('rewind',36.6,-15,1.2,0,.4);ding(37.0,-20);W('rewind',37.6,-15,1.1,0,.4)
for z in(38.05,38.75,39.4): W('suitcase',z,-13,1.6,0,.25)
W('scribble',40.0,-15,1,0,1.0);W('whoosh',41.45,-13,1);W('flare',42.9,-14,1,0,1.4)
for i in range(18): W('pop',43.3+i*.055,-13,.85+.045*i,(i%5-2)*.2)
W('campana',44.6,-11,1,0,1.6);W('flare',44.6,-16,1.1,0,1.3);W('pop',47.32,-12,.9);W('dun',47.82,-10,.8);W('whoosh',49.12,-12,1.1);W('hit',49.5,-8,1);ding(49.6,-19);W('pop',49.9,-10,1.1);W('fireworks',50.2,-17,1,0,.8)
W('gallo',50.95,-9,1,0,1.7);W('gasp',52.05,-11,.8);W('burst',52.67,-8,1);W('fireworks',52.8,-12,1);ding(53.1,-18);W('pop',54.65,-11,1);W('pop',55.0,-11,1.2);W('hit',55.6,-12,.8);W('pop',58.16,-9,.9);W('paja',57.9,-13,1,0,.4);W('flare',58.8,-13,1,0,1.4);ding(58.9,-17);W('fireworks',59.7,-13,1);W('pop',60.76,-11,1);W('pop',61.37,-11,1.2)
W('rewind',63.0,-17,1.1,0,.4);W('pop',63.13,-13,1)
# ambience: changes with the place
amb=load('a/plaza.mp3');amb*=.09/np.sqrt((amb**2).mean())
L=len(amb);cf=SR;loop=amb.copy();loop[:cf]=amb[:cf]*np.linspace(0,1,cf)[:,None]+amb[-cf:]*np.linspace(1,0,cf)[:,None];loop=loop[:-cf]
A=np.tile(loop,(int(N/len(loop))+2,1))[:N].copy()
T=np.arange(N)/SR
def env(P):return np.interp(T,[p[0] for p in P],[p[1] for p in P])
A*=env([(0,.35),(5.2,.35),(5.4,.5),(8.9,.5),(9.1,.3),(25.6,.25),(25.8,.05),(36.6,.05),(36.8,.4),(37.6,.1),(41.6,.25),(50.8,.25),(51,.1),(52.6,.1),(52.8,.6),(62.9,.6),(63.2,.35),(D,.35)])[:,None]
# music: story arc + hard drops
m=load('a/music.mp3');_e=np.abs(m).max(1);m=m[max(0,np.argmax(_e>.03)-480):][:N];m=np.pad(m,((0,N-len(m)),(0,0)));m*=.1/np.sqrt((m**2).mean())
# the generated music has a quiet middle and a loud end: level it (2 s window) before the story arc
_r=np.sqrt(np.convolve((m**2).mean(1)[::480],np.ones(200)/200,'same'));_g=np.clip((.1/np.maximum(_r,.01))**.75,.4,3);m=m*np.interp(np.arange(N),np.arange(len(_g))*480,_g)[:,None]
M=env([(0,1.2),(4.1,1.2),(4.2,.8),(8.2,.8),(8.32,.25),(8.9,.4),(9.0,1.2),(12.2,1.2),(12.3,.6),(14.2,.7),(14.3,1.2),(17.8,1.2),(18.5,.4),(20.8,.3),(21,.7),(24.6,.8),(24.8,.3),(27.7,.2),(28.8,.4),(33,.9),(33.6,.3),(36.6,.25),(37.6,.6),(41.4,.8),(42.6,.4),(43,1.2),(44.5,1.1),(45.9,.6),(48.2,.3),(49,.25),(49.3,.8),(50.9,.9),(51,.4),(52.6,.4),(52.7,1.25),(55.4,1.1),(55.6,.5),(58.1,.35),(58.85,1.2),(63,1.2),(63.2,.9),(D,1.2)])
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
