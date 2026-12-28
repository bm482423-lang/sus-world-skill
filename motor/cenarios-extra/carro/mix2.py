import numpy as np,subprocess,json,re
SR=48000;D=2216/30;N=int(round(D*SR))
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
S={k:norm(load(f'a/{k}.mp3')) for k in 'gasp whoosh pop dun hit tapa nieve cruje paso crayon canta_mal opera1 poof burst susto glass freeze sob ronquido'.split()}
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
_k=load('a/golpes.mp3');_k=norm(_k[int(.96*SR):int(1.6*SR)]);S['nudo']=_k
def nudo(t,g,r=1.0):  # one knock from inside the boot
    n=int(len(_k)/r);x=np.stack([np.interp(np.arange(n)*r,np.arange(len(_k)),_k[:,c]) for c in(0,1)],1).astype(np.float32);S['_n']=x;put('_n',t,g);tone(t,78,46,.16,g-5,dec=5)
# 1 morning: he hushes Tomi, then something knocks
W('dun',.02,-14,.75)
for i in range(6): W('paso',1.8+i*.16,-21,1.3,-.3)
for i in range(6): W('paso',3.85+i*.16,-21,1.3,-.2)
W('whoosh',6.2,-19,1.2)
for t,r in((9.68,1.0),(10.02,.96),(10.36,.9)): nudo(t,-3,r)
W('gasp',10.55,-17,1.1);W('dun',12.35,-14,.65)
W('whoosh',12.8,-24,.8);latido(16.2,18.2,.9,.9,-18)
for i in range(6): W('paso',18.3+i*.16,-20,1.4,-.4+i*.04)
# 2 night
for i in range(6): W('paso',22.4+i*.2,-23,1.15,-.4+i*.06)
zumbido(24.0,30.1,46,-21);nudo(28.93,-13,.8);nudo(29.32,-15,.85)
W('susto',30.12,-9,.9)
W('whoosh',32.3,-18,1.1);W('sob',35.05,-22,.85,.3,1.0)
latido(35.9,39.8,.75,.42,-13)
for t in(37.0,38.25): W('pop',t+.03,-15,.8);W('cruje',t-.1,-22,1.3,0,.3)
W('whoosh',39.88,-12,.9);W('pop',39.95,-13,.6)
x=load('a/maletero.mp3');S['clic']=norm(x[int(.74*SR):int(1.3*SR)]);S['chir']=norm(x[int(1.38*SR):int(2.4*SR)])
W('clic',40.98,-6);put('chir',41.6,-13,maxd=1.0);W('cruje',42.6,-14,.55,0,1.3)
zumbido(41.4,46.0,44,-17);tone(44.35,620,660,.8,-27,dec=2)
W('dun',46.05,-8,.5);W('susto',46.63,-13,.7)
zumbido(48.3,55.6,46,-23);W('cruje',53.9,-19,.6,0,.9)
for i in range(5): W('paso',55.5+i*.12,-17,1.3,-.2)
x=load('a/portazo.mp3');S['port']=norm(x[int(.19*SR):]);W('port',56.27,-1);W('hit',56.3,-9,.7);W('gasp',56.75,-19,1.0)
latido(57.0,59.8,.7,1.0,-15);W('nieve',60.85,-19,.8,.4,.4);W('ronquido',61.35,-22,1.0,.35,.75)
# 3 morning again
W('ronquido',62.7,-27,1.0,.35,1.2)
for i in range(6): W('paso',62.6+i*.15,-20,1.4,-.5+i*.05)
W('whoosh',65.0,-20,1.2)
for t,r in((66.92,.95),(67.22,.9),(67.5,.84)): nudo(t,-4,r)
nudo(69.86,-14,.8);zumbido(68.0,71.6,46,-20);latido(68.2,69.8,.7,.7,-17)
W('whoosh',70.72,-14,1.0);W('hit',71.09,-8,.8);W('dun',71.12,-12,.6)
for i in range(4): W('paso',71.45+i*.15,-21,1.3)
W('dun',73.25,-14,.75)
# ambience: wind, louder at night, gone when the boot opens
T=np.arange(N)/SR
def env(P):return np.interp(T,[p[0] for p in P],[p[1] for p in P])
def bucle(f):
    q=load(f);q*=.09/np.sqrt((q**2).mean());cf=SR;l=q.copy();l[:cf]=q[:cf]*np.linspace(0,1,cf)[:,None]+q[-cf:]*np.linspace(1,0,cf)[:,None];l=l[:-cf];return np.tile(l,(int(N/len(l))+2,1))[:N].copy()
