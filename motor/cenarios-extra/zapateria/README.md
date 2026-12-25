# Rua das janelas e oficina do sapateiro ("Y si tus ZAPATOS se fueran sin ti")

Para usar: copiar `motor/` para uma pasta de trabalho e depois estes ficheiros por cima. O número de frames é 1932: mudar em `render.mjs`, e a duração (64.4) em `enc.sh`. Criar a página com `sed 's/BUNDLE/main.b.js/' page.html > main.html`.

- `zapateria.js`: `zapSet(scene)` e `stepZap(PL,t,S,cam)`. Rua com quatro janelas abertas (`WX`), oficina do don Chema por fora (`CX`) e por dentro (x=70), cerro para os Reis Magos. `S`: `door` (0 a 1), `gifts` (montanha de presentes), `day`, `lleno` (sem teia), `star` (`[x,y,z]`). `ST.sky` em `story.js`: `n` noite, `d` tarde, `m` manhã; `ST.in` para a luz da oficina.
- `story.js`: `Z` (um sapato), `MP` (par que anda sozinho), `RP` (par parado), `parade` (desfile), `pile` (monte na janela).
- `chars.js` (em `motor/`): personagem `chema`. Opções novas para todos: `shoe` (cor da meia ou do sapato), `bare` (descalço), `big` (sapatos grandes com fivela). Objetos de mão `zap:<tipo>:<escala>`, `caja`, `aguja`, `martillo`, `tijeras`. Desenhos `zapato2d` (sufixo `P` remendo, `H` buraco), `regalo2d`, `reyes2d`.
- Efeitos novos em `motor/a/`: `marcha` (sapatos a marchar), `ronquido`, `gallo`.
- Som medido (mediana / pior 10%): música 15,3 / 4,9, ambiente 25,4 / 16,6, tudo 12,2 / 3,6.

## Cuidados
- Um chip como "ESA TARDE" tem de bater certo com a narração: "Es la noche de Reyes" pede céu de noite.
- Para mostrar três personagens lado a lado a câmara tem de estar a cerca de 8 unidades.
- Tapar as legendas enquanto a pergunta final está no ecrã, senão as palavras aparecem a dobrar.
