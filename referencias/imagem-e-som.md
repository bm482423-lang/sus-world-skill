# Imagem e som

## Personagens
Tomi (boné verde, camisola amarela), Nacho (afro, camisola vermelha 10), Lu (dois carrapitos, vestido amarelo), don Ramón (avental, óculos, bigode) e Mateo (cabelo espetado, fato azul). Há ainda versões velhas e figurantes em `motor/chars.js`. Reutilizar estas; no máximo 2 novas por vídeo. Figurantes só ao fundo.

## Imagem
- Pelo menos um cenário novo por vídeo.
- Uma ação e um movimento de câmara por frase. A câmara nunca para.
- As personagens nunca ficam dentro de objetos nem tapadas por eles. Nada atravessa nada.
- Legendas de 1–2 palavras, no tempo da voz. A palavra forte leva cor.
- Marca do canal pequena e transparente num canto superior.

## Capa e loop
- O frame 0 é a capa: cara grande da personagem principal a reagir, título no terço superior, palavra em MAIÚSCULAS a amarelo.
- O último frame é igual ao frame 0: mesma pose, luz, câmara e título. Sem fade nem despedida.

## Voz
- Conector ElevenLabs, narrador masculino natural em espanhol latino, diferente do vídeo anterior. Uma só take.
- Já usadas: ver `temas.md`. Também disponível: "Roberto - Natural, Deep" (`kv8mm0O10LmmJ1KUHP4L`).
- "El Faraon 2 - Abuelo Narrador De Historias" (`9TcPbUAhHnAV8mzFDAWU`) só quando o narrador é um velho.
- Evitar entoação plana, som metálico, ritmo artificial, sotaques misturados e nomes mal ditos. Dar à voz um pouco de eco do espaço.
- Cortar pausas longas sem cortar palavras.
- Se o download direto estiver bloqueado, usar o `fallback_download_url` (storage.googleapis.com).

## Música e efeitos
- Música nova em cada vídeo, que acompanhe a emoção e possa dar a volta no loop.
- Cerca de 8 efeitos por cada 10 s, no frame certo, sempre abaixo da voz. O ambiente muda com o sítio.
- Procurar primeiro em `motor/a/` antes de gerar efeitos novos.
- Volume final: −14 LUFS.
- **A voz tem de se ouvir bem por cima de tudo.** `mix2.py` chama `voicecheck.check(voz, música, efeitos, ambiente)`, que mede de 600 a 5000 Hz só enquanto há voz e para a mistura se falhar. Não baixar os limites: baixar o que tapa a voz.
- **Ambiente contínuo (fogueira, vento, multidão, chuva) numa pista à parte.** Tapa as palavras mesmo quando parece baixo, por isso é o que mais desce quando há voz. Os efeitos do mesmo som (labaredas) também contam.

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
