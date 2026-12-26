# Cuts pauses (and the dropped sentence), speeds the take up a little, writes a/voice2.wav and words.json
import re,subprocess,json,numpy as np
q=open("words_raw.txt").read().split();W=[[q[i],float(q[i+1])] for i in range(0,len(q),2)]
SR=48000;SP=1.27;DROPS=[(6.34,9.46)]
v=np.frombuffer(subprocess.run('ffmpeg -v error -i a/voice.mp3 -f f32le -ac 1 -ar 48000 -',shell=True,capture_output=True).stdout,np.float32)
log=subprocess.run('ffmpeg -i a/voice.mp3 -af silencedetect=-35dB:d=0.09 -f null -',shell=True,capture_output=True,text=True).stderr
S=list(zip(map(float,re.findall(r'silence_start: ([\d.]+)',log)),map(float,re.findall(r'silence_end: ([\d.]+)',log))))
def keep(b):  # pause to leave before the word that starts near b
    i=min(range(len(W)),key=lambda i:abs(W[i][1]-b));p=W[i-1][0] if i else ''
    return EX.get(p,.15 if p[-1:] in '….!?"' else .09)
EX={"MANO!":.3,"VACÍA!":.35,"MOJADA.":.25,"NADIE.":.25,"entonces…":.4,"DESHACE!":.35,"SOLO.":.35,"VOLVER.":.4,"respira…":.45,"ENTERO!":.6,"TOMI.":.3,"AMIGO.\"":.35,"regalo…":.35,"ÉL!":.55,"ahí.":.3,"LLENA.":.4,"CERRARLA?":.35}
cuts=list(DROPS)
for a,b in S:
    if any(a<d1+.05 and b>d0-.02 for d0,d1 in DROPS): continue
    d=b-a;k=keep(b)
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
    e=W[i+1][1]-.02 if i+1<len(W) else 86.95
    for x,y in S:
        if a+.05<x<e: e=x;break
    R.append([w,round(m(a),3),round(m(e),3)])
json.dump(R,open('words.json','w'),ensure_ascii=False);print(len(o)/SR/SP,len(W));print(' '.join(f'{w}@{a:.2f}' for w,a,b in R))