A=bucle('a/viento.mp3')*env([(0,.4),(8.6,.4),(9.6,.1),(12,.3),(21.9,.4),(22.2,.7),(26.5,.5),(28.5,.15),(40.8,.4),(44,.1),(46,0),(48,.2),(61.9,.6),(62.2,.4),(66.5,.1),(71,.1),(D,.4)])[:,None]+bucle('a/cueva.mp3')*env([(0,0),(41,0),(43.5,.9),(45.6,.8),(46,.1),(48.3,.5),(56.1,.6),(56.3,0),(D,0)])[:,None]
# music: story arc + hard drops
m=load('a/music.mp3');_e=np.abs(m).max(1);m=m[max(0,np.argmax(_e>.03)-480):][:N];m=np.pad(m,((0,N-len(m)),(0,0)));m*=.1/np.sqrt((m**2).mean())
# the generated music has a quiet middle and a loud end: level it (2 s window) before the story arc
_r=np.sqrt(np.convolve((m**2).mean(1)[::480],np.ones(200)/200,'same'));_g=np.clip((.1/np.maximum(_r,.01))**.75,.4,3);m=m*np.interp(np.arange(N),np.arange(len(_g))*480,_g)[:,None]
M=env([(0,1.0),(6.1,.95),(8.8,.7),(9.55,.08),(11.6,.1),(13.0,.8),(18,.75),(21.7,.9),(22.3,.75),(25,.5),(26.6,.12),(29.9,0),(30.6,.8),(33.3,.9),(35.5,.6),(39.7,.9),(39.95,.1),(43.8,.3),(45.9,.2),(46.05,0),(48.2,0),(49.2,.5),(54.5,.8),(56.2,1.0),(56.32,0),(57.2,.25),(60,.55),(62.3,.75),(66.0,.6),(66.8,.05),(69.8,.05),(71.0,.1),(71.7,.8),(D,1.0)])
v=load('a/voice2.wav')[:N];v=np.pad(v,((0,max(0,N-len(v))),(0,0)));v*=.13/np.sqrt((v[np.abs(v[:,0])>.004]**2).mean())
# the thing in the boot: child-like, behind metal
for a0,b0 in((29.0,29.75),(69.9,70.7)):
    i,j=int(a0*SR),int(b0*SR);q=v[i:j,0].copy();q.astype(np.float32).tofile('q.f32')
    r=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-f','f32le','-ar','48000','-ac','1','-i','q.f32','-af','asetrate=60480,aresample=48000,atempo=0.7937,highpass=f=260,lowpass=f=3400,aecho=0.8:0.7:31|67|120:0.45|0.32|0.2','-f','f32le','-'],capture_output=True).stdout,np.float32)
    f=np.ones(j-i,np.float32);n=480;f[:n]=np.linspace(1,0,n);f[n:-n]=0;f[-n:]=np.linspace(0,1,n);v[i:j]*=f[:,None]
    r=r*np.sqrt((q**2).mean()/max(1e-9,(r[:j-i]**2).mean()))*1.15;v[i:i+len(r)]+=r[:N-i,None]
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
MUS=m*(M*db(7)*10**(-12*duck/20))[:,None]*.95*1.2
SFX=fx*1.08*(10**(-10.5*duck/20))[:,None]
AMB=A*.72*(10**(-14*duck/20))[:,None]  # fire, wind, crowd: constant sounds mask speech, so they drop the most
import voicecheck;voicecheck.check(v,MUS,SFX,AMB)
mix=v+MUS+SFX+AMB

_z=np.interp(T,[47.35,47.5,48.2,48.3],[1,.12,.12,1]);mix=mix*_z[:,None]  # almost nothing after the reveal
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
