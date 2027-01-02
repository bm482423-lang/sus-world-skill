# Motor da quinta assustadora

Animais 3D com pelo, escritos em C++, sem GPU e sem ficheiros de modelos. O pelo, os olhos, a luz e a impressão vêm do estilo 518 de github.com/petergpt/cpp-3d-styles (MIT; `LICENSE.cpp-3d-styles` fica sempre junto). Feito a 2026-12-30.

## Usar
```bash
cp -r motor-granja ~/video && cd ~/video && cp ejemplos/siete-ovejas.hpp historia.hpp   # e reescrever historia.hpp
bash c.sh                                   # compila; só mostra erros
bash s.sh folha.png 6 15 80 135 190         # folha de stills: colunas, depois os frames (30 fps)
RES="1080 1920 2" bash s.sh g.png 1 80      # um still no tamanho final
nohup bash render.sh 450 > r.log 2>&1 &     # f/00000.jpg...; retoma o que faltar; apagar de f/ os frames mudados
ffmpeg -framerate 30 -i f/%05d.jpg -i mix.wav -vf ass=sub.ass -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest v.mp4
```
Render: menos de 1 frame por segundo com 4 núcleos em 1080x1920.

## Ficheiros
- `historia.hpp`: `Escena::frame(S,t)`. Tudo depende só de `t`. É o único ficheiro a escrever por vídeo, com animais novos em `animales.hpp`.
- `animales.hpp`: `Vaca` (Lucera), `Gallina` (Pita), `Oveja` (pescoço que cresce).
- `granja.hpp`: céu, celeiro, cerca, carvalho, erva, nevoeiro e os ambientes `TARDE` e `NOCHE`. `M=mix(TARDE,NOCHE,k)` escurece aos poucos (R15).
- Mais em `animales.hpp`: `Bicho` (a coisa que vai sentada nas costas; `m0, m1` = onde se agarra, `ojo[2]` = posição dos olhos) e `Espanta` (espantalho; `h` levanta-lhe o ombro).
- `granja.pared(S)` e o ambiente `PARED`: parede do celeiro de perto com luz baixa, para teatro de sombras. `S.sombra=true` antes de desenhar = só existe na sombra. `Granja::enPared(p)` diz onde a sombra de `p` cai na parede. `granja.paca` = fardo de palha. `DIA` = manhã.
- `alto.hpp` (incluir em `historia.hpp`): `Alto`, a coisa do telhado (em cócoras; `sube` 0..1 estica o pescoço, `mano` acena, `smile` mostra dentes), e `manoBaja`, a mão de dedos compridos que desce de cima do ecrã. Sombras sobre a Lucera não se veem (o pelo é preto): usar o objeto a sério.
- `luz.hpp` (incluir em `historia.hpp`): `bola` e `halo` (luz redonda que brilha), `campana` e `collar` (chocalho e coleira), `heno` (monte de feno) e `Boca`, a boca do tamanho do campo (`ab` 0..1 abre, `ojos`, `tallo` = fio com a luz; `fuera()` e `lab()` dão pontos colados à pele, para nada flutuar).
- `FOCO` (`criatura.hpp`): luz local na posição da bola, que ilumina pelo, erva e chão. `VIENTO` mexe o pelo e a erva. `HAYLUNA=false` tira a lua, para não haver duas luzes no céu. `g.arbol=false` tira o carvalho.
- `Vaca(V cor)`: vaca de outra cor (a mãe da Lucera é castanha, com coleira vermelha). `scale` já funciona na vaca; `Cu` é o osso do pescoço para a coleira.
- `granja.barn` e `granja.giro`: mudar o sítio e a rotação do celeiro por cena; `granja.luz=false` apaga a janela. A lua está na direção (.12,.36,-1): câmara = ponto − 15·essa direção põe-na atrás do que se quer.
- `ejemplos/techo-voz.py`: encurta e abre pausas da voz e tira frases, a partir do `scribe.json` (transcrição do ElevenLabs). `baixar-todos.py`: baixa tudo de uma resposta do ElevenLabs guardada em ficheiro (pedir o estado de todas as sessões de uma vez).
- `sub.py`: legendas a partir de `words.json` ([palavra, início, fim]).
- `criatura.hpp`: bolas → malha → ossos → pelo; `eye`, `tube`, `tubeFur`.

