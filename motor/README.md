# Motor dos vídeos

**Para fazer um vídeo chega o [API.md](API.md)**, com a base pronta (`base/`, criada por `nuevo.sh`). Este README explica a versão antiga (`story.js`, `post.js`, `mix2.py` desta pasta) e as escolhas do Bruno; serve de consulta.

three.js no Chrome sem janela, sem GPU. A versão que está aqui desenha "Y quién está detrás del ESPEJO" (1688 frames, 56,27 s): copiar a pasta e mudar a história.

## Comandos (dentro da pasta copiada)
```bash
npm i --ignore-scripts
bash kits.sh                               # modelos prontos para o fundo -> kits/ (~60 MB, segundos)
bash objetos.sh                            # sculta/*.sculta -> .glb e uma imagem .png de cada um
sed 's/BUNDLE/main.b.js/' page.html > main.html
bash sheet.sh folha.jpg 0 5.2 33 56.2      # monta e faz uma folha de stills nesses segundos
for w in 0 1 2 3; do node render.mjs 820$w $w 4 & done; wait   # ~16 min com luz e movimento (~5 sem); em segundo plano; retoma se parar
python3 voice.py                           # corta a voz e escreve words.json
python3 mix2.py                            # mistura para mix.wav a -14 LUFS
bash enc.sh                                # v1.mp4
```
Precisa de `google-chrome`, `ffmpeg`, Node e Python com numpy. Os frames vão para `/tmp/fr`: apagar os que mudarem antes de voltar a renderizar.

## Ficheiros
| Ficheiro | O que é | Muda em cada vídeo? |
|---|---|---|
| `story.js` | O que cada personagem faz e a lista de planos `SH` | Sim |
| `post.js` | Legendas, título, pergunta, flashes, loop | Textos, cores e tempos |
| `mirror.js` | Cenário: rua com espelho gigante | Trocar por um novo |
| `head0.js`, `build.py` | Base comum; `build.py` junta tudo em `main.js` e define `NF` (número de frames) | `NF` e o cenário |
| `chars.js` | Personagens, expressões e objetos | Só para acrescentar |
| `world.js` | Peças 3D simples (caixas, prédios, árvores, letreiros), para o fundo | Só para acrescentar |
| `sculta.js`, `sculta/`, `objetos.sh` | Objetos e cenário do plano principal, feitos com o Sculta. Ver `../referencias/sculta.md` | Objetos novos |
| `vivo.js` | Movimento automático das personagens (piscar, encolher/esticar, braços que balançam ao mudar de pose), `OPT` e `paint()` | Não |
| `efectos.js` | Chuva, neve, relâmpago, fumo, faíscas e nuvem de aparecer | Só para acrescentar |
| `kit.js`, `kits.sh` | Modelos 3D prontos (CC0) para o fundo e coisas secundárias | Não |
| `pasos.js`, `pasos.json` | Passagens entre planos (gl-transitions, MIT) | Só para acrescentar |
| `fx.js` | Luz: sombra de contacto (N8AO), fundo distante desfocado, cor | Não |
| `voice.py` | Tempos de cada palavra `W` e pausas `KEEP` (corta as compridas e abre as curtas com silêncio). Pôr `SP=1` nos vídeos novos | Sim |
| `planos.py` | Conta cortes, chicotes, passagens e clarões antes do render: `python3 planos.py story.js post.js` | Não |
| `ritmo.py` | Conta as mudanças bruscas no mp4: `python3 ritmo.py v1.mp4` (máximo 12) | Não |
| `words.json` | Tempos finais das legendas | Gerado |
| `mix2.py` | Efeitos, ambiente e música no tempo certo | Sim |
| `voicecheck.py` | Mede a voz contra a música, o ambiente e os efeitos e para a mistura se não se ouvir bem | Não |
| `render.mjs`, `enc.sh` | Render e mp4 | Número de frames e duração |
| `a/` | Efeitos de som para reutilizar | Acrescentar |
| `cenarios-extra/` | `recreativas/`, salão de jogos com máquina de baile, luzes que se apagam, silhueta que copia a dança e mão gigante (o mais recente; os vídeos novos partem de `base/`); `campamento/`, acampamento na neve; `carro/`, praça com o carro do prémio, mala que abre, mão em grande e cópia de olhos de gato; `iglu/`, parque com neve, iglu, parede de gelo com marcas que só a lanterna mostra e desenhos a lápis de cera (já sem pergunta final); `medida/`, rua com nevoeiro, oficina do alfaiate à noite, homem alto e fita métrica (técnicas de susto); `sopa/`, rua à noite com neve, cozinha e monstro; `montana/`, aldeia na neve, cume e descida de trenó; praça com torre do relógio e o `main.js` que a usa; `fogueira/`, praça à noite com fogueira, contagem e fogo de artifício; `esquina/`, rua com a loja do don Ramón ao pôr do sol e miniatura do quarteirão; `azotea/`, terraço na passagem de ano com sino, bicicleta, bola e casa da árvore; `patio/`, pátio da vecindad com fotos de Ano Novo, sombras no chão e a mãe do Tomi; `playa/`, praia com cabina telefónica, relógio de rua, foguetão, ecrã dividido e rebobinar; `pueblo/`, praça colonial à noite com pira, banca, fonte, beco, boneco de palha e gatinho; `reyes/`, praça na noite de Reis com cartas em globos, cratera, loja de bicicletas e carta escrita à mão; `cerro/`, dunas com os Reis Magos em camelos, aldeia, três quartos e cerro com estrela de lata à manivela; `zapateria/`, rua com janelas abertas, oficina do sapateiro por dentro e por fora, sapatos que andam sozinhos e montanha de presentes; `faro/`, passeio marítimo com farol ao longe, quarto dentro do farol, ilha com cais, caixa de presente que se desfaz e mão que sai dela; `panaderia/`, mesa da rosca de Reyes em frente à padaria, com personagens que desaparecem e "o outro lado" | Consulta; `esquina-escuela/`, esquina de uma escola com passadeira, semáforo tapado com lona, guarda-chuva mágico, manhã de chuva e três portas de casas |

