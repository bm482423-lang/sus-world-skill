import numpy as np,subprocess
SR=48000;D=60.4;N=int(SR*D);T=np.arange(N)/SR;G='/root/granja/'
def load(f,ss=0,d=99,rate=1):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(ss),'-t',str(d),'-i',f,'-af',f'aresample=48000,asetrate={int(48000*rate)},aresample=48000','-f','f32le','-ac','2','-ar','48000','-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
db=lambda g:10**(g/20)
def env(P):return np.interp(T,*zip(*P))[:,None]
def loop(f,ss=0):
    x=load(f,ss);x=x/np.sqrt((x**2).mean()+1e-9);return np.tile(x,(N//len(x)+2,1))[:N]
fx=np.zeros((N,2))
def put(f,t,peak,ss=0,d=99,rate=1,pan=0):
    x=load(f,ss,d,rate)
    if not ss:
        a=np.abs(x).max(1);x=x[max(0,int(np.argmax(a>.08*a.max()))-240):]
    x=x*(db(peak)/np.abs(x).max());f=min(480,len(x)//2);x[:f]*=np.linspace(0,1,f)[:,None];x[-f:]*=np.linspace(1,0,f)[:,None]
    x=x*[min(1,1-pan),min(1,1+pan)];i=int(t*SR);x=x[:N-i];fx[i:i+len(x)]+=x
v=load('a/voz.wav');vo=np.zeros((N,2));vo[:min(N,len(v))]=v[:N];vo*=db(-3)/np.abs(vo).max()
S='sfx/'
# el hombro: un crujido cada vez que sube
pops=[.75,1.5,2.25,3.0,3.75]+[4.3+.62*i for i in range(14)]+[15.25,15.85]+[16.25+.62*i for i in range(7)]+[20.62,21.07]+[21.75+.58*i for i in range(4)]+[24.28,25.2]+[25.85,26.95,28.05]+[29.6,30.4,31.2,32,34,34.8,35.5]+[40.8+.55*i for i in range(7)]+[45.95,46.4,47.2,48,49.4,50]+[53.3,54.5]+[58.72,59.4,60.05]
for i,t in enumerate(pops):put('a/pop.mp3',t,-13 if t<4 or t>50 else -19,d=.6,rate=.92+.05*(i%4),pan=.2)
put('a/balido.mp3',4.6,-17);put('a/balido.mp3',7.75,-19,rate=1.06)
for t in(9.5,9.95,10.4):put(S+'paso.mp3',t,-24)
put(S+'patitas.mp3',14.5,-22,d=1.2,pan=.4);put(S+'gasp.mp3',15.3,-20,d=.7)
put('a/rebano.mp3',16.3,-19,d=4.5);put('a/gallina.mp3',20.5,-24,d=1)
put(S+'paja.mp3',23.8,-20,d=.9);put(S+'gasp.mp3',25.2,-20,d=.5)
for i in range(5):put(S+'paso.mp3',25.8+i*.72,-19,rate=.75)
put(S+'record.mp3',31.75,-22,d=.5);put('a/gallina.mp3',32.72,-12,pan=.4);put(G+'muu.mp3',34.72,-17,ss=.5,d=.8,rate=1.12)
put('a/gallina.mp3',36.3,-22,pan=-.5);put(S+'retumba.mp3',38.25,-13);put('a/bicho.mp3',40.0,-9,d=.9)
for t in(44.75,45.2,45.65):put(S+'whoosh.mp3',t,-15,d=.5)
put('a/bicho.mp3',46.05,-19,d=.5);put('a/balido.mp3',47.75,-20,d=1.2,rate=1.08,pan=-.4);put(S+'paja.mp3',50.2,-18,d=.8,pan=-.3);put(S+'whoosh.mp3',50.55,-11,d=.5)
put(G+'muu.mp3',51.75,-18,ss=.5,d=.7,rate=1.25);put(S+'cruje.mp3',53.25,-18,d=.6);put(S+'cruje.mp3',54.45,-16,d=.6)
put('a/bicho.mp3',58.75,-12,d=1);put(S+'susto.mp3',58.72,-13)
W=loop(S+'viento.mp3')*env([(0,.02),(4.3,.02),(4.5,.004),(21,.004),(26,.014),(37.0,.02),(37.4,.003),(38.2,.003),(38.6,.02),(55.4,.02),(56,.035),(60.4,.02)])
C=lambda x,P:x*env([(0,0)]+P+[(D,0)])
b=loop(G+'musica.mp3',1)
M=C(b,[(.01,.055),(4.2,.05),(4.6,.018),(9,.018),(13.3,.018),(13.5,0),(14.6,0),(15.3,.04),(16.1,.04),(16.25,0)])
def at(f,t0,P):
    x=load(f);x/=np.sqrt((x**2).mean());y=np.zeros((N,2));i=int(t0*SR);x=np.tile(x,(3,1))[:N-i];y[i:i+len(x)]=x;return C(y,P)
M+=at('a/baile.mp3',16.3,[(16.29,0),(16.3,.095),(17.8,.075),(20.5,.085),(21.8,.075),(21.95,0)])
M+=at(G+'musica.mp3',21.9,[(21.9,0),(22.3,.03),(27,.045),(31.7,.055),(31.85,0),(32.7,0)])
M+=at('a/caza.mp3',32.75,[(32.74,0),(32.76,.06),(34.8,.05),(37.1,.05),(37.2,0)])
M+=at('a/caza.mp3',40.9,[(40.9,0),(41.1,.045),(44.5,.075),(46.2,.07),(46.6,.04),(48.4,.045),(50.5,.07),(50.95,.06),(51.1,0)])
M+=at(G+'musica.mp3',52.4,[(52.4,0),(52.9,.03),(55.4,.035),(55.6,0),(58.7,0),(58.75,.065),(60.3,.055)])
e=np.convolve(np.abs(vo).max(1)[::480],np.ones(25)/25,'same');e=np.interp(T,np.arange(len(e))/100,np.clip(e/.05,0,1));M*=(1-.45*e)[:,None]
R=lambda x,a,b:20*np.log10(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-6)
for k in range(0,60,3):print(k,*['%5.0f'%R(x,k,k+3) for x in (vo,fx,W,M)])
s=vo+fx+W+M;s*=.7/np.abs(s).max();s.astype(np.float32).tofile('mix.f32')
subprocess.run('ffmpeg -v error -y -f f32le -ar 48000 -ac 2 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 mix.wav',shell=True,check=True)
