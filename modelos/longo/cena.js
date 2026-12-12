// Vídeo deitado (16:9), para 3 ou 4 minutos. A diferença para o curto não é o tamanho da tela:
// é que aqui a pessoa escolheu assistir, e vai embora quando perde o fio. Por isso há capítulos,
// a imagem fica mais tempo (sempre andando devagar) e a legenda sai da tela: gere o arquivo com
// "npm run legenda" e suba junto com o vídeo.
import { el, vai, curva, mistura } from 'kit/palco.js';

export const largura = 1920, altura = 1080, fps = 30;

// Cada capítulo começa numa fala. Dê a cada um a própria função de desenho.
const CAPITULOS = [
  { de: 'c1-01', titulo: 'A pergunta', desenha: abertura },
  { de: 'c2-01', titulo: 'O que aconteceu', desenha: meio },
  { de: 'c3-01', titulo: 'O que fica', desenha: fecho },
];
let voz, camera, texto, faixa;

export function montar(raiz, ctx) {
  voz = ctx.voz;
  raiz.style.background = '#F7F9FA';
  // A câmera é a caixa que segura o desenho. Mexa nela, e tudo dentro acompanha.
  camera = el(raiz, { estilo: { position: 'absolute', inset: '0', transformOrigin: '50% 45%' } });
  texto = el(camera, { estilo: { position: 'absolute', inset: '0', font: '800 130px/1.05 Archivo', color: '#16181D', padding: '230px 140px' } });
  faixa = el(raiz, { estilo: { position: 'absolute', left: '140px', top: '90px', font: '500 34px "Atkinson Mono"', color: '#1F6FB2' } });
}

function abertura(s) { texto.textContent = 'Comece pela pergunta que segura o vídeo inteiro.'; texto.style.transform = `translateY(${mistura(50, 0, vai(s, 0, 0.5, curva.chega))}px)`; }
function meio(s) { texto.textContent = 'Aqui mora a história. Troque a imagem quando a ideia mudar.'; texto.style.transform = `translateX(${mistura(60, 0, vai(s, 0, 0.5, curva.chega))}px)`; }
function fecho(s) { texto.textContent = 'Responda à pergunta do começo.'; texto.style.transform = `scale(${mistura(0.94, 1, vai(s, 0, 0.5, curva.chega))})`; }

export function quadro(t) {
  const cap = CAPITULOS.findLast((c) => voz.comeco(c.de) <= t) ?? CAPITULOS[0];
  const s = t - voz.comeco(cap.de);
  faixa.textContent = `${CAPITULOS.indexOf(cap) + 1} de ${CAPITULOS.length} · ${cap.titulo}`;
  // A câmera chega 6% mais perto em 20 segundos e volta: nunca para, e o texto nunca sai da tela.
  camera.style.transform = `scale(${1 + 0.03 * (1 - Math.cos((Math.max(0, s) * Math.PI) / 20))})`;
  cap.desenha(s, t);
}
