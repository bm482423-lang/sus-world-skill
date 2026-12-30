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
- `sub.py`: legendas a partir de `words.json` ([palavra, início, fim]).
- `criatura.hpp`: bolas → malha → ossos → pelo; `eye`, `tube`, `tubeFur`.

## Pose
`pos, yaw` (0 = virado para a câmara, PI/2 = para a direita) · `go` 0..1 e `walk` em passos (a vaca avança `.66/.64` por passo: assim os pés não escorregam) · `ny, np` pescoço · `hy, hp, hr` cabeça · `look` ponto para onde olha · `open` pálpebras (0 fechado, 1 normal, 1.35 susto) · `brow` + preocupado · `mouth` 0..1 · `smile` (negativo = grito) · `earL, earR` · `glow` olhos acesos · `cuello` metros a mais (ovelha) · `hombro` 0..1 levanta um ombro · `ala` asas (galinha) · `roll` inclinar o corpo · `scale` (ovelha; pequena = .7).

## Animal novo
Copiar `Gallina`, o mais curto. `ball(centro,raios,osso,k)` e `{a,b,ra,rb,osso,k}` (cápsula); `k` = quão mole é a junção. `build(blobs, célula, cor(p,n), pelo(p,n), nº de pelos)`. A forma estranha sai de uma medida exagerada: pernas, pescoço, olhos.

## Cuidados
- Duas passagens: `draw(...,0)` malha, `S.resolve`, depois `draw(...,1)` pelo. O que se desenha com `S.hair` antes do `resolve` apaga-se (por isso `pestanas(S)` vem no fim).
- Vários animais iguais: um objeto por cópia (`Oveja ov[7]`), e `eyes.clear()` em cada frame.
- Cabeça muito virada mais olhar de lado = olho todo branco. Virar pouco a cabeça e deixar os olhos fazerem o resto.
- Pelo por cima dos olhos: a função do pelo devolve comprimento 0 à volta deles.
- Ritmo (Bruno, 2026-12-30: o primeiro teste estava "mt lenta"): algo novo a cada 2-4 s, corte ou movimento de câmara, nunca um plano parado sem nada a acontecer. Exemplo: `ejemplos/hombro.hpp`.
- Antes do render de 45 min: folha com um frame a cada 24 em `RES="270 480 1"` (cerca de 2 min) para ver a história inteira.
- Para voltar a gerar só uma parte: apagar esses frames de `f/` e correr `render.sh` outra vez.
