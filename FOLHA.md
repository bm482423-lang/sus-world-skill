# Folha de trabalho do vídeo diário

Feita a 2026-12-29: o Bruno aprovou os cortes de tokens "sem perder qualidade". Tem tudo o que é **obrigatório**. O `guia/` e as `referencias/` continuam a valer e servem de consulta: abre-se só a parte indicada, com `grep` ou `sed -n`, quando há dúvida ou um teste falha. Se esta folha e o guia não disserem o mesmo, ganha o mais recente. O que o Bruno disser ganha a tudo.

## Série da quinta (pedido do Bruno, 2026-12-30)
Os vídeos novos passam a ser acontecimentos estranhos e assustadores numa quinta, com a vaca Lucera em vez do Tomi, animais estranhos (uns amigos, outros não) e ligação a uma coisa viral. **Ritmo rápido** (Bruno, 2026-12-30, achou o teste lento): algo novo a cada 2-4 s; ganha à regra da imagem calma. **Família** (Bruno, 2027-01-02): cada episódio tem um familiar próximo, como a mãe ou o pai, no centro da história, e um momento triste numa só imagem, sem perder o susto; o que acontece ao familiar varia de episódio para episódio. Sem vídeos de teste: faz-se logo o episódio final. O primeiro (o ombro) é mostrado ao Bruno antes de agendar (estado e personagens: memória, `topics/sus-world-farm-series.md`). Motor: `motor-granja/README.md`. Muda só a ideia principal e a imagem: onde esta folha diz Tomi, lê-se Lucera, e os estilos A/B/C, as personagens em 2D e o Sculta não se aplicam. O resto continua obrigatório: R1 a R17, tempos, voz, música, verificações e publicação.

## Gastar pouco sem baixar a qualidade
- Ler por inteiro só: esta folha, `motor/API.md`, `referencias/temas.md` (até à linha 40) e as notas da memória que a tarefa indica. Não ler `chars.js`, `world.js`, `vivo.js`, `fx.js`, `guioes.md`, nem os guias por ordem.
- Saídas longas vão para um ficheiro, e vê-se só o que interessa (`| tail -5`, `| cut -c1-200`). Nunca escrever à mão um endereço comprido do ElevenLabs: usar `motor/baixar.py`.
- **Não cortar:** Opus, o teste dos leitores, a procura de cópias, as folhas de imagens, as verificações A, B e C. Se uma regra ficar em dúvida, lê-se a regra completa em `guia/02-regras.md`.

## 1. Data
Próxima meia-noite livre (00:00 de Lisboa). Ver Metricool `getScheduledPosts` (blogId 8420812) **e** Buffer `list_posts` (org 6b082097b1b925c96ec42369, status só `["scheduled"]`). Ver também `python3 motor/yt_enviar.py lista` (YouTube). Livre = sem vídeo em nenhum dos três e sem reserva na memória. Rascunhos não ocupam. Nunca dois vídeos no mesmo dia. O tema tem de servir para a **data em que sai**: 1–26 dez Natal · 27 dez–1 jan passagem de ano · 2–6 jan Reis · 14 fev · Carnaval · Páscoa · Dia da Mãe e do Pai · verão · regresso às aulas · 24 out–2 nov Halloween e Mortos. Perto da festa, ela faz parte do enredo; longe, a estação do ano chega.

## 2. Resultados (10 min no máximo, só ler)
Métricas em `getAnalyticsDataByMetrics` (brandId 8420812), últimos 10 dias:
- TikTok TKPO02,05,07 (views),08,09,10,13 (até ao fim),15 (tempo médio) · Instagram IGRE02,03,23 (views),24 (tempo),30 (saltaram),07,10,21 · YouTube YTVV02,17,06 (views),08 (tempo),09,11,12. O que faltar: Buffer `list_posts` status `["sent"]`, includeMetrics true.
- Contam a partir das 48 h; fecham aos 7 dias. Atualizar as linhas em `referencias/resultados.md` e na memória. Um padrão é uma pista; não mudar tudo por um vídeo.
- **Confirmar o vídeo que saiu na última meia-noite** nos três canais, com a capa. No YouTube, `yt_enviar.py lista` tem de dar "public"; se ainda estiver "private", `mudar ID --quando` para daqui a uns minutos, sem reenviar o vídeo. Nunca repetir os canais que saíram.

