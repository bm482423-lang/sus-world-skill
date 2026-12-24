# Praça à noite com fogueira ("Y si tu mejor amiga te OLVIDARA en Año Nuevo")

Para usar: copiar `motor/` para uma pasta de trabalho e depois estes ficheiros por cima (`head0.js`, `chars.js`, `world.js`, `render.mjs`, `enc.sh`, `sheet.sh` vêm de `motor/`). Mudar o número de frames (1893) em `render.mjs` e a duração (63.1) em `enc.sh`. `npm i` instala também as letras manuscritas.

- `fogata.js`: praça noturna, fogueira com chama desenhada (`drawFlame`), ecrã com contagem, faixa, mala com etiqueta, papéis em 3D, fogo de artifício (`fw` = lista de tempos).
- Papéis escritos à mão: `PAPERS` e `paper()` em `chars.js`. Na mão de uma personagem, usar o objeto `p:<chave>` (`p:lu:L` e `p:lu:R` são as metades rasgadas). Em ecrã inteiro, a lista `BIG` em `post.js`.
- Opções novas das personagens: `party` (chapéu de festa, com a cor) e `ink` (dedos pintados de verde).
- Loop: um buraco a arder abre-se e mostra o frame 0.
- `voice.py` lê os tempos das palavras de `words_raw.txt`.
