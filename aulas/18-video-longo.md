# 18. O vídeo longo

Três ou quatro minutos, na horizontal, para o YouTube. Um longo tem capítulos, respiro e câmera, e usa tudo o que você aprendeu até aqui.

Um aviso: fizemos muitos curtos e poucos longos. Esta é a aula em que você está mais perto da gente.

## Comece do modelo

```bash
npm run novo -- meu-longo --modelo longo
npm run voz -- videos/meu-longo
npm run previa -- videos/meu-longo
```

O modelo já vem em 1920 x 1080, com três capítulos, sem legenda na imagem e com a câmera andando devagar. Cada capítulo é uma função dentro do `cena.js`, e as falas dele têm o prefixo `c1-`, `c2-`, `c3-`.

A legenda sai num arquivo separado: `npm run legenda -- videos/meu-longo`. No YouTube, ela sobe pelo Studio, na seção de legendas.

## O que muda em relação ao curto

| | Curto | Longo |
|---|---|---|
| Legenda | na tela, palavra por palavra | arquivo `.srt`, que a pessoa liga se quiser |
| Imagem | muda quando a ideia muda, e a ideia muda rápido | fica mais, e sempre andando devagar |
| Silêncio | quase nenhum | de 10 a 16 pausas de dois segundos a cada dez minutos, **com algo acontecendo** |
| Efeito sonoro | presente | bem mais baixo, e só na virada de capítulo |
| Números | um ou dois | um por capítulo, com uma comparação |

A coluna da direita vem de dez vídeos de referência e de dois longos nossos. Veja os do seu assunto e ajuste.

Pausa sobre imagem parada parece travamento. Dê à pausa uma cena, um som ou uma reação.

## O começo

Num longo nosso, 99% do público ainda estava lá aos 16 segundos. Aos 33, eram 68%. Foi bem no trecho em que paramos a história para dizer do que ela tratava.

Abra com uma cena. Diga a promessa em uma frase. Volte para a cena. A lista de capítulos vai na descrição.

## A promessa

Três ou quatro minutos precisam de mais história, e não da mesma história esticada. Uma pista, tirada de canais pequenos que deram um salto: os títulos prometiam um **conjunto completo**. "Todas as vezes que o Brasil mudou de moeda." A promessa já diz quanto tem e por que ficar até o fim.

## Faça 90 segundos antes

A nossa primeira tentativa custou mais de quatro horas de máquina até a primeira prévia. Hoje faríamos assim: escolha o minuto e meio mais importante e faça só ele, em duas versões. Quando esse trecho prender, o resto vem atrás.

## Um capítulo por vez

Trate cada capítulo como um vídeo curto, numa conversa só dele. Depois junte e assista às **emendas**: é ali que sobra uma palavra, um som corta ou um texto cai em cima de outro.

## Monte o seu pedido

Agora são dois, e os dois são seus, sem modelo nosso para comparar:

1. **O mapa.** Um pedido para transformar a sua ideia em três a cinco capítulos, com a pergunta que cada um abre e a que ele responde.
2. **Um capítulo.** Um pedido para o agente fazer só aquele pedaço, sem tocar nos outros, e mostrar como ele emenda com o anterior e o seguinte.

Se travar, volte à [aula 1](01-como-pedir.md) e pergunte ao agente o que ele precisa saber de você.

## Experimente

- Pegue três curtos seus sobre o mesmo assunto e descubra que história une os três.
- Faça o mesmo capítulo com a câmera parada e com a câmera andando.
- Tire a música de um capítulo inteiro e deixe só o ambiente.

## Faça: o projeto final

Escolha entre um longo de três minutos ou três curtos em estilos diferentes. Do tema à publicação, com pedidos escritos por você.

Depois mostre! Abra uma [issue](https://github.com/jlcarvalho/animacao-com-ia/issues), a área de conversa do projeto no GitHub (pede uma conta, grátis), com o link do vídeo e o pedido que mais funcionou. Os bons entram no curso, com o seu nome.

Está pronto quando o próximo vídeo não precisar mais deste curso.

## Para continuar

- [Museu de erros](../apendices/museu-de-erros.md): o que deu errado com a gente, e o conserto.
- [Prompts](../apendices/prompts.md): os pedidos das aulas, num lugar só.
- [Checklists](../apendices/checklists.md) e [glossário](../apendices/glossario.md).
- [Para ir além](../apendices/fontes.md): leituras, ferramentas e outros projetos abertos.
