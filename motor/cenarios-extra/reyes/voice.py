# Cuts pauses (and the dropped sentence), speeds the take up a little, writes a/voice2.wav and words.json
import re,subprocess,json,numpy as np
q=open("words_raw.txt").read().split();W=[[q[i],float(q[i+1])] for i in range(0,len(q),2)]
SR=48000;SP=1.19;DROPS=[]
v=np.frombuffer(subprocess.run('ffmpeg -v error -i a/voice.mp3 -f f32le -ac 1 -ar 48000 -',shell=True,capture_output=True).stdout,np.float32)
log=subprocess.run('ffmpeg -i a/voice.mp3 -af silencedetect=-35dB:d=0.09 -f null -',shell=True,capture_output=True,text=True).stderr
S=list(zip(map(float,re.findall(r'silence_start: ([\d.]+)',log)),map(float,re.findall(r'silence_end: ([\d.]+)',log))))
KEEP={2.48:.12,4.07:.25,5.7:.25,7.14:.2,9.09:.2,12.18:.2,12.93:.3,14.6:.2,16.05:.2,16.83:.25,18.69:.2,19.86:.15,20.9:.2,23.09:.22,25.9:.2,27.36:.18,28.97:.25,31.2:.12,32.38:.3,34.39:.28,35.48:.25,36.07:.2,37.97:.22,39.9:.25,41.87:.32,43.1:.28,44.57:.25,46.18:.35,48.76:.3,50.6:.22,51.6:.3,53.74:.3,55.62:.2,56.74:.25,58.29:.3,60.63:.25,62.5:.18,64.15:.3,65.9:.25,66.83:.35,67.88:.3,68.8:.25,72.31:.35,74.02:.18,75.74:.2,77.02:.35,79.3:.2,81.04:.1}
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
    e=W[i+1][1]-.02 if i+1<len(W) else 80.95
    for x,y in S:
        if a+.05<x<e: e=x;break
    R.append([w,round(m(a),3),round(m(e),3)])
json.dump(R,open('words.json','w'),ensure_ascii=False);print(len(o)/SR/SP,len(W));print(' '.join(f'{w}@{a:.2f}' for w,a,b in R))
