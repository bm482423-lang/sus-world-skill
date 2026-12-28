# Imagem e som

## Personagens
Tomi (boné verde, camisola amarela), Nacho (afro, camisola vermelha 10), Lu (dois carrapitos, vestido amarelo), don Ramón (avental, óculos, bigode) e Mateo (cabelo espetado, fato azul). Há ainda versões velhas e figurantes em `motor/chars.js`. Reutilizar estas; no máximo 2 novas por vídeo. Figurantes só ao fundo.

## Imagem
- Pelo menos um cenário novo por vídeo.
- Objetos e cenário do plano principal feitos com o Sculta; o fundo distante fica simples. Ver [sculta](sculta.md).
- Movimento vivo e luz sempre ligados (Bruno, 2026-12-27): ver "Movimento e luz" em `motor/README.md`.
- Chuva, neve, fumo, relâmpago, nuvem de aparecer, passagens e fundos prontos quando a história pedir (Bruno, 2026-12-27): ver "Efeitos, fundos prontos e passagens" em `motor/README.md`.
- **Imagem calma** (Bruno, 2026-12-27): no máximo 12 mudanças bruscas no vídeo todo, a contar cortes, clarões, passagens e câmara muito rápida. Dentro do mesmo lugar a câmara desliza de um plano para o outro, sem cortar. Como se faz: [guia 05](../guia/05-ritmo.md).
- **O ambiente fica mais assustador por níveis** (Bruno, 2026-12-28): luz, cor, nevoeiro e som pioram com cada falha do Tomi, devagar e sem cortes, e o Tomi vê-se sempre bem. Regra: [R15](../guia/02-regras.md). Como se faz: [guia 05](../guia/05-ritmo.md#o-ambiente-por-níveis).
- As personagens nunca ficam dentro de objetos nem tapadas por eles. Nada atravessa nada.
- Se o segredo é um objeto do cenário, escondê-lo até à revelação (no vídeo da estrela, o cerro e o poste só aparecem quando se afasta o plano). Ver o frame 0 com esta pergunta: já se percebe o final?
- Nos planos abertos as personagens ficam à altura das legendas (y 1480): descê-las para y 1740 com `capY` em `post.js`.
- Rever sempre uma folha com 3 frames por segundo do vídeo inteiro **com legendas**, à procura de palavras por cima de olhos e bocas. No PARAGUAS estavam em 4 planos: corrige-se com `capY` ou apontando a câmara mais abaixo, e refazem-se só esses frames.
- Legendas de 1–2 palavras, no tempo da voz. A palavra forte leva cor.
- **Texto maior, para se ler na televisão** (escolha do Bruno, 2026-12-27): legendas a 124, palavra gritada a 170, sem passar de 960 de largura (`fit` e `ftxt` em `post.js` tratam disso). Etiquetas com informação importante a 92 ou mais. Como o texto cresceu, rever com mais atenção se tapa olhos e bocas.
- Marca do canal pequena e transparente num canto superior.

## Capa e loop
- O frame 0 é a capa: cara grande e assustada da personagem principal, com cerca de dois terços da largura, e no máximo uma coisa estranha ao lado ([R14](../guia/02-regras.md)), título no terço superior, palavra em MAIÚSCULAS a amarelo.
- O último frame é igual ao frame 0: mesma pose, luz, câmara e título. Sem fade nem despedida.

## Voz
- **Sempre a mesma voz, a do vídeo do SANTA** (Bruno, 2026-12-27: "apartir de agr vais usar sempre a voz que foi usada no video de santa"): "Roberto - Natural, Deep" (`kv8mm0O10LmmJ1KUHP4L`), mexicana, pelo conector ElevenLabs. Uma só take. Já não se muda de voz de vídeo para vídeo.
- Definições do SANTA, lidas no ElevenLabs: modelo `eleven_v4`, `mp3_44100_128`, sem mais nenhum ajuste. O texto levava indicações de emoção em inglês antes das frases: `[curious]`, `[whispers]`, `[nervous]`, `[shouting]`, `[softly]`, `[gasps]`, `[warmly]`. Fazer o mesmo.
- Os vídeos já agendados a 2026-12-27 e o de 2027-01-08 ficam com a voz que têm (ver `temas.md`).
- "El Faraon 2 - Abuelo Narrador De Historias" (`9TcPbUAhHnAV8mzFDAWU`) foi a da compilação 1. Não usar em vídeos novos, a não ser que o Bruno peça.
- Evitar entoação plana, som metálico, ritmo artificial, sotaques misturados e nomes mal ditos. Dar à voz um pouco de eco do espaço.
- Cortar só as pausas mortas. Depois de uma frase importante deixar 1 a 2 s, e não acelerar a voz para caber mais texto (Bruno quer os vídeos mais calmos, 2026-12-27).
- Se o download direto estiver bloqueado, usar o `fallback_download_url` (storage.googleapis.com).

## Música e efeitos
- **Música criada cena a cena no ElevenLabs** (Bruno, 2026-12-28): várias músicas curtas, uma por ambiente, só nas partes que precisam, com silêncio no resto. Segue os níveis da R15 e o loop não pode dar salto. Como se faz: [guia 05](../guia/05-ritmo.md#música-cena-a-cena).
- Efeitos só para o que se vê acontecer, no frame certo, sempre abaixo da voz, sem número a cumprir. Quase todos discretos: no máximo três fortes no vídeo todo ([guia 05](../guia/05-ritmo.md)). O ambiente muda com o sítio.
- Procurar primeiro em `motor/a/` antes de gerar efeitos novos.
- Volume final: −14 LUFS.
- **A voz tem de se ouvir bem por cima de tudo.** `mix2.py` chama `voicecheck.check(voz, música, efeitos, ambiente)`, que mede de 600 a 5000 Hz só enquanto há voz e para a mistura se falhar. Não baixar os limites: baixar o que tapa a voz.
- **Ambiente contínuo (fogueira, vento, multidão, chuva) numa pista à parte.** Tapa as palavras mesmo quando parece baixo, por isso é o que mais desce quando há voz. Os efeitos do mesmo som (labaredas) também contam.

- **Voz lenta:** o tempo do guião só se sabe depois de gravar. Uma leitura de 86 s passou a 64,7 s cortando duas frases que a imagem já mostra, encurtando pausas e acelerando 1,17. Nos vídeos novos não se acelera: cortam-se mais frases.
- **Efeitos por baixo da voz:** descer 10 dB enquanto há voz (`10.5*duck` em `cenarios-extra/playa/mix2.py`) subiu o pior caso de 1,3 para 2,7 dB sem se perderem os efeitos nas pausas.
- **Música gerada com o fim mais alto do que o meio:** nivelar primeiro (janela de 2 s) e só depois aplicar a curva da história. Exemplo em `cenarios-extra/patio/mix2.py`.

Cada par é mediana / pior 10%, em dB acima do fundo:

| Vídeo | voz − música | voz − ambiente | voz − tudo |
|---|---|---|---|
| Mínimo a cumprir | 12 / 4 | 18 / 10 | 8 / 1 |
| TODOS se congelaran (aprovado) | 1,2 / −8,6 | 31,9 / 6,8 | −1,2 / −9,8 |
| OLVIDARA v1 ("a musica de fundo ficou mt alta e quase n da para ouvir as vozes", Bruno, 2026-12-24) | 1,1 / −9,6 | não medido | −3,1 / −11,1 |
| OLVIDARA v2 ("o som da fogueira tambem abafa um pouco as vozes", Bruno, 2026-12-24) | 13,6 / 4,3 | 12,3 / 5,2 | 7,5 / 0,9 |
| OLVIDARA v3 (falta a opinião do Bruno) | 13,6 / 4,3 | 22,9 / 15,4 | 10,3 / 2,8 |
| ESPEJO (sem queixa até agora) | 3,9 / −4,3 | 2,4 / −4,7 | −2,8 / −9,9 |

O vídeo aprovado não cumpre os mínimos da música, por isso eles têm folga de propósito. Os −14 LUFS não detetam nenhum destes problemas.

O Claude não consegue ouvir o resultado: só mede volume e tempos. Dizer isso ao Bruno quando a voz ou a música for nova.
