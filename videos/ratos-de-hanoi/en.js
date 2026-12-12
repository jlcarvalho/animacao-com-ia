// A versão em inglês: só o que muda. O desenho continua em cena.js.
const TELA = {
  'Hanói, 1902': 'Hanoi, 1902', '640.000 ratos': '640,000 rats', 'em um mês': 'in one month',
  'conta do governo colonial, 1903': 'colonial government count, 1903',
  'HANÓI': 'HANOI', 'cidade': 'city', 'fora': 'outside', 'trazidos de fora': 'brought in',
  'peste': 'plague', 'pulga': 'flea', 'PREFEITURA': 'CITY HALL', '10 cents por rato': '10 cents per rat',
  'rato de todo lado': 'rats everywhere', 'e de fora também': 'from out of town',
  'segundo Michael Vann, historiador': 'according to historian Michael Vann',
  'só o rabo': 'just the tail', 'sem bicho morto aqui': 'no dead rats in here',
  'ratos vivos': 'live rats', 'sem rabo': 'no tails', 'a conta': 'do the math', '1 vez': 'once',
  'criação de ratos': 'a rat farm', 'queria': 'wanted', 'pagava': 'paid for',
  'e no seu trabalho?': 'what about your job?', 'meta do mês': 'monthly goal', 'quadro': 'frame',
};

// Fala → a palavra em português que dispara a imagem → a palavra inglesa que faz o mesmo papel.
const PALAVRA = {
  f01: { 640: '640,000', Num: 'single' },
  f02: { deles: 'them' },
  f03: { 'colônia': 'colony', peste: 'plague', pulga: 'fleas' },
  f04: { dez: 'ten' },
  f05: { Inclusive: 'Even', 'prêmio': 'bounty' },
  f06: { 'só': 'only', pra: 'so' },
  f07: { apareceram: 'just', vivos: 'live', Sem: 'With' },
  f08: { morto: 'dead', uma: 'once', solto: 'set', filhote: 'babies', tem: 'have' },
  f09: { 'criação': 'farm' },
  f10: { menos: 'fewer', pagava: 'paid', rabo: 'tails' },
  f11: { qual: "what's", rabo: 'rat', entrega: 'turn' },
};

export const traducao = {
  tela: (txt) => TELA[txt] ?? txt,
  voz: (voz) => ({ ...voz, quando: (fala, palavra, vez) => voz.quando(fala, PALAVRA[fala]?.[palavra] ?? palavra, vez) }),
};
