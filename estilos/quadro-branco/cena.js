// Quadro branco: o desenho nasce na frente de quem assiste.
// O truque é um só: cada traço é desenhado de 0 a 100%, e a caneta fica na ponta dele.
import { tela, limita, curva } from 'kit/palco.js';
import { Lapis, curvar, elipse } from 'kit/lapis.js';

export const duracao = 8;
let c, l;
const PRETO = '#1D2329', AZUL = '#1769C2', VERDE = '#158A4C', VERMELHO = '#D3342A';

// Cada traço: pontos, cor e quanto tempo leva. A fila toda é desenhada em ordem.
const prefeitura = [
  { p: [[130, 900], [290, 780], [450, 900]], reto: 1, d: 0.28 },
  { p: [[150, 900], [150, 1130], [430, 1130], [430, 900]], reto: 1, d: 0.35 },
  { p: [[120, 900], [460, 900]], reto: 1, d: 0.14 },
  { p: [[215, 930], [215, 1110]], reto: 1, d: 0.09 }, { p: [[290, 930], [290, 1110]], reto: 1, d: 0.09 }, { p: [[365, 930], [365, 1110]], reto: 1, d: 0.09 },
];
const ratoPts = [[960, 1080], [920, 1040], [870, 1018], [800, 985], [720, 990], [672, 1030], [664, 1078], [700, 1106], [800, 1110], [900, 1104], [960, 1080]];
const bicho = [
  { p: ratoPts, d: 0.5 }, { p: elipse(872, 1004, 24), fecha: 1, d: 0.16 }, { p: elipse(922, 1062, 5), fecha: 1, d: 0.06 },
  { p: [[664, 1070], [610, 1030], [570, 1060], [530, 1020]], d: 0.25, cor: VERMELHO, rabo: 1 },
];
const seta1 = [{ p: [[500, 860], [600, 800], [700, 860]], d: 0.2, cor: AZUL }, { p: [[672, 862], [702, 864], [704, 830]], reto: 1, d: 0.1, cor: AZUL }];
const seta2 = [{ p: [[700, 1200], [600, 1260], [470, 1200]], d: 0.2, cor: VERDE }, { p: [[500, 1196], [468, 1198], [476, 1232]], reto: 1, d: 0.1, cor: VERDE }];
const corte = [{ p: [[640, 960], [636, 1130]], reto: 1, d: 0.12, cor: VERMELHO, apagaRabo: 1 }];

let fila = [], agora = 0;
function poe(lista, inicio) {
  agora = Math.max(agora, inicio);
  for (const x of lista) { fila.push({ ...x, i: agora, f: agora + x.d }); agora += x.d + 0.03; }
}

export function montar(raiz, { w, h }) {
  c = tela(raiz, w, h);
  l = new Lapis(c, { largura: 11, tremor: 1.4, desenhos: 1, tinta: PRETO });
  fila = []; agora = 0;
  poe(prefeitura, 0.15); poe(bicho, 1.5); poe(seta1, 2.7); poe(seta2, 3.4); poe(corte, 5.0);
}

const textos = [
  { s: 'prefeitura', x: 290, y: 1200, i: 1.15, cor: PRETO, tam: 58 },
  { s: 'paga', x: 600, y: 770, i: 3.05, cor: AZUL, tam: 78 },
  { s: 'rabo', x: 590, y: 1345, i: 3.75, cor: VERDE, tam: 78 },
  { s: 'e o rato?', x: 850, y: 945, i: 4.5, cor: PRETO, tam: 64 },
  { s: 'continua vivo.', x: 540, y: 1500, i: 5.7, cor: VERMELHO, tam: 104 },
];

export function quadro(t, { w, h }) {
  l.em(0);
  const g = c.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#FBFCFC'); g.addColorStop(0.5, '#F1F4F5'); g.addColorStop(1, '#E6EBED');
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  // Restos de apagador: quadro branco limpo demais parece falso.
  c.save(); c.globalAlpha = 0.05; c.strokeStyle = AZUL; c.lineWidth = 46; c.lineCap = 'round';
  for (const [x, y, a] of [[180, 560, 0.2], [620, 1620, -0.15], [760, 640, 0.1]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 300, y + 300 * a); c.stroke(); }
  c.restore();
  l.texto('Hanói, 1902', w / 2, 430, { tamanho: 120, cor: PRETO, peso: 600, fonte: 'Shantell' });
  l.reta([290, 470], [790, 462], { cor: VERMELHO, largura: 10, semente: 1 });

  let ponta = null;
  const foge = curva.parte(limita((t - 6.5) / 1.1)) * 700;
  const cortou = limita((t - 5.15) / 0.4);
  fila.forEach((x, n) => {
    const p = limita((t - x.i) / x.d);
    if (p <= 0) return;
    const bichinho = bicho.some((b) => b.p === x.p) && !x.rabo;
    c.save();
    if (bichinho) c.translate(foge, -Math.abs(Math.sin(foge / 45)) * 22);
    if (x.rabo) { c.translate(0, cortou * 150); c.translate(600, 1045); c.rotate(cortou * -0.5); c.translate(-600, -1045); }
    l.traco(x.p, { cor: x.cor ?? PRETO, curvo: !x.reto, fechado: p >= 1 && !!x.fecha, progresso: curva.suave(p), semente: n + 2, ponta: 0.85 });
    c.restore();
    if (p < 1) { const k = x.reto ? x.p : curvar(x.p); ponta = k[Math.min(k.length - 1, Math.floor(curva.suave(p) * k.length))]; }
  });
  for (const s of textos) {
    const n = Math.floor(limita((t - s.i) / (s.s.length * 0.045)) * s.s.length);
    if (n > 0) l.texto(s.s.slice(0, n), s.x, s.y, { tamanho: s.tam, cor: s.cor, peso: 600 });
    if (n > 0 && n < s.s.length) { c.font = `600 ${s.tam}px Shantell`; const m = c.measureText(s.s); ponta = [s.x - m.width / 2 + (m.width * n) / s.s.length, s.y - 10]; }
  }
  if (ponta) caneta(...ponta);
}

function caneta(x, y) {
  c.save();
  c.translate(x, y);
  // Sombra primeiro, um pouco mais baixa e mais aberta: é ela que descola a caneta do quadro.
  c.save(); c.rotate(0.86); c.fillStyle = 'rgba(20,30,40,.13)'; c.beginPath(); c.roundRect(-18, -370, 46, 350, 22); c.fill(); c.restore();
  c.rotate(0.6);
  c.fillStyle = '#2B3138'; c.beginPath(); c.moveTo(-5, 0); c.lineTo(5, 0); c.lineTo(17, -36); c.lineTo(-17, -36); c.fill();
  c.fillStyle = '#D5DCE1'; c.beginPath(); c.roundRect(-27, -270, 54, 238, 10); c.fill();
  c.fillStyle = '#F7F9FA'; c.fillRect(-19, -262, 14, 222);
  c.fillStyle = AZUL; c.beginPath(); c.roundRect(-27, -210, 54, 120, 3); c.fill();
  c.fillStyle = '#2B3138'; c.beginPath(); c.roundRect(-30, -372, 60, 112, 15); c.fill();
  c.restore();
}
