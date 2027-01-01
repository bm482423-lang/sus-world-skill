import numpy as np,subprocess
from voicecheck import check
SR=48000;D=2191/30;N=int(SR*D);T=np.arange(N)/SR;S='/home/user/sus-world-skill/motor/a/'
def load(f,ss=0,d=99,rate=1):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(ss),'-t',str(d),'-i',f,'-af',f'aresample=48000,asetrate={int(48000*rate)},aresample=48000','-f','f32le','-ac','2','-ar','48000','-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
db=lambda g:10**(g/20)
def env(P):return np.interp(T,*zip(*P))[:,None]
fx=np.zeros((N,2))
def put(f,t,peak,ss=0,d=99,rate=1,pan=0):
    x=load(f,ss,d,rate)
    if not ss:
        q=np.abs(x).max(1);x=x[max(0,int(np.argmax(q>q.max()*.08))-200):]
    x=x/np.abs(x).max()*db(peak);k=min(2400,len(x)//3);x[-k:]*=np.linspace(1,0,k)[:,None];x[:96]*=np.linspace(0,1,96)[:,None]
    x=x*np.array([min(1,1-pan),min(1,1+pan)]);i=int(t*SR);x=x[:N-i];fx[i:i+len(x)]+=x
vo=load('voz.wav')[:N];vo=np.vstack([vo,np.zeros((N-len(vo),2))]);vo*=10**(-17/20)/np.sqrt((vo[np.abs(vo).max(1)>.02]**2).mean())
put('a/techo2.mp3',.02,-13);put('a/techo3.mp3',1.1,-20);put(S+'whoosh.mp3',.75,-26,d=.6,rate=.7)
put('a/balido.mp3',2.95,-24,d=.8);put(S+'ronquido.mp3',4.5,-24,d=2.2);put('a/balido.mp3',10.15,-23,d=1);put('a/gallina.mp3',10.5,-27,d=.7)
put(S+'patitas.mp3',13.5,-22,d=1.3);put('a/balido.mp3',14.25,-22,rate=1.1,d=.6,pan=.2)
for t in(14.85,15.2,15.55,15.9):put(S+'paso.mp3',t,-22,pan=-.3)
put(S+'whoosh.mp3',22.0,-25,d=.5);put(S+'whoosh.mp3',23.2,-26,d=.5)
put('a/gallina.mp3',25.98,-14,d=.5);put('a/gallina.mp3',27.9,-25,d=.6);put('a/rebano.mp3',28.5,-23,d=2.2);put(S+'gasp.mp3',31.66,-20,d=.7)
for t in(42.05,42.2):put(S+'toc.mp3',t,-26,d=.15)
put(S+'apagon.mp3',42.32,-15,d=1.0);put(S+'gasp.mp3',42.75,-25,d=.5,pan=.3);put('a/golpe1.mp3',43.66,-13,d=2.1);put(S+'paja.mp3',46.0,-22,d=.7)
put(S+'sob.mp3',47.7,-22,d=1.6,rate=1.15,pan=.2)
for t,r in((56.25,1),(57.1,.92)):put('a/balido.mp3',t,-26,d=.6,rate=r)
put('a/risas1.mp3',60.65,-20,d=2.4);put(S+'record.mp3',62.85,-25,d=.4)
put('a/techo2.mp3',64.75,-17);put('a/golpe4.mp3',66.5,-23,d=1.5);put('a/techo3.mp3',66.75,-19);put('a/golpe3.mp3',69.62,-9,d=1.6);put('a/techo2.mp3',68.1,-19,rate=.85);put('a/techo2.mp3',70.9,-20);put(S+'whoosh.mp3',71.4,-24,d=.8,rate=.6);put('a/techo3.mp3',72.0,-17,d=.95)
w=load(S+'viento.mp3');w=w/np.sqrt((w**2).mean());w=np.tile(w,(N//len(w)+2,1))[:N]
W=w*env([(0,.012),(2.7,.012),(2.9,.002),(4.3,.006),(9,.003),(33,.003),(36.4,.013),(43.6,.013),(43.8,.018),(47.4,.008),(60.4,.008),(60.7,.002),(63.2,.005),(64.4,.005),(64.55,0),(65.85,0),(66.2,.014),(73,.012)])
M=np.zeros((N,2))
def at(f,t0,P,ss=0):
    global M
    x=load(f,ss);x/=np.sqrt((x**2).mean());i=int(t0*SR);x=x[:N-i];y=np.zeros((N,2));y[i:i+len(x)]=x;M+=y*env([(0,0),(t0,0)]+P+[(D,P[-1][1])])
TE,VI,CA='a/tenso1.mp3','a/vigilia1.mp3','a/calor1.mp3'
at(TE,0,[(.01,.055),(2.75,.045),(4.2,.03),(4.35,0)],2)
at(CA,4.6,[(5.4,.016),(8.9,.016),(9.1,0)])
at(CA,13.4,[(13.7,.03),(15.7,.045),(18.8,.035),(18.95,0)],6)
at(TE,21.6,[(21.9,.028),(25.1,.035),(25.25,0)],8)
at(TE,26.35,[(26.37,.05),(30.8,.055),(30.92,0)],14)
at(VI,32.3,[(33.5,.025),(36.4,.045),(41.6,.055),(42.3,.06),(42.34,0)],12)
at(VI,43.68,[(43.72,.055),(45.9,.06),(45.96,0)],24)
at(CA,47.8,[(48.8,.022),(53.4,.030),(57.8,.030),(58.25,0)],4)
at(CA,60.62,[(60.65,.055),(62.7,.05),(62.85,0)],12)
at(VI,66.6,[(66.7,.06),(70.1,.085),(70.3,0)],24)
at(TE,70.3,[(70.35,.035),(72.9,.055),(73.0,.055)],20)
e=np.convolve(np.abs(vo).max(1)[::480],np.ones(25)/25,'same');e=np.interp(T,np.arange(len(e))/100,np.clip(e/.05,0,1));M*=1.5*(1-.5*e)[:,None];fx*=(1-.25*e)[:,None]
R=lambda x,a,b:20*np.log10(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-6)
for k in range(0,73,4):print(k,*['%5.0f'%R(x,k,k+4) for x in (vo,fx,W,M)])
check(vo,M,fx,W)
s=vo+fx+W+M;print('silencio 64.6-65.8',R(s,65.5,65.85),'musica',R(M,64,65.8));s*=.7/np.abs(s).max();s.astype(np.float32).tofile('mix.f32')
subprocess.run('ffmpeg -v error -y -f f32le -ar 48000 -ac 2 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 mix.wav',shell=True,check=True)
print(subprocess.run('ffmpeg -i mix.wav -af ebur128 -f null - 2>&1 | grep "I:" | tail -1',shell=True,capture_output=True,text=True).stdout)
