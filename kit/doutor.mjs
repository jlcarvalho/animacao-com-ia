// doutor.mjs: diz o que falta na máquina, e como instalar.
import fs from 'node:fs';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { acharChrome } from './navegador.mjs';

const roda = (c, a) => { try { return execFileSync(c, a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).split('\n')[0].trim(); } catch { return null; } };
const brew = process.platform === 'darwin' && !roda('brew', ['--version']) ? 'instale antes o Homebrew, com o comando que está em https://brew.sh, e depois rode: ' : '';
const COMO = {
  darwin: { ffmpeg: brew + 'brew install ffmpeg', uv: brew + 'brew install uv', chrome: 'instale o Google Chrome' },
  win32: { ffmpeg: 'winget install Gyan.FFmpeg', uv: 'winget install astral-sh.uv', chrome: 'instale o Google Chrome' },
  linux: { ffmpeg: 'sudo apt install ffmpeg', uv: 'curl -LsSf https://astral.sh/uv/install.sh | sh', chrome: 'sudo apt install chromium' },
}[process.platform] ?? {};

export function doutor() {
  const livre = (() => { try { const s = fs.statfsSync(os.homedir()); return (s.bavail * s.bsize) / 1e9; } catch { return null; } })();
  const node = Number(process.versions.node.split('.')[0]);
  const itens = [
    ['Node 20 ou mais novo', node >= 20 ? 'v' + process.versions.node : null, 'https://nodejs.org', true],
    ['ffmpeg', roda('ffmpeg', ['-version'])?.slice(0, 40), COMO.ffmpeg, true],
    ['ffprobe', roda('ffprobe', ['-version'])?.slice(0, 40), COMO.ffmpeg, true],
    ['Chrome, Edge, Brave ou Chromium', acharChrome(), COMO.chrome, true],
    ['uv, que roda a voz e a conferência', roda('uv', ['--version']), COMO.uv, true],
    ['5 GB livres em disco', livre === null ? 'não consegui medir' : livre > 5 ? livre.toFixed(0) + ' GB livres' : null, 'libere espaço: modelos de voz e quadros temporários ocupam disco', false],
  ];
  let falta = 0;
  for (const [nome, achado, como, essencial] of itens) {
    if (!achado && essencial) falta++;
    console.log(`  ${achado ? 'ok   ' : essencial ? 'FALTA' : 'aviso'}  ${nome}${achado ? `: ${achado}` : `\n         como resolver: ${como}`}`);
  }
  console.log(falta ? '\nResolva o que falta e rode de novo. Se travar, cole esta saída no Claude ou no Codex e peça ajuda.' : '\nTudo pronto. Comece com: npm run previa -- videos/ratos-de-hanoi');
  return falta === 0;
}
