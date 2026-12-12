// palco.js: o mínimo para animar em código.
//
// A ideia inteira do kit cabe numa frase: a cena é uma função do tempo.
// Você recebe t (em segundos) e desenha a tela como ela deve estar em t.
// Nada de "começar a animação e esperar": o mesmo t dá sempre a mesma imagem,
// e é isso que permite fotografar quadro a quadro e montar o vídeo.

export const limita = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mistura = (a, b, p) => a + (b - a) * p;

// Curvas de movimento. Recebem de 0 a 1 e devolvem de 0 a 1 (a mola passa um pouco).
export const curva = {
  reta: (p) => p,
  suave: (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
  chega: (p) => 1 - Math.pow(1 - p, 3), // rápido no começo, freia no fim
  parte: (p) => p * p * p, // devagar no começo, dispara no fim
  mola: (p) => {
    const c = 1.9;
    return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2);
  },
  quica: (p) => {
    const n = 7.5625, d = 2.75;
    if (p < 1 / d) return n * p * p;
    if (p < 2 / d) return n * (p -= 1.5 / d) * p + 0.75;
    if (p < 2.5 / d) return n * (p -= 2.25 / d) * p + 0.9375;
    return n * (p -= 2.625 / d) * p + 0.984375;
  },
};

// vai(t, 2, 0.5) → 0 antes de t=2, 1 depois de t=2,5, e a curva no meio.
export const vai = (t, inicio, dura, c = curva.chega) => c(limita((t - inicio) / dura));

// entre(t, 2, 4) → verdadeiro enquanto a cena está no ar.
export const entre = (t, a, b) => t >= a && t < b;

// Animação "em dois": segura cada desenho por alguns quadros, como no desenho à mão.
export const emDois = (t, desenhosPorSegundo = 12) =>
  Math.floor(t * desenhosPorSegundo + 1e-6) / desenhosPorSegundo;

// Acaso com semente: parece sorte, mas repete igual. Nunca use Math.random() na cena,
// porque cada quadro é fotografado separado e o desenho pularia.
export function acaso(semente) {
  let s = (semente * 2654435761) >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let r = Math.imul(s ^ (s >>> 15), 1 | s);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

// Ruído contínuo de -1 a 1: para tremor de mão, respiração, vento.
export function ruido(x, semente = 0) {
  const i = Math.floor(x), f = x - i;
  const h = (n) => {
    const v = Math.sin((n + semente * 57.31) * 127.1) * 43758.5453;
    return (v - Math.floor(v)) * 2 - 1;
  };
  return mistura(h(i), h(i + 1), f * f * (3 - 2 * f));
}

// Cria um elemento com estilo, para quem prefere animar HTML em vez de canvas.
export function el(pai, { tag = 'div', html = '', classe = '', estilo = {} } = {}) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (html) e.innerHTML = html;
  Object.assign(e.style, estilo);
  pai.appendChild(e);
  return e;
}

// Cria um canvas do tamanho do palco.
export function tela(pai, w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  Object.assign(c.style, { position: 'absolute', inset: '0', width: w + 'px', height: h + 'px' });
  pai.appendChild(c);
  return c.getContext('2d');
}

// Liga a cena à narração. tempos.json traz quando cada palavra é dita.
export function narracao(tempos) {
  const falas = tempos?.falas ?? [];
  const limpa = (s) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
  const fala = (id) => {
    const f = falas.find((x) => x.id === id);
    if (!f) throw new Error(`A fala "${id}" não existe no tempos.json. Ela está no roteiro? A voz foi gravada depois?`);
    return f;
  };
  return {
    falas,
    idioma: tempos?.idioma ?? 'pt-br',
    duracao: tempos?.duracao ?? 0,
    comeco: (id) => fala(id).inicio,
    fim: (id) => fala(id).fim,
    // quando('f07', 'rabo') → o segundo em que a palavra "rabo" começa na fala f07.
    quando(id, palavra, vez = 1) {
      const achadas = fala(id).palavras.filter((p) => limpa(p.texto) === limpa(palavra));
      if (!achadas[vez - 1]) throw new Error(`A cena espera a palavra "${palavra}"${vez > 1 ? ` pela ${vez}ª vez` : ''} na fala ${id}, e ela não está lá: "${fala(id).texto ?? ''}". Mude a palavra na cena ou a frase no roteiro.`);
      return achadas[vez - 1].inicio;
    },
  };
}
