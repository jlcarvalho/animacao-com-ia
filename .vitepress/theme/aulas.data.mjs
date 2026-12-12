// A lista de aulas da capa sai da tabela do README: um lugar só para manter.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const LEIAME = fileURLToPath(new URL('../../README.md', import.meta.url));
const PARTES = [[0, 'Começar'], [3, 'A história'], [6, 'O vídeo'], [11, 'No ar'], [14, 'Fazer sempre']];

export default {
  watch: ['../../README.md'],
  load() {
    return [...fs.readFileSync(LEIAME, 'utf8').matchAll(/^\| (\d+) \| \[(.+?)\]\((aulas\/.+?)\.md\) \| (.+?) \|$/gm)].map(([, n, titulo, link, leva]) => ({
      n: Number(n), titulo, link: '/' + link, leva, parte: PARTES.find(([de]) => de === Number(n))?.[1],
    }));
  },
};
