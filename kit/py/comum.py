"""Peças que os programas de voz dividem: baixar modelo com conferência e casar listas."""
import hashlib, json, os, sys, urllib.request
from pathlib import Path

CACHE = Path(os.environ.get("ANIMACAO_CACHE", Path.home() / ".cache" / "animacao-com-ia"))


def baixar(url, sha256, nome):
    """Baixa uma vez e guarda. Se o arquivo não bate com a impressão digital, não usa."""
    destino = CACHE / nome
    if destino.exists():
        return destino
    CACHE.mkdir(parents=True, exist_ok=True)
    parcial = destino.with_suffix(".parcial")
    print(f"  baixando {nome} (só na primeira vez)", file=sys.stderr)
    h, feito = hashlib.sha256(), 0
    with urllib.request.urlopen(url) as r, open(parcial, "wb") as f:
        total = int(r.headers.get("content-length") or 0)
        while pedaco := r.read(1 << 20):
            f.write(pedaco)
            h.update(pedaco)
            feito += len(pedaco)
            if total and sys.stderr.isatty():
                print(f"\r  {feito / 1e6:.0f} de {total / 1e6:.0f} MB", end="", file=sys.stderr)
    if sys.stderr.isatty():
        print(file=sys.stderr)
    if h.hexdigest() != sha256:
        parcial.unlink()
        raise SystemExit(f"{nome}: o arquivo baixado não é o esperado. Não vou usar.")
    parcial.rename(destino)
    return destino


def ler16k(arquivo):
    """O áudio como os modelos de escuta querem: mono, 16 mil amostras por segundo."""
    import subprocess

    import numpy as np

    cru = subprocess.run(["ffmpeg", "-v", "error", "-i", str(arquivo), "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], check=True, stdout=subprocess.PIPE).stdout
    return np.frombuffer(cru, dtype="<i2").astype("float32") / 32768


def acelerar(arquivo, tempos, velocidade):
    """Muda a velocidade sem mudar o tom, e acerta o tempo das palavras."""
    import subprocess

    v = float(velocidade)
    if v == 1:
        return tempos
    arquivo = Path(arquivo)
    novo = arquivo.with_suffix(".novo.wav")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(arquivo), "-af", f"atempo={v}", "-c:a", "pcm_s16le", str(novo)], check=True)
    novo.replace(arquivo)
    return [(a / v, b / v) for a, b in tempos]


def distancia(a, b):
    """Quantas trocas separam a de b (Levenshtein)."""
    d = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        ant, d[0] = d[0], i
        for j, y in enumerate(b, 1):
            ant, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, ant + (x != y))
    return d[-1]


def casar(palavras, grupos, junta=4, parte=9):
    """Liga cada palavra do texto aos trechos de som que a dizem.

    palavras: lista de sons esperados, um por palavra do texto.
    grupos: lista de (som, inicio, fim) que a voz de fato disse.
    A voz às vezes cola palavras ("de um") e às vezes uma palavra vira várias ("1902").
    Devolve (inicio, fim) para cada palavra.
    """
    n, m, inf = len(palavras), len(grupos), 1e9
    custo = [[inf] * (m + 1) for _ in range(n + 1)]
    veio = {}
    custo[0][0] = 0
    passos = [(1, 1)] + [(k, 1) for k in range(2, junta + 1)] + [(1, k) for k in range(2, parte + 1)]
    for i in range(n + 1):
        for j in range(m + 1):
            if custo[i][j] >= inf:
                continue
            for a, b in passos:
                if i + a > n or j + b > m:
                    continue
                esperado = "".join(palavras[i : i + a])
                dito = "".join(g[0] for g in grupos[j : j + b])
                c = custo[i][j] + distancia(esperado, dito) + 0.1 * (a + b - 2)
                if c < custo[i + a][j + b]:
                    custo[i + a][j + b] = c
                    veio[i + a, j + b] = (a, b)
    if custo[n][m] >= inf:
        # Não casou: divide o tempo pelo tamanho das palavras. Aproximado, e avisado.
        print("  aviso: tempos aproximados nesta fala", file=sys.stderr)
        ini, fim = grupos[0][1], grupos[-1][2]
        return repartir(palavras, ini, fim)
    saida, i, j = [], n, m
    while i:
        a, b = veio[i, j]
        saida = repartir(palavras[i - a : i], grupos[j - b][1], grupos[j - 1][2]) + saida
        i, j = i - a, j - b
    return saida


def repartir(palavras, ini, fim):
    pesos = [max(len(p), 1) for p in palavras]
    t, saida = ini, []
    for p in pesos:
        d = (fim - ini) * p / sum(pesos)
        saida.append((t, t + d))
        t += d
    return saida


def guardar(fala, tempos):
    """Grava o tempo das palavras ao lado do áudio da fala."""
    dados = {
        "chave": fala["chave"],
        "fala": fala["fala"],
        "palavras": [{"inicio": round(float(a), 3), "fim": round(float(b), 3)} for a, b in tempos],
    }
    Path(fala["json"]).write_text(json.dumps(dados, ensure_ascii=False), encoding="utf-8")
