# /// script
# requires-python = ">=3.10,<3.14"
# dependencies = ["kokoro-onnx==0.6.1", "soundfile>=0.12"]
# ///
"""Voz Kokoro: grátis, roda na sua máquina, e informa quando cada som é dito.

Modelo: Kokoro-82M (Apache-2.0), de hexgrad. Empacotado por kokoro-onnx (MIT).
Vozes em português do Brasil: pf_dora, pm_alex, pm_santa.
"""
import json, sys
from pathlib import Path

import onnxruntime
import soundfile as sf
from kokoro_onnx import Kokoro

from comum import baixar, casar, guardar

onnxruntime.set_default_logger_severity(3)  # só erros: os avisos dele não dizem nada útil aqui

BASE = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.1/"
MODELO = ("kokoro-v1.0.fp16.onnx", "f3a290d384fbb27966d462905c71a46cef9e5fd00516b40df32a0b4afe77ac96")
VOZES = ("voices-v1.0.bin", "bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d")
MUDOS = set(" .,;:!?—…\"()“”ˈˌː")


def som(s):
    return "".join(c for c in s if c not in MUDOS)


pedido = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
voz = pedido["voz"]
idioma = pedido["idioma"]
k = Kokoro(*(str(baixar(BASE + nome, sha, nome)) for nome, sha in (MODELO, VOZES)))

for fala in pedido["falas"]:
    fichas = fala["fala"].split()
    texto = " ".join(fichas).replace("+", " ")
    audio, taxa, tempos = k.create_timed(texto, voice=voz["nome"], speed=float(voz["velocidade"]), lang=idioma)
    grupos, atual = [], None
    for x in [*tempos, None]:
        if x is not None and x.phoneme != " ":
            atual = [x.phoneme if atual is None else atual[0] + x.phoneme, float(x.start) if atual is None else atual[1], float(x.end)]
        elif atual:
            if som(atual[0]):
                grupos.append((som(atual[0]), atual[1], atual[2]))
            atual = None
    esperado = [som(k.tokenizer.phonemize(p.replace("+", " "), lang=idioma)) for p in fichas]
    sf.write(fala["wav"], audio, taxa, subtype="PCM_16")
    guardar(fala, casar(esperado, grupos))
    print(f"  {fala['id']}: {len(audio) / taxa:.1f} s", file=sys.stderr)
