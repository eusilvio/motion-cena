#!/usr/bin/env bash
# Runs INSIDE the Google Colab runtime; render_video.py --on colab uploads and calls it.
# Input: /content/job.tgz (the project) and /content/job.args (HyperFrames package, then one
# `hyperframes` argument per line). Output: the file named by -o in job.args.
set -euo pipefail

if [ "${1:-}" = "--help" ]; then
  sed -n '2,4p' "$0"
  exit 0
fi

cd /content
mapfile -t ARGS <job.args
HF="${ARGS[0]}"
ARGS=("${ARGS[@]:1}")
rm -rf job && mkdir job
tar -xzf job.tgz -C job
cd job

echo "== GPU =="
nvidia-smi --query-gpu=name,memory.total --format=csv,noheader || {
  echo "No GPU in this runtime: try again later or another --colab-gpu." >&2
  exit 1
}
echo "vCPUs: $(nproc)"

echo "== Node 22+ =="
major="$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null || echo 0)"
if [ "$major" -lt 22 ]; then
  curl -fsSL https://nodejs.org/dist/v22.14.0/node-v22.14.0-linux-x64.tar.xz -o /tmp/node.tar.xz
  mkdir -p /opt/node22
  tar -xJf /tmp/node.tar.xz -C /opt/node22 --strip-components=1
  export PATH="/opt/node22/bin:$PATH"
fi
node -v

echo "== Chrome libraries and FFmpeg =="
# The runtime lacks these libraries, and chrome-headless-shell does not open without them.
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
alsa=libasound2 # renamed in Ubuntu 24.04
if apt-cache show libasound2t64 >/dev/null 2>&1; then alsa=libasound2t64; fi
if ! command -v ffmpeg >/dev/null; then apt-get install -y -qq ffmpeg >/dev/null; fi
apt-get install -y -qq libnss3 libnspr4 libatk1.0-0 libatk-bridge2.0-0 libcups2 libdrm2 \
  libxkbcommon0 libatspi2.0-0 libxcomposite1 libxdamage1 libxfixes3 libxrandr2 libgbm1 \
  libpango-1.0-0 libcairo2 "$alsa" >/dev/null

echo "== NVIDIA driver for Chrome =="
# Colab ships NVIDIA's libEGL but registers only Mesa: without this file Chrome draws on the CPU
# (2.4 frames/s instead of about 6 on a T4).
if [ -e /usr/lib64-nvidia/libEGL_nvidia.so.0 ]; then
  mkdir -p /usr/share/glvnd/egl_vendor.d
  echo '{"file_format_version":"1.0.0","ICD":{"library_path":"libEGL_nvidia.so.0"}}' \
    >/usr/share/glvnd/egl_vendor.d/10_nvidia.json
  export LD_LIBRARY_PATH="/usr/lib64-nvidia${LD_LIBRARY_PATH:+:$LD_LIBRARY_PATH}"
  case " ${ARGS[*]} " in
    *browser-gpu*) ;;
    *) ARGS+=(--browser-gpu) ;;
  esac
else
  echo "WARNING: NVIDIA's libEGL not found; Chrome will probably draw on the CPU."
fi

if [ -f package-lock.json ]; then
  npm ci --no-audit --no-fund
elif [ -f pnpm-lock.yaml ]; then
  corepack enable
  corepack pnpm install --frozen-lockfile
elif [ -f package.json ]; then
  npm install --no-audit --no-fund
fi

echo "== Render: $HF =="
npx --yes "$HF" "${ARGS[@]}" </dev/null
