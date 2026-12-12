// voz.mjs: do roteiro para o áudio, com o tempo de cada palavra.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { lerWav, escreverWav, bordas } from './wav.mjs';
import { lerJson } from './ler.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url));

export function lerRoteiro(pasta) {
  const arquivo = path.join(pasta, 'roteiro.json');
  if (!fs.existsSync(arquivo)) throw new Error(`Não achei ${arquivo}`);
  const r = lerJson(arquivo);
  const ids = new Set();
  for (const f of r.falas) {
    if (!f.id || !f.texto) throw new Error('Toda fala precisa de "id" e "texto"');
    if (ids.has(f.id)) throw new Error(`O id "${f.id}" aparece duas vezes`);
    ids.add(f.id);
    const a = f.texto.trim().split(/\s+/), b = (f.fala ?? f.texto).trim().split(/\s+/);
    // A legenda e a fala andam juntas, palavra por palavra. "1902," ↔ "mil+novecentos+e+dois,"
    if (a.length !== b.length) {
      throw new Error(`Fala ${f.id}: a legenda tem ${a.length} palavras e a fala tem ${b.length}.\n  Junte com + o que vira uma palavra só na legenda: mil+novecentos+e+dois`);
    }
  }
  return r;
}

// Programas em Python rodam com uv, que baixa o que falta na primeira vez.
export function python(script, args, { aoVivo = true } = {}) {
  return new Promise((ok, falha) => {
    const p = spawn('uv', ['run', '--quiet', path.join(AQUI, 'py', script), ...args], { stdio: ['ignore', 'pipe', aoVivo ? 'inherit' : 'pipe'] });
    let s = '';
    p.stdout.on('data', (d) => (s += d));
    p.on('error', (e) => falha(new Error(e.code === 'ENOENT' ? 'Não achei o "uv". Rode: npm run doutor' : e.message)));
    p.on('close', (c) => (c === 0 ? ok(s) : falha(new Error(`${script} falhou (código ${c})`))));
  });
}

export async function gerarVoz(pasta, { refazer = false } = {}) {
  const r = lerRoteiro(pasta);
  const voz = { motor: 'kokoro', ...(r.voz?.motor && r.voz.motor !== 'kokoro' ? {} : { nome: 'pm_alex' }), velocidade: 1, ...r.voz };
  const dir = path.join(pasta, 'audio', 'falas');
  fs.mkdirSync(dir, { recursive: true });

  // Cada fala tem uma impressão digital. Só regrava o que mudou.
  const dita = (f) => f && (f.fala ?? f.texto).trim();
  const pedidos = r.falas.map((f, i) => {
    const fala = dita(f);
    const chave = crypto.createHash('sha1').update(JSON.stringify(f.tom ? [voz, fala, f.tom] : [voz, fala])).digest('hex').slice(0, 12);
    // antes e depois: a voz paga lê a fala vizinha para a entonação emendar.
    return { id: f.id, texto: f.texto.trim(), fala, tom: f.tom, antes: dita(r.falas[i - 1]), depois: dita(r.falas[i + 1]), chave, wav: path.resolve(dir, `${f.id}.wav`), json: path.resolve(dir, `${f.id}.json`) };
  });
  const pronta = (p) => !refazer && fs.existsSync(p.wav) && fs.existsSync(p.json) && JSON.parse(fs.readFileSync(p.json, 'utf8')).chave === p.chave;
  const faltam = pedidos.filter((p) => !pronta(p));
  console.log(`  ${pedidos.length - faltam.length} falas prontas, ${faltam.length} para gravar (${[voz.motor, voz.nome].filter(Boolean).join(', ')})`);
  if (faltam.length) {
    const lista = path.join(dir, 'pedido.json');
    fs.writeFileSync(lista, JSON.stringify({ voz, idioma: r.idioma ?? 'pt-br', pasta: path.resolve(pasta), falas: faltam }, null, 1));
    const motores = { kokoro: 'voz_kokoro.py', edge: 'voz_edge.py', elevenlabs: 'voz_elevenlabs.py', gravada: 'voz_gravada.py' };
    if (!motores[voz.motor]) throw new Error(`Motor de voz desconhecido: ${voz.motor}. Use ${Object.keys(motores).join(', ')}.`);
    await python(motores[voz.motor], [lista]);
    fs.rmSync(lista);
  }
  return montarVoz(pasta, r, pedidos);
}

// Emenda as falas com as pausas do roteiro e escreve o tempos.json que a cena lê.
export function montarVoz(pasta, r, pedidos) {
  const pausaPadrao = r.pausa ?? 0.16;
  let taxa = null, agora = r.respiro ?? 0.15;
  const pedacos = [], falas = [];
  for (const p of pedidos) {
    const w = lerWav(p.wav);
    taxa ??= w.taxa;
    if (w.taxa !== taxa) throw new Error('As falas têm taxas diferentes. Regrave com: npm run voz -- <pasta> --refazer');
    const [a, z] = bordas(w), corte = a / taxa, dura = (z - a) / taxa;
    const { palavras } = JSON.parse(fs.readFileSync(p.json, 'utf8'));
    const legenda = p.texto.split(/\s+/);
    falas.push({
      id: p.id, texto: p.texto, inicio: +agora.toFixed(3), fim: +(agora + dura).toFixed(3),
      palavras: legenda.map((texto, i) => ({
        texto,
        inicio: +(agora + Math.max(0, palavras[i].inicio - corte)).toFixed(3),
        fim: +(agora + Math.min(dura, Math.max(0, palavras[i].fim - corte))).toFixed(3),
      })),
    });
    pedacos.push([Math.round(agora * taxa), w.amostras.subarray(a, z)]);
    const f = r.falas.find((x) => x.id === p.id);
    agora += dura + (f.pausa ?? pausaPadrao);
  }
  const duracao = +(falas.at(-1).fim + (r.sobra ?? 0.9)).toFixed(3);
  const tudo = new Float32Array(Math.ceil(duracao * taxa));
  for (const [i, s] of pedacos) for (let k = 0; k < s.length && i + k < tudo.length; k++) tudo[i + k] += s[k];
  escreverWav(path.join(pasta, 'audio', 'voz.wav'), tudo, taxa);
  fs.writeFileSync(path.join(pasta, 'tempos.json'), JSON.stringify({ idioma: r.idioma ?? 'pt-br', duracao, falas }, null, 1));
  const palavras = falas.reduce((n, f) => n + f.palavras.length, 0);
  return { duracao, falas: falas.length, palavras, ritmo: +(palavras / (falas.at(-1).fim - falas[0].inicio)).toFixed(2) };
}
