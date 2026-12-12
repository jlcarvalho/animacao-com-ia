import { h } from 'vue';
import Tema from 'vitepress/theme-without-fonts';
import '../../kit/fontes/fontes.css';
import './estilo.css';
import Capa from './Capa.vue';
import Furos from './Furos.vue';

export default {
  extends: Tema,
  Layout: () => h(Tema.Layout, null, { 'doc-before': () => h(Furos) }),
  enhanceApp: ({ app }) => app.component('Capa', Capa),
};
