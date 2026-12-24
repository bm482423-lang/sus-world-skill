import re,subprocess,json,numpy as np
W=open("words_raw.txt").read().strip()
W=[(' '.join(x.split(' ')[:-2]),float(x.split(' ')[-2]),float(x.split(' ')[-1])) for x in W.split('|')]
SR=48000
v=np.frombuffer(subprocess.run('ffmpeg -v error -i a/voice.mp3 -f f32le -ac 1 -ar 48000 -',shell=True,capture_output=True).stdout,np.float32)
log=subprocess.run('ffmpeg -i a/voice.mp3 -af silencedetect=-38dB:d=0.12 -f null -',shell=True,capture_output=True,text=True).stderr
S=list(zip(map(float,re.findall(r'silence_start: ([\d.]+)',log)),map(float,re.findall(r'silence_end: ([\d.]+)',log))))
KEEP={3.788:.28,9.385:.22,16.895:.3,22.7365:.28,28.36:.3,29.222:.35,39.591:.2,43.1565:.25,45.727:.2,48.488:.3,51.013:.2,57.528:.2,60.068:.3,61.619:.65,70.193:.35,72.7796:.55,78.4012:.45,81.4813:.18}
cuts=[]
for a,b in S[:-1]:
    d=b-a;k=next((x for t,x in KEEP.items() if abs(t-a)<.03),.14)
    if d>k+.03: m=(a+b)/2;cuts.append((m-(d-k)/2,m+(d-k)/2))
cuts.append((84.62,99));out=[];p=0;F=int(.008*SR)
for a,b in cuts:
    s=v[int(p*SR):int(a*SR)].copy();s[-F:]*=np.linspace(1,0,F)
    if p>0:s[:F]*=np.linspace(0,1,F)
    out.append(s);p=b
o=np.concatenate(out);SP=1.08
m=lambda t:(t-sum(max(0,min(t,b)-a) for a,b in cuts))/SP
o.tofile('a/v.f32');subprocess.run(f'ffmpeg -v error -y -f f32le -ar 48000 -ac 1 -i a/v.f32 -af atempo={SP},highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2 -ar 48000 -ac 2 a/voice2.wav',shell=True)
R=[[w,round(m(a),3),round(m(b),3)] for w,a,b in W]
json.dump(R,open('words.json','w'),ensure_ascii=False);print(len(o)/SR/SP,len(W));print(' '.join(f'{w}@{a:.2f}' for w,a,b in R))
