# Prompts

Os pedidos das aulas, num lugar só. Copie, troque o que está entre colchetes e mude à vontade. Os da aula 10 em diante são a nossa versão: tente escrever o seu antes.

## [0. Comece aqui](../aulas/00-comece-aqui.md)

**Teste agora**

```text
Quero fazer um vídeo vertical de 30 segundos, animado em código, com narração em português.
Não tenho nada instalado. O que você precisa de mim, o que vai instalar e quanto custa?
```

## [1. Como pedir](../aulas/01-como-pedir.md)

```text
Quero fazer isto: [descreva, ou cole o print].
Nunca fiz. Antes de começar, me diga:
1. o nome disso, para eu saber procurar;
2. três jeitos de fazer neste computador, do mais simples ao mais caprichado, com o preço de cada um;
3. qual você usaria para um primeiro teste de 5 segundos.
Espere eu escolher.
```

**Ferramenta nova sai toda semana**

```text
Busque na internet o que saiu ou mudou nos últimos três meses para [narração em português, animação em código, música].
Para cada opção: link oficial, preço e se roda neste computador.
Depois instale a mais promissora numa pasta separada e faça um teste de 5 segundos com este texto: [texto].
Deixe o resultado ao lado do que eu uso hoje, para eu comparar.
```

## [2. Seu primeiro vídeo em uma hora](../aulas/02-primeiro-video.md)

```text
Clone https://github.com/jlcarvalho/animacao-com-ia nesta pasta, leia o AGENTS.md e prepare tudo:
npm install, depois npm run doutor. Se faltar algum programa, me diga qual, para que serve
e o comando que você vai rodar, antes de rodar. Pare quando o doutor não mostrar nenhum FALTA.
```

**Faça o seu**

```text
Leia AGENTS.md, videos/meu-primeiro/roteiro.json e estilos/boneco/cena.js.
Escreva videos/meu-primeiro/cena.js: um boneco de palito que reage a cada frase.
Cada elemento entra na palavra em que é citado. Depois rode "npm run quadros -- videos/meu-primeiro",
abra a folha, conserte o que estiver cortado ou solto no ar e só então me mostre.
```

## [3. Escolher o tema](../aulas/03-escolher-o-tema.md)

```text
Quero fazer vídeos curtos animados sobre [assunto]. Antes de sugerir qualquer tema:
1. me faça cinco perguntas sobre o que eu sei que a maioria não sabe, e o que eu pesquisaria de graça;
2. busque dez vídeos curtos sobre o assunto e monte uma tabela: visualizações do vídeo,
   mediana do canal (o valor do meio da lista) e quantas vezes o vídeo passou dela;
3. só então proponha dez temas, cada um numa frase que eu contaria para um amigo.
```

**Se você tem um app ou um produto**

```text
Meu app faz [o que faz]. Não quero um anúncio. Liste dez histórias em que alguém sofreu
com o problema que ele resolve. Para cada uma, diga se o vídeo ainda seria bom sem citar o app,
e qual seria a frase de passagem, sem forçar.
Descarte toda história em que a passagem soe como propaganda.
```

## [4. Juntar o material](../aulas/04-juntar-material.md)

```text
Vou fazer um vídeo curto sobre [história]. A frase que quero deixar é: [a frase do amigo].
Pesquise na internet e preencha videos/[nome]/MATERIAL.md com:
1. a história em cinco linhas, na ordem em que aconteceu;
2. dez detalhes que dão imagem: um objeto, um gesto, um lugar, um número, uma frase que alguém disse;
3. o momento em que tudo vira;
4. cinco jeitos de começar, cada um por uma porta diferente;
5. fotos, mapas, jornais e desenhos que eu possa usar, com o link e a licença.
Ponha o link de cada coisa ao lado. Ainda não escreva o roteiro.
```

**De onde tirar**

```text
Vou inventar uma história: [uma linha].
Me faça dez perguntas, uma por vez, até ela ficar concreta: quem quer o quê, o que atrapalha,
onde acontece, que objeto aparece três vezes, como termina. Não invente por mim: me provoque.
Depois organize minhas respostas em videos/[nome]/MATERIAL.md.
```

**Para o desenho ficar certo**

```text
Antes de desenhar, ache cinco fotos de [rua de Hanói em 1902].
Liste o que aparece em todas: roupa, chapéu, telhado, calçada, transporte.
Depois diga quais três desses elementos bastam para alguém reconhecer o lugar em dois segundos.
```

