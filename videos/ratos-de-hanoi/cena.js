// A cidade que pagou por rabo de rato.
//
// A tela tem dois andares. Em cima, a rua, onde a prefeitura paga. Embaixo, o esgoto,
// que ninguém olha e vai enchendo. A ironia da história está no andar de baixo.
import { tela, vai, entre, curva, emDois, limita, mistura, acaso } from 'kit/palco.js';
import { Lapis, boneco, quepe, nonLa, rato, moeda, folha, desenhaRabo } from 'kit/lapis.js';
import { criarLegenda } from 'kit/legenda.js';
import { traducao } from './en.js';

export const fps = 30;
const TINTA = '#16181D', AZUL = '#1F6FB2', CLARO = '#8CC3E8', VERMELHO = '#D6402B', OURO = '#F2B632';
const RUA = 1070, ESGOTO = 1632;
let c, l, legenda, fundos, voz, tr = (txt) => txt;

export function montar(raiz, ctx) {
  // A mesma cena serve às duas versões. Em inglês, en.js troca o texto da tela e as palavras que disparam cada imagem.
  voz = ctx.voz.idioma.startsWith('en') ? traducao.voz(ctx.voz) : ctx.voz;
  if (voz !== ctx.voz) tr = traducao.tela;
  // O fundo tem quatro versões, uma para cada "refazer" do traço. Desenhar uma vez só deixa o render rápido.
  fundos = [0, 1, 2, 3].map((f) => {
    const p = document.createElement('canvas');
    p.width = ctx.w; p.height = ctx.h;
    const x = p.getContext('2d');
    folha(x, ctx.w, ctx.h, { guias: false });
    const b = new Lapis(x, { largura: 8 });
    b.fase = f;
    terra(b, ctx.w);
    return p;
  });
  c = tela(raiz, ctx.w, ctx.h);
  l = new Lapis(c, { largura: 9 });
  const escreve = l.texto.bind(l);
  l.texto = (txt, ...resto) => escreve(tr(txt), ...resto);
  legenda = criarLegenda(raiz, voz.falas, { topo: 1112, fonte: '800 60px Atkinson', destaque: VERMELHO, fundo: '#FFFFFF', maxLetras: 25 });
}

function terra(b, w) {
  b.hachura([[-20, RUA + 8], [w + 20, RUA + 8], [w + 20, 1326], [-20, 1326]], { largura: 3, passo: 24, cor: '#A9B8C2' });
  b.hachura([[-20, 1690], [w + 20, 1690], [w + 20, 1830], [-20, 1830]], { largura: 3, passo: 24, cor: '#A9B8C2' });
  b.c.fillStyle = '#E3EBF0';
  b.c.fillRect(0, 1330, w, 356);
  b.reta([-20, RUA], [w + 20, RUA], { largura: 10 });
  b.traco([[-20, 1330], [300, 1324], [700, 1334], [w + 20, 1328]], { largura: 9 });
  b.traco([[-20, 1688], [400, 1692], [800, 1684], [w + 20, 1690]], { largura: 9 });
  for (const x of [170, 540, 910]) b.traco([[x - 8, 1332], [x - 22, 1500], [x - 8, 1684]], { largura: 4, cor: '#8FA3B0' });
}

// --- O andar de baixo: começa com dois ratos e termina lotado.
const sorte = acaso(19);
const RATOS = Array.from({ length: 17 }, (_, i) => ({
  nasce: i < 2 ? -9 : 3 + (i - 2) * 2.55, vel: 95 + sorte() * 120, lado: i % 2 ? -1 : 1,
  x: sorte() * 1500, y: ESGOTO + 8 + (i % 3) * 15 - 14, tam: 0.5 + sorte() * 0.2, ginga: sorte(),
}));
function esgoto(t) {
  const semRabo = voz.quando('f07', 'apareceram');
  [...RATOS].sort((a, b) => a.y - b.y).forEach((r) => {
    if (t < r.nasce) return;
    const i = RATOS.indexOf(r), volta = 1500;
    const anda = (r.x + (t + 9) * r.vel) % volta;
    const x = r.lado > 0 ? anda - 210 : 1290 - anda;
    const inteiro = t < semRabo || i % 3 === 0;
    l.noLugar(x, r.y, () => rato(l, { passo: (t * r.vel * 0.011 + r.ginga) % 1, rabo: inteiro ? 1 : 0, fitinha: !inteiro }), { escala: r.tam, vira: r.lado });
  });
}

