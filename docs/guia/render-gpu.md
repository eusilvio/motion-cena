---
title: Render com GPU e no Colab
description: Como o motion-cena usa a GPU da sua máquina e como renderizar no Google Colab para poupar o notebook.
---

# Render com GPU e no Colab

O render roda na sua máquina e usa a GPU quando ela está acessível. Se o notebook esquenta, ou se você precisa dele livre, dá para mandar o render para o Google Colab.

## Na sua máquina

O agente já faz isso sozinho. Para ver a situação da GPU sem renderizar:

```bash
uv run .agents/skills/motion-cena/scripts/render_video.py --check
```

No Linux por SSH, ou sem login na tela, o sistema fecha a GPU para o seu usuário e o Chrome passa a desenhar pela CPU. O script percebe e, se for preciso, mostra este comando para você rodar uma vez:

```bash
sudo usermod -aG render $USER
```

O resumo do render diz o que foi usado: `software gpu` significa CPU.

## No Google Colab

Peça ao agente: *"renderiza no Colab"*. Ele envia a pasta do vídeo, renderiza numa máquina com GPU, baixa o MP4 e encerra a sessão. O agente nunca escolhe o Colab por conta própria, porque ele gasta as suas unidades de computação.

### O que esperar

Medido em 28/12/2026, com uma T4 e um notebook i5-8265U com GPU integrada, em vídeos do mesmo tipo:

| | Colab T4 | Notebook com GPU |
|---|---|---|
| Render de 3 min 31 s em 1080p | 13 min 36 s | 13 min 43 s |
| Total, com envio, instalação e download | 16 min | não se aplica |

O tempo é quase o mesmo: a captura dos quadros depende da CPU, e a máquina do Colab tem 2 núcleos virtuais. O ganho é tirar o calor e a carga do seu notebook.

### Configurar uma vez

No Linux, no macOS ou no WSL 2, num terminal (no Windows, veja [o passo a passo](/guia/windows#render-no-google-colab)):

```bash
uv tool install google-colab-cli
colab sessions                       # mostra um link: aprove e cole o código
colab usage                          # saldo de unidades de computação
ssh-keygen -t ed25519 -f ~/.ssh/colab_ed25519 -C colab-render
uv run .agents/skills/motion-cena/scripts/render_video.py --check --on colab
```

O acesso por SSH ao Colab costuma exigir plano pago ou saldo de unidades. GPU disponível também não é garantida.

Se todo comando pedir login de novo, o chaveiro do sistema está travado, o que é comum por SSH. Instale o [Google Cloud CLI](https://cloud.google.com/sdk/docs/install), rode o comando abaixo e defina `COLAB_AUTH=adc` no terminal:

```bash
gcloud auth application-default login --scopes=openid,https://www.googleapis.com/auth/cloud-platform,https://www.googleapis.com/auth/userinfo.email,https://www.googleapis.com/auth/colaboratory
```

### O que sobe

Sobe a pasta `projects/<slug>/video/`: composição, imagens, fontes e o áudio final, com a sua voz. Ficam de fora `.env`, chaves, `node_modules`, `.git` e renders antigos.

### Se der erro

- **Sessão ou SSH recusado:** confira o saldo com `colab usage` ou tente outra GPU com `--colab-gpu L4`.
- **Fonte trocada no vídeo:** a fonte não estava na pasta do projeto.
- **Aviso de que a sessão pode não ter encerrado:** rode o comando `stop` que o script mostrou. Sessão esquecida consome unidades.
