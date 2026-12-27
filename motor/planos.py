"""Conta os planos de story.js ANTES do render, para a imagem ficar calma (regra R10 do guia).
Uso: python3 planos.py story.js [post.js]
Conta cut, whip, tr (passagens) e os planos em que a câmara desliza. Com post.js, conta também os clarões fl(...).
É uma estimativa: a contagem que vale é a do ritmo.py, no mp4 pronto.
Referência (2026-12-27): SANTA 35 planos, 0 cortes, 6 chicotes; MONTAÑA 42 planos, 36 cortes."""
import re, sys

MAX = 12
txt = open(sys.argv[1], encoding='utf-8').read()
bloco = re.search(r'\bSH\s*=\s*\[(.*?)\n\s*\];', txt, re.S)
if not bloco:
    sys.exit('Não encontrei a lista SH em ' + sys.argv[1])
planos = [l for l in bloco[1].split('\n') if re.match(r'\s*\{\s*t\s*:', l)]
if not planos:
    sys.exit('A lista SH não tem um plano por linha: não consigo contar.')

nome = lambda l: re.match(r'\s*\{\s*t\s*:\s*([^,}]+)', l)[1].strip()
tem = lambda l, k: re.search(r'\b' + k + r'\s*:\s*[^0,}]', l)
passagens = [nome(l) for l in planos if tem(l, 'tr')]
cortes = [nome(l) for l in planos if tem(l, 'cut') and not tem(l, 'tr')]
chicotes = [nome(l) for l in planos if tem(l, 'whip') and not tem(l, 'cut') and not tem(l, 'tr')]
desliza = len(planos) - len(passagens) - len(cortes) - len(chicotes)

claroes = 0
if len(sys.argv) > 2:
    post = open(sys.argv[2], encoding='utf-8').read()
    for lista in re.findall(r'for\s*\(const a of\s*\[([^\]]*(?:\[[^\]]*\][^\]]*)*)\]\)\s*fl\(a', post):
        claroes += len(lista.split(','))
    claroes += len(re.findall(r'\bfl\((?!a\s*,)', post))

print(f'planos {len(planos)}: {desliza} a deslizar, {len(cortes)} cortes, {len(chicotes)} chicotes, {len(passagens)} passagens'
      + (f', {claroes} clarões' if len(sys.argv) > 2 else ''))
if cortes:
    print('cortes nos tempos:', ' '.join(cortes))
total = len(cortes) + len(chicotes) + len(passagens) + claroes
print(f'saltos previstos: {total} (máximo {MAX})', 'passa' if total <= MAX else 'FALHA: trocar cut:1 por d:.4 dentro do mesmo lugar, ou tirar clarões')
sys.exit(total > MAX)
