# 11. Deixar redondo

O vídeo existe. Agora ele fica bom. É a etapa em que mais se ganha com menos trabalho, e em que é mais fácil se perder mexendo em detalhe.

## Primeiro, a máquina

```bash
npm run revisar -- videos/meu-video
```

```txt
  passa    voz: a transcrição bate com o roteiro
  passa    ritmo da fala: 2,74 palavras por segundo
  passa    duração: 48,5 s, 1080 x 1920, 30 quadros por segundo
  passa    volume: -14,5 LUFS (alvo -14)
  passa    pico: -4,7 dBTP
  passa    imagem: sem tela vazia, quadro solto ou imagem parada
  passa    texto na tela: nada cortado nas laterais
```

Ela mede o que cansa procurar no olho. A linha da imagem lê o vídeo quadro a quadro: um tranco de dois quadros dura menos de um décimo de segundo, e o público sente sem saber dizer o que foi. Na primeira vez que passamos um script assim nos nossos vídeos, três de quatro tinham algum.

## Depois, a folha de quadros

```bash
npm run quadros -- videos/meu-video
```

Uma imagem só, com o vídeo inteiro em miniaturas. Passe o olho e procure:

- **duas miniaturas seguidas iguais**: ali o vídeo parou;
- **texto em cima de rosto**, ou espremido na borda;
- **coisa demais**: se você não sabe para onde olhar, tire metade;
- **cor**: a cena mais importante é a que mais chama?

## Por último, você

Assista uma vez inteira, no celular, com som, sem pausar. Depois responda:

1. Em que segundo eu me distraí?
2. O que eu contaria para alguém?
3. Qual é o melhor momento? Dá para ele chegar antes?

Nos nossos dez primeiros roteiros, essa olhada mudou ou barrou seis: frases soltas, três histórias misturadas, texto comprido demais.

## Monte o seu pedido

Um segundo par de olhos ajuda, e pode ser outro agente, numa conversa nova. O problema é que ele sempre acha mais alguma coisa. Num vídeo nosso, pediu três rodadas, duas por sobreposições de menos de um terço de segundo.

Escreva um pedido de revisão que:

- entregue a folha de quadros, o roteiro e os tempos;
- explique quem assiste, onde, e quantas vezes;
- faça o agente separar **o que tira a pessoa do vídeo** do que é só detalhe;
- permita a ele dizer "pode publicar".

<details>
<summary>O nosso pedido</summary>

```text
Você vai revisar um vídeo curto que outra pessoa fez. Aqui estão a folha de quadros, o roteiro e os tempos.
Para cada problema, responda:
1. quem assiste uma vez, no celular, percebe?
2. se percebe, sai do vídeo ou entende errado?
Só me traga o que for "sim" nas duas. O resto, liste à parte em uma linha cada, sem pedir conserto.
Se não houver nada grave, diga "pode publicar".
```

Com essas duas perguntas, um vídeo nosso ficou pronto em 66 minutos de máquina. Os anteriores daquele canal levavam de 113 a 358.

</details>

## Como pedir um conserto

"Melhore o começo" volta diferente, e nem sempre melhor. Diga **onde**, **o que você sentiu** e **o que pode mudar**:

> No segundo 12, a moeda cai e eu não vejo, porque o texto entra junto. Segure o texto até a moeda parar. Não mexa no resto.

E peça duas versões quando não souber o que quer: "uma em que a moeda cai mais devagar, outra em que a câmera fecha nela".

## Consertou? Ensine

Se você arruma o vídeo, melhora um vídeo. Se arruma a instrução, melhora todos os próximos. Cada correção que você repetiu vira três linhas no `AGENTS.md`:

```txt
- 2026-12-12, vídeo dos ratos: a legenda separava "640" de "mil".
  Regra: número nunca termina um bloco de legenda.
  Onde: kit/legenda.js, com teste.
```

E se der para medir, vira uma linha nova na revisão. A última da lista lá em cima nasceu assim: o vídeo em inglês saiu com um título cortado dos dois lados. Em vez de só arrumar o título, pedimos a verificação, e ela achou um segundo corte que ninguém tinha visto.

```text
No meu último vídeo, [o que deu errado]. Escreva em kit/revisar.mjs uma verificação que teria pego isso.
Faça um teste com um vídeo que tem o defeito e outro sem. Mostre os dois rodando.
```

## A hora de parar

Antes de começar a revisar, escreva a lista do que **nunca passa**. A nossa: tela preta, palavra engolida, texto que não dá para ler, nome escrito errado, música sem licença. O resto vai para o ar, e vira melhoria do próximo.

O seu décimo vídeo vai ser melhor que o primeiro revisado dez vezes.

## Experimente

- Corte os dois primeiros segundos do vídeo. Ficou melhor? Acontece muito.
- Assista sem som. Depois só ouça. Qual das duas versões ainda conta a história?
- Acelere tudo em 8% e mostre para alguém sem avisar.

## Faça

Passe o seu vídeo pelas três etapas e escolha **no máximo três** consertos. Faça os três, e só eles.

Está pronto quando a revisão passar inteira e você não tiver mais vontade de pular nenhum trecho.

**Próxima:** [12. Publicar](12-publicar.md)
