import re,subprocess,json,numpy as np
W="""En .133 .16|este .28 .4|pueblo .56 .88|todos 1.12 1.36|dejan 1.44 1.68|SOPA 1.76 2|en 2.04 2.08|la 2.12 2.16|puerta… 2.24 2.68|para 3.12 3.28|que 3.32 3.36|el 3.44 3.48|monstruo 3.52 3.88|no 3.92 4|ENTRE. 4.08 4.42|A 4.88 4.96|Nacho 5 5.28|se 5.36 5.44|le 5.48 5.52|cae 5.6 5.76|la 5.84 5.92|suya. 5.96 6.28|¡Ya 6.64 6.8|es 6.84 6.88|de 6.92 6.96|NOCHE! 7.04 7.52|Tomi 8.067 8.24|le 8.32 8.4|da 8.44 8.48|su 8.56 8.64|plato… 8.72 9.2|y 9.52 9.6|cocina 9.72 10|otro, 10.08 10.38|con 10.72 10.8|lo 10.84 10.88|que 10.92 10.96|queda. 11.04 11.33|En 11.84 11.92|la 12 12.04|mañana, 12.08 12.56|todos 12.88 13.04|los 13.12 13.2|platos 13.28 13.6|están 13.68 13.84|vacíos. 13.92 14.4|El 14.72 14.8|de 14.88 14.96|Tomi… 15.04 15.4|LLENO. 15.76 16.11|Don 16.64 16.8|Ramón 16.92 17.12|se 17.2 17.28|pone 17.4 17.52|pálido: 17.6 18.1|"No 18.56 18.64|le 18.68 18.72|gustó. 18.8 19.27|Hoy 19.7 19.84|viene 19.88 20.08|por 20.16 20.32|TI." 20.4 20.69|Tomi 21.12 21.36|cocina 21.48 21.76|todo 21.92 22.16|el 22.2 22.24|día. 22.32 22.58|Zanahoria. 22.88 23.6|Papa. 23.84 24.26|¡Hasta 24.56 24.8|su 24.88 24.96|último 25.04 25.36|DULCE! 25.44 25.9|Esa 26.32 26.48|noche… 26.56 26.98|pasos. 27.48 27.87|En 28.35 28.4|la 28.48 28.52|primera 28.56 28.8|puerta… 28.96 29.32|come. 29.72 30|En 30.41 30.48|la 30.56 30.6|segunda… 30.64 31.16|come. 31.54 31.82|En 32.2 32.24|la 32.32 32.4|de 32.44 32.48|Tomi, 32.56 32.94|prueba 33.12 33.36|una 33.44 33.52|cucharada… 33.56 34.12|y 34.34 34.4|suelta 34.48 34.8|la 34.84 34.88|cuchara. 34.96 35.35|La 35.68 35.76|puerta 35.84 36.08|se 36.16 36.24|abre. 36.32 36.61|Entra 36.96 37.2|una 37.28 37.44|pata 37.52 37.84|ENORME. 37.92 38.57|Tomi 38.92 39.12|cierra 39.2 39.44|los 39.52 39.6|ojos. 39.68 39.99|La 40.4 40.48|pata 40.56 40.8|deja 40.88 41.12|algo 41.24 41.36|sobre 41.4 41.6|la 41.64 41.68|mesa. 41.76 42.04|"Le 42.46 42.56|falta 42.64 42.88|SAL." 42.96 43.29|Tomi 43.68 43.84|le 43.92 44|echa 44.08 44.16|un 44.24 44.32|poquito… 44.36 44.76|¡y 45.08 45.12|el 45.2 45.28|monstruo 45.36 45.72|se 45.76 45.84|la 45.92 46|toma 46.08 46.32|TODA! 46.54 46.88|Al 47.28 47.36|otro 47.4 47.6|día, 47.72 47.9|cada 48.08 48.24|puerta 48.4 48.64|amanece 48.72 49.12|con 49.2 49.28|una 49.36 49.44|nota. 49.52 49.81|"Más 50.16 50.4|ajo." 50.5 50.68|"Menos 51.02 51.28|cebolla." 51.36 51.73|Y 52.06 52.08|la 52.16 52.24|de 52.28 52.32|don 52.4 52.48|Ramón: 52.56 52.93|"Usted… 53.333 53.79|ya 54.1 54.24|NO 54.4 54.48|cocine." 54.56 54.99|¿Quién 55.42 55.52|de 55.56 55.6|tu 55.68 55.76|casa 55.8 56|cocina 56.08 56.4|peor 56.48 56.72|que 56.8 56.88|don 56.96 57.04|Ramón? 57.16 57.4|Mándaselo 57.8 58.16|al 58.2 58.24|que 58.32 58.48|siempre 58.52 58.8|pide 58.88 59.04|más 59.12 59.28|sal. 59.4 59.5|Y 59.88 59.92|esta 60.04 60.16|noche, 60.24 60.62|no 60.88 60.96|lo 61.04 61.08|olvides… 61.12 61.6"""
W=[(' '.join(x.split(' ')[:-2]),float(x.split(' ')[-2]),float(x.split(' ')[-1])) for x in W.split('|')]
SR=48000
v=np.frombuffer(subprocess.run('ffmpeg -nostdin -v error -i a/voice.mp3 -f f32le -ac 1 -ar 48000 -',shell=True,capture_output=True).stdout,np.float32)
log=subprocess.run('ffmpeg -nostdin -i a/voice.mp3 -af silencedetect=-38dB:d=0.12 -f null -',shell=True,capture_output=True,text=True).stderr
S=list(zip(map(float,re.findall(r'silence_start: ([\d.]+)',log)),map(float,re.findall(r'silence_end: ([\d.]+)',log))))
KEEP={4.406:1.15,7.539:.65,11.322:1.0,14.388:.5,15.397:.5,16.107:1.25,20.683:.85,25.898:.65,26.979:.55,27.868:2.0,30.0:.65,31.825:.65,34.115:.6,35.354:3.3,36.607:.7,38.572:.55,39.989:1.15,42.035:.95,43.294:1.5,44.757:.5,46.882:.9,49.813:.5,50.681:.45,51.733:.45,54.991:.85}
# KEEP: início do silêncio na gravação -> pausa que se quer. Mais curta corta-se, mais longa abre-se com silêncio.
cuts=[];abre=[]
for a,b in S:
    d=b-a;k=next((x for t,x in KEEP.items() if abs(t-a)<.03),min(d,.36))
    if d>k+.03: m=(a+b)/2;cuts.append((m-(d-k)/2,m+(d-k)/2))
    elif k>d+.03: abre.append(((a+b)/2,k-d))
cuts.append((61.7,99));out=[];p=0;F=int(.008*SR)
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
