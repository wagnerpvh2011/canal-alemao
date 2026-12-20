#!/usr/bin/env bash
# Mixa e junta uma parte. Uso: scripts/mix.sh videos/dassler/p2 88.3 remotion/out/dassler_p2_mudo.mp4 videos/dassler/dassler_parte2.mp4
# VOICE=../tts/voice_pt.wav MIXOUT=mix_pt.wav → versão de revisão em português.
# Antes: na pasta music rodar o score (python3 scoreN.py) que gera music.wav e sfx.wav.
set -e
P="$1"; TOTAL="$2"; VIDEO="$3"; OUT="$4"
cd "$P/music"
python3 - <<'PY'
from lib import *
import scipy.io.wavfile as w
import os
sr, v = w.read(os.environ.get('VOICE', '../tts/voice_timed.wav')); v = v.astype(float) / 32768
if v.ndim > 1: v = v.mean(1)
if sr != SR:
    from scipy.signal import resample_poly; v = resample_poly(v, SR, sr)
vs = np.zeros((int(SR * (TOTAL + 3)), 2)); n = min(len(v), len(vs)); vs[:n, 0] = v[:n]; vs[:n, 1] = v[:n]
write('voice_room.wav', reverb(vs, 0.5, 0.08, 3))
PY
ffmpeg -v error -y -i voice_room.wav -i music.wav -i sfx.wav -filter_complex "[0:a]highpass=f=80,acompressor=threshold=-18dB:ratio=3:attack=5:release=80,volume=2,asplit=2[v][vk];[1:a]volume=${MUSVOL:-0.22}[m];[m][vk]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=300[md];[2:a]volume=0.5[s];[v][md][s]amix=inputs=3:normalize=0:duration=first,atrim=0:$TOTAL,loudnorm=I=-14:TP=-1.5:LRA=7" -ar 48000 -ac 2 ${MIXOUT:-mix.wav}
cd - >/dev/null
ffmpeg -v error -y -i "$VIDEO" -i "$P/music/${MIXOUT:-mix.wav}" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "$OUT"
echo "ok: $OUT"
