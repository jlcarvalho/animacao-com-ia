# 17. Quanto custa

O kit é de graça e roda na sua máquina. O que pode custar é o agente, a voz e o seu tempo. Preços lidos em **12 de dezembro de 2026**.

## Três orçamentos

- **R$ 0:** Antigravity ou Codex grátis, a sua voz, música em domínio público. Quando o limite acaba, você espera ele voltar.
- **US$ 20 por mês:** um plano de agente, sem tanta espera. É onde começaríamos depois do terceiro vídeo.
- **Acima disso:** quando você souber qual etapa trava. Voz melhor? Mais vídeos por semana? Cada resposta pede um gasto diferente.

## O agente

| Opção | Preço | O que saber |
|---|---|---|
| **Claude Code** | US$ 20 por mês, no [Pro](https://claude.com/pricing) | não vem no plano grátis |
| **Codex** | grátis com limite; Go US$ 8, Plus US$ 20 ([planos](https://learn.chatgpt.com/docs/pricing.md)) | no grátis e no Go, só no aplicativo de computador, que está sendo liberado aos poucos, e com um modelo menor, o GPT-6 Luna. No terminal e no editor, a partir do Plus |
| **Antigravity**, do Google | [grátis](https://antigravity.google/pricing) | cota semanal, e o Google não diz o número |
| **OpenCode** | grátis com [alguns modelos](https://opencode.ai/docs/zen/), por tempo limitado | programa aberto. Alguns modelos grátis usam o que você envia para treino |

Muito tutorial ainda manda usar o Gemini CLI com login grátis do Google. Para conta pessoal, isso [acabou em junho de 2026](https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals?hl=en).

Antes de assinar, compare o preço no site e no celular. Às vezes são diferentes.

### O modelo

Quais usar para quê está na [aula 1](01-como-pedir.md#qual-modelo-usar). O preço de tabela, por milhão de tokens, que são os pedaços de palavra que ele lê e escreve:

| Modelo | Lê | Escreve | Onde |
|---|---|---|---|
| **Claude Opus 5.5** | US$ 4 | US$ 20 | Claude Code, a partir do Pro |
| **GPT-6.3 Astra** | US$ 8 | US$ 40 | Codex, a partir do Plus |
| **Claude Sonnet 5.5** | US$ 2 | US$ 10 | Claude Code, a partir do Pro |
| **Claude Fable 5.2** | US$ 8 | US$ 40 | Claude Code. No Pro, é [pago à parte](https://claude.com/pricing) |

Fontes: [Claude](https://platform.claude.com/docs/en/about-claude/pricing) e [OpenAI](https://developers.openai.com/api/docs/models/gpt-6.3-astra).

Com plano mensal você não paga por token, mas o modelo decide quanto o limite rende. No Plus, a OpenAI [estima](https://learn.chatgpt.com/docs/pricing.md) de 18 a 150 mensagens a cada cinco horas com o Astra, e de 350 a 3.000 com o Luna.

O Astra e o Fable têm o mesmo preço de tabela. Só que o Astra já vem no plano de US$ 20 do Codex. No de US$ 20 da Claude, o que vem é o Opus, pela metade do preço do Fable.

## A voz

| Opção | Preço | Uso comercial |
|---|---|---|
| Sua voz | R$ 0 | sim |
| ElevenLabs, a que usamos hoje | a partir de [US$ 6 por mês](https://elevenlabs.io/pricing), com 30 mil créditos | sim, nos planos pagos. No grátis, [só sem fim comercial e com crédito](https://elevenlabs.io/docs/overview/administration/billing) |
| Antonio, da Microsoft | R$ 0 pelo kit, ou na Azure, com [500 mil caracteres grátis por mês](https://azure.microsoft.com/en-us/pricing/details/speech/) | [confira a licença](06-voz.md#a-antonio-e-a-licença). Pelo kit, não há contrato |
| Kokoro, a que já vem ligada | R$ 0 | sim, [licença Apache 2.0](https://huggingface.co/hexgrad/Kokoro-82M). Em português, só para rascunho |

A narração do vídeo dos ratos, de 48 segundos, custou menos de **sete centavos de dólar** em créditos.

Antes de pagar, grave o mesmo parágrafo com as quatro e mostre a alguém sem dizer qual é qual.

## A imagem

Animação em código custa **zero por render**. Refazer a cena vinte vezes custa eletricidade.

Vídeo gerado por IA cobra por segundo, e cobra de novo a cada tentativa. Sessenta segundos, uma tentativa por plano, iam de uns **R$ 10 a uns R$ 234** em 720p e 1080p, conforme o modelo. Em 4K, passavam de R$ 500. A conta é nossa, com a tabela da [Runway](https://docs.dev.runwayml.com/guides/pricing/) e a do [Gemini](https://ai.google.dev/gemini-api/docs/pricing), dólar a R$ 5,74 e sem imposto. Com três tentativas, multiplique por três.

Ele compensa no que o código faz mal: pessoa em movimento, água, multidão realista. Três segundos bem usados dentro de uma animação custam pouco.

O código ainda tem outra vantagem: é seu. O Sora, que muito curso ensinava, [saiu do ar em 2026](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation). O seu `cena.js` continua na pasta.

## O tempo

Somando todas as etapas, um vídeo nosso costuma levar de uma a duas horas e meia **de máquina**, conforme o canal. Os mais enrolados passaram de cinco. Quase tudo roda sozinho.

O seu tempo é outra conta. O vídeo da [aula 2](02-primeiro-video.md) sai em uma hora porque é simples. Para os três seguintes, conte uma tarde cada. Depois cai bastante, porque você reaproveita personagem, cenário e instrução.

## Monte o seu pedido

Os preços acima já podem ter mudado. Escreva um pedido para o agente montar o **seu** orçamento. Diga quanto você pode gastar por mês, quantos vídeos quer fazer e o que já tem. Peça os preços de hoje, em real, com link, e peça a opção que você recusaria e por quê.

<details>
<summary>O nosso pedido</summary>

```text
Quero publicar [quantos] vídeos animados por mês e posso gastar até R$ [valor]. Já tenho: [assinaturas, computador, microfone].
Busque hoje, nas páginas oficiais, o preço em real com imposto do agente, da voz e da música.
Monte três orçamentos: zero, o meu limite e metade dele. Em cada um, diga o que eu perco.
Depois diga qual você escolheria para o meu caso e o que eu deveria testar de graça antes de assinar.
```

</details>

## Experimente

- Faça um vídeo com o agente grátis e outro com o pago, no mesmo tema. A diferença apareceu na tela?
- Conte quanto do limite do plano um vídeo seu gasta. Com esse número, você sabe quantos cabem no mês.
- Trocar de modelo ou melhorar as instruções? Num teste nosso de roteiro, as instruções melhores levantaram os três modelos que testamos.

## Faça

Calcule o seu último vídeo em três linhas: dinheiro, minutos da máquina, minutos seus.

Está pronto quando você souber qual dos três quer diminuir primeiro.

**Próxima:** [18. O vídeo longo](18-video-longo.md)
