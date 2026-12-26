# Motor dos vídeos

three.js no Chrome sem janela, sem GPU. A versão que está aqui desenha "Y quién está detrás del ESPEJO" (1688 frames, 56,27 s): copiar a pasta e mudar a história.

## Comandos (dentro da pasta copiada)
```bash
npm i --ignore-scripts
bash objetos.sh                            # sculta/*.sculta -> .glb e uma imagem .png de cada um
sed 's/BUNDLE/main.b.js/' page.html > main.html
bash sheet.sh folha.jpg 0 5.2 33 56.2      # monta e faz uma folha de stills nesses segundos
for w in 0 1 2 3; do node render.mjs 820$w $w 4 & done; wait   # ~5 min; retoma se parar
python3 voice.py                           # corta a voz e escreve words.json
python3 mix2.py                            # mistura para mix.wav a -14 LUFS
bash enc.sh                                # v1.mp4
```
Precisa de `google-chrome`, `ffmpeg`, Node e Python com numpy. Os frames vão para `/tmp/fr`: apagar os que mudarem antes de voltar a renderizar.

## Ficheiros
| Ficheiro | O que é | Muda em cada vídeo? |
|---|---|---|
| `story.js` | O que cada personagem faz e a lista de planos `SH` | Sim |
| `post.js` | Legendas, título, pergunta, flashes, loop | Textos, cores e tempos |
| `mirror.js` | Cenário: rua com espelho gigante | Trocar por um novo |
| `head0.js`, `build.py` | Base comum; `build.py` junta tudo em `main.js` e define `NF` (número de frames) | `NF` e o cenário |
| `chars.js` | Personagens, expressões e objetos | Só para acrescentar |
| `world.js` | Peças 3D simples (caixas, prédios, árvores, letreiros), para o fundo | Só para acrescentar |
| `sculta.js`, `sculta/`, `objetos.sh` | Objetos e cenário do plano principal, feitos com o Sculta. Ver `../referencias/sculta.md` | Objetos novos |
| `voice.py` | Tempos de cada palavra `W` e pausas a manter `KEEP` | Sim |
| `words.json` | Tempos finais das legendas | Gerado |
| `mix2.py` | Efeitos, ambiente e música no tempo certo | Sim |
| `voicecheck.py` | Mede a voz contra a música, o ambiente e os efeitos e para a mistura se não se ouvir bem | Não |
| `render.mjs`, `enc.sh` | Render e mp4 | Número de frames e duração |
| `a/` | Efeitos de som para reutilizar | Acrescentar |
| `cenarios-extra/` | Praça com torre do relógio e o `main.js` que a usa; `fogueira/`, praça à noite com fogueira, contagem e fogo de artifício; `esquina/`, rua com a loja do don Ramón ao pôr do sol e miniatura do quarteirão; `azotea/`, terraço na passagem de ano com sino, bicicleta, bola e casa da árvore; `patio/`, pátio da vecindad com fotos de Ano Novo, sombras no chão e a mãe do Tomi; `playa/`, praia com cabina telefónica, relógio de rua, foguetão, ecrã dividido e rebobinar; `pueblo/`, praça colonial à noite com pira, banca, fonte, beco, boneco de palha e gatinho; `reyes/`, praça na noite de Reis com cartas em globos, cratera, loja de bicicletas e carta escrita à mão; `cerro/`, dunas com os Reis Magos em camelos, aldeia, três quartos e cerro com estrela de lata à manivela; `zapateria/`, rua com janelas abertas, oficina do sapateiro por dentro e por fora, sapatos que andam sozinhos e montanha de presentes; `faro/`, passeio marítimo com farol ao longe, quarto dentro do farol, ilha com cais, caixa de presente que se desfaz e mão que sai dela; `panaderia/`, mesa da rosca de Reyes em frente à padaria, com personagens que desaparecem e "o outro lado" | Consulta |

`a/voice.mp3` e `a/music.mp3` não estão no repositório: criam-se para cada vídeo.

## Final do vídeo
O `post.js` daqui e os de `cenarios-extra/` ainda mostram duas opções em grande. Nos vídeos novos, trocar por: pergunta pessoal em 2–3 linhas e, depois, a frase de envio. Tapar as legendas enquanto estão no ecrã.

## Mudar o número de frames
Vídeo novo: 70–75 s, ou seja, 2100–2250 frames.
O total aparece em `build.py` (NF), `render.mjs`, `mix2.py` (D) e `enc.sh` (-t). Mudar nos quatro.
