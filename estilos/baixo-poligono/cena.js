// 3D de poucos polígonos: uma maquete que gira. Feita em Three.js, só com formas simples.
// O capricho está na luz e na câmera. Com forma simples e luz boa, ninguém sente falta de detalhe.
import * as THREE from 'three';
import { el, vai, curva, acaso, mistura } from 'kit/palco.js';

export const duracao = 8;
let cena3, cam, pinta, ratos = [], moedas = [], titulo, sub, fiscal;
const mat = (cor, o = {}) => new THREE.MeshStandardMaterial({ color: cor, flatShading: true, roughness: 0.85, metalness: 0, ...o });
const bloco = (g, m, x, y, z, pai) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; pai.add(o); return o; };

function fazRato() {
  const g = new THREE.Group(), pelo = mat('#8A99A8'), rosa = mat('#F2908C'), preto = mat('#1A1C22');
  const corpo = bloco(new THREE.IcosahedronGeometry(0.5, 1), pelo, 0, 0.42, 0, g); corpo.scale.set(1.35, 0.85, 0.85);
  const cab = bloco(new THREE.ConeGeometry(0.34, 0.75, 7), pelo, 0.82, 0.46, 0, g); cab.rotation.z = -Math.PI / 2;
  for (const z of [-0.26, 0.26]) {
    const o = bloco(new THREE.CylinderGeometry(0.2, 0.2, 0.07, 8), rosa, 0.5, 0.84, z, g); o.rotation.z = Math.PI / 2;
    bloco(new THREE.IcosahedronGeometry(0.055, 0), preto, 0.88, 0.62, z * 0.75, g);
  }
  bloco(new THREE.IcosahedronGeometry(0.08, 0), rosa, 1.2, 0.46, 0, g);
  bloco(new THREE.BoxGeometry(0.1, 0.2, 0.2), mat('#FFFFFF'), -0.68, 0.44, 0, g); // o curativo
  g.patas = [[0.4, 0.26], [0.4, -0.26], [-0.4, 0.28], [-0.4, -0.28]].map(([x, z]) => bloco(new THREE.BoxGeometry(0.22, 0.12, 0.14), rosa, x, 0.06, z, g));
  return g;
}
function casa(x, z, l, h, p, cor, telha, pai) {
  const g = new THREE.Group(); g.position.set(x, 0, z); pai.add(g);
  bloco(new THREE.BoxGeometry(l, h, p), mat(cor), 0, h / 2, 0, g);
  const t = bloco(new THREE.CylinderGeometry(0.001, Math.SQRT1_2 * 1.2, 0.55, 4, 1), mat(telha), 0, h + 0.27, 0, g); t.rotation.y = Math.PI / 4; t.scale.set(l, 1, p);
  const jan = mat('#FFD98A', { emissive: '#FFB84D', emissiveIntensity: 0.35 });
  for (let i = 0; i < Math.floor(l / 0.6); i++) for (let j = 0; j < Math.floor(h / 0.8); j++) bloco(new THREE.BoxGeometry(0.22, 0.32, 0.04), jan, -l / 2 + 0.4 + i * 0.6, 0.5 + j * 0.75, p / 2 + 0.01, g);
  return g;
}

