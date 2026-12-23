#!/usr/bin/env bash
# Fabrique un épisode : ./fabriquer.sh ep02 [--garder-voix]
set -euo pipefail; cd "$(dirname "$0")/src"; export EP=${1:?episode, ex. ep02}; O=../out/$EP; mkdir -p "$O"; F=$O/images; rm -rf "$F"
PY=../.venv/bin/python
[ "${2:-}" = --garder-voix ] || $PY narration.py "$EP"
$PY "episodes/$EP/son.py"
N=$($PY -c "import json;print(int(json.load(open('episodes/$EP/timeline.json'))[-1]['end']*30))"); P=()
for k in 0 1 2 3; do S=1 node rendu.js film $((N*k/4)) $((N*(k+1)/4)) "$F" & P+=($!); done; for p in "${P[@]}"; do wait "$p"; done
ffmpeg -v error -y -framerate 30 -i "$F/%05d.jpg" -i "$O/mix.wav" -af "loudnorm=I=-14:TP=-1.2:LRA=9,aresample=44100" -c:v libx264 -preset fast -crf 19 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -vf "scale=out_color_matrix=bt709:out_range=tv" -c:a aac -b:a 192k -shortest -movflags +faststart "$O/video.mp4"
rm -rf "$F"; echo "Terminé : out/$EP/video.mp4"
