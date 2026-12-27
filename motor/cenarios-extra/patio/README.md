# Pátio da vecindad ("Y quién falta en la FOTO de Año Nuevo")

Para usar: copiar `motor/` para uma pasta de trabalho e depois estes ficheiros por cima. Mudar o número de frames (1953, ver "Versão 2") em `render.mjs` e a duração (62.066667) em `enc.sh`. Criar a página com `sed 's/BUNDLE/main.b.js/' page.html > main.html`.

- `patio.js`: `patioSet(scene)` e `stepPatio(PL,t,{year,sh,line,prints,fw,swing})`. Pátio com varandas, papel picado, faixa "FELIZ <ano>" (2017 a 2028), fio com 11 fotos atrás de quem fotografa, fogo de artifício. `sh` é a sombra no chão: `'t'` Tomi com boné, `'m'` mamá, `''` nenhuma.
- As fotos são a própria cena 3D vista de `PCAM`, desenhada uma vez no arranque (`makePhotos` em `post.js`). Por isso a foto e a cena ao vivo são iguais e pode-se passar de uma para a outra.
- `post.js`: `pol` (polaroid), `fog` (mancha da foto por revelar), `gap` (contorno de quem falta), `capLine` (contorno do boné na sombra), `snap` (clarão) e loop dentro da polaroid.
- `story.js`: `FL` tem os tempos dos clarões; `FULL` os trechos só em 2D; `sceneFut` a foto do próximo ano; `sceneOld` as fotos antigas.
- Personagens novas em `chars.js`: `mama` e `tbebe` (Tomi bebé). Bocas `gap` (sem dentes) e `chupon`. Objetos de mão `cam`, `camL`, `foto`. `camara(c)` desenha a máquina sozinha.
- Efeito novo em `motor/a/`: `camara` (disparo e saída da foto).
- Som medido na versão 2 (mediana / pior 10%): música 16,1 / 5,2, ambiente 23,6 / 16,1, tudo 11,5 / 2,7.

## Cuidados
- O fio das fotos fica atrás da câmara: esconder (`line:false`) quando a câmara está a z > 8,8, senão vêem-se as costas das fotos.
- Um objeto levantado acima da cabeça sai da tela da personagem. Desenhá-lo num `put` separado.
- Mão à frente de uma boca aberta parece um microfone. Para chorar: boca `wavy`, lágrimas e braços caídos.
- A música gerada tinha o fim muito mais alto do que o meio: `mix2.py` nivela-a primeiro e só depois aplica a curva da história. Sem isso a voz falha no fim, mesmo com boa mediana.

## Versão 2 (2026-12-27): começo e final novos
Serve de exemplo para mudar só o começo e o final de um vídeo já feito, sem gravar tudo outra vez.
- `voice2.py` mete duas frases novas (`n/a3.mp3` e `n/b1.mp3`, mesma voz) na gravação antiga `a/voice2.wav` e escreve `words.json` a partir de `words_v1.json`. Os áudios não estão aqui.
- Os tempos de `story.js`, `post.js` e `mix2.py` continuam no relógio antigo (`u`, 1953 frames). No vídeo saltam-se os frames `u` 220 a 310 e os restantes numeram-se de seguida: 1862 frames, 62,07 s.
- Os frames `u` 0 a 156 e 311 a 1806 são iguais aos da versão 1. Só foi preciso renderizar os outros (157 a 219 e 1807 em diante).
