#!/usr/bin/env bash
# Prepara um container novo: dependências do Remotion, Python e a voz alemã do Piper.
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
(cd "$ROOT/remotion" && npm ci --no-audit --no-fund)
pip install -q piper-tts numpy scipy pillow
V="$ROOT/.voices/de-thorsten-low"
if [ ! -f "$V/de-thorsten-low.onnx" ]; then
  mkdir -p "$V" && cd "$V"
  curl -sSL -m 120 -o v.tar.gz https://github.com/rhasspy/piper/releases/download/v0.0.2/voice-de-thorsten-low.tar.gz
  tar xzf v.tar.gz && rm v.tar.gz
fi
echo "ok: remotion + piper + voz em $V"
