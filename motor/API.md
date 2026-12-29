# Motor: resumo para escrever um vídeo

Chega para fazer um vídeo sem ler o código. Só se abre `chars.js`, `world.js` ou outro ficheiro com `grep`, para acrescentar uma coisa que falta aqui. Testado a 2026-12-29: a mesma história dá imagens iguais às da GORRA com esta base.

## Do princípio ao fim
```bash
bash motor/nuevo.sh ~/video 2190 [campamento]   # pasta pronta; 2190 = frames (70–75 s = 2100–2250). O 3.º nome traz um cenário antigo para antes/
cd ~/video
# escrever set.js (cenário), story.js (história), sculta/*.sculta (objetos)
bash objetos.sh fogata tienda                   # só os que se usam: cria .glb e .png de 4 vistas
python3 ../sus-world-skill/motor/baixar.py a < resposta.txt    # áudio do ElevenLabs; linhas "voice=https://..." dão o nome
python3 voice.py                                # voz.json -> a/voice2.wav, words.json, duração; mostra os silêncios
echo 2214 > NF                                  # número final de frames: é o único sítio
ROW=3 COL=6 bash par.sh folha.jpg 0 1.5 4 5 6   # stills nesses segundos, numa folha
python3 planos.py story.js post.js
(bash render.sh 4 > render.log 2>&1)            # em segundo plano; ~7 frames/s; retoma. Apagar de /tmp/fr os frames mudados
python3 mix.py 0; bash enc.sh                   # mix.wav a -14 LUFS, v1.mp4
python3 ritmo.py v1.mp4; bash hoja.sh v1.mp4 0 25 .33 h1.jpg   # e 25 50, 50 75
bash niv.sh a/m1.mp3                            # volume por segundo
```
`words.json` traz palavras de outro vídeo até se correr `voice.py`. `voz.json`: `{"W":"Tomi .32 .64|esconde .76 1.12|…","KEEP":{"4.61":1.0},"fin":64.1,"SP":1}`: W = palavra, início e fim na gravação (da transcrição); KEEP = segundo em que o silêncio começa → quanto deve durar; fin = corta o resto.

## story.js (já vem um esqueleto que funciona)
- Define `SET, KITS, GLB, LOOP, TITULO, COLW, capY(t)`, `acts(t)` e `SH`. `import` pode estar aqui.
- **Tudo depende só de `t`**, nunca de um valor guardado do frame anterior. Efeitos e `stepSet` só com `if(!DRY)`.
- Tempo: `ss(t,a,b)` 0→1 suave · `lp(a,b,k)` · `cl(x)` 0..1 · `pop(t,a,d)` salta para 1 · `back(k)` · `kf(t,[[t0,v],[t1,v]])` (números ou listas) · `sw(t,[[t0,v]…])` sem suavizar · `hop(t,a,b,p,q,h)` salto de p para q · `inR(t,a,b)` · `mzc(corA,corB,k)` cor (`'#'+….getHexString()`) · `proj(x,y,z)` ponto do ecrã.
- Personagem: `const lu=mk1('lu')`; `lu(x,y,z,escala,pose)`. A mesma figura duas vezes: `mk1('x1','x1b')`. Altura 1,6 com escala 1; Tomi .92, don Ramón 1.12, Nacho .94. Câmara do lado +z. x para a direita.
- `put(chave,x,y,z,g=>{…desenho 2D…},assinatura,{s,rz,tint,flip,gy})` para um desenho solto. `drawProp(g,'cap',x,y,t)`.
- Ambiente: `ST={sky:['d','c',k],niebla:[perto,longe,cor],luz:[x,y,z,força],…}`; `TIN` = tom das personagens; `sol:[x,y,z]` = de onde vem a luz (mais baixo = sombras mais compridas); `int`/`inn` para interiores.
  Céus e luzes em `luz.js`: `d` dia, `f` dia frio, `w` memória quente, `c` anoitecer, `n` noite, `b` madrugada, `m` revelação, `i`/`in` neutro. Novos: `LUZ.x=[sol,força,céu,chão,força]`, `CIELO.x=[cima,meio,baixo]`.
- Planos `SH`: um por linha. `{t,d,p,p2,l,l2,f}`: desliza em `d` s até `p`, e segue de `p` a `p2`, a olhar de `l` a `l2`, lente `f` (36–38). `cut:1`, `whip:1`, `cut:1,tr:'PaperTear',td:.6` mudam de lugar (`ComicPanels, ImpactFrames, BurnThrough, SplatterWipe, Shatter`). `sh:t` = abanão. Rodar mais de 60° pede `d` ≥ .6. O último plano começa em `LOOP` e é igual ao primeiro.
- Distâncias que resultam: cara grande `p` a 3,3 de z da personagem, olhar a y 1,56; corpo inteiro a 6–8; legendas a y 1610 px (`capY`).

## Pose
| Campo | Valores |
|---|---|
| `eyes` | dot, wide, huge, squint, half, shut, happy, wet, line, angry, sad, wink |
| `mouth` | smile, talk, shout, grin, gap, flat, frown, smirk, wavy, zip, cry, o, O |
| `brow` | '' normal, up, sad, angry, skew, none |
| `lx, ly` | olhar, −1..1 (direita, baixo) |
| `aL, aR` | mão `[x, y, dobra, objeto]`. Em baixo ±112,560 · à frente ±40,440 · a apontar ±190,330 · na cabeça ±122,165 ou ±104,140 · no ar ±200,120. `armBack:'L'`/`'R'` = braço atrás do corpo |
| corpo | `walk:t*12`, `lean` ±.2, `tilt`, `hx, hy` (cabeça), `bob`, `sq`, `kneel`, `sit`, `rz` (deitado: ±1.5) |
| extra | `sweat, tear, red, blush` 0..1 · `ojeras` · `ice` 0..1 · `party:'#cor'` · `bare` · `corte:y` apaga abaixo · `tint` · `fijo:1` sem balanço |
| só Tomi | `capY, capR` (boné sobe, roda) · `cap:0` tira-o · `pelo:1` cabelo por baixo · `huevo:[racha,olho]` · `trozos` · `casca` · `pata` · `bicho:{o,p,r,g}` |