## 3. Tema e estilo
- Estilos em rotação: **A** uma pessoa faz sempre a mesma coisa estranha (porque é que ela faz isto? a razão assusta, e percebe-se por um objeto); **B** um lugar pequeno e concreto onde acontece sempre a mesma coisa (porque é que aqui é assim?); **C** o Tomi faz uma coisa pequena e errada e esconde-a, e o problema cresce **por** a esconder (completa-se "por esconder __, aconteceu __"; sem culpa grave nem lição de moral). De quem é a vez: a fila de `referencias/temas.md`; sem fila, o que vem a seguir ao último feito, A, B, C.
- O tema já vem escolhido em `topics/sus-world-trends.md` (memória): o primeiro sem DONE. **Com ele não se fazem cinco ideias, nem três primeiras imagens, nem se vê a época** (Bruno, 2026-12-29): preencher as cinco peças, uma procura de cópias, e seguir. Só se a lista estiver vazia ou a procura falhar: ideias novas do mesmo estilo, com o ponto "Três ideias".
- **A trend vê-se no frame 0** (R14; Bruno, 2027-01-01). Na pesquisa, cada tema leva escrito "Frame 0" e "o que se reconhece"; se a ligação só se percebe explicada, o tema não serve. No vídeo diário, se a primeira imagem escrita no tema não passar, muda-se a imagem antes do guião, não a história.
- **Cinco peças**, uma frase cada: coisa estranha · razão falsa · o que o Tomi quer · o que ele faz que muda tudo · razão verdadeira (explica tudo, é maior do que a falsa, cabe numa imagem).
- **Três ideias (só sem tema escolhido)**, tiradas de 5 do estilo de hoje (`guia/01-que-historia.md`), com 5 em clareza e 4 ou mais em espanto, emoção e imagem. **Comparar o frame 0 das três**, uma frase cada: percebe-se em 1 s? dá vontade de perguntar? é diferente dos últimos 3 vídeos? Só avança a que tem três "sim".
- **Cópias da premissa:** `python3 motor/yt.py "frase 1" "frase 2" "phrase 1" "phrase 2"`, duas em espanhol e duas em inglês. Falha com 3 ou mais da mesma premissa, ou uma com a mesma premissa e a mesma razão. Ler a descrição só dos parecidos (`--desc`).
- **Recusados pelo Bruno:** aldeia ou cidade com regra ou proibição, objetos à porta, monstro que vem à noite, lista de regras, impostor à porta, lobo disfarçado. Não começar por "En este pueblo".
- Nunca repetir ideia, categoria dos últimos 3 vídeos nem mecanismo do anterior. 2 em cada 3 fora de casa. Sem pessoas reais ou famosas.

