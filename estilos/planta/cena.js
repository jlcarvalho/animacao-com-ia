// Planta técnica: corte, cota e seta. O estilo certo quando a história é um mecanismo.
// Aqui ele explica por que a caçada começou: o esgoto novo virou estrada de rato.
import { tela, vai, curva, limita, mistura } from 'kit/palco.js';

export const duracao = 8;
const AZUL = '#0D3B66', LINHA = '#DCEBF7', FRACA = 'rgba(220,235,247,.35)', AMAR = '#FFD23F';
let c, papel;

export function montar(raiz, { w, h }) {
  c = tela(raiz, w, h);
  papel = document.createElement('canvas'); papel.width = w; papel.height = h;
  const g = papel.getContext('2d'); g.fillStyle = AZUL; g.fillRect(0, 0, w, h);
  for (let x = 0; x <= w; x += 36) { g.fillStyle = x % 180 ? 'rgba(255,255,255,.045)' : 'rgba(255,255,255,.1)'; g.fillRect(x, 0, 2, h); }
  for (let y = 0; y <= h; y += 36) { g.fillStyle = y % 180 ? 'rgba(255,255,255,.045)' : 'rgba(255,255,255,.1)'; g.fillRect(0, y, w, 2); }
}

// Desenha um caminho SVG "crescendo", usando o comprimento dele.
const medidor = document.createElementNS('http://www.w3.org/2000/svg', 'path');
function risca(d, p, { cor = LINHA, g = 5, tracejado = null, preenche = null } = {}) {
  if (p <= 0) return;
  medidor.setAttribute('d', d);
  const L = medidor.getTotalLength(), k = new Path2D(d);
  if (preenche && p >= 1) { c.fillStyle = preenche; c.fill(k); }
  c.strokeStyle = cor; c.lineWidth = g; c.lineCap = 'round'; c.lineJoin = 'round';
  c.setLineDash(p < 1 ? [L * p, L] : tracejado ?? []); c.stroke(k); c.setLineDash([]);
}
const txt = (s, x, y, tam, { cor = LINHA, al = 'left', p = 1, fonte = 'Atkinson Mono', peso = 500 } = {}) => { const n = Math.floor(limita(p) * s.length); c.font = `${peso} ${tam}px ${fonte}`; c.fillStyle = cor; c.textAlign = al; c.fillText(s.slice(0, n), x, y); };

// O caminho que o rato faz: esgoto, curva, subida pelo cano, vaso.
const ROTA = 'M120 1400 L560 1400 Q640 1400 640 1320 L640 1010 Q640 950 700 946 Q742 940 742 900 L742 850';
const CANO_E = 'M60 1340 L540 1340 Q586 1340 586 1290 L586 1000 Q586 900 690 900';
const CANO_D = 'M60 1460 L1020 1460 M1020 1340 L694 1340 L694 1010 Q694 992 720 992 L760 992';

