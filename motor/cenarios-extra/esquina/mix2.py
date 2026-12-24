import numpy as np,subprocess,json
SR=48000;D=1935/30;N=int(round(D*SR))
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
S={k:norm(load(f'a/{k}.mp3')) for k in 'gasp whoosh run kick pop sob dun freeze bang burst bell fireworks poof shutter suitcase scrape'.split()}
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
FLAME=-6  # dB on every burst of flames: Bruno heard the fire over the voices

def tick(t,g,p=0): tone(t,2600,2200,.03,g,pan=p);tone(t+.004,900,700,.04,g-4,pan=p)
def poof(t,big=0):
    W('poof',t,-6+big,1);W('pop',t+.12,-11,1.15);
    for i,f in enumerate((1320,1660,1980,2640)): tone(t+.1+i*.05,f,f*1.01,.35,-21,dec=6)
W('gasp',.1,-14,1.05,.2);poof(.35,1);steps(0,.35,.16,-14,-.4,-.2);W('whoosh',1.7,-14,1.1);boing(2.4,-20,240);W('pop',3.2,-11,1.2)
W('whoosh',3.64,-14,1);W('dun',3.8,-12,.9);W('pop',4.52,-14,.8);W('gasp',5.42,-15,1.05)
W('whoosh',5.86,-14,1.1);steps(5.94,7.4,.24,-13,-.3,.6);W('pop',6.02,-10,.9)
W('whoosh',7.3,-15,.8);W('bell',7.75,-14,1.1);W('whoosh',8.8,-9,.95)
for i in range(10): tone(9.15+i*.25,620+i*55,640+i*55,.07,-19,pan=-.4+.08*i)
W('pop',11.66,-8,1.1);W('bell',11.7,-15,1.3)
W('whoosh',12.15,-12,1);steps(12.3,13.2,.2,-14,-.5,-.2);poof(13.33);W('whoosh',13.8,-14,1.1);W('pop',13.92,-9);W('kick',14.62,-7,.6);W('pop',14.64,-11,.8)
W('whoosh',15.87,-15,1.2);W('pop',16.05,-15,1.3);W('whoosh',16.58,-15,1.1);W('pop',17.35,-14,.85);W('whoosh',17.96,-14,1)
steps(18.03,19.3,.22,-13,-.3,.6);W('whoosh',19.2,-14,1.1);steps(19.35,19.7,.12,-13,-.5,-.1);poof(19.77,1);W('gasp',20.2,-17,1.0,.2)
W('whoosh',20.93,-16,1.2);W('pop',21.55,-14,.8);W('whoosh',22.1,-11,1.3)
for i in range(5): tone(22.2+i*.1,700+i*90,720+i*90,.06,-19)
poof(22.8,1);W('dun',23.05,-13,.9);W('whoosh',23.5,-15,.9)
for t,x in((23.95,.9),(24.35,1)): tone(t,880*x,800*x,.06,-19)
for t,x in((24.86,.8),(25.6,.95),(26.22,1.15)): W('pop',t,-8,x)
W('kick',26.24,-7,.6);W('kick',27.04,-3,.45);W('dun',27.05,-6,.8);W('sob',27.4,-17,1.2)
W('whoosh',27.83,-13,1);W('bell',28.1,-15,1.3);W('bell',28.55,-16,1.36);W('pop',28.9,-15,.9)
W('whoosh',29.25,-14,.8);tone(29.7,196,185,1.4,-19,'z');W('dun',30.9,-14,.75)
W('whoosh',31.58,-14,1.1);poof(31.72);poof(33.04,1);W('gasp',33.2,-15,1,.2)
W('whoosh',33.55,-15,1);steps(33.62,34.4,.24,-12,-.2,.6);W('whoosh',34.36,-14,.9);W('dun',34.5,-9,.8)
_sh=S['shutter'];_q=np.argmax(np.abs(_sh).max(1))/SR
W('shutter',36.22-_q if _q<1.1 else 35.2,-5,1);W('bang',36.22,-10,.8,0,.8);W('kick',36.24,-4,.5)
W('whoosh',36.35,-9,1.1);W('run',36.4,-8,1,-.3,1.0);W('whoosh',37.0,-12,1.1);W('gasp',37.35,-13,1.1,.2)
W('whoosh',38.05,-12,.8);W('hit',38.42,-3,1);W('kick',38.42,-5,.6);W('hit',38.62,-13,1.2);W('scrape',38.86,-14,1.3,0,.5);W('pop',39.05,-12,.9)
W('whoosh',39.52,-14,1);W('whoosh',40.25,-11,1.2);W('pop',40.32,-10,.8);W('kick',40.92,-4,.5);W('dun',40.94,-9,1.1);W('pop',40.95,-10,1.2)
W('whoosh',41.45,-14,.9);W('sob',41.8,-15,1.15,.2);W('whoosh',42.88,-15,.9);W('sob',43.5,-18,.85,-.2);W('whoosh',44.42,-12,1.2)
for t,x in((44.68,1.3),(45.8,1.2),(46.63,1.1),(47.23,1),(47.5,.9)): W('pop',t,-9,x)
W('whoosh',45.6,-16,1);W('whoosh',46.42,-16,.95);W('whoosh',47.0,-12,.8);W('dun',47.6,-11,.85)
W('whoosh',48.28,-13,.9);tone(48.6,147,139,1.5,-18,'z');W('sob',48.9,-16,.85);W('kick',49.68,-7,.5)
W('whoosh',50.38,-14,1);W('hit',50.78,-10,1.15);W('pop',51.05,-10,1);W('whoosh',51.7,-10,1.1);W('run',51.8,-12,1.25,0,1.6)
for i in range(3): W('whoosh',52.2+i*.5,-15,1.2+i*.1);W('pop',52.3+i*.54,-15,1+i*.15)
poof(53.48);poof(54.22,1);poof(54.8,2);W('kick',54.82,-6,.6);W('gasp',55.0,-16,.9,-.1)
W('whoosh',55.35,-15,1.1);W('pop',56.3,-15,1.2);W('pop',56.88,-7,1.1);W('kick',56.87,-6,.6);boing(56.95,-19,300);W('whoosh',57.3,-13,1)
steps(57.5,60,.24,-14,-.2,.2)
for i in range(8): tone(58.05+i*.26,700+i*70,720+i*70,.07,-20)
W('whoosh',59.9,-13,.8);W('fireworks',60.05,-10,1);W('pop',60.1,-14,1.2);W('pop',60.88,-10);W('pop',61.39,-10,1.25);W('fireworks',62.3,-14,.93,.2)
W('scrape',63.15,-14,1.3,0,.5);W('hit',63.2,-9,1.1);W('whoosh',63.5,-9,.9)
# ambience: changes with the place
amb=load('a/plaza.mp3');amb*=.09/np.sqrt((amb**2).mean())
L=len(amb);cf=SR;loop=amb.copy();loop[:cf]=amb[:cf]*np.linspace(0,1,cf)[:,None]+amb[-cf:]*np.linspace(1,0,cf)[:,None];loop=loop[:-cf]
A=np.tile(loop,(int(N/len(loop))+2,1))[:N].copy()
T=np.arange(N)/SR
def env(P):return np.interp(T,[p[0] for p in P],[p[1] for p in P])
A*=env([(0,.6),(12.2,.6),(12.4,.35),(27.8,.6),(28,1),(29.3,.9),(29.6,.4),(36.3,.45),(39.5,.3),(44.4,.12),(50.4,.3),(60,.6),(D,.6)])[:,None]
# music: story arc + hard drops
m=load('a/music.mp3');_e=np.abs(m).max(1);m=m[max(0,np.argmax(_e>.03)-480):][:N];m=np.pad(m,((0,N-len(m)),(0,0)));m*=.1/np.sqrt((m**2).mean())
M=env([(0,1.3),(3.7,1.2),(5.9,1.2),(12.2,1.1),(15.9,1.1),(26.9,1.2),(27.04,.35),(27.9,1),(29.3,.7),(33,1),(34.4,.7),(35.1,.9),(36.3,1.35),(37.9,1.2),(38.4,.15),(40.2,.25),(40.9,.7),(44.4,.8),(48.3,.7),(49.6,.15),(50.4,.3),(51.6,1.1),(54.8,1.3),(57.3,1.3),(60,1.25),(D,1.3)])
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
MUS=m*(M*db(1.2)*10**(-9*duck/20))[:,None]*.95
SFX=fx*1.08*(10**(-7*duck/20))[:,None]
AMB=A*.5*(10**(-14*duck/20))[:,None]  # fire, wind, crowd: constant sounds mask speech, so they drop the most
import voicecheck;voicecheck.check(v,MUS,SFX,AMB)
mix=v+MUS+SFX+AMB

x=np.tanh(mix*1.4)/1.2
x.astype(np.float32).tofile('mix.f32')
for n,q in(('voz',v),('musica',MUS),('sfx',SFX),('amb',AMB)):print(n,round(20*np.log10(np.sqrt((q**2).mean())+1e-9),1))
b=load('a/music.mp3');print('music env',[round(20*np.log10(np.sqrt((b[i*SR*2:(i+1)*SR*2]**2).mean())+1e-9)) for i in range(30)])
subprocess.run('ffmpeg -v error -y -f f32le -ar 48000 -ac 2 -i mix.f32 -af loudnorm=I=-14:TP=-1.2:LRA=9,volume=0.2dB,alimiter=limit=0.84:level=0 -ar 48000 mix.wav',shell=True)
print(subprocess.run('ffmpeg -i mix.wav -af ebur128=peak=true -f null - 2>&1|tail -12|grep -E "I:|Peak:|LRA:"',shell=True,capture_output=True,text=True).stdout, N/SR)
