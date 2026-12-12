// lapis.js: desenho à mão feito em código.
//
// Três coisas fazem uma linha parecer de mão: a grossura varia, o traço treme um pouco,
// e o mesmo desenho é "refeito" algumas vezes por segundo (os animadores chamam de boil).
import { acaso, ruido, limita } from './palco.js';

// Passa uma curva lisa pelos pontos (Catmull-Rom) e devolve muitos pontinhos.
export function curvar(pontos, { fechado = false, passo = 7 } = {}) {
  const n = pontos.length;
  if (n < 2) return pontos.slice();
  const p = (i) => (fechado ? pontos[(i + n) % n] : pontos[limita(i, 0, n - 1)]);
  const saida = [];
  for (let i = 0; i < (fechado ? n : n - 1); i++) {
    const [a, b, c, d] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
    const trechos = Math.max(2, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / passo));
    for (let k = 0; k < trechos; k++) {
      const t = k / trechos, t2 = t * t, t3 = t2 * t;
      saida.push([0, 1].map((e) =>
        0.5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t2 +
          (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t3)));
    }
  }
  if (!fechado) saida.push(pontos[n - 1]);
  return saida;
}

// Pontos retos viram linha reta com vários pontinhos (para poder tremer).
export function retas(pontos, { fechado = false, passo = 12 } = {}) {
  const saida = [], n = pontos.length;
  for (let i = 0; i < (fechado ? n : n - 1); i++) {
    const a = pontos[i], b = pontos[(i + 1) % n];
    const k = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / passo));
    for (let j = 0; j < k; j++) saida.push([a[0] + ((b[0] - a[0]) * j) / k, a[1] + ((b[1] - a[1]) * j) / k]);
  }
  if (!fechado) saida.push(pontos[n - 1]);
  return saida;
}

export const elipse = (x, y, rx, ry = rx, n = 14) =>
  Array.from({ length: n }, (_, i) => [x + Math.cos((i / n) * Math.PI * 2) * rx, y + Math.sin((i / n) * Math.PI * 2) * ry]);

export class Lapis {
  constructor(c, { tinta = '#16181D', largura = 9, tremor = 1.8, refazer = 7, desenhos = 4 } = {}) {
    Object.assign(this, { c, tinta, largura, tremor, refazer, desenhos, fase: 0, conta: 0 });
  }

  // Chame no começo de cada quadro.
  em(t) {
    this.fase = Math.floor(t * this.refazer + 1e-6) % this.desenhos;
    this.conta = 0;
    return this;
  }

  treme(pts, semente, forca) {
    const s = semente * 13.7 + this.fase * 101.3;
    return pts.map(([x, y], i) => [x + ruido(i * 0.16, s) * forca, y + ruido(i * 0.16, s + 50) * forca]);
  }

  forma(pts, fechado) {
    const { c } = this;
    c.beginPath();
    pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    if (fechado) c.closePath();
  }

  // O traço. progresso < 1 desenha só o começo da linha (para o efeito "sendo desenhado").
  traco(pontos, o = {}) {
    const {
      cor = this.tinta, largura = this.largura, fechado = false, preenche = null, desloca = [0, 0],
      curvo = true, tremor = this.tremor, progresso = 1, semente = ++this.conta, linha = true, ponta = 0.62,
    } = o;
    if (progresso <= 0) return;
    const { c } = this;
    let pts = (curvo ? curvar : retas)(pontos, { fechado });
    pts = this.treme(pts, semente, tremor);
    if (preenche) {
      c.save();
      c.translate(...desloca);
      c.fillStyle = preenche;
      this.forma(pts, true);
      c.fill();
      c.restore();
    }
    if (!linha) return;
    if (fechado) pts = [...pts, pts[0], pts[1]];
    const total = pts.length;
    const ate = Math.max(2, Math.round(total * limita(progresso)));
    const usados = pts.slice(0, ate);
    const esq = [], dir = [];
    usados.forEach(([x, y], i) => {
      const a = usados[Math.max(0, i - 1)], b = usados[Math.min(ate - 1, i + 1)];
      const dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1;
      // Pressão da mão: varia ao longo do traço e afina nas pontas.
      const extremo = fechado ? 1 : limita(Math.min(i, ate - 1 - i) / 5, ponta, 1);
      const g = (largura / 2) * (0.86 + 0.26 * ruido(i * 0.07, semente * 3.1 + this.fase)) * extremo;
      esq.push([x - (dy / m) * g, y + (dx / m) * g]);
      dir.push([x + (dy / m) * g, y - (dx / m) * g]);
    });
    c.fillStyle = cor;
    this.forma([...esq, ...dir.reverse()], true);
    c.fill();
    for (const i of [0, ate - 1]) {
      c.beginPath();
      c.arc(usados[i][0], usados[i][1], (largura / 2) * (fechado ? 0.8 : ponta + 0.2), 0, 7);
      c.fill();
    }
  }

