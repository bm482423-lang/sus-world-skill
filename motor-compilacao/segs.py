import re,subprocess,json,numpy as np
S=["""Cuatro .08|amigos. .52|Una 1.68|fogata. 1.92|Y 3.12|en 3.24|la 3.36|nieve… 3.52|una 4.48|sola 4.88|sombra. 5.2|La 6.32|sombra 6.48|de 6.8|alguien 6.96|sentado… 7.28|en 8.48|una 8.64|silla 8.88|vacía. 9.32|¿De 10.24|quién 10.4|es? 10.72|pregunta 11.36|Lu. 11.76|Nadie 12.48|contesta. 12.92|Porque 13.92|esta 14.28|fogata 14.48|tiene 14.96|una 15.28|regla: 15.52|por 16.4|cada 16.56|historia, 17|se 17.68|quema 17.84|un 18.24|leño. 18.4|Quedan 19.2|SIETE. 19.6|Y 20.48|cuando 20.64|se 20.88|queme 21.04|el 21.36|último… 21.52|la 22.56|sombra 22.72|va 23.36|a 23.52|HABLAR. 23.68|Primer 24.64|leño. 25.04|Primera 25.76|historia: 26.24|la 27.12|pizza 27.36|que 27.76|desaparece. 27.92""",
"""Quedan 30.48|SEIS 30.88|leños. 31.2|Tomi 32.16|se 32.48|ríe… 32.68|hasta 33.32|que 33.6|mira 33.72|las 34|tazas. 34.16|CINCO 35.12|chocolates 35.52|calientes. 36.16|Llevan 37.2|horas 37.68|servidos. 38.08|Y 39.12|nadie 39.36|los 39.76|ha 39.96|tocado. 40.08|¡Otra 40.96|historia, 41.36|rápido! 41.92|El 42.8|penal 42.96|de 43.36|las 43.48|empanadas. 43.6""",
"""CINCO 46.12|leños. 46.48|Nacho 47.44|encuentra 47.84|huellas 48.24|en 48.68|la 48.76|nieve. 48.88|Llegan 49.64|hasta 49.96|la 50.2|fogata. 50.32|Pero 51.173|son 51.36|de 51.6|una 51.8|SOLA 52|persona… 52.32|y 53.4|ellos 53.52|son 54.16|CUATRO. 54.48|Tercera 55.44|historia: 55.92|la 56.72|abuela 56.88|gamer. 57.36""",
"""CUATRO 59.337|leños. 59.68|¿Quién 60.56|encendió 60.8|el 61.16|fuego? 61.28|Yo 62|no. 62.24|Yo 62.8|tampoco. 63.04|Pensé 63.733|que 64.16|habías 64.28|sido 64.52|TÚ. 64.8|Cuarta 65.52|historia: 65.84|los 66.84|deseos 67|robados. 67.68""",
"""TRES 69.829|leños. 70.08|La 71.04|sombra 71.2|se 71.52|MOVIÓ. 71.68|Ahora 72.4|tiene 72.76|algo 73.04|en 73.28|la 73.36|mano. 73.52|Algo 74.24|redondo… 74.88|con 75.92|visera. 76.12|Quinta 77.04|historia: 77.36|el 78.32|cambio 78.56|de 78.96|más. 79.12""",
"""DOS 80.88|leños. 81.12|Mateo 82.08|hace 82.52|la 82.8|pregunta 82.88|prohibida: 83.36|¿Alguien 84.267|se 84.64|acuerda… 84.8|de 85.72|cómo 85.84|llegamos 86.16|AQUÍ? 86.68|Silencio. 87.52|Ninguno 88.64|se 89.2|acuerda. 89.36|Sexta 90.32|historia: 90.72|el 91.64|perro 91.84|con 92.24|tres 92.48|nombres. 92.8""",
"""El 94.937|ÚLTIMO 95.04|leño. 95.44|Hace 96.16|tanto 96.64|frío 97.12|que 97.44|el 97.56|aliento 97.68|se 98.16|ve. 98.32|Pero 98.88|a 99.08|ellos 99.2|no 99.76|les 99.92|sale 100.12|nada. 100.32|Solo 101.16|sale… 101.36|de 102.28|la 102.4|silla 102.56|VACÍA. 103|Séptima 104|historia: 104.6|los 105.44|calcetines. 105.6""",
"""Se 108.08|quema 108.24|el 108.56|último 108.72|leño. 109.24|El 110.24|fuego 110.48|se 110.8|apaga. 110.96|Y 111.92|la 112.04|sombra… 112.24|RESPIRA. 113.36|Lu 114.56|junta 114.84|las 115.2|piezas: 115.36|el 116.24|chocolate 116.4|que 116.96|nadie 117.12|toca. 117.52|Las 118.32|huellas 118.48|de 118.88|uno 119.04|solo. 119.36|El 120.12|frío 120.4|que 120.8|no 120.92|sienten. 121.12|Chicos… 122.16|el 123.08|fantasma 123.2|no 123.76|es 124|él. 124.28|SOMOS 124.88|NOSOTROS. 125.32|Entonces 126.4|Lu 126.96|pregunta 127.32|lo 127.76|que 127.92|nadie 128.16|preguntó 128.56|en 129.2|toda 129.44|la 129.68|noche: 129.84|¿Y 130.64|quién… 130.88|está 131.72|contando 132|ESTO? 132.68|YO. 134.48|Yo 135.28|encendí 135.44|el 135.88|fuego. 136|Yo 136.8|serví 137.04|cinco 137.52|chocolates. 137.84|¿Estamos 139.04|muertos? 139.6|pregunta 140.48|Mateo. 140.88|No, 141.76|Mateo. 142.16|Son 142.88|un 143.12|recuerdo. 143.32|El 144.16|mejor 144.32|que 144.72|tengo. 144.88|Vengo 145.68|cada 146.08|diciembre, 146.4|solo, 147.36|y 148.04|cuento 148.16|las 148.48|mismas 148.8|siete 149.28|historias. 149.6|Porque 150.56|mientras 150.88|las 151.28|cuento… 151.44|ustedes 152.44|siguen 152.88|aquí. 153.32|Tomi 154.08|mira 154.4|lo 154.68|que 154.8|tengo 154.96|en 155.2|la 155.28|mano. 155.48|Una 156.08|gorra 156.32|VERDE. 156.64|Igual 157.36|a 157.76|la 157.84|suya. 158|¿Eres… 158.8|YO? 159.76|Sí, 160.627|Tomi. 160.84|Sesenta 161.6|años 162.32|después. 162.64|El 163.68|fuego 163.84|se 164.16|muere. 164.32|Y 165.04|ellos 165.2|empiezan 165.76|a 166.32|borrarse. 166.4|¡CUENTA 167.36|OTRA! 167.76|grita 168.44|Nacho. 168.76|Ya 169.6|no 169.76|me 169.88|queda 170|ninguna. 170.24|Entonces 171.2|Tomi 171.84|me 172.16|mira 172.32|y 172.8|dice: 172.88|Pues 173.68|ya 174.24|no 174.4|nos 174.48|cuentes. 174.8|LLÁMANOS. 175.52|Esa 177.52|noche 177.76|marqué 178.16|tres 178.56|números 178.88|que 179.36|no 179.48|marcaba 179.6|hacía 180.12|cuarenta 180.64|años. 181.28|Un 183.333|año 183.4|después. 183.72|La 184.56|misma 184.8|fogata. 185.12|Y 186|por 186.16|el 186.28|camino… 186.4|tres 187.2|viejos, 187.52|peleando 188.32|por 188.88|una 189.04|pizza. 189.28|¡Que 190|fuiste 190.16|TÚ! 190.64|¡Que 191.12|era 191.28|BRÓCOLI! 191.52|Nos 192.48|sentamos 192.76|los 193.2|cuatro. 193.36|Y 194.08|en 194.2|la 194.32|nieve, 194.48|por 195.36|fin… 195.52|CUATRO 196.64|SOMBRAS. 197.12|¿Y 198.78|tú? 198.88|¿A 199.6|quién 199.76|llevas 200|años 200.4|sin 200.8|llamar? 200.96|LLAMAR… 202|o 203.08|ESPERAR? 203.2|Comenta 204.4|una 204.96|palabra. 205.12"""]
SR=48000
v=np.frombuffer(subprocess.run('ffmpeg -v error -i a/nar.mp3 -f f32le -ac 1 -ar 48000 -',shell=True,capture_output=True).stdout,np.float32)
log=subprocess.run('ffmpeg -i a/nar.mp3 -af silencedetect=-40dB:d=0.18 -f null -',shell=True,capture_output=True,text=True).stderr
sil=list(zip(map(float,re.findall(r'silence_start: ([\d.]+)',log)),map(float,re.findall(r'silence_end: ([\d.]+)',log))))
SP=1.06
# silences that keep more room: (raw time inside silence, seconds)
KEEP={4.4:.35,5.9:.5,113:.45,124.8:.35,134:1.3,177:.9,182.5:1.0,196.6:.45,198.5:1.6,160.3:.5,170.9:.5}
TAIL=[.55,.5,.5,.5,.5,.5,.5,12.0]; HEAD=[0.02]+[.45]*6+[.7]
out=[]
for k,s in enumerate(S):
    W=[(' '.join(x.split(' ')[:-1]),float(x.split(' ')[-1])) for x in s.split('|')]
    a0=max(0,W[0][1]-.06);nxt=float(S[k+1].split('|')[0].split(' ')[-1]) if k<7 else len(v)/SR
    # end = start of last silence before next segment
    c=[x for x,y in sil if x>W[-1][1]+.1 and x<nxt];b0=min(c[0]+.08 if c else nxt-.05,nxt-.02)
    cuts=[]
    for x,y in sil:
        if x<a0 or y>b0: continue
        k2=next((q for t,q in KEEP.items() if x-.15<=t<=y+.15),.26)
        if y-x>k2+.04: m=(x+y)/2;cuts.append((m-(y-x-k2)/2,m+(y-x-k2)/2))
    INS=[(177.1,1.35)] if k==7 else []
    F=int(.006*SR);o=[];p=a0
    for x,y in cuts+[(b0,None)]:
        q=v[int(p*SR):int(x*SR)].copy();q[:F]*=np.linspace(0,1,F);q[-F:]*=np.linspace(1,0,F);o.append(q);p=y
        for t,e in INS:
            if y and x-.6<=t<=y+.6 and not globals().get('done'): o.append(np.zeros(int(e*SR),np.float32));done=(y,e);globals()['done']=1;insat=y
    q=np.concatenate(o);q.tofile('a/t.f32')
    r=np.frombuffer(subprocess.run(f'ffmpeg -v error -f f32le -ar 48000 -ac 1 -i a/t.f32 -af atempo={SP} -f f32le -ar 48000 -',shell=True,capture_output=True).stdout,np.float32)
    r=np.concatenate([np.zeros(int(HEAD[k]*SR),np.float32),r,np.zeros(int(TAIL[k]*SR),np.float32)])
    def m(t): return round((t-a0-sum(max(0,min(t,y)-x) for x,y in cuts)+(1.35 if k==7 and t>177.3 else 0))/SP+HEAD[k],3)
    nf=int(np.ceil(len(r)/SR*30));r=np.pad(r,(0,int(nf*SR/30)-len(r)))
    r.astype(np.float32).tofile(f'a/n{k}.f32')
    out.append(dict(nf=nf,words=[[w,m(t)] for w,t in W],vend=round(len(r)/SR-TAIL[k],3)))
    print(k,nf,nf/30,len(cuts))
json.dump(out,open('segs.json','w'),ensure_ascii=False)
