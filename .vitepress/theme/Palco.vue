<script setup>
// O palco da capa roda o mesmo cena.js do kit, no navegador de quem visita. Nada aqui é vídeo.
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue';
import { narracao } from '../../kit/palco.js';

const CENAS = import.meta.glob('../../estilos/*/cena.js');
const ESTILOS = [
  ['boneco', 'Boneco'], ['quadro-branco', 'Quadro branco'], ['tipografia', 'Tipografia'], ['colagem', 'Colagem'],
  ['mapa', 'Mapa'], ['grafico', 'Gráfico'], ['pixel', 'Pixel'], ['sombras', 'Sombras'],
  ['chat', 'Conversa'], ['planta', 'Planta'], ['massinha', 'Massinha'], ['baixo-poligono', '3D'],
];
const W = 1080, H = 1920, FPS = 30;

const moldura = ref(null), estilo = ref('colagem'), t = ref(2.4), dura = ref(8), tocando = ref(false), estado = ref('carregando');
const cena = shallowRef(null);
const quadro = computed(() => String(Math.round(t.value * FPS)).padStart(4, '0'));
let ctx, pedido = 0, raf = 0, antes = 0, visivel = true, vigia, medida;

async function monta(nome) {
  const meu = ++pedido;
  estado.value = 'carregando';
  try {
    const mod = await CENAS[`../../estilos/${nome}/cena.js`]();
    const raiz = document.createElement('div');
    raiz.className = 'raiz espera';
    moldura.value.append(raiz); // Já na página: há cena que mede o próprio texto ao montar.
    ajusta();
    const c = { w: W, h: H, raiz, voz: narracao(null) };
    await mod.montar(raiz, c);
    if (meu !== pedido) return raiz.remove();
    moldura.value.querySelectorAll('.raiz:not(.espera)').forEach((x) => x.remove());
    raiz.classList.remove('espera');
    ctx = c; cena.value = mod; dura.value = mod.duracao ?? 8;
    if (t.value >= dura.value) t.value = 0;
    await mod.quadro(t.value, c);
    estado.value = 'pronto';
  } catch (e) {
    if (meu === pedido) estado.value = 'erro';
    console.error(e);
  }
}
const ajusta = () => moldura.value?.style.setProperty('--escala', moldura.value.clientWidth / W);
const desenha = () => cena.value?.quadro(t.value, ctx);

function passo(agora) {
  raf = 0;
  if (!tocando.value || !visivel) return;
  t.value = (t.value + Math.min(0.1, (agora - antes) / 1000)) % dura.value;
  antes = agora;
  desenha();
  raf = requestAnimationFrame(passo);
}
function anda() { if (!raf && tocando.value && visivel) { antes = performance.now(); raf = requestAnimationFrame(passo); } }
function arrasta(e) { tocando.value = false; t.value = Number(e.target.value) / FPS; desenha(); }
function escolhe(nome) { estilo.value = nome; t.value = 0; monta(nome); }

watch(tocando, anda);
onMounted(async () => {
  medida = new ResizeObserver(ajusta); medida.observe(moldura.value);
  vigia = new IntersectionObserver(([x]) => { visivel = x.isIntersecting; anda(); }); vigia.observe(moldura.value);
  await Promise.all([...document.fonts].map((f) => f.load().catch(() => {})));
  await monta(estilo.value);
  tocando.value = !matchMedia('(prefers-reduced-motion: reduce)').matches;
});
onBeforeUnmount(() => { pedido++; tocando.value = false; cancelAnimationFrame(raf); vigia?.disconnect(); medida?.disconnect(); });
</script>

<template>
  <figure class="palco">
    <div class="folha">
      <div class="furos" aria-hidden="true"><i class="rasgo" /><i class="furo" /><i class="rasgo" /></div>
      <div ref="moldura" class="moldura" role="img" :aria-label="`Cena de exemplo no estilo ${estilo}: a cidade que pagou por rabo de rato`">
        <p v-if="estado === 'erro'" class="aviso">Esta cena não abriu no seu navegador. O vídeo dela está na página de estilos.</p>
      </div>
      <div class="mesa">
        <button type="button" class="tocar" :aria-label="tocando ? 'Pausar' : 'Tocar'" @click="tocando = !tocando">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path v-if="tocando" d="M4 3h4v14H4zM12 3h4v14h-4z" /><path v-else d="M5 2.5 17 10 5 17.5z" /></svg>
        </button>
        <input type="range" min="0" :max="Math.round(dura * FPS) - 1" step="1" :value="Math.round(t * FPS)" aria-label="Instante da cena" :aria-valuetext="`quadro ${quadro}`" @input="arrasta" />
        <output>quadro {{ quadro }}</output>
      </div>
    </div>
    <div class="estilos" role="group" aria-label="Estilo da cena">
      <button v-for="[id, nome] in ESTILOS" :key="id" type="button" :aria-pressed="id === estilo" @click="escolhe(id)">{{ nome }}</button>
    </div>
    <figcaption>O desenho acima é código do kit rodando agora no seu navegador. Arraste a barra: para cada instante, a cena sabe como a tela deve estar.</figcaption>
  </figure>
</template>
