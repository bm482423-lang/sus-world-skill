import numpy as np,subprocess,json
SR=48000;OFF=3+1/30  # story times are in u: after the new opening, video time = u - OFF
u2n=lambda t:t if t<7.34 else t-OFF
SR=48000;D=1862/30;N=int(round(D*SR))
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
S={k:norm(load(f'a/{k}.mp3')) for k in 'gasp whoosh run kick pop sob dun freeze bang burst bell fireworks poof campana ladrido uva casa suitcase scrape camara'.split()}
click=S['suitcase'];_j=np.argmax(np.abs(click).max(1));click=click[max(0,_j-300):];click.astype(np.float32).tofile('hit.f32');subprocess.run('ffmpeg -v error -y -f f32le -ar 48000 -ac 2 -i hit.f32 -ar 44100 -b:a 192k a/hit.mp3',shell=True);S['hit']=norm(load('a/hit.mp3'))
fx=np.zeros((N,2),np.float32)
def put(k,t,g,rate=1,pan=0,maxd=None):
    x=S[k] if rate==1 else norm(load(f'a/{k}.mp3',rate));x=x.copy()
    t=max(0,u2n(t))
    if maxd: n=int(maxd*SR);x=x[:n];f=min(len(x),2400);x[-f:]*=np.linspace(1,0,f)[:,None]
    x=x*db(g)*np.array([min(1,1-pan),min(1,1+pan)]);i=int(t*SR);x=x[:max(0,N-i)];fx[i:i+len(x)]+=x
def tone(t,f0,f1,d,g,kind='sine',pan=0,dec=4):
    t=u2n(t)
    n=int(d*SR);u=np.arange(n)/SR;f=f0*(f1/f0)**(u/d);ph=2*np.pi*np.cumsum(f)/SR;y=np.sin(ph)+(.3*np.sin(2*ph)+.12*np.sin(3*ph) if kind!='sine' else 0)
    y*=np.exp(-dec*u/d)*np.minimum(1,u/.004)*np.minimum(1,(d-u)/.01)*db(g);i=int(t*SR);y=y[:N-i];fx[i:i+len(y)]+=np.stack([y*min(1,1-pan),y*min(1,1+pan)],1)
def boing(t,g,f=190): 
    n=int(.42*SR);u=np.arange(n)/SR;y=np.sin(2*np.pi*(f*u+ (26*np.sin(2*np.pi*13*u)/(2*np.pi*3))*np.exp(-5*u)))*np.exp(-8*u)*db(g);i=int(t*SR);fx[i:i+n]+=y[:N-i,None][:n]
def steps(a,b,sp,g,pan0=0,pan1=0):
    r=np.random.default_rng(int(a*100));a,b=u2n(a),u2n(b);t=a
    while t<b:
        n=int(.05*SR);y=r.normal(0,1,n)*np.exp(-np.arange(n)/SR*90);y=np.convolve(y,np.ones(14)/14,'same')*db(g+r.uniform(-2,2));p=pan0+(pan1-pan0)*(t-a)/(b-a);i=int(t*SR);fx[i:i+n]+=np.stack([y*(1-max(0,p)),y*(1+min(0,p))],1);t+=sp*r.uniform(.92,1.08)
W=put
def tick(t,g,p=0): tone(t,2600,2200,.03,g,pan=p);tone(t+.004,900,700,.04,g-4,pan=p)
def ding(t,g=-19):
    for i,f in enumerate((1320,1660,1980,2640)): tone(t+i*.05,f,f*1.01,.35,g,dec=6)
