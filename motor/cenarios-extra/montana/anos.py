# versão de 28-12-2026: troca só as duas frases com o ano em voice2.wav e words.json
import subprocess,json,numpy as np
SR=48000;TP=1.06
def L(f,af='anull'):return np.frombuffer(subprocess.run(f'ffmpeg -v error -i {f} -af {af} -f f32le -ac 1 -ar 48000 -',shell=True,capture_output=True).stdout,np.float32).copy()
v=L('orig/voice2.wav');F=int(.01*SR)
def put(a,b,at,end,g):
    s=L('a/y1.mp3',f'atrim={a}:{b},asetpts=PTS-STARTPTS,volume={g}dB,atempo={TP},highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2')
    s[:F]*=np.linspace(0,1,F);s[-F:]*=np.linspace(1,0,F)
    i=int(at*SR);assert i+len(s)<int(end*SR),(i+len(s))/SR
    v[int((at-.02)*SR):int(end*SR)]=0;v[i:i+len(s)]+=s;print(at,(i+len(s))/SR)
A=(1.47,4.16,14.52);B=(4.48,5.81,17.25)
put(*A,17.24,-1.6);put(*B,18.77,-2.6)
v.tofile('a/v.f32');subprocess.run('ffmpeg -v error -y -f f32le -ar 48000 -ac 1 -i a/v.f32 -ac 2 a/voice2.wav',shell=True)
W=json.load(open('orig/words.json'));N=[('"¡Bienvenidos',1.6,2.24),('a',2.32,2.36),('la',2.4,2.48),('carrera',2.52,2.88),('dos',2.96,3.04),('mil',3.12,3.28),('VEINTICINCO!"',3.36,4.12),('¡Pero',4.5,4.64),('ya',4.72,4.8),('es',4.84,4.88),('veintiséis!',4.96,5.78)]
i=next(k for k,w in enumerate(W) if 'Bienvenidos' in w[0])
for k,(w,a,b) in enumerate(N):
    s=A if b<4.3 else B;W[i+k]=[w,round(s[2]+(a-s[0])/TP,3),round(s[2]+(b-s[0])/TP,3)]
json.dump(W,open('words.json','w'),ensure_ascii=False);print(W[i-1:i+12],len(W))
