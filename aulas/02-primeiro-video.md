# 2. Seu primeiro vídeo em uma hora

Você vai sair desta aula com um mp4 narrado, seu. Vai ser simples. Depois dele, todas as peças do curso fazem sentido.

## Peça

Instale à mão os dois programas que todo o resto usa: o [Node](https://nodejs.org/), na versão LTS, e o [Git](https://git-scm.com/downloads). São instaladores comuns, de clicar em "próximo".

Depois crie uma pasta vazia, abra o agente nela e cole:

```text
Clone https://github.com/jlcarvalho/animacao-com-ia nesta pasta, leia o AGENTS.md e prepare tudo:
npm install, depois npm run doutor. Se faltar algum programa, me diga qual, para que serve
e o comando que você vai rodar, antes de rodar. Pare quando o doutor não mostrar nenhum FALTA.
```

Se preferir fazer sem agente, são estes comandos, digitados no [terminal](https://code.claude.com/docs/pt/terminal-guide):

```bash
git clone https://github.com/jlcarvalho/animacao-com-ia
cd animacao-com-ia
npm install
npm run doutor
```

O doutor procura quatro programas: o Node, o ffmpeg, um navegador da família do Chrome e o uv. Ele não instala nada. Só diz o que falta e o comando que resolve. No Mac, esses comandos usam o [Homebrew](https://brew.sh/), um instalador de programas: se você não tem, comece por ele. Se o `npm install` falar em "vulnerabilities", pode seguir: são avisos sobre o programa que monta o site do curso, e você não usa.

**Daqui em diante, tudo acontece dentro da pasta `animacao-com-ia`.** Abra o terminal e o agente nela.

## Veja um vídeo por dentro

```bash
npm run previa -- videos/ratos-de-hanoi
```

Abre no navegador a história de uma cidade que pagou por rabo de rato, com som e uma linha do tempo. Arraste a barra. Aperte as setas para andar de quadro em quadro.

A prévia ocupa o terminal enquanto está aberta. Para digitar outro comando, abra uma segunda aba, ou encerre com `Ctrl+C`.

Agora abra a pasta [`videos/ratos-de-hanoi`](../videos/ratos-de-hanoi/). As peças são estas:

| Arquivo | O que é | Quem escreve |
|---|---|---|
| [`MATERIAL.md`](../videos/ratos-de-hanoi/MATERIAL.md) | a história, os detalhes e de onde veio cada coisa | você e o agente |
| [`roteiro.json`](../videos/ratos-de-hanoi/roteiro.json) | o que a voz diz, frase por frase | você e o agente |
| [`cena.js`](../videos/ratos-de-hanoi/cena.js) | o que aparece na tela em cada instante | o agente, com você olhando |
| `audio/` | música e, se quiser, a sua voz | você |
| `tempos.json` | quando cada palavra é dita | a máquina |

O `en.js` é um extra, com os textos da versão em inglês. Ele aparece na [aula 13](13-outra-lingua.md).

## Mexa em uma coisa

Com a prévia aberta, leve a barra ao começo. Abra o `cena.js` num editor de texto, como o [VS Code](https://code.visualstudio.com/), que é grátis. Ache `'Hanói, 1902'`, troque por outra coisa curta, como `'Hanói, 2030'`, e salve. A prévia recarrega sozinha no mesmo segundo. Depois desfaça, com `Ctrl+Z`, e salve de novo.

Não quer abrir código? Peça ao agente: "troque o título 'Hanói, 1902' por outro, só para eu ver. Depois volte".

Esse ciclo (mexe, salva, olha) é o trabalho. Tudo o que você fizer daqui para a frente é ele, com pedidos melhores.

## Faça o seu

```bash
npm run novo -- meu-primeiro
```

Abra `videos/meu-primeiro/roteiro.json` e escreva três frases sobre alguma coisa que aconteceu com você. Troque o título também. Uma regra só: número que a voz lê diferente do que aparece na legenda ganha dois textos.

```json
{
  "id": "f01",
  "texto": "Em 2019 eu perdi um voo.",
  "fala": "Em dois+mil+e+dezenove eu perdi um voo."
}
```

O `+` junta as palavras que viram uma só na legenda. Agora grave a voz. Ela vem **antes** da imagem, porque a cena se prende ao tempo das palavras:

```bash
npm run voz -- videos/meu-primeiro
```

Na primeira vez ele baixa o modelo de voz. Ouça o `audio/voz.wav`.

Essa voz, a Kokoro, é fraca em português. Para uma melhor, também grátis, troque a linha `"voz"` do `roteiro.json` e rode o comando de novo:

```json
"voz": { "motor": "edge", "nome": "pt-BR-AntonioNeural" },
```

É a Antonio, da Microsoft. Antes de publicar com ela, confira a licença: a [aula 6](06-voz.md#a-antonio-e-a-licença) explica, e mostra as outras opções. Dá para trocar de voz no fim sem mexer na cena.

Agora peça ao agente:

```text
Leia AGENTS.md, videos/meu-primeiro/roteiro.json e estilos/boneco/cena.js.
Escreva videos/meu-primeiro/cena.js: um boneco de palito que reage a cada frase.
Cada elemento entra na palavra em que é citado. Depois rode "npm run quadros -- videos/meu-primeiro",
abra a folha, conserte o que estiver cortado ou solto no ar e só então me mostre.
```

Abra a prévia do seu vídeo e peça mudanças até gostar. Quando gostar:

```bash
npm run tudo -- videos/meu-primeiro
```

Esse comando grava a voz que mudou, ouve a gravação, mistura o som, renderiza e revisa. A primeira vez baixa cerca de 700 MB, somando a voz e a escuta. No nosso Mac M4, 47 segundos de vídeo levam perto de um minuto para renderizar.

O mp4 sai em `videos/meu-primeiro/saida/`.

## Se travar

Cole o erro inteiro no agente, sem resumir. Os tropeços comuns:

- **"Não achei o uv" ou "o ffmpeg"**: feche e abra o terminal depois de instalar.
- **A cena não abre**: quase sempre ela espera uma palavra que você tirou do roteiro. A mensagem diz qual.
- **Parou em "conferir"**: a gravação saiu diferente do texto. Ouça a fala. Se a voz errou, mude o jeito de escrever. Se acertou, peça ao agente para registrar em `conferencia.aceitos`.
- **A voz lê um número errado**: escreva por extenso no campo `fala`.
- **Disco cheio**: deixe 5 GB livres. O render guarda os quadros numa pasta temporária e apaga no fim.

## Experimente

- Troque `pt-BR-AntonioNeural` por `pt-BR-FranciscaNeural` no `roteiro.json` e rode o `npm run tudo` de novo. A mesma história com outra voz vira outro vídeo.
- Peça a mesma cena com o estilo de `estilos/pixel` ou `estilos/massinha`.
- Peça: "deixe o boneco mais dramático na última frase". Depois: "exagere o dobro".

## Faça

Termine o `meu-primeiro` e assista no celular, com som, uma vez inteira. Anote o segundo exato em que você teria passado para o próximo vídeo.

Está pronto quando você tiver o mp4 e esse segundo anotado. Ele é o ponto de partida das próximas três aulas.

**Próxima:** [3. Escolher o tema](03-escolher-o-tema.md)
