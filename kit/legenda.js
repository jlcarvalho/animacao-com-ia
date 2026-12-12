// legenda.js: legenda palavra a palavra, em blocos curtos, com a palavra da vez destacada.
import { el, vai, curva } from './palco.js';

// Palavra que não pode terminar um bloco: número separado do que conta ("640 | mil") e palavrinha de ligação.
const PRESA = /^([\d.,]+|o|a|os|as|um|uma|de|do|da|dos|das|em|no|na|nos|nas|num|numa|por|pra|pro|para|e|é|que|com|ao|à|seu|sua|meu|minha|the|an|of|to|in|on|by|for|and|at|was|were)$/i;

// Quebra cada fala em blocos que cabem na tela, sem deixar palavra sozinha.
export function blocos(falas, { maxLetras = 24, maxPalavras = 5 } = {}) {
  const saida = [];
  for (const f of falas) {
    let atual = [];
    const fecha = () => {
      if (!atual.length) return;
      // Palavra sozinha volta para o bloco anterior, se couber e se ele não terminou a frase.
      const ant = saida.at(-1);
      if (atual.length === 1 && ant?.fala === f.id && !/[.!?:]$/.test(ant.at(-1).texto)) {
        const letras = ant.reduce((n, q) => n + q.texto.length + 1, 0) + atual[0].texto.length;
        if (letras <= maxLetras + 6) { ant.push(atual[0]); atual = []; return; }
      }
      saida.push(Object.assign(atual, { fala: f.id }));
      atual = [];
    };
    f.palavras.forEach((p, i) => {
      const letras = atual.reduce((n, q) => n + q.texto.length + 1, 0) + p.texto.length;
      if (atual.length && (letras > maxLetras || atual.length >= maxPalavras)) {
        const leva = [];
        while (atual.length > 2 && leva.length < 2 && PRESA.test(atual.at(-1).texto)) leva.unshift(atual.pop());
        fecha();
        atual = leva;
      }
      atual.push(p);
      // Pontuação forte fecha o bloco, se ainda sobrar texto depois.
      if (/[.!?:]$/.test(p.texto) && i < f.palavras.length - 1) fecha();
    });
    fecha();
  }
  return saida.map((b, i) => ({
    palavras: b,
    inicio: b[0].inicio,
    // O bloco fica na tela até o próximo entrar, mas não mais que 0,6 s depois do fim.
    fim: Math.min(saida[i + 1]?.[0].inicio ?? Infinity, b.at(-1).fim + 0.6),
  }));
}

export function criarLegenda(pai, falas, opcoes = {}) {
  const {
    topo = 1128, fonte = '800 62px Atkinson', cor = '#16181D', destaque = '#1F6FB2',
    fundo = 'rgba(255,255,255,.92)', raio = 14, largura = 900, ...quebra
  } = opcoes;
  const lista = blocos(falas, quebra);
  const caixa = el(pai, {
    classe: 'legenda',
    estilo: {
      position: 'absolute', left: '50%', top: topo + 'px', transform: 'translateX(-50%)',
      width: 'max-content', maxWidth: largura + 'px', padding: '14px 28px 18px', font: fonte,
      lineHeight: '1.15', textAlign: 'center', color: cor, background: fundo,
      borderRadius: raio + 'px', zIndex: 50, whiteSpace: 'nowrap',
    },
  });
  let noAr = -1;
  return (t) => {
    const i = lista.findIndex((b) => t >= b.inicio && t < b.fim);
    caixa.style.visibility = i < 0 ? 'hidden' : 'visible';
    if (i < 0) return;
    const b = lista[i];
    if (i !== noAr) {
      caixa.innerHTML = b.palavras.map((p) => `<span>${p.texto}</span>`).join(' ');
      noAr = i;
    }
    const daVez = b.palavras.findLastIndex((p) => t >= p.inicio);
    [...caixa.children].forEach((s, k) => (s.style.color = k === daVez ? destaque : cor));
    const p = vai(t, b.inicio, 0.12, curva.chega);
    caixa.style.transform = `translateX(-50%) translateY(${(1 - p) * 10}px)`;
  };
}

// O mesmo texto em arquivo .srt, para subir na rede em vez de queimar na imagem (o caso do vídeo longo).
export function srt(falas, { maxLetras = 42, maxPalavras = 9 } = {}) {
  const hora = (s) => {
    const ms = Math.round(s * 1000), p = (n, c = 2) => String(n).padStart(c, '0');
    return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
  };
  return blocos(falas, { maxLetras, maxPalavras })
    .map((b, i) => `${i + 1}\n${hora(b.inicio)} --> ${hora(b.fim)}\n${b.palavras.map((p) => p.texto).join(' ')}\n`).join('\n');
}
