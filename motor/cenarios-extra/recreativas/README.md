# Salão de jogos ("Y quién BAILA detrás de ti")

Estilo B. Os vídeos novos partem de `../../base/` (ver `../../API.md`); daqui tira-se o cenário e as ideias. Um só lugar, com a câmara sempre de frente para a máquina de baile e o corredor escuro por trás: "atrás" é sempre para o fundo do ecrã. 2 passagens (noite e loop), o resto desliza.

Para usar: copiar `motor/` para uma pasta de trabalho e depois estes ficheiros por cima. Correr `npm i --ignore-scripts`, `bash objetos.sh maquina recreativa mostrador manota` e `sed 's/BUNDLE/main.b.js/' page.html > main.html`. São 2196 frames (73,2 s): `node render.mjs 820$w $w 4 0 2196`, e `-t 73.2` no `enc.sh`. Com 11 máquinas em cena o render é lento, cerca de 2 frames por segundo com 4 processos (uns 20 minutos).

- `sala.js`: `salaSet(scene)`, `stepSala(A,t,ST,cam)`, `algo(c,s,t,CW,CH)` (a coisa fina e escura de olhos amarelos, em 2D) e `PY`, a altura do tapete.
  `ST`: `on` (0..1, todos os néones), `cart` (só o letreiro), `paso` e `pk` (que seta do tapete acende e quanto), `holo` (seta ou placar a flutuar) com `hp` [x,y,z,escala], `mano` [x,y,z,escala,rotação,tremor,achatar], `huellas` (cor das pegadas), `suelto` (cabo tirado), `conf` (confetti, segundos), `puf`, `puf2` (pó sem dourado), `luz`, `fk`, `fc`, `niebla`.
- `story.js`: `baile(t)` dá passo, braços e inclinação a 120 batidas por minuto, só a partir de `t`. O Tomi e a coisa usam a mesma função, por isso dançam igual. `salto(t)` é o salto de todos no fim.
- Em `motor/chars.js`: objeto de mão `cable` (ficha com o fio).
- Sons em `motor/a/`: `chilla`, `apagon`, `risas`, `pisada`, `record`, `arcade`.
- `mix.py`: correr com `python3 mix.py 8`. Silêncio total de 50,3 a 51,3 s, antes da pisadela.

## O que faz medo aqui, sem sangue
- A coisa só copia a dança, cada vez mais perto. Quando a música acaba e ela continua, só se ouvem os passos.
- A mão chega devagar atrás dos pés dele enquanto toda a gente olha para os olhos amarelos.
- Pistas nunca apontadas: o letreiro PISA FUERTE em quase todos os planos, o guincho de que todos se riem, uma sombra a fugir quando ele cai aos 12 s.

## Cuidados
- `absellipse` com o ângulo final 6.3 desenha quase nada: usar `Math.PI*2`.
- Muitas pegadas juntas parecem manchas: sete, espaçadas, leem-se como sapatos.
- Na Sculta, `extrude2d(pontos, z0, z1)`: com um só número a peça sobe até 1 metro.
- Nas arcadas, o que está atrás do arco escurece com o nevoeiro: em planos a mais de 9 de distância, afastar `niebla` ou as caras ficam cinzentas.
- Quem está ao lado do tapete fica cortado nos planos fechados: `publico(t,modo,k)` leva-os para fora com `k`.
- Às escuras, a coisa só se vê se estiver perto (z acima de -3,9), com contorno claro e nevoeiro a começar em 6,5. Na primeira versão quase não se via quando a voz diz "BAILANDO". Ver sempre as imagens escuras em tamanho grande antes do render.

## Pedidos de música (ElevenLabs, `eleven_music_v2_5`)
Dança escura a 120 bpm em ré menor (30 s), suspeita com violoncelo e piano, ameaça a 120 bpm, a mesma dança em fá maior para o fim e noite calma. Todas "constant steady volume, continuous, no vocals".
