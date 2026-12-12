# 13. Em outra língua

O mesmo vídeo, com a mesma animação, falando com gente de outro país. Como cada imagem está presa a uma **palavra**, e não a um segundo, as peças se acomodam sozinhas no ritmo da outra língua.

## Veja pronto

```bash
npm run previa -- videos/hanoi-rats
```

É o vídeo dos ratos em inglês. A animação é **o mesmo arquivo**, e por isso o [`cena.js`](../videos/hanoi-rats/cena.js) tem uma linha só. O que mudou está em dois lugares: o [`roteiro.json`](../videos/hanoi-rats/roteiro.json), com as falas, e o [`en.js`](../videos/ratos-de-hanoi/en.js), uma tabela com os textos da tela e as palavras que disparam cada imagem.

## Monte o seu pedido

Tradução direta soa estranha, e a pessoa de lá percebe na primeira frase. Escreva um pedido que:

- diga **quem** vai assistir: país, idade, o que essa pessoa já sabe;
- peça a lista do que muda antes de escrever: piada, moeda, medida, número, referência;
- mantenha os mesmos `id` das falas, para a animação continuar encaixando;
- peça um motivo para alguém de lá se importar com a história.

<details>
<summary>O nosso pedido</summary>

```text
Este roteiro funciona em português: videos/[nome]/roteiro.json.
Não traduza ainda. Liste o que muda se o público for dos Estados Unidos:
piadas, moeda, medida, número, data, referência que ninguém lá conhece, e o motivo para alguém de lá se importar.
Depois reescreva o roteiro para falar com essa pessoa, mantendo os mesmos ids.
Por fim, crie videos/[nome-em-ingles] no mesmo formato de videos/hanoi-rats.
```

</details>

## O que depende da língua

- a voz e a tabela de pronúncia;
- as palavras por segundo e, portanto, a duração;
- os textos escritos na tela, que mudam de tamanho: no nosso, dois títulos em inglês saíram cortados;
- vírgula e ponto em número: 640.000 vira 640,000;
- a legenda do post, o título e a capa;
- a conferência por letras do kit (`--letras`), que só entende português.

No `roteiro.json`, são três campos: `"idioma"`, a voz e as falas. A voz grátis do kit é boa em inglês, e é ela que fala no nosso vídeo. O Kokoro também tem espanhol, francês, italiano e [outras línguas](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md).

## Você não fala a língua?

Este truque é de graça. Abra uma conversa nova, que não viu o original:

```text
Traduza este texto para o português. Não sei de onde ele veio. Traduza o que está escrito, sem melhorar.
```

Leia a volta. Onde ela vier estranha ou diferente, a ida está confusa. Num roteiro nosso, isso achou três trechos com cara de traduzidos.

Depois, peça dez minutos a alguém que fale a língua, para ouvir sotaque e **nomes próprios**.

## Canal novo ou faixa de áudio?

O YouTube permite [várias faixas de áudio](https://support.google.com/youtube/answer/13338784?hl=en) no mesmo vídeo, para canais com os recursos avançados liberados, e também dubla sozinho. Funciona bem quando a tela tem pouco texto, porque a imagem continua em português. Se você pensa em várias línguas desde o começo, conte com imagem e deixe as palavras para a voz.

Com muito texto na tela, vale refazer, como no nosso exemplo.

Antes de abrir um canal, busque o seu assunto na língua de destino e veja quem já faz, e como. Às vezes a versão que falta lá é justamente a sua.

## Experimente

- Grave em espanhol antes do inglês. Está mais perto, e dá para julgar de ouvido.
- Troque a piada principal por uma que só funcione lá.
- Faça uma versão sem nenhum texto na tela. Ela serve para qualquer língua?

## Faça

Escreva a versão em outra língua das três primeiras falas do seu vídeo, grave e abra a prévia.

Está pronto quando a tradução de volta contar a mesma história com outras palavras, e nenhum texto estiver cortado na tela.

**Próxima:** [14. Ler os números](14-ler-os-numeros.md)
