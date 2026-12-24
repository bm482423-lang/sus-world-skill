# Cuts pauses (and the dropped sentence), speeds the take up a little, writes a/voice2.wav and words.json
import re,subprocess,json,numpy as np
q=open("words_raw.txt").read().split();W=[[q[i],float(q[i+1])] for i in range(0,len(q),2)]
SR=48000;SP=1.17;DROPS=[(3.5,4.98),(22.5,23.72)]
v=np.frombuffer(subprocess.run('ffmpeg -v error -i a/voice.mp3 -f f32le -ac 1 -ar 48000 -',shell=True,capture_output=True).stdout,np.float32)
log=subprocess.run('ffmpeg -i a/voice.mp3 -af silencedetect=-35dB:d=0.12 -f null -',shell=True,capture_output=True,text=True).stderr
S=list(zip(map(float,re.findall(r'silence_start: ([\d.]+)',log)),map(float,re.findall(r'silence_end: ([\d.]+)',log))))
KEEP={1.68:.15,6.19:.1,8.33:.2,10.18:.15,12.66:.2,13.9:.25,15.2:.15,16.83:.3,17.69:.4,18.99:.22,21.4:.15,27.89:.1,28.9:.15,30.89:.2,31.82:.12,33:.15,38.59:.4,40.04:.3,42.35:.15,44.34:.2,45.33:.15,46.42:.22,47.57:.22,48.59:.1,50.27:.3,51.56:.4,53.79:.35,55.07:.25,56.12:.2,58.08:.1,60.07:.3,62.25:.25,64.82:.4,67.01:.35,67.77:.22,69.08:.35,70.11:.3,71.5:.1,73.04:.15,74.99:.2,75.8:.17,77.06:.2,78.33:.35,79.39:.12,80.85:.3,81.85:.12,83.61:.18,84.89:.18}
cuts=list(DROPS)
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
R=[];ALL=W;W=[w for w in W if not any(a<=w[1]<b for a,b in DROPS)]
for i,(w,a) in enumerate(W):
    e=W[i+1][1]-.02 if i+1<len(W) else 86.0
    for x,y in S:
        if a+.05<x<e: e=x;break
    R.append([w,round(m(a),3),round(m(e),3)])
json.dump(R,open('words.json','w'),ensure_ascii=False);print(len(o)/SR/SP,len(W));print(' '.join(f'{w}@{a:.2f}' for w,a,b in R))
