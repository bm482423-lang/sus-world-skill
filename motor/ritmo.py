"""Mede o ritmo de um mp4: mudanças bruscas de imagem e variação do volume.
Uso: python3 ritmo.py video.mp4
Referência (2026-12-27): SANTA 10 mudanças e LRA 5,8; TODOS 33 e 3,2; NIEVE 30 e 2,6; MONTAÑA 32 e 3,8.
Alvo nos vídeos novos: 10 a 12 mudanças (Bruno, 2026-12-27).
Conta cortes, clarões e câmara muito rápida. Serve para comparar vídeos nossos, não é uma nota."""
import re, subprocess, sys

LIMIAR = 12
video = sys.argv[1]


def ffmpeg(*args):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', video, *args, '-f', 'null', '-'],
                       capture_output=True, text=True)
    if r.returncode:
        sys.exit(r.stderr[-800:])
    return r.stdout + r.stderr


# A faixa das legendas fica de fora, para as palavras não contarem como mudança.
log = ffmpeg('-an', '-vf', f'fps=15,scale=90:-2,crop=iw:ih*0.6:0:ih*0.12,scdet=t={LIMIAR}')
tempos = [float(t) for t in re.findall(r'lavfi\.scd\.time: ?([\d.]+)', log)]
lra = re.findall(r'LRA:\s+([\d.]+) LU', ffmpeg('-vn', '-af', 'ebur128'))[-1]
print(f'mudanças bruscas: {len(tempos)} ->', ' '.join(f'{t:.1f}' for t in tempos))
print(f'variação do volume (LRA): {lra} LU')
