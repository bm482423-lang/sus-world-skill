---
name: sus-world-videos
description: Fazer um vídeo do canal Sus World (YouTube, Instagram, TikTok), do tema ao agendamento. Usar quando se pede um vídeo novo, uma capa, um guião ou uma compilação do Sus World, ou para registar o que resultou.
---
# Vídeos do Sus World

Vídeo vertical 1080x1920, 30 fps, 70–75 s. Personagens 2D de cabeça redonda num mundo 3D, histórias "Y si…" / "Y quién…" narradas em espanhol latino. Faz-se tudo na cloud, sem PC nem GPU. Falar com o Bruno em português europeu.

**Quem manda, se houver conflito:** o que o Bruno disser agora, depois a memória do projeto, se for mais recente, e depois esta skill.

## Antes de começar
Para um vídeo novo, ler por inteiro só a **[folha de trabalho](FOLHA.md)** (todas as regras obrigatórias, os testes e a publicação) e o **[resumo do motor](motor/API.md)**, mais o topo de [temas](referencias/temas.md). O [guia](guia/00-comecar-aqui.md) e as outras referências são para consulta: abre-se a parte que faz falta quando há uma dúvida, quando um teste falha ou quando o Bruno pede uma mudança nas regras. Foi o Bruno que aprovou isto (2026-12-29), para gastar menos sem perder qualidade: nenhuma regra e nenhum teste saiu.

**Os quatro pontos do Bruno (2026-12-27) ganham a qualquer outra regra desta skill:** no máximo 12 mudanças bruscas de imagem; uma ideia, 1 ou 2 lugares, 2 ou 3 personagens e um só twist; menos texto; e só três coisas obrigatórias na história (perceber-se à primeira, gostar da personagem, não denunciar o final). Estão partidos, com o formato do canal, as duas regras do começo (R13 e R14) e a do ambiente que fica mais assustador por níveis (R15; as três do Bruno, 2026-12-28), mais as dúvidas encadeadas e o corte de 10% (R16 e R17; Bruno, 2026-12-31), em 17 regras obrigatórias, com exemplo certo, exemplo errado e quando passam, em [guia/02-regras.md](guia/02-regras.md).

