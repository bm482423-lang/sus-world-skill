import re,subprocess,json,numpy as np
W="""Tomi .32 .64|esconde .76 1.12|un 1.16 1.2|HUEVO 1.24 1.44|debajo 1.52 1.84|de 1.88 1.92|la 1.96 2|gorra… 2.08 2.96|y 3.08 3.2|algo 3.28 3.52|lo 3.56 3.6|está 3.68 3.84|ROMPIENDO. 3.96 4.56|Don 5 5.12|Ramón 5.2 5.44|pregunta: 5.52 6|¿Quién 6.35 6.56|se 6.64 6.72|llevó 6.77 6.96|el 7 7.04|huevo? 7.08 7.44|Yo 7.9 8|no, 8.16 8.72|dice 8.8 8.96|Tomi. 9.04 9.44|Le 9.76 9.92|cae 10 10.16|un 10.24 10.32|pedazo 10.4 10.64|de 10.72 10.8|cáscara 10.84 11.12|en 11.16 11.2|la 11.24 11.28|nariz. 11.36 11.76|Y 12.24 12.32|algo 12.44 12.56|le 12.64 12.72|camina… 12.8 13.6|por 13.64 13.68|el 13.76 13.84|PELO. 14 14.4|El 14.82 14.88|huevo 14.96 15.12|estaba 15.2 15.44|en 15.52 15.6|el 15.64 15.68|hielo, 15.76 16.4|solito. 16.52 17.2|A 17.45 17.52|Tomi 17.6 17.76|le 17.84 17.92|dio 18 18.08|pena… 18.16 18.8|y 18.84 18.88|se 18.92 18.96|lo 19.04 19.12|guardó, 19.24 19.76|calentito. 19.84 20.56|¡Tiene 20.78 20.96|que 21 21.04|estar 21.16 21.28|frío! 21.36 21.76|Con 22.1 22.16|calor… 22.24 22.9|NACE. 22.93 23.52|Pero 23.88 24|Tomi 24.08 24.4|no 24.64 24.72|dice 24.84 24.96|nada. 25.04 25.48|Detrás 25.7 26|de 26.04 26.08|las 26.12 26.16|rocas, 26.24 26.8|se 26.88 26.96|quita 27.04 27.28|la 27.32 27.36|gorra. 27.44 27.76|Está 28.05 28.28|VACÍA. 28.32 29.04|Ya 29.28 29.44|nació… 29.48 30.24|y 30.28 30.32|se 30.4 30.48|fue. 30.56 30.8|Don 31.14 31.28|Ramón 31.36 31.6|avisa: 31.68 32.1|Va 32.33 32.4|a 32.48 32.52|buscar 32.56 32.8|CALOR. 32.88 33.32|Y 33.45 33.52|no 33.68 33.76|va 33.84 33.92|a 34 34.04|PARAR. 34.08 34.48|Tomi 34.79 34.96|apaga 35.04 35.28|la 35.32 35.36|FOGATA, 35.44 36.1|para 36.24 36.32|que 36.4 36.48|no 36.52 36.56|venga. 36.64 37.04|Pero 37.29 37.36|en 37.44 37.48|la 37.52 37.6|tienda 37.68 37.92|de 37.96 38|Nacho… 38.08 38.6|hay 38.84 38.96|LUZ. 39.04 39.48|¡Tomi 39.65 39.84|corre! 39.92 40.32|¡Se 40.56 40.64|cae! 40.72 41.12|Se 41.37 41.5|levanta… 41.52 42.3|y 42.44 42.48|llega. 42.56 42.96|Nacho 43.3 43.6|duerme. 43.68 44.15|Está 44.42 44.64|SOLO. 44.72 45.1|Tomi 45.46 45.6|lo 45.68 45.76|cuida, 45.84 46.3|temblando, 46.52 47.2|hasta 47.32 47.52|que 47.56 47.6|amanece. 47.68 48.16|No 48.48 48.56|vino 48.64 48.88|NADIE. 48.96 49.45|Nacho 49.76 50|sale 50.08 50.4|y 50.48 50.56|recoge 50.64 50.96|algo: 51.12 51.4|Tomi… 51.66 52.1|se 52.36 52.4|te 52.48 52.56|cayó 52.61 52.8|la 52.84 52.88|GORRA. 52.96 53.28|Lo 53.58 53.65|que 53.68 53.76|Tomi 53.84 54.08|se 54.16 54.24|puso 54.32 54.48|anoche… 54.6 55.1|no 55.4 55.44|era 55.52 55.68|su 55.76 55.84|gorra. 55.96 56.3|Buscaba 56.56 56.88|calor. 56.96 57.45|Y 57.73 57.78|lo 57.8 57.84|ENCONTRÓ. 57.92 58.4|Don 58.66 58.8|Ramón 58.88 59.12|insiste: 59.24 59.7|¿Quién 59.98 60.16|se 60.24 60.32|llevó 60.4 60.58|el 60.61 60.64|huevo? 60.72 61.1|Yo… 61.65 62|NO. 62.3 62.6|Y 62.83 62.95|todo 63.04 63.28|porque… 63.36 64"""
# the transcript stretches a word over the silence after it: cut its end where the silence starts
W=[(' '.join(x.split(' ')[:-2]),float(x.split(' ')[-2]),float(x.split(' ')[-1])) for x in W.split('|')]
SR=48000
v=np.frombuffer(subprocess.run('ffmpeg -nostdin -v error -i a/voice.mp3 -f f32le -ac 1 -ar 48000 -',shell=True,capture_output=True).stdout,np.float32)
log=subprocess.run('ffmpeg -nostdin -i a/voice.mp3 -af silencedetect=-38dB:d=0.12 -f null -',shell=True,capture_output=True,text=True).stderr
S=list(zip(map(float,re.findall(r'silence_start: ([\d.]+)',log)),map(float,re.findall(r'silence_end: ([\d.]+)',log))))
W=[(w,a,min([b]+[x+.06 for x,y in S if a+.1<x<b])) for w,a,b in W]
KEEP={4.61:.4,7.43:.45,8.41:.25,9.32:.4,11.74:.75,13.24:.25,14.40:1.1,16.09:.2,16.94:.35,18.5:.28,19.5:.22,20.37:.6,22.7:.35,23.5:.7,25.28:.6,27.67:1.0,28.80:.4,29.91:.3,30.75:.75,32.01:.25,34.44:.6,36.98:1.05,38.47:.4,39.37:.6,40.32:.35,41.12:1.5,42.14:.3,42.92:.7,44.04:.35,45.03:.4,46.20:.25,47.07:.25,48.07:.4,49.36:.7,51.27:.8,52.02:.35,53.25:1.7,55.0:.24,56.20:1.05,57.38:.35,58.36:.8,59.65:.25,61.05:.6,61.83:.4,62.50:1.0,63.86:.35}
# KEEP: início do silêncio na gravação -> pausa que se quer. Mais curta corta-se, mais longa abre-se com silêncio.
cuts=[];abre=[]
for a,b in S:
    d=b-a;k=next((x for t,x in KEEP.items() if abs(t-a)<.03),min(d,.36))
    if d>k+.03: m=(a+b)/2;cuts.append((m-(d-k)/2,m+(d-k)/2))
    elif k>d+.03: abre.append(((a+b)/2,k-d))
cuts.append((64.1,99));out=[];p=0;F=int(.008*SR)
for a,b in sorted(cuts+[(t,t) for t,_ in abre]):
    s=v[int(p*SR):int(a*SR)].copy();s[-F:]*=np.linspace(1,0,F)
    if p>0:s[:F]*=np.linspace(0,1,F)
    out.append(s);p=b
    if a==b:out.append(np.zeros(int(dict(abre)[a]*SR),np.float32))
o=np.concatenate(out);SP=1
m=lambda t:(t-sum(max(0,min(t,b)-a) for a,b in cuts)+sum(e for p,e in abre if t>p))/SP
o.tofile('a/v.f32');subprocess.run(f'ffmpeg -nostdin -v error -y -f f32le -ar 48000 -ac 1 -i a/v.f32 -af atempo={SP},highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2 -ar 48000 -ac 2 a/voice2.wav',shell=True)
R=[[w,round(m(a),3),round(m(b),3)] for w,a,b in W]
json.dump(R,open('words.json','w'),ensure_ascii=False);print(len(o)/SR/SP,len(W));print(' '.join(f'{w}@{a:.2f}' for w,a,b in R))