## 4. As 17 regras (todas têm de passar)
| | Passa se |
|---|---|
| R1 | A história **com o final** cabe em 2 frases de 30 palavras no máximo, que uma criança de 10 anos entende sem perguntar nada |
| R2 | Uma ideia; até 2 lugares; até 3 personagens com nome; 1 twist; até 1 coisa fantástica |
| R3 | A regra estranha diz-se em cerca de 12 palavras, vê-se até aos 20 s e faz sempre o mesmo. Sem "também" nem "exceto" |
| R4 | Entre cenas cabe "por isso" ou "mas", nunca "e depois". Tudo o que é estranho tem ao lado a frase ou imagem que o explica. **O facto que explica tudo é dito em voz alta** |
| R5 | Até aos 12 s (20 no máximo) um gesto **visível** faz gostar do Tomi; de preferência é o que causa o problema |
| R6 | Uma frase falsa explica todas as pistas, e aparece antes da primeira. O narrador nunca mente; as personagens podem enganar-se. Nada em destaque fica sem tarefa nela |
| R7 | 1 a 3 pistas, vistas bem uma vez, dentro de uma ação com outro motivo. Nenhuma pergunta, MAIÚSCULA, aproximação, som, repetição, título ou capa cai numa pista |
| R8 | O final não está em 3 palpites aos 22 s nem em 3 aos 48 s. "Afinal era bondade" conta sempre como palpite. Emoção diferente das últimas 5 revelações. Cópias e moldes: ponto 3. **Proibido:** amigo disfarçado, sonho, partida ou câmara oculta, "já estava partido", coincidência, coisa que não se podia suspeitar |
| R9 | Quase silêncio 0,5–1 s → **uma** imagem que se percebe sem som → uma frase de até 8 palavras → 1–2 s para assentar. Sem "No era X… era Y", sem explicar outra vez |
| R10 | 12 mudanças bruscas no máximo (planear 8–10). No mesmo lugar a câmara **desliza**; chicote ou passagem só para mudar de lugar ou de tempo |
| R11 | 150–175 palavras com a ponte, 70–75 s, `SP=1`, 4 ou mais pausas de 1 s ou mais |
| R12 | Formato do canal, ponto 6 |
| R13 | Entre os 4 e os 12 s acontece ao Tomi **uma** coisa pior do que a do gancho. Nesses segundos nada se explica (regra, data, lugar, personagens). O Tomi está em 7 ou mais dos 9 stills |
| R14 | Frame 0: cara do Tomi assustada, cerca de 2/3 da largura, e no máximo **uma** coisa estranha (a do gancho, nunca uma pista). **Essa coisa é a trend** (Bruno, 2027-01-01): sem título nem som, quem a viu no telemóvel reconhece-a em 1 s. Sem marcas, personagens de filmes nem músicas reais |
| R15 | O ambiente sobe um nível a cada falha do Tomi (abaixo), devagar, sem cortes nem clarões, e nunca por causa de uma pista |
| R16 | **Dúvidas encadeadas:** 2 ou 3 dúvidas pequenas dentro da pergunta principal. A primeira abre logo a seguir ao gancho; a seguinte abre **antes** de a anterior ter resposta; a principal só se responde na revelação. Todas têm resposta, e nenhuma cai numa pista (R7) |
| R17 | **Cortar 10%:** o guião escreve-se com 167–194 palavras e corta-se pelo menos 10%, até às 150–175 da R11. Antes do render, tirar também o que não faz falta na imagem. Nunca se cortam as pausas marcadas nem os silêncios |

**R15, níveis:** 1 normal, quente, sons do sítio, música completa → 2 primeira falha (4–12 s): mais frio, sombras maiores, menos instrumentos → 3 segunda falha: luzes falham, nevoeiro, câmara aproxima-se, som grave → 4 o que assusta aparece: **1 s de silêncio total**, primeiro sombra ou olhos, depois enorme visto de baixo, 1 a 2 s no máximo, som forte → 5 depois do twist: a cor volta se acaba bem, fica escuro se acaba mal. No C, o 4 é quase ser descoberto. Cada subida demora 2–4 s. O Tomi vê-se sempre, com luz na cara. Se for de noite, o nível 1 é a noite acolhedora.

**Se duas chocarem:** perceber-se à primeira > calma e simplicidade > não se adivinhar > o resto. Técnicas opcionais (T1–T28, `guia/02` e `guia/09`): 2 ou 3 no máximo, e só se a história pedir.

## 5. Enredo e guião
**Folha do enredo**, uma frase por linha, pela ordem fim → história falsa → começo: 1 verdade · 2 imagem da verdade · 3 frase da revelação · 4 história falsa · 5 pergunta dos 3 s · 6 o que o Tomi quer e o gesto · 7 o que ele faz que causa o problema · 8 pistas, com o que parecem e o que são · 9 porque acaba assim · 10 emoção · 11 o que piora aos 4–12 s · 12 as falhas que sobem o ambiente · 13 as dúvidas pequenas, cada uma com o segundo em que abre e o segundo em que se responde (R16; esta linha pode ter 2 ou 3 frases). Outra linha que precise de duas frases = enredo complicado: parar e simplificar.

| Segundos | O quê | Palavras |
|---|---|---|
| 0–4 | Gancho: a coisa estranha já a acontecer, dita na primeira frase | 12–18 |
| 4–12 | Piora para o Tomi, com o gesto | 20–30 |
| 12–30 | O que faltar explicar, a acontecer; corre mal por causa dele | 30–40 |
| 30–47 | **A mesma** pergunta aperta, degrau a degrau, com a dúvida seguinte já aberta (R16) | 35–45 |
| 47–54 | Revelação | 3–10 |
| 54–71 | O que muda a seguir (não acabar só em pena) | 30–45 |
| 71–73 | Ponte que liga à primeira frase | 3–7 |

