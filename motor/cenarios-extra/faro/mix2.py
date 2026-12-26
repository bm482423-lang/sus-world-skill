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
S={k:norm(load(f'a/{k}.mp3')) for k in 'gasp whoosh run kick pop sob dun freeze bang burst bell fireworks poof campana ladrido uva casa suitcase scrape camara ring cohete rewind miau splash apaga paja flare bell marcha ronquido gallo glass scribble ola gaviota carton bocina tapa splash olas muerde ball viento vortex'.split()}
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
W('pop',.03,-12,1.1);W('whoosh',.03,-15,1.1);W('gasp',.15,-14,1.1);W('whoosh',.6,-14,1);W('paja',.72,-14,1,.1,.35);W('tapa',.98,-9,1,.2);W('whoosh',1.05,-14,1.2,.3);W('hit',1.45,-11,.9,.4);W('pop',1.84,-7,.9);boing(1.86,-15,230);W('dun',1.9,-12,1);W('gasp',2.3,-14,1);tick(2.68,-14);W('pop',2.78,-11,1.3);ding(3.1,-22)
W('whoosh',3.5,-15,.9);W('gaviota',3.6,-12,1,-.3);W('pop',4.3,-14,1.2,.3)
for q in(4.95,5.2,5.45): tone(q,900,1300,.09,-22,pan=.2)
W('whoosh',5.75,-12,1.2);W('hit',6.17,-10,1);W('pop',6.2,-10,1.2);W('whoosh',6.45,-10,1);W('pop',6.95,-9,.7,.3);W('dun',7.0,-10,.9);W('gaviota',7.6,-17,1.1,.4);steps(7.6,8.0,.16,-12);W('scrape',7.95,-18,1.2,.2,.4);W('whoosh',8.55,-13,.8);W('dun',9.15,-11,.7)
tick(9.9,-16);tick(10.2,-16);W('splash',10.46,-10,1.1,.3,.8);W('pop',10.5,-8,1,.2);boing(10.52,-17,260);
for q in(10.9,11.15,11.5,11.8,12.1,13.0): tone(q,1500,700,.05,-20,pan=.2)
W('splash',11.36,-16,1.4,.2,.5);ding(12.46,-17);W('pop',12.46,-11,1.2)
W('pop',13.35,-13,1);W('whoosh',14.15,-13,1.2);W('pop',14.52,-9,.7,.2);W('pop',14.86,-10,1.1,.2);W('muerde',14.95,-12,1,.2,.6);W('paja',15.75,-14,1.2,.2,.4)
W('whoosh',16.4,-12,.9);W('pop',16.47,-11,1);W('whoosh',16.75,-14,1.2);W('pop',17.12,-11,.8);W('pop',17.73,-11,1.1);W('whoosh',17.4,-16,1);W('pop',18.02,-8,1.4);ding(18.05,-18);W('whoosh',18.55,-15,1.1);W('whoosh',18.85,-16,1.2)
steps(19.2,19.55,.15,-12);W('olas',19.5,-9,1,.2,1.1);W('flare',20.55,-15,1,.2,.8);tone(20.85,660,990,.4,-19,pan=.2);tone(21.6,990,660,.3,-20,pan=.2);W('flare',21.75,-16,1,.2,.6);tone(21.95,660,990,.4,-19,pan=.2);W('gaviota',22.0,-19,.95,-.4)
for q in(22.64,22.99,23.3): W('ball',q,-10,1.1,.1,.3)
W('kick',23.52,-7,1.2);W('hit',23.52,-8,1.1);ding(23.56,-19);W('whoosh',23.95,-15,1);W('scribble',24.0,-14,1,.2,.5);W('pop',24.38,-10,1,.2);W('paja',24.45,-12,1.3,.2,.5);W('dun',25.75,-12,.9);tone(27.5,520,390,.6,-20);W('sob',27.55,-18,1,.2,.4)
W('viento',28.0,-10,1,0,1.2);W('dun',28.1,-9,.7);W('gasp',28.5,-12,1);W('ola',28.35,-3,1,0,2.6);W('splash',29.05,-4,.8,0,1.4);W('kick',29.05,-3,.5)
W('carton',29.75,-12,1,.1,.7);W('carton',30.6,-3,1,.1);W('hit',30.72,-9,.7)
for q in(29.95,30.2,30.45,31.1,35.2,35.7,36.2): tone(q,1500,700,.05,-21,pan=.2)
W('whoosh',31.4,-13,1.1);W('hit',31.78,-10,1);patter(32.75,33.4,-17,.1,.1,.06);W('dun',34.22,-7,.9);W('whoosh',33.45,-14,1);W('scrape',34.4,-15,1.1,-.2,.5);W('carton',35.0,-9,.85,.2);W('dun',35.95,-11,.6);patter(35.0,36.9,-20,.1,.1,.06)
W('whoosh',37.3,-15,.7);W('whoosh',38.02,-8,1.1);boing(38.06,-14,300);W('splash',38.7,-3,1,.1,1.2);W('carton',38.76,-5,1,.1);W('kick',38.72,-3,.6);W('gasp',38.85,-15,1)
W('vortex',39.05,-12,1.2,0,.5);W('pop',39.17,-6,.8);W('tapa',39.2,-12,1.1,.2);W('gasp',39.5,-15,1.2);W('pop',40.42,-10,1.2);ding(40.44,-18);W('whoosh',40.8,-12,.8);W('gaviota',41.0,-13,1,.3);W('olas',41.2,-14,1,0,1.2)
W('rewind',42.45,-13,1.2,0,.45);tick(43.0,-16);W('tapa',43.73,-9,1,.2);W('hit',44.25,-12,.9,.4);W('pop',45.0,-7,.9);W('dun',45.0,-10,1);boing(45.02,-15,230);W('pop',46.0,-10,1.2);ding(46.05,-18)
W('whoosh',46.45,-13,.9);W('paja',47.1,-14,1,-.2,.4);W('scribble',47.9,-15,1,0,.9);W('flare',49.3,-14,1,0,.6);ding(49.4,-18)
W('camara',49.94,-11,1.1,0,.35);W('camara',50.38,-11,1.1,0,.35);W('camara',50.8,-11,1.1,0,.35);W('whoosh',51.15,-9,1);W('pop',51.3,-8,1.1);W('flare',51.95,-11,1,0,1.2);W('fireworks',52.02,-12,1,0,1);ding(52.05,-15);W('hit',52.02,-8,.8)
steps(52.5,52.95,.14,-11,-.4,-.1);W('whoosh',53.4,-14,.8);W('campana',54.3,-13,1,0,1.2);W('gaviota',53.9,-17,1,.4);W('rewind',54.7,-14,1.1,0,.4);tone(55.35,660,990,.5,-18,pan=.2);W('dun',56.3,-14,.7);W('whoosh',56.2,-15,.8);tone(57.4,520,390,.7,-21)
W('whoosh',58.02,-12,1);W('bocina',58.15,-7,1,.3);W('olas',58.4,-13,1,0,1.2);W('fireworks',59.0,-11,1,0,1);W('burst',59.45,-11,1);W('pop',59.98,-10,1);W('gaviota',60.3,-16,1.05,-.3);W('pop',60.86,-9,1);W('pop',61.36,-9,1.2);ding(61.4,-19);W('whoosh',62.4,-15,1);W('rewind',62.85,-16,1.1,0,.35);W('pop',62.99,-10,1.1);W('gasp',63.2,-15,1.1)
# ambience: changes with the place
amb=load('a/olas.mp3');amb*=.09/np.sqrt((amb**2).mean())
L=len(amb);cf=SR;loop=amb.copy();loop[:cf]=amb[:cf]*np.linspace(0,1,cf)[:,None]+amb[-cf:]*np.linspace(1,0,cf)[:,None];loop=loop[:-cf]
A=np.tile(loop,(int(N/len(loop))+2,1))[:N].copy()
T=np.arange(N)/SR
def env(P):return np.interp(T,[p[0] for p in P],[p[1] for p in P])
A*=env([(0,.5),(16.3,.5),(16.5,.2),(18.5,.2),(18.7,.5),(28,.5),(29,.9),(31,.6),(39,.5),(39.2,.15),(40.7,.15),(40.9,.5),(42.5,.5),(42.7,.15),(49.8,.12),(50,.3),(51.2,.12),(53,.25),(54.8,.45),(D,.5)])[:,None]
# music: story arc + hard drops
m=load('a/music.mp3');_e=np.abs(m).max(1);m=m[max(0,np.argmax(_e>.03)-480):][:N];m=np.pad(m,((0,N-len(m)),(0,0)));m*=.1/np.sqrt((m**2).mean())
# the generated music has a quiet middle and a loud end: level it (2 s window) before the story arc
_r=np.sqrt(np.convolve((m**2).mean(1)[::480],np.ones(200)/200,'same'));_g=np.clip((.1/np.maximum(_r,.01))**.75,.4,3);m=m*np.interp(np.arange(N),np.arange(len(_g))*480,_g)[:,None]
M=env([(0,1.2),(3.4,1.15),(6.9,1.1),(7.1,.5),(8.5,.45),(9.2,.3),(10.4,.4),(10.6,1.1),(16.3,1),(18.4,.8),(19.1,.4),(22.5,.4),(22.7,1.25),(23.9,1.1),(24.3,.5),(28,.35),(28.6,1.1),(31.3,1.1),(31.6,.7),(36.9,.8),(37.2,.25),(38,.3),(38.7,1.1),(39.1,.5),(40.8,.7),(42.5,.8),(45,1.1),(46.5,.6),(49.9,.6),(51.2,.45),(51.9,.6),(52.02,1.3),(54.7,1.1),(55,.5),(57.9,.45),(58.1,1.25),(62.8,1.2),(D,1.2)])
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