// --- Peças que se repetem.
const titulo = (txt, y, o = {}) => l.texto(txt, 540, y, { tamanho: 104, peso: 800, ...o });
const anda = (t) => Math.sin(t * 17);
const pernas = (t, on = true) => { const a = on ? anda(t) : 0; return { peE: [-38 + a * 40, Math.min(0, -a * 22)], peD: [38 - a * 40, Math.min(0, a * 22)] }; };

function rabinho(x, y, t, tam = 1) {
  const b = Math.sin(t * 5) * 10, k = tam ** 0.7;
  desenhaRabo(l, [[x, y], [x - 14 * k + b * 0.3, y + 45 * tam], [x + 16 * k + b, y + 90 * tam], [x - 16 * k + b * 1.6, y + 135 * tam]], 20 * k);
}
function etiqueta(txt, y) {
  c.font = '500 30px "Atkinson Mono"';
  const w = c.measureText(tr(txt)).width;
  c.fillStyle = '#FFFFFF'; c.fillRect(540 - w / 2 - 18, y - 34, w + 36, 50);
  l.reta([540 - w / 2 - 18, y + 18], [540 + w / 2 + 18, y + 18], { largura: 4, cor: CLARO });
  l.texto(txt, 540, y, { tamanho: 30, peso: 500, fonte: '"Atkinson Mono"', cor: AZUL });
}
function monte(x, y, n, t, ate = 1) {
  // Monte de ratos: fileiras que encolhem conforme sobem.
  const s = acaso(5);
  let k = 0;
  for (let f = 0; k < n && f < 9; f++) for (let j = 0; j < 7 - f * 0.8 && k < n; j++, k++) {
    const cai = limita((ate * n - k) / 2);
    const px = x + (j - (6 - f * 0.8) / 2) * 96 + (s() - 0.5) * 36, py = y - f * 44 + 2, g = (s() - 0.5) * 0.5, v = s() > 0.5 ? 1 : -1;
    if (cai > 0) l.noLugar(px, py - (1 - curva.quica(cai)) * 420, () => rato(l, { morto: true, rabo: 0.8, fitinha: false, t: k }), { escala: 0.5, gira: g, vira: v });
  }
}
function prefeitura(x, y, e = 1) {
  l.noLugar(x, y, () => {
    l.poligono([[-190, 0], [-190, -250], [190, -250], [190, 0]], { preenche: '#FFFFFF' });
    l.poligono([[-225, -250], [0, -372], [225, -250]], { preenche: CLARO });
    for (const i of [-130, -45, 45, 130]) { l.reta([i, -8], [i, -236], { largura: 13 }); }
    l.reta([0, -372], [0, -470], { largura: 8 });
    bandeira(0, -470, 0.5);
    l.texto('PREFEITURA', 0, -268, { tamanho: 34, peso: 800 });
  }, { escala: e });
}
function bandeira(x, y, e, t = 0) {
  l.noLugar(x, y, () => {
    const o = (k) => Math.sin(t * 6 + k) * 7;
    [AZUL, '#FFFFFF', VERMELHO].forEach((cor, i) => l.poligono([[i * 72, o(i)], [i * 72 + 72, o(i + 1)], [i * 72 + 72, 140 + o(i + 1)], [i * 72, 140 + o(i)]], { preenche: cor, largura: 7 }));
  }, { escala: e });
}
const cartaz = (linhas, x, y, w, h, gira = 0) => l.noLugar(x, y, () => {
  l.poligono([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], { preenche: '#FFFFFF', desloca: [0, 0] });
  linhas.forEach(([txt, yy, o]) => l.texto(txt, 0, yy, o));
}, { gira });