- Espanhol latino neutro, presente, frases de 3–12 palavras, uma ação cada, palavras de criança. O que acontece vem primeiro. Não narrar o que se vê. Diálogo curto com o nome antes. Uma MAIÚSCULA por frase no máximo. Pausas marcadas `(1 s)`.
- Emoção em inglês, uma por mudança: `[curious] [whispers] [nervous] [gasps] [softly] [shouting] [warmly]`. A revelação costuma pedir calma.
- Rever: ler em voz alta, contar a história de cor, cortar o que a imagem mostra, **cortar 10%** (R17: guardar as duas versões), `wc -w` sem as indicações, ler a última frase seguida da primeira.
- **Mapa das cenas:** cena · segundos · lugar · o que se passa · nível · como entra · mudanças gastas (10 no máximo).

## 6. Formato do canal (R12)
- Coisa estranha no ecrã antes de 0,5 s. Aos 3 s há uma pergunta aberta.
- **Nada dirigido a quem vê no fim**, na voz, no ecrã ou no texto: nem pergunta, nem "Mándaselo", nem likes. Só a ponte, em legenda normal.
- Título "Y si…" ou "Y quién…", **uma** palavra em MAIÚSCULAS (a mais estranha), menos de 60 caracteres, sem emojis nem hashtags, sem contar a razão. Escrever 3.
- Sem sangue, armas usadas, violência gráfica, morte mostrada. 9:16, 30 fps.
- Personagens em 2D (Tomi, Nacho, Lu, don Ramón, Mateo e até 2 novas). **Tudo no plano principal em Sculta, escrito pelo Opus** (`motor/sculta/BRIEF.md`). Um cenário novo ou mais por vídeo. Movimento e luz ligados. Efeitos, passagens e fundos prontos só se a história pedir.
- Ninguém dentro de objetos nem tapado; nada atravessa nada, nem a câmara nas viagens.
- Frame 0 = capa = último frame. Título no terço de cima. Legendas de 1–2 palavras, nunca sobre olhos ou boca.

## 7. Verificação A, antes da voz (com a prova ao lado)
1. R1 a R9, R13, R14, R16 e R17, uma a uma. Seis perguntas respondidas só com frases do guião: quem é e o que quer? o que é estranho? o que correu mal e porquê? porque fez cada um o que fez? o que se descobre? porque acaba assim?
2. **Leitores de fora** (Agent, model haiku ou sonnet, só com o texto do guião): dois leem tudo e contam a história e o que não perceberam; dois leem só até aos 22 s e dão 3 finais; dois até aos 48 s e dão 3 finais. Se a história sair errada ou o nosso final aparecer, corrigir e repetir com leitores novos.
3. Palavras, pausas, mapa com 10 mudanças ou menos, cada nível com a falha que o causa, ponto 6.

**Quando falha:** duas frases → tirar um lugar, nome ou poder; depois outra razão; depois outra ideia. Cena solta → cortar. Adivinha-se aos 22 s → mudar a pista; aos 48 s → tirar a última. Já existe → outra premissa do mesmo estilo. Revelação com explicação → outra imagem. Nada piora aos 4–12 s → trazer para os 6 s a cena mais forte. Um momento sem dúvida aberta → abrir a seguinte uma frase mais cedo. Dúvida sem resposta → responder-lhe ou tirá-la. Depois de mudar o enredo, a verificação A começa do princípio. Mais em `guia/06-verificar.md`.

## 8. Voz e som
- Voz **sempre** Roberto, `kv8mm0O10LmmJ1KUHP4L`, `eleven_v4`, uma só take. Sem ela, parar. `voice.py`: `W`, `KEEP`, `SP=1`.
- Pausas: entre frases 0,25–0,45 s · depois do gancho 0,8–1 · quando corre mal 1–1,2 · antes da revelação 0,5–1 · depois 1–2 · onde a imagem conta 1,5–3. Passa de 75 s → cortar frases, nunca acelerar.
- **Música criada por cena** no ElevenLabs, nunca de repositório nem uma só do princípio ao fim. Primeiro a tabela com os segundos do `words.json`: entra · sai · nível · o que se sente, com **2 ou mais silêncios**. Pedido: instrumentos, andamento e intensidade, o mesmo tom em todas (Ré menor, cordas e piano), o dobro da duração, "constant steady volume, continuous, no fade". Nunca "playful, cartoon, pizzicato, marimba, tuba". Medir com `bash niv.sh` e usar só a parte cheia. Cortar em seco antes da pancada ou da revelação.
- 3 sons fortes no máximo. Efeitos só para o que se vê, no frame certo. Chuva, fogo e vento em `AMB`. **`voicecheck` OK nas três linhas**; não baixar os limites. −14 LUFS.