export function quadro(t, { w, h }) {
  c.drawImage(papel, 0, 0);
  const r = (i, d = 0.5) => vai(t, i, d, curva.suave);
  risca('M44 150 H1036 V1760 H44 Z', r(0, 0.6), { g: 4 });
  txt('FIG. 1', 80, 250, 40, { p: r(0.2, 0.3) });
  txt('HANÓI, BAIRRO FRANCÊS, 1902', 80, 310, 40, { p: r(0.3, 0.6) });
  txt('corte da casa e do esgoto · ilustração', 80, 360, 30, { cor: 'rgba(220,235,247,.7)', p: r(0.5, 0.6) });

  // Casa em corte
  risca('M220 560 L600 430 L980 560', r(0.5, 0.5), { g: 7 });
  risca('M270 560 V1080 M935 560 V1080', r(0.8, 0.4), { g: 7 });
  risca('M180 1080 H586 M694 1080 H1000', r(1.0, 0.4), { g: 7 });
  risca('M330 660 H450 V820 H330 Z M390 660 V820 M330 740 H450', r(1.1, 0.5), { g: 4 });
  // Terra hachurada
  for (let i = 0; i < 24; i++) { const x = 70 + i * 40; if (x > 560 && x < 700) continue; risca(`M${x} 1120 l26 -30`, r(1.2 + i * 0.01, 0.2), { g: 3, cor: FRACA }); }
  // Vaso
  risca('M690 800 H830 Q826 880 780 900 L776 960 H716 L712 904 Q690 880 690 800 Z', r(1.3, 0.5), { g: 6 });
  risca('M830 800 V700 H900 V800 Z M900 730 h14', r(1.5, 0.4), { g: 6 });
  risca(CANO_E, r(1.6, 0.7)); risca(CANO_D, r(1.6, 0.7));
  // Água
  if (t > 2.1) { c.save(); c.globalAlpha = vai(t, 2.1, 0.3); c.strokeStyle = '#7CC4F2'; c.lineWidth = 5; for (const k of [0, 1]) { c.beginPath(); for (let x = 70; x < 1010; x += 8) { const y = 1432 + k * 14 + Math.sin(x * 0.05 + t * 5 + k) * 4; x === 70 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); } c.restore(); }

  // Cotas e rótulos
  const rot = (s, x, y, d, i, al) => { risca(d, r(i, 0.25), { g: 3, cor: AMAR }); txt(s, x, y, 36, { cor: AMAR, p: r(i + 0.15, 0.35), al }); };
  rot('ESGOTO NOVO', 130, 1560, 'M240 1520 L280 1470', 2.1);
  rot('DESCARGA', 835, 640, 'M865 656 L865 690', 2.4, 'center');

  // O rato sobe pela rota, e a seta vai junto com ele.
  medidor.setAttribute('d', ROTA);
  const L = medidor.getTotalLength(), p = vai(t, 3.0, 2.7, (x) => x) ;
  if (p > 0) {
    c.strokeStyle = AMAR; c.lineWidth = 6; c.setLineDash([4, 18]); c.lineDashOffset = 0; c.lineCap = 'round';
    const k = new Path2D(); for (let i = 0; i <= 60; i++) { const q = medidor.getPointAtLength((L * p * i) / 60); i ? k.lineTo(q.x, q.y) : k.moveTo(q.x, q.y); } c.stroke(k); c.setLineDash([]);
    const a = medidor.getPointAtLength(L * p), b = medidor.getPointAtLength(Math.max(0, L * p - 6));
    const pula = vai(t, 5.75, 0.6, curva.chega);
    rato(a.x + pula * -30, a.y - 4 - Math.sin(pula * Math.PI) * 120 - pula * 46, p < 1 ? Math.atan2(a.y - b.y, a.x - b.x) : mistura(-Math.PI / 2, Math.PI, pula), t, pula > 0.5);
  }
  if (t > 5.8) {
    const f = vai(t, 5.8, 0.35, curva.mola);
    c.save(); c.translate(w / 2, 1655); c.scale(f, f); c.fillStyle = AMAR; c.fillRect(-430, -66, 860, 112); c.restore();
    if (f > 0.6) txt('SOBE PELO CANO, SAI NO VASO', w / 2, 1668, 50, { cor: AZUL, al: 'center', peso: 800, fonte: 'Archivo' });
  }
}
function rato(x, y, ang, t, deitado) {
  c.save(); c.translate(x, y); c.rotate(ang); if (deitado) c.scale(1, -1);
  c.strokeStyle = AMAR; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-40, 4); c.quadraticCurveTo(-66, Math.sin(t * 16) * 18, -100, Math.sin(t * 16 + 1) * 12); c.stroke();
  c.fillStyle = AZUL; c.beginPath(); c.moveTo(62, 8); c.quadraticCurveTo(36, -26, 0, -28); c.quadraticCurveTo(-46, -28, -44, 8); c.quadraticCurveTo(-44, 22, -20, 22); c.lineTo(34, 22); c.quadraticCurveTo(56, 22, 62, 8); c.fill(); c.stroke();
  c.beginPath(); c.arc(16, -28, 12, 0, 7); c.fill(); c.stroke();
  c.fillStyle = AMAR; c.beginPath(); c.arc(38, -4, 5, 0, 7); c.fill();
  c.restore();
}
