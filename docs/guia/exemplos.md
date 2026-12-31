---
title: Exemplos
description: Dois vídeos verticais completos feitos com o motion-cena, com a ideia central, a narração e os créditos de cada um.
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

## Como foram feitos

A animação roda no HyperFrames, como em qualquer vídeo do projeto. Voz, trilha e efeitos são da ElevenLabs, que pede chave de API. Sem chave, a voz sai pelo edge-tts e os efeitos são sintetizados na sua máquina, então o som fica diferente.

Os MP4 daqui são cópias em 720 × 1280, mais leves; os originais saíram em 1080 × 1920. Eles ficam em [`creatives/exemplos/`](https://github.com/eusilvio/motion-cena/tree/main/creatives/exemplos), com os [créditos das imagens](https://github.com/eusilvio/motion-cena/blob/main/creatives/exemplos/CREDITS.md). O código das duas composições não está no repositório.

Quer fazer o seu? Comece pelo [primeiro vídeo](/guia/primeiro-video).
