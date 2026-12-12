<script setup>
import { ref } from 'vue';
import { withBase } from 'vitepress';
import Palco from './Palco.vue';
import { data as aulas } from './aulas.data.mjs';

const REPO = 'https://github.com/jlcarvalho/animacao-com-ia';
const PEDIDO = `Quero fazer um vídeo vertical de 30 segundos, animado em código, com narração em português.
Não tenho nada instalado. O que você precisa de mim, o que vai instalar e quanto custa?`;
const copiado = ref(false);
async function copia() {
  await navigator.clipboard.writeText(PEDIDO);
  copiado.value = true;
  setTimeout(() => (copiado.value = false), 2000);
}
</script>

<template>
  <main class="capa">
    <section class="abertura">
      <div class="fala">
        <h1>Aprenda a fazer vídeos <span class="azul">animados<svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true"><path d="M3 9C40 3 80 11 118 6s60 1 79-2" /></svg></span> com&nbsp;IA</h1>
        <p class="guia">Do tema ao vídeo publicado, conversando com o Claude ou o Codex. São {{ aulas.length }} aulas curtas, um kit que roda no seu computador e 12 estilos para mexer. Em português, grátis e de código aberto.</p>
        <p class="portas">
          <a class="porta" :href="withBase('/aulas/00-comece-aqui')">Começar pela aula 0</a>
          <a class="porta leve" :href="REPO">Ver o código no GitHub</a>
        </p>

        <div class="pedido">
          <h2>Ou comece agora</h2>
          <pre>{{ PEDIDO }}</pre>
          <div class="rodape">
            <button type="button" @click="copia">{{ copiado ? 'Copiado' : 'Copiar' }}</button>
            <span>Cole no Claude Code ou no Codex e siga a conversa.</span>
          </div>
        </div>
      </div>
      <Palco />
    </section>

    <section class="prova" aria-labelledby="prova">
      <video controls playsinline preload="none" :poster="withBase('/ratos-de-hanoi.jpg')" :src="withBase('/ratos-de-hanoi.mp4')" aria-label="Vídeo de exemplo: a cidade que pagou por rabo de rato, 47 segundos, com narração e legenda" />
      <div>
        <h2 id="prova">Feito com o kit, aberto por dentro</h2>
        <p>Uma cidade pagou por rabo de rato, e teve gente criando rato para vender o rabo. A história rendeu 47 segundos. Abra cada peça, mude e veja o que acontece:</p>
        <ul>
          <li><a :href="withBase('/videos/ratos-de-hanoi/MATERIAL')">o material</a>, com os detalhes que viraram desenho e os começos que não usamos</li>
          <li><a :href="REPO + '/blob/main/videos/ratos-de-hanoi/roteiro.json'">o roteiro</a>, com o que a voz diz e o que a legenda mostra</li>
          <li><a :href="REPO + '/blob/main/videos/ratos-de-hanoi/cena.js'">a cena</a>, em código que você abre e muda</li>
          <li><a :href="withBase('/hanoi-rats.mp4')">a versão em inglês</a>, feita com a mesma animação</li>
        </ul>
      </div>
    </section>

    <section class="plano" aria-labelledby="plano">
      <h2 id="plano">As aulas</h2>
      <p>Em cada uma você termina um pedaço do seu vídeo. No começo, o pedido para a IA vem pronto. No fim, quem escreve é você.</p>
      <table>
        <thead><tr><th scope="col">Aula</th><th scope="col">Assunto</th><th scope="col">Você sai com</th></tr></thead>
        <tbody>
          <template v-for="a in aulas" :key="a.n">
            <tr v-if="a.parte" class="parte"><th colspan="3" scope="rowgroup">{{ a.parte }}</th></tr>
            <tr>
              <td class="num">{{ String(a.n).padStart(2, '0') }}</td>
              <td><a :href="withBase(a.link)">{{ a.titulo }}</a></td>
              <td>{{ a.leva }}</td>
            </tr>
          </template>
        </tbody>
      </table>
    </section>

    <section class="kit" aria-labelledby="kit">
      <h2 id="kit">O que o kit faz no seu computador</h2>
      <dl>
        <div><dt>Narra</dt><dd>Voz grátis em português, a sua própria voz ou a do ElevenLabs.</dd></div>
        <div><dt>Legenda</dt><dd>Palavra por palavra, no instante em que cada uma é dita.</dd></div>
        <div><dt>Anima</dt><dd>Doze estilos em código. Você muda uma linha e a prévia muda na hora.</dd></div>
        <div><dt>Põe som</dt><dd>Compõe uma trilha, encaixa os efeitos e acerta o volume.</dd></div>
        <div><dt>Revisa</dt><dd>Acha tela vazia, texto cortado, tranco na imagem e palavra engolida.</dd></div>
        <div><dt>Entrega</dt><dd>Um mp4 vertical ou horizontal, pronto para postar, e a legenda em arquivo.</dd></div>
      </dl>
      <p class="aviso">Por trás do curso há 223 vídeos em sete perfis, publicados em quatro semanas, com quase 10 milhões de visualizações. A experiência é do <a href="https://github.com/jlcarvalho">Jean Lucas de Carvalho</a>. O texto, o código e os desenhos foram feitos por agentes de IA. <a :href="withBase('/apendices/como-este-curso-foi-feito')">Como este curso foi feito</a>.</p>
    </section>
  </main>
</template>
