// Tipografia cinética: não há desenho nenhum. O peso, a largura e o ritmo das palavras atuam.
// Regra de ouro: cada palavra se mexe do jeito que o sentido dela pede.
import { el, vai, curva, mistura, ruido } from 'kit/palco.js';

export const duracao = 8;
const PRETO = '#111111', AMARELO = '#FFD400', BRANCO = '#FFFFFF';
let pecas, fundo;

const letreiro = (raiz, txt, e = {}) => el(raiz, {
  html: txt,
  estilo: { position: 'absolute', left: '-460px', width: '2000px', textAlign: 'center', whiteSpace: 'nowrap', font: '900 200px Archivo', lineHeight: '1', color: PRETO, ...e },
});

export function montar(raiz) {
  fundo = el(raiz, { estilo: { position: 'absolute', inset: '0', background: AMARELO } });
  pecas = {
    ano: letreiro(raiz, '1902', { top: '700px', fontSize: '500px', fontStretch: '62%' }),
    hanoi: letreiro(raiz, 'HANÓI', { top: '610px', fontSize: '218px', fontStretch: '125%' }),
    paga: letreiro(raiz, 'PAGA', { top: '810px', fontSize: '264px', fontStretch: '125%' }),
    por: letreiro(raiz, 'por', { top: '480px', fontSize: '150px', fontWeight: 400 }),
    rabo: letreiro(raiz, '', { top: '640px', fontSize: '420px', fontStretch: '62%' }),
    derato: letreiro(raiz, 'de rato', { top: '1110px', fontSize: '150px', fontWeight: 400 }),
    ai: letreiro(raiz, 'aí aparecem', { top: '560px', fontSize: '130px', fontWeight: 500, color: BRANCO }),
    ratos: letreiro(raiz, '', { top: '740px', fontSize: '300px', fontStretch: '88%', color: BRANCO }),
    sem: letreiro(raiz, 'sem', { top: '480px', fontSize: '170px', fontWeight: 400, color: BRANCO }),
    corta: letreiro(raiz, '', { top: '690px', fontSize: '390px', fontStretch: '72%', color: AMARELO }),
  };
  pecas.rabo.innerHTML = [...'RABO'].map((x) => `<span style="display:inline-block">${x}</span>`).join('');
  pecas.ratos.innerHTML = [...'RATOS'].map((x) => `<span style="display:inline-block">${x}</span>`).join('');
  pecas.corta.innerHTML = '<span style="display:inline-block">RA</span><span style="display:inline-block">BO</span>';
}

const mostra = (e, sim) => (e.style.visibility = sim ? 'visible' : 'hidden');
const mexe = (e, { x = 0, y = 0, s = 1, sx = s, r = 0 }) => (e.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${sx},${s})`);

export function quadro(t) {
  const p = pecas;
  fundo.style.background = t < 4.4 ? AMARELO : PRETO;

  mostra(p.ano, t < 1.1);
  mexe(p.ano, { s: mistura(2.6, 1, vai(t, 0, 0.35, curva.chega)) * (1 + t * 0.04) });

  // HANÓI entra por cima, PAGA empurra por baixo e abre a largura como quem abre a carteira.
  mostra(p.hanoi, t >= 1.1 && t < 2.5);
  mostra(p.paga, t >= 1.5 && t < 2.5);
  mexe(p.hanoi, { y: mistura(-500, 0, vai(t, 1.1, 0.3)) - vai(t, 1.5, 0.15) * 30 });
  const abre = vai(t, 1.5, 0.45, curva.mola);
  mexe(p.paga, { sx: mistura(0.1, 1.02, abre), s: 1 });

  // RABO balança letra por letra, com a ponta atrasada: é um rabo.
  mostra(p.por, t >= 2.5 && t < 4.4);
  mostra(p.rabo, t >= 2.65 && t < 4.4);
  mostra(p.derato, t >= 3.1 && t < 4.4);
  [...p.rabo.children].forEach((s, i) => {
    const forca = i * 16 * vai(t, 2.65, 0.4);
    s.style.transform = `translateY(${Math.sin(t * 8 - i * 0.9) * forca}px) rotate(${Math.sin(t * 8 - i * 0.9 - 0.6) * i * 5}deg)`;
  });

  // RATOS corre: cada letra dá o seu pulinho.
  mostra(p.ai, t >= 4.4 && t < 6);
  mostra(p.ratos, t >= 4.8 && t < 6);
  const corre = vai(t, 4.8, 0.5);
  [...p.ratos.children].forEach((s, i) => {
    s.style.transform = `translate(${mistura(-1300, 0, corre)}px, ${-Math.abs(Math.sin(t * 13 + i * 0.8)) * 70}px)`;
  });

  // SEM RABO: a palavra é cortada ao meio e a metade cai.
  mostra(p.sem, t >= 6);
  mostra(p.corta, t >= 6.2);
  const [ra, bo] = p.corta.children;
  const cai = vai(t, 6.95, 0.7, curva.parte);
  const treme = t > 6.8 && t < 6.95 ? ruido(t * 60) * 14 : 0;
  mexe(p.corta, { s: mistura(1.5, 1, vai(t, 6.2, 0.25)), x: treme });
  ra.style.transform = `rotate(${vai(t, 6.95, 0.5, curva.mola) * -4}deg)`;
  bo.style.transform = `translate(${cai * 120}px, ${cai * 1400}px) rotate(${cai * 70}deg)`;
}
