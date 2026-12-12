// Servidor de arquivos mínimo: o navegador precisa de http para carregar módulos.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.wav': 'audio/wav', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4',
};

export function servir(porta = 0, { observar } = {}) {
  const ouvintes = new Set();
  if (observar) {
    let espera;
    fs.watch(observar, { recursive: true }, (_, nome) => {
      if (!/\.(js|json|css|svg|png|jpg)$/.test(nome ?? '')) return;
      clearTimeout(espera);
      espera = setTimeout(() => ouvintes.forEach((r) => r.write('data: 1\n\n')), 150);
    });
  }
  const s = http.createServer((req, res) => {
    if (req.url === '/_mudou') {
      res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store' }).write('\n');
      ouvintes.add(res);
      res.on('close', () => ouvintes.delete(res));
      return;
    }
    const caminho = path.normalize(path.join(RAIZ, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    // Só serve o que está dentro do repositório, e nunca arquivo oculto (.env, por exemplo).
    const dentro = path.relative(RAIZ, caminho);
    if (dentro.startsWith('..') || dentro.split(path.sep).some((p) => p.startsWith('.'))) {
      res.writeHead(403).end();
      return;
    }
    fs.stat(caminho, (erro, st) => {
      if (erro || !st.isFile()) return void res.writeHead(404).end('não achei ' + dentro);
      const tipo = TIPOS[path.extname(caminho)] ?? 'application/octet-stream';
      const faixa = /bytes=(\d+)-(\d*)/.exec(req.headers.range ?? '');
      if (faixa) {
        // O player de áudio pede pedaços do arquivo para conseguir pular no tempo.
        const a = Number(faixa[1]), b = faixa[2] ? Number(faixa[2]) : st.size - 1;
        res.writeHead(206, {
          'content-type': tipo, 'accept-ranges': 'bytes', 'cache-control': 'no-store',
          'content-range': `bytes ${a}-${b}/${st.size}`, 'content-length': b - a + 1,
        });
        fs.createReadStream(caminho, { start: a, end: b }).pipe(res);
        return;
      }
      res.writeHead(200, { 'content-type': tipo, 'content-length': st.size, 'cache-control': 'no-store', 'accept-ranges': 'bytes' });
      fs.createReadStream(caminho).pipe(res);
    });
  });
  return new Promise((ok) => s.listen(porta, '127.0.0.1', () => ok({ porta: s.address().port, fechar: () => s.close() })));
}
