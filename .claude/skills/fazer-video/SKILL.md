---
name: fazer-video
description: Faz um vídeo animado em código, do tema ao mp4, com paradas para a pessoa escolher. Use quando pedirem um vídeo, short, reel, animação narrada ou a continuação de um projeto em videos/.
---

# Fazer um vídeo

Você vai parar três vezes para a pessoa escolher. Não pule as paradas, a menos que ela peça.

## 1. Material

Siga a skill `pesquisar`. **Parada 1:** qual frase do amigo, e qual começo?

## 2. Roteiro

1. Escreva a história em **texto corrido**, a partir do `MATERIAL.md`. Três versões com começos diferentes.
2. Entre cada par de frases, veja o que cabe: "por isso", "mas" ou "e aí". Onde só couber "e aí", religue as duas ou corte uma.
3. Corte uns 15%. Nada de "você sabia", de "neste vídeo" nem de moral no fim.
4. **Parada 2:** a pessoa escolhe uma versão, ou mistura duas.
5. Divida em falas no `roteiro.json`, uma ideia por fala. Números e nomes estrangeiros ganham o campo `fala`, com o mesmo número de palavras do `texto`. Para o tamanho, conte 2,8 palavras por segundo.

## 3. Voz

```bash
npm run voz -- videos/<nome>
npm run conferir -- videos/<nome> --letras
```

O `--letras` baixa 1,3 GB na primeira vez: avise. Para cada diferença, decida: a voz errou (mude a `fala`) ou o transcritor errou (registre em `conferencia.aceitos`, com o motivo). Peça à pessoa que ouça a narração uma vez. Você não ouve.

A voz `kokoro` é fraca em português. Entre as grátis, prefira a Antonio (`"motor": "edge", "nome": "pt-BR-AntonioNeural"`): ela precisa de internet, e a pessoa tem de conferir se a licença serve para o projeto antes de publicar. Avise. Para o vídeo final, ofereça também a voz da pessoa (`gravada`) ou uma paga (`elevenlabs`). Esta gasta créditos: avise antes de gravar.

## 4. Cena

1. Leia `estilos/README.md` e o `cena.js` do estilo escolhido.
2. **Parada 3:** mostre uma tabela, com o que aparece em cada fala, o que se mexe, em que palavra entra e o que fica parado. Onde não souber, escreva "não sei" e dê duas opções.
3. Escreva o `cena.js`. Prenda tudo com `voz.quando(...)`.
4. `npm run quadros -- videos/<nome>`, **abra a imagem** e liste os defeitos. Conserte e repita até não achar.
5. Olhe de perto os momentos de ação: `--tempos` com os segundos exatos.

## 5. Som, vídeo e revisão

```bash
npm run trilha -- videos/<nome> --clima curioso   # se não houver música. Registre no roteiro.json, como ele diz
npm run som -- videos/<nome>
npm run render -- videos/<nome>
npm run revisar -- videos/<nome>
```

Efeito sonoro só quando algo se mexe, em média no máximo um a cada 8 segundos. Se a revisão reprovar, conserte a causa.

## Ao terminar, responda

- onde está o mp4 e quanto dura;
- a saída da revisão;
- as duas coisas que você mudaria se tivesse mais uma rodada;
- o que ela precisa ouvir ou ver com os próprios olhos.

Não publique. Sugira assistir no celular, com som, e lembre da aula 12 na hora de postar.
