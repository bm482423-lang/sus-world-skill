import numpy as np,subprocess
SR=48000;D=15.0;N=int(SR*D);T=np.arange(N)/SR
def load(f,ss=0,d=99,rate=1):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(ss),'-t',str(d),'-i',f,'-af',f'aresample=48000,asetrate={int(48000*rate)},aresample=48000','-f','f32le','-ac','2','-ar','48000','-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
db=lambda g:10**(g/20)
def env(P):return np.interp(T,*zip(*P))[:,None]
def loop(f):
    x=load(f);x=x/np.sqrt((x**2).mean()+1e-9);return np.tile(x,(N//len(x)+2,1))[:N]
fx=np.zeros((N,2));vo=np.zeros((N,2))
def put(x,t,peak,to=fx,pan=0):
    x=x*(db(peak)/np.abs(x).max());f=min(480,len(x)//2);x[:f]*=np.linspace(0,1,f)[:,None];x[-f:]*=np.linspace(1,0,f)[:,None];x=x*[min(1,1-pan),min(1,1+pan)];i=int(t*SR);x=x[:N-i];to[i:i+len(x)]+=x
for ss,d,t in((0.1,2.35,.35),(3.05,1.25,4.4),(5.2,1.8,8.4)):put(load('voz.mp3',ss,d),t,-3 if t<8 else -4,vo)
r=np.random.default_rng(3)
def grillo(f,per,ph):
    a=((T*per+ph)%1<.42)*(np.sin(2*np.pi*31*T)**2);return np.sin(2*np.pi*f*T)*a
g=np.stack([grillo(4300,1.1,0)+.5*grillo(4650,.83,.4),.6*grillo(4300,1.1,0)+grillo(3950,.91,.7)],1)
A=loop('a/viento.mp3')*env([(0,.010),(6.8,.012),(7.1,.03),(11.2,.03),(11.3,0),(11.9,0),(12.3,.03),(15,.03)])+g*env([(0,.0),(4,.002),(6.9,.012),(11.2,.012),(11.3,0),(15,0)])
for i in range(8):put(load('a/paso.mp3',rate=.8+.05*(i%3)),4.2+i*.33,-24,pan=.1*(i%2))
m=load('musica.mp3');m=m/np.sqrt((m**2).mean());m=np.tile(m,(3,1))[int(1*SR):int(1*SR)+N]
M=m*env([(0,0),(6.6,0),(7.2,.030),(11.2,.055),(11.27,0),(12.0,0),(12.6,.05),(14.1,.075),(15,.075)])
put(load('a/retumba.mp3'),8.5,-14);put(load('bee.mp3',.6,2.6,.85),12.0,-9,pan=.35);put(load('a/susto.mp3'),12.75,-10);put(load('muu.mp3',.5,1.2,1.12),14.12,-6)
s=vo+fx+A+M;s*=.7/np.abs(s).max();s.astype(np.float32).tofile('mix.f32')
subprocess.run('ffmpeg -v error -y -f f32le -ar 48000 -ac 2 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 mix.wav',shell=True,check=True)
