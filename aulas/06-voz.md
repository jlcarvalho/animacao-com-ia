# 6. A voz

A imagem pode ser simples. A voz, não: é ela que a pessoa segue. Nesta aula você escolhe uma, grava a narração e deixa cada palavra no lugar.

## Ouça a diferença

O mesmo trecho do vídeo dos ratos, em três vozes:

- **Grátis, no seu computador (Kokoro):** [ouvir](../public/vozes/kokoro.mp3)
- **Grátis, pela internet (Antonio, da Microsoft):** [ouvir](../public/vozes/antonio.mp3)
- **Paga, pela internet (ElevenLabs):** [ouvir](../public/vozes/elevenlabs.mp3)

**Em português, sem pagar, fique com a Antonio.** Foi com ela que fizemos os nossos primeiros vídeos. Antes de publicar, [confira a licença](#a-antonio-e-a-licença).

A Kokoro é boa em inglês, e é ela que narra o [vídeo em inglês](../public/hanoi-rats.mp4). Em português é fraca, e os próprios autores [avisam](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md) que as outras línguas tiveram pouco treino. Ela serve de rascunho e, depois de baixada, funciona sem internet.

A troca não mexe na animação. Quando mudamos a voz do vídeo dos ratos, o `cena.js` ficou igual: cada desenho espera a **palavra**, e não o segundo.

## Peça

```text
Quero narrar um vídeo em português do Brasil. Leia kit/voz.mjs e videos/[nome]/roteiro.json.
Diga quais palavras do roteiro a voz pode ler errado (nome estrangeiro, sigla, número)
e proponha como escrever cada uma no campo "fala".
Depois grave um rascunho com a Antonio (motor "edge" do kit), e me diga quanto tempo deu e onde o texto está comprido.
```

## Quatro caminhos, um comando

| `"motor"` | Custo | Quando usar |
|---|---|---|
| `elevenlabs` | a partir de [US$ 6 por mês](https://elevenlabs.io/pricing) | para publicar. É a que usamos hoje |
| `edge` | grátis | a Antonio. A melhor das grátis em português; confira a licença antes de publicar |
| `gravada` | grátis | a sua voz, um arquivo por fala em `audio/gravado/f01.m4a` |
| `kokoro` | grátis | rascunho em português, e vídeo pronto em inglês |

```bash
npm run voz -- videos/meu-video
```

Só as falas que mudaram são regravadas. No caminho pago isso é dinheiro.

### A Antonio e a licença

Ela não pede conta nem chave. No `roteiro.json`:

```json
"voz": { "motor": "edge", "nome": "pt-BR-AntonioNeural" }
```

O kit chega nela pelo [edge-tts](https://github.com/rany2/edge-tts), um programa livre e não oficial que usa o leitor em voz alta do navegador Edge. Três coisas para saber:

- **Confira se a licença serve para o seu projeto**, ainda mais se o vídeo ganha dinheiro. Esse caminho não tem contrato de uso comercial.
- **A mesma voz existe na Azure**, a nuvem da Microsoft, com conta e contrato. Ela está na [lista oficial](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=tts), e os primeiros [500 mil caracteres por mês são grátis](https://azure.microsoft.com/en-us/pricing/details/speech/). O kit não fala com a Azure: peça ao agente para ligar.
- **O serviço [para de vez em quando](https://github.com/rany2/edge-tts/issues/510)**, e o seu texto vai para a Microsoft.

Uma dica de ritmo: na Antonio, um ponto no meio da fala abre quase um segundo de silêncio. Ponha cada frase na própria fala, e o kit emenda.

### A sua voz

**Ela merece um teste.** Ninguém tem outra igual, e um quarto em silêncio com um casaco na frente do celular já serve. No `roteiro.json`: `"voz": { "motor": "gravada" }`.

### A ElevenLabs

Ouça as vozes brasileiras da biblioteca lendo o **seu** texto, e não a amostra do site. Depois há dois jeitos:

- **Sem programar nada:** gere a narração no site, baixe e peça ao agente "corte por fala e salve em `audio/gravado`". O motor é o `gravada`. Foi assim que fizemos o vídeo dos ratos.
- **Direto do kit:** o código da voz vai no campo `"nome"`: `"voz": { "motor": "elevenlabs", "nome": "código" }`. A chave fica fora do projeto: diga ao agente "guarde a chave na variável `ELEVENLABS_API_KEY` e me mostre onde ela ficou". As vozes da biblioteca [pedem plano pago](https://elevenlabs.io/docs/overview/capabilities/voices) neste caminho.

O plano grátis deles serve para testar. Para vídeo que ganha dinheiro, [é preciso pagar](https://elevenlabs.io/docs/overview/administration/billing).

A voz do sistema do Mac (o comando `say`), que aparece em muito tutorial, é [só para uso pessoal](https://www.apple.com/legal/sla/docs/macOS27.pdf).

## Dois textos para cada fala

A legenda é escrita certo. A fala é escrita **do jeito que a voz acerta**:

```json
{
  "id": "f01",
  "texto": "Em 1902, Hanói contou 640 mil ratos mortos.",
  "fala":  "Em mil+novecentos+e+dois, Hanói contou seiscentos+e+quarenta mil ratos mortos."
}
```

O `+` junta as palavras que viram uma só na legenda. Consertos que já usamos, para você começar a sua tabela:

| Problema | O que fazer |
|---|---|
| Número, dinheiro e hora | escreva por extenso. O Kokoro lê "R$ 3,50" como "real dólar três vírgula cinquenta" |
| Nome estrangeiro | escreva como um brasileiro leria: Michael virou "Máicou" |
| "Mas," e "E," no começo da frase | tire a vírgula. Com ela, a palavra dobra de duração e abre um buraco |
| Palavra engolida entre duas vogais | troque a frase. Insistir na grafia demora mais |

Conserte sempre a fala, e nunca a legenda. A pessoa pode estar sem som.

## Ache a palavra que sumiu

Ouvir a narração dez vezes cansa, e o ouvido para de perceber. O kit ouve por você e compara com o roteiro:

```bash
npm run conferir -- videos/meu-video
npm run conferir -- videos/meu-video --letras
```

O primeiro transcreve, e pega palavra trocada. Só que ele conhece a língua: quando a voz engole um pedaço, ele completa sozinho. Por isso existe o segundo, o `--letras`, que escreve só o som que escuta. Na primeira vez ele baixa 1,3 GB.

Veja os dois no mesmo áudio:

```txt
roteiro            A conta é simples.
1º, que entende    A conta é simples.
2º, que só ouve    aconte simples
```

Esse "aconte simples" está ótimo: é assim que se fala. O que você procura é palavra que **desapareceu**.

Às vezes a saída é mudar o texto. Numa gravação nossa, "Hanói era colônia" saía como "Hanói era **a** colônia". Em vez de brigar com a voz, o roteiro virou "era **uma** colônia".

Quando a voz está certa e quem errou foi o transcritor, registre no roteiro, com o motivo:

```json
"conferencia": { "aceitos": [{ "esperado": "Hanói", "ouvido": "a NOI", "por_que": "o H é mudo" }] }
```

## Emoção vem do texto

Antes de mexer em botão de emoção, reescreva. "Tá, acontecendo." sai morto. "Tá acontecendo! Tá acontecendo!" sai vivo. Só com pontuação e repetição, a variação de tom subiu de 6,2 para 8,6 semitons.

Se ainda faltar, a ElevenLabs aceita direção, em inglês, no campo `"tom"`:

```json
{ "id": "f07", "texto": "E aí apareceram, perto da cidade, ratos vivos. Sem rabo.", "tom": "mischievously" }
```

No vídeo dos ratos usamos quatro, só onde a história muda: `curious`, `amused`, `mischievously` e `surprised`.

E o silêncio entre frases: no vídeo curto, de 0,1 a 0,2 segundo. Os nossos primeiros tinham 0,7, e era isso que dava cara de robô. O kit já emenda com 0,16, e cada fala aceita a própria `"pausa"`.

## Experimente

- Mude a `"velocidade"` para `0.95` e depois para `1.2`, com ponto. Em que ponto a história fica tensa? E engraçada?
- Grave o mesmo roteiro com a sua voz, no celular, e mostre as duas para alguém sem dizer qual é qual.
- Ponha `"pausa": 0.6` na fala que vem antes da revelação.

## Faça

Grave a narração do seu roteiro, rode a conferência e conserte até gostar. Depois ouça tudo uma vez, de olhos fechados.

Está pronto quando a história funcionar **só com o som**.

**Próxima:** [7. Animação em código](07-animacao-em-codigo.md)
