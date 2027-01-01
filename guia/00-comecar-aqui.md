# Guia das histórias do Sus World

Feito de raiz a 2026-12-27, a pedido do Bruno: "eu quero ele super desenvolvido para nada correr mal […] so quero ele super completo e funcional". Substitui o guia antigo, que ficou guardado em [arquivo](../arquivo/historia-ate-2026-12-27.md) e **já não vale**. Aplica-se aos vídeos novos; os que já estavam agendados até 2027-01-09 ficam como estão.

O modelo é o vídeo do SANTA. O Bruno disse que é "mais calmo e fixa muito mais as pessoas", e é também o nosso melhor no YouTube.

## Por que ordem se lê

| Ordem | Ficheiro | Para que serve | Quando voltar a ele |
|---|---|---|---|
| 1 | [01 Que história contar](01-que-historia.md) | Escolher a ideia certa | Antes de escolher o tema |
| 2 | [02 As regras, uma a uma](02-regras.md) | As 17 obrigatórias e as 9 primeiras opcionais, com certo, errado e quando passa | Sempre que houver dúvida: é aqui que se decide |
| 3 | [03 Como se conta](03-como-se-conta.md) | Começo, meio, revelação e final | Enquanto se monta o enredo |
| 4 | [04 O guião](04-guiao.md) | Escrever as frases, o final, o título e a voz | Ao escrever a narração |
| 5 | [05 Ritmo, imagem e som](05-ritmo.md) | Conseguir a calma do SANTA no motor | Ao planear os planos, a voz e o som |
| 6 | [06 Verificar](06-verificar.md) | Testes, por ordem, e o que fazer quando falham | Antes da voz, antes do render e antes de agendar |
| 7 | [07 Exemplos](07-exemplos.md) | Uma história completa, o SANTA segundo a segundo, vídeos virais e ideias | Sempre que uma parte parecer abstrata |
| 8 | [08 Erros nossos](08-erros.md) | O que já correu mal, e como se corrige | Quando um teste falha |
| 9 | [09 Técnicas extra](09-tecnicas-extra.md) | Mais 19 opcionais, para a ideia, o meio, a revelação, o som e a revisão | Ao escolher a ideia, e quando uma parte estiver fraca |

Para fazer um vídeo lê-se a [folha de trabalho](../FOLHA.md), que tem tudo o que é obrigatório (Bruno, 2026-12-29). Estes nove ficheiros são para consulta: abre-se o que a folha indica, ou o que explica o teste que falhou.

## O que é obrigatório

São os quatro pontos que o Bruno aprovou a 2026-12-27.

1. **Imagem calma.** No máximo 12 mudanças bruscas de imagem no vídeo todo. A câmara viaja dentro da cena em vez de cortar.
2. **História simples.** Uma ideia, 1 ou 2 lugares, 2 ou 3 personagens e um só twist.
3. **Menos texto.** 150 a 175 palavras em 70 a 75 segundos, sem acelerar a voz.
4. **Três coisas na história, e só três:**
   - **Percebe-se à primeira.** Quem vê uma vez, sem voltar atrás, sabe quem é a personagem, o que quer, o que correu mal e porque acabou assim.
   - **Gosta-se da personagem.** Ela faz ou sofre alguma coisa que nos põe do lado dela.
   - **O final não se adivinha.** Mas quando chega, entende-se logo.

E o formato, que não muda de vídeo para vídeo:

