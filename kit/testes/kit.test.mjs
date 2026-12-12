import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { vai, entre, acaso, emDois, curva, narracao } from '../palco.js';
import { blocos, srt } from '../legenda.js';
import { porExtenso, comparar, comGrafia, engolidas } from '../conferir.mjs';
import { acharDefeitos, vozMaisNova } from '../revisar.mjs';
import { acharSom } from '../som.mjs';
import { lerWav, escreverWav, bordas } from '../wav.mjs';
import { lerRoteiro } from '../voz.mjs';
import { gerarTrilha, CLIMAS } from '../trilha.mjs';
import { RAIZ, servir } from '../servidor.mjs';
import { acharChrome, abrir, conferirVoz } from '../navegador.mjs';
import { lerJson } from '../ler.mjs';
import { textosCortados } from '../cortes.mjs';

const palavras = (s, de = 0) => s.split(' ').map((texto, i) => ({ texto, inicio: de + i * 0.3, fim: de + i * 0.3 + 0.28 }));

test('o mesmo instante dá sempre o mesmo valor', () => {
  assert.equal(vai(1, 2, 0.5), 0);
  assert.equal(vai(3, 2, 0.5), 1);
  for (const c of Object.values(curva)) { assert.ok(Math.abs(c(0)) < 1e-9); assert.ok(Math.abs(c(1) - 1) < 1e-9); }
  const a = acaso(7), b = acaso(7);
  assert.deepEqual([a(), a(), a()], [b(), b(), b()]);
  assert.ok(entre(2, 2, 3) && !entre(3, 2, 3));
  assert.equal(emDois(0.99, 12), 11 / 12);
});

test('a cena acha a palavra na narração, com ou sem acento e pontuação', () => {
  const v = narracao({ duracao: 3, falas: [{ id: 'f01', inicio: 0, fim: 3, palavras: palavras('Hanói pagou. Pagou caro!') }] });
  assert.equal(v.quando('f01', 'hanoi'), 0);
  assert.equal(v.quando('f01', 'pagou', 2), 0.6);
  assert.throws(() => v.quando('f01', 'cobra'));
  assert.throws(() => v.comeco('f99'));
});

test('a legenda mostra todas as palavras, na ordem, sem deixar a última sozinha', () => {
  const falas = [{ id: 'f01', palavras: palavras('A cidade queria menos rato.') }, { id: 'f02', palavras: palavras('Mas pagava por rabo.', 3) }];
  const b = blocos(falas, { maxLetras: 22 });
  assert.equal(b.flatMap((x) => x.palavras.map((p) => p.texto)).join(' '), 'A cidade queria menos rato. Mas pagava por rabo.');
  assert.ok(b.every((x) => x.palavras.length > 1));
  for (let i = 1; i < b.length; i++) assert.ok(b[i - 1].fim <= b[i].inicio, 'um bloco não pode cobrir o seguinte');
});

test('a legenda não separa número do que ele conta', () => {
  const b = blocos([{ id: 'f01', palavras: palavras('Em 1902, Hanói contou 640 mil ratos mortos.') }], { maxLetras: 25 });
  assert.deepEqual(b.map((x) => x.palavras.map((p) => p.texto).join(' ')), ['Em 1902, Hanói contou', '640 mil ratos mortos.']);
});

test('número por extenso', () => {
  const casos = { 0: 'zero', 16: 'dezesseis', 21: 'vinte e um', 100: 'cem', 101: 'cento e um', 640: 'seiscentos e quarenta', 1000: 'mil', 1902: 'mil novecentos e dois', 2000: 'dois mil', 2026: 'dois mil e vinte e seis', 640000: 'seiscentos e quarenta mil', 1200000: 'um milhão e duzentos mil' };
  for (const [n, s] of Object.entries(casos)) assert.equal(porExtenso(Number(n)), s);
});

test('a conferência aponta troca de palavra e ignora só a grafia', () => {
  assert.deepEqual(comparar('Em mil novecentos e dois, Hanói pagou.', 'Em 1902, Hanói pagou'), []);
  assert.deepEqual(comparar('pra ninguém ver', 'para ninguém ver'), []);
  assert.deepEqual(comparar('só 640.000 ratos', 'só seiscentos e quarenta mil ratos'), []);
  assert.deepEqual(comparar('o rabo de rato', 'o rabo de reto'), [{ esperado: 'rato', ouvido: 'reto' }]);
  assert.deepEqual(comparar('não pagou', 'pagou'), [{ esperado: 'nao', ouvido: '' }]);
  assert.equal(comGrafia('disse Michael Vann ontem', 'disse Vann ontem', 'disse Ván ontem'), 'disse michael van ontem');
});

test('o segundo ouvido acusa a palavra engolida', () => {
  assert.deepEqual(engolidas('a prefeitura pagava por rabo', 'a prefeitura pagava por rabo'), []);
  assert.deepEqual(engolidas('a prefeitura pagava por rabo', 'a prefeitura por rabo'), ['pagava']);
});

