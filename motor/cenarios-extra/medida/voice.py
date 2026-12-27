import re,subprocess,json,numpy as np
W="""Este .08 .4|hombre .48 .8|mide .84 1.04|a 1.093 1.147|Tomi 1.2 1.44|todas 1.6 2|las 2.08 2.16|mañanas… 2.24 3.08|y 3.36 3.52|nadie 3.6 3.92|sabe 4 4.24|para 4.32 4.48|QUÉ. 4.56 5.2|Nunca 5.6 5.84|habla. 5.92 6.56|Solo 6.88 7.04|anota 7.12 7.36|un 7.4 7.44|número… 7.52 8.24|y 8.28 8.32|se 8.4 8.48|va. 8.56 8.72|Tomi 9.187 9.36|hasta 9.44 9.6|se 9.68 9.76|para 9.84 9.92|de 10 10.08|puntitas. 10.12 10.84|¡Quiere 10.96 11.12|salir 11.2 11.44|más 11.48 11.6|ALTO! 11.72 12|Pero 12.491 12.56|Nacho 12.72 12.96|se 13.04 13.2|pone 13.28 13.36|pálido: 13.52 14.4|"Así 14.52 14.72|miden… 14.8 15.52|para 15.6 15.68|un 15.72 15.76|ATAÚD." 15.84 16.4|Al 17.013 17.04|otro 17.12 17.28|día, 17.36 18|Tomi 18.04 18.24|se 18.28 18.32|esconde 18.4 18.72|detrás 18.8 19.12|de 19.16 19.2|un 19.24 19.28|barril. 19.32 20.24|La 20.32 20.4|calle 20.48 20.64|está 20.72 20.88|vacía… 21 21.84|Y 21.88 21.92|la 22 22.08|cinta… 22.16 22.88|le 22.92 22.96|toca 23.12 23.36|la 23.4 23.44|cabeza. 23.52 24.16|Esa 24.528 24.64|noche, 24.72 25.28|Tomi 25.36 25.6|entra 25.68 25.92|a 25.947 25.973|su 26 26.08|taller. 26.16 26.72|Tiene 26.96 27.28|que 27.36 27.44|ver 27.52 27.6|ese 27.76 28|CUADERNO. 28.08 29.04|Lo 29.08 29.12|encuentra… 29.2 30.08|y 30.12 30.16|se 30.24 30.32|abre 30.4 30.56|la 30.6 30.64|puerta. 30.72 31.12|Tomi 31.507 31.68|se 31.76 31.84|queda 31.96 32.08|quieto, 32.16 32.8|entre 32.92 33.04|los 33.08 33.12|maniquíes. 33.2 33.92|El 34.32 34.4|hombre 34.48 34.64|los 34.72 34.8|cuenta: 34.88 35.68|"Uno… 35.76 36.64|dos… 36.84 37.52|tres…" 37.72 38.56|"Cuatro." 38.691 39.2|El 40 40.08|cuaderno 40.16 40.48|cae 40.64 40.8|abierto. 40.88 41.52|Esa 41.76 41.92|cinta… 42 42.72|le 42.8 42.88|ROBA 42.96 43.2|la 43.28 43.32|altura. 43.36 44|Tomi 44.227 44.4|agarra 44.52 44.72|la 44.76 44.8|cinta… 44.88 45.36|¡y 45.387 45.44|lo 45.48 45.52|mide 45.6 45.84|a 45.88 45.92|ÉL! 46 46.32|El 46.64 46.72|hombre 46.8 46.96|se 47 47.04|encoge… 47.12 47.92|se 47.96 48|encoge… 48.08 48.96|hasta 49 49.2|que 49.28 49.36|solo 49.44 49.68|queda 49.8 49.92|el 49.96 50|sombrero. 50.08 50.64|Y 50.867 50.88|Tomi 50.96 51.28|vuelve 51.52 51.76|a 51.787 51.813|su 51.84 51.92|tamaño. 52 52.56|Pero 52.827 52.88|a 52.907 52.933|la 52.96 53|mañana 53.04 53.36|siguiente… 53.44 54.32|tocan 54.4 54.56|la 54.6 54.64|puerta. 54.72 55.28|Muy… 55.52 56.32|muy 56.4 56.56|ABAJO. 56.64 57.28|¿Quién 57.507 57.6|de 57.68 57.72|tu 57.76 57.84|casa 57.92 58.16|ya 58.24 58.32|es 58.36 58.4|más 58.48 58.56|alto 58.68 58.8|que 58.84 58.88|tú? 58.96 59.52|Mándaselo 59.6 60|al 60.08 60.16|más 60.2 60.32|bajito 60.4 60.72|de 60.76 60.8|tu 60.88 60.92|grupo. 60.96 61.52|Y 61.6 61.68|fíjate 61.76 62.08|bien, 62.16 62.72|porque… 62.84 63.52"""
# the transcript stretches a word over the silence after it: cut its end where the silence starts
W=[(' '.join(x.split(' ')[:-2]),float(x.split(' ')[-2]),float(x.split(' ')[-1])) for x in W.split('|')]
SR=48000
v=np.frombuffer(subprocess.run('ffmpeg -nostdin -v error -i a/voice.mp3 -f f32le -ac 1 -ar 48000 -',shell=True,capture_output=True).stdout,np.float32)
log=subprocess.run('ffmpeg -nostdin -i a/voice.mp3 -af silencedetect=-38dB:d=0.12 -f null -',shell=True,capture_output=True,text=True).stderr
S=list(zip(map(float,re.findall(r'silence_start: ([\d.]+)',log)),map(float,re.findall(r'silence_end: ([\d.]+)',log))))
W=[(w,a,min([b]+[x+.06 for x,y in S if a+.1<x<b])) for w,a,b in W]
KEEP={4.804:.95,6.218:.6,7.905:.42,8.697:.7,12.027:.75,13.971:.5,15.192:.4,16.379:1.15,17.683:.36,19.65:.7,21.34:1.2,22.588:.45,23.904:1.0,26.472:.5,28.539:.8,29.695:.8,31.047:1.15,33.862:1.1,35.233:.5,36.171:.65,37.046:.8,37.934:2.0,39.06:.45,39.64:.5,41.316:1.1,42.499:.45,43.835:1.3,46.262:.7,48.675:.35,50.478:1.0,52.368:.9,54.036:.5,55.098:1.25,55.842:.5,57.062:.9,59.148:.4,61.268:.45}
# KEEP: início do silêncio na gravação -> pausa que se quer. Mais curta corta-se, mais longa abre-se com silêncio.
cuts=[];abre=[]
for a,b in S:
    d=b-a;k=next((x for t,x in KEEP.items() if abs(t-a)<.03),min(d,.36))
    if d>k+.03: m=(a+b)/2;cuts.append((m-(d-k)/2,m+(d-k)/2))
    elif k>d+.03: abre.append(((a+b)/2,k-d))
cuts.append((63.36,99));out=[];p=0;F=int(.008*SR)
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