- [três estilos, um de cada vez](01-que-historia.md#três-estilos-um-de-cada-vez): A, uma pessoa estranha; B, um lugar estranho; C, um segredo do dia a dia;
- gancho nos primeiros 3 segundos;
- a primeira imagem é uma cara grande e uma só coisa estranha (Bruno, 2026-12-28), e essa coisa é a trend, reconhecida em 1 s (Bruno, 2027-01-01; [R14](02-regras.md));
- entre os 4 e os 12 segundos acontece ao Tomi uma coisa pior, com ele no ecrã, e só depois se explica a regra (Bruno, 2026-12-28; [R13](02-regras.md));
- o ambiente fica mais assustador por níveis, e cada falha do Tomi sobe um, sem mais cortes (Bruno, 2026-12-28; [R15](02-regras.md));
- no meio há sempre uma dúvida pequena aberta, e a seguinte abre antes de a anterior ter resposta (Bruno, 2026-12-31; [R16](02-regras.md));
- no fim, corta-se 10% do guião e o que não faz falta na imagem (Bruno, 2026-12-31; [R17](02-regras.md));
- no fim, só a ponte do loop, **sem pergunta a quem vê e sem pedir para mandar o vídeo a alguém**;
- voz do SANTA (Roberto);
- tema que sirva para a data em que o vídeo sai;
- sem sangue, sem violência gráfica e sem morte mostrada;
- nenhuma das [revelações proibidas](03-como-se-conta.md#revelações-proibidas).

Cada um destes pontos está partido em regras com exemplo certo, exemplo errado e quando passa, em [02 As regras](02-regras.md).

**Tudo o resto neste guia explica como se consegue isto.** São técnicas, exemplos e testes. Se uma técnica não serve a história, não se usa. Nunca se junta uma coisa à história só porque o guia fala dela: foi assim que os vídeos ficaram cheios e corridos.

## Se duas coisas parecerem chocar

Ganha a que vem primeiro:

1. o que o Bruno disser agora;
2. perceber-se à primeira;
3. a imagem calma e a história simples;
4. o final que não se adivinha;
5. qualquer outra técnica.

Exemplo: uma pista escondida que torna a história mais surpreendente, mas confunde quem vê uma só vez, sai.

## Palavras que este guia usa

- **Lugar:** o sítio e o momento onde se passa a ação. A praça hoje e a praça há três dias são dois lugares para quem vê.
- **Cena:** tudo o que acontece seguido no mesmo lugar.
- **Plano:** um enquadramento da câmara. Uma cena tem vários planos.
- **Deslizar:** a câmara viaja de um plano para o outro sem cortar. É o normal dentro de uma cena.
- **Corte:** a imagem salta de repente (`cut:1` no motor).
- **Chicote:** a câmara roda muito depressa para mudar de lugar (`whip:1`).
- **Mudança brusca:** o que `motor/ritmo.py` conta no vídeo pronto: cortes fortes, clarões, chicotes, mudanças súbitas de cor.
- **Estilos A, B e C:** uma pessoa que faz uma coisa estranha; um lugar onde acontece uma; uma coisa errada que o Tomi fez e esconde. Rodam por esta ordem, a não ser que haja [fila](../referencias/temas.md#de-quem-é-a-vez).
- **Nível do ambiente:** quão assustadores estão a luz, a cor e o som, de 1 (normal) a 4 (o monstro aparece); o 5 é o depois do twist ([R15](02-regras.md)).
- **Premissa:** a coisa estranha, dita numa frase, sem o final.
- **Regra estranha:** a coisa estranha que acontece sempre igual. No A é o gesto da pessoa; no B, o que o lugar faz; no C, o segredo e o que ele provoca.
- **História falsa:** o que o público acredita até à revelação.
- **Revelação ou twist:** o momento em que se percebe a verdade. Há só um.
- **Golpe final:** uma última consequência, depois da revelação. É opcional.
- **Ponte do loop:** as palavras finais que ligam à primeira frase, para o vídeo recomeçar sem se notar.

## O caminho, do zero ao vídeo

1. Data livre e época. ([SKILL.md](../SKILL.md), passo 1)
2. Ver se há pausa e qual é o estilo de hoje, em [temas.md](../referencias/temas.md#de-quem-é-a-vez). Cinco ideias em três frases cada, procurar cópias, comparar a primeira imagem das três melhores, e escolher uma. (ficheiro 01)
3. Montar o enredo na folha do ficheiro 03.
4. **Contar a história em duas frases simples.** Se não couber, simplificar.
5. Escrever o guião. (ficheiro 04)
6. Passar os [testes antes da voz](06-verificar.md#a-antes-de-gastar-créditos-na-voz).
7. Gravar a voz e fazer o mapa das cenas. (ficheiro 05)
8. Planos, stills e [verificação antes do render](06-verificar.md#b-antes-do-render).
9. Render, som e [verificação do mp4](06-verificar.md#c-com-o-mp4-pronto).
10. Agendar e registar.

Não saltar o passo 4. É o mais barato e o que mais problemas apanha.

## De onde vêm as coisas

Para se saber o que pode ser mudado, cada afirmação importante pertence a um destes grupos:

- **Bruno:** pedido ou escolha dele. Só ele muda.
- **Medido:** contado nos nossos vídeos. Muda quando houver mais números. Com menos de cerca de 14 vídeos, é uma pista e não uma prova.
- **Claude:** interpretação ou número escolhido para tornar um pedido concreto. Pode ser afinado.

O que é número de segundos, de palavras ou de planos é quase sempre Claude, mesmo quando serve um pedido do Bruno.
