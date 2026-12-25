#!/usr/bin/env bash
# films/lib/handle.sh <in.mp4> <out.mp4> <logo-beat-start> <end-line-start>: adds "@luarapp" beside the corner logo
# from the first frame and a follow line on the logo beat. Sound is copied untouched. Run from films/.
set -euo pipefail; L=$(mktemp -d); node lib/handle.js "$L"
ffmpeg -y -v error -i "$1" -i "$L/top.png" -i "$L/end.png" -filter_complex "[0:v][1:v]overlay=enable='lt(t,$3)'[a];[a][2:v]overlay=enable='gte(t,$4)',format=yuv420p[v]" -map "[v]" -map 0:a -c:v libx264 -profile:v high -crf 16 -preset medium -c:a copy -movflags +faststart "$2"
