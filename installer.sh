#!/usr/bin/env bash
# Installe les bibliothèques et télécharge les modèles de voix (non versionnés).
set -euo pipefail; cd "$(dirname "$0")"
(cd src && npm ci)
python3 -m venv .venv && .venv/bin/pip -q install sherpa-onnx soundfile numpy scipy phonemizer-fork espeakng-loader
B=https://github.com/k2-fsa/sherpa-onnx/releases/download; mkdir -p modeles out
for f in tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11 asr-models/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8 asr-models/sherpa-onnx-whisper-turbo; do
  n=$(basename "$f"); [ -d "modeles/d_$n" ] && continue
  curl -fL -o "modeles/$n.tar.bz2" "$B/$f.tar.bz2"; mkdir "modeles/d_$n"; tar xjf "modeles/$n.tar.bz2" -C "modeles/d_$n"; rm "modeles/$n.tar.bz2"
done