test('acha tela vazia, quadro solto e imagem parada', () => {
  const ruido = (n) => Uint8Array.from({ length: 500 }, (_, i) => (i * 37 + n) % 256);
  const bom = Array.from({ length: 60 }, (_, i) => ruido(i % 2));
  assert.deepEqual(acharDefeitos(bom, 30), []);
  const vazio = bom.slice(); for (let i = 20; i < 30; i++) vazio[i] = new Uint8Array(500).fill(255);
  assert.ok(acharDefeitos(vazio, 30).some(([n]) => n === 'tela vazia'));
  const solto = bom.slice(); solto[15] = ruido(120);
  assert.ok(acharDefeitos(solto, 30).some(([n]) => n === 'quadro solto'));
  assert.ok(acharDefeitos(Array(120).fill(ruido(1)), 30).some(([n]) => n === 'imagem parada'));
});

test('o WAV vai e volta, e o silêncio das pontas é cortado', () => {
  const s = new Float32Array(24000); for (let i = 8000; i < 16000; i++) s[i] = Math.sin(i / 10) * 0.5;
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'wav-')), 'a.wav');
  escreverWav(f, s, 24000);
  const w = lerWav(f), [a, z] = bordas(w);
  assert.equal(w.taxa, 24000);
  assert.equal(w.amostras.length, 24000);
  assert.ok(a > 6500 && a <= 8000 && z >= 16000 && z < 18000, `${a} ${z}`);
});

test('roteiro com legenda e fala de tamanhos diferentes não passa', () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'rot-'));
  const poe = (falas) => fs.writeFileSync(path.join(d, 'roteiro.json'), JSON.stringify({ falas }));
  poe([{ id: 'a', texto: 'Em 1902, deu', fala: 'Em mil novecentos e dois, deu' }]);
  assert.throws(() => lerRoteiro(d), /mil\+novecentos/);
  poe([{ id: 'a', texto: 'Em 1902, deu', fala: 'Em mil+novecentos+e+dois, deu' }]);
  assert.equal(lerRoteiro(d).falas.length, 1);
  poe([{ id: 'a', texto: 'x' }, { id: 'a', texto: 'y' }]);
  assert.throws(() => lerRoteiro(d), /duas vezes/);
});

test('voz regravada não sai com a mistura antiga', () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'som-')), audio = path.join(d, 'audio'), video = path.join(d, 'v.mp4');
  fs.mkdirSync(audio);
  const poe = (f, quando) => { fs.writeFileSync(f, ''); fs.utimesSync(f, quando, quando); };
  const nome = () => path.basename(acharSom(d).som ?? '');
  assert.equal(nome(), '');
  poe(path.join(audio, 'mistura.mp3'), 100); assert.equal(nome(), 'mistura.mp3');
  poe(path.join(audio, 'voz.wav'), 200); assert.equal(nome(), 'voz.wav');
  poe(path.join(audio, 'mistura.wav'), 300); poe(video, 400); assert.equal(nome(), 'mistura.wav');
  assert.equal(vozMaisNova(d, video), false);
  poe(path.join(audio, 'voz.wav'), 500);
  assert.equal(nome(), 'voz.wav');
  assert.ok(acharSom(d).velha && vozMaisNova(d, video));
});

test('o servidor não entrega arquivo oculto nem de fora do repositório', async () => {
  const s = await servir();
  try {
    const pede = async (u) => (await fetch(`http://127.0.0.1:${s.porta}${u}`)).status;
    assert.equal(await pede('/kit/palco.js'), 200);
    assert.equal(await pede('/.git/config'), 403);
    assert.notEqual(await pede('/..%2f..%2fetc/passwd'), 200);
  } finally { s.fechar(); }
});

test('todo roteiro do repositório é válido', () => {
  for (const grupo of ['modelos', 'videos']) for (const p of fs.readdirSync(path.join(RAIZ, grupo))) {
    const pasta = path.join(RAIZ, grupo, p);
    if (fs.existsSync(path.join(pasta, 'roteiro.json'))) lerRoteiro(pasta);
  }
});

test('nenhuma cena usa relógio ou acaso sem semente', () => {
  const cenas = ['estilos', 'videos', 'modelos'].flatMap((g) => fs.readdirSync(path.join(RAIZ, g)).map((p) => path.join(RAIZ, g, p, 'cena.js'))).filter(fs.existsSync);
  assert.ok(cenas.length >= 15);
  for (const c of cenas) {
    const codigo = fs.readFileSync(c, 'utf8').replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
    assert.doesNotMatch(codigo, /Math\.random|Date\.now|setTimeout|setInterval|requestAnimationFrame/, c);
  }
});

