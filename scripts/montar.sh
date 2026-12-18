#!/usr/bin/env bash
# Junta as partes finais num vídeo só (vídeo copiado, áudio normalizado a -14 LUFS).
# Uso: scripts/montar.sh saida.mp4 parte1.mp4 parte2.mp4 ...
set -e
OUT="$1"; shift
L=$(mktemp); for f in "$@"; do echo "file '$(realpath "$f")'" >> "$L"; done
ffmpeg -v error -y -f concat -safe 0 -i "$L" -map 0:v -map 0:a -c:v copy \
  -af "loudnorm=I=-14:TP=-1.5:LRA=9" -ar 48000 -ac 2 -c:a aac -b:a 192k -movflags +faststart "$OUT"
rm -f "$L"; echo "ok: $OUT"
