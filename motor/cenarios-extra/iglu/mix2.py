import numpy as np,subprocess,json,re
SR=48000;D=2247/30;N=int(round(D*SR))
def load(f,rate=1.0,af=None):
    a=['ffmpeg','-nostdin','-v','error','-i',f]
    fl=[]
    if rate!=1: fl.append(f'asetrate=44100*{rate},aresample=48000')
    if af: fl.append(af)
    if fl:a+=['-af',','.join(fl)]
    x=np.frombuffer(subprocess.run(a+['-f','f32le','-ac','2','-ar','48000','-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy();return x
def norm(x,p=.9):
    # trim leading silence so hits land on the frame
    e=np.abs(x).max(1);i=np.argmax(e>e.max()*.06);x=x[max(0,i-96):];return x*(p/np.abs(x).max())
db=lambda d:10**(d/20)
S={k:norm(load(f'a/{k}.mp3')) for k in 'gasp whoosh pop dun hit tapa nieve cruje paso crayon canta_mal opera1 poof burst susto glass freeze sob'.split()}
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
def bubbles(a,b,g):  # pot on the stove, soft
    r=np.random.default_rng(5);t=a
    while t<b: f=r.uniform(260,520);tone(t,f,f*1.7,.07,g+r.uniform(-4,2),pan=r.uniform(0,.3),dec=5);t+=r.uniform(.07,.2)
def latido(a,b,sp0,sp1,g):  # heartbeat, faster and faster
    t=a
    while t<b: k=(t-a)/(b-a);tone(t,62,44,.16,g,dec=5);tone(t+.17,54,40,.18,g-4,dec=5);t+=sp0+(sp1-sp0)*k
def zumbido(a,b,f,g):  # low drone that swells
    n=int((b-a)*SR);u=np.arange(n)/SR;y=(np.sin(2*np.pi*f*u)+.6*np.sin(2*np.pi*f*1.06*u)+.25*np.sin(2*np.pi*f*2.02*u))*np.sin(np.pi*np.minimum(1,u/(b-a)))**.7*db(g);i=int(a*SR);fx[i:i+n]+=y[:N-i,None]
# 1 crying out of the igloo; the hand that draws alone
W('dun',.02,-14,.75);W('sob',1.9,-21,1.25,-.4,1.6)
for i in range(3): W('nieve',3.7+i*.33,-22,1.2,.4,.25)
W('susto',7.78,-9,.9);tone(7.8,180,420,.45,-20)
for i in range(6): W('paso',8.6+i*.14,-19,1.3,-.3+i*.1)
for i in range(4): W('crayon',9.4+i*.72,-9-i*.5,.92+.05*i,.2,.72)
ding(12.15,-19);W('dun',14.85,-17,1.3)
# 2 don Ramon
for i in range(18): tick(16.3+i*.143,-24,.2)
W('canta_mal',22.42,-4,1.0,.1,.66)
for i in range(7): W('paso',23.1+i*.2,-22,1.3,.3-i*.08)
W('whoosh',24.3,-19,1.1);W('pop',24.6,-17,.9)
for i in range(6): W('paso',27.7+i*.4,-19-i*1.5,.9)
for a in (28.5,29.63): W('pop',a,-18,1.2)
# 3 inside: the way out is gone
W('whoosh',30.35,-17,.8)
for i in range(4): W('paso',30.7+i*.3,-20,.8)
W('freeze',32.56,-11,.8,0,1.1);W('dun',32.6,-11,.6);zumbido(32.6,43.4,46,-20)
latido(33.9,36.0,.8,.8,-13)
W('tapa',35.18,-13,1.6,.1,.2);tick(35.2,-12)
W('cruje',38.9,-25,.7,.3,.7);W('cruje',41.2,-26,.8,-.3,.7)
for a in (41.95,42.8,43.3): W('whoosh',a,-25,1.4,.2,.4)
W('dun',44.42,-9,.55)
# 4 outside, almost still
W('whoosh',45.95,-19,.7);W('pop',48.09,-18,.8)
# 5 one more day, and then all the others
W('whoosh',48.95,-19,.8);W('crayon',50.85,-6,.8,.3,.6)
for i in range(9): W('crayon',52.0+i*.125,-11+i*.4,1.0+i*.07,-.4+.1*i,.13)
tone(52.0,200,760,1.15,-19,dec=.6)
W('burst',53.2,-15,.8);W('gasp',53.35,-15,1.1)
W('sob',54.7,-20,1.2,0,1.4)
W('susto',56.8,-14,.9)
for i in range(4): W('crayon',58.4+i*.85,-11,.85+.04*i,.2,.8)
# 6 the plug, and don Ramon
W('nieve',62.6,-13,.8,.3,1.1);W('tapa',63.7,-10,.6)
for a in (64.0,64.4): W('pop',a,-21,.9)
W('dun',66.95,-14,.7)
for a in (67.77,68.7): W('hit',a+.05,-15,.6)
W('burst',69.72,-8,.8);W('poof',69.74,-9,.8)
W('opera1',70.45,-14,1,0,1.2);W('opera1',71.62,-2,1,0,1.62)
W('nieve',73.3,-18,1.2,0,.4);W('dun',74.0,-15,.75)
# ambience: changes with the place
T=np.arange(N)/SR
def env(P):return np.interp(T,[p[0] for p in P],[p[1] for p in P])
def bucle(f):
    q=load(f);q*=.09/np.sqrt((q**2).mean());cf=SR;l=q.copy();l[:cf]=q[:cf]*np.linspace(0,1,cf)[:,None]+q[-cf:]*np.linspace(1,0,cf)[:,None];l=l[:-cf];return np.tile(l,(int(N/len(l))+2,1))[:N].copy()
A=bucle('a/viento.mp3')*env([(0,.6),(30.2,.6),(30.5,0),(45.8,0),(46,.16),(48.8,.16),(49,0),(53.1,0),(53.3,.6),(D,.6)])[:,None]+bucle('a/cueva.mp3')*env([(0,0),(30.2,0),(30.5,.6),(32.6,.7),(32.8,1),(43.2,.9),(43.7,.25),(45.8,.3),(46,0),(48.9,0),(49.1,.9),(53,1),(53.2,0),(D,0)])[:,None]
# music: story arc + hard drops
m=load('a/music.mp3');_e=np.abs(m).max(1);m=m[max(0,np.argmax(_e>.03)-480):][:N];m=np.pad(m,((0,N-len(m)),(0,0)));m*=.1/np.sqrt((m**2).mean())
# the generated music has a quiet middle and a loud end: level it (2 s window) before the story arc
_r=np.sqrt(np.convolve((m**2).mean(1)[::480],np.ones(200)/200,'same'));_g=np.clip((.1/np.maximum(_r,.01))**.75,.4,3);m=m*np.interp(np.arange(N),np.arange(len(_g))*480,_g)[:,None]
M=env([(0,1.05),(5,.95),(7.6,.45),(8.6,1.0),(12.8,.9),(15,.75),(21.9,.7),(22.1,.1),(23.0,.1),(23.6,.8),(27.4,.7),(30.2,.4),(32.3,.3),(32.6,0),(34.6,.1),(37,.45),(41.8,.4),(43.0,0),(44.4,0),(45.0,.45),(46.1,.3),(48.9,.4),(50.5,.6),(52.0,.8),(53.05,1.0),(53.25,.5),(57,.55),(59,.85),(62.3,.8),(63.6,.85),(66.8,.7),(67.4,.15),(69.7,0),(73.0,0),(73.3,.9),(D,1.05)])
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
m=eq(m,lambda q:bell(q,2200,1.3,-9))  # hole in the music where the words live
# duck music and effects under voice: the gain drops 80 ms before a word and comes back slowly
a=np.abs(v[:,0]);h=480;a=a[:len(a)//h*h].reshape(-1,h).max(1);on=(a>.03).astype(float)
on=np.array([on[max(0,i-25):i+9].max() for i in range(len(on))]);on=np.convolve(np.pad(on,8,'edge'),np.ones(17)/17,'valid')
duck=np.interp(np.arange(N),np.arange(len(on))*h+h/2,on)
MUS=m*(M*db(2.8)*10**(-12*duck/20))[:,None]*.95*1.2
SFX=fx*1.08*(10**(-10.5*duck/20))[:,None]
AMB=A*.72*(10**(-14*duck/20))[:,None]  # fire, wind, crowd: constant sounds mask speech, so they drop the most
import voicecheck;voicecheck.check(v,MUS,SFX,AMB)
mix=v+MUS+SFX+AMB

_z=np.interp(T,[43.45,43.6,43.8,43.84],[1,.05,.05,1]);mix=mix*_z[:,None]  # nothing, just before the truth
x=np.tanh(mix*1.4)/1.2
x.astype(np.float32).tofile('mix.f32')
for n,q in(('voz',v),('musica',MUS),('sfx',SFX),('amb',AMB)):print(n,round(20*np.log10(np.sqrt((q**2).mean())+1e-9),1))
b=load('a/music.mp3');print('music env',[round(20*np.log10(np.sqrt((b[i*SR*2:(i+1)*SR*2]**2).mean())+1e-9)) for i in range(30)])
# one fixed gain up to -14 LUFS, so the silences stay silent
def lufs(f,o=''): return float(re.findall(r'I: +(-?[\d.]+) LUFS',subprocess.run(f'ffmpeg -nostdin {o} -i {f} -af ebur128 -f null - 2>&1',shell=True,capture_output=True,text=True).stdout)[-1])
_g=-14-lufs('mix.f32','-f f32le -ar 48000 -ac 2')
for _ in range(2):
    subprocess.run(f'ffmpeg -nostdin -v error -y -f f32le -ar 48000 -ac 2 -i mix.f32 -af volume={_g}dB,alimiter=limit=0.84:level=0 -ar 48000 mix.wav',shell=True);_g+=-14-lufs('mix.wav')
print(subprocess.run('ffmpeg -nostdin -i mix.wav -af ebur128=peak=true -f null - 2>&1|tail -12|grep -E "I:|Peak:|LRA:"',shell=True,capture_output=True,text=True).stdout, N/SR)