// --- As cenas. Cada uma começa na primeira palavra da sua fala.
const CENAS = {
  // "Em 1902, Hanói contou 640 mil ratos mortos. Num mês só."
  f01(t) {
    const n = voz.quando('f01', '640'), m = voz.quando('f01', 'Num');
    monte(610, RUA, 34, t, limita(0.42 + t / 4.2));
    const p = vai(t, n, 0.28, curva.mola);
    if (t < n) { titulo('Hanói, 1902', 400, { tamanho: 124 }); }
    else l.noLugar(540, 430, () => l.texto('640.000 ratos', 0, 0, { tamanho: 112, peso: 800, cor: VERMELHO }), { escala: mistura(1.5, 1, p) });
    if (t >= m) { l.texto('em um mês', 540, 545, { tamanho: 84, cor: AZUL }); l.traco([[350, 572], [520, 584], [735, 566]], { cor: AZUL, largura: 8, progresso: vai(t, m + 0.15, 0.3) }); etiqueta('conta do governo colonial, 1903', 300); }
    l.noLugar(165, RUA, () => {
      const b = boneco(l, { maoD: [98, -258 - Math.sin(t * 9) * 6], maoE: [-58, -186], olhar: [1, -0.6], boca: t > m ? 'ri' : 'o', chapeu: quepe, pisca: entre(t, 1.2, 1.32) });
      l.noLugar(b.maoD[0] + 10, b.maoD[1] - 42, () => moeda(l, { r: 34, gira: Math.cos(t * 7) }));
    }, { escala: 1.12 });
  },
  // "E parte deles nem era da cidade."
  f02(t) {
    const d = voz.quando('f02', 'deles'), s = t - voz.comeco('f02');
    l.reta([330, RUA], [330, 560], { largura: 14 });
    cartaz([['HANÓI', 26, { tamanho: 78, peso: 800 }]], 330, 600, 320, 130, -0.03);
    l.texto('cidade', 170, 800, { tamanho: 48, cor: AZUL }); l.texto('fora', 520, 800, { tamanho: 48, cor: AZUL });
    l.traco([[250, 830], [170, 842], [90, 830]], { cor: CLARO, largura: 6 }); l.traco([[440, 830], [520, 842], [600, 830]], { cor: CLARO, largura: 6 });
    if (t > d) titulo('trazidos de fora', 420, { cor: VERMELHO, tamanho: 110 });
    l.noLugar(1010 - s * 235, RUA, () => {
      const b = boneco(l, { maoE: [-112, -300], maoD: [-92, -226], olhar: [-1, 0], boca: 'ri', inclina: -0.2, chapeu: nonLa, ...pernas(t) });
      l.noLugar(b.maoE[0] - 4, b.maoE[1] + 96, () => rato(l, { morto: true, fitinha: false, t }), { escala: 0.62, gira: 1.45 });
    }, { escala: 1.12 });
  },
  // "Hanói era uma colônia francesa, e a peste vinha na pulga do rato."
  f03(t) {
    const peste = voz.quando('f03', 'peste'), pulga = voz.quando('f03', 'pulga');
    if (t < peste - 0.1) {
      const s = t - voz.comeco('f03'), sobe = vai(t, voz.quando('f03', 'colônia') - 0.1, 0.7, curva.suave);
      l.reta([250, RUA], [250, 400], { largura: 14 });
      bandeira(257, mistura(860, 420, sobe), 1.8, t);
      l.noLugar(830, RUA, () => boneco(l, { olhar: [-1, -1], maoE: [-60, -190], maoD: [70, -190], chapeu: nonLa, boca: 'reta', pisca: entre(s, 0.9, 1.05) }), { escala: 1.05 });
    } else {
      titulo('peste', 420, { tamanho: 150, cor: VERMELHO });
      l.noLugar(400, RUA, () => rato(l, { t, rabo: 1 }), { escala: 1.45 });
      const p = vai(t, pulga - 0.05, 0.35, curva.mola);
      if (p > 0) {
        l.traco([[470, 925], [560, 840], [640, 780]], { cor: AZUL, largura: 6, progresso: p });
        l.noLugar(770, 690, () => {
          l.circulo(0, 0, 158, { preenche: '#FFFFFF', cor: AZUL, largura: 12 });
          const y = -Math.abs(Math.sin(t * 5)) * 34;
          l.traco([[-58, y + 10], [-30, y - 34], [26, y - 44], [64, y - 8], [40, y + 30], [-20, y + 36]], { fechado: true, preenche: '#8A5A3C', largura: 7 });
          for (const x of [-26, 4, 32]) l.traco([[x, y + 26], [x + 18, y + 52], [x - 4, y + 74]], { largura: 6 });
          l.circulo(44, y - 14, 5, { preenche: TINTA, largura: 3 });
          l.texto('pulga', 0, 122, { tamanho: 46, cor: AZUL });
        }, { escala: p });
      }
    }
  },
  // "Então a prefeitura prometeu dez centavos por rato morto."
  f04(t) {
    const dez = voz.quando('f04', 'dez');
    prefeitura(330, RUA, 1.1);
    const p = vai(t, dez - 0.1, 0.35, curva.mola);
    if (p > 0) l.noLugar(0, (1 - p) * -260, () => cartaz([['10 cents por rato', 24, { tamanho: 66, peso: 800, cor: VERMELHO }]], 540, 372, 700, 150, -0.02));
    l.noLugar(800, RUA, () => {
      const b = boneco(l, { maoE: p > 0 ? [-104, -430] : [-90, -230], maoD: [84, -230 - Math.sin(t * 8) * 10], olhar: [-0.4, p > 0 ? -1 : 0], boca: 'ri', chapeu: quepe, inclina: -0.08 });
      l.noLugar(b.maoD[0] + 8, b.maoD[1] - 40, () => moeda(l, { r: 32, gira: Math.cos(t * 6) }));
    }, { escala: 1.06 });
  },
  // "Veio rato de todo lado. Inclusive de fora, trazido só pelo prêmio."
  f05(t) {
    const s = t - voz.comeco('f05'), inc = voz.quando('f05', 'Inclusive'), pr = voz.quando('f05', 'prêmio');
    titulo(t < inc ? 'rato de todo lado' : 'e de fora também', 420, { tamanho: 104, cor: t < inc ? TINTA : VERMELHO });
    for (let i = 0; i < 4; i++) {
      const alvo = 830 - i * 235, x = alvo + Math.max(0, 1 - s / (1 + i * 0.25)) * 900, chegou = s > 1 + i * 0.25;
      l.noLugar(x, RUA, () => {
        const b = boneco(l, { maoE: [-84, -330 - (chegou ? Math.sin(t * 6 + i) * 10 : 0)], maoD: [58, -184], olhar: [-1, 0], boca: i % 2 ? 'reta' : 'ri', chapeu: nonLa, ...pernas(t + i, !chegou) });
        l.noLugar(b.maoE[0], b.maoE[1] + 84, () => rato(l, { morto: true, fitinha: false, t: i }), { escala: 0.5, gira: 1.5 });
      }, { escala: 0.94 });
    }
    if (t > pr - 0.2) for (let i = 0; i < 5; i++) { const k = limita((t - pr + 0.2 - i * 0.06) / 0.5); if (k > 0) l.noLugar(170 + i * 190, mistura(260, 560 + (i % 2) * 34, curva.quica(k)), () => moeda(l, { r: 38, gira: Math.cos(t * 6 + i) })); }
  },
  // "Segundo o historiador Michael Vann, a certa altura passou a valer só o rabo,
  //  pra ninguém empilhar bicho morto na prefeitura."
  f06(t) {
    const so = voz.quando('f06', 'só'), pra = voz.quando('f06', 'pra');
    etiqueta('segundo Michael Vann, historiador', 300);
    if (t < so) {
      prefeitura(320, RUA, 1.02);
      monte(600, RUA, 20, t, limita(0.5 + (t - voz.comeco('f06')) / 3));
      l.noLugar(905, RUA, () => boneco(l, { maoE: [-30, -372], maoD: [66, -190], olhar: [-1, 0.4], boca: 'triste', inclina: 0.22, chapeu: quepe, sobrancelha: 2 }), { escala: 1.02 });
      for (let i = 0; i < 3; i++) l.traco([[520 + i * 80, 700], [505 + i * 80, 660], [535 + i * 80, 620], [518 + i * 80, 575]], { cor: '#7F9A4E', largura: 6 });
    } else if (t < pra) {
      titulo('só o rabo', 450, { tamanho: 150, cor: VERMELHO });
      const p = vai(t, so, 0.3, curva.mola);
      l.noLugar(540, 540, () => rabinho(0, 0, t, 3.2), { escala: p });
      l.circulo(540, 760, 215, { cor: VERMELHO, largura: 9, ry: 240 });
    } else {
      prefeitura(330, RUA, 1.1);
      titulo('sem bicho morto aqui', 420, { tamanho: 86 });
      l.noLugar(800, RUA, () => {
        const b = boneco(l, { maoE: [-110, -300], maoD: [70, -190], olhar: [-0.4, 0.4], boca: 'ri', chapeu: quepe });
        rabinho(b.maoE[0], b.maoE[1], t);
      }, { escala: 1.06 });
    }
  },
  // "E aí apareceram, perto da cidade, ratos vivos. Sem rabo."
  f07(t) {
    const viv = voz.quando('f07', 'vivos'), sem = voz.quando('f07', 'Sem'), s = t - voz.quando('f07', 'apareceram');
    etiqueta('segundo Michael Vann, historiador', 300);
    if (t > viv - 0.2) titulo(t < sem ? 'ratos vivos' : 'sem rabo', 450, { tamanho: 150, cor: t < sem ? TINTA : VERMELHO });
    l.reta([150, RUA], [150, 700], { largura: 12 });
    cartaz([['HANÓI', 18, { tamanho: 54, peso: 800 }]], 150, 720, 220, 96, 0.03);
    const para = voz.quando('f07', 'vivos');
    const x = t < para ? -250 + Math.max(0, s) * 560 : Math.min(620, -250 + (para - voz.quando('f07', 'apareceram')) * 560);
    const parado = t >= para || x >= 620;
    l.noLugar(Math.min(x, 620), RUA, () => rato(l, { passo: parado ? null : (t * 2.8) % 1, rabo: 0, t, assustado: t > sem }), { escala: 1.6 });
    if (t > sem) l.circulo(Math.min(x, 620) - 226, RUA - 124, 82, { cor: VERMELHO, largura: 10 });
  },
  // "A conta é simples. Rato morto paga uma vez. Rato solto faz filhote, e filhote tem rabo."
  f08(t) {
    const m = voz.quando('f08', 'morto') - 0.2, s = voz.quando('f08', 'solto') - 0.2, f = voz.quando('f08', 'filhote'), r = voz.quando('f08', 'tem');
    titulo('a conta', 360, { tamanho: 96, cor: AZUL });
    l.traco([[400, 384], [540, 396], [690, 380]], { cor: CLARO, largura: 7, progresso: vai(t, voz.comeco('f08') + 0.3, 0.4) });
    if (t > m) {
      l.noLugar(270, 560, () => rato(l, { morto: true, fitinha: false }), { escala: 0.8 });
      l.texto('=', 505, 545, { tamanho: 100 });
      if (t > voz.quando('f08', 'uma')) { l.noLugar(630, 510, () => moeda(l, { r: 52 })); l.texto('1 vez', 800, 535, { tamanho: 74 }); }
    }
    if (t > s) {
      l.reta([130, 625], [930, 625], { cor: CLARO, largura: 5 });
      l.noLugar(270, 830, () => rato(l, { rabo: 0, t }), { escala: 0.8 });
      l.texto('=', 505, 805, { tamanho: 100 });
      for (let i = 0; i < 6; i++) {
        const p = vai(t, f + i * 0.1, 0.25, curva.mola);
        if (p <= 0) continue;
        const x = 655 + (i % 3) * 138, y = 770 + Math.floor(i / 3) * 110;
        l.noLugar(x, y, () => rato(l, { t: t + i, rabo: 1 }), { escala: 0.36 * p });
        const q = vai(t, r + i * 0.07, 0.25, curva.mola);
        if (q > 0) l.noLugar(x - 62, y + 4, () => l.circulo(0, -32, 34, { cor: VERMELHO, largura: 6 }), { escala: q });
      }
    }
  },
  // "E um inspetor achou até uma criação de ratos, num vilarejo vizinho."
  f09(t) {
    const cr = voz.quando('f09', 'criação');
    etiqueta('segundo Michael Vann, historiador', 300);
    if (t > cr - 0.1) titulo('criação de ratos', 430, { tamanho: 112, cor: VERMELHO });
    const abre = vai(t, cr - 0.35, 0.4, curva.chega);
    // O cercado, com os ratos atrás da ripa.
    for (let i = 0; i < 9; i++) {
      const x = 440 + (i % 5) * 118 + (i > 4 ? 56 : 0), y = RUA - 12 - (i > 4 ? 96 : 0);
      l.noLugar(x, y - Math.abs(Math.sin(t * 4 + i * 1.7)) * 10, () => rato(l, { t: t + i, rabo: i % 2 ? 0 : 1, fitinha: false }), { escala: 0.52 * abre + 0.001, vira: i % 2 ? 1 : -1 });
    }
    for (let x = 372; x <= 1010; x += 64) l.poligono([[x - 15, RUA], [x - 15, 890], [x, 866], [x + 15, 890], [x + 15, RUA]], { preenche: '#F3E3BF', largura: 6 });
    l.reta([350, 940], [1030, 940], { largura: 9 });
    l.noLugar(190, RUA, () => {
      const susto = t > cr - 0.1;
      const b = boneco(l, { maoD: susto ? [104, -420] : [118, -330], maoE: susto ? [-112, -410] : [-60, -190], inclina: susto ? -0.25 : 0.25, olhar: [1, 0.2], boca: susto ? 'o' : 'reta', chapeu: quepe });
      if (!susto) { l.circulo(b.maoD[0] + 46, b.maoD[1] - 40, 36, { cor: AZUL, preenche: '#EAF5FC', largura: 8 }); l.reta([b.maoD[0] + 4, b.maoD[1] - 4], [b.maoD[0] + 20, b.maoD[1] - 16], { cor: AZUL, largura: 10 }); }
    }, { escala: 1.1 });
  },
  // "A cidade queria menos rato. Mas pagava por rabo."
  f10(t) {
    const q = voz.quando('f10', 'menos'), p = voz.quando('f10', 'pagava'), r = voz.quando('f10', 'rabo');
    l.texto('queria', 290, 420, { tamanho: 92, peso: 800, cor: AZUL });
    l.reta([540, 350], [540, 1010], { cor: CLARO, largura: 6 });
    if (t > q) {
      l.noLugar(290, 800, () => rato(l, { t, fitinha: false }), { escala: 0.92 });
      l.traco([[130, 560], [290, 730], [450, 930]], { cor: AZUL, largura: 18, progresso: vai(t, q + 0.2, 0.25) });
      l.traco([[450, 560], [290, 730], [130, 930]], { cor: AZUL, largura: 18, progresso: vai(t, q + 0.35, 0.25) });
    }
    if (t > p - 0.15) l.texto('pagava', 790, 420, { tamanho: 92, peso: 800, cor: VERMELHO });
    if (t > r - 0.15) {
      const k = vai(t, r - 0.15, 0.3, curva.mola);
      l.noLugar(790, 540, () => { for (const [i, x] of [-110, 0, 110].entries()) rabinho(x, i % 2 ? 40 : 0, t + i, 2.5); }, { escala: k });
    }
  },
  // "No seu trabalho, qual é o rabo de rato que você entrega?"
  f11(t) {
    const qual = voz.quando('f11', 'qual'), rab = voz.quando('f11', 'rabo'), ent = voz.quando('f11', 'entrega');
    titulo('e no seu trabalho?', 400, { tamanho: 88 });
    l.reta([90, 880], [700, 880], { largura: 14 });
    for (const x of [130, 660]) l.reta([x, 880], [x, RUA], { largura: 11 });
    // A tela do computador: um gráfico de meta em que cada barra é um rabo.
    l.poligono([[190, 866], [190, 520], [640, 520], [640, 866]], { preenche: '#FFFFFF', largura: 11 });
    l.texto('meta do mês', 415, 580, { tamanho: 44, cor: AZUL });
    l.reta([230, 826], [602, 826], { largura: 6 });
    for (let i = 0; i < 4; i++) {
      const h = (70 + i * 42) * vai(t, rab - 0.1 + i * 0.1, 0.35, curva.mola), x = 275 + i * 92;
      if (h > 4) { const b = Math.sin(t * 4 + i) * 6; desenhaRabo(l, [[x, 824], [x - 9, 824 - h * 0.35], [x + 11 + b, 824 - h * 0.7], [x - 6 + b, 824 - h]], 30); }
    }
    l.noLugar(845, RUA, () => {
      const e = vai(t, ent - 0.1, 0.35, curva.mola);
      const b = boneco(l, { maoE: t < rab ? [-76, -250] : [mistura(-76, -60, e), mistura(-250, -400, e)], maoD: [66, -190], olhar: [t < qual ? -1 : 0, 0], boca: t > ent ? 'reta' : 'reta', pisca: entre(t, qual + 0.1, qual + 0.22) || entre(t, ent + 0.7, ent + 0.82), sobrancelha: t > qual ? -2 : 0 });
      if (e > 0.05) rabinho(b.maoE[0], b.maoE[1], t, 1.1);
    }, { escala: 1.08 });
  },
};

export function quadro(tempo) {
  const t = emDois(tempo, 15); // 15 desenhos por segundo, cada um segurado por dois quadros.
  l.em(t);
  c.drawImage(fundos[l.fase], 0, 0);
  esgoto(t);
  // A cena no ar é a da última fala que já começou (com um quadro de antecedência).
  const fala = voz.falas.findLast((f) => f.inicio - 0.07 <= t) ?? voz.falas[0];
  CENAS[fala.id](Math.max(t, fala.inicio));
  c.font = '500 28px "Atkinson Mono"';
  c.fillStyle = '#4E93C4'; c.textAlign = 'left';
  c.fillText(`${tr('quadro')} ${String(Math.round(tempo * fps)).padStart(4, '0')}`, 64, 150);
  legenda(tempo);
}
