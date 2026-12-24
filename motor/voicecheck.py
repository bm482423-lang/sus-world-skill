"""Voz contra o fundo, só enquanto há voz. Usar as pistas tal como entram na mistura (N x 2, 48 kHz).

Mede de 600 a 5000 Hz, a faixa que deixa perceber as palavras. O volume total (LUFS) e a
faixa larga não chegam: em 2026-12-24 um vídeo passou neles e o Bruno quase não ouvia a voz.
Também soma os canais em energia, porque música muito estéreo parece mais baixa em mono.
"""
import numpy as np
SR=48000;WIN=.4;HOP=.1
# "TODOS se congelaran" (aprovado) e "OLVIDARA" v1 (recusado) dão os limites; ver referencias/imagem-e-som.md
LIM={'voz-musica':(12,4),'voz-ambiente':(18,10),'voz-tudo':(8,1)}
def level(x):
    n=int(WIN*SR);h=int(HOP*SR);f=np.fft.rfftfreq(n,1/SR);b=(f>=600)&(f<=5000);w=np.hanning(n)[:,None]
    return np.array([10*np.log10((np.abs(np.fft.rfft(x[i:i+n]*w,axis=0)[b])**2).sum()/2+1e-9) for i in range(0,len(x)-n,h)])
def check(voz,musica,efeitos,ambiente,strict=True):
    """ambiente = sons contínuos (fogueira, vento, multidão, chuva), sempre numa pista à parte."""
    V,M,B,A=level(voz),level(musica),level(ambiente),level(musica+efeitos+ambiente);on=V>np.percentile(V,75)-12;t=(np.arange(len(V))*HOP)[on];ok=True
    for n,d in(('voz-musica',(V-M)[on]),('voz-ambiente',(V-B)[on]),('voz-tudo',(V-A)[on])):
        a,b=np.median(d),np.percentile(d,10);good=a>=LIM[n][0] and b>=LIM[n][1];ok&=good
        print(f'{n}: mediana {a:.1f} dB (min {LIM[n][0]}), pior 10% {b:.1f} dB (min {LIM[n][1]})','OK' if good else 'FALHA')
    print('fundo acima da voz perto dos segundos:',sorted({round(float(x)) for x in t[(V-A)[on]<0]}))
    if strict and not ok: raise SystemExit('A voz não se destaca: baixar a música, o ambiente ou os efeitos e voltar a misturar.')
    return ok
