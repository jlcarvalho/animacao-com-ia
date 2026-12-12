// som.mjs: mistura voz, música e efeitos, e mede o resultado.
import fs from 'node:fs';
import path from 'node:path';
import { rodar } from './render.mjs';
import { lerRoteiro } from './voz.mjs';

// Volume percebido (LUFS) e pico real (dBTP), medidos pelo ffmpeg.
export async function medir(arquivo, filtro = '') {
  const { erro } = await rodar('ffmpeg', ['-hide_banner', '-nostats', '-i', arquivo, '-af', `${filtro}ebur128=peak=true`, '-f', 'null', '-']);
  const fim = erro.slice(erro.lastIndexOf('Summary:'));
  return { lufs: Number(/I:\s+(-?[\d.]+) LUFS/.exec(fim)?.[1]), pico: Number(/Peak:\s+(-?[\d.]+) dBFS/.exec(fim)?.[1]) };
}

// Quanto da energia da música está entre 1 e 4 kHz, onde mora a clareza da voz.
export async function espacoParaVoz(arquivo) {
  const rms = async (f) => Number(/RMS level dB:\s+(-?[\d.]+)/.exec((await rodar('ffmpeg', ['-hide_banner', '-nostats', '-i', arquivo, '-af', `${f}astats=measure_perchannel=none`, '-f', 'null', '-'])).erro)?.[1]);
  const tudo = await rms(''), faixa = await rms('highpass=f=1000:p=2,lowpass=f=4000:p=2,');
  return Math.round(100 * Math.pow(10, (faixa - tudo) / 10));
}

const acharTempo = (tempos, q) => {
  if (typeof q === 'number') return q;
  const limpa = (s) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
  const f = tempos.falas.find((x) => x.id === q.fala);
  if (!f) throw new Error(`Efeito aponta para a fala "${q.fala}", que não existe`);
  const p = q.palavra ? f.palavras.filter((x) => limpa(x.texto) === limpa(q.palavra))[(q.vez ?? 1) - 1] : null;
  if (q.palavra && !p) throw new Error(`Efeito: "${q.palavra}" não está na fala ${q.fala}`);
  return Math.max(0, (p ? (q.ate === 'fim' ? p.fim : p.inicio) : f.inicio) + (q.mais ?? 0));
};

export async function misturar(pasta, { alvo } = {}) {
  const r = lerRoteiro(pasta), t = r.trilha ?? {};
  alvo ??= t.volume ?? -14;
  const tempos = JSON.parse(fs.readFileSync(path.join(pasta, 'tempos.json'), 'utf8'));
  const voz = path.join(pasta, 'audio', 'voz.wav'), saida = path.join(pasta, 'audio', 'mistura.wav'), bruto = path.join(pasta, 'audio', 'bruto.wav');
  const mv = await medir(voz);
  const entradas = ['-i', voz], filtros = [], vias = [], relato = { voz: mv };

  // A voz fica em -18 LUFS antes da soma. Música e efeito são definidos em relação a ela.
  filtros.push(`[0:a]aformat=sample_rates=48000:channel_layouts=mono,highpass=f=70,volume=${(-18 - mv.lufs).toFixed(2)}dB,asplit=2[v][chave]`);
  vias.push('[v]');
  let n = 1;
  if (t.musica) {
    const m = path.join(pasta, t.musica.arquivo), mm = await medir(m);
    const ganho = -18 + (t.musica.abaixo ?? -15) - mm.lufs;
    relato.musica = { ...mm, abaixo: t.musica.abaixo ?? -15, entre1e4kHz: await espacoParaVoz(m) };
    entradas.push('-stream_loop', '-1', '-ss', String(t.musica.desde ?? 0), '-i', m);
    const d = tempos.duracao;
    filtros.push(`[${n}:a]aformat=sample_rates=48000:channel_layouts=mono,atrim=0:${d},asetpts=PTS-STARTPTS,volume=${(ganho + 4).toFixed(2)}dB,equalizer=f=1800:t=q:w=0.8:g=-4,afade=t=in:d=0.4,afade=t=out:st=${(d - 1.2).toFixed(2)}:d=1.2[m]`);
    // A música abaixa sozinha quando a voz entra (ducking) e volta devagar.
    filtros.push('[m][chave]sidechaincompress=threshold=0.02:ratio=3:attack=15:release=350[md]');
    vias.push('[md]');
    n++;
  } else filtros.push('[chave]anullsink');
  for (const e of t.efeitos ?? []) {
    const a = path.join(pasta, e.som), me = await medir(a, 'apad=pad_dur=1,'), quando = acharTempo(tempos, e.quando);
    entradas.push('-i', a);
    // O pico do efeito nunca passa do pico da voz.
    const ganho = Math.min(-6, e.pico ?? -14) - me.pico;
    filtros.push(`[${n}:a]aformat=sample_rates=48000:channel_layouts=mono,${e.dura ? `atrim=0:${e.dura},afade=t=out:st=${Math.max(0, e.dura - 0.15)}:d=0.15,` : ''}volume=${ganho.toFixed(2)}dB,adelay=${Math.round(quando * 1000)}:all=1[e${n}]`);
    vias.push(`[e${n}]`);
    n++;
  }
  filtros.push(`${vias.join('')}amix=inputs=${vias.length}:normalize=0:duration=first[s]`);
  await rodar('ffmpeg', ['-y', '-v', 'error', ...entradas, '-filter_complex', filtros.join(';'), '-map', '[s]', '-t', String(tempos.duracao), '-c:a', 'pcm_s24le', bruto]);

  // Mede, sobe o volume até o alvo e segura os picos. Duas voltas, porque segurar pico muda a medida.
  let ganho = alvo - (await medir(bruto)).lufs;
  for (let volta = 0; volta < 2; volta++) {
    await rodar('ffmpeg', ['-y', '-v', 'error', '-i', bruto, '-af', `volume=${ganho.toFixed(2)}dB,alimiter=limit=0.80:attack=3:release=60:level=false`,
      '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', saida]);
    ganho += alvo - (await medir(saida)).lufs;
  }
  fs.rmSync(bruto);
  relato.final = await medir(saida);
  return relato;
}

// Qual som acompanha a cena. Os vídeos de exemplo trazem a mistura em mp3, para tocar logo depois do clone.
// O que você gerar vem antes dela. Mistura mais antiga que a voz não serve: foi feita com a narração anterior.
export function acharSom(pasta) {
  const data = (x) => { try { return fs.statSync(path.join(pasta, 'audio', x)).mtimeMs; } catch { return 0; } };
  const voz = data('voz.wav'), mistura = data('mistura.wav');
  const velha = mistura > 0 && voz > mistura;
  const nome = mistura && !velha ? 'mistura.wav' : voz ? 'voz.wav' : data('mistura.mp3') ? 'mistura.mp3' : null;
  return { som: nome && path.join(pasta, 'audio', nome), velha };
}
