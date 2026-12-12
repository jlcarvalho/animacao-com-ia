// ler.mjs: abre um JSON escrito à mão e, se ele estiver quebrado, diz em que linha e em português.
import fs from 'node:fs';
import path from 'node:path';

export function lerJson(arquivo) {
  const s = fs.readFileSync(arquivo, 'utf8');
  try { return JSON.parse(s); } catch (e) {
    const lugar = e.message.match(/position (\d+)/)?.[1];
    const linha = lugar ? `perto da linha ${s.slice(0, Number(lugar)).split('\n').length}` : 'em algum ponto';
    throw new Error(`${path.relative(process.cwd(), arquivo)} está quebrado ${linha}. Quase sempre é uma aspa ou uma vírgula que falta ou sobra.\n  (o que o programa disse: ${e.message})`);
  }
}
