import re,subprocess,json,numpy as np
W="""Esta 0.32 0.56|máquina 0.64 0.96|de 1.04 1.12|baile 1.16 1.44|siempre 1.6 2|termina 2.08 2.4|igual: 2.44 3.2|con 3.28 3.36|un 3.44 3.52|paso… 3.68 4.4|ATRÁS. 4.52 5.16|Tomi 5.44 5.68|baila. 5.76 6.4|Y 6.64 6.72|al 6.76 6.8|fondo, 6.88 7.52|en 7.6 7.68|lo 7.72 7.76|OSCURO… 7.84 8.72|alguien 8.8 9.04|baila 9.12 9.32|igual 9.36 9.6|que 9.68 9.76|ÉL. 9.84 10.24|Tomi 10.547 10.8|da 10.84 10.88|el 10.92 10.96|último 11 11.28|paso… 11.36 12.08|¡y 12.107 12.16|se 12.24 12.4|CAE! 12.48 12.8|Voltea. 13.28 14|No 14.24 14.32|hay 14.36 14.4|NADIE. 14.48 15|Siempre 15.28 15.6|se 15.68 15.76|cae 15.88 16|ahí. 16.08 16.64|La 16.68 16.72|máquina 16.8 17.12|chilla… 17.2 17.84|y 17.88 17.92|todos 18.08 18.32|se 18.4 18.48|RÍEN. 18.56 18.88|Así 19.4 19.52|nunca 19.6 19.84|va 19.92 20|a 20.027 20.053|ganar 20.08 20.32|el 20.36 20.4|récord. 20.48 20.96|Entonces, 21.36 22.12|baila 22.24 22.453|otra 22.507 22.64|vez… 22.8 23.28|y 23.32 23.36|se 23.44 23.52|SALTA 23.6 23.84|ese 23.96 24.08|paso. 24.12 24.56|¡RÉCORD! 24.787 25.52|Pero 25.747 25.92|lo 25.96 26|de 26.08 26.12|atrás… 26.16 26.88|ya 26.96 27.04|está 27.12 27.28|más 27.32 27.44|CERCA. 27.52 28.12|Nacho 28.56 28.64|lo 28.68 28.72|ve: 28.8 29.28|"¡La 29.307 29.4|MÚSICA 29.44 29.76|lo 29.8 29.84|llama!" 29.92 30.4|Y 30.56 30.64|jala 30.68 30.88|el 30.92 30.96|cable. 31.04 31.36|Todo 31.88 31.92|se 32 32.08|apaga. 32.16 32.72|Ya 32.88 33.04|no 33.08 33.12|hay 33.16 33.2|música. 33.28 33.88|Y 34.08 34.16|eso… 34.36 34.88|sigue 34.96 35.2|BAILANDO. 35.28 35.96|Un 36.16 36.32|paso. 36.4 37|Otro 37.2 37.44|paso. 37.52 38.04|Justo 38.24 38.64|detrás 38.72 38.96|de 39 39.04|Tomi. 39.12 39.68|Don 39.893 39.92|Ramón 40.04 40.24|grita: 40.28 40.76|"¡Tomi! 40.88 41.36|¡El 41.6 41.68|último 41.76 42.08|PASO!" 42.24 42.88|Tomi 43.12 43.28|cierra 43.36 43.6|los 43.68 43.76|ojos… 43.84 44.56|y 44.6 44.64|da 44.72 44.8|un 44.88 44.96|paso 45.04 45.2|atrás. 45.32 45.68|Algo 46.08 46.32|chilla. 46.4 46.96|Y 47.12 47.2|no 47.28 47.36|es 47.44 47.52|la 47.56 47.6|MÁQUINA. 47.68 48.28|Don 48.608 48.64|Ramón 48.76 48.96|prende 49.04 49.28|la 49.32 49.36|luz: 49.44 50|"¿Por 50.02 50.08|qué 50.16 50.24|crees 50.32 50.48|que 50.56 50.64|puse 50.72 50.88|ese 51 51.12|paso? 51.2 51.76|Es 51.84 51.92|para 52 52.16|PISARLO." 52.24 53.04|Por 53.12 53.2|eso 53.28 53.36|Tomi 53.52 53.76|siempre 53.84 54.16|se 54.24 54.32|caía. 54.4 55.04|Pero 55.093 55.2|hoy… 55.28 55.84|NO. 55.92 56.32|Ahora 56.4 56.72|todos 56.8 57.04|lo 57.12 57.2|dan. 57.32 57.68|¡Y 57.707 57.76|bien 57.92 58.16|FUERTE! 58.24 58.96|Y 59.04 59.08|de 59.12 59.2|noche, 59.28 59.92|don 60 60.08|Ramón 60.16 60.4|apaga 60.48 60.72|la 60.8 60.84|máquina… 60.88 61.6|y 61.64 61.68|se 61.76 61.84|va, 61.92 62.32|caminando 62.427 62.88|hacia 62.933 63.04|ATRÁS. 63.12 63.92|Y 64 64.04|al 64.08 64.16|día 64.24 64.32|siguiente… 64.4 65.2"""
# the transcript stretches a word over the silence after it: cut its end where the silence starts
W=[(' '.join(x.split(' ')[:-2]),float(x.split(' ')[-2]),float(x.split(' ')[-1])) for x in W.split('|')]
SR=48000
v=np.frombuffer(subprocess.run('ffmpeg -nostdin -v error -i a/voice.mp3 -f f32le -ac 1 -ar 48000 -',shell=True,capture_output=True).stdout,np.float32)
log=subprocess.run('ffmpeg -nostdin -i a/voice.mp3 -af silencedetect=-38dB:d=0.12 -f null -',shell=True,capture_output=True,text=True).stderr
S=list(zip(map(float,re.findall(r'silence_start: ([\d.]+)',log)),map(float,re.findall(r'silence_end: ([\d.]+)',log))))
W=[(w,a,min([b]+[x+.06 for x,y in S if a+.1<x<b])) for w,a,b in W]
KEEP={2.77:.3,4.07:.42,5.01:.4,6.18:.3,7.33:.15,8.29:.35,9.96:.6,11.78:.3,12.81:1.0,13.78:.6,14.83:.3,16.28:.3,17.67:.5,18.83:.8,20.91:.35,23.01:.4,24.37:1.02,25.36:1.02,26.68:.4,27.9:.6,28.99:.2,30.29:.3,31.33:1.1,32.51:.35,33.65:.5,34.56:.4,35.78:1.05,36.78:.65,37.86:.7,39.41:.4,40.67:.25,41.35:.2,42.74:.55,44.27:.7,45.65:2.3,46.76:.5,48.06:.6,49.69:.35,51.47:.3,52.71:.4,54.75:.3,55.5:.4,56.03:.3,57.44:.25,58.65:1.02,59.66:.2,61.33:.4,63.53:.7}
# KEEP: início do silêncio na gravação -> pausa que se quer. Mais curta corta-se, mais longa abre-se com silêncio.
cuts=[];abre=[]
for a,b in S:
    d=b-a;k=next((x for t,x in KEEP.items() if abs(t-a)<.03),min(d,.36))
    if d>k+.03: m=(a+b)/2;cuts.append((m-(d-k)/2,m+(d-k)/2))
    elif k>d+.03: abre.append(((a+b)/2,k-d))
cuts.append((65.0,99));out=[];p=0;F=int(.008*SR)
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
