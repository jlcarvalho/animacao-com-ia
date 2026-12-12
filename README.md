# Animação com IA: curso aberto

Aprenda a fazer vídeos animados e narrados com Claude ou Codex, do tema à publicação. Em português, grátis e de código aberto.

![Doze estilos contando a mesma história](public/doze-estilos.webp)

<sub>Os 12 estilos do kit contam a mesma história, em código que você abre e muda.</sub>

## Comece agora

Abra o Claude Code ou o Codex e cole:

```text
Quero fazer um vídeo vertical de 30 segundos, animado em código, com narração em português.
Não tenho nada instalado. O que você precisa de mim, o que vai instalar e quanto custa?
```

Isso já rende um primeiro vídeo. O curso mostra como fazer o próximo ficar do jeito que você imaginou.

## O que tem aqui

- **19 aulas curtas.** Nas primeiras, o pedido para a IA vem pronto. No fim, quem escreve é você.
- **Um kit que roda no seu computador**: voz, legenda palavra por palavra, trilha, efeitos, render e uma revisão automática.
- **12 estilos prontos para mexer**: boneco, quadro branco, tipografia, colagem, mapa, gráfico, pixel, sombras, conversa, planta, massinha e 3D.
- **Um vídeo completo, aberto por dentro**, [do material ao som](videos/ratos-de-hanoi/), em [português](public/ratos-de-hanoi.mp4) e em [inglês](public/hanoi-rats.mp4).
- **O que aprendemos na prática**: 223 vídeos em sete perfis, publicados em quatro semanas, quase 10 milhões de visualizações e um [museu de erros](apendices/museu-de-erros.md).

## Instalar

Você precisa de [Node](https://nodejs.org/) 20 ou mais novo, [ffmpeg](https://ffmpeg.org/download.html), [uv](https://docs.astral.sh/uv/getting-started/installation/) e um navegador da família do Chrome. Testamos em Mac. Em Windows e Linux deve funcionar, e **ainda não testamos**.

```bash
git clone https://github.com/jlcarvalho/animacao-com-ia && cd animacao-com-ia
npm install
npm run doutor                              # diz o que falta
npm run previa -- videos/ratos-de-hanoi     # abre o vídeo de exemplo, para mexer
```

Ou peça ao agente: *"Clone github.com/jlcarvalho/animacao-com-ia, leia o AGENTS.md e me ajude a fazer o primeiro vídeo."*

## As aulas

| | Aula | Você sai com |
|---|---|---|
| 0 | [Comece aqui](aulas/00-comece-aqui.md) | um plano para o primeiro vídeo |
| 1 | [Como pedir](aulas/01-como-pedir.md) | um efeito que você viu, feito por você |
| 2 | [Seu primeiro vídeo em uma hora](aulas/02-primeiro-video.md) | um mp4 narrado, seu |
| 3 | [Escolher o tema](aulas/03-escolher-o-tema.md) | uma frase que alguém contaria a um amigo |
| 4 | [Juntar o material](aulas/04-juntar-material.md) | detalhes que viram desenho |
| 5 | [Escrever o roteiro](aulas/05-roteiro.md) | um texto que segura até o fim |
| 6 | [A voz](aulas/06-voz.md) | a narração gravada, sem tropeço |
| 7 | [Animação em código](aulas/07-animacao-em-codigo.md) | uma cena que se mexe como você quer |
| 8 | [Doze estilos](aulas/08-doze-estilos.md) | o estilo do seu vídeo |
| 9 | [O som](aulas/09-som.md) | música e efeitos no volume certo |
| 10 | [Recriar um formato](aulas/10-recriar-um-formato.md) | um formato que você admira, do seu jeito |
| 11 | [Deixar redondo](aulas/11-deixar-redondo.md) | o vídeo pronto para o ar |
| 12 | [Publicar](aulas/12-publicar.md) | o vídeo no ar, no YouTube, no Instagram e no TikTok |
| 13 | [Em outra língua](aulas/13-outra-lingua.md) | a mesma cena, outro público |
| 14 | [Ler os números](aulas/14-ler-os-numeros.md) | uma mudança para o próximo vídeo |
| 15 | [Testar ideias](aulas/15-testar-ideias.md) | o seu primeiro teste no ar |
| 16 | [Automatizar com agentes](aulas/16-automatizar.md) | um processo que anda sozinho |
| 17 | [Quanto custa](aulas/17-quanto-custa.md) | o seu orçamento |
| 18 | [O vídeo longo](aulas/18-video-longo.md) | o projeto final |

**Para consulta:** [prompts](apendices/prompts.md) · [checklists](apendices/checklists.md) · [glossário](apendices/glossario.md) · [museu de erros](apendices/museu-de-erros.md) · [para ir além](apendices/fontes.md)

## Quem fez

[Jean Lucas de Carvalho](https://github.com/jlcarvalho), com a experiência e as decisões, e agentes de IA, com o texto, o código e os desenhos. [Como este curso foi feito](apendices/como-este-curso-foi-feito.md) conta a parte de cada um.

É uma alternativa aberta a cursos pagos do mesmo assunto. A [comparação com o mais conhecido](aulas/00-comece-aqui.md#e-os-cursos-pagos) está na primeira aula.

## Licença

Código em [MIT](LICENSE), texto em [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br). Os vídeos que você fizer são seus. [Detalhes](LICENCAS.md).

Fez um vídeo, ou achou um erro? [Conte numa issue](https://github.com/jlcarvalho/animacao-com-ia/issues). Para mandar mudança, veja [como contribuir](CONTRIBUTING.md).