**Personagens (`LOOKS`):** tomi, nacho, lu, ramon, mateo · mama, abuelo, chema (sapateiro), mar, meche, pablo, tbebe · idades: viejo, tviejo, tviejo2, nviejo, luvieja, ramonB, m20, m30, m50, r10…r70, rnino · melchor, gaspar, baltasar · figurantes x1…x5. Nova: em `story.js`, `LOOKS.nova={shirt,pants,shoe,hair,hc,…}`; `hair`: cap, afro, buns, bun, long, loose, side, flat, spiky, beanie, old, none; opções `dress, apron, glasses, stache, scarf:'#cor', hood, susp, wr, old, lash, ear, band, beret, rayas, crown, skin`.

**Objetos na mão:** aguja alto antorcha(0) balde ball bandeja(0) baston bell bolsa cable caballito cam camL cap catalejo cazo cereza cono(0) cuaderno dulce farol foto gato hoja huevo jar lapiz leche marker martillo moneda mtorta(2) mug nota paja papa perro(2) phone rey(2) salb salv sombrero sopa(0) suit tamal tape tazon tel(0) tijeras torta trapo uva vaso zana, e `caja`, `plato:n`, `zap:cor:escala`, `cera:n`. O `(0)` é vazio ou apagado. Novo: uma linha `if(k==='nome'){…}` em `drawProp` de `chars.js`, com `P(c,c=>{…});fs(c,'#cor',11);`.

## set.js
- `mk(pai,geometria,cor,x,y,z,{r,s,w:0 sem contorno,cast:false,e:brilho})`, `box(p,w,h,d,cor,x,y,z,o)`, `cyl(p,r1,r2,h,…)`, `sph(p,r,…)`, `tor(p,r,tubo,…)`, `sign(p,'TEXTO',w,h,fundo,letra,x,y,z,{border})`, `lights(p,[a],[b],n,descai,cores)`, `rnd()`, `mat(cor,brilho)`, `geo(nome,()=>…)`. **Só para chão e fundo distante.**
- `sculta(pai,'sculta/x.glb',x,y,z,{s,r})` devolve `{g, part}`; o nome vai também para `GLB`. Peça acesa: trocar `part.nome.material` por `mat(cor,.7)`.
- Efeitos: `lluvia|nieve(g)` → `(t,x,z,força,cam)`; `humo(g,{dark,light})` → `(t,x,y,z,{k,h,s,wind})`; `chispas(g)` → `(t,x,y,z,k)`; `puf(g)` → `(t−t0,x,y,z,escala)`; `rayo`. Chamar sempre, também com força 0.
- Fundos prontos: `bash kits.sh`, `bash kits.sh find car`, `KITS=['kenney-cars/taxi']`, `kit(g,id,x,y,z,{s,ry})`.
- Folha de papel ou ecrã desenhado: `CanvasTexture` num plano, com `needsUpdate=true`.

## Objetos Sculta
Regras em `sculta/BRIEF.md`. Reutilizar primeiro (`ls sculta/*.sculta`): arbolseco arco banco barril bloque cabana caja carrito carro casa cuchara cueva escuela estufa farola fogata iglu lampara libro linterna lona maniqui manota (mão gigante) maquina (de baile) mesa mostrador olla paraguas perchero pino plato portico porton puerta puesto recreativa reja rocas saco salero semaforo silla taller taza tienda trineo. Para um novo: `node_modules/.bin/sculta spec` uma vez, e um `.sculta` parecido como modelo.

## mix.py
`from sonido import *`. `put('hit',t,dB,velocidade,pan,maxd=s)`, `steps(a,b,cada,dB,pan0,pan1)`, `tone(t,f0,f1,dur,dB)`, `latido(a,b,cada0,cada1,dB)`, `zumbido(a,b,Hz,dB)`, `tick, ding, boing, bubbles`. Contínuo: `A=bucle('a/viento.mp3')*env([(t,nível)…])[:,None]`. Música: `CUES=[(ficheiro,entra,sai,fade in,fade out,dB,início no ficheiro)]`. Silêncio total: `Z=[(de,até,.02)]`. `final(CUES,A,Z,ganho da música)`. Avisa `CURTA` se a faixa acabar antes. Sons prontos: `ls a/`.
Valores habituais em dB: passos −16 a −21, pancada −6 a −9, `whoosh` −18 a −20, o som forte do nível 4 −1 a −3.

## Cuidados que já custaram tempo
- Muitos objetos em cena tornam o render lento (11 máquinas: ~2 frames por segundo). Repetir poucos.
- Uma figura escura no escuro quase não se vê: perto, com contorno claro, e ver esses stills em grande.
- Sculta: `extrude2d(pontos, z0, z1)`; com um só número a peça sobe até 1 metro. Em 2D, `absellipse` até `Math.PI*2`.
- Ver um still a meio de cada viagem: a câmara vai em linha reta.
- Quem está atrás de uma coisa alta: subir o `y` ou aproximar em `z`.
- O que está a mais de 7 unidades atrás do ponto para onde se olha fica desfocado.
- Os objetos à frente das cordas ou abas da tenda: z ≥ 1,5.
- Os blocos antigos de pergunta e frase de envio já foram tirados desta base. Não copiar `post.js` de `cenarios-extra/`.
