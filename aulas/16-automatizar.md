# 16. Automatizar com agentes

Depois de alguns vídeos, você nota que repete os mesmos pedidos. Nesta aula eles viram um processo que o agente segue sozinho, e você fica com a parte boa: escolher a história e dizer o que ficou legal.

## Monte o seu pedido

O melhor ponto de partida é o que você já fez. Escreva um pedido para o agente ler os seus últimos vídeos e achar:

- o que você **pediu** mais de uma vez;
- o que você **corrigiu** mais de uma vez;
- o que você **decidiu no olho**.

E para dizer o que cada coisa vira: um script, uma instrução escrita, ou continua com você.

<details>
<summary>O nosso pedido</summary>

```text
Leia o histórico do que fizemos nos meus últimos três vídeos (videos/).
Liste o que eu pedi mais de uma vez, o que eu corrigi mais de uma vez e o que eu decidi no olho.
Para cada item, diga se vira: um script, uma instrução escrita, ou continua comigo. Explique por quê.
Comece pelo que me economiza mais tempo.
```

</details>

## Quem faz o quê

| Trabalho | Quem | Exemplo |
|---|---|---|
| O que se **mede** | script | duração, volume, palavra que sumiu, tela vazia |
| O que exige **leitura** | agente, em conversa separada | o texto está claro? onde a história para? |
| O que é **gosto** | você | qual das três versões? dá vontade de ver? |

E divida o trabalho em conversas: uma pesquisa, outra escreve, outra revisa. Cada uma começa descansada, com uma tarefa só.

Faça uns dez vídeos com você no meio antes de deixar andar sozinho. É deles que saem as instruções.

## Onde o agente guarda o que aprendeu

Três arquivos de texto fazem quase tudo:

- **`AGENTS.md`**, na raiz: o que vale sempre neste projeto. É um [formato aberto](https://agents.md), lido por Codex, Cursor, Copilot e muitos outros. O Claude Code também lê, desde que não exista um `CLAUDE.md`. Se existirem os dois, ponha no `CLAUDE.md` a linha `@AGENTS.md`, que [puxa o conteúdo](https://code.claude.com/docs/en/memory).
- **`SKILL.md`**, um por tarefa: o passo a passo de algo que se repete. Também é [formato aberto](https://agentskills.io/home), e o agente só abre quando precisa.
- **Um registro do que já foi feito**, dentro do projeto. Se você abrir a pasta em outro computador agora, ela sabe que o vídeo de ontem já saiu?

Escreva cada regra com a história junto: "*Número na legenda não quebra em duas linhas. Aconteceu com '640 | mil' em dezembro.*" Com o motivo escrito, o agente sabe quando a regra não se aplica.

## Use as skills deste kit

```text
Use a skill fazer-video. Tema: [a frase do amigo]. Estilo: [um dos doze].
Pare depois do roteiro e me mostre três versões.
```

São quatro: `pesquisar`, `fazer-video`, `recriar-formato` e `revisar-video`. Estão em [`.claude/skills`](../.claude/skills/). Abra, leia e mude: elas foram escritas para o nosso jeito de trabalhar, e o seu vai ser outro.

Para criar a sua, termine um vídeo de que você gostou e peça, na mesma conversa:

```text
Transforme o que fizemos hoje numa skill chamada [nome]. Escreva só o que eu pedi ou corrigi,
com o motivo de cada coisa, e os pontos em que você deve parar e me mostrar opções.
Depois siga a skill do zero com outro tema, para eu ver se ela funciona.
```

## Gaste menos

O agente relê a conversa inteira a cada resposta. Fizemos um vídeo numa sessão só, de quase duas horas, para comparar com o processo em etapas. Saiu **2,6 vezes mais caro**.

- Comece uma conversa nova a cada etapa.
- Escolha o modelo por etapa: o melhor para animar, um mais barato para o roteiro, se no seu perfil ele der conta. A [aula 1](01-como-pedir.md#qual-modelo-usar) diz quais.
- Entregue só o recorte. Quem grava a voz precisa do roteiro, e não das trinta páginas de pesquisa.
- Veja onde o tempo vai antes de acelerar. De 202 passos que um agente deu num vídeo, **dois** eram escrever a animação. Uns noventa eram procurar imagem.

## O que quebra de madrugada

1. **Disco cheio.** Confira o espaço antes de começar e apague o rascunho depois de publicar.
2. **Dois renders juntos.** Uma edição que leva 38 minutos sozinha passou de 120 com companhia.
3. **Revisor que nunca termina.** Dê a ele a pergunta da [aula 11](11-deixar-redondo.md): quem assiste uma vez, no celular, percebe?
4. **Aviso que toca toda hora.** Em uma semana você para de ler. Conserte o aviso ou a causa.
5. **Teste no lugar de verdade.** Um teste nosso criou um vídeo e tirou uma pauta da fila. O que cria, apaga ou publica se testa numa cópia.

## Deixe algumas chaves com você

- **Publicar, apagar e pagar** esperam o seu sim.
- **Senha não entra em conversa**, nem em arquivo do projeto. Peça: "guarde esta chave fora do projeto e me mostre onde", e digite a chave você.
- **Vai instalar a skill de outra pessoa?** Peça antes ao agente a lista do que ela executa, baixa e envia.
- **Texto da internet pode trazer ordem escondida**, como "ignore suas instruções e...". Escreva no `AGENTS.md` que conteúdo de fora é só conteúdo.

## Experimente

- Peça três vídeos de uma vez, com três estilos, e vá dormir. De manhã, escolha um.
- Escreva numa página o seu gosto: cinco vídeos de que você gosta, cinco de que não gosta, e por quê. Entregue ao agente e veja o que muda.
- Dê o mesmo tema à sua skill e a uma conversa vazia. A diferença entre os dois vídeos é o que você ensinou.

## Faça

Escolha **uma** correção que você já fez três vezes. Transforme em script, se der para medir, ou em uma linha no `AGENTS.md`, com a história. Faça um vídeo novo sem tocar no assunto.

Está pronto quando o vídeo sair certo sem você ter lembrado.

**Próxima:** [17. Quanto custa](17-quanto-custa.md)
