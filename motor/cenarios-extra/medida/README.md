# Rua com nevoeiro e oficina do alfaiate à noite ("Y quién te MIDE cada mañana")

Pedido do Bruno: mais assustador do que os outros. **É o ponto de partida para vídeos assustadores.** Ritmo calmo (5 passagens, o resto desliza), dois sítios, três personagens.

Para usar: copiar `motor/` para uma pasta de trabalho e depois estes ficheiros por cima. Correr `npm i --ignore-scripts` e `bash objetos.sh`. São 2249 frames (75 s): mudar `b=` em `render.mjs` e `-t` em `enc.sh`. Criar a página com `sed 's/BUNDLE/main.b.js/' page.html > main.html`.

- `medida.js`: `medidaSet(scene)` e `stepMedida(A,t,ST,cam)`. Rua do Tomi em x=0 (`PU` é o degrau da porta, `BX` o barril) e oficina em x=`TX` (`FILA` são os três manequins, `MES` a mesa).
  `ST`: `niebla` (`[perto, longe, cor, bancos 0..1]`; os contornos também se apagam no nevoeiro), `ta` (1 = oficina), `oscuro` (janelas apagadas), `door` (porta 0..1), `luz` (`[x,y,z,força]`), `cin` (fita), `lib` e `ab` (caderno fechado e aberto), `puf`.
- **Fita métrica** (`cinta`): faixa 3D de `a` (baixo) até `b` (mão), sempre virada para a câmara; `w` largura, `c` curva, `fin` a ponta com metal.
- `medidor.js`: `drawMan(c,s,t)`, homem 2D muito alto. `hx`/`hy` dobram-lhe as costas, `sil` 1 é só sombra com olhos acesos, `aL`/`aR` `[x, y, ângulo dos dedos]`, `libro`, `hat:0` tira o chapéu. `sombreroAlto` é o chapéu sozinho.
- Objetos em `motor/sculta/`: `barril`, `maniqui`, `taller` (sala aberta à frente), `mesat`, `libro`, `libroab`, `perchero`, `lampara`.
- `chars.js`: objeto na mão `cuaderno`. `world.js`: `NIEBLA`, o nevoeiro dos contornos (desligado se o cenário não o pedir).
- Sons novos em `motor/a/`: `cinta`, `susto`, `encoge`. O `mix2.py` tem ainda `latido` (coração a acelerar) e `zumbido` (nota grave que cresce).

## O que faz medo aqui, sem sangue
- Quem vê sabe antes do Tomi: o homem sai do nevoeiro atrás dele, com passos cada vez mais fortes, enquanto o Tomi olha para o outro lado.
- Ele é só sombra e olhos até ao "Cuatro". A cara aparece uma vez, perto e devagar.
- A música cala-se antes de cada susto. Só há um som de susto em todo o vídeo.
- Ele está sempre dobrado: não cabe na porta nem debaixo das vigas.

## Cuidados
- **Caixinha de música tapa a voz:** a melodia vive na mesma faixa das palavras. Foi preciso baixar 9 dB à volta dos 2200 Hz e descer 12 dB quando há voz.
- **Palavras esticadas:** a transcrição estica a palavra até ao fim da pausa. O `voice.py` corta-a onde começa o silêncio; sem isso, a legenda "tres…" ficava no ecrã durante a pausa.
- O homem não pode tapar nem ser visto na porta antes de "ABAJO".
- **Passagens entre sítios:** cada `tr` leva `cut:1`. Sem isso a câmara desliza de um cenário para o outro e mostra um quadro vazio.
- **Nevoeiro perto do chão:** os bancos de nevoeiro (4.º valor de `ST.niebla`) cortam o chão e a porta com riscos. Num plano fechado da porta, põe esse valor a 0.
- **Legenda e personagem pequena:** uma personagem minúscula cai na zona da legenda. O `capY` do `post.js` sobe a legenda nesse momento.

## Som medido
Voz acima da música: 19,8 dB em média, 4,7 dB no pior momento. Voz acima do ambiente: 29,4 e 18,0. Voz acima de tudo: 16,6 e 4,0. O mp4 tem -14,2 LUFS e pico de -2,2 dBFS.
