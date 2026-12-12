// Mapa animado: a câmera viaja, e o mapa responde "onde?" antes de alguém perguntar.
// Contornos: Natural Earth (domínio público), recortados em paises.json.
import { tela, vai, curva, limita, mistura, acaso } from 'kit/palco.js';

export const duracao = 8;
const HANOI = [105.85, 21.03];
const MAR = '#12324A', TERRA = '#E9DFC7', BORDA = '#B7A47C', DESTAQUE = '#D9482B', LUZ = '#FFD166';
let c, paises, chegadas, textura;

const merc = ([lon, lat]) => [lon, (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI];

export async function montar(raiz, { w, h }) {
  c = tela(raiz, w, h);
  const bruto = await (await fetch(new URL('./paises.json', import.meta.url))).json();
  paises = Object.entries(bruto).map(([nome, pols]) => ({ nome, pols: pols.map((p) => p.map(merc)) }));
  const s = acaso(11);
  // De onde vêm os ratos: pontos em volta da cidade. O documento diz "de fora", sem dizer de onde.
  chegadas = Array.from({ length: 26 }, (_, i) => ({ a: s() * Math.PI * 2, r: 0.55 + s() * 0.75, i: 3.2 + s() * 2.6, d: 1.1 + s() * 0.7, k: s() * 2 - 1, n: i }));
  textura = document.createElement('canvas'); textura.width = w; textura.height = h;
  const g = textura.getContext('2d');
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(255,255,255,${s() * 0.035})`; g.fillRect(s() * w, s() * h, 1 + s() * 70, 1.5); }
}

export function quadro(t, { w, h }) {
  // Câmera: começa no sudeste da Ásia e mergulha em Hanói. O zoom é multiplicado, não somado.
  const z = vai(t, 0.5, 2.3, curva.suave);
  const escala = 36 * Math.pow(12, z) * (1 + t * 0.006);
  const [hx, hy] = merc(HANOI);
  const cx = mistura(106.5, hx, curva.chega(z)), cy = mistura(merc([0, 15])[1], hy, curva.chega(z));
  const P = ([x, y]) => [w / 2 + (x - cx) * escala, 1000 - (y - cy) * escala];

  c.fillStyle = MAR; c.fillRect(0, 0, w, h);
  // Ondas do mar: linhas de contorno que acompanham a costa, como nos mapas antigos.
  const todos = new Path2D();
  for (const p of paises) for (const pol of p.pols) { pol.forEach((q, i) => (i ? todos.lineTo(...P(q)) : todos.moveTo(...P(q)))); todos.closePath(); }
  c.lineJoin = 'round';
  for (const [g, a] of [[62, 0.10], [40, 0.14], [20, 0.2]]) { c.strokeStyle = `rgba(126,188,214,${a})`; c.lineWidth = g; c.stroke(todos); }
  for (const p of paises) {
    c.beginPath();
    for (const pol of p.pols) { pol.forEach((q, i) => (i ? c.lineTo(...P(q)) : c.moveTo(...P(q)))); c.closePath(); }
    const vietna = p.nome === 'Vietnam';
    c.fillStyle = vietna ? '#F6C667' : TERRA; c.fill();
    c.strokeStyle = BORDA; c.lineWidth = vietna ? 4 : 2.5; c.stroke();
  }
  c.drawImage(textura, 0, 0);
  const nomes = 1 - vai(t, 0.7, 0.8);
  if (nomes > 0) {
    c.globalAlpha = nomes; c.textAlign = 'center'; c.fillStyle = '#7A6A45';
    for (const [n, lo, la, tam] of [['CHINA', 109.5, 28.5, 64], ['TAILÂNDIA', 101.3, 15.4, 32], ['LAOS', 102.7, 19.5, 28], ['MIANMAR', 96.2, 21.4, 34], ['fronteiras de hoje', 114.5, 12.5, 28]]) { c.font = `600 ${tam}px Oswald`; c.fillStyle = n.startsWith('fron') ? '#9CC3D6' : '#7A6A45'; c.fillText(n, ...P(merc([lo, la]))); }
    c.globalAlpha = 1;
  }

  const [x, y] = P([hx, hy]);
  // Os ratos chegam de fora, por caminhos curvos, e cada chegada engorda o marcador.
  let chegou = 0;
  for (const r of chegadas) {
    const k = limita((t - r.i) / r.d);
    if (k <= 0) continue;
    const [ox, oy] = [x + Math.cos(r.a) * r.r * 620, y + Math.sin(r.a) * r.r * 620];
    const mx = (ox + x) / 2 + Math.sin(r.a) * 130 * r.k, my = (oy + y) / 2 - Math.cos(r.a) * 130 * r.k;
    const em = (u) => [(1 - u) ** 2 * ox + 2 * (1 - u) * u * mx + u * u * x, (1 - u) ** 2 * oy + 2 * (1 - u) * u * my + u * u * y];
    if (k >= 1) { chegou++; continue; }
    const u = curva.suave(k);
    c.strokeStyle = 'rgba(217,72,43,.5)'; c.lineWidth = 5; c.setLineDash([14, 12]); c.beginPath(); c.moveTo(ox, oy);
    for (let i = 1; i <= 20; i++) c.lineTo(...em((u * i) / 20)); c.stroke(); c.setLineDash([]);
    const [px, py] = em(u), [qx, qy] = em(Math.min(1, u + 0.02));
    ratinho(px, py, Math.atan2(qy - py, qx - px), t * 18 + r.n);
  }
  const pino = vai(t, 2.5, 0.4, curva.mola);
  if (pino > 0) {
    const onda = (t * 0.9) % 1;
    c.strokeStyle = `rgba(217,72,43,${0.6 * (1 - onda)})`; c.lineWidth = 6; c.beginPath(); c.arc(x, y, 34 + onda * 120, 0, 7); c.stroke();
    const r = (30 + chegou * 2.2) * pino;
    c.fillStyle = DESTAQUE; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 8; c.stroke();
  }

  const faixa = (s, yy, tam, i, cor = '#fff', txt = '#12222E') => {
    const p = vai(t, i, 0.3, curva.chega); if (p <= 0) return;
    c.font = `700 ${tam}px Oswald`; const m = c.measureText(s).width + 64;
    c.save(); c.beginPath(); c.rect(w / 2 - m / 2, yy - tam * 1.08, m * p, tam * 1.5); c.clip();
    c.fillStyle = cor; c.fillRect(w / 2 - m / 2, yy - tam * 1.08, m, tam * 1.5); c.fillStyle = txt; c.textAlign = 'center'; c.fillText(s, w / 2, yy); c.restore();
  };
  faixa('HANÓI, 1902', 320, 108, 2.6);
  if (t < 5.6) faixa('A CIDADE PAGA POR RATO MORTO', 440, 56, 3.1, DESTAQUE, '#fff');
  else faixa('E CHEGA RATO DE FORA DA CIDADE', 440, 56, 5.6, LUZ, '#12222E');
}

function ratinho(x, y, ang, f) {
  c.save(); c.translate(x, y); c.rotate(ang); c.fillStyle = '#2A2320';
  c.beginPath(); c.ellipse(0, 0, 21, 12, 0, 0, 7); c.fill();
  c.beginPath(); c.ellipse(19, 0, 10, 7, 0, 0, 7); c.fill();
  c.beginPath(); c.arc(11, -9, 6, 0, 7); c.arc(11, 9, 6, 0, 7); c.fill();
  c.strokeStyle = '#2A2320'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-19, 0); c.quadraticCurveTo(-34, Math.sin(f) * 14, -48, Math.sin(f + 1) * 9); c.stroke();
  c.restore();
}
