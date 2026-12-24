# Terraço na passagem de ano ("Y si una UVA te cumpliera cualquier deseo")

Para usar: copiar `motor/` para uma pasta de trabalho e depois estes ficheiros por cima. Mudar o número de frames (1915) em `render.mjs` e a duração (63.833) em `enc.sh`. Criar a página com `sed 's/BUNDLE/main.b.js/' page.html > main.html`.

- `azotea.js`: terraço à noite com prédios, luzes, faixa de Ano Novo, lua, torre com relógio e sino que balança (`bell`), fogo de artifício (`fw`) e um caixote. Objetos 3D que se movem por parâmetros: bicicleta com a placa 10 (`bike`), bola com o nome NACHO atrás (`ball`), casa da árvore com letreiro tapado por um ramo (`house`, `leaf` de 0 a 1).
- `story.js`: `TOYS` (brinquedos pequenos desenhados em 2D que caem e voltam), `arc` (um objeto voa de um lado para o outro), `drop` (cai do céu e ressalta) e `up` (sobe e desaparece).
- Objetos de mão novos em `chars.js`: `uva`, `plato:n` (prato com n uvas), `perro`, `mtorta` e `mtorta2`.
- `post.js`: contador de uvas, prato em ecrã inteiro, cartões "PARA MÍ / PARA OTRO", divisão das 11 uvas e janela do loop em forma de uva.
- `par.sh folha.jpg t1 t2 …`: imagens de teste em 3 processos; 12 imagens demoram cerca de 5 s.
- Cuidado: quando uma palavra grande coincide com algo que é preciso ler (o 10 da camisola), apontar a câmara mais para baixo para o pormenor ficar acima da legenda.
- Título do primeiro frame: a primeira linha fica abaixo da marca de água (y ≥ 390) para ela não tapar a última letra.
- Efeitos novos em `motor/a/`: `campana` (sino de igreja), `ladrido` (cãozinho), `uva` (dentada e engolir), `casa` (casa a cair).
- Som medido (mediana / pior 10%): música 15,0 / 6,7, ambiente 23,4 / 16,1, tudo 10,8 / 3,5.
