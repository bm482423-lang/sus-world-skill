# v2: keeps the first take and puts two new sentences in it (opening, ending). Times are in "u", see README.
import json,subprocess,numpy as np
SR=48000;OFF=3+1/30;DB=.5
def L(f,af=None):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f]+(['-af',af] if af else [])+['-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).copy()
old=L('a/voice2.wav')
C='highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2'
def clip(f,a,b,sp,g):
    x=L(f,f'atrim={a}:{b},asetpts=PTS-STARTPTS,volume={g}dB,atempo={sp},{C}');n=int(.008*SR);x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n);return x
A0,A1,Ab,SA=5.2333,6.77,8.60,1.05
B0,B1,Bb,SB=60.2333,9.21,12.62,1.08
NU=1953/30;o=np.zeros(int(round((NU-OFF)*SR)),np.float32)
def add(x,t):i=int(round(t*SR));o[i:i+len(x)]+=x[:len(o)-i]
def seg(a,b):
    x=old[int(a*SR):int(b*SR)].copy();n=int(.008*SR)
    if a:x[:n]*=np.linspace(0,1,n)
    x[-n:]*=np.linspace(1,0,n);return x
add(seg(0,5.15),0);add(clip('n/a3.mp3',A1,Ab,SA,-.9),A0-.02);add(seg(10.28,60.1),10.28-OFF);add(clip('n/b1.mp3',B1,Bb,SB,-1.5),B0-.03-OFF);add(seg(63.05,64.6),63.05+DB-OFF)
o.tofile('a/v.f32');subprocess.run(f'ffmpeg -v error -y -f f32le -ar {SR} -ac 1 -i a/v.f32 -ac 2 a/voice_v2.wav',shell=True)
W=json.load(open('words_v1.json'));m=lambda t,s,z,sp:round(z+(t-s)/sp,3)
a=[("¿Y",6.80,6.84),("si",6.88,6.96),("la",7,7.04),("cámara",7.08,7.28),("nueva",7.36,7.52),("lo",7.6,7.68),("BORRA",7.72,7.92),("para",8,8.08),("SIEMPRE?",8.16,8.54)]
b=[("¿Quién",9.24,9.36),("nunca",9.44,9.68),("sale",9.76,9.92),("en",9.96,10),("TUS",10.04,10.16),("fotos?",10.24,10.64),("Mándaselo",10.95,11.36),("a",11.4,11.44),("quien",11.48,11.68),("siempre",11.76,12.08),("las",12.16,12.24),("TOMA.",12.32,12.55)]
R=[w for w in W if w[1]<5.2]+[[w,m(s,A1,A0-.02,SA),m(e,A1,A0-.02,SA)] for w,s,e in a]+[w for w in W if 10.3<w[1]<60.1]+[[w,m(s,B1,B0-.03,SB),m(e,B1,B0-.03,SB)] for w,s,e in b]+[[w,round(s+DB,3),round(e+DB,3)] for w,s,e in W if s>63.1]
json.dump(R,open('words.json','w'),ensure_ascii=False)
print([x for x in R if 4<x[1]<10.9 or x[1]>59],len(o)/SR)
