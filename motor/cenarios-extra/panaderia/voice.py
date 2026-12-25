# Cuts pauses (and the dropped sentence), speeds the take up a little, writes a/voice2.wav and words.json
import re,subprocess,json,numpy as np
q=open("words_raw.txt").read().split();W=[[q[i],float(q[i+1])] for i in range(0,len(q),2)]
SR=48000;SP=1.185;DROPS=[]
v=np.frombuffer(subprocess.run('ffmpeg -v error -i a/voice.mp3 -f f32le -ac 1 -ar 48000 -',shell=True,capture_output=True).stdout,np.float32)
log=subprocess.run('ffmpeg -i a/voice.mp3 -af silencedetect=-35dB:d=0.09 -f null -',shell=True,capture_output=True,text=True).stderr
S=list(zip(map(float,re.findall(r'silence_start: ([\d.]+)',log)),map(float,re.findall(r'silence_end: ([\d.]+)',log))))
KEEP={2.43:.16,3.76:.2,6.32:.2,8.4:.2,9.2:.3,10.8:.26,12.96:.2,15.04:.22,16.68:.15,19.68:.25,20.88:.2,22.08:.24,24.32:.45,26.67:.24,28.56:.25,30.96:.3,32.56:.2,34.48:.25,37.68:.3,38.32:.4,40.08:.18,42.24:.3,43.68:.2,45.88:.2,47.52:.4,48.64:.16,50.16:.18,51.6:.25,53.2:.2,54.72:.4,57.28:.2,58.8:.16,60:.35,61.44:.25,62.24:.3,63.68:.25,64.64:.22,66.16:.25,68.08:.15,69.63:.2,70.56:.3,73.84:.3,76.8:.25,78.24:.25}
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
    e=W[i+1][1]-.02 if i+1<len(W) else 79.55
    for x,y in S:
        if a+.05<x<e: e=x;break
    R.append([w,round(m(a),3),round(m(e),3)])
json.dump(R,open('words.json','w'),ensure_ascii=False);print(len(o)/SR/SP,len(W));print(' '.join(f'{w}@{a:.2f}' for w,a,b in R))
