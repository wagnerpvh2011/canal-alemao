#!/usr/bin/env bash
# Daniel · @danielg_49
# Dice qué te falta instalar para renderizar dramas en recortes.
falta=0
ok()  { echo "  [ok]    $1"; }
mal() { echo "  [falta] $1"; falta=1; }
op()  { echo "  [opcional] $1"; }

echo "Comprobando la skill drama-recortes…"
command -v python3 >/dev/null && ok "python3 $(python3 -V 2>&1 | cut -d' ' -f2)" || mal "python3"
command -v ffmpeg  >/dev/null && ok "ffmpeg" || mal "ffmpeg (Mac: brew install ffmpeg · Linux: sudo apt install ffmpeg)"
python3 -c "import cairo" 2>/dev/null && ok "pycairo" || mal "pycairo (Mac: brew install cairo pkg-config && pip3 install pycairo · Linux: sudo apt install python3-cairo)"
python3 -c "import numpy" 2>/dev/null && ok "numpy" || mal "numpy (pip install numpy)"
python3 -c "import PIL" 2>/dev/null && ok "Pillow" || mal "Pillow (pip install pillow)"
PYK=""
for p in python3 "${RC_KOKORO_PYTHON:-python3}"; do
  if command -v "$p" >/dev/null 2>&1 && "$p" -c "import kokoro_onnx, soundfile" 2>/dev/null; then PYK=$p; break; fi
done
[ -n "$PYK" ] && ok "kokoro-onnx y soundfile (con $PYK)" || mal "kokoro-onnx y soundfile (pip install kokoro-onnx soundfile; si ya los tienes en otro Python, define RC_KOKORO_PYTHON)"
MOD=""
for d in "$KOKORO_DIR" "$(dirname "$0")/../modelos" "$HOME/.cache/kokoro"; do
  if [ -n "$d" ] && [ -f "$d/kokoro-v1.0.onnx" ] && [ -f "$d/voices-v1.0.bin" ]; then MOD="$d"; break; fi
done
[ -n "$MOD" ] && ok "modelo de Kokoro en $MOD" || mal "modelo de Kokoro: ejecuta  bash $(dirname "$0")/descargar_kokoro.sh"
python3 -c "import edge_tts" 2>/dev/null && ok "edge-tts (opcional, --motor edge)" || op "edge-tts no está; solo hace falta con --motor edge"
python3 -c "import faster_whisper" 2>/dev/null && ok "faster-whisper" || op "faster-whisper no está; solo hace falta si traes tu propia voz y quieres subtítulos más finos (pip install faster-whisper)"
command -v piper >/dev/null && ok "piper (voz sin internet)" || op "piper no está; es la alternativa offline a edge-tts"
echo "  Núcleos de CPU: $(nproc 2>/dev/null || sysctl -n hw.ncpu 2>/dev/null)"
if [ $falta -eq 0 ]; then echo "Todo lo necesario está instalado."; else echo "Instala lo que sale como [falta] y vuelve a ejecutar este script."; fi
exit $falta
