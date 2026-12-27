import re,subprocess,json,numpy as np
W="""Tomi .13 .24|sonríe… .32 1.0|y 1.54 1.85|su 1.86 1.93|reflejo 1.98 2.4|¡GRITA! 2.453 3.05|No 4.02 4.08|lo 4.107 4.16|imita. 4.24 4.72|Golpea 4.98 5.52|el 5.547 5.6|vidrio, 5.66 6.12|desesperado. 6.15 6.8|¿Y 7.18 7.23|Nacho? 7.248 7.68|Está 8.2 8.48|justo 8.507 8.64|a 8.68 8.72|su 8.747 8.8|lado… 8.864 9.3|pero 9.8 9.92|en 9.947 10|el 10.027 10.08|espejo, 10.16 10.56|no 10.587 10.64|aparece. 10.707 11.36|Entonces, 12.18 12.72|el 13.3 13.39|reflejo 13.42 13.84|señala 13.9 14.24|hacia 14.28 14.48|atrás: 14.54 14.96|una 15.4 15.8|bola 15.824 16.08|de 16.107 16.16|demolición. 16.213 16.96|Tomi 17.6 17.84|voltea. 17.88 18.3|En 18.64 18.8|su 18.853 18.96|calle… 19.027 19.44|no 19.707 20.25|hay 20.28 20.4|nada. 20.464 20.88|Hasta 21.12 21.52|que… 21.58 21.88|¡CRAC! 21.96 22.6|Se 22.853 23.28|rompe… 23.36 23.87|¡el 24.2 24.35|CIELO! 24.44 25.0|El 25.64 25.84|reflejo 25.9 26.24|no 26.293 26.4|quería 26.432 26.72|asustarlo. 26.773 27.48|¡Quería 27.54 27.84|sacarlos 27.92 28.4|de 28.427 28.48|ahí! 28.533 28.8|Rompe 29.1 29.52|un 29.573 29.68|hueco 29.72 30|y 30.04 30.08|mete 30.14 30.4|la 30.427 30.48|mano: 30.528 30.8|"¡Rápido! 30.92 31.44|¡Solo 31.48 31.68|pasa 31.76 32.08|UNO!" 32.16 32.48|La 32.9 33.04|calle 33.093 33.36|se 33.44 33.6|hace 33.632 33.76|pedazos. 33.82 34.45|Tomi 34.82 35.04|toma 35.067 35.28|la 35.307 35.36|mano… 35.44 35.84|y 36.38 36.42|empuja 36.453 36.8|a 36.84 36.88|Nacho. 36.944 37.4|Nacho 38.02 38.24|cae 38.293 38.48|del 38.52 38.64|otro 38.688 38.88|lado. 38.944 39.28|Y 39.48 39.68|ahí, 39.733 40|los 40.08 40.32|letreros… 40.4 41.0|se 41.173 41.28|leen 41.333 41.52|bien. 41.584 41.92|Los 42.16 42.4|de 42.453 42.56|Tomi 42.62 42.96|siempre 43.01 43.36|estuvieron 43.4 43.84|al 43.893 44|revés. 44.06 44.4|El 44.75 44.8|reloj. 44.853 45.28|La 45.36 45.52|camiseta. 45.56 46.24|¡TODO! 46.54 46.9|El 48.12 48.2|reflejo… 48.22 48.8|era 49.74 49.92|ÉL. 50 50.34|Del 51.44 51.54|otro 51.568 51.76|lado, 51.824 52.2|Nacho 52.65 52.96|se 53.013 53.12|fue 53.16 53.28|hace 53.328 53.52|un 53.573 53.68|año. 53.74 54.02|Ese 54.78 54.96|espejo 55.04 55.44|guardaba 55.493 55.92|su 56 56.16|último 56.217 56.56|día 56.6 56.72|juntos. 56.8 57.36|El 58.1 58.2|Tomi 58.22 58.48|de 58.507 58.56|verdad 58.629 59.04|abraza 59.45 59.84|a 59.88 59.92|su 59.973 60.08|amigo. 60.133 60.5|El 61.08 61.15|otro 61.168 61.36|se 61.413 61.52|despide… 61.568 62.08|y 62.8 62.82|el 62.827 62.88|espejo 62.933 63.28|estalla. 63.32 63.84|¿Y 65.2 65.24|tú 65.253 65.36|qué 65.38 65.44|harías: 65.48 66|SALVARLO 66.6 67.2|o 67.74 67.8|SALVARTE? 67.82 68.4|Comenta 69.28 69.54|una 69.56 69.68|palabra. 69.74 70.25|Y 71.16 71.21|en 71.235 71.288|el 71.341 71.448|último 71.494 71.768|pedazo… 71.848 72.45"""
W=[(' '.join(x.split(' ')[:-2]),float(x.split(' ')[-2]),float(x.split(' ')[-1])) for x in W.split('|')]
SR=48000
v=np.frombuffer(subprocess.run('ffmpeg -v error -i a/voice.mp3 -f f32le -ac 1 -ar 48000 -',shell=True,capture_output=True).stdout,np.float32)
log=subprocess.run('ffmpeg -i a/voice.mp3 -af silencedetect=-38dB:d=0.12 -f null -',shell=True,capture_output=True,text=True).stderr
S=list(zip(map(float,re.findall(r'silence_start: ([\d.]+)',log)),map(float,re.findall(r'silence_end: ([\d.]+)',log))))
KEEP={3.03:.3,11.36:.25,17.0:.25,19.48:.3,20.84:.3,22.6:.45,23.87:.2,24.99:.55,34.47:.3,35.84:.35,37.43:.4,46.93:.7,48.8:.5,50.35:.7,54.02:.3,57.35:.4,60.52:.35,62.1:.35,63.85:.75,66.0:.2,70.29:.2}
# KEEP: início do silêncio na gravação -> pausa que se quer. Mais curta corta-se, mais longa abre-se com silêncio.
cuts=[];abre=[]
for a,b in S:
    d=b-a;k=next((x for t,x in KEEP.items() if abs(t-a)<.03),.14)
    if d>k+.03: m=(a+b)/2;cuts.append((m-(d-k)/2,m+(d-k)/2))
    elif k>d+.03: abre.append(((a+b)/2,k-d))
cuts.append((72.49,99));out=[];p=0;F=int(.008*SR)
for a,b in sorted(cuts+[(t,t) for t,_ in abre]):
    s=v[int(p*SR):int(a*SR)].copy();s[-F:]*=np.linspace(1,0,F)
    if p>0:s[:F]*=np.linspace(0,1,F)
    out.append(s);p=b
    if a==b:out.append(np.zeros(int(dict(abre)[a]*SR),np.float32))
o=np.concatenate(out);SP=1.06
m=lambda t:(t-sum(max(0,min(t,b)-a) for a,b in cuts)+sum(e for p,e in abre if t>p))/SP
o.tofile('a/v.f32');subprocess.run(f'ffmpeg -v error -y -f f32le -ar 48000 -ac 1 -i a/v.f32 -af atempo={SP},highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2 -ar 48000 -ac 2 a/voice2.wav',shell=True)
R=[[w,round(m(a),3),round(m(b),3)] for w,a,b in W]
json.dump(R,open('words.json','w'),ensure_ascii=False);print(len(o)/SR/SP,len(W));print(' '.join(f'{w}@{a:.2f}' for w,a,b in R))
