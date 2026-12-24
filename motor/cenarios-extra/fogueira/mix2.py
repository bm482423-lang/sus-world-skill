import numpy as np,subprocess,json
SR=48000;D=1893/30;N=int(round(D*SR))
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
S={k:norm(load(f'a/{k}.mp3')) for k in 'gasp whoosh run kick pop sob dun freeze scrape bang burst bell flare peel camp fireworks scribble rip'.split()}
fx=np.zeros((N,2),np.float32)
def put(k,t,g,rate=1,pan=0,maxd=None):
    if k in('flare','camp'):g+=FLAME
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
FLAME=-6  # dB on every burst of flames: Bruno heard the fire over the voices

def tick(t,g,p=0): tone(t,2600,2200,.03,g,pan=p);tone(t+.004,900,700,.04,g-4,pan=p)
W('whoosh',.2,-15,1.1);W('gasp',.05,-15,1.1,-.2);W('pop',1.76,-12,.8);W('dun',1.95,-13,1)
W('whoosh',2.56,-15,1.1);boing(2.75,-19,240);boing(3.05,-20,270);W('whoosh',3.5,-16,.9);W('dun',4.02,-13,.75);W('pop',5.32,-16,.7)
W('kick',5.76,-4,.5);W('dun',5.8,-7,1.05);W('gasp',5.9,-15,1.1);W('whoosh',6.25,-9,.9)
W('whoosh',7.95,-13,.8);W('flare',8.1,-14,.8);W('whoosh',10.35,-15,1.3);W('flare',11.5,-3,.9);W('kick',11.55,-6,.5);W('burst',11.55,-14,1.2,0,1.2)
W('whoosh',12.0,-12,1);W('sob',12.5,-17,.8,.2);W('whoosh',13.35,-16,1.2);W('whoosh',14.1,-11,1.3);W('flare',14.38,-4,1);W('pop',14.85,-12,1.2);boing(14.88,-20,300);W('pop',15.32,-12,.8)
W('whoosh',15.92,-12,.95);W('whoosh',17.05,-15,.8);tone(17.2,220,207,.9,-19,'z');W('peel',18.5,-12,1);tone(19.2,196,185,.9,-18,'z')
W('kick',20.24,-3,.45);W('dun',20.26,-5,.8);W('whoosh',20.8,-10,1.3);W('whoosh',21.2,-10,1.2);W('flare',21.58,-3,.95);W('whoosh',22.12,-13,1);W('sob',22.3,-19,1)
W('run',22.9,-17,1,-.4,.6);W('pop',23.65,-14,.7);boing(23.7,-21,160);W('pop',25.42,-12,.8);W('whoosh',26.2,-15,.85);W('scrape',26.9,-18,1.1,-.3,.6);W('dun',28.1,-12,.8)
W('whoosh',28.45,-14,1);W('pop',29.2,-15,1.3);W('pop',29.3,-16,1.4);W('dun',30.95,-10,.9);W('whoosh',31.4,-15,.7);W('sob',32.6,-15,.9)
W('whoosh',33.2,-14,1);W('scribble',33.55,-5,1);W('scribble',34.3,-7,1.15,0,.4);W('kick',34.76,-5,.5);W('pop',34.78,-11,.7);W('whoosh',35.2,-13,1);boing(35.5,-22,280);W('whoosh',36.3,-12,.9)
for q,(a,r) in enumerate([(36.97,1),(37.68,1.06),(38.35,1.12)]): W('bell',a,-7,r);W('kick',a,-7,.6)
W('whoosh',39.0,-11,.8);W('whoosh',39.7,-13,.7);tone(40.3,110,104,1.4,-15,'z')
W('peel',41.85,-14,.8);W('dun',42.3,-13,.9);W('kick',42.74,-4,.5);W('gasp',42.8,-13,1,-.1)
W('kick',43.95,-1,.4);W('dun',43.97,-4,.7);W('bang',43.96,-11,.6,0,1.1)
W('whoosh',45.35,-13,1);W('pop',45.6,-12,.9);W('freeze',46.35,-15,1.2);W('whoosh',46.35,-13,1.2);W('sob',46.9,-15,1);W('whoosh',48.1,-11,1.2);W('flare',48.52,-5,.95)
W('whoosh',49.62,-13,1.2);W('sob',49.85,-15,1.15,.2);W('whoosh',50.55,-11,1.2);W('flare',50.92,-5,.9);W('whoosh',51.88,-11,.9)
for a,r in((52.29,1),(53.1,1.06),(53.52,1.12)): W('bell',a,-6,r);W('kick',a,-6,.6)
W('fireworks',53.88,-4,1);W('fireworks',58.2,-14,.92,.1)
W('rip',54.68,-1,1);W('pop',55.5,-15,1.2);W('whoosh',56.45,-13,1);W('run',56.6,-15,1,-.3,.6);W('pop',57.3,-13,1.1);W('pop',57.62,-15,.8)
W('whoosh',58.45,-17,.9);W('pop',58.56,-16,1.2);W('pop',59.5,-12);W('pop',60.2,-12,1.25);W('flare',61.75,-6,.8);W('camp',61.8,-8,1.3,0,1.2);W('whoosh',62.5,-10,1.1)
# ambience: changes with the place
amb=load('a/plaza.mp3');amb*=.09/np.sqrt((amb**2).mean())
L=len(amb);cf=SR;loop=amb.copy();loop[:cf]=amb[:cf]*np.linspace(0,1,cf)[:,None]+amb[-cf:]*np.linspace(1,0,cf)[:,None];loop=loop[:-cf]
A=np.tile(loop,(int(N/len(loop))+2,1))[:N].copy()
T=np.arange(N)/SR
def env(P):return np.interp(T,[p[0] for p in P],[p[1] for p in P])
A*=env([(0,.55),(20.8,.55),(21,.25),(22.2,.5),(39.6,.7),(39.9,.1),(45.3,.15),(51.9,.2),(52.1,.9),(D,.55)])[:,None]
fr=load('a/camp.mp3');fr*=.035/np.sqrt((fr**2).mean());fr=np.tile(fr,(4,1))[:N]
A+=fr*env([(0,.7),(6.4,.6),(8,1.6),(16,1),(17,1.7),(20,1),(39.7,1),(40,2.2),(42.7,1),(D,.7)])[:,None]
# music: story arc + hard drops
m=load('a/music.mp3');_e=np.abs(m).max(1);m=m[max(0,np.argmax(_e>.03)-480):][:N];m=np.pad(m,((0,N-len(m)),(0,0)));_i=int(58.4*SR);_f=np.clip((np.arange(N)-_i)/(1.0*SR),0,1)[:,None];_h=np.zeros_like(m);_h[_i:]=m[:N-_i];m=m*(1-_f)+_h*_f;m*=.1/np.sqrt((m**2).mean())
M=env([(0,1.35),(1.6,1.35),(1.75,.6),(2.5,1.2),(5.7,1.2),(5.8,.5),(6.4,1.2),(20.1,1.1),(20.24,.15),(20.9,1),(34.7,1.1),(39.6,1.25),(39.9,.6),(42.6,.9),(43.9,.7),(43.96,0),(45.3,.1),(46.3,1.1),(51.9,1.15),(53.5,.8),(53.9,1.2),(58.5,1.15),(61.5,1.1),(D,1.3)])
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
subprocess.run('ffmpeg -v error -y -f f32le -ar 48000 -ac 2 -i mix.f32 -af loudnorm=I=-14:TP=-1.2:LRA=9,volume=-0.7dB -ar 48000 mix.wav',shell=True)
print(subprocess.run('ffmpeg -i mix.wav -af ebur128=peak=true -f null - 2>&1|tail -12|grep -E "I:|Peak:|LRA:"',shell=True,capture_output=True,text=True).stdout, N/SR)
