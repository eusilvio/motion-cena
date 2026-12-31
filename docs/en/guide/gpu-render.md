---
title: GPU and Colab rendering
description: How motion-cena uses your machine's GPU and how to render on Google Colab to spare your laptop.
---

# GPU and Colab rendering

Rendering runs on your machine and uses the GPU when it is accessible. If your laptop overheats, or you need it free, you can send the render to Google Colab.

## On your machine

The agent does this by itself. To see the state of the GPU without rendering:

```bash
uv run .agents/skills/motion-cena/scripts/render_video.py --check
```

On Linux over SSH, or without logging in on the screen, the system closes the GPU to your user and Chrome draws on the CPU. The script notices and, if needed, shows this command for you to run once:

```bash
sudo usermod -aG render $USER
```

The render summary tells what was used: `software gpu` means CPU.

## On Google Colab

Ask the agent: *"render it on Colab"*. It sends the video folder, renders on a machine with a GPU, downloads the MP4 and stops the session. The agent never picks Colab on its own, because it spends your compute units.

### What to expect

Measured on Dec 28, 2026, with a T4 and an i5-8265U laptop with an integrated GPU, on videos of the same kind:

| | Colab T4 | Laptop with GPU |
|---|---|---|
| Render of 3 min 31 s at 1080p | 13 min 36 s | 13 min 43 s |
| Total, with upload, install and download | 16 min | not applicable |

The time is almost the same: frame capture depends on the CPU, and the Colab machine has 2 virtual cores. What you gain is taking the heat and the load off your laptop.

### Set up once

On Linux, macOS or WSL 2, in a terminal (on Windows, see [the step by step](/en/guide/windows#rendering-on-google-colab)):

```bash
uv tool install google-colab-cli
colab sessions                       # prints a link: approve and paste the code
colab usage                          # compute unit balance
ssh-keygen -t ed25519 -f ~/.ssh/colab_ed25519 -C colab-render
uv run .agents/skills/motion-cena/scripts/render_video.py --check --on colab
```

SSH access to Colab usually needs a paid plan or a unit balance. An available GPU is not guaranteed either.

If every command asks for a login again, the system keyring is locked, which is common over SSH. Install the [Google Cloud CLI](https://cloud.google.com/sdk/docs/install), run the command below and set `COLAB_AUTH=adc` in the terminal:

```bash
gcloud auth application-default login --scopes=openid,https://www.googleapis.com/auth/cloud-platform,https://www.googleapis.com/auth/userinfo.email,https://www.googleapis.com/auth/colaboratory
```

### What is uploaded

The `projects/<slug>/video/` folder: composition, images, fonts and the final audio, with your voice. `.env`, keys, `node_modules`, `.git` and old renders stay out.

### If it fails

- **Session or SSH refused:** check the balance with `colab usage` or try another GPU with `--colab-gpu L4`.
- **Different font in the video:** the font was not in the project folder.
- **Warning that the session may not have stopped:** run the `stop` command the script printed. A forgotten session spends units.