export function montar(raiz, { w, h }) {
  pinta = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  pinta.setSize(w, h); pinta.setPixelRatio(1);
  pinta.shadowMap.enabled = true; pinta.shadowMap.type = THREE.PCFShadowMap;
  pinta.toneMapping = THREE.ACESFilmicToneMapping; pinta.toneMappingExposure = 1.15;
  Object.assign(pinta.domElement.style, { position: 'absolute', inset: 0 });
  raiz.appendChild(pinta.domElement);
  cena3 = new THREE.Scene(); cena3.background = new THREE.Color('#7FC8C2'); cena3.fog = new THREE.Fog('#7FC8C2', 24, 46);
  cam = new THREE.PerspectiveCamera(26, w / h, 0.1, 100);
  cena3.add(new THREE.HemisphereLight('#E8FBFF', '#C98B5B', 1.5));
  const sol = new THREE.DirectionalLight('#FFE2B0', 3.2); sol.position.set(-7, 11, 7); sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 }); sol.shadow.bias = -0.0008; sol.shadow.normalBias = 0.03; cena3.add(sol);

  const maquete = new THREE.Group(); cena3.add(maquete);
  bloco(new THREE.CylinderGeometry(5.6, 4.9, 1.1, 9), mat('#B5734A'), 0, -0.62, 0, maquete);
  bloco(new THREE.CylinderGeometry(5.6, 5.6, 0.14, 9), mat('#7DB46C'), 0, -0.07, 0, maquete);
  bloco(new THREE.BoxGeometry(10.2, 0.06, 2.2), mat('#E7CFA0'), 0, 0.02, 1.1, maquete);
  // A prefeitura, com escada, colunas e frontão
  const p = new THREE.Group(); p.position.set(-0.4, 0, -1.6); maquete.add(p);
  bloco(new THREE.BoxGeometry(4.2, 0.3, 2.3), mat('#D9CDB4'), 0, 0.15, 0, p); bloco(new THREE.BoxGeometry(3.8, 2.1, 1.9), mat('#F6E3B4'), 0, 1.35, 0, p);
  for (let i = 0; i < 5; i++) bloco(new THREE.CylinderGeometry(0.13, 0.15, 1.9, 7), mat('#FFFFFF'), -1.6 + i * 0.8, 1.25, 1.06, p);
  bloco(new THREE.BoxGeometry(4.2, 0.24, 2.4), mat('#FFFFFF'), 0, 2.4, 0.05, p);
  const f = bloco(new THREE.CylinderGeometry(0.001, 2.1, 1.0, 4, 1), mat('#C8553D'), 0, 3.0, 0, p); f.rotation.y = Math.PI / 4; f.scale.set(1.45, 1, 0.85);
  bloco(new THREE.CylinderGeometry(0.03, 0.03, 1.2, 5), mat('#555'), 0, 3.9, 0, p); bloco(new THREE.BoxGeometry(0.7, 0.4, 0.03), mat('#2F6FB5'), 0.36, 4.28, 0, p);
  casa(-3.7, -0.9, 1.3, 1.7, 1.2, '#F2A65A', '#8C3B2E', maquete); casa(3.1, -1.6, 1.4, 2.3, 1.3, '#E98074', '#7A3A35', maquete); casa(4.1, -0.1, 1.1, 1.3, 1.0, '#9BC1BC', '#5D4A66', maquete);
  const s = acaso(4);
  [[-4.5, 2.8], [-2.9, 3.5], [3.6, 2.9], [1.7, -4.1], [-2.6, -3.9], [4.6, 1.9]].forEach(([x, z]) => { bloco(new THREE.CylinderGeometry(0.07, 0.11, 1, 5), mat('#7A4B2A'), x, 0.5, z, maquete); const c = bloco(new THREE.IcosahedronGeometry(0.62, 0), mat('#3E8E5A'), x, 1.35, z, maquete); c.rotation.set(s() * 3, s() * 3, 0); });
  fiscal = new THREE.Group(); fiscal.position.set(-0.4, 0, 0.1); maquete.add(fiscal);
  bloco(new THREE.CylinderGeometry(0.2, 0.3, 0.85, 7), mat('#2F6FB5'), 0, 0.5, 0, fiscal); bloco(new THREE.IcosahedronGeometry(0.22, 1), mat('#F1C27D'), 0, 1.12, 0, fiscal); bloco(new THREE.CylinderGeometry(0.2, 0.22, 0.2, 8), mat('#1E4A80'), 0, 1.33, 0, fiscal); bloco(new THREE.CylinderGeometry(0.28, 0.28, 0.03, 8), mat('#1E4A80'), 0.05, 1.24, 0.06, fiscal);
  for (let i = 0; i < 9; i++) { const r = fazRato(); r.scale.setScalar(0.62); maquete.add(r); ratos.push(r); }
  for (let i = 0; i < 14; i++) { const m = bloco(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 10), mat('#FFC933', { metalness: 0.35, roughness: 0.35 }), 0, 0, 0, maquete); m.sorte = [s(), s(), s()]; moedas.push(m); }

  const letra = { position: 'absolute', left: '0', width: w + 'px', textAlign: 'center', color: '#12383B' };
  titulo = el(raiz, { estilo: { ...letra, top: '215px', font: '900 150px Archivo', fontStretch: '75%', letterSpacing: '-2px' } });
  sub = el(raiz, { estilo: { ...letra, top: '375px', font: '700 62px Archivo' } });
}

export function quadro(t) {
  const giro = -0.55 + t * 0.085 + vai(t, 4.2, 1.2, curva.suave) * 0.5, perto = vai(t, 4.2, 1.4, curva.suave);
  const dist = mistura(27.5, 21.5, perto), alt = mistura(13, 7.4, perto);
  cam.position.set(Math.sin(giro) * dist * 0.9, alt, Math.cos(giro) * dist * 0.9);
  cam.lookAt(0, mistura(1.9, 2.5, perto), mistura(0, 0.5, perto));
  moedas.forEach((m, i) => {
    // Cada moeda sobe da prefeitura e cai na rua: a física é só uma parábola escrita à mão.
    const [a, b, c] = m.sorte, k = (t - 0.7 - i * 0.16) / 1.1; m.visible = k > 0 && t < 5.4;
    const q = Math.min(1, Math.max(0, k));
    m.position.set(-0.4 + (a * 6.4 - 3.2) * q, mistura(2.2, 0.08, q) + Math.sin(q * Math.PI) * (1.6 + c), -0.4 + (1 + b * 1.1) * q);
    m.rotation.set(q < 1 ? t * 9 + i : 0, 0, q < 1 ? t * 7 : 0);
    const some = vai(t, 4.9 + c * 0.4, 0.2); m.scale.setScalar(1 - some || 0.001);
  });
  ratos.forEach((r, i) => {
    const x = -6.4 - i * 1.05 + Math.max(0, t - 3.9) * 2.75, passo = t * 15 + i * 1.3;
    r.visible = x > -5 && x < 5; r.position.set(x, Math.abs(Math.sin(passo)) * 0.07, 0.75 + (i % 3) * 0.42);
    r.patas.forEach((q, k) => (q.position.x = (k < 2 ? 0.4 : -0.4) + Math.sin(passo + (k % 2 ? Math.PI : 0)) * 0.13));
  });
  fiscal.position.y = t > 5 ? Math.abs(Math.sin((t - 5) * 8)) * 0.3 : 0;
  titulo.textContent = t < 4.2 ? 'HANÓI, 1902' : 'SEM RABO'; sub.textContent = t < 1 ? '' : t < 4.2 ? 'A prefeitura paga por rabo.' : t > 5 ? 'E com todo o tempo do mundo.' : '';
  pinta.render(cena3, cam);
}
