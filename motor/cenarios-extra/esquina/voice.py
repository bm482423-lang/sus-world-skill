# Cuts pauses (and the dropped sentence), speeds the take up a little, writes a/voice2.wav and words.json
import re,subprocess,json,numpy as np
q=open("words_raw.txt").read().split();W=[[q[i],float(q[i+1])] for i in range(0,len(q),2)]
SR=48000;SP=1.18;DROPS=[(34.42,37.70),(44.16,48.08)]  # frases cortadas da take
v=np.frombuffer(subprocess.run('ffmpeg -v error -i a/voice.mp3 -f f32le -ac 1 -ar 48000 -',shell=True,capture_output=True).stdout,np.float32)
log=subprocess.run('ffmpeg -i a/voice.mp3 -af silencedetect=-35dB:d=0.12 -f null -',shell=True,capture_output=True,text=True).stderr
S=list(zip(map(float,re.findall(r'silence_start: ([\d.]+)',log)),map(float,re.findall(r'silence_end: ([\d.]+)',log))))
KEEP={4.515:.2,7.77:.16,9.753:.3,19.3:.2,22.25:.34,28.25:.18,33.25:.15,36.2:.3,42.85:.16,55:.2,60.98:.26,64.68:.3,65.8:.35,66.98:.55,71.3:.22,76.92:.25,78.56:.3,79.48:.45,85.24:.1,86.86:.2,87.99:.28,88.9:.2,93.33:.4,96.6:.2,98.09:.2}
cuts=[]
for a,b in S:
    if b>100.5 or any(a<d1+.05 and b>d0-.02 for d0,d1 in DROPS): continue
    d=b-a;k=min((abs(t-b+d),x) for t,x in KEEP.items());k=k[1] if k[0]<.25 else .1
    if d>k+.03: m=b-.03-k*.35;e=m;cuts.append((e-(d-k),e))
cuts+=DROPS;cuts.append((100.62,199));cuts.sort()
out=[];p=0;F=int(.008*SR)
for a,b in cuts:
    s=v[int(p*SR):int(a*SR)].copy();s[-F:]*=np.linspace(1,0,F)
    if p>0:s[:F]*=np.linspace(0,1,F)
    out.append(s);p=b
o=np.concatenate(out);m=lambda t:(t-sum(max(0,min(t,b)-a) for a,b in cuts))/SP
o.tofile('a/v.f32');subprocess.run(f'ffmpeg -v error -y -f f32le -ar 48000 -ac 1 -i a/v.f32 -af atempo={SP},highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2 -ar 48000 -ac 2 a/voice2.wav',shell=True)
R=[]
for i,(w,a) in enumerate(W):
    e=W[i+1][1]-.02 if i+1<len(W) else 100.6
    for x,y in S:
        if a+.05<x<e: e=x;break
    R.append([w,round(m(a),3),round(m(e),3)])
json.dump(R,open('words.json','w'),ensure_ascii=False);print(len(o)/SR/SP,len(W));print(' '.join(f'{w}@{a:.2f}' for w,a,b in R))
