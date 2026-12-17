#!/usr/bin/env bash
# Daniel · @danielg_49
# Descarga el modelo de Kokoro (unos 340 MB) a ~/.cache/kokoro y comprueba el sha256.
set -e
DIR="${KOKORO_DIR:-$HOME/.cache/kokoro}"
BASE="https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0"
mkdir -p "$DIR"
bajar() {  # fichero sha256
  if [ -f "$DIR/$1" ] && echo "$2  $DIR/$1" | (sha256sum -c - 2>/dev/null || shasum -a 256 -c - 2>/dev/null) >/dev/null; then
    echo "  $1 ya está y es correcto."; return
  fi
  echo "  Descargando $1…"
  curl -L --fail -o "$DIR/$1" "$BASE/$1"
  echo "$2  $DIR/$1" | (sha256sum -c - 2>/dev/null || shasum -a 256 -c -) >/dev/null && echo "  $1 correcto." \
    || { echo "  El sha256 de $1 no coincide, bórralo y repite."; exit 1; }
}
bajar kokoro-v1.0.onnx 7d5df8ecf7d4b1878015a32686053fd0eebe2bc377234608764cc0ef3636a6c5
bajar voices-v1.0.bin bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d
echo "Modelo listo en $DIR"
