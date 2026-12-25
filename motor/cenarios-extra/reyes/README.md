# Praça na noite de Reis, com cartas em globos ("Y si tu carta a los REYES pesara una tonelada")

Para usar: copiar `motor/` para uma pasta de trabalho e depois estes ficheiros por cima. O número de frames é 1920: mudar em `render.mjs` (em `build.py`, NF, e em `mix2.py`, D, já está) e a duração (64.0) em `enc.sh`. Criar a página com `sed 's/BUNDLE/main.b.js/' page.html > main.html`.

- `reyes.js`: `reyesSet(scene)`, `stepReyes(A,t,S)` e `bici(par,seats,col)`. Quiosco (x=0), banca de globos (x=-9), loja de bicicletas (x=-18), banco (x=6,6) e casa da Lu (x=14). `S`:
  - `gl`: globos com carta, `[{i,l,b,sq,rl,rx,rz,nob}]`.
  - `cr`, `crp`, `gr`: cratera (0 a 1), a posição dela e a fenda comprida.
  - `shoes`: 0 sem sapatos, 1 vazios, 2 cheios.
  - `tan`: bicicleta de dois lugares, `[x,y,z,spin,rotY,noBow]`.
  - `dawn` (amanhecer), `sky` (velocidade do campo de globos, 0 esconde), `kings` `[x,y]`, `my` (altura da lua).
- `post.js`: `carta(g,t,{a,s,rot,d})` é a carta escrita à mão em ecrã inteiro, com lápis, borracha e linhas riscadas.
- `chars.js` (em `motor/`): objetos de mão `trapo` (cordel com um bocado de globo rebentado), `lapiz` e `hoja`; função `lapiz(c,k)`; papel `pelo`.
- Efeitos novos em `motor/a/`: `losa` (pedra a cair), `timbre` (campainha de bicicleta), `globo` (borracha a esticar), `borra` (borracha no papel).
- Som medido (mediana / pior 10%): música 15,3 / 5,9, ambiente 23,6 / 14,9, tudo 11,1 / 3,2.

## Cuidados
- Um tempo negativo num desenho (`t` antes do início do efeito) faz parar um dos processos do render: usar `Math.max(0,t-início)`.
- `python3 mix2.py | head` corta o script antes de gravar `mix.wav`. Correr sem `head`.
- A voz gravada saiu com 81 s para 218 palavras. Sem cortar frases, com pausas curtas e velocidade 1,19, ficou em 63,7 s.
