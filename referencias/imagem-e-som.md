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

O Claude não consegue ouvir o resultado: só mede volume e tempos. Dizer isso ao Bruno quando a voz ou a música for nova.
