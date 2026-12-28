import re,subprocess,json,numpy as np
W="""Este .08 .32|hombre .36 .56|ganó .64 .88|un .96 1.04|carro… 1.16 1.84|y 1.88 1.92|no 2 2.08|le 2.16 2.24|quita 2.32 2.48|la 2.56 2.64|MANO 2.72 2.84|de 2.88 2.92|encima. 2.96 3.68|Tomi 3.987 4.16|le 4.24 4.32|lleva 4.373 4.56|agua: 4.64 5.2|¿No 5.53 5.6|está 5.6 5.76|cansado? 5.84 6.4|¡Shhh! 6.58 7.2|No 7.42 7.55|lo 7.6 7.72|deja 7.76 8.05|HABLAR. 8.1 8.76|Y 9.04 9.12|entonces… 9.2 9.92|tocan. 10.19 10.7|Desde 10.95 11.15|ADENTRO. 11.2 12|Para 12.1 12.24|ganar 12.32 12.48|el 12.56 12.64|carro, 12.72 13.2|no 13.28 13.36|podía 13.44 13.76|soltarlo. 13.84 14.64|Pero 14.693 14.8|ya 14.88 14.96|ganó… 15.08 15.6|hace 15.64 15.92|tres 16.04 16.16|DÍAS. 16.2 16.8|Y 16.86 16.92|ahí 16.96 17.08|sigue. 17.12 17.84|Nacho 17.92 18.16|se 18.24 18.32|ríe: 18.4 18.8|Tiene 18.85 19.28|miedo 19.36 19.52|de 19.56 19.6|que 19.68 19.76|se 19.8 19.84|lo 19.92 20|ROBEN. 20.08 20.8|Esa 20.88 21.04|noche, 21.12 21.68|Tomi 21.72 21.92|vuelve. 22 22.72|Pega 22.773 22.88|la 22.96 23.04|oreja 23.12 23.28|al 23.32 23.36|maletero: 23.44 24.16|¿Hay 24.25 24.38|alguien 24.4 24.6|ahí? 24.64 25.28|Una 25.4 25.52|voz 25.6 25.733|de 25.787 25.84|niño 25.92 26.08|contesta: 26.16 27.04|Ábreme. 27.093 27.92|¡Tiene 28.54 28.72|a 28.747 28.773|un 28.8 28.84|niño 28.88 29.08|ENCERRADO! 29.12 30.08|¡SUÉLTELO! 30.14 31.12|El 31.2 31.28|hombre 31.32 31.52|dice 31.64 31.76|que 31.84 31.92|no. 32.0 32.32|Está 32.48 32.72|LLORANDO. 32.76 33.6|Tomi 33.67 33.84|le 33.88 33.92|levanta 34 34.32|un 34.4 34.48|dedo… 34.6 35.2|otro 35.32 35.52|dedo… 35.64 36.24|¡y 36.267 36.32|le 36.36 36.4|quita 36.56 36.8|la 36.84 36.88|MANO! 37.0 37.52|El 37.76 37.84|maletero 37.92 38.32|se 38.4 38.56|abre… 38.64 39.2|despacito. 39.32 40.32|Adentro 40.4 40.8|hay 40.88 40.96|algo… 41.04 41.76|con 41.84 41.92|la 42 42.08|cara 42.16 42.4|de 42.44 42.48|TOMI. 42.6 43.28|El 43.36 43.44|hombre 43.52 43.76|habla, 43.84 44.32|por 44.4 44.48|fin: 44.56 45.2|Esa 45.24 45.44|cosa 45.52 45.76|se 45.84 45.92|convierte… 46 46.8|en 46.84 46.88|el 46.96 47|que 47.04 47.12|le 47.2 47.28|HABLA. 47.33 47.88|Y 48.1 48.14|si 48.16 48.24|la 48.32 48.4|suelto… 48.48 49.28|SALE. 49.36 50|¡Tomi 50.06 50.24|cierra 50.4 50.64|de 50.72 50.8|golpe! 50.84 51.36|Y 51.6 51.64|ahora 51.68 51.92|es 52 52.08|él… 52.2 52.64|el 52.68 52.72|que 52.8 52.88|no 52.92 52.96|quita 53.04 53.28|la 53.32 53.36|mano. 53.42 53.88|Por 54.08 54.24|fin, 54.32 54.8|el 54.84 54.88|hombre 54.96 55.2|DUERME. 55.24 55.68|En 56.08 56.12|la 56.16 56.24|mañana 56.32 56.64|llega 56.72 56.92|Nacho: 56.96 57.6|¿Tomi? 57.65 58|¿Qué 58.24 58.32|HACES? 58.4 59.04|¡Shhh! 59.06 59.63|Muy 59.95 60.16|tarde. 60.24 60.84|Adentro, 61.04 61.68|la 61.72 61.76|voz 61.84 61.96|de 62 62.08|Nacho 62.12 62.4|dice: 62.48 62.8|Ábreme. 63.06 63.92|Y 63.96 64.04|si 64.08 64.16|lo 64.2 64.24|ves… 64.32 65.04|no 65.12 65.2|le 65.28 65.36|HABLES. 65.4 66.0"""
# the transcript stretches a word over the silence after it: cut its end where the silence starts
W=[(' '.join(x.split(' ')[:-2]),float(x.split(' ')[-2]),float(x.split(' ')[-1])) for x in W.split('|')]
SR=48000
v=np.frombuffer(subprocess.run('ffmpeg -nostdin -v error -i a/voice.mp3 -f f32le -ac 1 -ar 48000 -',shell=True,capture_output=True).stdout,np.float32)
log=subprocess.run('ffmpeg -nostdin -i a/voice.mp3 -af silencedetect=-38dB:d=0.12 -f null -',shell=True,capture_output=True,text=True).stderr
S=list(zip(map(float,re.findall(r'silence_start: ([\d.]+)',log)),map(float,re.findall(r'silence_end: ([\d.]+)',log))))
W=[(w,a,min([b]+[x+.06 for x,y in S if a+.1<x<b])) for w,a,b in W]
KEEP={1.49: 0.35, 3.44: 0.5, 4.96: 0.3, 6.28: 0.3, 7.12: 0.4, 8.53: 0.45, 9.83: 1.05, 10.54: 0.4, 11.66: 0.85, 14.3: 0.35, 15.32: 0.3, 16.56: 0.35, 17.45: 0.45, 18.63: 0.19, 20.45: 0.7, 21.53: 0.3, 22.31: 0.4, 23.87: 0.35, 24.9: 1.05, 26.64: 0.42, 27.63: 0.55, 28.27: 0.25, 29.84: 0.35, 30.84: 0.45, 32.2: 0.33, 33.27: 0.5, 34.92: 0.5, 35.91: 0.5, 37.41: 0.5, 38.9: 0.35, 39.89: 1.02, 41.4: 0.75, 42.92: 1.45, 44.2: 0.15, 44.79: 0.4, 46.6: 0.35, 47.66: 0.6, 48.91: 0.42, 49.64: 0.5, 51.21: 0.65, 52.39: 0.4, 53.66: 0.5, 55.61: 0.6, 57.27: 0.33, 57.95: 0.3, 58.81: 0.25, 59.57: 0.4, 60.64: 1.0, 62.77: 0.45, 63.6: 1.25, 64.68: 0.4}
# KEEP: início do silêncio na gravação -> pausa que se quer. Mais curta corta-se, mais longa abre-se com silêncio.
cuts=[];abre=[]
for a,b in S:
    d=b-a;k=next((x for t,x in KEEP.items() if abs(t-a)<.03),min(d,.36))
    if d>k+.03: m=(a+b)/2;cuts.append((m-(d-k)/2,m+(d-k)/2))
    elif k>d+.03: abre.append(((a+b)/2,k-d))
cuts.append((65.9,99));out=[];p=0;F=int(.008*SR)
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
