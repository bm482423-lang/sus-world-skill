# Rua à noite com neve e cozinha do Tomi ("Y si un monstruo probara tu SOPA")

Primeiro vídeo feito com o guia novo (`guia/`) e os quatro pontos do Bruno. **Partir deste nos próximos vídeos:** ritmo calmo, câmara que desliza, só dois sítios, final com a ponte do loop. A pergunta e a frase de envio que estão no `post.js` já não se usam: tirar (Bruno, 2026-12-27).

Para usar: copiar `motor/` para uma pasta de trabalho e depois estes ficheiros por cima. Correr `npm i --ignore-scripts`, `bash kits.sh` e `bash objetos.sh`. São 2238 frames (74,6 s): mudar em `render.mjs` e em `enc.sh`. Criar a página com `sed 's/BUNDLE/main.b.js/' page.html > main.html`.

- `sopa.js`: `sopaSet(scene)` e `stepSopa(A,t,ST,cam)`. Rua com a casa aberta do Tomi (x=0) e as casas do Nacho (`NX`), de um vizinho (`MX`) e do don Ramón (`RX`). A cozinha é a mesma casa, vista por dentro. `PT` são as tigelas à porta, `MESA` e `OLLA` a mesa e a panela.
  `ST`: `sky` (`[de, para, 0..1]` com `a` fim da tarde, `n` noite, `m` manhã, `i` e `in` interior), `int`/`inn`/`luz` (luz de dentro), `nev` (neve), `door` (porta 0..1), `fondo` (0 tira a parede do fundo), `bowls` (`{nome:{p,full,rx,rz,s}}`), `pata` (`{p,a,dark,up,s}`: braço em `p` a apontar para `a`), `sal`, `cu` (saleiro e colher), `vap` (vapor), `gr` (sal a cair), `notas` (bilhetes nas portas), `charco` (sopa entornada).
- `monstruo.js`: `drawMonst(c,s,t)`, monstro 2D. `sil` 1 é só silhueta com olhos acesos (`glow`), 0 mostra-o de cor inteira; `eyes`, `mouth`, `brow`, `lx`/`ly` (para onde olha), `bob`.
- `post.js`: luzes de cada hora, título, painéis, pergunta e frase de envio com letras grandes (já não se usam), legendas em `capY=1610`.
- `mix2.py`: música que segue a história, nivelada antes; um segundo de silêncio total antes da revelação; volume final com um ganho fixo.
- Objetos em `motor/sculta/`: `casat` (casa aberta com porta), `vecina`, `fondoc` (parede da cozinha), `estufa`, `olla`, `mesa`, `plato` (tigela, cheia ou vazia), `cuchara`, `salero`, `pata` (braço do monstro), `farola`.
- `chars.js`: objetos na mão `sopa`, `sopa0` (vazia), `cazo` (concha), `salv` (saleiro vazio), `salb`, `zana`, `papa`, `dulce`, `nota`.
- Efeitos novos em `motor/a/`: `toctoc`, `toc` (uma pancada), `pasosm` (passos pesados), `paso` (um passo), `cuchara`, `sorbo`.
- Som medido (mediana / pior 10%): música 19,6 / 8,7, ambiente 32,0 / 22,2, tudo 16,9 / 7,9.

- Ritmo medido no mp4: 6 mudanças bruscas (máximo 12), variação do volume 4,1 LU, −14,1 LUFS.

## Cuidados
- **Texto do ecrã:** a linha de cima fica abaixo do logótipo (`y` 372 ou mais), e a palavra grande desenha-se primeiro, para não cortar o "p" da linha acima.
- **Pico de som:** a mistura estava bem, mas o mp4 passava de 0 dB. Medir o pico no mp4, não só no `mix.wav`. O `enc.sh` já tem um limitador.
- **Silêncio que não é silêncio:** o `loudnorm` normal sobe o som nas partes baixas e estraga as pausas. Aqui o volume final sobe todo por igual. Manter assim quando a história precisa de silêncio.
- O monstro pisca: o frame 0 tem de o apanhar de olhos abertos, porque é a capa.
- O saleiro não pode aparecer no frame 0 nem nos planos abertos da cozinha antes da revelação.
- `ffmpeg` dentro de um ciclo precisa de `-nostdin`, e os tempos levam zero à esquerda (`0.56`).
- Falta uma letra: os bilhetes usam `@fontsource/permanent-marker`, que já está em `package.json`.
