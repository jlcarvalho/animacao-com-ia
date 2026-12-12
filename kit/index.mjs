#!/usr/bin/env node
// A porta de entrada do kit. Cada comando faz uma coisa e diz onde deixou o resultado.
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { exec } from 'node:child_process';
import { RAIZ } from './servidor.mjs';

const AJUDA = `
  npm run doutor                      confere o que falta instalar
  npm run novo -- <nome>              cria videos/<nome> a partir de modelos/curto
  npm run voz -- <pasta>              grava a narração e mede o tempo das palavras
  npm run conferir -- <pasta>         ouve a narração e compara com o roteiro  (--letras: segundo ouvido)
  npm run previa -- <pasta>           abre a cena no navegador, com som e linha do tempo
  npm run quadros -- <pasta>          tira uma folha com vários instantes  (--tempos 1,2.5,7)
  npm run trilha -- <pasta>           compõe uma música de fundo por código  (--clima curioso|tenso|calmo)
  npm run som -- <pasta>              mistura voz, música e efeitos
  npm run legenda -- <pasta>          escreve a legenda num arquivo .srt, para subir na rede
  npm run render -- <pasta>           gera o mp4  (--rapido: meia resolução)
  npm run revisar -- <pasta>          mede o que dá para medir e aponta defeito
  npm run tudo -- <pasta>             voz, conferência, som, render e revisão em sequência
`;

const { values: o, positionals: [comando, alvo] } = parseArgs({
  allowPositionals: true,
  options: {
    saida: { type: 'string', short: 'o' }, tempos: { type: 'string' }, quantos: { type: 'string' }, abas: { type: 'string' },
    modelo: { type: 'string' }, letras: { type: 'boolean' }, refazer: { type: 'boolean' }, rapido: { type: 'boolean' },
    porta: { type: 'string' }, clima: { type: 'string' }, semente: { type: 'string' }, 'sem-abrir': { type: 'boolean' },
  },
});

const pasta = () => {
  if (!alvo) throw new Error(`Faltou dizer a pasta. Exemplo: npm run ${comando} -- videos/ratos-de-hanoi`);
  const p = path.resolve(alvo);
  if (!fs.existsSync(p)) throw new Error(`A pasta ${alvo} não existe`);
  if (path.relative(RAIZ, p).startsWith('..')) throw new Error('A pasta precisa estar dentro deste repositório, para a cena achar o kit');
  return path.relative(process.cwd(), p) || '.';
};
const final = (p) => o.saida ?? path.join(p, 'saida', path.basename(path.resolve(p)) + (o.rapido ? '-rapido' : '') + '.mp4');
const num = (x) => String(x).replace('.', ',');

