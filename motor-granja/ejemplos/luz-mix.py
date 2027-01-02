import numpy as np,subprocess
from voicecheck import check;F='/mnt/project-files/sus-world/2026-12-30-hombro/fonte/'
SR=48000;D=2196/30;N=int(SR*D);T=np.arange(N)/SR;S='/home/user/sus-world-skill/motor/a/'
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
C='a/3cen_a_single1.mp3';C2='a/cen_a_single2.mp3'
put(C,.03,-12,d=2.2)
for k,(t,g) in enumerate([(2.62,-14),(3.35,-16),(4.15,-18),(26.35,-17),(26.95,-19),(28.55,-13),(28.95,-15),(29.35,-14),(70.55,-17),(71.25,-16),(71.95,-13),(72.6,-11)]):put(C if k%2 else C2,t,g+3,d=1.6)
put('a/3loc_old_meta1.mp3',41.0,-14,d=2.72)
put(S+'whoosh.mp3',4.9,-25,d=.8,rate=.7);put(S+'estrella_off.mp3',5.97,-24,d=.5);put(S+'estrella_on.mp3',7.3,-22,d=.7);put(F+'balido.mp3',8.0,-19,d=.6)
put(F+'rebano.mp3',10.1,-22,d=2.2);put(F+'gallina.mp3',11.6,-23,d=.7);put(S+'patitas.mp3',11.9,-25,d=1.2)
put(S+'sob.mp3',15.9,-25,d=1.0,rate=.9);put(S+'paja.mp3',17.0,-23,d=.8);put(S+'paja.mp3',18.1,-25,d=.7)
put(S+'paso.mp3',24.9,-21);put(S+'paso.mp3',25.4,-22);put(S+'paso.mp3',27.6,-20);put(S+'paso.mp3',28.0,-21)
put(F+'gallina.mp3',29.85,-20,d=.6);put(F+'gallina.mp3',32.1,-21,d=.5)
for t in(32.7,33.1,33.5):put(S+'paso.mp3',t,-23)
put(S+'whoosh.mp3',37.6,-25,d=1.0,rate=.6);put('a/res_giant_cr1.mp3',36.4,-27,d=7.3)
put('a/3man_enormous1.mp3',44.74,-11,d=2.6);put(S+'gasp.mp3',46.0,-22,d=.6)
put('a/man_enormous1.mp3',52.15,-16,d=1.6);put(S+'muerde.mp3',53.8,-17,d=.5);put(S+'whoosh.mp3',55.3,-20,d=.5)
put('a/rug_gigantic2.mp3',56.0,-10,d=3.2);put(S+'whoosh.mp3',57.4,-22,d=.5);put(F+'balido.mp3',57.9,-20,d=.5);put(S+'whoosh.mp3',58.5,-21,d=.6,rate=.8);put(F+'muu.mp3',58.95,-20,d=.9)
put(S+'paja.mp3',60.6,-25,d=.7);put(S+'sob.mp3',65.6,-26,d=1.0,rate=.9)
put('a/3res_giant_cr2.mp3',66.9,-24,d=3.0);put(S+'paso.mp3',69.9,-24)
w=load(S+'viento.mp3');w=w/np.sqrt((w**2).mean());w=np.tile(w,(N//len(w)+2,1))[:N]
W=w*env([(0,.010),(4,.006),(13,.006),(13.4,.002),(24,.002),(24.7,.009),(36,.010),(38,.016),(43.7,.016),(43.76,0),(44.72,0),(44.8,.014),(59.9,.012),(60,.002),(66.8,.002),(67,.010),(73,.012)])
M=np.zeros((N,2))
def at(f,t0,P,ss=0):
    global M
    x=load(f,ss);x/=np.sqrt((x**2).mean());i=int(t0*SR);x=x[:N-i];y=np.zeros((N,2));y[i:i+len(x)]=x;M+=y*env([(0,0),(t0,0)]+P+[(D,P[-1][1])])
TE,AC,CZ,TR='a/3ten_instrume1.mp3','a/2ace_instrume1.mp3','a/3caz_instrume1.mp3','a/2sad_instrume1.mp3'
at(TE,0,[(.01,.045),(2.4,.035),(4.6,.035),(5.9,.045),(5.97,0)],2)
at(TE,7.28,[(7.3,.045),(11,.05),(13.1,.045),(13.25,0)],9)
at(TR,13.4,[(13.8,.03),(16,.05),(18.8,.045),(22.5,.05),(24.3,.03),(24.6,0)],1)
at(AC,24.65,[(25,.03),(28,.045),(31.2,.055),(34.2,.05),(34.3,0)],2)
at(AC,35.5,[(36.2,.03),(39,.045),(41,.06),(43.6,.085),(43.74,0)],16)
at(CZ,44.9,[(46.5,.022),(48,.03),(51.9,.045),(52.1,.055),(56,.075),(59.6,.07),(59.9,0)],2)
at(TR,59.95,[(60.2,.045),(63,.05),(65,.055),(66.7,.04),(66.85,0)],14)
at(TE,69.38,[(69.5,.03),(72,.055),(73.1,.06)],20)
e=np.convolve(np.abs(vo).max(1)[::480],np.ones(25)/25,'same');e=np.interp(T,np.arange(len(e))/100,np.clip(e/.05,0,1));M*=1.25*(1-.58*e)[:,None];fx*=(1-.25*e)[:,None]
R=lambda x,a,b:20*np.log10(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-6)
for k in range(0,73,4):print(k,*['%5.0f'%R(x,k,k+4) for x in (vo,fx,W,M)])
check(vo,M,fx,W)
s=vo+fx+W+M;print('silencio 43.8-44.7',R(s,43.8,44.7),'musica',R(M,43.8,44.8));s*=.7/np.abs(s).max();s.astype(np.float32).tofile('mix.f32')
subprocess.run('ffmpeg -v error -y -f f32le -ar 48000 -ac 2 -i mix.f32 -af loudnorm=I=-13.4:TP=-1.5:LRA=11 -ar 48000 mix.wav',shell=True,check=True)
print(subprocess.run('ffmpeg -i mix.wav -af ebur128 -f null - 2>&1 | grep "I:" | tail -1',shell=True,capture_output=True,text=True).stdout)
