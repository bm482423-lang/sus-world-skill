# Parque com neve, iglu e parede de gelo por dentro ("Y quién sale llorando de este IGLÚ")

**O Bruno recusou este vídeo e ele não saiu.** O ponto de partida é agora o `carro/`; daqui servem só o cenário e os objetos. Primeiro vídeo com as regras R13 e R14: o Tomi sai a chorar logo no primeiro frame e, aos 8 segundos, a mão dele começa a desenhar sozinha. Ritmo calmo (4 passagens), dois sítios, três personagens.

Para usar: copiar `motor/` para uma pasta de trabalho e depois estes ficheiros por cima. Correr `npm i --ignore-scripts` e `bash objetos.sh`. São 2247 frames (74,9 s): mudar `b=` em `render.mjs` e `-t` em `enc.sh`. Criar a página com `sed 's/BUNDLE/main.b.js/' page.html > main.html`.

- `iglu.js`: `igluSet(scene)` e `stepIglu(A,t,ST)`. O parque fica em x=0 (`MX`, `MZ` é a parede de neve onde ele desenha, `CAJA` o lugar de cada desenho) e o interior em x=`TX`.
  `ST`: `ta` (1 = dentro), `niebla` (`[perto, longe, cor]`), `piz` (quanto já está desenhado, `{lu, solo}` 0..1), `ray` (número de dias riscados no gelo), `dib` (desenhos à vista, 0..4), `cerrado` (a saída desapareceu), `foco` (lanterna, `{a, b, k, an}`: de onde, para onde, força, abertura), `mn` (luz mínima das marcas), `pt` (luz geral `[x,y,z,força]`), `tapon` (bloco que tapa a entrada), `rot` (segundos desde que o bloco rebentou).
- **Marcas que só se veem com a lanterna:** o desenho está sempre na parede, mas o material só o mostra dentro do cone de luz (`A.ver`). Serve para qualquer descoberta às escuras.
- `dibujos.js`: desenho a lápis de cera. `cera` faz o retrato perfeito a partir da própria personagem, `palitos` os bonecos mal feitos, `solo` o Tomi sozinho junto às riscas, `raya5` grupos de cinco dias. `revela` mostra o desenho aos ziguezagues e `punta` diz onde está a ponta do lápis, para a mão ir atrás.
- `chars.js`: objetos na mão `cera:comprimento:ângulo` (lápis, que vai ficando mais curto) e `lint:ângulo` (lanterna).
- Objetos em `motor/sculta/`: `iglu`, `murol`, `cueva` (o interior, aberto à frente), `cuevat` (a mesma parede sem a saída), `bloquen`. Usa ainda `farola`, `cabana` e `trineo`.
- Sons novos em `motor/a/`: `cueva` (vento grave lá dentro), `crayon`, `canta_mal`, `opera1`.

## Cuidados
- **A mão tem de seguir o desenho.** O tecido 2D da personagem corta a mão a mais de 320 px do centro. Num desenho largo, o Tomi anda com a mão; o braço não estica.
- **O desenho cresce da direita para a esquerda**, para o corpo do Tomi não o tapar.
- **A assinatura só se acende quando se diz "Los hizo ÉL".** Antes disso, a lanterna passa ao lado: senão o final fica dado.
- **Sculta:** uma macro ocupa uma só linha, `def f(a) = expr`, e não existe `radians()` (multiplicar por 0.0174533).

## Som medido
Voz acima da música: 32,3 dB em média, 20,9 dB no pior momento. Voz acima do ambiente: 28,1 e 19,0. Voz acima de tudo: 23,4 e 12,1. O fundo só passa a voz de propósito, quando o don Ramón canta (segundos 23, 72 e 73).
O mp4 tem -14,1 LUFS e pico de -2,3 dBFS. Ninguém o ouviu antes de ser agendado: só foi medido.