## [5. Escrever o roteiro](../aulas/05-roteiro.md)

```text
Leia videos/[nome]/MATERIAL.md. Escreva a história em texto corrido, sem dividir em cenas.
A mensagem, em uma frase, é: [a frase do amigo].
- comece pela coisa mais estranha;
- uma pessoa ou um lugar, com algo em jogo;
- entre uma frase e a outra tem de caber "por isso" ou "mas", nunca "e aí";
- palavras que eu falaria num bar;
- termine devolvendo uma pergunta ou uma imagem, sem frase de efeito.
Me dê três versões que comecem de jeitos diferentes. Não divida em falas ainda.
```

**Uma frase puxa a outra**

```text
Entre cada par de frases do meu roteiro, escreva qual destas cabe: "por isso", "mas" ou "e aí".
Me mostre a lista. Onde só couber "e aí", proponha uma frase que ligue as duas, ou corte uma delas.
```

**Mostre a quem não sabe de nada**

```text
Você é uma pessoa curiosa, no celular, que nunca ouviu falar deste assunto. Leia o texto uma vez.
Diga: em que frase você pararia de ler, o que não entendeu, e o que contaria para um amigo.
Não elogie e não sugira.
```

## [6. A voz](../aulas/06-voz.md)

```text
Quero narrar um vídeo em português do Brasil. Leia kit/voz.mjs e videos/[nome]/roteiro.json.
Diga quais palavras do roteiro a voz pode ler errado (nome estrangeiro, sigla, número)
e proponha como escrever cada uma no campo "fala".
Depois grave um rascunho com a Antonio (motor "edge" do kit), e me diga quanto tempo deu e onde o texto está comprido.
```

## [7. Animação em código](../aulas/07-animacao-em-codigo.md)

```text
Leia AGENTS.md, kit/palco.js e videos/ratos-de-hanoi/cena.js.
Me explique, como se eu nunca tivesse programado, o que acontece na tela entre os segundos 12 e 14,
e qual linha faz a placa cair. Depois mude só isso: quero que ela caia mais pesada, com um quique.
Mostre a folha de quadros antes e depois.
```

## [8. Doze estilos para a mesma história](../aulas/08-doze-estilos.md)

```text
Leia estilos/[nome]/cena.js e videos/meu-video/roteiro.json.
Antes de escrever código, me dê uma tabela: para cada fala, o que aparece, o que se mexe,
em que palavra entra e o que fica parado. Uma ideia por fala.
Onde você não souber o que mostrar, escreva "não sei", e eu decido.
```

**Inventar o décimo terceiro**

```text
Quero um estilo que pareça [bordado, azulejo, xilogravura de cordel, caderno de escola].
Descreva em cinco limites o que faz esse material ser reconhecido, e três erros que entregam que é falso.
Depois faça um teste de 4 segundos com um objeto só.
```

## [9. O som](../aulas/09-som.md)

```text
Leia videos/[nome]/roteiro.json e proponha o som do vídeo, numa tabela:
que clima de música combina com cada parte, onde entra um efeito, em que palavra, e por quê.
No máximo cinco efeitos. Depois monte a "trilha" no roteiro.json e rode npm run som.
Faça duas versões com climas diferentes, para eu escolher.
```

## [10. Recriar um formato](../aulas/10-recriar-um-formato.md)

```text
Estes são prints, em ordem, de cinco vídeos do mesmo formato, com os segundos anotados.
Não descreva a história. Descreva a estrutura que se repete nos cinco:
1. o que acontece em cada trecho, com os segundos;
2. o que muda na tela e com que frequência;
3. como a legenda entra, onde fica e quantas palavras tem;
4. o que aparece em todos (a regra) e o que aparece em um só (o gosto do autor).
Depois escreva o formato em dez limites que eu possa seguir com outra história, outro desenho e outra voz.
```

## [11. Deixar redondo](../aulas/11-deixar-redondo.md)

```text
Você vai revisar um vídeo curto que outra pessoa fez. Aqui estão a folha de quadros, o roteiro e os tempos.
Para cada problema, responda:
1. quem assiste uma vez, no celular, percebe?
2. se percebe, sai do vídeo ou entende errado?
Só me traga o que for "sim" nas duas. O resto, liste à parte em uma linha cada, sem pedir conserto.
Se não houver nada grave, diga "pode publicar".
```

