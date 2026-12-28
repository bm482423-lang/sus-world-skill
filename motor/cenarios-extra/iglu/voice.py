import re,subprocess,json,numpy as np
W="""De .16 .24|este .36 .48|iglú… .56 1.04|todos 1.52 1.84|salen 1.92 2.08|LLORANDO. 2.16 2.72|Tomi 3.12 3.36|solo 3.4 3.6|entró 3.72 3.92|diez 4 4.2|SEGUNDOS. 4.24 4.88|¿Qué 5.3 5.36|viste? 5.4 5.84|No 6.24 6.48|me 6.56 6.6|ACUERDO. 6.64 7.28|Y 7.52 7.56|su 7.6 7.76|mano… 7.84 8.4|empieza 8.52 8.8|a 8.84 8.88|dibujar 8.933 9.28|SOLA. 9.36 9.76|Dibuja 10.16 10.48|a 10.52 10.56|Lu. 10.64 10.88|¡PERFECTA! 11.2 11.92|Y 12.24 12.28|ayer… 12.32 12.88|la 12.92 12.96|dibujaba 13.04 13.44|ASÍ. 13.56 13.84|Don 14.293 14.32|Ramón 14.44 14.64|aplaude: 14.72 15.44|¡Lloran 15.52 15.84|de 15.88 15.92|emoción! 16 16.6|¡Ese 16.72 16.96|iglú 17.04 17.28|te 17.36 17.44|ENSEÑA! 17.6 18.2|Él, 18.4 18.72|que 18.76 18.8|canta 18.88 19.12|horrible, 19.2 19.76|ya 19.84 19.92|quiere 20 20.16|entrar. 20.28 20.56|Pero 20.867 21.04|Lu 21.28 21.44|va 21.48 21.52|primero. 21.6 22.08|Tomi 22.387 22.56|la 22.6 22.64|detiene: 22.72 23.52|Espera. 23.56 24.2|Voy 24.4 24.64|YO. 24.72 25.12|Lu 25.36 25.52|cuenta: 25.6 26.32|Uno… 26.453 27.2|dos… 27.44 27.84|Adentro, 28.133 28.8|Tomi 28.84 29.04|voltea… 29.12 29.84|y 29.867 29.893|la 29.92 30|salida 30.08 30.4|ya 30.48 30.56|no 30.6 30.64|ESTÁ. 30.72 31.16|Enciende 31.36 31.76|su 31.8 31.84|linterna. 31.92 32.72|En 32.76 32.8|la 32.88 32.96|pared 33.04 33.36|hay 33.44 33.52|rayas. 33.6 34.32|Una 34.44 34.56|por 34.64 34.8|cada 34.88 35.04|DÍA. 35.12 35.68|Alguien 35.76 36|estuvo 36.08 36.32|aquí… 36.48 37.04|mucho 37.12 37.36|tiempo. 37.44 38.08|Y 38.12 38.16|dejó 38.24 38.4|dibujos. 38.48 39.36|Los 39.44 39.6|hizo 39.64 39.92|ÉL. 39.96 40.48|Y 40.56 40.6|afuera… 40.64 41.44|Lu 41.52 41.6|apenas 41.68 42.08|va 42.12 42.16|en 42.2 42.24|el 42.32 42.4|TRES. 42.48 43.12|Tomi 43.2 43.36|saca 43.44 43.6|su 43.68 43.76|crayón… 43.84 44.56|y 44.6 44.64|raya 44.72 45.12|un 45.2 45.28|día 45.36 45.52|más. 45.6 46|¡DIEZ! 46.286 46.88|Tomi 47.107 47.28|sale 47.4 47.52|llorando. 47.56 48.24|No 48.28 48.32|se 48.4 48.44|acuerda 48.48 48.8|de 48.84 48.88|nada. 48.96 49.44|Pero 49.714 49.76|su 49.84 49.92|mano… 50 50.64|SÍ. 50.68 51.08|Dibuja 51.28 51.6|el 51.64 51.68|iglú. 51.76 52.32|Las 52.4 52.48|rayas. 52.56 53.28|Y 53.32 53.36|a 53.44 53.48|él… 53.52 54.08|SOLO. 54.16 54.72|Lu 54.8 54.88|tapa 54.96 55.12|la 55.2 55.24|entrada. 55.28 55.92|Nadie 55.96 56.24|vuelve 56.32 56.48|a 56.54 56.6|entrar. 56.66 57.2|Oigan… 57.257 57.84|¿y 57.867 57.92|don 58 58.08|Ramón? 58.16 58.68|Ocho… 58.88 59.6|nueve… 59.64 60.4|¡diez! 60.48 61.04|¡Y 61.1 61.12|sale 61.2 61.44|cantando 61.52 61.92|ÓPERA! 62 62.48|Y 62.787 62.8|si 62.84 62.88|te 62.96 63.04|invitan 63.12 63.36|a 63.44 63.52|entrar… 63.6 64.16"""
# the transcript stretches a word over the silence after it: cut its end where the silence starts
W=[(' '.join(x.split(' ')[:-2]),float(x.split(' ')[-2]),float(x.split(' ')[-1])) for x in W.split('|')]
SR=48000
v=np.frombuffer(subprocess.run('ffmpeg -nostdin -v error -i a/voice.mp3 -f f32le -ac 1 -ar 48000 -',shell=True,capture_output=True).stdout,np.float32)
log=subprocess.run('ffmpeg -nostdin -i a/voice.mp3 -af silencedetect=-38dB:d=0.12 -f null -',shell=True,capture_output=True,text=True).stderr
S=list(zip(map(float,re.findall(r'silence_start: ([\d.]+)',log)),map(float,re.findall(r'silence_end: ([\d.]+)',log))))
W=[(w,a,min([b]+[x+.06 for x,y in S if a+.1<x<b])) for w,a,b in W]
KEEP={1.04: 0.42, 2.72: 0.8, 4.833: 0.5, 5.835: 0.3, 7.12: 0.5, 8.221: 0.45, 9.716: 0.8, 10.854: 0.34, 11.931: 0.5, 12.724: 0.32, 13.833: 0.65, 18.025: 0.4, 20.537: 0.9, 22.037: 0.4, 23.106: 0.35, 24.894: 0.55, 25.936: 0.3, 26.769: 0.5, 27.694: 0.75, 28.534: 0.35, 29.577: 0.6, 30.991: 0.9, 32.392: 0.5, 34.03: 0.35, 35.398: 0.6, 36.741: 0.4, 37.778: 0.4, 39.019: 0.85, 40.079: 1.65, 41.082: 0.45, 42.815: 0.7, 44.285: 0.4, 45.871: 1.3, 46.766: 0.35, 49.31: 0.4, 50.335: 0.4, 50.866: 0.4, 52.019: 0.4, 53.011: 0.35, 53.743: 0.4, 54.39: 0.9, 55.738: 0.35, 56.875: 0.6, 57.655: 0.35, 58.475: 0.65, 59.34: 0.4, 60.07: 0.4, 60.872: 0.3, 62.481: 1.4}
# KEEP: início do silêncio na gravação -> pausa que se quer. Mais curta corta-se, mais longa abre-se com silêncio.
cuts=[];abre=[]
for a,b in S:
    d=b-a;k=next((x for t,x in KEEP.items() if abs(t-a)<.03),min(d,.36))
    if d>k+.03: m=(a+b)/2;cuts.append((m-(d-k)/2,m+(d-k)/2))
    elif k>d+.03: abre.append(((a+b)/2,k-d))
cuts.append((63.97,99));out=[];p=0;F=int(.008*SR)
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
