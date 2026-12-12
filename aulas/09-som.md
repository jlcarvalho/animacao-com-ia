# 9. O som

Ninguém elogia o som de um vídeo. As pessoas só saem quando ele está ruim.

## Peça

```text
Leia videos/[nome]/roteiro.json e proponha o som do vídeo, numa tabela:
que clima de música combina com cada parte, onde entra um efeito, em que palavra, e por quê.
No máximo cinco efeitos. Depois monte a "trilha" no roteiro.json e rode npm run som.
Faça duas versões com climas diferentes, para eu escolher.
```

O agente não ouve, mas mede muito bem: volume, pico, se a música cobre a voz. Ele cuida dos números, e você escolhe o clima.

## Os números do kit

```bash
npm run som -- videos/meu-video
```

| O quê | Alvo | Por quê |
|---|---|---|
| Volume final | -14 LUFS | é o nível em que o YouTube toca. Mais alto que isso, ele abaixa |
| Música | 12 a 18 dB abaixo da voz | presente, sem disputar |
| Energia da música entre 1 e 4 kHz | menos de 10% | é onde mora a clareza da fala. Piano passa fácil. Cravo e violino agudo brigam com a voz |
| Pico | abaixo de -1,5 dB | para não estalar quando a rede recomprime |

LUFS é volume como a gente percebe. TikTok e Instagram não publicam o número deles, e -14 funciona bem nas três.

O comando já faz a música abaixar quando a voz entra e subir quando ela para. Você só descreve a mistura no `roteiro.json`:

```json
"trilha": {
  "volume": -14,
  "musica": { "arquivo": "audio/trilha.wav", "abaixo": -15 },
  "efeitos": [
    { "som": "../../kit/sons/moeda.mp3", "quando": { "fala": "f04", "palavra": "dez" }, "pico": -15 }
  ]
}
```

O efeito é preso à palavra, como a imagem. Regravou a voz? O som vai junto.

## De onde tirar música

Da opção mais segura para a menos:

1. **Feita por código, aqui mesmo.** `npm run trilha -- videos/meu-video --clima curioso` compõe um dedilhado simples, com três climas e sementes diferentes. Ninguém gravou, então ninguém reivindica. É um fundo simples, e combina com muita coisa.
2. **Domínio público e CC0.** A música do vídeo dos ratos é de Erik Satie, tocada por Robin Alciatore, numa [gravação que o Musopen pôs em domínio público](https://commons.wikimedia.org/wiki/File:Erik_Satie_-_gymnopedies_-_la_1_ere._lent_et_douloureux.ogg). Para efeitos, a [Kenney](https://kenney.nl/) entrega tudo em CC0.
3. **CC BY.** Pode, com o crédito na descrição. Se tiver **SA** no nome (CC BY-SA), o seu vídeo precisa sair com a mesma licença: quase nunca é o que você quer.
4. **Gerada por modelo na sua máquina.** O [ACE-Step 1.5](https://github.com/ACE-Music/ACE-Step-1.5) tem licença MIT e roda em placa modesta. Ainda não testamos. E música feita por IA pode pedir rótulo: veja a [aula 12](12-publicar.md).
5. **Serviço pago.** Leia o contrato do seu plano. No Suno, o grátis não dá direito comercial, e o de US$ 10 libera 20 downloads por mês ([preços](https://suno.com/pricing) em 12/12/2026).

Duas pegadinhas:

- **Composição antiga não torna a gravação livre.** Beethoven está em domínio público. A orquestra que gravou em 2015, não. Quase saímos com esse erro no vídeo dos ratos: o acervo etiquetava a faixa como domínio público, mas era só a composição. A licença da gravação costuma ficar mais embaixo, na mesma página.
- **"Sem direitos autorais" no título não é licença.** Guarde, para cada faixa, o link da página e a licença escrita nela. O nosso está em [`kit/sons/CREDITOS.md`](../kit/sons/CREDITOS.md).

Mesmo com tudo certo, você pode receber uma reivindicação. Aconteceu com a gente, com faixa de licença livre. Leia a página do autor antes de apagar a música: às vezes ele ensina a contestar.

## Efeito sonoro precisa de motivo

Cada som responde a alguma coisa na tela. Se o papel não se mexeu, não há som de papel.

O agente adora repetir o mesmo som a cada troca de cena. Num vídeo nosso, o mesmo efeito tocou 15 vezes em 62 segundos. A regra que ficou: em média, no máximo um a cada 8 segundos, e nunca dois em menos de 3. O vídeo dos ratos tem cinco em 47 segundos.

Confira de olhos abertos e de olhos fechados. De olhos fechados você percebe o tique.

## Se a palavra some

A reação natural é abaixar a música. Quase sempre não resolve. Em nove palavras reprovadas na nossa mistura, sete já saíam fracas da voz. Regrave a fala com outra grafia ou troque a frase.

E não persiga todo "o" e todo "e". As palavras que não podem sumir são as que viram o sentido: **não, sem, mas, ou**.

## Ouça no celular

Ouça no **alto-falante do celular**, no volume médio, com alguma coisa ligada por perto. Som muito grave some ali, e uma trilha feita só de graves some inteira.

Depois assista sem som nenhum. O vídeo ainda se entende? Se não, a legenda ou a imagem está devendo.

## Experimente

- Ponha uma trilha **errada** de propósito: terror numa história fofa, dedilhado alegre numa tragédia. Às vezes é a melhor.
- Corte a música meio segundo antes da revelação e volte com ela depois. Deixe um som ambiente por baixo, porque silêncio total no celular parece defeito.
- Ouça 15 segundos de dez faixas em sequência, sem ler o título.

## Faça

Misture o seu vídeo em duas versões. Mostre as duas a alguém, sem dizer o que mudou, e pergunte o que a pessoa sentiu em cada uma.

Está pronto quando a medida do comando `som` ficar perto de -14 e você tiver ouvido no alto-falante do celular.

**Próxima:** [10. Recriar um formato](10-recriar-um-formato.md)
