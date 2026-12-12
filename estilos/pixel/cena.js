// Pixel art: desenha numa tela minúscula (90 x 160) e amplia 12 vezes sem suavizar.
// A regra que separa o bom do falso: tudo na mesma grade. Nada de girar, nem meio pixel.
import { tela, limita } from 'kit/palco.js';

export const duracao = 8;
const W = 90, H = 160;
let grande, c, mini;
const COR = {
  '.': null, k: '#1A1C2C', c: '#94A3B8', s: '#64748B', r: '#F28C8C', w: '#F4F4F4', v: '#D64545',
  a: '#2F6FB5', A: '#1E4A80', p: '#F1C27D', y: '#FFCD3C', Y: '#C98A12', t: '#7A4B2A', e: '#E8D9A8',
};
// Cada letra é um pixel. Dá para desenhar no bloco de notas, e o agente também.
const RATO = [[
  '........kkk.....', '....kkkkrrk.....', '..kkccccrrkkk...', '.kcccccccccckk..', 'kcccccccccckcck.', 'kccccccccccccccv', '.kcccccccccckkk.', '..kkkkkkkkkk....', '...k..k..k.k....',
], [
  '........kkk.....', '....kkkkrrk.....', '..kkccccrrkkk...', '.kcccccccccckk..', 'kcccccccccckcck.', 'kccccccccccccccv', '.kcccccccccckkk.', '..kkkkkkkkkk....', '..k..k..k....k..',
]];
const FISCAL = [
  '...AAAAAA....', '..AaaaaaaA...', '..AaywaaaA...', '..kkkkkkkkkk.', '...pppppp....', '...pkppkp....', '...pppppp....', '...ttttpp....', '....pppp.....',
  '..aaaaaaaa...', '.aaaayaaaaa..', '.aaaaaaaaaa..', '.aaaayaaaaa..', '.ppaaaaaapp..', '...aaaaaa....', '...AA..AA....', '...AA..AA....', '...AA..AA....', '..kkk..kkk...',
];
const MORADOR = [
  '......e......', '.....eee.....', '...eeeeeee...', '.eeeeeeeeeee.', '....pppp.....', '....kppk.....', '....pppp.....', '.....pp......',
  '...ttttttt...', '..tttttttt...', '.ptttttttt...', '.p.tttttt....', '...tttttt....', '...ss..ss....', '...ss..ss....', '...pp..pp....',
];

function sprite(m, x, y, vira = false) {
  x = Math.round(x); y = Math.round(y);
  m.forEach((linha, j) => [...linha].forEach((q, i) => {
    if (!COR[q]) return;
    c.fillStyle = COR[q];
    c.fillRect(x + (vira ? linha.length - 1 - i : i), y + j, 1, 1);
  }));
}
// Letra de pixel também é desenho: 3 x 5 por letra, só com as que a cena usa.
const LETRA = { A: '255755', B: '656556', E: '746447', H: '557555', I: '722227', M: '577555', N: '655555', O: '755557', R: '655655', S: '747117', $: '276372', 0: '755557', 1: '262227', 2: '717447', 3: '717117', 9: '757117', '?': '712202', '!': '222202', '+': '027200' };
const ACENTO = { 'Ó': 'O', 'Ã': 'A' };
function texto(s, x, y, cor, k = 1) {
  const larg = s.length * 4 * k - k;
  let px = Math.round(x - larg / 2);
  for (const ch of s) {
    const base = ACENTO[ch] ?? ch, m = LETRA[base];
    if (m) for (const [dx, dy, q] of k > 1 ? [[k, k, COR.k], [0, 0, cor]] : [[0, 0, cor]]) {
      c.fillStyle = q;
      [...m].forEach((n, j) => { for (let i = 0; i < 3; i++) if (+n & (4 >> i)) c.fillRect(px + i * k + dx, y - 6 * k + j * k + dy, k, k); });
      if (ch === 'Ó') c.fillRect(px + 2 * k + dx, y - 8 * k + dy, k, k);
    }
    px += 4 * k;
  }
}

export function montar(raiz, { w, h }) {
  mini = document.createElement('canvas');
  mini.width = W; mini.height = H;
  c = mini.getContext('2d');
  grande = tela(raiz, w, h);
  grande.imageSmoothingEnabled = false;
}

