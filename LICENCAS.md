# Licenças

| O quê | Licença | Na prática |
|---|---|---|
| Código: `kit/`, `estilos/`, `modelos/`, `videos/**/*.js`, site | [MIT](LICENSE) | use, mude e venda, mantendo o aviso de autoria |
| Texto: `aulas/`, `apendices/`, READMEs, `MATERIAL.md`, os roteiros e os vídeos de exemplo | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br) | copie, traduza e venda, dizendo de onde veio |
| Fontes de letra | OFL 1.1 e Apache 2.0 | [lista](kit/fontes/LICENCAS.md) |
| Voz do vídeo dos ratos em português | gerada na [ElevenLabs](https://elevenlabs.io/terms-of-use), em plano pago | ouça, estude e refaça o vídeo. Para usar essa voz em outro trabalho, gere a sua |
| Amostra da voz Antonio, na aula 6 | gerada no serviço de voz da Microsoft | só para ouvir e comparar. Fica fora da CC BY |
| Sons e música | domínio público e CC0 | [lista](kit/sons/CREDITOS.md) |
| Fotos e mapa | domínio público e Licence Ouverte | [lista](estilos/README.md#fontes-e-créditos) |

**O vídeo que você fizer com o kit é seu.** Não precisa citar este curso.

Crédito sugerido para o texto: *"Vídeos com agentes de IA, curso aberto", de Jean Lucas de Carvalho, CC BY 4.0, github.com/jlcarvalho/animacao-com-ia*.

## O que o kit baixa e não está aqui dentro

- **Kokoro-82M**, o modelo de voz: [Apache 2.0](https://huggingface.co/hexgrad/Kokoro-82M).
- **kokoro-onnx**, que roda o modelo: [MIT](https://github.com/thewh1teagle/kokoro-onnx). Ele depende do `phonemizer` e do eSpeak NG, que são **GPL**. O `uv` instala os dois na sua máquina na primeira vez. Para usar o kit e publicar vídeo, isso não muda nada. Se você for **distribuir um programa** com eles dentro, leia a GPL antes.
- **edge-tts**, que busca a voz Antonio: [LGPL 3.0](https://github.com/rany2/edge-tts). A licença é do programa, e não da voz, que é da Microsoft: veja a [aula 6](aulas/06-voz.md#a-antonio-e-a-licença).
- **faster-whisper**, o ouvido que confere: [MIT](https://github.com/SYSTRAN/faster-whisper).
- **wav2vec2 em português**, o segundo ouvido: [Apache 2.0](https://huggingface.co/jonatasgrosman/wav2vec2-large-xlsr-53-portuguese).
- **puppeteer-core** (Apache 2.0), **three** e **vitepress** (MIT).
