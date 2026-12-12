# /// script
# requires-python = ">=3.10,<3.14"
# dependencies = ["torch>=2.6", "transformers>=4.45,<5", "numpy"]
# ///
"""O segundo ouvido: escreve as letras que escutou, sem tentar adivinhar a palavra.

O transcritor comum completa a palavra que a voz engoliu, porque conhece a língua.
Este modelo não tem essa esperteza, e por isso acusa o som que faltou.
Modelo: jonatasgrosman/wav2vec2-large-xlsr-53-portuguese (Apache-2.0, 1,3 GB).
"""
import json, sys
from pathlib import Path

import torch
from transformers import Wav2Vec2ForCTC, Wav2Vec2Processor, logging

from comum import ler16k

logging.set_verbosity_error()

NOME = "jonatasgrosman/wav2vec2-large-xlsr-53-portuguese"
pedido = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
proc = Wav2Vec2Processor.from_pretrained(NOME)
modelo = Wav2Vec2ForCTC.from_pretrained(NOME).eval()
saida = {}
for f in pedido["falas"]:
    with torch.no_grad():
        ids = modelo(proc(ler16k(f["wav"]), sampling_rate=16000, return_tensors="pt").input_values).logits.argmax(-1)
    saida[f["id"]] = proc.batch_decode(ids)[0]
print(json.dumps(saida, ensure_ascii=False))
