#!/usr/bin/env bash
# EP=duel ./planche.sh auto | t1,t2,... -> out/planche.jpg
cd "$(dirname "$0")"; rm -rf ../out/ap; EP=${EP:-duel} node rendu.js planche "$1" ../out/ap && ffmpeg -v error -y -framerate 1 -i ../out/ap/%04d.jpg -vf "scale=${3:-240}:-1,tile=${2:-9x5}" -frames:v 1 ../out/planche.jpg
