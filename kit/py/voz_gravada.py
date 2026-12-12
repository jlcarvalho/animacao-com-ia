# /// script
# requires-python = ">=3.10,<3.14"
# dependencies = ["faster-whisper>=1.1", "numpy"]
# ///
"""Sua voz: grave uma fala por arquivo em audio/gravado/<id>.wav (ou .m4a, .mp3).

O programa converte o áudio e descobre quando você diz cada palavra.
"""
import json, logging, re, subprocess, sys, unicodedata
from pathlib import Path

import ctranslate2
from faster_whisper import WhisperModel

from comum import acelerar, casar, guardar, ler16k

ctranslate2.set_log_level(logging.ERROR)


def som(s):
    s = unicodedata.normalize("NFD", s.lower())
    return re.sub(r"[^a-z0-9]", "", s)


pedido = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
origem = Path(pedido["pasta"]) / "audio" / "gravado"
modelo = WhisperModel(pedido["voz"].get("transcritor", "small"), device="cpu", compute_type="int8")
for fala in pedido["falas"]:
    achados = sorted(p for p in origem.glob(fala["id"] + ".*") if p.suffix.lower() in {".wav", ".m4a", ".mp3", ".aac", ".flac", ".ogg"})
    if not achados:
        raise SystemExit(f"Falta gravar a fala {fala['id']} em {origem}/{fala['id']}.wav\n  Texto: {fala['fala'].replace('+', ' ')}")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(achados[0]), "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", fala["wav"]], check=True)
    partes, _ = modelo.transcribe(ler16k(fala["wav"]), language=pedido["idioma"][:2], word_timestamps=True, initial_prompt=fala["fala"].replace("+", " "))
    grupos = [(som(w.word), w.start, w.end) for p in partes for w in p.words if som(w.word)]
    if not grupos:
        raise SystemExit(f"Não ouvi nada na fala {fala['id']}. Confira o arquivo {achados[0]}.")
    tempos = casar([som(p) for p in fala["fala"].split()], grupos)
    guardar(fala, acelerar(fala["wav"], tempos, pedido["voz"]["velocidade"]))
    print(f"  {fala['id']}: ok", file=sys.stderr)
