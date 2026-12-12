// Um vídeo curto, do jeito mais simples possível.
//
// A cena é uma função do tempo: quadro(t) desenha a tela como ela deve estar no segundo t.
// Nunca use Math.random(), Date.now(), setTimeout ou animação de CSS: cada quadro é fotografado separado.
import { el, vai, entre, curva, mistura } from 'kit/palco.js';
import { criarLegenda } from 'kit/legenda.js';

export const fps = 30; // A duração vem sozinha da narração (tempos.json).
let voz, frase, bola, legenda;

export function montar(raiz, ctx) {
  voz = ctx.voz;
  raiz.style.background = '#F7F9FA';
  // O que importa fica entre 290 e 1240 de altura: fora disso, os botões das redes cobrem.
  frase = el(raiz, { estilo: { position: 'absolute', left: '90px', width: '900px', top: '360px', font: '800 120px/1.05 Archivo', color: '#16181D' } });
  bola = el(raiz, { estilo: { position: 'absolute', left: '440px', width: '200px', height: '200px', borderRadius: '50%', background: '#1F6FB2' } });
  legenda = criarLegenda(raiz, voz.falas);
}

const TEXTOS = { f01: 'Troque este texto', f02: 'por uma imagem', f03: 'que conte a história.' };

export function quadro(t) {
  const fala = voz.falas.findLast((f) => f.inicio <= t) ?? voz.falas[0];
  const s = t - fala.inicio; // segundos desde o começo desta fala

  frase.textContent = TEXTOS[fala.id];
  const p = vai(t, fala.inicio, 0.35, curva.mola);
  frase.style.transform = `translateY(${mistura(40, 0, p)}px)`;

  // Exemplo de imagem presa à palavra: a bola pula quando a voz diz "segurar".
  const q = voz.quando('f01', 'segurar');
  const pulo = entre(t, q, q + 0.7) ? Math.sin(((t - q) / 0.7) * Math.PI) * 160 : 0;
  bola.style.top = 820 - pulo + Math.sin(s * 2) * 8 + 'px';

  legenda(t);
}
