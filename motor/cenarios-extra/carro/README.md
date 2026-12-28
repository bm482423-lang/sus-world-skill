# Praça com o carro do prémio ("Y quién no suelta su CARRO nuevo")

Estilo A, a substituir o IGLÚ que o Bruno recusou. **É o ponto de partida para os vídeos novos** (motor mais recente, sem pergunta final). Um só lugar em três momentos (manhã, noite, manhã): 2 passagens, o resto desliza.

Para usar: copiar `motor/` para uma pasta de trabalho e depois estes ficheiros por cima. Correr `npm i --ignore-scripts`, `bash objetos.sh` e `sed 's/BUNDLE/main.b.js/' page.html > main.html` (sem isto o `par.sh` dá `ERR_HTTP_RESPONSE_CODE_FAILURE`). São 2216 frames (73,9 s): `node render.mjs 820$w $w 4 0 2216`, e `-t` no `enc.sh`.

- `carro.js`: `carroSet(scene)` e `stepCarro(A,t,ST,cam)`. A traseira do carro está em z=0, virada para a câmara. `TAPA` é a dobradiça da mala.
  `ST`: `ab` (mala aberta 0..1), `gol` (abanão das pancadas, -1..1), `frio` (luz e bafo frio da mala), `mano` (a mão em grande), `luz`, `niebla`, `noche`, `oscuro`.
- `toca(ponto, x,y,z,s)` no `story.js`: a mão da personagem fica em cima de um ponto do cenário visto da câmara. `hombre(t,pose,x,y,z,m)` põe-lhe sempre a mão na mala; `m` 0 solta-a.
- Em `motor/chars.js`: `pablo` (faixa GANADOR, olheiras), `ojeras`, objeto `vaso`, `manoCarro` (mão com dedos que se levantam um a um) e a cópia: `ojo` (olhos de gato que brilham, 0..1), `osc` (corpo às escuras), `corte` (apaga o desenho abaixo dessa linha, para caber dentro da mala).
- Objetos em `motor/sculta/`: `carro`, `carrot` (tampa), `mono` (laço), `portico` (arco), `silla`.
- Sons novos em `motor/a/`: `golpes`, `portazo`, `maletero`. O `golpes` tem três pancadas muito separadas: o `mix2.py` corta uma e repete-a (`nudo`). A voz de dentro da mala é a do Roberto mais aguda e abafada, feita no `mix2.py`.

## O que faz medo aqui, sem sangue
- As pancadas vêm de dentro, com a música calada.
- Na mala aberta veem-se primeiro só dois olhos. A cara acende-se quando a voz a diz, e depois quase 1,5 s sem som.
- A pista é honesta: o homem pede sempre silêncio, desde o segundo 6.

## Cuidados
- **Mão na mala:** apontá-la a um ponto ao lado da cabeça. À frente ou atrás da cara não se vê, e era isso que a história precisava de mostrar.
- **Sentar uma personagem no chão:** `kneel:1` e y -.37. O `sit` quase não a baixa.
- **Três pessoas em 9:16:** só cabem com a câmara a 8,5 ou mais.
- O `puf` tapava a tampa a fechar: ficou só o abanão e o som.
- **Cópia dentro da mala:** se crescer ou subir muito, a cabeça atravessa a tampa. Ficou com escala até 1,04 e desce antes de a tampa fechar; o `corte` acompanha a altura dela.

## Som medido
Voz acima da música 27,5 dB (pior 10%: 14,2), do ambiente 31,8 (22,6), de tudo 22,2 (13,0). -14 LUFS. Só foi medido, ninguém o ouviu antes de agendar.
