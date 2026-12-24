"""Mixes the whole compilation: narration, campfire, score, SFX and the 7 story tracks -> /tmp/mix.wav"""
import numpy as np,subprocess,json,re
SR=48000;SG=json.load(open('segs.json'))
ST=[('la-pizza',58.85,59.06),('el-penal',54.05,54.31),('la-tejedora',58.95,59.2),('los-deseos',50.55,50.76),('el-cambio',53.35,53.6),('el-perro',56.85,57.1),('el-calcetin',57.0,57.3)]
seq=[];t=0
for k in range(8):
    seq.append(('c',k,t));t+=SG[k]['nf']
    if k<7: seq.append(('p',k,t));t+=round(ST[k][1]*30)
N=t*1600;json.dump(dict(seq=seq,nf=t),open('timeline.json','w'));db=lambda d:10**(d/20)
def load(f,af=None):
    x=subprocess.run(['ffmpeg','-v','error','-i',f]+(['-af',af] if af else [])+['-f','f32le','-ac','2','-ar','48000','-'],capture_output=True).stdout
    return np.frombuffer(x,np.float32).reshape(-1,2).copy()
def norm(x,p=.9):
    e=np.abs(x).max(1);i=np.argmax(e>e.max()*.06);x=x[max(0,i-96):];return x*(p/np.abs(x).max())
S={k:norm(load(f'a/{k}.mp3')) for k in 'whoosh gasp dun pop flare phone scrape kick sob fall freeze'.split()}
out=np.zeros((N,2),np.float32)
def add(x,t,g=0):
    i=int(round(t*SR));x=x[:max(0,N-i)];out[i:i+len(x)]+=x*db(g)
def put(k,t,g,rate=1,maxd=None):
    x=S[k]
    if rate!=1:
        n=int(len(x)/rate);u=np.arange(n)*rate;x=np.stack([np.interp(u,np.arange(len(x)),x[:,c]) for c in(0,1)],1).astype(np.float32)
    x=x.copy()
    if maxd:x=x[:int(maxd*SR)]
    f=min(len(x),2400);x[-f:]*=np.linspace(1,0,f)[:,None];add(x,t,g)
def rms(x):return np.sqrt((x**2).mean())
nz=lambda s:re.sub(r'[^\wáéíóúñ]','',s.lower())
def cue(k,w,n=1):
    for a,t in SG[k]['words']:
        if nz(a)==w:
            n-=1
            if n==0:return t
    raise KeyError((k,w))
camp=load('a/camp.mp3');camp*=.055/rms(camp);cf=SR
camp[:cf]=camp[:cf]*np.linspace(0,1,cf)[:,None]+camp[-cf:]*np.linspace(1,0,cf)[:,None];camp=camp[:-cf]
score=load('a/score.mp3');score*=.12/rms(score)
def fade(x,a,b):
    x=x.copy();n=int(a*SR);m=int(b*SR)
    if n:x[:n]*=np.linspace(0,1,n)[:,None]
    if m:x[-m:]*=np.linspace(1,0,m)[:,None]
    return x
# narration, gentle room
def verb(y):
    r=np.random.default_rng(3);n=int(.5*SR);ir=r.normal(0,1,(n,2))*np.exp(-np.arange(n)/SR*11)[:,None];ir/=np.sqrt((ir**2).sum(0))
    L=len(y)+n;F=np.fft.rfft(y,L);w=np.stack([np.fft.irfft(F*np.fft.rfft(ir[:,c],L),L) for c in(0,1)],1);w[:len(y)]*=1;return w[:len(y)]