def grape(t,g=-9): W('uva',t,g,1.1,0,.8)
def thud(t,g=0): W('kick',t,-4+g,.6);W('hit',t,-9+g,.9)
def snap(t,g=-5): W('camara',t,g,1,0,1.1);tone(t+.02,3200,1200,.12,g-14)
# opening: the photo comes out and Tomi is not in it
snap(.12,-7);W('whoosh',.75,-12,1.1);W('dun',1.42,-9,1);W('pop',2.05,-12,1);W('pop',2.8,-12,1.15);W('gasp',3.65,-15,1.1);W('whoosh',4.0,-14,1.1);snap(4.72,-8)
W('whoosh',5.16,-12,1.1);W('whoosh',6.02,-12,1);W('scrape',6.14,-13,1.4,.2,.7);W('gasp',6.95,-16,1.05)
W('whoosh',10.28,-14,1);steps(10.9,11.6,.16,-15,.4,0);snap(11.86,-5);W('dun',12.22,-9,1.1);W('hit',12.24,-9,1)
# the banner
W('whoosh',12.9,-14,1.1);W('whoosh',14.25,-14,1);W('pop',15.4,-11,1);W('whoosh',16.38,-11,.9);W('kick',17.2,-5,.55);W('dun',17.22,-6,.85)
W('whoosh',18.42,-14,.95);W('scrape',19.3,-19,1.5,0,.5);ding(20.75,-19)
W('whoosh',21.72,-14,1.1);W('pop',22.3,-13,.9);W('dun',23.15,-12,1.1)
# mum shows up in the photo, crying
W('whoosh',23.74,-13,.85);tone(25.5,220,440,2.0,-23,'z',dec=1);W('kick',27.7,-6,.55);W('dun',28.28,-6,.8);W('sob',28.4,-13,1)
W('whoosh',29.2,-14,1);W('pop',30.1,-13,1);W('whoosh',31.34,-12,1.1);W('scrape',31.9,-15,1.3,.3,.4);W('whoosh',32.45,-9,.8);W('hit',33.03,-8,.9);W('gasp',33.15,-15,1)
# old photos
W('whoosh',34.2,-14,.9);W('whoosh',35.9,-15,1)
for t,x in((37.5,.9),(38.35,1),(39.0,1.1),(39.42,1.2),(39.86,1.35)): W('pop',t,-10,x);W('whoosh',t-.06,-17,1.3)
W('dun',40.65,-11,.95);W('hit',41.8,-10,.9)
W('whoosh',42.38,-16,1);W('sob',44.75,-20,1.1,-.2)
# the shadow has a cap
W('whoosh',45.18,-15,1);W('whoosh',46.5,-14,.9);W('pop',47.6,-12,.8);tone(48.2,150,300,1.8,-22,'z',dec=.8);W('kick',50.09,-4,.5);W('dun',50.1,-6,.9);ding(50.15,-18)
W('gasp',50.88,-13,1.1);W('whoosh',51.32,-14,1);snap(53.1,-3)
# one year later
W('whoosh',53.66,-10,.9);W('bell',53.8,-16,1,0,1.2);steps(54.2,55.1,.09,-14,-.6,.5);W('whoosh',55.95,-15,1);W('pop',56.5,-11,1.1);W('whoosh',56.34,-15,1.1);ding(57.98,-21)
W('whoosh',58.38,-14,1);W('sob',58.75,-19,1.15);snap(59.72,-4);W('fireworks',60.3,-11,1);W('pop',60.95,-11);W('pop',61.84,-10,1.1);W('pop',62.55,-10,1.25);W('fireworks',62.1,-14,.93,.2)
W('whoosh',63.58,-12,.95);W('whoosh',64.5,-9,1)
# ambience: changes with the place
amb=load('a/plaza.mp3');amb*=.09/np.sqrt((amb**2).mean())
L=len(amb);cf=SR;loop=amb.copy();loop[:cf]=amb[:cf]*np.linspace(0,1,cf)[:,None]+amb[-cf:]*np.linspace(1,0,cf)[:,None];loop=loop[:-cf]
A=np.tile(loop,(int(N/len(loop))+2,1))[:N].copy()
T=np.arange(N)/SR
TU=np.where(T<7.34,T,T+OFF)
def env(P):return np.interp(TU,[p[0] for p in P],[p[1] for p in P])
A*=env([(0,.4),(5.2,.55),(12,.5),(14.3,.4),(18.4,.25),(28,.2),(47,.15),(53,.25),(54,.6),(60.2,.7),(63.1,.5),(65.1,.4)])[:,None]
# music: story arc + hard drops
m=load('a/music.mp3');_e=np.abs(m).max(1);m=m[max(0,np.argmax(_e>.03)-480):]
# the opening is 3 s shorter: take a similar-sounding stretch out of the playful part of the music
_m=m.mean(1)[::8].astype(np.float64);_q=SR//8;_b=(-9,0,0)
for c in np.arange(2.5,5.5,.05):
    p=_m[int(c*_q):int((c+.5)*_q)];z=_m[int((c+2.3)*_q):int((c+4.3)*_q)];x=np.correlate(z,p,'valid')/np.sqrt((p**2).sum()*np.convolve(z**2,np.ones(len(p)),'valid')+1e-9);k=int(np.argmax(x))
    if x[k]>_b[0]:_b=(x[k],c,2.3+k/_q)
print('music cut: match %.2f at %.2f s, %.2f s out'%_b)
_c=int(_b[1]*SR);_l=int(_b[2]*SR);_f=int(.12*SR);_w=np.linspace(0,1,_f)[:,None]
m=np.concatenate([m[:_c],m[_c:_c+_f]*np.cos(_w*np.pi/2)+m[_c+_l:_c+_l+_f]*np.sin(_w*np.pi/2),m[_c+_l+_f:]])[:N];m=np.pad(m,((0,N-len(m)),(0,0)));m*=.1/np.sqrt((m**2).mean())
# the generated music has a quiet middle and a loud end: level it (2 s window) before the story arc
_r=np.sqrt(np.convolve((m**2).mean(1)[::480],np.ones(200)/200,'same'));_g=np.clip((.1/np.maximum(_r,.01))**.75,.4,3);m=m*np.interp(np.arange(N),np.arange(len(_g))*480,_g)[:,None]
M=env([(0,1.3),(1.35,1.2),(1.42,.6),(2.2,1.1),(5.2,1.15),(12.15,1.1),(12.22,.4),(13,.9),(17.1,.8),(17.2,.5),(18.4,.8),(21.8,.8),(25.4,.6),(27.6,.45),(28.6,.8),(31.4,1),(32.9,1.1),(33.05,.15),(34.2,.5),(37.5,.9),(40.5,.8),(40.65,.25),(42.4,.5),(47.6,.6),(49.9,.35),(50.09,.9),(53.1,1),(53.7,1.1),(58.4,1.05),(59.7,1.1),(65.1,1.2)]);M*=env([(0,1.2),(20,1.2),(21,1),(44,1),(48,1.1),(51,.78),(60,.74),(65.1,.95)])
v=load('a/voice_v2.wav')[:N];v=np.pad(v,((0,max(0,N-len(v))),(0,0)));v*=.13/np.sqrt((v[np.abs(v[:,0])>.004]**2).mean())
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
