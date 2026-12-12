import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitepress';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO = 'https://github.com/jlcarvalho/animacao-com-ia';
const BASE = '/animacao-com-ia/';
const FORA = ['README.md', 'AGENTS.md', 'CLAUDE.md', 'modelos/**', '.claude/**', '.agents/**', 'node_modules/**'];

// Nome curto de cada aula no menu: o título até a primeira pausa.
const titulo = (f) => fs.readFileSync(path.join(RAIZ, 'aulas', f), 'utf8').match(/^# (?:\d+\. )?(.+)$/m)[1].split(/[:,]/)[0];
const aulas = fs.readdirSync(path.join(RAIZ, 'aulas')).filter((f) => f.endsWith('.md')).sort();
const numero = (f) => Number(f.slice(0, 2));
const grupo = (text, de, ate) => ({
  text,
  items: aulas.filter((f) => numero(f) >= de && numero(f) <= ate).map((f) => ({ text: `${numero(f)}. ${titulo(f)}`, link: '/aulas/' + f.replace('.md', '') })),
});

// A âncora sai igual à do GitHub, com acento, para o mesmo link funcionar nos dois lugares.
const slugify = (s) => s.trim().toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '').replace(/ /g, '-');

// As aulas também são lidas no GitHub. Aqui no site, link para arquivo de código vira link para o repositório.
function adaptar(md) {
  const abre = md.renderer.rules.link_open ?? ((t, i, o, e, s) => s.renderToken(t, i, o));
  md.renderer.rules.link_open = (tokens, i, opcoes, env, self) => {
    const href = tokens[i].attrGet('href');
    if (href && !/^([a-z]+:|#|\/)/i.test(href)) {
      const [alvo] = decodeURI(href).split('#');
      const rel = path.posix.normalize(path.posix.join(path.posix.dirname(env.relativePath ?? ''), alvo));
      const local = path.join(RAIZ, rel);
      const pagina = rel.endsWith('.md') && !FORA.includes(rel);
      if (!pagina && fs.existsSync(local)) {
        const publico = rel.startsWith('public/') && BASE + rel.slice(7);
        tokens[i].attrSet('href', publico || `${REPO}/${fs.statSync(local).isDirectory() ? 'tree' : 'blob'}/main/${rel.replace(/\/$/, '')}`);
        tokens[i].attrSet('target', '_blank');
        tokens[i].attrSet('rel', 'noreferrer');
        if (publico && rel.endsWith('.mp3')) return `<audio controls preload="metadata" src="${publico}"></audio>` + abre(tokens, i, opcoes, env, self);
      }
    }
    return abre(tokens, i, opcoes, env, self);
  };
}

export default defineConfig({
  lang: 'pt-BR',
  title: 'Vídeos com agentes de IA',
  titleTemplate: ':title · Vídeos com agentes de IA, curso aberto',
  description: 'Curso aberto, em português, para fazer vídeos animados e narrados com Claude ou Codex, do tema à publicação.',
  base: BASE,
  cleanUrls: true,
  srcExclude: FORA,
  rewrites: { 'estilos/README.md': 'estilos/index.md' },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: BASE + 'icone.svg' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Vídeos com agentes de IA: curso aberto' }],
    ['meta', { property: 'og:description', content: 'Aprenda a fazer vídeos animados com Claude ou Codex. 19 aulas, um kit que roda no seu computador e 12 estilos. Grátis.' }],
    ['meta', { property: 'og:image', content: 'https://jlcarvalho.github.io' + BASE + 'capa.jpg' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ],
  markdown: { anchor: { slugify }, toc: { slugify }, headers: { slugify }, theme: { light: 'github-light', dark: 'github-dark' }, config: adaptar },
  vite: {
    resolve: { alias: [{ find: /^kit\//, replacement: path.join(RAIZ, 'kit') + '/' }] },
    build: { chunkSizeWarningLimit: 900 },
  },
  themeConfig: {
    nav: [
      { text: 'Aulas', link: '/aulas/00-comece-aqui', activeMatch: '/aulas/' },
      { text: 'Estilos', link: '/estilos/' },
      { text: 'Prompts', link: '/apendices/prompts' },
      { text: 'Museu de erros', link: '/apendices/museu-de-erros' },
    ],
    sidebar: [
      grupo('Começar', 0, 2),
      grupo('A história', 3, 5),
      grupo('O vídeo', 6, 10),
      grupo('No ar', 11, 13),
      grupo('Fazer sempre', 14, 18),
      { text: 'Para consulta', items: [
        { text: 'Prompts', link: '/apendices/prompts' },
        { text: 'Checklists', link: '/apendices/checklists' },
        { text: 'Doze estilos', link: '/estilos/' },
        { text: 'Museu de erros', link: '/apendices/museu-de-erros' },
        { text: 'Glossário', link: '/apendices/glossario' },
        { text: 'Para ir além', link: '/apendices/fontes' },
        { text: 'Como este curso foi feito', link: '/apendices/como-este-curso-foi-feito' },
      ] },
    ],
    socialLinks: [{ icon: 'github', link: REPO }],
    editLink: { pattern: REPO + '/edit/main/:path', text: 'Achou um erro? Corrija esta página' },
    outline: { label: 'Nesta página', level: [2, 2] },
    docFooter: { prev: 'Anterior', next: 'Próxima' },
    darkModeSwitchLabel: 'Aparência', lightModeSwitchTitle: 'Usar tema claro', darkModeSwitchTitle: 'Usar tema escuro',
    sidebarMenuLabel: 'Aulas', returnToTopLabel: 'Voltar ao topo', skipToContentLabel: 'Pular para o conteúdo',
    search: { provider: 'local', options: { translations: {
      button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar' },
      modal: { displayDetails: 'Mostrar detalhes', resetButtonTitle: 'Limpar', backButtonTitle: 'Fechar', noResultsText: 'Nada encontrado para', footer: { selectText: 'abrir', navigateText: 'navegar', closeText: 'fechar' } },
    } } },
    footer: { message: 'Código em MIT, texto em CC BY 4.0.', copyright: 'Escrito por agentes de IA, com a experiência de Jean Lucas de Carvalho.' },
    notFound: { title: 'Este quadro não existe', quote: 'O link pode ter mudado de lugar.', linkText: 'Voltar para o começo', linkLabel: 'Voltar para o começo' },
  },
});
