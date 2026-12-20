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
P="$ROOT/.voices/pt-br"   # voz portuguesa só para as versões de REVISÃO (scripts/tts_pt.py)
if [ ! -f "$P/pt-br-edresson-low.onnx" ]; then
  mkdir -p "$P" && cd "$P"
  curl -sSL -m 180 -o v.tar.gz https://github.com/rhasspy/piper/releases/download/v0.0.2/voice-pt-br-edresson-low.tar.gz
  tar xzf v.tar.gz && rm v.tar.gz
fi
echo "ok: remotion + piper + vozes em $V e $P"
