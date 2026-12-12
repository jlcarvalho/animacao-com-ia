// Colagem: foto de arquivo, papel rasgado, retícula e fita. Tudo se move em dois e assenta com um baque.
// A prova aparece na tela: o recorte é o documento de 1903 que dá o número.
import { tela, vai, curva, emDois, acaso, entre } from 'kit/palco.js';

export const duracao = 8;
const VERM = '#E4402B', CREME = '#EFE6D2', TINTA = '#191614', AZUL = '#1F5F8B';
let c, pecas = {}, fundo;

const FOTOS = [new URL('./img/rua-paul-bert.jpg', import.meta.url), new URL('./img/prefeitura.jpg', import.meta.url), new URL('./img/doc-p77.jpg', import.meta.url)];
const carrega = (src) => new Promise((ok, f) => { const i = new Image(); i.onload = () => ok(i); i.onerror = f; i.src = src; });

// Borda rasgada: um polígono que segue o retângulo com pequenos erros.
function rasgado(w, h, semente, forca = 9) {
  const s = acaso(semente), p = [], passo = 22;
  for (let x = 0; x < w; x += passo) p.push([x, s() * forca]);
  for (let y = 0; y < h; y += passo) p.push([w - s() * forca, y]);
  for (let x = w; x > 0; x -= passo) p.push([x, h - s() * forca]);
  for (let y = h; y > 0; y -= passo) p.push([s() * forca, y]);
  return p;
}
const caminho = (g, p) => { g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };

