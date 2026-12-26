# Passeio marítimo, farol e ilha ("Y si de tu regalo de Reyes saliera una MANO")

Para usar: copiar `motor/` para uma pasta de trabalho e depois estes ficheiros por cima. O número de frames é 1920: mudar em `render.mjs`, e a duração (64) em `enc.sh`. Criar a página com `sed 's/BUNDLE/main.b.js/' page.html > main.html`.

- `faro.js`: `faroSet(scene)` e `stepFaro(A,t,S,cam)`. Passeio marítimo com o farol ao longe (x=0), quarto dentro do farol (x=`RX`, 70) e ilha com cais (x=`IX`, 120). `S`: `a` e `b` (as duas caixas: `x`, `z`, `wet`, `lean`, `sag`, `fr`, `jit`, `luz`, `lid`), `on`, `night`, `barca`.
- `regaloBox` e `stepBox`: caixa de presente aberta, que fica molhada, inclina e se desfaz.
- `LUZF(t)`: o piscar do farol. O mesmo valor acende o farol e a luz dentro da caixa, para a pista bater certo.
- `chars.js` (em `motor/`): personagens `mar` e `abuelo`, opção `rayas` (camisola às riscas). Desenhos novos: `mano2d` (mão com braço às riscas), `ola2d`, `estrellaMar`, `roscaPedazo`, `notaMar`.
- Efeitos novos em `motor/a/`: `ola`, `gaviota`, `carton`, `bocina`, `tapa`.
- Som medido (mediana / pior 10%): música 13,2 / 5,0, ambiente 21,1 / 12,0, tudo 9,2 / 2,2.

## Cuidados
- O que a mão segura desenha-se por cima dela, e encolhe ao entrar na caixa. Senão vê-se atravessar o cartão.
- Levar a mão para cima da caixa antes de a baixar, para não passar pelo lado.
- A primeira mistura chumbou na medição (música 12,2 / 4,0, tudo 7,9 / 0,9). Baixou-se a música, os efeitos e o mar, sem mexer nos limites.