## Passos
0. **Há PAUSA?** Ver [de quem é a vez](referencias/temas.md#de-quem-é-a-vez). Com a pausa escrita, não se faz nenhum vídeo até o Bruno dizer.
1. **Data primeiro.** Encontrar a próxima meia-noite livre (00:00 de Lisboa, um vídeo por dia), vendo o YouTube (`motor/yt_enviar.py lista`), o Metricool e o Buffer. O tema tem de ser da época dessa data, não do dia em que o vídeo é feito.
2. **Resultados.** Ler os números recentes, atualizar `referencias/resultados.md` e usar o que resultou.
3. **Tema e título.** [Guia 01](guia/01-que-historia.md). **Rodar três estilos** (Bruno, 2026-12-27 e 2026-12-28): A, uma pessoa que faz uma coisa estranha; B, um lugar onde acontece uma; C, uma coisa errada que o Tomi fez e esconde. Fazer o primeiro da fila de `temas.md`; com a fila vazia, o que vem a seguir ao último feito (primeira linha da tabela). Cinco ideias, procurar cópias da premissa no YouTube, comparar a primeira imagem das três melhores, escolher uma. Ver as regras de rotação em `temas.md`. Escrever 3 títulos e escolher o mais irresistível.
4. **Enredo e guião.** [Guia 03](guia/03-como-se-conta.md): preencher a folha do enredo e contar a história em duas frases simples. [Guia 04](guia/04-guiao.md): escrever o guião, 150–175 palavras, com as pausas marcadas. [Guia 05](guia/05-ritmo.md): fazer o mapa das cenas, com o nível do ambiente de cada uma. **Antes de gastar créditos na voz, passar a verificação A de [guia 06](guia/06-verificar.md), com a prova ao lado de cada resposta.** A clareza vem antes do espanto.
5. **Voz.** Gerar com o conector ElevenLabs (`creative_generate_speech`): uma só take, **sempre com a voz do SANTA**, "Roberto - Natural, Deep" (`kv8mm0O10LmmJ1KUHP4L`), modelo `eleven_v4` (escolha do Bruno, 2026-12-27). Descarregar para `a/voice.mp3`. Transcrever com `creative_transcribe_audio` para ter o início e o fim de cada palavra e pô-los em `W`, no `voice.py`. O script ajusta as pausas e cria `words.json`: deixar 1 a 2 s depois do que é importante (`KEEP`) e não acelerar (`SP=1`); se não couber em 75 s, cortar frases. Ver [imagem e som](referencias/imagem-e-som.md).
6. **Música e efeitos.** Música criada cena a cena, só onde é precisa ([guia 05](guia/05-ritmo.md#música-cena-a-cena)). Efeitos: primeiro os de `motor/a/`, gerar só os que faltarem. Marcar os tempos em `mix.py`.
7. **Imagem.** Criar a pasta de trabalho com `bash motor/nuevo.sh` e escrever história, cenário, câmara e legendas, seguindo os tempos de `words.json`. Ver [motor/API.md](motor/API.md). **Tudo o que está no plano principal (objetos e cenário) faz-se com o Sculta, escrito pelo Opus; só o fundo distante fica com as peças simples do motor.** As personagens continuam em 2D. Ver [sculta](referencias/sculta.md). **O movimento vivo e a luz do motor ficam ligados** (escolha do Bruno, 2026-12-27); ver "Movimento e luz" no README do motor. **Quando a história pedir, usar os efeitos, as passagens e os modelos prontos para o fundo** (escolha do Bruno, 2026-12-27); ver "Efeitos, fundos prontos e passagens" no mesmo README.
8. **Stills.** Correr `python3 planos.py story.js post.js` (máximo 12) e ver o meio de cada plano, o meio de cada viagem de câmara, o frame 0 e o último. Dentro do mesmo lugar a câmara desliza, não corta. Passar a verificação B do guia 06.
9. **Render e montagem.** 4 processos em paralelo, em segundo plano (cerca de 16 min); depois `mix.py` e `enc.sh`. A capa é o frame 0, guardado como `capa.png`.
10. **Verificar o mp4,** com a verificação C do guia 06. Duração 70–75 s, som a −14 LUFS, `voicecheck` com OK nas três linhas (voz acima da música, do ambiente e de tudo), frame 0 igual à capa, loop sem salto, nenhum frame vazio. Correr `ritmo.py` e guardar os dois números: mais de 12 mudanças bruscas é para corrigir antes de agendar.
11. **Guardar** mp4, `capa.png` e `motor/` (sem frames) em `/mnt/project-files/sus-world/<data>-<slug>/`.
12. **Publicar.** Enviar mp4 e capa para `sus-world-media` e agendar: YouTube por `motor/yt_enviar.py`, Instagram pelo Metricool, TikTok pelo Buffer. Não é preciso perguntar ao Bruno. Confirmar nos três. Ver [publicação](referencias/publicacao.md).
13. **Registar o que se aprendeu** (abaixo) e dizer ao Bruno o título, a data e a história em duas frases, com o vídeo e a capa.

## Registar, sempre, no fim de cada vídeo
Atualizar neste repositório, com commit e push para `main`:
- `referencias/temas.md`: linha nova no topo com [estilo A, B ou C · categoria · mecanismo · sítio] e voz. Tirar da fila o estilo feito.
- `referencias/resultados.md`: linha nova, ainda sem números. Anotar o que o Bruno disser que resultou, com a data.
- `referencias/guioes.md`: o guião, se for um bom exemplo.
- `motor/`: cenários, personagens e efeitos novos que sirvam para outros vídeos. Sem frames, vozes, músicas nem mp4.
- A regra certa, quando algo falhou e foi corrigido.

Nunca pôr aqui chaves, palavras-passe ou ficheiros `.env`.

## Se algo falhar
Não agendar nada incompleto. Dizer ao Bruno o que falhou e o que é preciso. Se falhar só um canal, dizer qual e não repetir os que já ficaram agendados.

## No dia seguinte
É a tarefa diária seguinte que confirma, no começo, sem acordar a conversa deste vídeo: que o vídeo saiu nos três canais e que a capa apareceu. Se falhou, dizer ao Bruno. Os números só contam a partir das 48 h.
