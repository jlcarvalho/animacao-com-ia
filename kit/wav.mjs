// Lê e escreve WAV de 16 bits, para emendar as falas sem depender de mais uma ferramenta.
import fs from 'node:fs';

export function lerWav(arquivo) {
  const b = fs.readFileSync(arquivo);
  if (b.toString('latin1', 0, 4) !== 'RIFF') throw new Error(`${arquivo} não é um WAV`);
  let i = 12, canais = 1, taxa = 24000, bits = 16, formato = 1, dados = null;
  while (i + 8 <= b.length) {
    const nome = b.toString('latin1', i, i + 4), tam = b.readUInt32LE(i + 4), c = i + 8;
    if (nome === 'fmt ') { formato = b.readUInt16LE(c); canais = b.readUInt16LE(c + 2); taxa = b.readUInt32LE(c + 4); bits = b.readUInt16LE(c + 14); }
    if (nome === 'data') { dados = b.subarray(c, Math.min(b.length, c + tam)); break; }
    i = c + tam + (tam % 2);
  }
  if (!dados || formato !== 1 || bits !== 16) throw new Error(`${arquivo}: preciso de WAV PCM de 16 bits`);
  const n = Math.floor(dados.length / 2 / canais), s = new Float32Array(n);
  for (let k = 0; k < n; k++) s[k] = dados.readInt16LE(k * 2 * canais) / 32768;
  return { taxa, amostras: s };
}

export function escreverWav(arquivo, amostras, taxa) {
  const b = Buffer.alloc(44 + amostras.length * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + amostras.length * 2, 4); b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(taxa, 24);
  b.writeUInt32LE(taxa * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36);
  b.writeUInt32LE(amostras.length * 2, 40);
  for (let k = 0; k < amostras.length; k++) b.writeInt16LE(Math.max(-1, Math.min(1, amostras[k])) * 32767, 44 + k * 2);
  fs.writeFileSync(arquivo, b);
}

// Onde a voz de fato começa e termina: corta pelo som, não pelo tempo que a ferramenta informa.
export function bordas({ amostras, taxa }, { limiar = 0.012, folga = 0.03 } = {}) {
  const janela = Math.round(taxa * 0.01);
  const forte = (i) => { let m = 0; for (let k = i; k < Math.min(i + janela, amostras.length); k++) m = Math.max(m, Math.abs(amostras[k])); return m > limiar; };
  let a = 0, z = amostras.length;
  while (a < amostras.length && !forte(a)) a += janela;
  while (z > a && !forte(Math.max(0, z - janela))) z -= janela;
  return [Math.max(0, a - Math.round(folga * taxa)), Math.min(amostras.length, z + Math.round(folga * 2 * taxa))];
}