`a/voice.mp3` e `a/music.mp3` não estão no repositório: criam-se para cada vídeo.

## Movimento e luz
Escolha do Bruno (2026-12-27, cartão "Movimento e luz"): em todos os vídeos novos. Vêm ligados em `vivo.js` (`OPT={mov:1,fx:1}`).

- **Movimento:** não é preciso escrever nada na história. Quando uma pose salta, a personagem pisca, encolhe, estica e os braços balançam até parar. O que já se mexe aos poucos fica igual. Pose com a mão presa a um objeto que não pode balançar: juntar `fijo:1`.
- `past(t)` volta a chamar `acts()` para os últimos 0,6 s sem desenhar. Por isso `acts()` só pode depender de `t`: nada de somar a variáveis de um frame para o outro. Recomeça em cada plano com `cut` ou `whip`.
- **Luz:** desenhar com `paint(c)` em vez de `R.render(scene,cam)`. Tudo o que está até 7 unidades atrás do ponto para onde a câmara olha fica nítido; o que está mais longe desfoca. Um texto ou pista longe tem de ter a câmara a olhar para ele.
- **`post.js` ou `head0.js` copiado de `cenarios-extra/`:** ainda não têm isto. Copiar só o cenário e manter os da pasta `motor/`, ou juntar as mesmas linhas: em `draw3d`, `if(OPT.mov)past(t);` antes de `acts(t)` e `paint(c)` no fim.
- Para ver sem os efeitos: `frame(i,.95,{fx:0,mov:0})`. Se o render não couber no tempo, desligar primeiro `fx`.

## Efeitos, fundos prontos e passagens
Escolha do Bruno (2026-12-27, cartão "Efeitos, passagens e fundos prontos"): usar **quando a história pedir**, não em todos os planos.

**Efeitos.** Em `head0.js`: `import {lluvia,puf} from './efectos.js';`. Criar uma vez no cenário e chamar em `acts(t)` com `if(!DRY)`, para não os repetir quando o movimento volta atrás:
```js
A.ll=lluvia(g); A.pu=puf(g);                                  // no cenário
if(!DRY){PL.ll(t,0,-1,inR(t,[12,18])?1:0); PL.pu(t-20.4,0,.5,.3,1);}   // em acts
```
| Efeito | Chamada |
|---|---|
| `lluvia`, `nieve` | `(t, x, z, força 0..1)`; na `lluvia` juntar a câmara no fim (`,cam`), para esconder as gotas mesmo em frente da lente |
| `humo` | `(t, x, y, z, {k,h,s,wind,v})` |
| `chispas` | `(t, x, y, z, força)` |
| `puf` (aparecer, desaparecer, cair) | `(segundos desde o impacto, x, y, z, escala)` |
| `rayo` | `(t, [segundos], x, y, z)`; devolve a luz a somar em `env(t)`: `sun.intensity+=f*3` |

Chamar sempre, também com força 0, senão o efeito fica no ecrã. Chuva contínua conta como ambiente no `voicecheck`.

**Fundos prontos.** Só para o fundo e coisas secundárias; o plano principal continua a ser Sculta. `bash kits.sh find car taxi` procura e dá as medidas em metros. Em `story.js`, `const KITS=['kenney-cars/taxi','kaykit-city/building-f'];` e no cenário, com `import {kit} from './kit.js';`: `kit(g,'kaykit-city/building-f',0,0,-9,{s:2.45,ry:0})`.
Escalas que ficaram bem ao lado das personagens: prédios `kaykit-city` 2.45, candeeiro, banco e boca de incêndio da mesma coleção 4, carros `kenney-cars` 0.92, móveis `tiny-treats` 1.2 a 1.35. Os `building-*` já trazem passeio: descê-los 0,2.

**Passagens.** No plano que começa: `{t:25.1,cut:1,tr:'PaperTear',td:.7,...}`. Há `ComicPanels`, `PaperTear`, `ImpactFrames`, `BurnThrough`, `SplatterWipe` e `Shatter`. Contam para as 12 mudanças bruscas que um vídeo pode ter. Usar poucas, em mudanças de sítio, de tempo ou no golpe da história, e com um motivo (queimar numa fogueira, partir num vidro). Tirar o flash branco desse corte. A passagem começa no corte e tapa os primeiros `td` segundos do plano: nada importante aí. Para juntar outras, copiar do pacote npm `gl-transitions` (501) para `pasos.json`.

`post.js`, `head0.js` ou `world.js` copiados de `cenarios-extra/` não têm isto: manter os da pasta `motor/`.

## Final do vídeo
Partir do `post.js` de `cenarios-extra/sopa/` e **tirar o bloco da pergunta e o da frase de envio** ("Mándaselo…"), com o que tapa as legendas nesses segundos: os vídeos novos acabam só com a ponte, em legenda normal (Bruno, 2026-12-27). O `post.js` daqui e os dos outros cenários ainda mostram duas opções em grande.

## Mudar o número de frames
Vídeo novo: 70–75 s, ou seja, 2100–2250 frames.
O total aparece em `build.py` (NF), `render.mjs`, `mix2.py` (D) e `enc.sh` (-t). Mudar nos quatro.
