// Teatro de sombras: personagem em silhueta, luz por trás, cenário em camadas.
// Como não há rosto, tudo depende do contorno. Se a pose não se lê em preto, ela está errada.
import { tela, vai, curva, emDois, acaso, ruido } from 'kit/palco.js';
import { curvar } from 'kit/lapis.js';

export const duracao = 8;
const NOITE = '#0E0B14';
let c, grao;

export function montar(raiz, { w, h }) {
  c = tela(raiz, w, h);
  grao = document.createElement('canvas'); grao.width = w; grao.height = h;
  const g = grao.getContext('2d'), s = acaso(5);
  for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(60,20,0,${s() * 0.09})`; g.fillRect(s() * w, s() * h, 1 + s() * 26, 1); g.fillRect(s() * w, s() * h, 1, 1 + s() * 26); }
}

const forma = (pts, cor, lisa = true) => {
  c.fillStyle = cor; c.beginPath();
  (lisa ? curvar(pts, { fechado: true }) : pts).forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath(); c.fill();
};
// Cada vareta gira em torno do seu pino: é assim que o boneco de sombra se mexe de verdade.
const peca = (x, y, ang, desenha) => { c.save(); c.translate(x, y); c.rotate(ang); desenha(); c.restore(); };
const vareta = (comp, g1, g2) => { c.fillStyle = NOITE; c.beginPath(); c.moveTo(-g1, 0); c.lineTo(g1, 0); c.lineTo(g2, comp); c.lineTo(-g2, comp); c.closePath(); c.fill(); c.beginPath(); c.arc(0, 0, g1, 0, 7); c.arc(0, comp, g2, 0, 7); c.fill(); };

function pessoa(x, y, { braco = 0.2, ante = 0.3, outro = -0.1, passo = 0, tipo = 'fiscal', vira = 1, inclina = 0 }) {
  c.save(); c.translate(x, y); c.scale(vira, 1); c.rotate(inclina);
  for (const s of [-1, 1]) peca(s * 14, -210, s * passo, () => { vareta(112, 24, 17); c.translate(0, 110); c.rotate(Math.max(0, s * passo) * 0.9); vareta(100, 17, 12); c.fillRect(-12, 90, 50, 16); });
  peca(-30, -392, outro, () => { vareta(98, 20, 15); c.translate(0, 96); c.rotate(-0.3); vareta(86, 15, 11); });
  if (tipo === 'fiscal') {
    forma([[-62, -200], [-56, -400], [-20, -428], [26, -428], [56, -396], [60, -200]], NOITE);
    forma([[-40, -470], [-34, -530], [34, -534], [46, -500], [62, -484], [44, -474], [40, -440], [-26, -436]], NOITE);
    forma([[-50, -522], [-44, -580], [44, -590], [48, -532], [88, -518], [84, -508], [-50, -508]], NOITE, false);
    forma([[36, -476], [74, -470], [92, -484], [70, -460], [34, -462]], NOITE, false);
  } else {
    forma([[-66, -190], [-50, -392], [-18, -420], [22, -420], [48, -390], [70, -190]], NOITE);
    forma([[-34, -470], [-30, -520], [32, -520], [42, -488], [52, -474], [38, -462], [32, -434], [-22, -434]], NOITE);
    forma([[-128, -488], [0, -596], [128, -488], [0, -502]], NOITE, false);
  }
  let mao;
  peca(26, -396, -braco, () => {
    vareta(98, 21, 15); c.translate(0, 96); c.rotate(-ante); vareta(88, 15, 11); c.translate(0, 94);
    c.beginPath(); c.arc(0, 0, 17, 0, 7); c.fill();
    mao = c.getTransform();
  });
  c.restore();
  return mao;
}

function ratoS(x, y, esc, passo, rabo) {
  c.save(); c.translate(x, y); c.scale(esc, esc); c.translate(0, Math.abs(Math.sin(passo)) * -8);
  forma([[168, -38], [130, -66], [96, -88], [40, -96], [-20, -116], [-90, -100], [-132, -50], [-100, -16], [30, -12], [120, -18]], NOITE);
  c.beginPath(); c.arc(60, -106, 30, 0, 7); c.fill();
  for (const [px, f] of [[-84, 0], [-52, 3.1], [62, 3.1], [92, 0]]) peca(px, -26, Math.sin(passo + f) * 0.6, () => vareta(34, 9, 6));
  if (rabo) { c.strokeStyle = NOITE; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(-124, -50); c.bezierCurveTo(-200, -30, -220, -120, -300, -90 + Math.sin(passo) * 14); c.stroke(); }
  c.fillStyle = '#FFB45E'; c.beginPath(); c.arc(112, -60, 6, 0, 7); c.fill();
  c.restore();
}

export function quadro(tempo, { w, h }) {
  const t = emDois(tempo, 12), chao = 1380;
  const chama = 1 + ruido(tempo * 3, 2) * 0.025;
  const g = c.createRadialGradient(w / 2, 900, 60, w / 2, 900, 1150 * chama);
  g.addColorStop(0, '#FFE3A3'); g.addColorStop(0.3, '#FDB04F'); g.addColorStop(0.65, '#D4561F'); g.addColorStop(1, '#4A1226');
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.drawImage(grao, 0, 0);

  // Três camadas de telhado, mais claras quanto mais longe. A câmera anda e cada uma desliza num ritmo.
  const cam = t * 14;
  const casas = (base, cor, k, semente, alt) => { const s = acaso(semente); let x = -120 - cam * k; while (x < w + 200) { const l = 130 + s() * 130, a = alt * (0.6 + s() * 0.6); forma([[x, base], [x, base - a], [x - 34, base - a + 6], [x + l * 0.12, base - a - 62], [x + l * 0.88, base - a - 62], [x + l + 34, base - a + 6], [x + l, base - a], [x + l, base]], cor, false); x += l + 8; } };
  casas(chao, 'rgba(190,72,30,.55)', 0.4, 4, 330);
  casas(chao, 'rgba(120,34,32,.75)', 0.8, 9, 190);
  c.fillStyle = NOITE; c.fillRect(0, chao, w, h - chao);
  for (let i = 0; i < 46; i++) { const x = i * 25 - ((cam * 1.6) % 25); c.beginPath(); c.moveTo(x, chao + 2); c.quadraticCurveTo(x + 8, chao - 24 - (i % 4) * 9, x + 14 + Math.sin(t * 2 + i) * 4, chao - 32 - (i % 5) * 8); c.lineTo(x + 10, chao + 2); c.fill(); }

  const letra = (s, y, tam, cor = NOITE) => { c.font = `900 ${tam}px Playfair`; c.textAlign = 'center'; c.fillStyle = cor; c.fillText(s, w / 2, y); };
  if (t < 4.5) {
    letra('Hanói, 1902', 330, 132);
    if (t > 0.9) letra('Paga-se por rabo de rato', 440, 72);
    const da = vai(t, 1.3, 0.5, curva.mola), paga = vai(t, 2.1, 0.5, curva.mola), vaiEmbora = vai(t, 3.3, 1.2, curva.parte);
    const mf = pessoa(290, chao, { braco: 0.15 + paga * 1.2, ante: 0.35 + paga * 0.1, outro: -0.12 });
    const mm = pessoa(800 + vaiEmbora * 480, chao, { tipo: 'morador', vira: vaiEmbora > 0.02 ? 1 : -1, braco: vaiEmbora > 0.02 ? 1.9 : 0.15 + da * 1.15, ante: 0.4, passo: vaiEmbora > 0.02 ? Math.sin(t * 11) * 0.45 : 0 });
    const naMao = (m, desenha) => { c.save(); c.setTransform(1, 0, 0, 1, m.e, m.f); desenha(); c.restore(); };
    const moedinha = () => { c.fillStyle = NOITE; c.beginPath(); c.arc(0, -42, 32, 0, 7); c.fill(); c.fillStyle = '#FFC469'; c.fillRect(-8, -50, 16, 16); };
    if (t < 2.7) {
      naMao(mm, () => { c.strokeStyle = NOITE; c.lineWidth = 12; c.lineCap = 'round'; const b = Math.sin(t * 4) * 16; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-20, 50, 30 + b, 80, b * 1.5, 150); c.stroke(); });
      if (t > 1.9) naMao(mf, moedinha);
    } else naMao(mm, moedinha);
  } else {
    letra('E os ratos voltam', 360, 92);
    if (t > 5.4) letra('sem rabo.', 500, 150);
    pessoa(800, chao, { vira: -1, braco: t > 5.3 ? 2.5 + Math.sin(t * 14) * 0.08 : 0.2, ante: t > 5.3 ? 0.5 : 0.3, inclina: t > 5.3 ? -0.07 : 0 });
    for (let i = 0; i < 5; i++) { const x = -220 - i * 250 + (t - 4.5) * 430; ratoS(x, chao + 6, 0.86 + (i % 3) * 0.12, t * 15 + i, false); }
  }
  const v = c.createRadialGradient(w / 2, 900, 500, w / 2, 900, 1180);
  v.addColorStop(0, 'rgba(20,4,16,0)'); v.addColorStop(1, 'rgba(20,4,16,.7)');
  c.fillStyle = v; c.fillRect(0, 0, w, h);
}
