# /// script
# requires-python = ">=3.10"
# dependencies = []
# ///
"""Voz paga da ElevenLabs, com o tempo de cada letra devolvido pela própria API.

Precisa da variável ELEVENLABS_API_KEY e do id da voz em roteiro.json:
  "voz": {"motor": "elevenlabs", "nome": "<voice_id>"}
Cada fala aceita um "tom", em inglês: "curious", "amused", "whispers".
Gasta créditos a cada fala nova. Falas que não mudaram não são refeitas.
"""
import base64, json, os, sys, urllib.error, urllib.request, wave
from pathlib import Path

from comum import acelerar, guardar

TAXA = 24000


def limpo(fala):
    return " ".join(fala.split()).replace("+", " ")


def montar(fala, voz, idioma):
    """O pedido de uma fala. O texto vizinho vai junto só para a entonação emendar."""
    modelo = voz.get("modelo", "eleven_v4")
    texto = limpo(fala["fala"])
    corpo = {"text": f"[{fala['tom']}] {texto}" if fala.get("tom") else texto, "model_id": modelo}
    if modelo != "eleven_multilingual_v2":
        corpo["language_code"] = idioma[:2]
    if modelo != "eleven_v3":
        for campo, vizinha in (("previous_text", fala.get("antes")), ("next_text", fala.get("depois"))):
            if vizinha:
                corpo[campo] = limpo(vizinha)
    return corpo


def palavras_ditas(letras):
    """Cada palavra vai de um espaço ao outro. O que está entre colchetes é direção, e não fala."""
    ditas, atual, direcao = [], [], False
    for c, ini, fim in [*letras, (" ", 0, 0)]:
        if c == "[":
            direcao = True
        elif direcao:
            direcao = c != "]"
        elif not c.isspace():
            atual.append((ini, fim))
        elif atual:
            ditas.append((atual[0][0], atual[-1][1]))
            atual = []
    return ditas


def tempos_do_roteiro(fala, ditas):
    """As palavras juntas com + (mil+novecentos) são uma só na legenda."""
    tempos, i = [], 0
    for ficha in fala["fala"].split():
        n = len(ficha.replace("+", " ").split())
        tempos.append((ditas[i][0], ditas[i + n - 1][1]))
        i += n
    return tempos


def gravar(fala, voz, idioma, chave):
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{voz['nome']}/with-timestamps?output_format=pcm_{TAXA}",
        data=json.dumps(montar(fala, voz, idioma)).encode(), headers={"xi-api-key": chave, "content-type": "application/json"})
    try:
        r = json.load(urllib.request.urlopen(req))
    except urllib.error.HTTPError as e:
        raise SystemExit(f"ElevenLabs respondeu {e.code}: {e.read().decode()[:400]}")
    with wave.open(fala["wav"], "wb") as w:
        w.setnchannels(1), w.setsampwidth(2), w.setframerate(TAXA)
        w.writeframes(base64.b64decode(r["audio_base64"]))
    a = r["alignment"]
    letras = zip(a["characters"], a["character_start_times_seconds"], a["character_end_times_seconds"])
    tempos = tempos_do_roteiro(fala, palavras_ditas(letras))
    guardar(fala, acelerar(fala["wav"], tempos, voz["velocidade"]))


if __name__ == "__main__":
    chave = os.environ.get("ELEVENLABS_API_KEY")
    if not chave:
        raise SystemExit("Falta a variável ELEVENLABS_API_KEY. Guarde a chave no ambiente, nunca dentro do repositório.")
    pedido = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    if not pedido["voz"].get("nome"):
        raise SystemExit('Falta o código da voz em roteiro.json: "voz": { "motor": "elevenlabs", "nome": "<código>" }')
    for fala in pedido["falas"]:
        gravar(fala, pedido["voz"], pedido["idioma"], chave)
        print(f"  {fala['id']}: ok", file=sys.stderr)
