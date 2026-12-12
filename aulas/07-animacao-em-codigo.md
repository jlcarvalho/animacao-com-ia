# 7. Animação em código

Você não precisa saber programar para esta aula. Precisa entender **uma ideia**, porque é ela que faz os seus pedidos funcionarem.

## A ideia

Uma cena é uma função do tempo. Você diz o instante, e ela desenha a tela como deve estar naquele instante.

```js
export function quadro(t) {
  const p = vai(t, 2, 0.5);            // 0 antes de 2 s, 1 depois de 2,5 s, e a curva no meio
  bola.style.top = mistura(0, 900, p) + 'px';
}
```

Nada de "comece a animação e espere". O mesmo `t` dá sempre a mesma imagem. Para virar vídeo, o kit pergunta à cena "como está a tela em 0,000? em 0,033? em 0,067?", tira uma foto de cada resposta e junta as fotos.

Daí saem três consequências práticas:

- **Dá para ir direto ao segundo 31** sem assistir aos 30 anteriores.
- **O sorteio precisa repetir.** Um `Math.random()` daria um resultado em cada foto, e o desenho ficaria pulando. O kit tem o `acaso(semente)`, que parece sorte e sai sempre igual.
- **Dá para testar.** Se a imagem do segundo 10 está errada, peça o segundo 10, conserte e peça de novo.

## Peça

```text
Leia AGENTS.md, kit/palco.js e videos/ratos-de-hanoi/cena.js.
Me explique, como se eu nunca tivesse programado, o que acontece na tela entre os segundos 12 e 14,
e qual linha faz a placa cair. Depois mude só isso: quero que ela caia mais pesada, com um quique.
Mostre a folha de quadros antes e depois.
```

Repare no formato: explica, muda uma coisa, mostra. É assim que se aprende mexendo no vídeo dos outros.

## A imagem obedece à palavra

Se você guardar uma regra só de edição, guarde esta: **mostre a coisa no instante em que ela é dita**. Meio segundo de atraso e o vídeo parece uma apresentação de slides. No kit, a narração vira relógio:

```js
const n = voz.quando('f04', 'dez');      // o segundo em que a voz diz "dez" na fala f04
const p = vai(t, n - 0.1, 0.35, curva.mola);
```

Se você regravar a voz e o "dez" mudar de lugar, a placa muda junto. Nunca escreva o segundo na mão.

## Como pedir movimento

O agente conhece os doze princípios da animação da Disney, de 1981. Só usa se você pedir. Estes cinco resolvem quase tudo:

| Princípio | Peça assim |
|---|---|
| **Um foco por vez** | "Nesta fala só a placa se mexe. O resto fica parado." |
| **Entrada e saída suaves** | "Nada com movimento reto. Entra rápido e freia; sai acelerando." |
| **Antecipação** | "Antes de pular, ele abaixa." |
| **Sobreposição** | "O corpo para primeiro, e o chapéu chega dois quadros depois." |
| **Tempo** | "Entra em 0,3 segundo e segura parado até a frase acabar." |

O último é o que mais muda o resultado. Deixado sozinho, o agente mexe tudo o tempo todo. Segurar a pose é metade da atuação.

## Olhe quadros, e não a descrição

```bash
npm run quadros -- videos/meu-video
npm run quadros -- videos/meu-video --tempos 0,2.5,7.1
```

A folha mostra 18 instantes numa imagem só. O agente consegue abri-la e ver o que fez. Escreva isto em todo pedido de cena: "**depois de mudar, gere a folha de quadros, abra a imagem e liste o que está errado antes de me responder**".

Vai achar texto cortado, braço solto, rabo fora da tela. Os 12 estilos deste repositório passaram por isso, alguns várias vezes.

## Três caixas de ferramentas

A cena do kit é uma página da web. Cabe qualquer coisa que o navegador desenhe:

- **HTML e CSS** para texto, cartão, tela de aplicativo. É o mais fácil de ler e corrigir.
- **Canvas** para desenho à mão, pixel, mapa, gráfico. O [`kit/lapis.js`](../kit/lapis.js) já traz um traço que treme e um boneco que dobra o braço sozinho.
- **3D** com [Three.js](https://threejs.org/) ou shader, para maquete e massinha.

## Quando sair do nosso kit

Ele é pequeno de propósito, para você ler inteiro. Quando apertar, existem opções maduras:

- [HyperFrames](https://github.com/heygen-com/hyperframes), da HeyGen: código aberto (Apache 2.0), a mesma ideia de HTML que vira vídeo, com editor e muitos blocos prontos.
- [Remotion](https://www.remotion.dev/): vídeo como componente React, muito maduro. É [grátis para pessoa física e empresa de até 3 pessoas](https://www.remotion.dev/docs/license/pricing.md), e pago a partir daí.

Na dúvida, peça ao agente a mesma cena de 5 segundos nos três e fique com o que você achou mais fácil de mudar.

## E os geradores de vídeo por IA?

Servem para cena realista: gente, textura, paisagem. Para vídeo explicado, o código ganha em três pontos:

- **Texto.** Os geradores ainda trocam letra. Num [teste de outubro de 2026](https://arxiv.org/abs/2610.01499), o melhor de 11 modelos errou 25% das palavras na tela.
- **Conserto.** Em código, você muda uma linha. No gerador, você gera tudo de novo e paga de novo.
- **Preço.** Sessenta segundos em 720p ou 1080p iam de R$ 10 a R$ 234 por tentativa, conforme o modelo ([conta na aula 17](17-quanto-custa.md)). Em código, renderizar é de graça.

O meio-termo que mais usamos: imagem parada, real ou gerada, animada em código.

## Experimente

Abra a prévia dos ratos e vá mudando o [`cena.js`](../videos/ratos-de-hanoi/cena.js):

- troque uma `curva.mola` por `curva.reta`. Depois por `curva.quica`;
- mude a duração de uma entrada de 0,3 para 1,5 segundo;
- adiante uma imagem em um segundo em relação à palavra. Depois atrase.

Faça uma mudança por vez e dê nome ao que sentiu: pesado, nervoso, preguiçoso. São essas palavras que você vai usar nos pedidos.

## Faça

Escolha uma fala do seu vídeo e anime só ela. Um elemento principal, entrando na palavra certa, com uma antecipação.

Está pronto quando alguém, vendo **sem som**, disser do que a fala trata.

**Próxima:** [8. Doze estilos](08-doze-estilos.md)

## Para ler

- John Lasseter, [*Principles of Traditional Animation Applied to 3D Computer Animation*](https://www.ics.uci.edu/~fowlkes/class/ics162/exercises/lasseter.pdf), 1987. Dez páginas que valem mais que muito curso.
