---
title: Exemplos
description: Dois vídeos verticais completos feitos com o motion-cena, com o pedido, o passo a passo, a narração e os créditos de cada um.
---

# Exemplos

Dois vídeos completos feitos com o motion-cena, com narração, trilha e efeitos sonoros. Aperte o play e ligue o som.

<ExampleVideos />

## O que reparar

- **Uma ideia por vídeo.** Em um, tudo é o mesmo ponto azul. No outro, tudo é a mesma linha. As cenas mudam em volta deles.
- **A fala manda no tempo.** O nome de cada produto e cada imagem entram junto com a palavra narrada.
- **A virada.** No do Google, tudo some em "faltou ideia?". No da Anthropic, a linha quebra e a cor vai embora em "e se ela sair do lugar?".
- **O fim.** O ponto final do vídeo do Google cresce até cobrir a tela e emenda com o primeiro quadro, então o vídeo roda em loop.

## Narração

::: details Google, o pontinho azul
Esse pontinho azul é você. Digitou a dúvida, a Pesquisa responde. Apontou a câmera, o Lens descobre. Perdeu o caminho? O Maps te leva. Tem bicho na foto? O Fotos apaga. Dá o play no YouTube, manda no Gmail, e faltou ideia? Chama o Gemini. Google. Produtos úteis, feitos pensando em você.
:::

::: details Anthropic, a mesma forma
Olha essa folha. Agora, um rio visto do espaço. Um neurônio. Uma cidade à noite. Parece tudo o mesmo desenho, né? Aí chega a inteligência artificial e mexe com tudo isso. E se ela sair do lugar? A Anthropic estuda como manter a IA alinhada com a gente. É daí que vem o Claude. Anthropic. Segurança na fronteira da IA.
:::

## Passo a passo {#passo-a-passo}

Os dois saíram de conversa com um agente de código, sem abrir editor de vídeo. Os pedidos abaixo são versões limpas dos que foram feitos; troque o link e o assunto pelos seus.

### Google, o pontinho azul

**O pedido**

```text
Cria um vídeo vertical de 20 segundos sobre os produtos desta página:
https://about.google/intl/pt_ALL/products/
Usa a marca e os ícones oficiais da página, narração feminina da ElevenLabs,
efeitos criados para este vídeo, nada genérico, e transições suaves.
```

1. **Ler a página.** Cores, fonte, ícones e nomes dos produtos vieram de lá. Os ícones entraram sem redesenho.
2. **Achar uma ideia só.** O ponto azul do Maps é você. Foram descartadas uma gaveta de objetos, que virava lista, e uma corrida de bolinhas coloridas, que servia para qualquer marca.
3. **Ligar uma cena na outra pelo ponto.** Ele vira cursor na Pesquisa, centro do ícone no Lens, localização no Maps, borracha no Fotos, marcador de tempo no YouTube e lacre no Gmail. A câmera nunca corta.
4. **Gravar a voz antes de animar.** A narração volta com o tempo de cada palavra, e cada ícone entra na palavra certa.
5. **Preparar as imagens.** A capivara e a praia são fotos CC0. A capivara foi recortada do fundo para poder ser apagada em cena.
6. **Fechar o loop.** O ponto final da última frase cresce até cobrir a tela, igual ao primeiro quadro.

### Anthropic, a mesma forma

**O pedido**

```text
Cria um reels de 30 segundos sobre https://www.anthropic.com/
Olha o site antes e parte da linguagem visual dele.
Me propõe 3 conceitos bem diferentes e espera eu escolher um.
```

1. **Jogar a primeira versão fora.** Ela usava luz e sombra e ficou simples demais. O problema era a ideia, então trocar cor ou fonte não resolveria.
2. **Voltar ao site e propor 3 conceitos.** O site usa colagens de imagens científicas e blocos de cor. Dali saiu a escolhida: uma linha só atravessa folha, rio, neurônio e cidade.
3. **Buscar imagens livres.** Tudo veio do Wikimedia Commons, em CC0 ou domínio público, com a licença conferida em cada arquivo.
4. **Alinhar as fotos.** O caminho da linha foi marcado em cada imagem. Depois, cada uma foi girada, ampliada e deformada até a linha sair de uma foto no ponto em que entra na outra.
5. **Construir a virada.** Em "e se ela sair do lugar?", a linha quebra e a cor some. Mãos de um desenho antigo realinham a imagem tira por tira, e as tiras viram os raios do símbolo do Claude.
6. **Ouvir e corrigir.** A voz dizia "iei" em vez de "IA": as frases foram regravadas com "iá" no texto enviado à voz. A música cobria a fala: a mixagem passou a segurar trilha e efeitos 15 dB abaixo da voz.

## Para fazer o seu

- **Mande o link e o que não pode faltar.** Marca, ícones, duração, formato e tipo de voz cabem em duas ou três linhas.
- **Peça 3 ideias antes do vídeo.** Escolher em texto é mais rápido que renderizar de novo.
- **Se não gostou, diga o que incomodou.** "Achei simples, o site deles é mais criativo" ajudou mais do que pedir outra cor.
- **Assista com som, no celular.** Pronúncia e volume só aparecem ouvindo.
- **Vai usar a marca de outra empresa?** Diga que é um projeto conceitual, não oficial.

## Ferramentas e arquivos

A animação roda no HyperFrames, como em qualquer vídeo do projeto. Voz, trilha e efeitos são da ElevenLabs, que pede chave de API. Sem chave, a voz sai pelo edge-tts e os efeitos são sintetizados na sua máquina, então o som fica diferente.

Os MP4 daqui são cópias em 720 × 1280, mais leves; os originais saíram em 1080 × 1920. Eles ficam em [`creatives/exemplos/`](https://github.com/eusilvio/motion-cena/tree/main/creatives/exemplos), com os [créditos das imagens](https://github.com/eusilvio/motion-cena/blob/main/creatives/exemplos/CREDITS.md). O código das duas composições não está no repositório.

Quer fazer o seu? Comece pelo [primeiro vídeo](/guia/primeiro-video).
