# 5. Ritmo, imagem e som

O Bruno disse que os vídeos estavam "mt corridos" e que o do SANTA "é mais calmo e fixa muito mais as pessoas". Este ficheiro diz de onde vem essa calma e como se consegue no motor.

## O que medimos

| Vídeo | Planos | Cortes | Chicotes | A deslizar | Mudanças bruscas | Continuaram a ver no YouTube |
|---|---|---|---|---|---|---|
| **SANTA** | 35 | **0** | 6 | 29 | **10** | **75,9%** |
| TODOS | 45 | 20 | 8 | 17 | 33 | 69,8% |
| NIEVE | – | – | – | – | 30 | 57,2% |
| MONTAÑA | 42 | 33 e 3 passagens | 0 | 6 | 32 | ainda não saiu |

O que isto diz, e o que não diz:

- **O SANTA não tem planos compridos.** Muda de enquadramento a cada 1,7 s, em média. O que ele nunca faz é **cortar**: a câmara viaja de um sítio para o outro à nossa frente.
- **Quase tudo se passa numa praça.** Só sai dela para o "há três dias".
- **Também não fala mais devagar:** cerca de 3,3 palavras por segundo, tanto como os outros.
- **São 3 vídeos publicados.** O tema de Natal pode ter ajudado. É uma pista forte, e não uma prova.

Porque é que deslizar acalma, na nossa leitura: quando a câmara viaja, quem vê sabe sempre onde está. Quando corta, tem de se situar outra vez. Trinta cortes são trinta vezes a perguntar "onde estou?".

## Deslizar, chicotear ou cortar

| Situação | O que se usa | No motor |
|---|---|---|
| Mesmo lugar, outra pessoa ou outra coisa | **Deslizar** | `{t:12.1, p:[…], l:[…], d:.45}` |
| Mesmo lugar, aproximar na emoção | **Deslizar devagar** | `d:.7` ou o próprio `p` para `p2` do plano |
| Passar de uma sala para a rua ao lado | **Deslizar pela porta ou janela**, se o cenário for um só | `d:.75`, com a abertura no caminho |
| Mudar de lugar | **Chicote** | `whip:1` |
| Saltar no tempo | **Chicote** ou **passagem**, ou mudar a luz devagar no mesmo plano | `whip:1`, ou `cut:1,tr:'…'` |
| Um choque, uma vez por vídeo | **Corte** | `cut:1` |

- **Sem nenhuma marca, o plano desliza.** `d` é o tempo da viagem; se não se escrever, são 0,35 s. No SANTA vai de 0,14 a 0,75 s.
- **A viagem é em linha reta.** Pode atravessar uma parede ou uma cabeça. Ver um still a meio de cada viagem.
- **Uma viagem muito grande e muito rápida também conta como mudança brusca.** Se a câmara roda mais de cerca de 60 graus, dar-lhe 0,6 s ou mais.
- **Os clarões contam.** Cada `fl(…)` no `post.js` pode ser uma mudança.

### Quantas mudanças há para gastar

Máximo 12 no vídeo pronto. Planear para **8 a 10**, porque aparecem sempre uma ou duas que não se esperavam.

Contar antes do render:

```bash
python3 planos.py story.js post.js
```

E no mp4:

```bash
python3 ritmo.py video.mp4
```

A primeira é uma previsão pelo código. A segunda é a que vale.

### Se der a mais

1. Ver em que segundos estão, na lista que o `ritmo.py` escreve.
2. No mesmo lugar: tirar `cut:1` e pôr `d:.45`.
3. Dois clarões seguidos: deixar um.
4. Uma cena de 2 s noutro lugar: contá-la no lugar principal.
5. Voltar a renderizar só os frames mudados.

### E se der a menos

Não há mínimo. Mas ver o vídeo sem som: se durante 4 s ninguém mexe a cara, as mãos ou a câmara, falta vida, e não cortes. **Calma não é parado.** No SANTA, enquanto a câmara desliza, o Tomi sorri, gela, sua e treme.

## Um plano de cada vez

- **Uma coisa importante,** grande e perto do centro. Se tenho de escolher para onde olhar, há coisas a mais.
- **Percebe-se em menos de 1 segundo.** Ver o still durante um segundo, tapar, e dizer o que lá estava.
- **O fundo não compete:** menos luz, menos cor, desfocado.
- **A legenda não tapa olhos nem bocas.**
- **O tamanho segue a emoção:** aberto para situar, médio para agir, próximo para sentir. O plano mais próximo de todos guarda-se para o pior momento.

