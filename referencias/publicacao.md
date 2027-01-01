# Publicação

Pedido do Bruno (2026-12-24): agendar cada vídeo novo para a próxima meia-noite livre (00:00 de Lisboa), sem perguntar, e dizer a data no fim.

## Passos
1. Ver os **três** calendários: YouTube `python3 motor/yt_enviar.py lista`, Metricool `getScheduledPosts` (blogId 8420812, Europe/Lisbon) e Buffer `list_posts` (org 6b082097b1b925c96ec42369, status scheduled). Um dia só está livre se não tiver vídeo em nenhum. Repetir mesmo antes de agendar.
2. Enviar para o repositório público `sus-world-media`, em `main`: `videos/<slug>.mp4` e `covers/<slug>.png` (1080x1920). Confirmar que os dois links descarregam:
   `https://raw.githubusercontent.com/bm482423-lang/sus-world-media/main/videos/<slug>.mp4`
3. **YouTube pela ligação direta** (`motor/yt_enviar.py enviar`, ver abaixo), com os ficheiros mp4 e capa. **Instagram pelo Metricool** (`createScheduledPost`, só Instagram), com o link do mp4 em media e o da capa em `videoThumbnailUrl`.
   - Instagram: type REEL, showReelOnFeed true.
4. **TikTok pelo Buffer** (canal 6b082aec8541f09ecbaf049e): `upload_asset` com o link e depois `create_post`, schedulingType automatic, mode customScheduled, título em metadata.tiktok.title, thumbnailOffset 0.
5. Confirmar nos três. No dia seguinte, confirmar que saiu nos três canais e que a capa apareceu.

Texto em todos: **o título, uma linha em branco e uma ou duas frases sobre a história** (Bruno, 2026-12-28), para quem pesquisa e o YouTube perceberem o tema. Como se escrevem: [guia 04](../guia/04-guiao.md), "O texto da publicação". O campo do título (YouTube e TikTok) leva só o título. Sem pergunta nem "Mándaselo a…" (Bruno, 2026-12-27), sem "Comenta una palabra." nem hashtags. Nos posts que já estavam agendados a 2026-12-28 juntou-se a frase e manteve-se o resto do texto.

Mudar o texto de um post agendado: no Metricool, `updateScheduledPost` com o post inteiro (o id muda, o uuid não); no Buffer, `edit_post` só com `text`.

## YouTube pela ligação direta (`motor/yt_enviar.py`)
Escolha do Bruno (2026-12-30), porque o Metricool grátis passou a dar 4 vídeos de YouTube por mês. **É o caminho normal desde 2027-01-01:** o teste privado, com capa, entrou no canal Sus World nesse dia. Ver no primeiro vídeo agendado se ficou mesmo público à hora.
- Chaves nas variáveis do ambiente: `YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_REFRESH_TOKEN`. Nunca as mostrar, nem as pedir no chat.
- `python3 motor/yt_enviar.py quem` confirma que a chave é do canal Sus World.
- `python3 motor/yt_enviar.py enviar v.mp4 --capa c.png --titulo "..." --texto t.txt --quando 2027-01-02T00:00` envia e agenda (hora de Lisboa). O vídeo fica privado e é o YouTube que o publica à hora.
- `lista` mostra os 50 últimos, com a data; `mudar ID --quando ...` muda a data de um agendado.
- O programa recusa um título que já exista no canal. Se a capa falhar, não reenviar o vídeo.
- Só as conversas abertas depois de as chaves serem guardadas as veem. Chave em falta ou recusada: dizer ao Bruno qual é; ele troca-a na janela do ambiente, nunca no chat.
- Nunca o mesmo vídeo aqui e no Metricool: no Metricool fica só o Instagram.

## Regras
- Nunca dois vídeos no mesmo dia, nem o mesmo vídeo no mesmo canal pelos dois serviços.
- Pedido do Bruno: não marcar como gerado por IA. Deixar de fora `isAiGenerated`, `isAiGeneratedContent` e `isAigc`.
- O Metricool não tem "publicar agora": usar uma hora uns minutos à frente.

## Problemas conhecidos
| Problema | O que fazer |
|---|---|
| A capa não sobe no YouTube | O canal tem de estar verificado (youtube.com/verify). Senão, pô-la no YouTube Studio |
| TikTok ignora a capa | Só aceita em contas Business. Por isso o frame 0 é a capa |
| Buffer: "Scheduled posts limit reached" | O plano só aceita 10 posts agendados. Abre um lugar por dia, quando o vídeo da meia-noite sai: agendar o TikTok logo depois. Apareceu a 2026-12-25 |
| Metricool: limite diário de envios do YouTube | Aconteceu às 01:03 e resultou às 08:15 do mesmo dia. Não insistir entre as 00:00 e as 08:00 |
| Buffer: "requires additional permissions" | O Bruno tem de religar o Buffer em claude.ai/customize/connectors |
| Buffer: `list_posts` com vários estados juntos veio vazio, embora houvesse posts | Pedir só `["scheduled"]`. Uma lista vazia não prova que o dia está livre |
| Vídeo com mais de 100 MB | O GitHub não aceita. Comprimir para cerca de 90 MB |

O primeiro vídeo curto agendado pelo Metricool sai a 2026-12-25 às 00:00. Falta confirmar se correu bem e se as capas apareceram.

## Série de Shorts no YouTube (escolha do Bruno, 2026-12-27)
A 2026-12-27 o Studio ainda não dava ao canal a opção de séries (nem "Novo programa" em Criar, nem funcionalidades de programa nas opções da playlist). Ficou pronta uma playlist **privada**, "Sus World: historias de Tomi" (`PLRuSJfcmL2A4`), com os 11 Shorts de histórias publicados até essa data.
- Quando a opção aparecer (Conteúdo > Playlists > Opções): ativá-la, juntar os Shorts em falta e só então pôr a playlist pública. Só Shorts, nunca as compilações, senão deixa de contar como série.
- O Studio abre no canal pessoal: mudar para Sus World no menu da conta e voltar ao pessoal no fim.