test('texto que passa da borda é achado, no canvas e no HTML', { skip: !acharChrome() && 'sem Chrome' }, async () => {
  const pasta = fs.mkdtempSync(path.join(RAIZ, 'videos', 'teste-'));
  try {
    fs.writeFileSync(path.join(pasta, 'cena.js'), `
      import { el, tela } from 'kit/palco.js';
      export const duracao = 2;
      let c;
      export function montar(raiz, ctx) {
        el(raiz, { html: 'texto em HTML comprido demais', estilo: { position: 'absolute', top: '100px', whiteSpace: 'nowrap', font: '120px Archivo' } });
        el(raiz, { html: 'cabe', estilo: { position: 'absolute', top: '400px', font: '80px Archivo' } });
        c = tela(raiz, ctx.w, ctx.h);
      }
      export function quadro(t) {
        c.clearRect(0, 0, 1080, 1920); c.font = '130px Archivo'; c.textAlign = 'center';
        c.fillText('canvas comprido demais também', 540, 900);
        if (t < 0.3) c.fillText('entra correndo e já cabe, isso pode', 540, 1200);
        c.fillText('ok', 540, 1400);
      }`);
    assert.deepEqual((await textosCortados(pasta)).map((x) => x.texto).sort(), ['canvas comprido demais também', 'texto em HTML comprido demais']);
  } finally { fs.rmSync(pasta, { recursive: true, force: true }); }
});

test('legenda em arquivo: numera, marca o tempo e não perde palavra', () => {
  const falas = [{ id: 'a', palavras: 'um dois três. quatro'.split(' ').map((texto, i) => ({ texto, inicio: 59.5 + i, fim: 60.4 + i })) }];
  const s = srt(falas);
  assert.match(s, /^1\n00:00:59,500 --> /);
  assert.deepEqual(s.split('\n').filter((l) => l && !/^\d+$|-->/.test(l)).join(' '), 'um dois três. quatro');
});

test('a trilha repete igual com a mesma semente, não estoura e muda com outra', () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'tri-')), f = (n) => path.join(d, n);
  for (const clima of Object.keys(CLIMAS)) {
    gerarTrilha(f('a.wav'), { clima, segundos: 4 }); gerarTrilha(f('b.wav'), { clima, segundos: 4 }); gerarTrilha(f('c.wav'), { clima, segundos: 4, semente: 9 });
    assert.ok(fs.readFileSync(f('a.wav')).equals(fs.readFileSync(f('b.wav'))));
    assert.ok(!fs.readFileSync(f('a.wav')).equals(fs.readFileSync(f('c.wav'))));
    const { amostras } = lerWav(f('a.wav'));
    assert.ok(amostras.every((v) => Math.abs(v) <= 0.51));
    assert.ok(amostras.some((v) => Math.abs(v) > 0.2));
  }
});

test('as skills do Claude e as dos outros agentes são iguais', () => {
  const a = path.join(RAIZ, '.claude/skills'), b = path.join(RAIZ, '.agents/skills');
  assert.deepEqual(fs.readdirSync(a), fs.readdirSync(b));
  for (const s of fs.readdirSync(a)) {
    const texto = fs.readFileSync(path.join(a, s, 'SKILL.md'), 'utf8');
    assert.equal(texto, fs.readFileSync(path.join(b, s, 'SKILL.md'), 'utf8'), `${s}: copie de .claude/skills para .agents/skills`);
    assert.match(texto, new RegExp(`^---\\nname: ${s}\\ndescription: .+\\n---\\n`));
  }
});

test('vídeo sem voz gravada diz o que rodar, e JSON quebrado diz a linha', () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'voz-')), poe = (n, x) => fs.writeFileSync(path.join(d, n), x);
  conferirVoz(d); // sem roteiro, é um estilo: não há o que conferir
  poe('roteiro.json', JSON.stringify({ falas: [{ id: 'f01', texto: 'oi' }] }));
  assert.throws(() => conferirVoz(d), /npm run voz/);
  poe('tempos.json', JSON.stringify({ falas: [{ id: 'f01', texto: 'oi' }] }));
  conferirVoz(d);
  poe('quebrado.json', '{\n  "a": 1,\n  "b": "x\n}');
  assert.throws(() => lerJson(path.join(d, 'quebrado.json')), /quebrado perto da linha 3/);
});

test('cena que demora a abrir abre em todas as abas, e cena quebrada diz o motivo', { skip: !acharChrome() && 'sem Chrome' }, async () => {
  const pasta = fs.mkdtempSync(path.join(RAIZ, 'videos', 'teste-')), poe = (x) => fs.writeFileSync(path.join(pasta, 'cena.js'), x);
  try {
    poe('export const duracao = 1; export async function montar() { await new Promise((r) => setTimeout(r, 1200)); } export function quadro() {}');
    const p = await abrir(pasta, { abas: 4 });
    assert.equal(p.paginas.length, 4);
    await p.fechar();
    poe('export const duracao = 1; export function montar() { throw new Error("faltou a bola"); } export function quadro() {}');
    await assert.rejects(abrir(pasta), /faltou a bola/);
  } finally { fs.rmSync(pasta, { recursive: true, force: true }); }
});
