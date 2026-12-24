# Esquina com a loja e quarteirão visto de cima ("Y si una MALETA te quitara diez años")

Para usar: copiar `motor/` para uma pasta de trabalho e depois estes ficheiros por cima (`head0.js`, `chars.js`, `world.js`, `render.mjs`, `enc.sh`, `sheet.sh` vêm de `motor/`). Mudar o número de frames (1935) em `render.mjs` e a duração (64.5) em `enc.sh`. Criar a página com `sed 's/BUNDLE/main.b.js/' page.html > main.html`.

- `esquina.js`: rua ao pôr do sol com a loja do don Ramón (cortina de enrolar com `shut` de 0 a 1, letreiros, luzes, cartaz do mar), candeeiro, passadeira e uma mala em 3D que cai e abre (`bag`). A 200 unidades de distância há uma miniatura do quarteirão (`mini`), com o percurso em pontos (`lap`), a estrada até ao mar (`out`) e fogo de artifício.
- `loopPos(u)`: posição na volta ao quarteirão, de 0 a 1.
- Personagens novas em `chars.js`: doña Rosa de 70 a 10 anos (`r70` … `r10`) e don Ramón sem avental e mais novo (`ramonB`, `m50`, `m30`, `m20`). Objeto de mão `suit` (mala com uma manga laranja de fora).
- `drawPoof`: nuvem com estrelas para uma transformação. `maleta`: mala aberta em ecrã inteiro. Balões de pensamento e de fala em `post.js`.
- `SC` em `story.js` muda o tamanho de todas as personagens de uma cena (na miniatura, 1,75).
- Loop: uma janela em forma de mala abre-se e mostra o frame 0.
- Cuidados: um número grande sobre a imagem tem de acabar antes do corte seguinte; nos grandes planos, apontar a câmara a y ≈ 1,2 para a legenda não tapar a boca.
- Efeitos novos em `motor/a/`: `poof`, `shutter` (cortina metálica) e `suitcase` (mala a cair).
- Som medido (mediana / pior 10%): música 14,2 / 6,6, ambiente 22,8 / 15,2, tudo 10,6 / 2,3.
