# Praça de aldeia colonial à noite ("Y quién DESPERTÓ al muñeco de Año Viejo")

Para usar: copiar `motor/` para uma pasta de trabalho e depois estes ficheiros por cima. O número de frames é 1950: mudar em `build.py` (NF), `render.mjs` e `mix2.py` (D), e a duração (65.0) em `enc.sh`. Criar a página com `sed 's/BUNDLE/main.b.js/' page.html > main.html`.

- `pueblo.js`: `puebloSet(scene)` e `stepPueblo(PL,t,S)`. Igreja com relógio, casas coloridas, papel picado, pira com cadeira vermelha (x=0), banca do leite (x=9,3), fonte (x=17) e beco sem saída (x de 22 a 30). `S`: `min` (minutos depois das 11, pode ser negativo), `bot` (0 esconde a garrafa do balcão), `sign` (0 esconde o letreiro, ou `[x,y,z,rz]`), `fw` (fogo de artifício).
- `chars.js` (em `motor/`): personagem `mun`, o boneco de palha. Opções: `eyes` (`x` cosidos, `uno` só um aberto, `dot`, `wide`, `huge`, `happy`), `burn` (braço a arder), `manco` (sem braço), `open` (camisa aberta), `cat` (0 a 2, o gatinho a sair da barriga), `wet`, `nohat`, `sit`. Também `gato`, `gatoCara`, `brazo` e `corazon`, e os objetos de mão `antorcha`, `antorcha0`, `leche`, `balde`, `gato`, `sombrero` e `paja`.
- `story.js`: `RM` repete trechos anteriores com moldura; `beat(t)` são as batidas do coração.
- Efeitos novos em `motor/a/`: `miau`, `splash`, `apaga` (tocha a apagar), `paja`.
- Som medido (mediana / pior 10%): música 13,8 / 6,9, ambiente 25,2 / 16,3, tudo 11,2 / 4,5.

## Cuidados
- O letreiro da pira fica à frente e tapa a cena e as legendas: esconder com `ST.sign=0` nos planos em que não conta.
- Cada relógio à vista tem de bater certo com a história (as cenas do passado têm a sua própria hora).
- A voz gravada saiu com 91 s: foi preciso cortar cinco frases e acelerar 1,235. Escrever no máximo 200 palavras.
