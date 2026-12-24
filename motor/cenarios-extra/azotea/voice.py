# Cuts pauses (and the dropped sentence), speeds the take up a little, writes a/voice2.wav and words.json
import re,subprocess,json,numpy as np
q=open("words_raw.txt").read().split();W=[[q[i],float(q[i+1])] for i in range(0,len(q),2)]
SR=48000;SP=1.11;DROPS=[]
v=np.frombuffer(subprocess.run('ffmpeg -v error -i a/voice.mp3 -f f32le -ac 1 -ar 48000 -',shell=True,capture_output=True).stdout,np.float32)
log=subprocess.run('ffmpeg -i a/voice.mp3 -af silencedetect=-35dB:d=0.12 -f null -',shell=True,capture_output=True,text=True).stderr
S=list(zip(map(float,re.findall(r'silence_start: ([\d.]+)',log)),map(float,re.findall(r'silence_end: ([\d.]+)',log))))
KEEP={3.6:.14,5.2:.25,16.64:.2,18.72:.24,19.84:.3,22.672:.35,26.08:.15,28.56:.2,30.3:.33,31.76:.2,33.76:.35,38.6:.2,39.52:.25,40.68:.35,41.8:.35,44.8:.25,46.25:.4,48.72:.28,50.72:.2,53.3:.3,56.16:.22,58.4:.38,61.5:.38,64.26:.15,66:.28,67.5:.34,69.05:.3,73.12:.34,77.45:.2}
cuts=[]
for a,b in S:
    if any(a<d1+.05 and b>d0-.02 for d0,d1 in DROPS): continue
    d=b-a;k=min((abs(t-b),x) for t,x in KEEP.items());k=k[1] if k[0]<.25 else .1
    if d>k+.03: m=b-.03-k*.35;e=m;cuts.append((e-(d-k),e))
cuts.sort()
out=[];p=0;F=int(.008*SR)
for a,b in cuts:
    s=v[int(p*SR):int(a*SR)].copy();s[-F:]*=np.linspace(1,0,F)
    if p>0:s[:F]*=np.linspace(0,1,F)
    out.append(s);p=b
o=np.concatenate(out);m=lambda t:(t-sum(max(0,min(t,b)-a) for a,b in cuts))/SP
o.tofile('a/v.f32');subprocess.run(f'ffmpeg -v error -y -f f32le -ar 48000 -ac 1 -i a/v.f32 -af atempo={SP},highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2 -ar 48000 -ac 2 a/voice2.wav',shell=True)
R=[]
for i,(w,a) in enumerate(W):
    e=W[i+1][1]-.02 if i+1<len(W) else 78.85
    for x,y in S:
        if a+.05<x<e: e=x;break
    R.append([w,round(m(a),3),round(m(e),3)])
json.dump(R,open('words.json','w'),ensure_ascii=False);print(len(o)/SR/SP,len(W));print(' '.join(f'{w}@{a:.2f}' for w,a,b in R))
