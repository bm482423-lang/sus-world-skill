# Acampamento na neve ("Y quién NACIÓ debajo de tu gorra")

Estilo C, o primeiro feito com este estilo de propósito. **É o ponto de partida para os vídeos novos** (motor mais recente, música criada cena a cena). Um só lugar, com a câmara a deslizar da direita para a esquerda: rochas, bloco de gelo, fogueira e tenda. 3 passagens, o resto desliza.

Para usar: copiar `motor/` para uma pasta de trabalho e depois estes ficheiros por cima. Correr `npm i --ignore-scripts`, `bash objetos.sh` e `sed 's/BUNDLE/main.b.js/' page.html > main.html`. São 2214 frames (73,8 s): `node render.mjs 820$w $w 4 0 2214`, e `-t 73.8` no `enc.sh`.

- `campo.js`: `campoSet(scene)` e `stepCampo(A,t,ST,cam)`. Posições em x: `ROCA` 5.3, `HIELO` 1.9, `FUEGO` -.9, `TIENDA` -4.2.
  `ST`: `fuego` (0..1), `humo`, `puf`, `egg` (ovo no gelo), `lona` (tenda acesa), `sombra` (sombra redonda na porta), `puerta` (0 fechada, 1 aberta), `hue` (quantas pegadas de três dedos), `est` (estrelas), `luz`, `niebla`, `colb` (cor da névoa).
- Em `post.js`, as luzes `LUZ` e os céus `CIELO` têm sete ambientes: dia, dia mais frio, memória quente, anoitecer, noite, madrugada cor-de-rosa e revelação. `ST.sky=[a,b,k]` passa de um para o outro devagar.
- Em `motor/chars.js`: `pelo` (cabelo do Tomi debaixo do boné), `huevo:[racha,olho]` na cabeça, `trozos` (cascas no cabelo), `casca` (casca no nariz), `pata` (garras a sair do boné), `bicho:{o,p,r,g}` (o boné que é um bicho: olhos, bico, respirar, garras; tudo a 0 é igual ao boné) e os objetos de mão `huevo` e `farol`.
- `gorraSuelta` no `story.js`: o boné solto na neve.
- Objetos em `motor/sculta/`: `tienda`, `saco`, `fogata`, `bloque`, `pino`. Sons em `motor/a/`: `cascara`, `chillido`, `apagafuego`, `patitas`.
- `mix.py`: música por cena na tabela `CUES`. As músicas não estão aqui; os pedidos usados estão em baixo.

## O que faz medo aqui, sem sangue
- O que nasceu nunca se mostra inteiro: um olho na racha, garras debaixo do boné, pegadas.
- A falsa pista é a tenda acesa com uma sombra enorme, que é só o cabelo do Nacho.
- Antes da revelação há cerca de 1,2 s quase sem som: os olhos do Tomi sobem, os do boné abrem-se, e só depois vem o bico com o grito.
- A pista é honesta: quando o Tomi cai, vê-se o boné voar para a esquerda e outra coisa verde no chão, ao lado da mão dele. Ninguém aponta para ela.

## Cuidados
- As abas da tenda chegam a z 0,9: quem está à porta tem de ficar em z 1,5 ou mais, senão a corda passa-lhe à frente.
- As rochas têm 1,5 de altura e tapam a cara: o Tomi ficou 0,66 mais alto atrás delas.
- Uma personagem caída usa `rz`; o braço que chega ao chão é o esquerdo (`aL`).
- A frase da revelação precisa de fundo quase vazio: a música só entra depois de "no era su GORRA".

## Pedidos de música (ElevenLabs, `eleven_music_v2_5`, 16 a 24 s cada)
Todos em ré menor, com piano de feltro e violoncelo, "Constant steady volume, continuous, no fade, no vocals": suspeita (trémulo baixo, duas notas de piano), ternura (vai para fá maior), ameaça (contrabaixo e pulso), corrida (150 bpm), noite (muito lento) e bicho (violoncelo que rosna). A da noite veio cerca de 10 dB mais baixa e as da ameaça e da corrida acabam sozinhas 3 a 4 s antes do fim.
