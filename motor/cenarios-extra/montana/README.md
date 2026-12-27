# Aldeia na neve, subida, cume e descida de trenó ("Y quién pide AYUDA desde la montaña")

Primeiro vídeo escrito com todas as regras de `referencias/historia.md`, incluindo as sete de plot twist, mas não as três escolhidas depois (ninguém solto, explicação antes da pista, final que dá mais). **Partir deste nos próximos vídeos, só para o motor:** o ritmo (32 mudanças bruscas) e a quantidade de história já não servem de modelo; ver os quatro pontos no topo de `referencias/historia.md`.

Para usar: copiar `motor/` para uma pasta de trabalho e depois estes ficheiros por cima. Correr `npm i --ignore-scripts`, `bash kits.sh` e `bash objetos.sh`. São 2172 frames (72,4 s): mudar em `render.mjs` e em `enc.sh`. Criar a página com `sed 's/BUNDLE/main.b.js/' page.html > main.html`.

- `montana.js`: `montanaSet(scene)` e `stepMontana(A,t,S,cam)`. Quatro sítios: aldeia com arco da corrida, banca de chocolate, cabanas e montanha (x=0), portão do trilho (x=`GX`), subida (x=`SUB`, chão `y=PEN*(x-SUB)`), cume (x=`CIM`) e descida (x=`BAJ`).
  `S`: `sky` (`d` dia, `g` nublado, `t` tempestade, `p`/`pd` passado, `f` final dourado), `nev`/`vi` (neve e vento), `tor` (nuvens 0 a 1), `ray` (tempos dos relâmpagos), `on` (anéis da voz `[t0,x,y,z,tamanho,velocidade]`), `ida` (grito que vai do Tomi à montanha), `tr` (trenó `[x,y,z,ry,rx,rz,escala]`), `t2` (trenós dos outros), `tg`/`tz` (caneca grande, canecas a cair), `li`/`lr`/`tapa` (lanterna, lanterna partida, neve por cima), `b26` (faixa de 2026), `noar` (sem arco), `baja` (segundos de descida), `pu`/`cf` (nuvem de neve, confetes).
- `post.js`: balão `globo()` com as palavras gritadas. Enquanto fala a montanha, o balão substitui a legenda (`MUDA`). Também `marco()` (HACE UN AÑO), `corazon()` que se parte, `visto()`, `lineas()` de velocidade e o final com pergunta e frase de envio.
- `mix2.py`: `eco(a,b,k)` repete três vezes, cada vez mais abafadas, as falas que a montanha grita.
- Objetos em `motor/sculta/`: `trineo`, `arco`, `puesto`, `cabana`, `porton`, `linterna`, `linterna_r` (partida), `arbolseco`, `rocas`, `taza`.
- `chars.js`: objetos `baston`, `tazon` (caneca grande com marshmallows) e `bandeja`; `LOOKS` é exportado (cachecóis postos em `story.js`).
- Efeitos novos em `motor/a/`: `trineo`, `tazas`, `retumba` (montanha), `nieve` (passos).
- Som medido (mediana / pior 10%): música 15,9 / 6,4, ambiente 24,0 / 16,9, tudo 11,7 / 4,3.

## Cuidados
- Neve: o centro de `nieve` tem de ficar a mais de 8 da câmara, senão os flocos parecem bolas.
- Um arco ou uma faixa em frente da montanha tapa-a: tirar com `noar` nos planos em que a montanha é o assunto.
- `puf` com `n:0` dá só confetes; com nuvem, tapa a faixa do ano.
- Quem cai com `rz` roda pelos pés: escolher o lado para o corpo ficar dentro da imagem.
- **Anos:** o vídeo diz e mostra o ano (faixa da corrida, balão, placas). Se a data de saída mudar de ano, trocar em `montana.js` e `post.js` e gravar de novo só as duas frases. Foi o que aconteceu ao passar de 9 de janeiro para 28 de dezembro: `anos.py` cola as frases novas em `voice2.wav` e acerta `words.json`, sem mexer no resto dos tempos.
