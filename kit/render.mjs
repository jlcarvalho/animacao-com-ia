// render.mjs: fotografa a cena quadro a quadro e junta tudo num mp4.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { abrir, foto } from './navegador.mjs';

export function rodar(cmd, args) {
  return new Promise((ok, falha) => {
    const p = spawn(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'] });
    let saida = '', erro = '';
    p.stdout.on('data', (d) => (saida += d));
    p.stderr.on('data', (d) => (erro += d));
    p.on('error', (e) => falha(new Error(e.code === 'ENOENT' ? `Não achei o programa "${cmd}". Rode: npm run doutor` : e.message)));
    p.on('close', (c) => (c === 0 ? ok({ saida, erro }) : falha(new Error(`${cmd} falhou (${c})\n${erro.slice(-1500)}`))));
  });
}

export async function render(pasta, { saida, audio, abas, largura, crf = 18, silencioso = false } = {}) {
  abas ??= Math.max(1, Math.min(4, Math.floor(os.cpus().length / 2)));
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'animacao-'));
  const palco = await abrir(pasta, { abas });
  const { ficha, paginas } = palco;
  const total = Math.round(ficha.duracao * ficha.fps);
  let feitos = 0, proximo = 0;
  const comeco = Date.now();
  const diz = (s) => !silencioso && process.stdout.write(s);
  try {
    await Promise.all(paginas.map(async (p) => {
      while (proximo < total) {
        const n = proximo++;
        await foto(p, n / ficha.fps, path.join(tmp, String(n).padStart(6, '0') + '.jpg'), ficha);
        if (++feitos % 30 === 0 && process.stdout.isTTY) diz(`\r  quadro ${feitos}/${total}`);
      }
      if (p.erros.length) throw new Error('A cena deu erro durante o render:\n  ' + [...new Set(p.erros)].join('\n  '));
    }));
    diz(`${process.stdout.isTTY ? '\r' : ''}  ${total} quadros em ${((Date.now() - comeco) / 1000).toFixed(0)} s\n`);
    fs.mkdirSync(path.dirname(saida), { recursive: true });
    await rodar('ffmpeg', [
      '-y', '-v', 'error', '-framerate', String(ficha.fps), '-i', path.join(tmp, '%06d.jpg'),
      ...(audio ? ['-i', audio] : []),
      ...(largura ? ['-vf', `scale=${largura}:-2:flags=lanczos`] : []),
      '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-pix_fmt', 'yuv420p',
      '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
      ...(audio ? ['-c:a', 'aac', '-b:a', '192k'] : []),
      '-t', String(total / ficha.fps), '-movflags', '+faststart', saida,
    ]);
  } finally {
    await palco.fechar();
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  return { saida, total, ficha };
}

// Folha de quadros: uma imagem só com vários instantes, para revisar num olhar.
export async function quadros(pasta, { saida, tempos, colunas = 6, largura = 270, quantos = 18 } = {}) {
  const palco = await abrir(pasta);
  const { ficha, paginas: [p] } = palco;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'quadros-'));
  try {
    tempos ??= Array.from({ length: quantos }, (_, i) => ((i + 0.5) / quantos) * ficha.duracao);
    for (const [i, t] of tempos.entries()) await foto(p, t, path.join(tmp, String(i).padStart(4, '0') + '.jpg'), ficha, 88);
    if (p.erros.length) throw new Error([...new Set(p.erros)].join('\n'));
    const linhas = Math.ceil(tempos.length / colunas);
    fs.mkdirSync(path.dirname(saida), { recursive: true });
    await rodar('ffmpeg', ['-y', '-v', 'error', '-framerate', '1', '-i', path.join(tmp, '%04d.jpg'),
      '-vf', `scale=${largura}:-2,tile=${colunas}x${linhas}:margin=8:padding=8:color=0x20262C`, '-frames:v', '1', saida]);
  } finally {
    await palco.fechar();
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  return { saida, tempos };
}
