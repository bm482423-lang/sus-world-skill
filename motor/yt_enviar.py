#!/usr/bin/env python3
"""Envia e agenda videos no YouTube pela API oficial (so biblioteca padrao).

  python3 motor/yt_enviar.py quem
  python3 motor/yt_enviar.py lista
  python3 motor/yt_enviar.py enviar v.mp4 --capa c.png --titulo "..." --texto t.txt --quando 2027-01-02T00:00
  python3 motor/yt_enviar.py enviar v.mp4 --titulo "..." --texto t.txt --privado      (teste)
  python3 motor/yt_enviar.py mudar ID --quando 2027-01-03T00:00

Horas de Lisboa. Le YT_CLIENT_ID, YT_CLIENT_SECRET e YT_REFRESH_TOKEN do ambiente
e nunca os mostra. Recusa se o canal nao for o Sus World ou se o titulo ja existir.
"""
import argparse, json, mimetypes, os, sys, time
import urllib.error, urllib.parse, urllib.request
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

TOKEN = os.environ.get("YT_TOKEN_URL", "https://oauth2.googleapis.com/token")
BASE = os.environ.get("YT_BASE_URL", "https://www.googleapis.com")
API = BASE + "/youtube/v3/"
CANAL = "sus world"
PARTE = 8 * 1024 * 1024
LISBOA = ZoneInfo("Europe/Lisbon")


class Semredirecionar(urllib.request.HTTPRedirectHandler):
    # 308 aqui quer dizer "continua a enviar", nao e um redirecionamento.
    def redirect_request(self, *a, **k):
        return None


ABRIR = urllib.request.build_opener(Semredirecionar).open


def pedir(metodo, url, corpo=None, cab=None):
    """Devolve (estado, cabecalhos, bytes). Nao levanta erro em 4xx/5xx."""
    r = urllib.request.Request(url, data=corpo, method=metodo, headers=cab or {})
    try:
        with ABRIR(r, timeout=300) as x:
            return x.status, x.headers, x.read()
    except urllib.error.HTTPError as e:
        return e.code, e.headers, e.read()


def erro(oque, estado, corpo):
    try:
        e = json.loads(corpo)["error"]
        msg = e if isinstance(e, str) else e.get("message", "")
    except Exception:
        msg = corpo[:300].decode("utf-8", "replace")
    if msg == "invalid_grant":
        msg += " (a autorizacao caducou ou foi retirada: e preciso criar um YT_REFRESH_TOKEN novo)"
    sys.exit(f"ERRO {oque}: HTTP {estado} {msg}")


def entrar():
    nomes = ("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN")
    falta = [n for n in nomes if not os.environ.get(n, "").strip()]
    if falta:
        sys.exit("ERRO: faltam no ambiente: " + ", ".join(falta))
    ident, segredo, renovar = (os.environ[n].strip() for n in nomes)
    s, _, b = pedir("POST", TOKEN, urllib.parse.urlencode({
        "client_id": ident, "client_secret": segredo,
        "refresh_token": renovar, "grant_type": "refresh_token"}).encode())
    if s != 200:
        erro("ao entrar", s, b)
    return {"Authorization": "Bearer " + json.loads(b)["access_token"]}


def api(cab, metodo, caminho, params, corpo=None):
    c = dict(cab)
    if corpo is not None:
        corpo = json.dumps(corpo).encode()
        c["Content-Type"] = "application/json"
    s, _, b = pedir(metodo, API + caminho + "?" + urllib.parse.urlencode(params), corpo, c)
    if s >= 300:
        erro(caminho, s, b)
    return json.loads(b)


def canal(cab):
    itens = api(cab, "GET", "channels", {"part": "snippet,contentDetails", "mine": "true"}).get("items")
    if not itens:
        sys.exit("ERRO: esta conta nao tem canal")
    c = itens[0]
    if CANAL not in c["snippet"]["title"].casefold():
        sys.exit(f"ERRO: a chave esta ligada ao canal \"{c['snippet']['title']}\", nao ao Sus World")
    return c


def recentes(cab, c):
    lista = c["contentDetails"]["relatedPlaylists"]["uploads"]
    r = api(cab, "GET", "playlistItems", {"part": "contentDetails", "playlistId": lista, "maxResults": 50})
    ids = [i["contentDetails"]["videoId"] for i in r.get("items", [])]
    if not ids:
        return []
    return api(cab, "GET", "videos", {"part": "snippet,status", "id": ",".join(ids)}).get("items", [])


def hora(texto):
    try:
        d = datetime.fromisoformat(texto)
    except ValueError:
        sys.exit("ERRO: --quando tem de ser AAAA-MM-DDTHH:MM")
    if d.tzinfo is None:
        d = d.replace(tzinfo=LISBOA)
    if d < datetime.now(timezone.utc) + timedelta(minutes=5):
        sys.exit("ERRO: --quando ja passou ou falta menos de 5 minutos")
    return d.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def mostrar(v):
    p = v["status"].get("publishAt")
    quando = datetime.fromisoformat(p.replace("Z", "+00:00")).astimezone(LISBOA).strftime("%Y-%m-%d %H:%M") if p else "-"
    print(f"{v['id']}  {v['status']['privacyStatus']:8}  sai: {quando:16}  {v['snippet']['title']}")


