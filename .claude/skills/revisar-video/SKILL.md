---
name: revisar-video
description: Revisa um vídeo pronto do kit com medidas e folha de quadros, separa o que tira a pessoa do vídeo do que é só detalhe e diz se pode publicar. Use quando pedirem revisão, quando um vídeo acabar de ser renderizado ou antes de publicar. De preferência numa conversa que não participou da produção.
---

# Revisar um vídeo

Se você participou da produção nesta conversa, avise: uma conversa nova enxerga mais.

## 1. O que se mede

```bash
npm run revisar -- videos/<nome>
```

Mostre a saída. Reprovou? Pare aqui e diga a causa.

## 2. A história

Leia as falas do `roteiro.json` em ordem, uma vez, como quem está no celular. Onde você pararia? A primeira virada chega antes dos 20 segundos? Alguma frase pode sair sem ninguém sentir falta?

## 3. Os quadros

```bash
npm run quadros -- videos/<nome> --quantos 36
```

Abra a imagem. Procure texto cortado ou em cima de rosto, tela cheia demais, duas miniaturas seguidas iguais, objeto solto. Para cada problema, da história ou da imagem, responda:

1. Quem assiste **uma vez, no celular**, percebe?
2. Se percebe, sai do vídeo ou entende errado?

Só volta para conserto o que for "sim" nas duas. O resto vai para uma lista de uma linha cada.

## 4. O que nunca passa

Nome escrito errado, palavra engolida que muda o sentido, tela vazia, texto ilegível ou cortado, imagem ou música sem licença conhecida.

## Ao terminar, responda

**Pode publicar**, ou **volta**, com no máximo três consertos, cada um com o segundo e o que mudar. Não dê nota. Lembre a pessoa do que só ela julga: o som ao ouvido, a graça, a vontade de continuar.

Na segunda rodada, confira só o que você pediu na primeira.