  reta(a, b, o = {}) { this.traco([a, b], { curvo: false, ...o }); }
  circulo(x, y, r, o = {}) { this.traco(elipse(x, y, r, o.ry ?? r), { fechado: true, ...o }); }
  poligono(pts, o = {}) { this.traco(pts, { fechado: true, curvo: false, ...o }); }

  // Hachura: riscos paralelos dentro de uma forma. Dá sombra sem degradê.
  hachura(pts, { cor = this.tinta, largura = 3, passo = 16, angulo = -0.7, semente = ++this.conta } = {}) {
    const { c } = this;
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    const r = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) / 2 + 10;
    const s = acaso(semente + this.fase * 31);
    c.save();
    this.forma(pts, true);
    c.clip();
    c.translate(cx, cy);
    c.rotate(angulo);
    for (let y = -r; y < r; y += passo) {
      const d = () => (s() - 0.5) * 7;
      this.traco([[-r, y + d()], [0, y + d()], [r, y + d()]], { cor, largura, tremor: 1, semente: semente + y });
    }
    c.restore();
  }

  texto(txt, x, y, { tamanho = 64, cor = this.tinta, peso = 700, fonte = 'Shantell', alinha = 'center', gira = 0, base = 'alphabetic' } = {}) {
    const { c } = this;
    c.save();
    c.translate(x + ruido(this.fase, 3) * 0.8, y + ruido(this.fase, 9) * 0.8);
    c.rotate(gira);
    c.font = `${peso} ${tamanho}px ${fonte}`;
    c.fillStyle = cor;
    c.textAlign = alinha;
    c.textBaseline = base;
    c.fillText(txt, 0, 0);
    c.restore();
  }

  noLugar(x, y, desenha, { escala = 1, gira = 0, vira = 1 } = {}) {
    const { c } = this;
    c.save();
    c.translate(x, y);
    c.rotate(gira);
    c.scale(escala * vira, escala);
    desenha();
    c.restore();
  }
}

// Dobra de braço e perna: dado o ombro e a mão, acha o cotovelo.
function junta(a, b, l1, l2, lado) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const d = limita(Math.hypot(dx, dy), 1, (l1 + l2) * 0.999);
  const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - x * x)) * lado;
  const m = Math.hypot(dx, dy) || 1, ux = dx / m, uy = dy / m;
  return {
    meio: [a[0] + ux * x - uy * h, a[1] + uy * x + ux * h],
    fim: [a[0] + ux * d, a[1] + uy * d],
  };
}

