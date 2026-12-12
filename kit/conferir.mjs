// conferir.mjs: ouve a narração e compara com o que o roteiro mandou dizer.
import fs from 'node:fs';
import path from 'node:path';
import { lerRoteiro, python } from './voz.mjs';

const U = 'zero um dois três quatro cinco seis sete oito nove dez onze doze treze quatorze quinze dezesseis dezessete dezoito dezenove'.split(' ');
const D = ',,vinte,trinta,quarenta,cinquenta,sessenta,setenta,oitenta,noventa'.split(',');
const C = ',cento,duzentos,trezentos,quatrocentos,quinhentos,seiscentos,setecentos,oitocentos,novecentos'.split(',');

// 1902 → "mil novecentos e dois". O transcritor escreve número em algarismo, a voz fala por extenso.
export function porExtenso(n) {
  if (n < 20) return U[n];
  if (n < 100) return D[Math.floor(n / 10)] + (n % 10 ? ' e ' + U[n % 10] : '');
  if (n === 100) return 'cem';
  if (n < 1000) return C[Math.floor(n / 100)] + (n % 100 ? ' e ' + porExtenso(n % 100) : '');
  const parte = (base, um, varios) => {
    const q = Math.floor(n / base), r = n % base;
    const cabeca = q === 1 ? um : `${porExtenso(q)} ${varios}`;
    return cabeca + (r ? (r < 100 || r % 100 === 0 ? ' e ' : ' ') + porExtenso(r) : '');
  };
  return n < 1e6 ? parte(1000, 'mil', 'mil') : parte(1e6, 'um milhão', 'milhões');
}

export const palavrasDe = (s) => s.toLowerCase()
  .replace(/r\$\s*([\d.,]+)/g, '$1 reais').replace(/%/g, ' por cento')
  .replace(/(\d)[.\s](?=\d{3}\b)/g, '$1').replace(/\d+/g, (x) => ` ${porExtenso(Number(x))} `)
  .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);

export function distancia(a, b) {
  let d = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const e = [i];
    for (let j = 1; j <= b.length; j++) e[j] = Math.min(d[j] + 1, e[j - 1] + 1, d[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    d = e;
  }
  return d[b.length];
}

// Compara duas frases palavra a palavra e devolve só os trechos que não batem.
export function comparar(esperado, ouvido) {
  const a = palavrasDe(esperado), b = palavrasDe(ouvido), n = a.length, m = b.length;
  const T = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) T[i][j] = a[i] === b[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
  const saida = [];
  let i = 0, j = 0, x = [], y = [];
  const fecha = () => { if (x.length || y.length) saida.push({ esperado: x.join(' '), ouvido: y.join(' ') }); x = []; y = []; };
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) { fecha(); i++; j++; }
    else if (j >= m || (i < n && T[i + 1][j] >= T[i][j + 1])) x.push(a[i++]);
    else y.push(b[j++]);
  }
  fecha();
  // "pra" e "para", "pro" e "para o": o transcritor troca, e não é erro de voz.
  const igual = (s) => s.replace(/\bpara o\b/g, 'pro').replace(/\bpara( a)?\b/g, 'pra').replace(/ /g, '');
  return saida.filter((d) => igual(d.esperado) !== igual(d.ouvido));
}

// Nome escrito de um jeito e falado de outro ("Vann" e "Ván"): ouvir a grafia certa também vale.
export function comGrafia(ouvido, texto, fala) {
  const a = texto.trim().split(/\s+/), b = fala.trim().split(/\s+/);
  let s = ` ${palavrasDe(ouvido).join(' ')} `;
  a.forEach((p, i) => {
    const x = palavrasDe(p).join(' '), y = palavrasDe(b[i].replaceAll('+', ' ')).join(' ');
    if (x !== y) s = s.replace(` ${x} `, ` ${y} `);
  });
  return s.trim();
}

// O ouvido de letras erra grafia o tempo todo. Só interessa palavra que sumiu ou mudou muito.
export function engolidas(esperado, letras) {
  const a = palavrasDe(esperado), b = palavrasDe(letras).join(''), ruins = [];
  const alvo = a.join(''), n = alvo.length, m = b.length;
  const T = Array.from({ length: n + 1 }, (_, i) => new Array(m + 1).fill(0).map((_, j) => (i ? (j ? 0 : i) : j)));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) T[i][j] = Math.min(T[i - 1][j] + 1, T[i][j - 1] + 1, T[i - 1][j - 1] + (alvo[i - 1] === b[j - 1] ? 0 : 1));
  const bate = new Array(n).fill(false);
  for (let i = n, j = m; i > 0 && j > 0; ) {
    if (T[i][j] === T[i - 1][j - 1] + (alvo[i - 1] === b[j - 1] ? 0 : 1)) { bate[i - 1] = alvo[i - 1] === b[j - 1]; i--; j--; }
    else if (T[i][j] === T[i - 1][j] + 1) i--;
    else j--;
  }
  let k = 0;
  for (const p of a) {
    const certas = bate.slice(k, k + p.length).filter(Boolean).length;
    if (p.length >= 4 && certas / p.length < 0.5) ruins.push(p);
    k += p.length;
  }
  return ruins;
}

export async function conferir(pasta, { letras = false, modelo } = {}) {
  const r = lerRoteiro(pasta);
  const dir = path.join(pasta, 'audio'), lista = path.join(dir, 'pedido-ouvir.json');
  const falas = r.falas.map((f) => ({ id: f.id, wav: path.resolve(dir, 'falas', `${f.id}.wav`) }));
  fs.writeFileSync(lista, JSON.stringify({ idioma: r.idioma ?? 'pt-br', modelo: modelo ?? r.conferencia?.modelo, falas }));
  const aceitos = r.conferencia?.aceitos ?? [];
  const ok = (d) => aceitos.some((a) => palavrasDe(a.ouvido).join(' ') === d.ouvido && palavrasDe(a.esperado).join(' ') === d.esperado);
  try {
    const ouvido = JSON.parse(await python('ouvir.py', [lista]));
    const escrito = letras ? JSON.parse(await python('letras.py', [lista])) : null;
    const faltas = [], linhas = [];
    for (const f of r.falas) {
      const fala = (f.fala ?? f.texto).replaceAll('+', ' ');
      for (const d of comparar(fala, comGrafia(ouvido[f.id], f.texto, f.fala ?? f.texto))) if (!ok(d)) faltas.push({ fala: f.id, ...d });
      const some = escrito ? engolidas(fala, escrito[f.id]) : [];
      linhas.push({ fala: f.id, mandou: fala, ouviu: ouvido[f.id], ...(escrito ? { letras: escrito[f.id], suspeitas: some } : {}) });
    }
    fs.writeFileSync(path.join(dir, 'conferencia.json'), JSON.stringify({ faltas, falas: linhas }, null, 1));
    return { faltas, linhas };
  } finally {
    fs.rmSync(lista, { force: true });
  }
}