def carregar(cab, ficheiro, meta):
    tam = os.path.getsize(ficheiro)
    s, h, b = pedir("POST", BASE + "/upload/youtube/v3/videos?" + urllib.parse.urlencode(
        {"uploadType": "resumable", "part": "snippet,status", "notifySubscribers": "false"}),
        json.dumps(meta).encode(),
        {**cab, "Content-Type": "application/json; charset=UTF-8",
         "X-Upload-Content-Type": "video/mp4", "X-Upload-Content-Length": str(tam)})
    if s != 200:
        erro("ao comecar o envio", s, b)
    destino, pos, falhas = h["Location"], 0, 0
    with open(ficheiro, "rb") as f:
        while True:
            f.seek(pos)
            dados = f.read(PARTE)
            if dados:
                faixa = f"bytes {pos}-{pos + len(dados) - 1}/{tam}"
            else:
                faixa = f"bytes */{tam}"
            try:
                s, h, b = pedir("PUT", destino, dados, {**cab, "Content-Type": "video/mp4", "Content-Range": faixa})
            except OSError:
                s = 0
            if s in (0, 500, 502, 503, 504):
                falhas += 1
                if falhas > 6:
                    sys.exit("ERRO: o envio parou. Ver com 'lista' se o video entrou antes de repetir")
                time.sleep(2 ** falhas)
                # perguntar onde ficou, para nunca enviar duas vezes
                try:
                    s, h, b = pedir("PUT", destino, b"", {**cab, "Content-Range": f"bytes */{tam}"})
                except OSError:
                    continue
            if s in (200, 201):
                return json.loads(b)["id"]
            if s == 308:
                r = h.get("Range")
                novo = int(r.rsplit("-", 1)[1]) + 1 if r else 0
                if novo > pos:
                    falhas = 0
                pos = novo
            elif s not in (500, 502, 503, 504):
                erro("no envio", s, b)


def enviar(a):
    if bool(a.quando) == a.privado:
        sys.exit("ERRO: usar --quando ou --privado, um dos dois")
    texto = open(a.texto, encoding="utf-8").read().strip()
    if len(a.titulo) > 100:
        sys.exit("ERRO: o titulo passa dos 100 caracteres")
    if a.capa and os.path.getsize(a.capa) > 2 * 1024 * 1024:
        sys.exit("ERRO: a capa passa dos 2 MB")
    estado = {"privacyStatus": "private", "selfDeclaredMadeForKids": False}
    if a.quando:
        estado["publishAt"] = hora(a.quando)
    cab = entrar()
    c = canal(cab)
    for v in recentes(cab, c):
        if v["snippet"]["title"].strip().casefold() == a.titulo.strip().casefold():
            mostrar(v)
            sys.exit("ERRO: ja existe um video com este titulo; nada foi enviado")
    vid = carregar(cab, a.video, {
        "snippet": {"title": a.titulo, "description": texto, "categoryId": "24"},
        "status": estado})
    print("enviado: https://www.youtube.com/shorts/" + vid)
    if a.capa:
        with open(a.capa, "rb") as f:
            s, _, b = pedir("POST", BASE + "/upload/youtube/v3/thumbnails/set?videoId=" + vid, f.read(),
                            {**cab, "Content-Type": mimetypes.guess_type(a.capa)[0] or "image/png"})
        if s == 200:
            print("capa: ok")
        else:
            print(f"AVISO: o video entrou mas a capa nao (HTTP {s}). Nao reenviar o video. {b[:200].decode('utf-8', 'replace')}")
    v = api(cab, "GET", "videos", {"part": "snippet,status", "id": vid})["items"][0]
    mostrar(v)
    if a.quando and not v["status"].get("publishAt"):
        sys.exit("ERRO: o video entrou mas nao ficou agendado")


def mudar(a):
    quando = hora(a.quando)
    cab = entrar()
    canal(cab)
    itens = api(cab, "GET", "videos", {"part": "snippet,status", "id": a.id}).get("items")
    if not itens:
        sys.exit("ERRO: nao ha video com esse id")
    e = itens[0]["status"]
    if e["privacyStatus"] != "private":
        sys.exit("ERRO: o video ja e publico, nao se pode agendar")
    novo = {k: e[k] for k in ("embeddable", "license", "publicStatsViewable", "selfDeclaredMadeForKids", "containsSyntheticMedia") if k in e}
    novo.update(privacyStatus="private", publishAt=quando)
    api(cab, "PUT", "videos", {"part": "status"}, {"id": a.id, "status": novo})
    mostrar(api(cab, "GET", "videos", {"part": "snippet,status", "id": a.id})["items"][0])


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    s = p.add_subparsers(dest="c", required=True)
    s.add_parser("quem")
    s.add_parser("lista")
    e = s.add_parser("enviar")
    e.add_argument("video")
    e.add_argument("--capa")
    e.add_argument("--titulo", required=True)
    e.add_argument("--texto", required=True, help="ficheiro com a descricao")
    e.add_argument("--quando")
    e.add_argument("--privado", action="store_true")
    m = s.add_parser("mudar")
    m.add_argument("id")
    m.add_argument("--quando", required=True)
    a = p.parse_args()
    if a.c == "enviar":
        enviar(a)
    elif a.c == "mudar":
        mudar(a)
    else:
        cab = entrar()
        c = canal(cab)
        print("canal:", c["snippet"]["title"])
        if a.c == "lista":
            for v in recentes(cab, c):
                mostrar(v)


if __name__ == "__main__":
    main()