// Boneco de palito. Origem nos pés. Você diz onde estão as mãos e os pés, e ele se dobra sozinho.
export function boneco(l, pose = {}) {
  const {
    maoE = [-70, -190], maoD = [70, -190], peE = [-38, 0], peD = [38, 0], inclina = 0, agacha = 0,
    olhar = [0, 0], boca = 'reta', pisca = false, chapeu = null, cor = '#FFFFFF', sobrancelha = 0,
  } = pose;
  const quadril = [inclina * 20, -170 + agacha];
  const ombro = [quadril[0] + inclina * 70, quadril[1] - 150];
  const cab = [ombro[0] + inclina * 26, ombro[1] - 78];
  for (const [pe, lado] of [[peE, -1], [peD, 1]]) {
    const j = junta(quadril, pe, 92, 92, lado * -1);
    l.traco([quadril, j.meio, j.fim, [j.fim[0] + 26, j.fim[1]]], { curvo: false });
  }
  l.traco([quadril, [(quadril[0] + ombro[0]) / 2 + inclina * 6, (quadril[1] + ombro[1]) / 2], ombro]);
  for (const [mao, lado] of [[maoE, 1], [maoD, -1]]) {
    const j = junta([ombro[0], ombro[1] + 14], mao, 84, 84, lado);
    l.traco([[ombro[0], ombro[1] + 14], j.meio, j.fim]);
    l.circulo(j.fim[0], j.fim[1], 11, { preenche: cor, largura: 7 });
  }
  l.circulo(cab[0], cab[1], 66, { preenche: cor });
  const [ox, oy] = olhar;
  for (const s of [-1, 1]) {
    const x = cab[0] + s * 22 + ox * 12, y = cab[1] - 6 + oy * 10;
    if (pisca) l.reta([x - 9, y], [x + 9, y], { largura: 6 });
    else {
      l.c.fillStyle = l.tinta;
      l.c.beginPath();
      l.c.ellipse(x, y, 7, 10, 0, 0, 7);
      l.c.fill();
    }
    if (sobrancelha) l.reta([x - 13, y - 22 - sobrancelha * s * 5], [x + 13, y - 22 + sobrancelha * s * 5], { largura: 6 });
  }
  const bx = cab[0] + ox * 10, by = cab[1] + 28;
  if (boca === 'reta') l.reta([bx - 15, by], [bx + 15, by], { largura: 6 });
  if (boca === 'ri') l.traco([[bx - 20, by - 5], [bx, by + 9], [bx + 20, by - 5]], { largura: 6 });
  if (boca === 'triste') l.traco([[bx - 18, by + 7], [bx, by - 4], [bx + 18, by + 7]], { largura: 6 });
  if (boca === 'o') l.circulo(bx, by + 3, 10, { largura: 6, preenche: '#16181D', ry: 14 });
  if (chapeu) l.noLugar(cab[0], cab[1] - 48, () => chapeu(l), { gira: inclina * 0.2 });
  const ombroMao = (m, lado) => junta([ombro[0], ombro[1] + 14], m, 84, 84, lado).fim;
  return { cabeca: cab, ombro, quadril, maoE: ombroMao(maoE, 1), maoD: ombroMao(maoD, -1) };
}

// Quepe de funcionário público de 1900 e pouco.
export function quepe(l, { cor = '#1F6FB2' } = {}) {
  l.poligono([[-56, 2], [-50, -44], [56, -56], [60, -4]], { preenche: cor, largura: 8 });
  l.traco([[-62, 4], [0, -2], [66, -6], [92, 10]], { largura: 10 });
  l.circulo(8, -27, 9, { largura: 5, preenche: '#FFFFFF' });
}

// Chapéu cônico (nón lá), comum no Vietnã.
export function nonLa(l, { cor = '#F2D27A' } = {}) {
  l.traco([[-104, 12], [-50, -34], [0, -74], [50, -34], [104, 12], [0, 26]], { fechado: true, curvo: false, preenche: cor, largura: 8 });
  l.traco([[-62, 2], [0, 12], [62, 2]], { largura: 4 });
}

// Rabo: grosso na base, fino na ponta, rosado. É o personagem da história, então precisa ser reconhecido sozinho.
export function desenhaRabo(l, pontos, largura = 17, cor = '#E9A9A0') {
  const p = curvar(pontos), n = p.length, esq = [], dir = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1, g = (largura / 2) * (1 - 0.8 * (i / n));
    if (i % 4 && i < n - 1) return;
    esq.push([x - (dy / m) * g, y + (dx / m) * g]);
    dir.push([x + (dy / m) * g, y - (dx / m) * g]);
  });
  l.traco([...esq, ...dir.reverse()], { fechado: true, preenche: cor, largura: Math.max(3.5, Math.min(9, largura * 0.3)), tremor: 1 });
}