loops=0
for typ,k,f0 in seq:
    t0=f0/30
    if typ=='p':
        n,_,c=ST[k];x=load(f'a/s_{n}.wav')[:int(c*SR)];q=x[np.abs(x).max(1)>.02];x=fade(x*(.138/rms(q)),.03,.12);add(x,t0+.02)
        put('whoosh',t0-.12,-13,.9);continue
    D=SG[k]['nf']/30;v=np.fromfile(f'a/n{k}.f32',np.float32);v=v*(.135/rms(v[np.abs(v)>.02]));v=v[:int(D*SR)]
    add(np.repeat(v[:,None],2,1),t0);add(verb(v).astype(np.float32),t0,-17)
    e=np.convolve(np.abs(v),np.ones(4800)/4800,'same');duck=np.clip(e/.05,0,1)
    duck=np.convolve(duck,np.ones(9600)/9600,'same')
    n=int(D*SR)
    A=np.tile(camp,(n//len(camp)+2,1))[(k*7*SR)%len(camp):][:n].copy()
    if k==7:
        T=np.arange(n)/SR;c=lambda w,i=1:cue(7,w,i)
        A*=np.interp(T,[0,c('fuego'),c('apaga')+.6,c('un',2)-.35,c('un',2)-.2,D-1.2,D],[1,1,.35,.25,1.1,1.1,0])[:,None]
        off=5.0;m=score[int(off*SR):][:n];M=np.zeros((n,2),np.float32);M[:len(m)]=m
        # fall silent for "YO.", then the warm part
        y=c('yo');M*=np.interp(T,[0,1,y-.7,y-.55,y+.9,y+2.2,D-1.6,D],[0,1,1,.05,.05,1,1,0])[:,None]
        add(M*(1-.62*np.pad(duck,(0,max(0,n-len(duck))))[:n,None]),t0,1)
    else:
        M=score[int((k*3.1+.4)*SR):][:n];M=fade(M,.25,.35);add(M*(1-.6*np.pad(duck,(0,max(0,n-len(duck))))[:n,None]),t0,-1)
    add(fade(A,.05,.08),t0)
    if k: put('kick',t0+.5,-13,.8);put('flare',t0+.52,-9);put('whoosh',t0+.12,-19,1.2)
    P=lambda s,w,i,g,r=1,d=0,**kw:put(s,t0+cue(k,w,i)+d,g,r,**kw)
    if k==0:
        put('dun',t0+.02,-8,.85);put('gasp',t0+.05,-16);P('dun','sombra',1,-6,.8);P('whoosh','nieve',1,-17,.8);P('whoosh','sombra',2,-18);P('whoosh','de',2,-15);P('whoosh','nadie',1,-14)
        P('flare','quema',1,-13);P('pop','siete',1,-11,.8);P('dun','hablar',1,-5,.75);P('flare','primer',1,-9,1,.45)
    if k==1:
        P('whoosh','tomi',1,-14);[P('pop','cinco',1,-13,1+.09*i,i*.13) for i in range(5)];P('dun','y',1,-10,.9);P('whoosh','otra',1,-12);P('pop','otra',1,-12,.7)
    if k==2: P('whoosh','nacho',1,-14);P('whoosh','huellas',1,-19,.8);P('dun','sola',1,-7,.85);P('dun','cuatro',1,-6,.75);P('gasp','cuatro',1,-17,1,.1)
    if k==3: P('whoosh','quién',1,-14);P('pop','yo',1,-17);P('pop','yo',2,-17,1.1);P('pop','pensé',1,-17,.9);P('dun','tú',1,-5,.8);P('gasp','tú',1,-15,1,.1)
    if k==4: P('scrape','movió',1,-9,.8);P('dun','movió',1,-5,.8);P('dun','ahora',1,-13,1);P('whoosh','algo',2,-17,.8);P('whoosh','visera',1,-13);P('gasp','visera',1,-16)
    if k==5: P('whoosh','mateo',1,-14);P('dun','aquí',1,-5,.75);P('freeze','silencio',1,-18,.8);P('dun','ninguno',1,-12,.7)
    if k==6: P('freeze','hace',1,-17,.8);P('whoosh','solo',1,-13);P('dun','vacía',1,-4,.7);P('gasp','vacía',1,-15,1,.12)
    if k==7:
        P('freeze','apaga',1,-13,.7);P('dun','respira',1,-4,.65);P('gasp','respira',1,-18,.6)
        P('pop','el',3,-17);P('pop','las',2,-17,1.1);P('pop','el',4,-17,1.2);P('dun','somos',1,-3,.7);P('gasp','nosotros',1,-13);P('dun','quién',1,-13,.8)
        P('dun','yo',1,-3,.6);P('whoosh','no',3,-19,.7);P('pop','verde',1,-15);P('gasp','eres',1,-16,1.1);P('whoosh','borrarse',1,-19,.6)
        P('whoosh','cuenta',1,-12);P('whoosh','llámanos',1,-14,.6,.6);P('phone','esa',1,-7,1,-.25)
        for i in range(3):P('pop','tres',1,-12,1+.12*i,.2+.45*i)
        P('whoosh','un',2,-12,.8,-.35);P('kick','tú',1,-13,.8);P('whoosh','nos',2,-15);P('whoosh','y',7,-17,.6)
        P('dun','sombras',1,-11,1);P('pop','llamar',2,-11);P('pop','esperar',1,-11,1.15);P('pop','palabra',1,-13,1.2,1.2)
print('peak',np.abs(out).max(),'dur',N/SR);out*=.7;out.astype('<f4').tofile('/tmp/mix_raw.f32')
for i,(t,k,f) in enumerate(seq):
    b=seq[i+1][2] if i<14 else N//1600;y=out[f*1600:b*1600];print(t,k,round(f/30,1),round(20*np.log10(rms(y)),1))