## 9. Imagem, verificações B e C
**B, antes do render:** `planos.py` passa · folha com o meio de cada plano **e de cada viagem**: uma coisa importante, percebida em 1 s, nada atravessado · stills dos 4 aos 12 s · um still de cada nível lado a lado, com o Tomi visível · frame 0 (R14, não mostra o final) e último · pistas visíveis sem saltarem · legendas fora das caras · a revelação percebe-se sem legenda · a história conta-se só com a folha · tirado o que não faz falta (R17).
**C, no mp4:** 70–75 s · `ritmo.py` 12 ou menos · voicecheck · −14 LUFS · música presente e a zero onde a tabela diz · 1 s de silêncio antes do nível 4 · frame 0 = capa = último · sem frames pretos · folha com 3 frames por segundo e legendas (`hoja.sh`) vista toda.
Guardar mp4, capa.png e `motor/` sem frames em `/mnt/project-files/sus-world/<data>-<slug>/`.

## 10. Agendar, sem perguntar
1. Ver outra vez os três calendários. Se a data mudou e o tema já não é da época, não agendar e avisar.
2. `sus-world-media` (add_repo com push): `videos/<slug>.mp4` e `covers/<slug>.png` em main, menos de 100 MB, do render original. Confirmar que os dois endereços raw descarregam.
3. **Texto:** título, linha em branco, 1 ou 2 frases em espanhol: o que acontece no começo, com as palavras que alguém pesquisa, e "Una historia corta de misterio y miedo, en dibujos animados." adaptada. Nunca a razão nem uma pista. Sem perguntas, pedidos ou hashtags.
4. **YouTube:** `python3 motor/yt_enviar.py enviar v.mp4 --capa capa.png --titulo "..." --texto t.txt --quando AAAA-MM-DDT00:00` (hora de Lisboa, capa até 2 MB, t.txt com o texto do ponto 3). Nunca também pelo Metricool. Se der erro: correr `lista` antes de repetir; se faltar uma chave ou for recusada, agendar os outros dois canais e dizer ao Bruno qual é, sem a pedir no chat. **Instagram:** Metricool `createScheduledPost` só com Instagram, media raw, `videoThumbnailUrl` raw da capa, REEL, showReelOnFeed true.
5. **TikTok:** Buffer, canal 6b082aec8541f09ecbaf049e: `upload_asset` (url raw) → `create_post` automatic, customScheduled, dueAt, metadata.tiktok.title, thumbnailOffset 0. Buffer cheio (10) → Metricool, à parte: videoCoverMilliseconds 0, PUBLIC_TO_EVERYONE. Nunca nos dois.
6. **NUNCA marcar como gerado por IA:** deixar de fora isAiGenerated, isAiGeneratedContent e isAigc (pedido do Bruno).
7. Confirmar: YouTube com `python3 motor/yt_enviar.py lista` (private, com a data em "sai"), Instagram no Metricool, TikTok no Buffer.

## 11. Registar
- **Memória:** tema `[estilo · categoria · mecanismo · sítio]`, emoção, pasta do motor em `topics-done`; data e ids em `publishing`; DONE em `trends`; linha nova em `results`.
- **Skill (main):** linha no topo de `referencias/temas.md` com o estilo a negrito e a fila riscada; `referencias/resultados.md`; o guião em `referencias/guioes.md`; cenário novo em `motor/cenarios-extra/<nome>/` com README curto; função nova em `motor/API.md`; erro novo em `guia/08-erros.md`. Não criar regras sem o Bruno pedir. Nunca chaves, vozes, músicas, mp4 nem frames.
- **Sem lembretes para mais tarde:** quem confirma este vídeo é a tarefa de amanhã (ponto 2).
- Mensagem final curta: título, data, história em duas frases, o que se aprendeu, vídeo e capa em anexo. O que não se ouviu ao ouvido, diz-se.

**Se algo falhar** (voz, render, repositório de media, um calendário): parar, não agendar nada incompleto, dizer o que falta. Se falhar um só canal, dizer qual e não repetir os outros.