// Rato de perfil, olhando para a direita. Origem no chão, embaixo da barriga.
// passo: fase da caminhada (0 a 1). rabo: 0 (cortado) a 1 (inteiro).
export function rato(l, { passo = null, rabo = 1, cor = '#B9C6D0', assustado = false, t = 0, morto = false, fitinha = true } = {}) {
  const anda = passo !== null;
  const pulo = anda ? Math.abs(Math.sin(passo * Math.PI * 2)) * -7 : 0;
  const c = l.c;
  c.save();
  if (morto) { c.translate(0, -118); c.scale(1, -1); }
  c.translate(0, pulo - 16);
  // Rabo primeiro, para ficar atrás do corpo.
  if (rabo > 0.02) {
    const pts = [];
    for (let i = 0; i <= 8; i++) {
      const k = (i / 8) * rabo;
      const onda = Math.sin(k * 5 - (anda ? passo * Math.PI * 2 : t * 3)) * 26 * k;
      pts.push([-128 - k * 190, -52 - k * k * 88 + onda]);
    }
    desenhaRabo(l, pts, 17);
  } else if (fitinha) {
    // Sem rabo: um toquinho com curativo em cruz.
    l.circulo(-142, -62, 19, { preenche: '#FFFFFF', largura: 7 });
    l.reta([-151, -71], [-133, -53], { largura: 6, cor: '#D6402B' });
    l.reta([-133, -71], [-151, -53], { largura: 6, cor: '#D6402B' });
  }
  const perna = (x, fase, atras) => {
    const g = anda ? Math.sin((passo + fase) * Math.PI * 2) : 0;
    const sobe = anda ? Math.max(0, Math.cos((passo + fase) * Math.PI * 2)) * 14 : 0;
    l.traco([[x, -26], [x + g * 14, -2 - sobe], [x + g * 34 + 4, 12 - sobe - pulo], [x + g * 34 + 24, 13 - sobe - pulo]], { largura: 10, cor: atras ? '#6E7C88' : l.tinta });
  };
  perna(-82, 0.5, true);
  perna(64, 0, true);
  const corpo = [[166, -44], [136, -70], [104, -92], [66, -98], [10, -122], [-62, -120], [-118, -88], [-132, -50], [-104, -20], [-20, -12], [70, -14], [126, -24]];
  l.traco(corpo, { fechado: true, preenche: cor, desloca: [5, 5] });
  perna(-58, 0, false);
  perna(88, 0.5, false);
  l.circulo(62, -108, 30, { preenche: cor });
  l.circulo(64, -106, 15, { preenche: '#E9A9A0', linha: false });
  l.circulo(168, -46, 9, { preenche: '#D6402B', largura: 5 });
  if (morto) {
    for (const s of [-1, 1]) l.reta([104 - 9, -62 - 9 * s], [104 + 9, -62 + 9 * s], { largura: 6 });
  } else {
    c.fillStyle = '#FFFFFF';
    c.beginPath(); c.arc(106, -66, assustado ? 17 : 12, 0, 7); c.fill();
    if (assustado) l.circulo(106, -66, 17, { largura: 5 });
    c.fillStyle = l.tinta;
    c.beginPath(); c.arc(109, -66, assustado ? 6 : 8, 0, 7); c.fill();
  }
  for (const a of [-0.28, 0.02, 0.3]) {
    l.reta([140, -42], [140 + Math.cos(a) * 46, -42 + Math.sin(a) * 46], { largura: 3.5 });
  }
  c.restore();
}

// Moeda de furo quadrado, como as que circulavam na Indochina.
export function moeda(l, { r = 44, cor = '#F2B632', gira = 1 } = {}) {
  l.traco(elipse(0, 0, r * Math.max(0.12, Math.abs(gira)), r), { fechado: true, preenche: cor, largura: 8 });
  if (Math.abs(gira) > 0.35) {
    const q = r * 0.26, k = Math.abs(gira);
    l.poligono([[-q * k, -q], [q * k, -q], [q * k, q], [-q * k, q]], { largura: 6, preenche: '#FFFFFF' });
  }
}

// Folha de animação: papel com furos de registro, guias azuis e o número do quadro.
export function folha(c, w, h, { papel = '#F7F9FA', azul = '#8CC3E8', guias = true, furos = true, rotulo = '' } = {}) {
  c.fillStyle = papel;
  c.fillRect(0, 0, w, h);
  const s = acaso(7);
  for (let i = 0; i < 900; i++) {
    c.fillStyle = `rgba(40,70,90,${s() * 0.035})`;
    c.fillRect(s() * w, s() * h, 1 + s() * 3, 1 + s() * 2);
  }
  if (guias) {
    c.strokeStyle = azul;
    c.globalAlpha = 0.5;
    c.lineWidth = 2;
    c.strokeRect(54, 150, w - 108, h - 300);
    c.globalAlpha = 0.28;
    c.beginPath();
    c.moveTo(w / 2, 150); c.lineTo(w / 2, h - 150);
    c.moveTo(54, h / 2); c.lineTo(w - 54, h / 2);
    c.stroke();
    c.globalAlpha = 1;
  }
  if (furos) {
    c.fillStyle = '#20262C';
    c.beginPath(); c.arc(w / 2, 74, 20, 0, 7); c.fill();
    for (const x of [w / 2 - 300, w / 2 + 300]) {
      c.beginPath(); c.roundRect(x - 44, 61, 88, 26, 13); c.fill();
    }
  }
  if (rotulo) {
    c.font = '500 26px "Atkinson Mono"';
    c.fillStyle = '#4E93C4';
    c.textAlign = 'left';
    c.fillText(rotulo, 60, 136);
  }
}
