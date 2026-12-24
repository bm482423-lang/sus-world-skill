# Praia com cabina telefónica ("Y quién te LLAMA desde el año que viene")

Para usar: copiar `motor/` para uma pasta de trabalho e depois estes ficheiros por cima. O número de frames é 1941: mudar em `build.py` (NF), `render.mjs` e `mix2.py` (D), e a duração (64.7) em `enc.sh`. Criar a página com `sed 's/BUNDLE/main.b.js/' page.html > main.html`.

- `playa.js`: `playaSet(scene)` e `stepPlaya(PL,t,S)`. Passadiço com cabina "TELÉFONO" (x=0), relógio de rua que marca as horas (`min` minutos depois das 11), areia com faixa "FELIZ 2027" e velas (x=8), rampa do don Ramón (x=13), mar, lua, barcos. `S` controla o auscultador (`hook`), o toque (`ring`), o fio em espiral (`cord`), o foguetão (`rk`, `flame`, `trail`), o gelado (`scoop`, `splat`) e o fogo de artifício (`fw`).
- `story.js`: `SIDE` escolhe a metade do ecrã dividido (1 em cima, 2 em baixo); `RM` repete um trecho anterior, também ao contrário (o rebobinar); `SPLIT` tem os tempos do ecrã dividido.
- `post.js`: `voz` (balão em bico com quem fala ao telefone), `chip` (etiqueta de hora), `card` e `arrow` (esquema causa e efeito), `marco` (moldura das repetições).
- Objetos de mão novos em `chars.js`: `tel` (auscultador ao ouvido), `tel0` (pendurado), `cono` e `cono0` (gelado inteiro e vazio). `cohete2d(c,fogo,t)` desenha o foguetão em 2D.
- Efeitos novos em `motor/a/`: `ring`, `cohete`, `olas`, `rewind`.
- Som medido (mediana / pior 10%): música 15,9 / 5,8, ambiente 22,2 / 12,7, tudo 11,8 / 2,7.

## Cuidados
- As personagens são planas e viradas para a câmara: um objeto 3D preso às costas tem de ficar uns 0,7 atrás, senão tapa a cara.
- Em ecrã vertical, duas personagens com um objeto comprido no meio pedem no máximo 2,3 de distância entre elas.
- O ecrã dividido desenha a cena duas vezes e corta o meio de cada uma: a cabeça tem de ficar no centro.
- No último frame a câmara tem de parar (`w` em `camAt`), senão o loop dá um salto.
