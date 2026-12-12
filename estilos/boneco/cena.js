// Boneco de palito: o estilo mais barato de fazer e o mais difícil de deixar sem graça.
// O que segura é a atuação: antecipar, exagerar e segurar a pose.
import { tela, vai, entre, curva, emDois, limita } from 'kit/palco.js';
import { Lapis, boneco, quepe, nonLa, rato, moeda, folha } from 'kit/lapis.js';

export const duracao = 8;
let c, l, papel;

export function montar(raiz, { w, h }) {
  papel = document.createElement('canvas');
  papel.width = w; papel.height = h;
  folha(papel.getContext('2d'), w, h, { guias: false, furos: false });
  c = tela(raiz, w, h);
  l = new Lapis(c, { largura: 10 });
}

export function quadro(tempo, { w }) {
  const t = emDois(tempo, 12);
  l.em(t);
  c.drawImage(papel, 0, 0);
  const chao = 1420;

  if (t < 4.6) {
    l.texto('Hanói, 1902.', w / 2, 330, { tamanho: 118, peso: 800 });
    if (t > 0.9) l.texto('A prefeitura paga', w / 2, 455, { tamanho: 84 });
    if (t > 1.3) l.texto('por rabo de rato.', w / 2, 555, { tamanho: 84, cor: '#D6402B' });
  } else {
    l.texto('Aí aparecem', w / 2, 400, { tamanho: 96 });
    if (t > 5.3) l.texto('ratos sem rabo.', w / 2, 530, { tamanho: 120, peso: 800, cor: '#D6402B' });
  }
  l.reta([60, chao], [w - 60, chao], { largura: 8 });

  // O morador entrega o rabo; o fiscal antecipa (abaixa a moeda) e paga.
  const entrega = vai(t, 1.5, 0.45, curva.mola);
  const paga = vai(t, 2.3, 0.5, curva.mola) - vai(t, 2.1, 0.2) * (1 - vai(t, 2.3, 0.2)) * 0.25;
  const sai = vai(t, 3.6, 0.9, curva.parte);
  const pega = t > 2.75;

  l.noLugar(300, chao, () => {
    const susto = t > 5.2;
    const m = boneco(l, {
      maoD: t < 4.6 ? [60 + 130 * paga, -205 - 70 * paga] : susto ? [118, -432 - Math.sin(t * 24) * 8] : [70, -190],
      maoE: susto ? [-124, -424 + Math.sin(t * 24) * 8] : [-66, -180],
      inclina: susto ? -0.35 : 0.12 * paga,
      olhar: t < 4.6 ? [1, 0.2] : [limita((t - 5.6) / 1.6) * 2 - 1, 0.9],
      boca: susto ? 'o' : t > 2.5 ? 'ri' : 'reta',
      pisca: entre(t, 1.15, 1.3) || entre(t, 4.2, 4.35),
      chapeu: quepe,
    });
    if (!pega && t > 1.9) l.noLugar(m.maoD[0] + 8, m.maoD[1] - 40, () => moeda(l, { r: 34 }));
  }, { escala: 1.55 });

  if (t < 4.6) {
    l.noLugar(800 + sai * 520, chao, () => {
      const ando = sai > 0 ? Math.sin(t * 20) : 0;
      const m = boneco(l, {
        maoE: pega ? [-60, -330] : [-70 - 80 * entrega, -200 - 80 * entrega],
        maoD: [70, -180], olhar: [pega && sai > 0 ? 1 : -1, 0],
        peE: [-38 + ando * 40, Math.min(0, -ando * 22)], peD: [38 - ando * 40, Math.min(0, ando * 22)],
        boca: pega ? 'ri' : 'reta', inclina: sai > 0 ? 0.35 : -0.1 * entrega, chapeu: nonLa,
      });
      if (pega) l.noLugar(m.maoE[0], m.maoE[1] - 40, () => moeda(l, { r: 34, gira: Math.cos(t * 9) }));
      else {
        // O rabo, na ponta dos dedos.
        const [x, y] = m.maoE;
        const b = Math.sin(t * 5) * 10;
        l.traco([[x, y], [x - 8 + b * 0.3, y + 45], [x + 6 + b, y + 90], [x - 10 + b * 1.6, y + 130]], { largura: 11 });
      }
    }, { escala: 1.55 });
  }

  // Três ratos sem rabo atravessam, um atrás do outro, em ritmos um pouco diferentes.
  if (t > 4.6) {
    [[5.0, 1, 1.15], [5.75, 1.12, 0.82], [6.3, 0.94, 0.98]].forEach(([inicio, vel, tam], i) => {
      const x = -260 + (t - inicio) * 470 * vel;
      if (x > -250) l.noLugar(x, chao - 4 + i * 62, () => rato(l, { passo: ((t - inicio) * 2.6 * vel) % 1, rabo: 0 }), { escala: tam });
    });
  }
}
