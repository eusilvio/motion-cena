# Rendering with the GPU: this machine or Google Colab

`scripts/render_video.py` renders a HyperFrames project and handles the GPU. Extra options go straight to `hyperframes render`.

| Where | When |
|---|---|
| **This machine** (default) | always, unless the user asks for Colab |
| **Colab** (`--on colab`) | only when the user asks ("renderiza no Colab"): weak or overheating laptop, long video, machine needed for something else |

Colab uploads the project (narration included) to a Google machine and spends the user's compute units, so never choose it on your own. If the local render is too slow or the machine shuts down, suggest it in one line and let the user decide.

## This machine

HyperFrames probes the GPU by itself (`--browser-gpu` is `auto`). Look at the second line of the render summary: `software gpu` means Chrome drew on the CPU.

- **Linux over SSH or without a graphical login:** `/dev/dri/renderD*` is closed to the user and the render silently falls back to the CPU, or stalls with `Runtime did not become render-ready`. The script detects it: if the user is already in the group, it goes through `sg`; if not, it prints `sudo usermod -aG render $USER`. That command needs the user: show it, do not run it.
- **Windows:** the local render works in native PowerShell and in WSL 2. If the summary says `software gpu` in WSL, that is expected on some machines; native PowerShell may reach the GPU.
- `--check` reports the state without rendering.
- `--gpu` also encodes on the GPU (NVENC, VideoToolbox, VAAPI, QSV). It is off by default because CPU encoding gives better quality per MB; the bottleneck is usually the capture, not the encode.
- WebGL/three.js scenes gain the most. Plain HTML/CSS gains little.

## Colab

```bash
uv run scripts/render_video.py --check --on colab     # CLI, login and key; creates no session
uv run scripts/render_video.py projects/<slug>/video -o creatives/reels/<slug>-<preset>.mp4 --on colab > projects/<slug>/out/render.log 2>&1; grep -E ' gpu · |^Colab|^WARNING|[Ff]ailed' projects/<slug>/out/render.log | cut -c1-300
```

The script packs the folder, creates the session (T4; `--colab-gpu L4` for another), renders, downloads the MP4 and stops the session even when something fails or is interrupted. Run it in the background when your agent limits command time. Afterwards run the same QA as always.

The project folder must be self-contained: final `mix.wav`, fonts and images inside it. `.env*`, keys, `node_modules`, `.git` and earlier renders are never sent. API keys and voice generation stay on the user's machine.

**What to expect** (measured on 2026-12-28 against a laptop with an i5-8265U and integrated GPU): a 3 min 31 s video at 1080p took 13 min 36 s on the T4, 16 min with upload, install and download; the laptop took 13 min 43 s on a video of the same kind. The capture runs on the runtime's 2 vCPUs, so Colab is **not** faster than an ordinary laptop: it takes the heat and the load off it. Do not promise speed.

### Setup, once, by the user in a terminal

0. Windows: do every step inside **WSL 2**, with the repository cloned there; Google's CLI does not support native Windows. The key and the login live in WSL, not in the Windows user folder. Expect to need `COLAB_AUTH=adc` (below), because WSL has no system keyring by default.
1. CLI (Linux, macOS or WSL 2): `uv tool install google-colab-cli`
2. Login: `colab sessions` prints a URL; approve and paste the code back.
3. Key only for Colab (Ed25519 is required): `ssh-keygen -t ed25519 -f ~/.ssh/colab_ed25519 -C colab-render`
4. Compute units: SSH into the runtime usually needs a paid plan or units. `colab usage` shows the balance. On the free tier remote control is restricted; do not work around it with tunnels.

If every command asks for a login again (common over SSH, where the system keyring is locked), use Google Cloud credentials instead and set `COLAB_AUTH=adc`:

```bash
gcloud auth application-default login --scopes=openid,https://www.googleapis.com/auth/cloud-platform,https://www.googleapis.com/auth/userinfo.email,https://www.googleapis.com/auth/colaboratory
```

The agent never does the login, and never reads or copies the credential file.

### When it fails

| Symptom | What to do |
|---|---|
| `colab is not logged in` | stop and ask the user to log in; do not retry in a loop |
| session or SSH refused | no units or no GPU available: `colab usage`, or one try with `--colab-gpu L4` |
| `NVIDIA's libEGL not found` | it renders on the CPU, slowly; stop if the video is long |
| different font in the MP4 | the font was not in the project folder |
| `could not confirm that session ... stopped` | run the `stop` command it printed: a forgotten session spends units |

After one failed retry, render on this machine and say so in the delivery.
