# 8. Doze estilos para a mesma história

![Os doze estilos lado a lado](../public/doze-estilos.webp)

Os doze quadros contam o mesmo trecho: a cidade paga, o rato aparece sem rabo. Cada um tem 8 segundos e um arquivo de código principal, e você abre assim:

```bash
npm run previa -- estilos/massinha
```

## Escolha pelo que a história pede

| A história é sobre... | Estilo | Por quê |
|---|---|---|
| gente fazendo besteira | [`boneco`](../estilos/boneco/cena.js) | a pose conta a piada, e o traço simples perdoa |
| uma frase ou ideia forte | [`tipografia`](../estilos/tipografia/cena.js) | a palavra vira o personagem |
| um processo, com setas | [`quadro-branco`](../estilos/quadro-branco/cena.js) | o desenho nasce no ritmo da explicação |
| nostalgia, jogo, repetição | [`pixel`](../estilos/pixel/cena.js) | paleta curta e grade dão unidade sozinhas |
| lenda, medo, noite | [`sombras`](../estilos/sombras/cena.js) | silhueta esconde rosto e mão, que são o difícil |
| uma conversa | [`chat`](../estilos/chat/cena.js) | todo mundo sabe ler uma tela de mensagem |
| um número que cresce | [`grafico`](../estilos/grafico/cena.js) | a escala faz a surpresa |
| um lugar, uma rota, uma guerra | [`mapa`](../estilos/mapa/cena.js) | a câmera tem motivo para andar |
| um caso real, com documento | [`colagem`](../estilos/colagem/cena.js) | foto e papel da época põem a pessoa lá dentro |
| como uma coisa funciona por dentro | [`planta`](../estilos/planta/cena.js) | corte e seta, como manual técnico |
| bicho, comida, criança | [`massinha`](../estilos/massinha/cena.js) | textura que a mão reconhece |
| um lugar visto de fora | [`baixo-poligono`](../estilos/baixo-poligono/cena.js) | uma maquete que gira |

É um ponto de partida. Um conto de terror em massinha ou uma conversa em pixel podem ser justamente o que ninguém fez.

## Por onde começar

1. **Boneco, tipografia e chat.** Uma tarde. Os erros são fáceis de ver.
2. **Quadro branco, gráfico, pixel, sombras e planta.** Pedem um pouco de ajuste de tempo.
3. **Colagem e mapa.** O trabalho passa a ser achar a imagem certa, com licença. Numa montagem nossa, de 202 passos que o agente deu, 2 foram escrever a animação e uns 90 foram procurar e cortar material.
4. **Baixo polígono e massinha.** 3D. Dá certo, e dá trabalho.

## O que separa o bom do amador

**Boneco.** A mão tem que encostar no objeto. Os agentes soltam braço no ar o tempo todo. O `boneco()` do kit recebe a posição da mão e dobra o cotovelo sozinho.

**Pixel.** Tudo na mesma grade. Pixel girado, meio pixel ou letra suavizada entregam o truque na hora.

**Colagem.** O movimento vai a 12 desenhos por segundo, e o papel assenta com um baque. O [5min MBA](https://www.instagram.com/5minmba/), um perfil pessoal do Jean, é feito assim: foto e documento quando existem, desenho só para o que ninguém fotografou.

**Papel recortado.** O [Relógio Certo](https://www.instagram.com/relogiocerto.com.br/), outro perfil dele, monta cada cena com peças de papel que entram uma por vez, sem cortar. O ritmo vem das peças chegando, e não da troca de imagem.

**Mapa.** O agente desenha país torto de memória. Entregue os contornos prontos: os nossos vieram do [Natural Earth](https://www.naturalearthdata.com/), que é domínio público. A câmera andando é o que dá vida.

**Gráfico.** O número é o personagem, e a escala faz a graça. No nosso, o eixo cresce junto com a linha, e o recorde chega grande, em vermelho.

**Massinha.** Quem convence é o defeito: marca de dedo, tremor a cada foto, luz macia.

## Peça

```text
Leia estilos/[nome]/cena.js e videos/meu-video/roteiro.json.
Antes de escrever código, me dê uma tabela: para cada fala, o que aparece, o que se mexe,
em que palavra entra e o que fica parado. Uma ideia por fala.
Onde você não souber o que mostrar, escreva "não sei", e eu decido.
```

Revise a tabela antes do código. Trocar uma linha dela custa segundos, e trocar a cena pronta custa meia hora.

## Inventar o décimo terceiro

Estilo é um punhado de limites. Escolha os seus: quantas cores, que ferramenta o traço imita, quantos desenhos por segundo, o que nunca aparece.

```text
Quero um estilo que pareça [bordado, azulejo, xilogravura de cordel, caderno de escola].
Descreva em cinco limites o que faz esse material ser reconhecido, e três erros que entregam que é falso.
Depois faça um teste de 4 segundos com um objeto só.
```

Cordel, azulejo e bandeira de festa junina estão aí, quase sem uso.

## Para o estilo não escorregar

O agente imita o exemplo mais próximo. Se for sempre o seu último vídeo, cada desvio vira o novo normal: num canal nosso, o desenho em código foi de 8% para mais de 60% do tempo de tela, sem ninguém decidir. Escolha os seus três melhores e mande copiar sempre deles.

## Experimente

- Pegue a mesma fala e peça em dois estilos que não combinam com ela.
- Troque a paleta inteira de um estilo por três cores de um filme que você gosta.
- Mude o estilo no meio do vídeo, de propósito, no momento da virada.

## Faça

Abra três estilos na prévia. Em cada um, mude uma cor e um tempo. Depois escolha o do seu vídeo e anime a primeira fala.

Está pronto quando você souber dizer por que **essa história** pede esse estilo.

**Próxima:** [9. O som](09-som.md)
