// cortes.mjs: procura texto cortado pela borda da tela, perguntando à própria cena onde cada texto está.
// Foi o nosso código que pôs o texto ali, então não é preciso olhar o vídeo para descobrir.
import { abrir } from './navegador.mjs';

// Roda dentro da página: vigia o que é escrito no canvas e mede o que está em HTML.
function vigia() {
  const escreve = CanvasRenderingContext2D.prototype.fillText;
  let achados = new Map();
  const anota = (txt, a, b, largura) => {
    if (b <= 0 || a >= largura || b - a < 2) return;
    const fora = (Math.max(0, -a) + Math.max(0, b - largura)) / (b - a);
    if (fora > 0.02) achados.set(txt.trim(), Math.max(fora, achados.get(txt.trim()) ?? 0));
  };
  CanvasRenderingContext2D.prototype.fillText = function (txt, x, y, ...resto) {
    if (this.canvas.isConnected && this.globalAlpha > 0.05) {
      const m = this.measureText(txt), t = this.getTransform();
      const pontas = [x - m.actualBoundingBoxLeft, x + m.actualBoundingBoxRight].map((k) => t.a * k + t.c * y + t.e);
      anota(String(txt), Math.min(...pontas), Math.max(...pontas), this.canvas.width);
    }
    return escreve.call(this, txt, x, y, ...resto);
  };
  window.cortes = async (tempo) => {
    achados = new Map();
    await window.quadro(tempo);
    const raiz = document.getElementById('palco'), passeio = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    while (passeio.nextNode()) {
      const no = passeio.currentNode, pai = no.parentElement;
      if (!no.data.trim() || !pai.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
      const r = document.createRange();
      r.selectNodeContents(no);
      for (const q of r.getClientRects()) anota(no.data, q.left, q.right, raiz.clientWidth);
    }
    return [...achados];
  };
}

// Devolve os textos que passam pelo menos "minimo" segundos com mais de 2% da largura fora da tela.
export async function textosCortados(pasta, { passo = 0.25, minimo = 0.75 } = {}) {
  const palco = await abrir(pasta);
  try {
    const { ficha, paginas: [p] } = palco, vistos = new Map();
    await p.evaluate(vigia);
    for (let t = 0; t < ficha.duracao; t += passo) {
      for (const [texto, fora] of await p.evaluate((x) => window.cortes(x), t)) {
        const v = vistos.get(texto) ?? { texto, desde: t, vezes: 0, fora: 0 };
        vistos.set(texto, { ...v, vezes: v.vezes + 1, fora: Math.max(v.fora, fora) });
      }
    }
    return [...vistos.values()].filter((v) => v.vezes * passo >= minimo);
  } finally { await palco.fechar(); }
}