// Monta cada pedaço uma vez só: borda branca do papel, imagem por cima, e sombra na hora de usar.
function pedaco(w, h, semente, pinta) {
  const k = document.createElement('canvas'); k.width = w; k.height = h;
  const g = k.getContext('2d');
  caminho(g, rasgado(w, h, semente, 7)); g.fillStyle = '#FBF8F0'; g.fill();
  g.save(); g.translate(10, 10); caminho(g, rasgado(w - 20, h - 20, semente + 1, 10)); g.clip(); pinta(g, w - 20, h - 20); g.restore();
  return k;
}
// Retícula: transforma a foto em pontos de tinta, como jornal velho.
function reticula(img, w, h, { cor = TINTA, papel = CREME, passo = 7, corte = null } = {}) {
  const k = document.createElement('canvas'); k.width = w; k.height = h;
  const g = k.getContext('2d');
  const [sx, sy, sw, sh] = corte ?? [0, 0, img.width, img.height];
  const r = Math.max(w / sw, h / sh);
  g.drawImage(img, sx + (sw - w / r) / 2, sy + (sh - h / r) / 2, w / r, h / r, 0, 0, w, h);
  const d = g.getImageData(0, 0, w, h).data;
  g.fillStyle = papel; g.fillRect(0, 0, w, h); g.fillStyle = cor;
  const a = Math.PI / 4;
  for (let i = -w; i < w * 1.5; i += passo) for (let j = -h; j < h * 1.5; j += passo) {
    const x = i * Math.cos(a) - j * Math.sin(a) + w / 2, y = i * Math.sin(a) + j * Math.cos(a);
    if (x < 0 || y < 0 || x >= w || y >= h) continue;
    const q = (Math.floor(y) * w + Math.floor(x)) * 4;
    const escuro = 1 - (d[q] * 0.3 + d[q + 1] * 0.59 + d[q + 2] * 0.11) / 255;
    const raio = Math.sqrt(Math.max(0, escuro - 0.06)) * passo * 0.74;
    if (raio > 0.6) { g.beginPath(); g.arc(x, y, raio, 0, 7); g.fill(); }
  }
  return k;
}
const tira = (txt, tam, fundo, cor, semente, fonte = 'Anton', folga = 1.56) => {
  const m = document.createElement('canvas').getContext('2d'); m.font = `${tam}px ${fonte}`;
  const w = Math.ceil(m.measureText(txt).width + tam * 0.6), h = Math.ceil(tam * folga);
  return pedaco(w, h, semente, (g, a, b) => { g.fillStyle = fundo; g.fillRect(0, 0, a, b); g.font = `${tam}px ${fonte}`; g.fillStyle = cor; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, a / 2, b / 2 + tam * 0.08); });
};
function ratoPapel(sem) {
  return pedacoLivre(440, 250, (g) => {
    const corpo = new Path2D('M410 168 C372 128 330 104 290 96 C232 60 150 52 92 84 C52 108 44 160 66 196 C130 214 300 214 372 198 C396 192 408 182 410 168 Z');
    for (const [x, cor] of [[0, '#FBF8F0'], [1, '#6F7F8A']]) { g.fillStyle = cor; g.strokeStyle = '#FBF8F0'; g.lineWidth = 18; g.lineJoin = 'round'; if (!x) g.stroke(corpo); g.fill(corpo); }
    g.save(); g.clip(corpo); g.fillStyle = 'rgba(20,25,30,.35)'; for (let y = 60; y < 220; y += 9) for (let x = 40; x < 420; x += 9) { const r = ((y - 60) / 160) * 4.2; g.beginPath(); g.arc(x + ((y / 9) % 2) * 4.5, y, r, 0, 7); g.fill(); } g.restore();
    g.fillStyle = '#FBF8F0'; g.beginPath(); g.arc(282, 84, 43, 0, 7); g.fill(); g.fillStyle = '#6F7F8A'; g.beginPath(); g.arc(282, 84, 35, 0, 7); g.fill(); g.fillStyle = VERM; g.beginPath(); g.arc(284, 86, 19, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(344, 138, 13, 0, 7); g.fill(); g.fillStyle = TINTA; g.beginPath(); g.arc(347, 138, 7, 0, 7); g.fill();
    g.fillStyle = TINTA; g.beginPath(); g.arc(411, 168, 9, 0, 7); g.fill();
    if (!sem) { g.strokeStyle = '#FBF8F0'; g.lineWidth = 24; g.lineCap = 'round'; const r = new Path2D('M62 168 C30 160 24 120 40 96'); g.stroke(r); g.strokeStyle = VERM; g.lineWidth = 11; g.stroke(r); }
    else { g.save(); g.translate(56, 160); g.rotate(-0.3); g.fillStyle = '#FBF8F0'; g.fillRect(-26, -17, 52, 34); g.fillStyle = VERM; g.fillRect(-5, -13, 10, 26); g.fillRect(-14, -4, 28, 9); g.restore(); }
  });
}
const pedacoLivre = (w, h, f) => { const k = document.createElement('canvas'); k.width = w; k.height = h; f(k.getContext('2d')); return k; };

export async function montar(raiz, { w, h }) {
  const [rua, pref, doc] = await Promise.all(FOTOS.map(carrega));
  c = tela(raiz, w, h);
  fundo = pedacoLivre(w, h, (g) => {
    g.fillStyle = '#D9C9A6'; g.fillRect(0, 0, w, h);
    const s = acaso(3);
    for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${s() > 0.5 ? '90,60,20' : '255,250,235'},${s() * 0.13})`; g.fillRect(s() * w, s() * h, 1 + s() * 9, 1 + s() * 2); }
    g.globalAlpha = 0.9; g.fillStyle = AZUL; caminho(g, [[-20, 1180], [360, 1130], [700, 1190], [1100, 1120], [1100, 1960], [-20, 1960]]); g.fill();
    g.globalAlpha = 0.1; g.fillStyle = '#fff'; for (let i = 0; i < 2600; i++) g.fillRect(s() * w, 1130 + s() * 800, 1 + s() * 14, 1.5); g.globalAlpha = 1;
  });
  const foto = (img, a, b, sem, o) => { const r = reticula(img, a - 20, b - 20, o); return pedaco(a, b, sem, (g) => g.drawImage(r, 0, 0)); };
  pecas = {
    rua: foto(rua, 980, 700, 21, { passo: 6 }),
    pref: foto(pref, 860, 560, 33, { passo: 6, cor: '#123A57' }),
    doc: pedaco(1000, 480, 41, (g, a, b) => { g.drawImage(doc, 0, 0, doc.width, doc.height, 0, 0, a, (a * doc.height) / doc.width); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#F5E9CC'; g.fillRect(0, 0, a, b); }),
    ano: tira('HANÓI, 1902', 150, VERM, '#FFF7E6', 5), paga: tira('A PREFEITURA PAGA', 100, TINTA, '#FFF7E6', 6), por: tira('POR RATO MORTO', 118, '#F2C230', TINTA, 7),
    ai: tira('AÍ APARECEM RATOS', 100, TINTA, '#FFF7E6', 8), sem: tira('SEM RABO', 190, VERM, '#FFF7E6', 9),
    fonte: tira('Ministério das Colônias (França), 1903, p. 77', 32, '#FBF8F0', TINTA, 10, 'Maquina', 2.3),
    rato: ratoPapel(true),
  };
}

// Papel entra grande, cai no lugar e treme um quadro. É o "baque" que vende o peso.
function cola(nome, x, y, ang, t, i, { s = 1, de = [0, 0], jeito = 'cai' } = {}) {
  const p = vai(t, i, 0.26, curva.chega); if (p <= 0) return;
  const k = pecas[nome];
  c.save();
  const dx = jeito === 'desliza' ? (1 - p) * de[0] : 0, dy = jeito === 'desliza' ? (1 - p) * de[1] : 0;
  c.translate(x + dx, y + dy); c.rotate(ang + (1 - p) * 0.12 + (entre(t, i + 0.26, i + 0.34) ? 0.012 : 0));
  const e = s * (jeito === 'cai' ? 1 + (1 - p) * 0.5 : 1); c.scale(e, e);
  c.shadowColor = 'rgba(25,15,5,.42)'; c.shadowBlur = 16 + (1 - p) * 50; c.shadowOffsetX = 7 + (1 - p) * 30; c.shadowOffsetY = 10 + (1 - p) * 40;
  c.drawImage(k, -k.width / 2, -k.height / 2);
  c.restore();
}

export function quadro(tempo, { w }) {
  const t = emDois(tempo, 12);
  c.drawImage(fundo, 0, 0);
  if (t < 4.7) {
    cola('rua', 530, 760, -0.025, t, 0.0, { s: 1 + t * 0.006 });
    cola('ano', 500, 360, -0.04, t, 0.3);
    cola('paga', 560, 1190, 0.02, t, 1.2, { jeito: 'desliza', de: [900, 0] });
    cola('por', 520, 1360, -0.025, t, 1.7);
    if (t >= 2.6) {
      cola('doc', 540, 790, 0.02, t, 2.6, { jeito: 'desliza', de: [0, 1300] });
      cola('fonte', 500, 1050, 0.02, t, 2.9, { s: 1 });
      // Marca-texto passa sobre o número, no documento de verdade.
      const m = vai(t, 3.3, 0.45, curva.suave);
      if (m > 0) { c.save(); c.translate(540, 790); c.rotate(0.02); c.globalCompositeOperation = 'multiply'; c.fillStyle = '#FFE14A'; c.fillRect(MARCA[0], MARCA[1], MARCA[2] * m, MARCA[3]); c.restore(); }
    }
  } else {
    cola('pref', 540, 760, 0.03, t, 4.7);
    cola('ai', 520, 400, -0.03, t, 4.95);
    cola('sem', 560, 1130, -0.05, t, 5.6);
    [[5.2, 1450, 1.15], [5.9, 1590, 0.9], [6.5, 1480, 1.02]].forEach(([i, y, s]) => {
      const k = pecas.rato, x = -300 + (t - i) * 520; if (t < i) return;
      c.save(); c.translate(x, y - Math.abs(Math.sin(t * 13 + i)) * 26); c.rotate(Math.sin(t * 13 + i) * 0.06); c.scale(s, s);
      c.shadowColor = 'rgba(10,15,25,.45)'; c.shadowBlur = 14; c.shadowOffsetX = 7; c.shadowOffsetY = 12; c.drawImage(k, -k.width / 2, -k.height / 2); c.restore();
    });
  }
}
// Posição do "640.000 rats" dentro do recorte: x, y, largura, altura.
const MARCA = [-460, -180, 212, 44];
