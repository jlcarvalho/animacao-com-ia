# /// script
# requires-python = ">=3.10,<3.14"
# dependencies = ["faster-whisper>=1.1"]
# ///
"""Transcreve cada fala sem saber o roteiro e devolve o texto ouvido, em JSON."""
import json, logging, sys
from pathlib import Path

import ctranslate2
from faster_whisper import WhisperModel

from comum import ler16k

ctranslate2.set_log_level(logging.ERROR)

pedido = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
modelo = WhisperModel(pedido.get("modelo", "small"), device="cpu", compute_type="int8")
saida = {}
for f in pedido["falas"]:
    partes, _ = modelo.transcribe(ler16k(f["wav"]), language=pedido["idioma"][:2], beam_size=5, condition_on_previous_text=False)
    saida[f["id"]] = " ".join(p.text.strip() for p in partes)
print(json.dumps(saida, ensure_ascii=False))
