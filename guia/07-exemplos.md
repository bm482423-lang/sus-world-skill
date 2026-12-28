# 7. Exemplos

1. [A SOPA](#1-a-sopa-uma-história-completa): uma história escrita de uma ponta à outra com este guia
2. [O SANTA, segundo a segundo](#2-o-santa-segundo-a-segundo)
3. [Vídeos virais deste estilo](#vídeos-virais-deste-estilo)
4. [Ideias por usar](#4-ideias-por-usar)

## 1. A SOPA, uma história completa

**Título:** Y si un monstruo probara tu SOPA
**Produzida a 2026-12-27, sai a 2026-12-27. Não repetir.** Serve só de exemplo. O cenário está em `motor/cenarios-extra/sopa/`.

A folha do enredo está em [03](03-como-se-conta.md#a-folha-do-enredo).

> Exemplo de **como se escreve**. A premissa (uma aldeia com uma regra, coisas à porta, um monstro de noite) é um [molde que o Bruno recusou](01-que-historia.md#moldes-que-o-bruno-recusou) depois de este vídeo ser feito: não repetir.

### As duas frases

"Num povoado, todos deixam sopa à porta para o monstro não entrar, e uma noite ele não come a do Tomi. Entra mesmo em casa dele, mas é para lhe trazer sal."

### O guião (158 palavras)

O vídeo que saiu tinha ainda, antes da ponte, uma pergunta ao público e uma frase a pedir para o mandar a alguém. Já não se usam, por isso está aqui sem elas.

As pausas e os sons estão entre parênteses e não contam.

> En este pueblo todos dejan SOPA en la puerta… para que el monstruo no ENTRE. *(1 s)*
> A Nacho se le cae la suya. ¡Ya es de NOCHE!
> Tomi le da su plato… y cocina otro, con lo que queda.
> En la mañana, todos los platos están vacíos. El de Tomi… LLENO. *(1,2 s)*
> Don Ramón se pone pálido: "No le gustó. Hoy viene por TI." *(0,8 s)*
> Tomi cocina todo el día. Zanahoria. Papa. ¡Hasta su último DULCE!
> Esa noche… pasos. *(2 s, só passos)*
> En la primera puerta… come. En la segunda… come.
> En la de Tomi, prueba una cucharada… y suelta la cuchara. *(1,5 s, a colher a cair)*
> *(três pancadas, 2 s)*
> La puerta se abre. Entra una pata ENORME. Tomi cierra los ojos. *(1 s, silêncio total)*
> La pata deja algo sobre la mesa. *(0,8 s)*
> "Le falta SAL." *(1,5 s)*
> Tomi le echa un poquito… ¡y el monstruo se la toma TODA! *(0,8 s)*
> Al otro día, cada puerta amanece con una nota. "Más ajo." "Menos cebolla."
> Y la de don Ramón: "Usted… ya NO cocine." *(0,8 s)*
> Y esta noche, no lo olvides…

Loop: "Y esta noche, no lo olvides… en este pueblo todos dejan SOPA en la puerta…"

Com indicações de emoção: `[curious]` no início, `[softly]` em "Tomi le da su plato", `[nervous]` no don Ramón, `[whispers]` de "Esa noche" a "los ojos", voz calma e séria em "Le falta SAL", `[softly]` na ponte.

### O mapa das cenas

O cenário é um só: uma rua pequena de inverno, com a casa do Tomi em primeiro plano e a janela da cozinha virada para nós. A câmara entra e sai pela janela sem cortar. Os segundos são uma estimativa até haver voz.

| Cena | Segundos | Lugar | O que se vê | Como se entra | Gasta |
|---|---|---|---|---|---|
| 1 | 0 a 12 | Rua, anoitecer | Tigelas a fumegar às portas, uma sombra enorme ao fundo. O Nacho tropeça. O Tomi põe-lhe a sua tigela nas mãos | (início) | 0 |
| 2 | 12 a 15 | Cozinha | O Tomi raspa a panela e sacode o saleiro: não cai nada. Encolhe os ombros | Desliza pela janela | 0 |
| 3 | 15 a 24 | Rua, manhã | Fila de tigelas vazias, uma cheia. A cara do don Ramón | Passagem: amanhece | 1 |
| 4 | 24 a 28 | Cozinha, dia | Cenoura, batata, e o último rebuçado, que ele olha antes de largar | Desliza pela janela | 0 |
| 5 | 28 a 42 | Rua, noite | Escurece no mesmo plano. Luzes a apagar-se. A sombra passa porta a porta. A colher cai | A luz muda devagar; desliza para a rua | 0 |
| 6 | 42 a 58 | Cozinha, noite | A porta abre-se. A pata. Olhos fechados. O saleiro. O Tomi abre um olho | Desliza para dentro; um tremor nas pancadas | 1 ou 2 |
| 7 | 58 a 66 | Rua, manhã | Bilhetes nas portas. O don Ramón lê o dele. O Nacho ri-se | Passagem: amanhece | 1 |
| 8 | 66 a 73 | Rua, anoitecer | O povo a provar panelas; o Tomi põe a tigela à porta; pose do frame 0 | A luz muda devagar | 0 |

Total previsto: 3 ou 4. Sobra folga para os imprevistos até ao máximo de 12.

### Os planos da cena 6, como exemplo para o motor

Os números são inventados e servem para mostrar a forma. Não há nenhum `cut`.

```js
{t:42.0,p:[.4,1.7,4.6],l:[0,1.4,0],p2:[.3,1.6,4.0],d:.7},          // entra pela janela; o Tomi olha para a porta
{t:44.2,p:[1.2,1.7,3.6],l:[2.2,1.5,-.8],p2:[1.3,1.7,3.2],d:.6},    // a porta abre-se devagar
{t:46.4,p:[-.2,1.5,2.4],l:[-.3,1.4,0],p2:[-.2,1.5,1.9],d:.5},      // cara do Tomi: fecha os olhos
{t:48.6,p:[.6,1.7,3.0],l:[.5,1.1,0],d:.6},                         // mesa: a pata pousa o saleiro
{t:51.2,p:[.1,1.6,3.4],l:[0,1.4,0],p2:[.1,1.6,3.0],d:.6},          // abre um olho, olha para cima
```

### As regras, com a prova

| Regra | Prova |
|---|---|
| R1 duas frases | 31 palavras ao todo, sem perguntas por responder |
| R2 contas | Rua e cozinha. Tomi, Nacho, don Ramón. Um monstro. Um twist |
| R3 regra | "Todos dejan SOPA en la puerta para que el monstruo no ENTRE", vista no segundo 0 |
| R4 razões | Dá a sopa, por isso usa restos, por isso não há sal, por isso o monstro não a come, por isso volta com sal |
| R5 gesto | "Tomi le da su plato", cerca dos 11 s |
| R6 história falsa | "Se ele não gosta da tua sopa, come-te." Explica a tigela cheia, a colher, as pancadas e a pata |
| R7 pistas | O saleiro vazio vê-se 1 s, a voz diz só "con lo que queda", e nada o destaca |
| R8 palpites | Aos 22 s: come o Tomi; é bonzinho e está sozinho; é o don Ramón disfarçado. Aos 48 s, logo antes: leva-o; quer um abraço; o Nacho salva-o. Nenhum é o sal. O mais perto é "é bonzinho": a surpresa aguenta-se porque ele não vem ser amigo de ninguém, vem reclamar da comida |
| R8 pesquisa | 2026-12-27: há vídeos de deixar sopa ou comida para um monstro. Um deles ("You Leave Warm Soup On Your Porch Before 7 PM") tem a mesma regra e um final triste. Não encontrei nenhum com um monstro esquisito com a comida |
| R9 revelação | O saleiro na mesa. "Le falta SAL", 3 palavras |
| R10 calma | 3 ou 4 mudanças previstas |
| R11 texto | 158 palavras e 7 pausas de 1 s ou mais, a contar com os passos, a colher e as pancadas |
| R12 formato | Tudo "sim". Sopa quente fica bem no inverno |
| R13 dos 4 aos 12 s | **Só em parte** (a regra é de 2026-12-28, posterior ao vídeo). Fica sem sopa à noite, cerca dos 9 s, mas antes disso o Nacho está sozinho no ecrã. Hoje o Tomi estava ao lado dele desde os 5 s |
| R14 primeira imagem | **Não passa** (regra também posterior). Tomi pequeno, tigela e monstro. Hoje: a cara em grande e, atrás, só os olhos amarelos |

**Opcionais usadas:** resposta falsa (T3), porque sem ela a tigela cheia não assustava. Momento leve (T6), o rebuçado, porque a seguir vem a noite. Golpe final (T8), o bilhete do don Ramón, porque dá a gargalhada e fecha a história.

### O que foi preciso deitar fora

A primeira versão tinha 192 palavras. Saiu:

- "Toc. Toc. TOC.", porque se ouve;
- "Las luces se apagan, una por una", porque se vê;
- "En cien años, nadie le había preguntado si le GUSTABA", porque explicava outra vez, e transformava o riso em pena;
- "Un SALERO", porque se vê na mesa, e a frase seguinte já o diz.

## 2. O SANTA, segundo a segundo

É o modelo de calma e de atenção: 59 s, 10 mudanças bruscas, 75,9% continuaram a ver no YouTube, e aos 12 s continuavam quase todos.

| Segundos | O que se passa | O que ensina |
|---|---|---|
| 0 a 2,4 | A cara do Tomi na fila, a pensar numa bicicleta. O Santa ao fundo | Sabe-se quem é e o que quer sem uma explicação |
| 3 a 5,6 | "¡SIGUIENTE!" Senta-se e sorri | Um desejo que todos tivemos |
| 6 a 8,6 | O Santa segreda: "Yo sé quién rompió la ventana" | O problema chega cedo, dito baixinho |
| 8,7 a 9,8 | O Tomi fica gelado. A música para | A piada, a culpa e o silêncio ao mesmo tempo |
| 9,9 a 10,7 | "¡Nadie lo sabe!" | A primeira mudança brusca do vídeo é aqui |
| 10,8 a 24 | Há três dias: a bola, o vidro, a fuga. O Nacho fica com a bola na mão. O Tomi vê tudo atrás da árvore e não diz nada | Um só salto no tempo. O Nacho recebe um papel completo: vítima |
| 24,1 a 28,7 | "También sé que te comiste su torta." "Santa lo sabe TODO" | A resposta falsa, a meio, dita como coisa óbvia |
| 30 a 33,5 | A fila a olhar. Sua, treme, o coração acelera | A mesma pergunta, mais apertada, sem sair da praça |
| 33,6 a 37 | Confessa. Silêncio | O silêncio maior vem depois do grito |
| 38 a 41 | O Santa chora. A barba descola-se. "¡Es Nacho!" | Uma imagem e uma frase |
| 41,6 a 43,6 | Está a trabalhar para pagar a janela | A razão numa linha |
| 44 a 48,5 | O Tomi veste o fato: "Ahora pago yo" | O final nasce de uma decisão dele |
| 49 a 55,5 | A Lu: a janela já estava partida | Golpe final. Hoje não o fazíamos (ver abaixo) |
| 55,6 a 59 | Pergunta e regresso ao início | O loop |

**Copiar:** um lugar quase sempre; a câmara que desliza; a pergunta única; os silêncios; as caras; a decisão do Tomi.

**Não copiar:** o amigo disfarçado e o "já estava partido", hoje proibidos como revelação principal; a pergunta no fim; o "Comenta una palabra"; os 59 s.

**O que não sabemos:** quanto se deve ao Natal e a uma personagem que toda a gente conhece.

## Vídeos virais deste estilo

Pesquisa de 2026-12-27, no YouTube, a pedido do Bruno. **Não consegui ver os vídeos nem ler as legendas:** o que digo da história vem do título, da descrição e dos comentários. As views são as desse dia.

| Vídeo | Views | A regra | O que podemos aprender |
|---|---|---|---|
| [In This Town, the GIANT Only Moves in the DARK](https://www.youtube.com/shorts/HwSX4fLgFJQ) | 11,0 M | O gigante só se mexe no escuro; o pai do narrador tem a luz | A regra vê-se: luz, parado; escuro, anda. E falha por uma razão humana, um pai a festejar uns anos |
| [Secrets Turn To MICE](https://www.youtube.com/shorts/nn3_MOuxoho) | 9,9 M | Cada segredo contado vira um rato | Uma ideia abstrata que ganhou corpo. Acaba com um segredo de amor |
| [Every Turkey Gets Pardoned](https://www.youtube.com/shorts/_AJ7VRim9UY) | 8,9 M | Todos os perus são perdoados, até os assados | A regra é da época, e é ela que faz rir |
| [Sleeping Inside Is DEADLY](https://www.youtube.com/shorts/Z4bLux7VOIU) | 8,4 M | Dormir dentro de casa é perigoso | O contrário do que é seguro. Final feliz |
| [The Sleeping Giant](https://www.youtube.com/shorts/96BmfDPFM0g), em espanhol | 8,1 M em 4 dias | O povo tira cabelo ao gigante adormecido | Um espirro pode acordá-lo: o perigo é pequeno, simples e está sempre ali |
| [You Are Not Allowed To Speak](https://www.youtube.com/shorts/crvPRFMpKLA) | 7,3 M | Uma criatura ataca quem faz barulho | O silêncio como regra. A quem é novo, ninguém avisa |
| [There Is a Town](https://www.youtube.com/shorts/cKpnd8P8veU) | 5,8 M | Uma cidade dentro de uma cidade | O loop é a própria história |
| [You Can Whisper a Name to the Monster](https://www.youtube.com/shorts/ek-48M7K4Fg) | 5,3 M | O nome que se segreda desaparece de manhã | Todos dizem que nunca o fizeram, e todos fizeram. Tem 2 min 51 s: uma boa pergunta aguenta |
| [You Forget Everything When You Turn 12](https://www.youtube.com/shorts/3eL4UWdLGd8) | 3,0 M | Aos 12 anos esquece-se tudo | O menino escreve o nome do cão no braço. A avó fingia há 60 anos |
| [Everyone Has A Number Above Their Door](https://www.youtube.com/shorts/xXTovitgaDQ) | 2,7 M | O número diz quantos estão lá dentro | Um número a mais mete medo sozinho |
| [You never open the door after dark](https://www.youtube.com/shorts/vxoTxqNVKDs) | 640 mil | Não se abre a porta à noite | A voz da mãe lá fora, mas ela não pisca os olhos |

### O que têm em comum

1. **A regra é o título e a primeira frase.** Ninguém espera para saber do que se trata.
2. **A regra vê-se.** Luz, ratos, números, silêncio.
3. **Quebrá-la custa uma coisa clara.**
4. **Quem conta está metido naquilo:** o pai, a mãe, o cão, os anos.
5. **Quem vê discute como se safaria.** "Eu dizia o nome do próprio monstro." Aparece várias vezes nos comentários que li. Uma regra com um buraco que se pode explorar dá conversa.
6. **Acabam em riso, em ternura ou em arrepio,** e não em explicações.

### O que não se deve copiar

- **A regra.** Há dezenas de cópias da cidade de costas, do gigante e da porta. A cópia mais vista da cidade de costas que encontrei tinha cerca de 27 mil views; a maioria, entre mil e três mil.
- **A velocidade.** O formato deles é falar sem respirar. O nosso é o SANTA.
- **Os bonecos e as vozes dos outros.**

A moda é conhecida por "In This Town". Mais sobre ela: [inthistown.io](https://inthistown.io/what-is-in-this-town) e [explicação da moda](https://www.myquicktrippers.com/blog/in-this-town-roblox-storytime-trend-explained). As modas passam: antes de cada vídeo, voltar a pesquisar.

## 4. Ideias por usar

Nenhuma foi produzida. Os finais são nossos e estão por provar. Todas têm de passar a verificação A do princípio, com a procura de cópias refeita no dia.

### Estilo A

Já passaram uma primeira pesquisa a 2026-12-27, com poucos títulos parecidos.

| Coisa estranha | Razão falsa | Razão verdadeira e imagem | Atenção |
|---|---|---|---|
| Uma senhora cose às escondidas os bolsos dos casacos de todos | É maluca, ou rouba | O Tomi descose o dele, e já lá está uma mão | Parecida com a MANO (sai a 2027-01-06): deixar passar algumas semanas |
| Uma senhora compra só luvas da mão esquerda | Perdeu a direita | Em casa tem alguém com as mãos todas esquerdas | Medo sem feridas nem mãos cortadas |

### Estilo B

Não há nenhuma pronta. As que estavam aqui (a porta à noite, a cidade de costas, os sussurros, o buraco, os castelos de areia) saíram a 2026-12-27, porque são moldes que o Bruno recusou. A única por estudar é a da piscina, em [01](01-que-historia.md#o-que-fica-então).

### Estilo C

Sobraram da escolha de 2026-12-28, quando se comparou a primeira imagem de três. Nenhuma tem ainda um final à prova de adivinhar.

| O que o Tomi esconde | Primeira imagem | Como cresce | Atenção |
|---|---|---|---|
| Uma coisa partida, varrida para debaixo do tapete | A cara do Tomi, assustada, e atrás dele um alto a mexer-se debaixo do tapete | O alto cresce com cada mentira | Em casa: não a seguir a outro vídeo em casa. Dois ou menos títulos parecidos |
| Um bigode que pintou num retrato | A cara do Tomi com o mesmo bigode a aparecer-lhe | Tudo o que ele apaga no retrato apaga-se nele | Dois ou menos títulos parecidos. Longe do ESPEJO (sai a 2027-01-07) |

Usada: o ovo debaixo do boné ([guião](../referencias/guioes.md)). Frase da primeira imagem: a cara do Tomi, enorme e assustada, com o boné levantado por um ovo que se está a partir. Ganhou por se perceber num segundo e por ser diferente dos últimos três vídeos. Deitadas fora por haver muitas cópias: estátua partida que ele substitui, o que se enterra cresce, monstro inventado que aparece, trabalhos de casa copiados.

Quando uma for usada, apagá-la daqui e pô-la em [temas.md](../referencias/temas.md).
