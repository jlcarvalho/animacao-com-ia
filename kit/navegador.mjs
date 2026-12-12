// Acha um Chrome na máquina e abre a cena nele.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
import { servir, RAIZ } from './servidor.mjs';
import { lerJson } from './ler.mjs';

export function acharChrome() {
  const casa = os.homedir();
  const candidatos = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    path.join(casa, 'Applications/Google Chrome.app/Contents/MacOS/Google Chrome'),
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
    '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/snap/bin/chromium',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ].filter(Boolean);
  return candidatos.find((c) => fs.existsSync(c)) ?? null;
}

const url = (arquivo) => '/' + path.relative(RAIZ, path.resolve(arquivo)).split(path.sep).join('/');

// A cena se prende às palavras. Sem voz gravada ela não abre, e o erro que sairia dela não ajuda ninguém.
export function conferirVoz(pasta) {
  const tempos = path.join(pasta, 'tempos.json'), roteiro = path.join(pasta, 'roteiro.json');
  if (!fs.existsSync(roteiro)) return;
  const comando = `npm run voz -- ${path.relative(process.cwd(), pasta)}`;
  const texto = (arquivo) => lerJson(arquivo).falas.map((f) => f.texto.trim()).join('\n');
  const escrito = texto(roteiro);
  if (!fs.existsSync(tempos)) throw new Error(`A voz ainda não foi gravada, e a cena depende do tempo das palavras. Rode antes: ${comando}`);
  if (texto(tempos) !== escrito) console.log(`  aviso: o roteiro mudou depois da última gravação. Rode: ${comando}`);
}

// Uma pasta de vídeo ou de estilo tem cena.js e, se for narrada, tempos.json.
export function enderecoDaCena(pasta, porta, t = 0) {
  const cena = path.join(pasta, 'cena.js');
  if (!fs.existsSync(cena)) throw new Error(`Não achei ${cena}. A pasta precisa ter um cena.js.`);
  const tempos = path.join(pasta, 'tempos.json');
  const q = new URLSearchParams({ cena: url(cena), t: String(t) });
  if (fs.existsSync(tempos)) q.set('tempos', url(tempos));
  return `http://127.0.0.1:${porta}/kit/palco.html?${q}`;
}

export async function abrir(pasta, { abas = 1 } = {}) {
  conferirVoz(pasta);
  const chrome = acharChrome();
  if (!chrome) throw new Error('Não achei o Chrome. Instale-o ou aponte CHROME_PATH para um Chromium.');
  const servidor = await servir();
  const navegador = await puppeteer.launch({
    executablePath: chrome,
    headless: true,
    args: ['--hide-scrollbars', '--force-color-profile=srgb', '--use-angle=default', '--enable-unsafe-swiftshader', '--mute-audio'],
  });
  const fechar = async () => { await navegador.close(); servidor.fechar(); };
  const paginas = await Promise.all(
    Array.from({ length: abas }, async () => {
      const p = await navegador.newPage();
      const erros = [];
      p.on('pageerror', (e) => erros.push(e.message));
      p.on('console', (m) => m.type() === 'error' && erros.push(m.text()));
      p.on('requestfailed', (r) => erros.push('não carregou: ' + r.url()));
      p.on('response', (r) => r.status() >= 400 && erros.push(`${r.status()} em ${r.url()}`));
      await p.setViewport({ width: 1080, height: 1920 });
      await p.goto(enderecoDaCena(pasta, servidor.porta), { waitUntil: 'load' });
      try {
        // O intervalo é de propósito: sem ele, a espera depende da aba estar visível, e só uma fica na frente.
        await p.waitForFunction('window.pronto === true || window.falhou', { timeout: 30000, polling: 100 });
        if (await p.evaluate('!window.pronto')) throw new Error(await p.evaluate('window.falhou'));
      } catch (e) {
        const motivo = erros.join('\n  ') || (e.name === 'TimeoutError' ? 'Esperei 30 segundos sem erro nenhum: veja se montar() termina.' : e.message);
        throw new Error('A cena não abriu.\n  ' + motivo);
      }
      const ficha = await p.evaluate('window.ficha');
      await p.setViewport({ width: ficha.w, height: ficha.h });
      p.erros = erros;
      return p;
    }),
  ).catch(async (e) => { await fechar(); throw e; });
  const ficha = await paginas[0].evaluate('window.ficha');
  return { paginas, ficha, fechar };
}

// Pede o quadro do instante t e fotografa.
export async function foto(pagina, t, arquivo, ficha, qualidade = 94) {
  await pagina.evaluate(async (x) => { await window.quadro(x); }, t);
  return pagina.screenshot({
    path: arquivo, type: 'jpeg', quality: qualidade, optimizeForSpeed: true,
    clip: { x: 0, y: 0, width: ficha.w, height: ficha.h }, captureBeyondViewport: false,
  });
}
