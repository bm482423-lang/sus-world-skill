# Esquina da escola e portas da vizinhança ("Y quién necesita un PARAGUAS en pleno sol")

Primeiro vídeo completo com tudo o que o Bruno escolheu a 26 e 27 de dezembro: objetos em Sculta, movimento e luz, chuva, passagens entre planos, fundos prontos e final com pergunta pessoal e frase de envio.

Para usar: copiar `motor/` para uma pasta de trabalho e depois estes ficheiros por cima. Correr `bash objetos.sh` (cria os `.glb`) e `bash kits.sh` (modelos do fundo). O número de frames é 2184: mudar em `render.mjs`, e a duração (72.8) em `enc.sh`. Criar a página com `sed 's/BUNDLE/main.b.js/' page.html > main.html`.

- `esquina-escuela.js`: `esquinaSet(scene)` e `stepEsquina(A,t,S,cam)`. Esquina com a escola, passadeira e braço do semáforo (x=0), rua da manhã com boca de incêndio, banco e carrinho de bebé (x≈-6 a 4) e três portas de casas (x=`DX`, 60).
  `S`: `um`/`uc` (guarda-chuva aberto/fechado), `lona`/`lf`/`ls` (lona pendurada, a cair, no chão), `luz` (`r`, `a`, `v`), `rain`, `sky` (`'r'` = manhã de chuva), `pu` (nuvem de pó), `carro`, `nocar`.
- **`post.js`:** já junta movimento, luz, câmara e passagens, e tem o **final com pergunta pessoal em 2–3 linhas e depois a frase de envio**. A pergunta já não se usa (Bruno, 2026-12-27); partir do `post.js` de `sopa/`, sem o bloco da pergunta.
- Objetos em `motor/sculta/`: `paraguas`, `paraguas_c` (fechado), `semaforo`, `lona`, `lona_f` (a cair), `lona_s` (no chão), `banco`, `caja`, `carrito`, `escuela`, `casa`, `puerta`, `reja`.
- `chars.js`: personagem `meche`, opção `chaleco` (colete refletor com apito) e objeto `alto` (raquete de paragem).
- Efeitos novos em `motor/a/`: `lluvia`, `paraguas`, `cruje`, `lona`, `ninos`, `silbato`, `puerta`.
- Som medido (mediana / pior 10%): música 13,3 / 5,2, ambiente 20,7 / 12,4, tudo 10,3 / 2,8.

## Cuidados
- **Chuva em planos próximos:** passar a câmara a `lluvia` (`A.ll(t,x,z,k,cam)`). Sem isso, as gotas a menos de 2,6 da câmara parecem barras brancas largas por cima das caras.
- **Legenda por cima da boca:** nos planos próximos, apontar a câmara mais abaixo (`l`) para a cara ficar acima da legenda. Só se vê nas folhas de frames com legendas.
- Lona por cima do semáforo: esconder as peças da cabeça do semáforo enquanto está tapado, senão as palas atravessam a lona.
- Sculta: num tubo fechado em anel, usar um toro escalado; onde várias fatias se tocam no vértice, cortar um cilindro pequeno ao centro.
