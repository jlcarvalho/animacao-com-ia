// trilha.mjs: uma trilha de fundo feita por código. Ninguém gravou, então ninguém cobra.
// Não vai ganhar prêmio: serve para dar chão à voz sem baixar modelo nem pagar licença.
import { acaso } from './palco.js';
import { escreverWav } from './wav.mjs';

const TAXA = 44100;
const nota = (n) => 440 * 2 ** ((n - 69) / 12); // número MIDI para frequência
// Acordes por compasso (número MIDI da nota mais grave + intervalos), andamento e jeito de tocar.
export const CLIMAS = {
  curioso: { bpm: 96, acordes: [[45, [0, 3, 7, 10]], [41, [0, 4, 7, 11]], [48, [0, 4, 7, 11]], [43, [0, 4, 7, 10]]], denso: 0.62 },
  tenso: { bpm: 76, acordes: [[38, [0, 3, 7]], [38, [0, 3, 8]], [34, [0, 4, 7]], [33, [0, 4, 7]]], denso: 0.4 },
  calmo: { bpm: 66, acordes: [[48, [0, 4, 7, 14]], [45, [0, 3, 7, 14]], [41, [0, 4, 7, 14]], [43, [0, 5, 7, 14]]], denso: 0.5 },
};

// Corda dedilhada (Karplus-Strong): um sopro de ruído que gira num laço e vai perdendo brilho.
function corda(saida, inicio, freq, dura, forca, sorte) {
  const n = Math.round(TAXA / freq), laco = Float32Array.from({ length: n }, () => sorte() * 2 - 1);
  for (let k = 1; k < n; k++) laco[k] = laco[k] * 0.35 + laco[k - 1] * 0.65; // ataque macio
  const total = Math.min(saida.length - inicio, Math.round(dura * TAXA)), perda = 0.996;
  for (let i = 0; i < total; i++) {
    const a = i % n, v = laco[a];
    laco[a] = (v + laco[(a + 1) % n]) * 0.5 * perda;
    saida[inicio + i] += v * forca * Math.min(1, (total - i) / 800);
  }
}

// Nota sustentada, sem harmônico agudo, para não brigar com a voz.
function colchao(saida, inicio, freq, dura, forca) {
  const total = Math.min(saida.length - inicio, Math.round(dura * TAXA));
  for (let i = 0; i < total; i++) {
    const t = i / TAXA, env = Math.min(1, t / 0.8, (dura - t) / 0.8);
    saida[inicio + i] += forca * env * (Math.sin(2 * Math.PI * freq * t) + 0.25 * Math.sin(2 * Math.PI * freq * 1.003 * t));
  }
}

export function gerarTrilha(arquivo, { clima = 'curioso', segundos = 60, semente = 1 } = {}) {
  const c = CLIMAS[clima];
  if (!c) throw new Error(`Clima desconhecido: ${clima}. Opções: ${Object.keys(CLIMAS).join(', ')}`);
  const sorte = acaso(semente), s = new Float32Array(Math.round(segundos * TAXA));
  const batida = 60 / c.bpm, compasso = batida * 4;
  for (let b = 0; b * compasso < segundos; b++) {
    const [base, ints] = c.acordes[b % c.acordes.length], t0 = b * compasso;
    const poe = (f, t, ...r) => { const i = Math.round(t * TAXA); if (i < s.length) f(s, i, ...r); };
    poe(colchao, t0, nota(base), compasso + 0.4, 0.16);
    poe(colchao, t0, nota(base + 12 + ints[1]), compasso + 0.4, 0.05);
    poe(colchao, t0, nota(base + 12 + ints[2]), compasso + 0.4, 0.05);
    // Dedilhado em colcheias, com notas que às vezes faltam, para não virar relógio.
    for (let k = 0; k < 8; k++) {
      if (k && sorte() > c.denso) continue;
      const n = base + 12 + ints[Math.floor(sorte() * ints.length)] + (sorte() > 0.7 ? 12 : 0);
      poe(corda, t0 + k * batida / 2 + sorte() * 0.012, nota(n), 1.8, 0.3 + sorte() * 0.18, sorte);
    }
  }
  let pico = 0; for (const v of s) pico = Math.max(pico, Math.abs(v));
  const fim = 2 * TAXA;
  for (let i = 0; i < s.length; i++) s[i] *= (0.5 / pico) * Math.min(1, i / 2000, (s.length - i) / fim);
  escreverWav(arquivo, s, TAXA);
  return { arquivo, clima, segundos };
}