**Consertou? Ensine**

```text
No meu último vídeo, [o que deu errado]. Escreva em kit/revisar.mjs uma verificação que teria pego isso.
Faça um teste com um vídeo que tem o defeito e outro sem. Mostre os dois rodando.
```

## [12. Publicar](../aulas/12-publicar.md)

```text
Vou publicar um vídeo animado em código, com [voz sintética / minha voz], música [de onde veio]
e [sem / com] patrocínio, no YouTube Shorts, no Instagram e no TikTok.
Busque hoje, nas páginas oficiais de cada rede, com o link e o trecho que diz isso:
preciso de rótulo de IA? Há limite de duração para ser recomendado? O que a regra diz da minha música?
Depois escreva título, descrição e três opções de capa para cada rede.
```

## [13. Em outra língua](../aulas/13-outra-lingua.md)

```text
Este roteiro funciona em português: videos/[nome]/roteiro.json.
Não traduza ainda. Liste o que muda se o público for dos Estados Unidos:
piadas, moeda, medida, número, data, referência que ninguém lá conhece, e o motivo para alguém de lá se importar.
Depois reescreva o roteiro para falar com essa pessoa, mantendo os mesmos ids.
Por fim, crie videos/[nome-em-ingles] no mesmo formato de videos/hanoi-rats.
```

**Você não fala a língua?**

```text
Traduza este texto para o português. Não sei de onde ele veio. Traduza o que está escrito, sem melhorar.
```

## [14. Ler os números](../aulas/14-ler-os-numeros.md)

```text
Aqui estão os gráficos de retenção dos meus últimos cinco vídeos e as pastas deles em videos/.
Para cada queda de mais de 5 pontos, diga o segundo, a frase que estava sendo dita e o que havia na tela.
Junte as quedas parecidas. Depois proponha três mudanças para o próximo vídeo, da mais provável para a menos,
e diga em que trecho de qual vídeo cada uma teria ajudado.
```

**Leia os comentários**

```text
Aqui estão os comentários do meu vídeo. Separe em: conta a própria história, pergunta, corrige, reclama.
Mostre os três mais interessantes de cada pilha, do jeito que foram escritos.
Depois sugira cinco temas novos que nasçam deles.
```

## [15. Testar ideias](../aulas/15-testar-ideias.md)

```text
Quero saber se [mudança] faz os meus vídeos renderem mais [o que importa para mim]. Publico [quantos] por semana.
Antes de montar o teste, responda:
1. o que mais muda junto com isso, sem eu perceber?
2. quantos vídeos eu preciso para enxergar uma diferença de 2 vezes? E de 1,3 vez?
3. qual resultado me faria desistir da ideia?
Depois escreva o teste em cinco linhas e me diga os dois primeiros vídeos.
```

## [16. Automatizar com agentes](../aulas/16-automatizar.md)

```text
Leia o histórico do que fizemos nos meus últimos três vídeos (videos/).
Liste o que eu pedi mais de uma vez, o que eu corrigi mais de uma vez e o que eu decidi no olho.
Para cada item, diga se vira: um script, uma instrução escrita, ou continua comigo. Explique por quê.
Comece pelo que me economiza mais tempo.
```

**Use as skills deste kit**

```text
Use a skill fazer-video. Tema: [a frase do amigo]. Estilo: [um dos doze].
Pare depois do roteiro e me mostre três versões.
```

```text
Transforme o que fizemos hoje numa skill chamada [nome]. Escreva só o que eu pedi ou corrigi,
com o motivo de cada coisa, e os pontos em que você deve parar e me mostrar opções.
Depois siga a skill do zero com outro tema, para eu ver se ela funciona.
```

## [17. Quanto custa](../aulas/17-quanto-custa.md)

```text
Quero publicar [quantos] vídeos animados por mês e posso gastar até R$ [valor]. Já tenho: [assinaturas, computador, microfone].
Busque hoje, nas páginas oficiais, o preço em real com imposto do agente, da voz e da música.
Monte três orçamentos: zero, o meu limite e metade dele. Em cada um, diga o que eu perco.
Depois diga qual você escolheria para o meu caso e o que eu deveria testar de graça antes de assinar.
```
