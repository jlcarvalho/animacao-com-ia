# /// script
# requires-python = ">=3.10"
# dependencies = ["edge-tts==7.4.2"]
# ///
"""Vozes da Microsoft, como a Antonio, pelo serviço de leitura do navegador Edge.

Grátis e sem conta, mas precisa de internet: o texto vai para a Microsoft.
Não é um serviço contratado. Antes de publicar, confira se a licença serve para o seu projeto.
As mesmas vozes existem na Azure, com conta e contrato.
  "voz": {"motor": "edge", "nome": "pt-BR-AntonioNeural"}
"""
import asyncio, json, subprocess, sys
from pathlib import Path

import edge_tts

from comum import casar, guardar

TAXA = 24000


def som(s):
    return "".join(c for c in s.lower() if c.isalnum())


async def falar(texto, voz):
    ritmo = f"{round((float(voz['velocidade']) - 1) * 100):+d}%"
    for tentativa in range(1, 5):
        try:
            audio, ditas = b"", []
            async for x in edge_tts.Communicate(texto, voz.get("nome") or "pt-BR-AntonioNeural", rate=ritmo, boundary="WordBoundary").stream():
                if x["type"] == "audio":
                    audio += x["data"]
                elif som(x["text"]):
                    ditas.append((som(x["text"]), x["offset"] / 1e7, (x["offset"] + x["duration"]) / 1e7))
            if ditas:
                return audio, ditas
            erro = "a voz voltou sem o tempo das palavras"
        except ValueError:
            raise SystemExit(f"Não existe a voz \"{voz['nome']}\" neste serviço. Confira o campo \"nome\" no roteiro.json.")
        except Exception as e:  # rede, ou o serviço fora do ar
            erro = str(e) or type(e).__name__
        await asyncio.sleep(1.5 * tentativa)
    raise SystemExit(f"O serviço de voz do Edge não respondeu: {erro}\nEle sai do ar de vez em quando. Tente mais tarde, ou use o motor kokoro.")


async def main():
    pedido = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    for fala in pedido["falas"]:
        fichas = fala["fala"].split()
        audio, ditas = await falar(" ".join(fichas).replace("+", " "), pedido["voz"])
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", "-", "-ac", "1", "-ar", str(TAXA), "-c:a", "pcm_s16le", fala["wav"]], input=audio, check=True)
        guardar(fala, casar([som(p) for p in fichas], ditas))
        print(f"  {fala['id']}: {ditas[-1][2]:.1f} s", file=sys.stderr)


asyncio.run(main())
