// Tela de conversa: todo mundo sabe ler um chat, então a história vai sem narrador.
// O ritmo é o do "digitando...". A pausa antes da resposta é a piada.
import { el, vai, curva, limita } from 'kit/palco.js';

export const duracao = 8;
const MSGS = [
  { de: 'p', txt: 'Boa tarde. A prefeitura está pagando por rato morto.', i: 0.2 },
  { de: 'm', txt: 'opa. tem que levar o rato?', i: 1.3, dig: 0.4 },
  { de: 'p', txt: 'Não. Só o rabo basta.', i: 2.4, dig: 0.5 },
  { de: 'm', txt: 'só o rabo?', i: 3.2, dig: 0.3 },
  { de: 'p', txt: 'Só o rabo.', i: 3.9, dig: 0.3 },
  { de: 'm', txt: 'kkkkk fechado', i: 5.2, dig: 1.0 },
  { de: 'p', txt: 'Por que há ratos sem rabo na rua?', i: 6.7, dig: 0.7, aviso: true },
];
const DIG = { p: 'digitando', m: 'digitando' };
let lista, bolhas, pontos, status;

export function montar(raiz) {
  raiz.style.background = '#E7EDF0';
  el(raiz, { tag: 'style', html: `
    .topo{position:absolute;inset:0 0 auto;height:330px;background:#0F4C5C;color:#fff;font:600 54px Atkinson;display:flex;align-items:flex-end;gap:30px;padding:0 50px 36px;box-sizing:border-box}
    .foto{width:116px;height:116px;border-radius:50%;background:#E9B44C;color:#0F4C5C;display:grid;place-items:center;font:800 54px Archivo}
    .st{font:400 36px Atkinson;opacity:.8;margin-top:4px}
    .lista{position:absolute;left:44px;right:44px;top:380px;height:1120px;overflow:hidden}
    .b{position:absolute;max-width:760px;padding:26px 36px 30px;border-radius:38px;font:500 50px/1.28 Atkinson;color:#14232B;box-shadow:0 2px 0 rgba(0,0,0,.08)}
    .p{left:0;background:#fff;border-bottom-left-radius:8px}.m{right:0;background:#C9F0C4;border-bottom-right-radius:8px}
    .dia{position:absolute;left:50%;transform:translateX(-50%);top:0;background:#D3DEE3;color:#46606C;font:600 32px Atkinson;border-radius:20px;padding:8px 26px;white-space:nowrap}
    .d{width:150px;height:50px;display:flex;gap:14px;align-items:center;justify-content:center}.d i{width:20px;height:20px;border-radius:50%;background:#7C919B}` });
  el(raiz, { classe: 'topo', html: '<div class="foto">PH</div><div>Prefeitura de Hanói<div class="st">visto por último em 1902</div></div>' });
  status = raiz.querySelector('.st');
  lista = el(raiz, { classe: 'lista' });
  const rolo = el(lista, { estilo: { position: 'absolute', inset: '0' } });
  el(rolo, { classe: 'dia', html: 'junho de 1902' });
  bolhas = MSGS.map((m) => el(rolo, { classe: 'b ' + m.de, html: m.txt }));
  pontos = { p: el(rolo, { classe: 'b p d', html: '<i></i><i></i><i></i>' }), m: el(rolo, { classe: 'b m d', html: '<i></i><i></i><i></i>' }) };
  // Mede uma vez e guarda a posição final de cada bolha.
  let y = 90;
  MSGS.forEach((m, i) => { m.y = y; m.h = bolhas[i].offsetHeight; y += m.h + (MSGS[i + 1]?.de === m.de ? 14 : 30); });
  lista.rolo = rolo;
}

export function quadro(t) {
  let digitando = null;
  MSGS.forEach((m, i) => {
    const p = vai(t, m.i, 0.22, curva.mola);
    const b = bolhas[i];
    b.style.visibility = t >= m.i ? 'visible' : 'hidden';
    b.style.top = m.y + 'px';
    b.style.transformOrigin = m.de === 'p' ? '0 100%' : '100% 100%';
    b.style.transform = `scale(${0.6 + 0.4 * p})`;
    if (m.dig && t >= m.i - m.dig && t < m.i) digitando = m;
  });
  for (const k of ['p', 'm']) {
    const e = pontos[k], sim = digitando?.de === k;
    e.style.visibility = sim ? 'visible' : 'hidden';
    if (sim) { e.style.top = digitando.y + 'px'; [...e.children].forEach((x, i) => (x.style.transform = `translateY(${-Math.max(0, Math.sin(t * 11 - i * 0.9)) * 14}px)`)); }
  }
  status.textContent = digitando?.de === 'p' ? DIG.p + '...' : t > 6 ? 'online' : 'visto por último em 1902';
  // A conversa sobe quando a próxima mensagem não cabe.
  const alvo = (m) => Math.max(0, m.y + m.h - 1080);
  let rola = 0;
  MSGS.forEach((m) => (rola += (alvo(m) - rola) * vai(t, m.i - (m.dig ?? 0), 0.3)));
  lista.rolo.style.transform = `translateY(${-rola}px)`;
}
