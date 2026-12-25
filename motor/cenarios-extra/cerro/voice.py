# Cuts pauses (and the dropped sentence), speeds the take up a little, writes a/voice2.wav and words.json
import re,subprocess,json,numpy as np
q=open("words_raw.txt").read().split();W=[[q[i],float(q[i+1])] for i in range(0,len(q),2)]
SR=48000;SP=1.19;DROPS=[(66.0,68.3)]
v=np.frombuffer(subprocess.run('ffmpeg -v error -i a/voice.mp3 -f f32le -ac 1 -ar 48000 -',shell=True,capture_output=True).stdout,np.float32)
log=subprocess.run('ffmpeg -i a/voice.mp3 -af silencedetect=-35dB:d=0.09 -f null -',shell=True,capture_output=True,text=True).stderr
S=list(zip(map(float,re.findall(r'silence_start: ([\d.]+)',log)),map(float,re.findall(r'silence_end: ([\d.]+)',log))))
KEEP={2.3:.16,3.9:.2,5.1:.28,6.7:.2,9.4:.15,11.05:.25,12.75:.15,14.1:.3,15.9:.2,16.8:.2,17.8:.2,20:.25,21.6:.25,22.65:.2,24.6:.2,26.5:.25,28.1:.2,29.3:.15,31.4:.15,32.7:.25,33.7:.3,35.7:.12,36.75:.25,38.15:.25,39.3:.35,40.6:.25,41.9:.2,43.1:.5,45.2:.15,46.85:.25,49:.25,50.75:.2,51.6:.3,54.5:.2,55.4:.3,57.1:.2,58.7:.35,61.1:.25,62.1:.2,63.5:.25,69.4:.25,70.8:.35,73.2:.6,74.35:.12,75.8:.25,76.9:.2,77.4:.3,79.45:.2,80.9:.45,82.7:.2,84:.35,85.3:.3}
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
    e=W[i+1][1]-.02 if i+1<len(W) else 87.05
    for x,y in S:
        if a+.05<x<e: e=x;break
    R.append([w,round(m(a),3),round(m(e),3)])
json.dump(R,open('words.json','w'),ensure_ascii=False);print(len(o)/SR/SP,len(W));print(' '.join(f'{w}@{a:.2f}' for w,a,b in R))
