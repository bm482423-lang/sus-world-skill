import re,subprocess,json,numpy as np
SR=48000
def sh(c,i=None):return subprocess.run(c,shell=True,capture_output=True,input=i)
v=np.frombuffer(sh('ffmpeg -v error -i a/voz1.mp3 -f f32le -ac 1 -ar 48000 -').stdout,np.float32).copy()
log=sh('ffmpeg -i a/voz1.mp3 -af silencedetect=-38dB:d=0.1 -f null -').stderr.decode()
S=list(zip(map(float,re.findall(r'silence_start: ([-\d.]+)',log)),map(float,re.findall(r'silence_end: ([\d.]+)',log))))
# voz del techo: un poco más grave (misma toma)
for a,b in((66.45,67.25),(68.50,69.95)):
    i,j=int(a*SR),int(b*SR);p=.80;y=np.frombuffer(sh(f'ffmpeg -v error -f f32le -ar 48000 -ac 1 -i - -af asetrate={int(SR*p)},aresample=48000,atempo={1/p},aecho=.9:.6:60|110:.30|.18 -f f32le -',v[i:j].tobytes()).stdout,np.float32);n=min(len(y),j-i);v[i:i+n]=y[:n]*1.1
KEEP={3.24:.28,4.85:.33,7.51:.3,8.61:.15,10.06:.28,11.21:.35,12.67:.3,14.04:.22,15.15:.25,16.48:.4,20.83:.28,23.51:.3,25.55:.35,26.5:.25,27.5:.65,30.2:.2,32.6:.5,34.11:.3,36.27:.4,37.97:.65,42.5:.35,43.63:.45,44.72:.35,46.39:.5,46.88:.15,48.54:.85,50.22:.3,52.06:.28,53.65:.28,56.24:.85,57.77:.35,58.82:.45,59.64:.4,60.49:.8,62.22:1.0,63.29:.28,65.04:.28,66.61:1.5,67.24:.45,68.65:.5,70.12:1.3,72.01:.2}
ed=[] # (a,b,insertar)
for a,b in S:
    if 40.3<b<42.3 or b>72.5:continue
    d=b-a;k=next((x for t,x in KEEP.items() if abs(t-b)<.02),min(d,.28));
    if 42.4<b<42.6: a=40.70;d=b-a  # sale "Nadie cerró los ojos."
    m=(a+b)/2
    if a==40.70: ed.append((a,b-.08,k-.08));continue
    if d>k: ed.append((m-(d-k)/2,m+(d-k)/2,0))
    else: ed.append((m,m,k-d))
ed.append((72.62,99,0));out=[];p=0;F=int(.008*SR)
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
    if t[0]=='[' or 40.9<w['start']<42.3:continue
    R.append([t.replace('"','').replace('!,','!').replace('?,','?').replace('?.','?').replace('.,',','),round(m(w['start']),2),round(m(w['end']),2)])
json.dump(R,open('words.json','w'),ensure_ascii=False);print(len(o)/SR,len(R));print(' '.join(f'{w}@{a:.2f}' for w,a,b in R))
