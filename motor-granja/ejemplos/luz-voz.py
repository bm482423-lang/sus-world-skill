import re,subprocess,json,numpy as np
SR=48000
def sh(c,i=None):return subprocess.run(c,shell=True,capture_output=True,input=i)
v=np.frombuffer(sh('ffmpeg -v error -i a/voz1.mp3 -f f32le -ac 1 -ar 48000 -').stdout,np.float32).copy()
log=sh('ffmpeg -i a/voz1.mp3 -af silencedetect=-38dB:d=0.1 -f null -').stderr.decode()
S=list(zip(map(float,re.findall(r'silence_start: ([-\d.]+)',log)),map(float,re.findall(r'silence_end: ([\d.]+)',log))))
KEEP={2.64:.3,5.21:.75,6.55:.28,7.90:.7,9.0:.2,9.48:.2,10.91:.25,11.99:.15,13.31:.15,14.26:.42,15.79:.35,18.33:.32,20.92:.6,22.65:.18,24.29:.35,26.74:.45,29.16:.75,31.01:.85,33.48:.3,34.96:.25,36.61:1.0,37.33:.25,39.05:.45,41.15:.35,42.70:.5,45.68:2.2,48.66:1.6,50.19:.25,52.45:1.1,53.72:.3,55.51:.3,56.43:.4,57.62:.2,58.73:.3,59.90:.9,63.02:.7,64.13:.55,66.54:1.4,68.79:.9,69.94:.25}
ed=[]
for a,b in S:
    if b>71:continue
    d=b-a;k=next((x for t,x in KEEP.items() if abs(t-b)<.02),d);m=(a+b)/2
    ed.append((m-(d-k)/2,m+(d-k)/2,0) if d>k else (m,m,k-d))
ed.append((71.15,99,0));out=[];p=0;F=int(.008*SR)
for a,b,x in ed:
    s=v[int(p*SR):int(a*SR)].copy();s[-F:]*=np.linspace(1,0,F)
    if p>0:s[:F]*=np.linspace(0,1,F)
    out+=[s,np.zeros(int(x*SR),np.float32)];p=b
o=np.concatenate(out)
m=lambda t:t-sum(max(0,min(t,b)-a) for a,b,x in ed)+sum(x for a,b,x in ed if t>a)
o.tofile('a/v.f32');sh('ffmpeg -v error -y -f f32le -ar 48000 -ac 1 -i a/v.f32 -af highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2 -ar 48000 -ac 2 voz.wav')
R=[]
for w in json.load(open('scribe.json')):
    t=w['text']
    if not t.strip() or t[0]=='[' or t=='pause]':continue
    R.append([t.replace('"','').replace('!,','!').replace('?,','?'),round(m(w['start']),2),round(m(w['end']),2)])
json.dump(R,open('words.json','w'),ensure_ascii=False);print(len(o)/SR,len(R));print(' '.join(f'{w}@{a:.2f}' for w,a,b in R))