## Pose
`pos, yaw` (0 = virado para a câmara, PI/2 = para a direita) · `go` 0..1 e `walk` em passos (a vaca avança `.66/.64` por passo: assim os pés não escorregam) · `ny, np` pescoço · `hy, hp, hr` cabeça · `look` ponto para onde olha · `open` pálpebras (0 fechado, 1 normal, 1.35 susto) · `brow` + preocupado · `mouth` 0..1 · `smile` (negativo = grito) · `earL, earR` · `glow` olhos acesos · `cuello` metros a mais (ovelha) · `hombro` 0..1 levanta um ombro · `ala` asas (galinha) · `roll` inclinar o corpo · `scale` (ovelha; pequena = .7).

**Sinais (vistos a 2027-01-01):** `np` negativo baixa o pescoço da vaca e da galinha, positivo levanta; na ovelha `np` positivo leva-o para a frente. `hp` negativo baixa a cabeça da vaca e da ovelha; na galinha não faz nada.

## Animal novo
Copiar `Gallina`, o mais curto. `ball(centro,raios,osso,k)` e `{a,b,ra,rb,osso,k}` (cápsula); `k` = quão mole é a junção. `build(blobs, célula, cor(p,n), pelo(p,n), nº de pelos)`. A forma estranha sai de uma medida exagerada: pernas, pescoço, olhos.

## Cuidados
- Duas passagens: `draw(...,0)` malha, `S.resolve`, depois `draw(...,1)` pelo. O que se desenha com `S.hair` antes do `resolve` apaga-se (por isso `pestanas(S)` vem no fim).
- Vários animais iguais: um objeto por cópia (`Oveja ov[7]`), e `eyes.clear()` em cada frame.
- Cabeça muito virada mais olhar de lado = olho todo branco. Virar pouco a cabeça e deixar os olhos fazerem o resto.
- Pelo por cima dos olhos: a função do pelo devolve comprimento 0 à volta deles.
- Ritmo (Bruno, 2026-12-30: o primeiro teste estava "mt lenta"): algo novo a cada 2-4 s, corte ou movimento de câmara, nunca um plano parado sem nada a acontecer. Exemplos: `ejemplos/hombro.hpp`, `ejemplos/techo.hpp`, `ejemplos/luz-historia.hpp`.
- Letra das legendas: Lilita One em `~/.fonts` (npm `@fontsource/lilita-one`, woff2 para ttf com fonttools).
- Antes do render de 45 min: folha com um frame a cada 12 em `225 400 1` (45 s) para ver a história inteira.
- Para voltar a gerar só uma parte: apagar esses frames de `f/` e correr `render.sh` outra vez.
- Olhos fechados da Lucera: a pálpebra preta parecia um olho preto aberto; por isso fica castanho-clara quando `open` < .15 (`animales.hpp`).
- MP4 tem de ficar abaixo de 100 MB (GitHub): 73 s a `-crf 17` deu 112 MB, a `-crf 19 -preset fast` deu 73 MB.
- Repositório de media clonado sem ficheiros (`--no-checkout --filter=blob:none`): `git commit` fica preso a baixar tudo. Usar `git read-tree HEAD`, `hash-object -w`, `update-index --cacheinfo`, `write-tree --missing-ok`, `commit-tree`, `update-ref` e `push`.
- Uma bola branca no céu parece a lua: tem de ser mais pequena, com a borda laranja e um halo quente (2027-01-02).
- As horas dos sons (`toque(t)` em `luz-historia.hpp`) têm de ser iguais às da mistura, para o chocalho mexer quando toca.
