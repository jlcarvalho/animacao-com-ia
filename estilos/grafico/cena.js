// Gráfico animado: o dado é o personagem. A câmera segue a linha, e o número final chega no clímax.
// Fonte dos números: formulários de 1902 lidos pelo historiador Michael Vann (ver videos/ratos-de-hanoi/MATERIAL.md).
import { tela, vai, curva, limita, mistura } from 'kit/palco.js';

export const duracao = 8;
let c;
const AZUL = '#1B4D89', VERM = '#C8371F', CINZA = '#7B858D', TINTA = '#1A2026';
// Os seis valores que a fonte dá, em ordem. Entre eles a linha é só ligação.
const PONTOS = [[0, 500, '500'], [1, 700, ''], [2, 1000, ''], [3, 5000, '5 mil'], [4, 8000, '8 mil'], [5, 20114, '20.114']];

export function montar(raiz, { w, h }) { c = tela(raiz, w, h); }

export function quadro(t, { w, h }) {
  c.fillStyle = '#FBFBF8'; c.fillRect(0, 0, w, h);
  const txt = (s, x, y, tam, cor = TINTA, peso = 700, al = 'left', fonte = 'Archivo') => { c.font = `${peso} ${tam}px ${fonte}`; c.fillStyle = cor; c.textAlign = al; c.fillText(s, x, y); };
  const p = vai(t, 1.0, 4.2, curva.suave) * 5;
  const i = Math.min(4, Math.floor(p)), f = p - i;
  const agora = mistura(PONTOS[i][1], PONTOS[i + 1][1], limita(f));

  txt('Ratos mortos por dia', 90, 290, 66, TINTA, 800);
  txt('Hanói, abril a junho de 1902', 90, 350, 42, CINZA, 500, 'left', 'Atkinson');

  // O eixo cresce junto com o dado: o espectador sente a escala mudar.
  const teto = Math.max(1600, agora * 1.18);
  const x0 = 100, x1 = 930, y0 = 1420, y1 = 560;
  const X = (k) => x0 + 20 + (k / 5) * (x1 - x0 - 20), Y = (v) => y0 - (v / teto) * (y0 - y1);
  const marcas = [1000, 5000, 10000, 15000, 20000];
  for (const m of marcas) {
    const y = Y(m);
    const op = limita((y - y1 + 40) / 60) * limita((y0 - y - 26) / 60);
    if (op <= 0) continue;
    c.globalAlpha = op; c.strokeStyle = '#DCE1E4'; c.lineWidth = 3; c.beginPath(); c.moveTo(x0, y); c.lineTo(980, y); c.stroke();
    txt(m.toLocaleString('pt-BR'), x0, y - 12, 32, CINZA, 500, 'left', 'Atkinson'); c.globalAlpha = 1;
  }
  c.strokeStyle = TINTA; c.lineWidth = 5; c.beginPath(); c.moveTo(x0, y0); c.lineTo(980, y0); c.stroke();

  const pts = PONTOS.slice(0, i + 1).map(([k, v]) => [X(k), Y(v)]);
  pts.push([X(p), Y(agora)]);
  c.beginPath(); c.moveTo(pts[0][0], y0); pts.forEach((q) => c.lineTo(...q)); c.lineTo(pts.at(-1)[0], y0); c.closePath();
  c.fillStyle = 'rgba(27,77,137,.10)'; c.fill();
  c.beginPath(); pts.forEach((q, k) => (k ? c.lineTo(...q) : c.moveTo(...q)));
  c.strokeStyle = AZUL; c.lineWidth = 13; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke();
  PONTOS.forEach(([k, v, r]) => { if (p >= k - 0.01) { c.fillStyle = '#FBFBF8'; c.strokeStyle = AZUL; c.lineWidth = 7; c.beginPath(); c.arc(X(k), Y(v), 13, 0, 7); c.fill(); c.stroke(); if (r && k < 5) txt(r, X(k) - (k ? 26 : 0), Y(v) - (k ? 18 : 36), 38, AZUL, 700, k ? 'right' : 'center'); } });

  const [px, py] = pts.at(-1);
  if (p < 5) { c.fillStyle = AZUL; c.beginPath(); c.arc(px, py, 19 + Math.sin(t * 12) * 2, 0, 7); c.fill(); }
  const fim = vai(t, 5.15, 0.4, curva.mola);
  if (fim > 0) {
    c.fillStyle = VERM; c.beginPath(); c.arc(px, py, 24 * fim, 0, 7); c.fill();
    c.save(); c.translate(px + 30, py - 48); c.scale(fim, fim); txt('20.114', 0, 0, 132, VERM, 900, 'right'); c.restore();
    txt('num dia só: 12 de junho', px + 30 - 0, py - 190, 42, TINTA, 600, 'right', 'Atkinson');
  }
  if (t > 6.1) { const a = vai(t, 6.1, 0.4); c.globalAlpha = a; txt('E os ratos não acabavam.', 90, 1535 + (1 - a) * 16, 60, TINTA, 800); c.globalAlpha = 1; }
  txt('fonte: Michael Vann, historiador', 90, 1604, 32, CINZA, 500, 'left', 'Atkinson');
}
