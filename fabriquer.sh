#!/usr/bin/env bash
# Fabrique une vidéo : voix -> musique et bruitages -> images -> mp4
#   ./fabriquer.sh        épisode 1 « L'ascenseur à secrets » -> out/video.mp4
#   ./fabriquer.sh duel       « Duel de danse » -> out/duel.mp4
#   ./fabriquer.sh pantalon   « Le pantalon »   -> out/pantalon.mp4
set -euo pipefail; cd "$(dirname "$0")/src"; mkdir -p ../out; export EP="${1:-}"; PY=../.venv/bin/python
if [ -n "$EP" ]; then D="$EP/"; F="../out/images_$EP"; MIX="../out/mix_$EP.wav"; OUT="../out/$EP.mp4"; else D=""; F=../out/images; MIX=../out/mix.wav; OUT=../out/video.mp4; fi
rm -rf "$F"; if [ -n "$EP" ]; then $PY narration_ep.py "$EP"; else $PY narration.py; fi; $PY "${D}son.py"
N=$($PY -c "import json;t=json.load(open('${D}timeline.json'));t=t['plans'] if isinstance(t,dict) else t;print(int(t[-1]['end']*30))"); P=()
for k in 0 1 2 3; do S=1 node rendu.js film $((N*k/4)) $((N*(k+1)/4)) "$F" & P+=($!); done; for p in "${P[@]}"; do wait "$p"; done
ffmpeg -v error -y -framerate 30 -i "$F/%05d.jpg" -i "$MIX" -af "loudnorm=I=-14:TP=-1.2:LRA=9,aresample=44100" -c:v libx264 -preset fast -crf 19 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -vf "scale=out_color_matrix=bt709:out_range=tv" -c:a aac -b:a 192k -shortest -movflags +faststart "$OUT"
# version sans narration, pour poser sa propre voix par-dessus
if [ -n "$EP" ] && [ -f "../out/mix_${EP}_sans_voix.wav" ]; then ffmpeg -v error -y -i "$OUT" -i "../out/mix_${EP}_sans_voix.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "../out/${EP}_sans_voix.mp4"; fi