const comandos = {
  async doutor() { const { doutor } = await import('./doutor.mjs'); if (!doutor()) process.exitCode = 1; },

  async novo() {
    if (!/^[a-z0-9-]+$/.test(alvo ?? '')) throw new Error('Dê um nome só com letras minúsculas, números e hífen. Exemplo: npm run novo -- minha-historia');
    const de = path.join(RAIZ, 'modelos', o.modelo ?? 'curto'), para = path.join(RAIZ, 'videos', alvo);
    if (!fs.existsSync(de)) throw new Error(`Não existe o modelo "${o.modelo}". Opções: ${fs.readdirSync(path.join(RAIZ, 'modelos')).join(', ')}`);
    if (fs.existsSync(para)) throw new Error(`videos/${alvo} já existe. Não vou escrever por cima.`);
    fs.cpSync(de, para, { recursive: true });
    console.log(`Criei videos/${alvo}. A ordem é MATERIAL.md, roteiro.json, npm run voz -- videos/${alvo}, e só então a cena.js.`);
  },

  async voz() {
    const { gerarVoz } = await import('./voz.mjs');
    const r = await gerarVoz(pasta(), { refazer: o.refazer });
    console.log(`Narração: ${num(r.duracao)} s, ${r.palavras} palavras, ${num(r.ritmo)} por segundo. Em ${alvo}/audio/voz.wav e tempos.json`);
  },

  async conferir() {
    const { conferir } = await import('./conferir.mjs');
    const { faltas, linhas } = await conferir(pasta(), { letras: o.letras, modelo: o.modelo });
    for (const l of linhas) {
      console.log(`  ${l.fala}  ${l.ouviu}`);
      if (l.letras) console.log(`       letras: ${l.letras}${l.suspeitas.length ? `\n       ouça de novo: ${l.suspeitas.join(', ')}` : ''}`);
    }
    if (!faltas.length) return void console.log('\nA transcrição bate com o roteiro. Ainda assim, ouça uma vez: ela não percebe entonação ruim.');
    console.log(`\n${faltas.length} diferenças:`);
    for (const f of faltas) console.log(`  ${f.fala}: o roteiro diz "${f.esperado}", ouvi "${f.ouvido}"`);
    console.log('\nOuça cada uma. Se a voz errou, mude a fala. Se quem errou foi o transcritor, registre em conferencia.aceitos no roteiro.json.');
    process.exitCode = 1;
  },

  async previa() {
    const { servir } = await import('./servidor.mjs');
    const { enderecoDaCena, conferirVoz } = await import('./navegador.mjs');
    const p = pasta();
    conferirVoz(p);
    const s = await servir(Number(o.porta ?? 0), { observar: p });
    const { som, velha } = (await import('./som.mjs')).acharSom(p);
    if (velha) console.log('A voz mudou depois da última mistura. Vai tocar só a voz. Para ouvir com música e efeitos: npm run som -- ' + alvo);
    const u = new URL(enderecoDaCena(p, s.porta));
    u.pathname = '/kit/previa.html';
    if (som) u.searchParams.set('som', '/' + path.relative(RAIZ, path.resolve(som)).split(path.sep).join('/'));
    console.log(`Prévia em ${u}\nEspaço toca e para. Setas andam um quadro. Ctrl+C encerra.`);
    if (!o['sem-abrir']) exec(`${{ darwin: 'open', win32: 'start ""' }[process.platform] ?? 'xdg-open'} "${u}"`);
  },

  async quadros() {
    const { quadros } = await import('./render.mjs');
    const p = pasta(), saida = o.saida ?? path.join(p, 'saida', 'quadros.jpg');
    const r = await quadros(p, { saida, tempos: o.tempos?.split(',').map(Number), quantos: Number(o.quantos ?? 18) });
    console.log(`${saida}\nInstantes: ${r.tempos.map((t) => num(t.toFixed(1))).join('  ')}`);
  },

  async trilha() {
    const { gerarTrilha } = await import('./trilha.mjs');
    const p = pasta(), tempos = path.join(p, 'tempos.json');
    const segundos = fs.existsSync(tempos) ? JSON.parse(fs.readFileSync(tempos, 'utf8')).duracao + 1 : 60;
    fs.mkdirSync(path.join(p, 'audio'), { recursive: true });
    const r = gerarTrilha(path.join(p, 'audio', 'trilha.wav'), { clima: o.clima ?? 'curioso', segundos, semente: Number(o.semente ?? 1) });
    console.log(`${r.arquivo} (${r.clima}). Para usar, ponha em roteiro.json:\n  "trilha": { "musica": { "arquivo": "audio/trilha.wav", "abaixo": -15 } }\nNão gostou? Mude a semente: --semente 2`);
  },

  async legenda() {
    const { srt } = await import('./legenda.js');
    const p = pasta(), tempos = path.join(p, 'tempos.json'), saida = o.saida ?? final(p).replace(/\.mp4$/, '.srt');
    if (!fs.existsSync(tempos)) throw new Error(`Falta o tempos.json. Rode antes: npm run voz -- ${alvo}`);
    fs.mkdirSync(path.dirname(saida), { recursive: true });
    fs.writeFileSync(saida, srt(JSON.parse(fs.readFileSync(tempos, 'utf8')).falas));
    console.log(saida);
  },

  async som() {
    const { misturar } = await import('./som.mjs');
    const r = await misturar(pasta());
    console.log(`Voz sozinha: ${num(r.voz.lufs)} LUFS`);
    if (r.musica) console.log(`Música: ${num(-r.musica.abaixo)} dB abaixo da voz. ${r.musica.entre1e4kHz}% da energia dela está entre 1 e 4 kHz${r.musica.entre1e4kHz > 10 ? ', bem onde a voz mora: troque a faixa ou abaixe mais' : ''}.`);
    console.log(`Mistura: ${num(r.final.lufs)} LUFS, pico ${num(r.final.pico)} dBTP. Em ${alvo}/audio/mistura.wav`);
  },

  async render() {
    const { render } = await import('./render.mjs');
    const p = pasta(), saida = final(p);
    const { som: audio, velha } = (await import('./som.mjs')).acharSom(p);
    if (audio?.endsWith('voz.wav')) console.log(`  aviso: ${velha ? 'a voz mudou depois da última mistura' : 'sem mistura'}, vai só a voz. Para música e volume certo: npm run som -- ${alvo}`);
    const r = await render(p, { saida, audio, abas: o.abas && Number(o.abas), largura: o.rapido ? 540 : undefined });
    console.log(`${saida} (${num(r.ficha.duracao)} s, ${(fs.statSync(saida).size / 1e6).toFixed(1).replace('.', ',')} MB)`);
  },

  async revisar() {
    const { revisar } = await import('./revisar.mjs');
    const p = pasta(), video = final(p);
    if (!fs.existsSync(video)) throw new Error(`Não achei ${video}. Rode antes: npm run render -- ${alvo}`);
    const linhas = await revisar(p, video);
    for (const l of linhas) console.log(`  ${{ passa: 'passa  ', avisa: 'AVISO  ', reprova: 'REPROVA' }[l.estado]}  ${l.nome}: ${l.detalhe.replace(/(\d)\.(\d)/g, '$1,$2')}`);
    const ruins = linhas.filter((l) => l.estado === 'reprova').length;
    console.log(ruins ? `\n${ruins} reprovação(ões). Conserte antes de publicar.` : '\nO que dá para medir está certo. Agora assista no celular, com som, uma vez inteira.');
    if (ruins) process.exitCode = 1;
  },

  async tudo() {
    for (const c of ['voz', 'conferir', 'som', 'render', 'revisar']) {
      console.log(`\n== ${c}`);
      await comandos[c]();
      if (process.exitCode) return void console.log(`\nParei em "${c}". Resolva e rode de novo: fala que não mudou não é regravada.`);
    }
  },
};

if (!comandos[comando]) { console.log(AJUDA); process.exit(comando ? 1 : 0); }
try { await comandos[comando](); } catch (e) { console.error('\n' + e.message); process.exit(1); }
