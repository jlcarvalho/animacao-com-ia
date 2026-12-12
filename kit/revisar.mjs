// revisar.mjs: o que dá para medir, o computador mede. O resto é com o seu olho.
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { medir } from './som.mjs';
import { rodar } from './render.mjs';
import { textosCortados } from './cortes.mjs';

const W = 54, H = 96; // Miniatura em cinza: basta para achar tela vazia, tranco e imagem parada.

function quadrosCinza(video) {
  return new Promise((ok, falha) => {
    const p = spawn('ffmpeg', ['-v', 'error', '-i', video, '-vf', `scale=${W}:${H},format=gray`, '-f', 'rawvideo', '-']);
    const partes = []; let erro = '';
    p.stdout.on('data', (d) => partes.push(d));
    p.stderr.on('data', (d) => (erro += d));
    p.on('error', falha);
    p.on('close', (c) => {
      if (c) return falha(new Error(erro));
      const b = Buffer.concat(partes), n = W * H;
      ok(Array.from({ length: Math.floor(b.length / n) }, (_, i) => b.subarray(i * n, (i + 1) * n)));
    });
  });
}
const diferenca = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]); return s / a.length; };
const variacao = (a) => { let m = 0, v = 0; for (const x of a) m += x; m /= a.length; for (const x of a) v += (x - m) ** 2; return Math.sqrt(v / a.length); };

export function acharDefeitos(q, fps) {
  const d = q.map((x, i) => (i ? diferenca(x, q[i - 1]) : 0)), saida = [];
  const tempo = (i) => (i / fps).toFixed(2) + ' s';
  // Quadro solto: muda muito, e logo volta ao que era.
  for (let i = 1; i < q.length - 2; i++) for (const k of [1, 2]) {
    if (i + k < q.length && d[i] > 14 && d[i + k] > 14 && diferenca(q[i - 1], q[i + k]) < Math.min(d[i], d[i + k]) * 0.2) { saida.push(['quadro solto', tempo(i)]); break; }
  }
  // Trecho: agrupa quadros seguidos que passam no teste.
  const trecho = (nome, teste, minimo) => { let i0 = -1; for (let i = 0; i <= q.length; i++) { const sim = i < q.length && teste(i); if (sim && i0 < 0) i0 = i; if (!sim && i0 >= 0) { if ((i - i0) / fps >= minimo) saida.push([nome, `${tempo(i0)} a ${tempo(i)}`]); i0 = -1; } } };
  trecho('tela vazia', (i) => variacao(q[i]) < 2.5, 0.15);
  trecho('imagem parada', (i) => i > 0 && d[i] < 0.02, 3);
  return saida;
}

// Regravou a voz e esqueceu do vídeo: ele passaria em tudo, com a narração antiga.
export const vozMaisNova = (pasta, video) => { try { return fs.statSync(path.join(pasta, 'audio/voz.wav')).mtimeMs > fs.statSync(video).mtimeMs; } catch { return false; } };

export async function revisar(pasta, video) {
  const linhas = [];
  const põe = (estado, nome, detalhe) => linhas.push({ estado, nome, detalhe });
  const ler = (f) => { try { return JSON.parse(fs.readFileSync(path.join(pasta, f), 'utf8')); } catch { return null; } };
  const roteiro = ler('roteiro.json'), tempos = ler('tempos.json'), conf = ler('audio/conferencia.json');

  if (/^Troque pelo/.test(roteiro?.titulo ?? '')) põe('avisa', 'título', 'o roteiro.json ainda está com o título do modelo');

  // 1. Voz: o que a conferência ouviu.
  if (!conf) põe('avisa', 'voz', 'sem conferência. Rode: npm run conferir -- ' + pasta);
  else if (roteiro.falas.some((f) => conf.falas.find((x) => x.fala === f.id)?.mandou !== (f.fala ?? f.texto).replaceAll('+', ' '))) {
    põe('reprova', 'voz', 'o roteiro mudou depois da última conferência. Rode de novo: npm run conferir -- ' + pasta);
  } else if (conf.faltas.length) põe('reprova', 'voz', conf.faltas.map((x) => `${x.fala}: esperava "${x.esperado}", ouvi "${x.ouvido}"`).join(' | '));
  else põe('passa', 'voz', 'a transcrição bate com o roteiro');

  if (tempos) {
    const palavras = tempos.falas.reduce((n, f) => n + f.palavras.length, 0);
    const ritmo = palavras / tempos.duracao;
    põe(ritmo > 3.6 || ritmo < 1.8 ? 'avisa' : 'passa', 'ritmo da fala', `${ritmo.toFixed(2)} palavras por segundo`);
  }

  // 2. O arquivo final.
  const info = JSON.parse((await rodar('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', video])).saida);
  const v = info.streams.find((s) => s.codec_type === 'video'), a = info.streams.find((s) => s.codec_type === 'audio');
  const [x, y] = v.avg_frame_rate.split('/').map(Number), fps = x / y, dura = Number(info.format.duration);
  põe(dura > 180 ? 'avisa' : 'passa', 'duração', `${dura.toFixed(1)} s, ${v.width} x ${v.height}, ${fps.toFixed(0)} quadros por segundo`);
  if (tempos && Math.abs(dura - tempos.duracao) > 0.25) põe('reprova', 'sincronia', `o vídeo tem ${dura.toFixed(2)} s e a narração pede ${tempos.duracao} s. Renderize de novo.`);
  if (vozMaisNova(pasta, video)) põe('reprova', 'narração', 'a voz foi regravada depois deste vídeo. Rode: npm run tudo -- ' + pasta);
  if (!a) põe(tempos ? 'reprova' : 'avisa', 'áudio', 'o vídeo está mudo');
  else {
    const m = await medir(video), alvo = roteiro?.trilha?.volume ?? -14;
    põe(Math.abs(m.lufs - alvo) > 1.5 ? 'reprova' : 'passa', 'volume', `${m.lufs} LUFS (alvo ${alvo})`);
    põe(m.pico > -0.9 ? 'reprova' : 'passa', 'pico', `${m.pico} dBTP`);
  }
  const defeitos = acharDefeitos(await quadrosCinza(video), fps);
  if (!defeitos.length) põe('passa', 'imagem', 'sem tela vazia, quadro solto ou imagem parada');
  for (const [nome, onde] of defeitos) põe(nome === 'imagem parada' ? 'avisa' : 'reprova', nome, onde);

  // 3. Texto que passa da borda. Se for de propósito, liste em "cortesAceitos" no roteiro.json.
  const aceitos = roteiro?.cortesAceitos ?? [];
  const cortes = (await textosCortados(pasta)).filter((c) => !aceitos.includes(c.texto));
  if (!cortes.length) põe('passa', 'texto na tela', 'nada cortado nas laterais');
  for (const c of cortes) põe('reprova', 'texto cortado', `"${c.texto}", a partir de ${c.desde.toFixed(1)} s (${Math.ceil(c.fora * 100)}% fora da tela)`);
  return linhas;
}
