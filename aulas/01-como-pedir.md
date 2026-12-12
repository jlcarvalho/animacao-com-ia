# 1. Como pedir

Você não precisa saber animar para começar. Precisa saber pedir, e isso se aprende em uma tarde.

## Peça

Pense num vídeo que você viu e quis fazer igual: um texto que pula na tela, um mapa que dá zoom, um boneco que anda. Tire um print e cole:

```text
Quero fazer isto: [descreva, ou cole o print].
Nunca fiz. Antes de começar, me diga:
1. o nome disso, para eu saber procurar;
2. três jeitos de fazer neste computador, do mais simples ao mais caprichado, com o preço de cada um;
3. qual você usaria para um primeiro teste de 5 segundos.
Espere eu escolher.
```

Com o nome da coisa, você já consegue pesquisar sozinho. Com três caminhos, quem escolhe é você. E com 5 segundos prontos, dá para ver se era isso mesmo antes de gastar a tarde.

## Cinco jeitos de continuar a conversa

| Quando | Diga |
|---|---|
| Você não sabe por onde começar | "O que você precisa saber de mim para fazer isso bem?" |
| Ele entregou uma versão só | "Faça três bem diferentes, lado a lado." |
| O plano é grande demais | "Mostre a menor versão que funciona." |
| Quase ficou bom | "Mude só [uma coisa]. O resto fica igual." |
| Ficou bom e você não sabe por quê | "Qual linha fez isso? O que acontece se eu dobrar o valor?" |

A última é a que mais ensina. Em poucas semanas você começa a pedir pelo nome: "mais antecipação", "freia antes de parar", "segura meio segundo".

## Do pedido vago ao pedido bom

O agente preenche o que você não disse com a média de tudo o que já viu. É por isso que tanto vídeo de IA tem a mesma cara.

> Faça um vídeo legal sobre ratos.

> Vertical, 30 segundos, boneco de palito em fundo claro, como no primeiro quadro da imagem da aula 0. Abre com um monte de ratos saindo do bueiro. O prefeito oferece uma moeda. Só uma coisa se mexe por vez. Termina num rato sem rabo olhando para a câmera.

O segundo não usa nenhum termo técnico. Ele só diz **o formato, a duração, uma referência, o que se vê no começo e o que se vê no fim**. O que você não souber, deixe em aberto de propósito: "o meio eu não sei, me dê três ideias".

## Qual modelo usar

Claude Code e Codex são os programas. Dentro de cada um, você escolhe o **modelo**, que é quem pensa e escreve. O que recomendamos em 12 de dezembro de 2026:

| Para | Modelo | Por quê |
|---|---|---|
| Animar, montar e corrigir o vídeo | **Claude Opus 5.5**, no Claude Code, ou **GPT-6.3 Astra**, no Codex | são os melhores de hoje para este tipo de vídeo |
| Escrever o roteiro | teste um mais barato, como o **Claude Sonnet 5.5** | às vezes basta, e custa metade do Opus. Depende do seu perfil: [compare na aula 5](05-roteiro.md#experimente) |
| Funciona, mas não compensa | **Claude Fable 5.2** | custa o dobro do Opus por token, e no plano Pro é [pago à parte](https://claude.com/pricing) |

O Opus 5.5 [já vem escolhido](https://code.claude.com/docs/en/model-config) no Claude Code. O Astra [saiu em 11 de dezembro](https://learn.chatgpt.com/docs/whats-new/gpt-63-astra), para o plano Plus e os maiores, e está sendo liberado aos poucos: se ele não aparece para você, espere uns dias. Ele também assiste a vídeo e ouve áudio. Entregue o mp4 pronto e pergunte o que ele mudaria.

Para trocar, digite `/model` no Claude Code ou no Codex. No aplicativo, o menu fica junto da caixa de mensagem. Os preços estão na [aula 17](17-quanto-custa.md#o-modelo).

Esta tabela vai envelhecer depressa. Quando sair um modelo novo, dê a ele e ao que você usa a **mesma** cena de 5 segundos, com o mesmo material, e fique com o que você preferir na tela.

## Ferramenta nova sai toda semana

Quando você ler isto, já vai existir voz melhor e programa novo. Peça ao agente para procurar e testar por você:

```text
Busque na internet o que saiu ou mudou nos últimos três meses para [narração em português, animação em código, música].
Para cada opção: link oficial, preço e se roda neste computador.
Depois instale a mais promissora numa pasta separada e faça um teste de 5 segundos com este texto: [texto].
Deixe o resultado ao lado do que eu uso hoje, para eu comparar.
```

Troque a lista de "melhores ferramentas" por esse pedido. Em dez minutos você tem um teste feito com o seu texto, na sua máquina.

## Quando travar

- **Deu erro?** Cole a mensagem inteira e diga o que você esperava que acontecesse.
- **Ele insiste no mesmo conserto?** "Pare. Liste três causas possíveis e teste uma de cada vez."
- **A conversa ficou longa e confusa?** Abra uma nova e entregue só o arquivo e o problema.
- **Piorou?** Peça para guardar cada versão boa ("faça um commit"). Aí voltar é uma frase: "volte para a de antes".

## Experimente

- Faça o mesmo pedido em dois agentes e fique com o melhor pedaço de cada um.
- Cole um print de um vídeo e pergunte: "como você faria isto em código?". Depois peça os mesmos 5 segundos com outro assunto.
- Peça uma versão exagerada: o dobro da velocidade, metade das cores. É o jeito mais rápido de descobrir do que você gosta.

## Faça

Escolha um efeito que você já viu num vídeo e peça só ele, em 5 segundos, numa página que abra no navegador.

Está pronto quando o efeito se mexer na sua tela e você tiver mudado pelo menos uma coisa nele.

**Próxima:** [2. Seu primeiro vídeo em uma hora](02-primeiro-video.md)
