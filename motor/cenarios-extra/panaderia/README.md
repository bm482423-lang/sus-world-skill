# Padaria com a mesa da rosca ("Y quién DESAPARECE al partir la rosca de Reyes")

Para usar: copiar `motor/` para uma pasta de trabalho e depois estes ficheiros por cima. O número de frames é 1944: mudar em `build.py` (NF), `render.mjs` e `mix2.py` (D), e a duração (64.8) em `enc.sh`. Criar a página com `sed 's/BUNDLE/main.b.js/' page.html > main.html`.

- `panaderia.js`: `panSet(scene)` e `stepPan(A,t,S)`. Fachada da padaria, mesa na rua com quatro cadeiras (`SEATS`), rosca de 20 pedaços com 6 cerejas, e "o outro lado" (a mesma rua a azul, com riscos de giz a contar os dias). `S`: `gh` (outro lado), `mesa` (0 esconde a mesa), `bites` (`[[pedaço, t0]]`), `ch` (t0 de cada cereja), `to` (boca de quem come), `conf` (confetes).
- `chars.js` (em `motor/`): opção `van` (0 a 1, desfaz a personagem em pontos dos pés para cima; o `build.py` daqui liga-a), `esfuma`, `silueta` (contorno tracejado de quem está lá e não se vê), `rey` (o bonequinho) e os objetos de mão `rey`, `rey2`, `cereza`, `tamal`, `bolsa`, `moneda`.
- Efeitos novos em `motor/a/`: `esfuma` (desaparecer), `muerde` (dentada), `otromundo` (passar para o outro lado).
- Som medido (mediana / pior 10%): música 16,4 / 6,9, ambiente 25,3 / 18,3, tudo 13,1 / 5,3.

## Cuidados
- A rosca tapa as caras se for grande: escala 0,62, à frente, e personagens 0,2 mais acima.
- Na capa, `van` até 0,30: acima disso apaga a cara.
- Num plano com as quatro cadeiras, afastar a câmara: as duas das pontas ficam cortadas.
- Voz: 79,6 s gravados deram 64,5 s com aceleração de 1,185 e pausas cortadas, sem tirar frases.
