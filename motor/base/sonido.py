# Sound library: from sonido import * ; then put/tone/... ; then final(CUES,A,Z,GG). Do not edit per video.
import numpy as np,subprocess,json,re
SR=48000;D=int(open('NF').read())/30;N=int(round(D*SR))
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
class _S(dict):
    def __missing__(s,k): s[k]=norm(load(f'a/{k}.mp3'));return s[k]
S=_S()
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
T=np.arange(N)/SR
def env(P):return np.interp(T,[p[0] for p in P],[p[1] for p in P])
def bucle(f):
    q=load(f);q*=.09/np.sqrt((q**2).mean());cf=SR;l=q.copy();l[:cf]=q[:cf]*np.linspace(0,1,cf)[:,None]+q[-cf:]*np.linspace(1,0,cf)[:,None];l=l[:-cf];return np.tile(l,(int(N/len(l))+2,1))[:N].copy()
def final(CUES,A,Z=(),GG=0):
    # Z: silences [(from,to,level)] over the whole mix, 0.02 = nothing; every edge is 0.1 s
    m=np.zeros((N,2),np.float32)
    for f,t0,t1,fi,fo,g,o in CUES:
        x=load(f'a/{f}.mp3');e=np.abs(x).max(1);x=x[max(0,int(np.argmax(e>e.max()*.05))-96)+int(o*SR):][:int((t1-t0)*SR)]
        if len(x)<int((t1-t0)*SR)-SR//10:print('CURTA',f,t0,len(x)/SR)
        b=np.fft.rfft(x,axis=0);q=np.fft.rfftfreq(len(x),1/SR);y=np.fft.irfft(b*((q>200)&(q<4000))[:,None],len(x),axis=0)
        x=x*min(.05/np.sqrt((y**2).mean()),.16/np.sqrt((x**2).mean()))*db(g)  # same loudness on a phone, then the scene's own level
        n=len(x);x=x*(np.minimum(1,np.arange(n)/(fi*SR))*np.minimum(1,np.arange(n)[::-1]/(fo*SR)))[:,None];i=int(t0*SR);x=x[:N-i];m[i:i+len(x)]+=x.astype(np.float32)
    M=1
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
    MUS=m*(db(GG)*10**(-7*duck/20))[:,None]
    SFX=fx*1.08*(10**(-10.5*duck/20))[:,None]
    AMB=A*.72*(10**(-14*duck/20))[:,None]  # fire, wind, crowd: constant sounds mask speech, so they drop the most
    import voicecheck;voicecheck.check(v,MUS,SFX,AMB)
    mix=v+MUS+SFX+AMB

    _z=np.ones(N)
    for a0,b0,q in Z: _z=np.minimum(_z,np.interp(T,[a0-.05,a0+.05,b0-.05,b0+.05],[1,q,q,1]))
    mix=mix*_z[:,None]
    x=np.tanh(mix*1.4)/1.2
    x.astype(np.float32).tofile('mix.f32')
    for n,q in(('voz',v),('musica',MUS),('sfx',SFX),('amb',AMB)):print(n,round(20*np.log10(np.sqrt((q**2).mean())+1e-9),1))
    MUS.astype(np.float32).tofile('mus.f32')
    # one fixed gain up to -14 LUFS, so the silences stay silent
    def lufs(f,o=''): return float(re.findall(r'I: +(-?[\d.]+) LUFS',subprocess.run(f'ffmpeg -nostdin {o} -i {f} -af ebur128 -f null - 2>&1',shell=True,capture_output=True,text=True).stdout)[-1])
    _g=-14-lufs('mix.f32','-f f32le -ar 48000 -ac 2')
    for _ in range(2):
        subprocess.run(f'ffmpeg -nostdin -v error -y -f f32le -ar 48000 -ac 2 -i mix.f32 -af volume={_g}dB,alimiter=limit=0.84:level=0 -ar 48000 mix.wav',shell=True);_g+=-14-lufs('mix.wav')
    print(subprocess.run('ffmpeg -nostdin -i mix.wav -af ebur128=peak=true -f null - 2>&1|tail -12|grep -E "I:|Peak:|LRA:"',shell=True,capture_output=True,text=True).stdout, N/SR)

