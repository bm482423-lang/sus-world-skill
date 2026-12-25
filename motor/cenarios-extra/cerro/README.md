# Dunas, aldeia, quartos e cerro com a estrela ("Y quién APAGÓ la estrella de los Reyes Magos")

Para usar: copiar `motor/` para uma pasta de trabalho e depois estes ficheiros por cima. O número de frames é 1941: mudar em `build.py` (NF), `render.mjs` e `mix2.py` (D), e a duração (64.7) em `enc.sh`. Criar a página com `sed 's/BUNDLE/main.b.js/' page.html > main.html`.

- `cerro.js`: `cerroSet(scene)` e `stepCerro(PL,t,S)`. Zonas: dunas com o cerro ao longe (x=0), aldeia (x de 17 a 32), quartos do Tomi (x=60), do don Ramón (x=180) e da Lu (x=240), topo do cerro com estrela de lata e manivela (x=120) e o vale por baixo. `S`: `star` (brilho, 0 a 1,6), `shake` (tremer), `ang` (ângulo da manivela), `cloud` (x da nuvem atrás da estrela), `hill` (0 esconde o cerro ao longe), `tin` (mostra a estrela de lata ao longe), `halo`, `day`, `nostar`, `sign`, `bT`/`bR`/`bL` (alguém na cama do Tomi, Ramón ou Lu).
- `chars.js` (em `motor/`): `melchor`, `gaspar`, `baltasar` (usar `beard:1`), `rnino` (don Ramón em criança), `kneel` (de joelhos), objeto de mão `catalejo`, e as funções `camello`, `caballito` e `regalo`.
- `story.js`: `crank(x,escala,ângulo)` põe a mão na manivela; `kings()` anda com os três camelos; `RM` repete um trecho anterior.
- Efeitos novos em `motor/a/`: `manivela`, `camello`, `estrella_on`, `estrella_off`, `viento` (ambiente).
- Som medido (mediana / pior 10%): música 13,8 / 5,1, ambiente 25,2 / 14,8, tudo 10,9 / 3,6.

## Cuidados
- Na câmara, `hold` é um tempo absoluto do vídeo, não uma duração.
- De joelhos, o corpo desce 0,31 (`y:-.31`) e a manivela tem de receber o mesmo valor em `crank(...,.31)`.
- Na música, partir de `*.95*.82`: com `1.35` a voz ficou só 9,5 dB acima.