export function quadro(tempo, { w, h }) {
  const t = Math.floor(tempo * 12) / 12;
  const chao = 112;
  const ceu = ['#2B2D54', '#4A3F6B', '#8C4F6E', '#D9735B', '#F5A65B'];
  ceu.forEach((x, i) => { c.fillStyle = x; c.fillRect(0, i * 23, W, 23); });
  // Faixas pontilhadas entre as cores: o "degradê" de quem só tem cinco tintas.
  ceu.slice(1).forEach((x, i) => { c.fillStyle = x; for (let k = 0; k < W; k += 2) { c.fillRect(k + (i % 2), (i + 1) * 23 - 1, 1, 1); c.fillRect(k + 1 - (i % 2), (i + 1) * 23 - 3, 1, 1); } });
  c.fillStyle = '#FFE08A'; c.fillRect(62, 62, 14, 14); c.fillRect(64, 60, 10, 18); c.fillRect(60, 64, 18, 10);
  c.fillStyle = '#3A2B4D';
  [[-4, 88, 26], [20, 80, 20], [40, 92, 24], [62, 84, 32]].forEach(([x, y, l]) => {
    c.fillRect(x, y, l, chao - y);
    for (let k = 0; k < 5; k++) c.fillRect(x - 2 + k, y - k, l + 4 - k * 2, 1);
  });
  c.fillStyle = '#FFD36B'; [[4, 94], [14, 94], [27, 88], [47, 98], [56, 98], [70, 92], [80, 92]].forEach(([x, y]) => c.fillRect(x, y, 3, 4));
  c.fillStyle = '#5E3733'; c.fillRect(0, chao, W, H - chao);
  c.fillStyle = '#8A5448'; for (let y = 0; y < 8; y++) for (let x = -1; x < 8; x++) c.fillRect(x * 14 + (y % 2) * 7, chao + 1 + y * 7, 13, 6);

  const fim = t > 4.7;
  const n = t < 1.8 ? 0 : t < 2.4 ? 1 : t < 3 ? 2 : 3;
  // Placar: o jogo ensina a regra errada sem dizer uma palavra.
  c.fillStyle = COR.k; c.fillRect(4, 14, W - 8, 25); c.fillStyle = '#F4F4F4';
  c.fillRect(5, 15, W - 10, 1); c.fillRect(5, 37, W - 10, 1); c.fillRect(5, 15, 1, 23); c.fillRect(W - 6, 15, 1, 23);
  texto('HANÓI 1902', W / 2, 26, '#F4F4F4');
  texto('RABO ' + n, 24, 35, '#FFCD3C');
  texto('$' + String(n * 10).padStart(3, '0'), 72, 35, '#8CE28C');

  if (!fim) {
    sprite(FISCAL, 10, chao - 18);
    const x = t < 1.2 ? 92 - limita(t / 1.2) * 40 : t > 3.6 ? 52 + (t - 3.6) * 46 : 52;
    sprite(MORADOR, x, chao - 15 - (t < 1.2 || t > 3.6 ? Math.floor(t * 12) % 2 : 0));
    if (t < 1.8) { c.fillStyle = COR.r; for (let k = 0; k < 9; k++) c.fillRect(Math.round(x) - k, chao - 5 + Math.round(Math.sin(k * 0.9 + t * 6)), 1, 1); }
    [1.8, 2.4, 3].forEach((i) => {
      const k = t - i;
      if (k >= 0 && k < 0.6) {
        const y = chao - 26 - Math.round(k * 30);
        c.fillStyle = COR.Y; c.fillRect(32, y, 7, 7); c.fillStyle = COR.y; c.fillRect(33, y, 5, 6); c.fillStyle = COR.Y; c.fillRect(35, y + 2, 1, 2);
        texto('+10', 48, y + 7, '#8CE28C');
      }
    });
  } else {
    sprite(FISCAL, 10, chao - 18 - (t > 5.1 && t < 5.4 ? 3 : 0));
    if (t > 5.1) texto('!', 17, chao - 20, '#FFCD3C', 2);
    for (let i = 0; i < 7; i++) sprite(RATO[(Math.floor(t * 8) + i) % 2], -18 - i * 19 + (t - 4.7) * 52, chao + 5 + (i % 3) * 12);
    if (t > 5.6 && Math.floor(t * 4) % 4 !== 3) { texto('SEM', W / 2, 54, '#F4F4F4', 2); texto('RABO?!', W / 2, 68, '#F4F4F4', 2); }
  }
  grande.drawImage(mini, 0, 0, w, h);
}