## O mapa das cenas

Faz-se com o guião pronto, antes da voz. Uma linha por cena, e não por plano:

| Cena | Segundos | Lugar | O que se passa | Nível (R15) | Como se entra | Gasta |
|---|---|---|---|---|---|---|
| 1 | 0 a 13 | Rua, noite | Gancho, o Nacho entorna, o Tomi dá | 1, sobe a 2 | (início) | 0 |
| 2 | 13 a 17 | Cozinha, noite | Cozinha com restos | 2 | Desliza pela janela | 0 |
| 3 | 17 a 24 | Rua, manhã | Tigela cheia, don Ramón | Sobe a 3 | Passagem: amanhece | 1 |

O mapa completo da SOPA está em [07](07-exemplos.md#o-mapa-das-cenas). Se a coluna "Gasta" passar de 10, mudar o mapa agora: é de graça. A coluna "Nível" nunca fica vazia, e subir de nível gasta 0. A SOPA foi feita antes da R15: os níveis aqui mostram como seria hoje.

## A voz

- **Sempre a mesma:** "Roberto - Natural, Deep", `kv8mm0O10LmmJ1KUHP4L`, modelo `eleven_v4`, uma só take. As definições estão em [imagem e som](../referencias/imagem-e-som.md#voz).
- **Não acelerar:** `SP=1` em `voice.py`. O modelo da pasta traz outro valor; mudar.
- **As pausas põem-se em `KEEP`:** o segundo em que o silêncio começa na gravação, e quanto se quer que dure. Se for mais curto do que o gravado, corta; se for mais comprido, abre-o com silêncio.

```python
KEEP={8.21:1.0, 21.40:1.2, 47.95:1.5}   # segundo na gravação : pausa que se quer
SP=1
```

| Onde | Quanto |
|---|---|
| Entre frases da mesma cena | 0,25 a 0,45 s |
| Depois do gancho | 0,8 a 1 s |
| Quando corre mal | 1 a 1,2 s |
| Antes da revelação | 0,5 a 1 s |
| Depois da revelação | 1 a 2 s |
| Onde a imagem conta sozinha (passos, pancadas) | 1,5 a 3 s |

Se passar de 75 s, cortar frases. Se ficar abaixo de 70, abrir pausas onde a imagem tem o que mostrar, e não encher de texto.

## A música e o silêncio

No SANTA a música **desaparece** quatro vezes: quando o Tomi gela, quando o vidro se parte, na confissão e perto da revelação. O volume dele varia quase o dobro dos outros (5,8 LU contra 2,6 a 3,8). A surpresa ouve-se porque antes não havia nada.

- **Marcar 2 a 4 silêncios** no guião. O maior é antes da revelação.
- **No silêncio fica um som pequeno:** a colher a pousar, um relógio, um passo.
- **Um coração a bater mais depressa** é uma boa maneira de subir a tensão sem mexer na imagem (SANTA, dos 31 aos 33 s).
- **No máximo três sons fortes** no vídeo todo.
- **A voz ouve-se por cima de tudo.** Se o `voicecheck` falhar, baixa-se o que a tapa, e nunca o limite.

## Música cena a cena

Pedido do Bruno, 2026-12-28: "tens de adequar a musica a cada cena e ao tipo de ambiente", "n precisa de ficar o video todo", "podes ate trocar de musica se for preciso". Vale para os vídeos novos.

- **Fazer:** criar no ElevenLabs uma música curta para cada momento que precise dela, e trocar quando o ambiente muda de nível ([R15](02-regras.md)).
- **Fazer:** deixar sem música os momentos em que um som, uma explicação ou uma piada chegam sozinhos.
- **Não fazer:** uma só música do princípio ao fim, nem música tirada de repositórios (o Bruno recusou duas amostras).
- **Não fazer:** pedir "playful", "cartoon", "pizzicato", "marimba" ou "tuba" numa história assustadora. Era por isso que a música soava engraçada.
- **Antes de gerar,** fazer uma tabela tirada do `words.json`: segundo em que entra, segundo em que sai, nível, o que se deve sentir. Uma linha também para cada silêncio.
- **No pedido ao ElevenLabs:** descrever o som (instrumentos, andamento, intensidade), não a história. Manter o mesmo tom e a mesma família de instrumentos em todas, para parecerem do mesmo filme. Pedir pelo menos o dobro da duração da cena e escrever "constant steady volume, continuous, no fade": as peças curtas acabam sozinhas a meio (no CARRO, uma de 14 s já quase não se ouvia aos 3 s). Medir o volume segundo a segundo antes de misturar e usar só a parte cheia.
- **Entradas e saídas:** entrar devagar no suspense, de repente no susto. Cortar em seco mesmo antes de uma pancada ou da revelação.
- **Passa se:** a tabela tem pelo menos dois silêncios, cada música tem uma razão, e o `voicecheck` dá OK.

**Exemplo aprovado para sair:** o CARRO (2026-12-28; o Bruno disse que sim à troca). Cinco faixas em Ré menor, com cordas e piano:

| Segundos | Música |
|---|---|
| 0 a 9,5 | piano calmo, com inquietação |
| 9,5 a 22,2 | silêncio: pancadas, explicação, piada |
| 22,2 a 28,8 | violinos gelados, a crescer |
| 28,8 a 30,2 | silêncio: a voz da mala |
| 30,2 a 40 | cordas rápidas, na aflição |
| 41,2 a 45,6 | tensão a crescer, corta antes da revelação |
| 45,6 a 50,1 | silêncio: a revelação |
| 50,1 a 56,3 | tensão mais forte, corta com a porta a bater |
| 57,3 a 62,6 | piano triste |
| 62,6 a 71,6 | silêncio: manhã e pancadas |
| 71,6 ao fim | piano triste, baixinho, até ao loop |

## O ambiente por níveis

É a [R15](02-regras.md). Aqui está como se faz sem estragar a calma.

- **Uma só curva manda em tudo.** Escrever no `story.js` os segundos em que cada nível começa, tirados do `words.json`, e fazer luz, cor, nevoeiro e sombras seguirem esse número. Assim nada muda sozinho.
- **Cada subida demora 2 a 4 s,** a deslizar, e começa na falha. A do nível 4 é a exceção: o silêncio entra de uma vez, mas a imagem continua sem corte.
- **Só pode depender de `t`,** como tudo em `acts()`.

```js
// esboço, a adaptar: N2, N3, N4 e FIM são segundos do words.json
const nivel=t=>1+ss(t,N2,N2+3)+ss(t,N3,N3+3)+ss(t,N4,N4+2);   // 1 a 4
const amb=t=>(nivel(t)-1)/3*(1-ss(t,FIM,FIM+3));                 // 0 a 1; se acaba mal, FIM é a ponte
```

| O quê | Como | Cuidado |
|---|---|---|
| Cor e luz | Em `env(t)`: misturar a cor de `sun` e `hemi` do quente para o azul, e baixar a intensidade, com `amb(t)` | O céu (`skyTex`) também tem de mudar |
| Sombras maiores | Baixar o sol (`sun.position`), para as sombras se alongarem | Ver se não tapam a cara |
| Luzes que falham | Baixar e subir a força da luz em 0,4 s ou mais, duas ou três vezes, e deixá-la fraca | Piscar depressa conta como clarão. `ST.oscuro` apaga as janelas de repente: usar só com elas longe |
| Nevoeiro | `ST.niebla`, a aproximar aos poucos. Exemplo em `cenarios-extra/medida/` | Bancos de nevoeiro riscam o chão em planos fechados |
| Aproximação lenta | `p` para `p2` no mesmo plano | Não atravessar nada |
| O monstro de baixo | Câmara junto ao chão, a apontar para cima, a deslizar até ele. Antes, só a sombra ou os olhos (`sil:1` em `medidor.js`) | Não o mostrar inteiro mais de 1 a 2 s |
| Tomi sempre visível | Uma luz quente só para ele (`ST.luz`) e o tom da personagem (`TIN`) menos escuro do que o cenário | Ver o still em tamanho de telemóvel |
| Som | No `mix2.py`: baixar as faixas ou os agudos da música por nível, `zumbido` no 3, tudo a zero durante 1 s antes do 4, `latido` se fizer falta | O som forte do 4 é um dos três do vídeo. `voicecheck` nas três linhas |

Se o `ritmo.py` contar uma mudança brusca numa subida, alongar essa subida.

## A luz e o medo

- **Noite não é preto.** Azul escuro, e uma cor quente onde está o Tomi.
- **O estranho entra no quadro já lá estando.** A câmara desliza e a sombra está ao fundo.
- **Devagar.** O que assusta mexe-se menos do que os outros.
- **Mostrar uma parte só:** uma pata, uma sombra, um olho. É mais barato de fazer e mete mais medo.

## Antes do render

Ver uma folha de stills com o meio de cada plano **e o meio de cada viagem**. Depois seguir a [verificação B](06-verificar.md#b-antes-do-render).
