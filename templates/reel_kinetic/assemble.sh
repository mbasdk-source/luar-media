#!/usr/bin/env bash
# Usage: assemble.sh <frames dir> <vo.mp3> <out.mp4> <end seconds> "<stamp1 at> <stamp2 at>"
# Music bed: audio/bed-upbeat-120bpm.mp3 at -11 dB (louder than the old piano bed: this style is upbeat),
# a soft synthesised thud 0.16 s after each stamp starts, loudnorm to about -14 LUFS.
set -euo pipefail
F=$1; VO=$2; OUT=$3; D=$4; read -r S1 S2 <<<"$5"; DIR=$(cd "$(dirname "$0")" && pwd)
[ -z "$S2" ] && S2=$S1; k1=$(python3 -c "print(int(($S1+0.16)*1000))"); k2=$(python3 -c "print(int(($S2+0.16)*1000))"); fo=$(python3 -c "print($D-0.35)")
ffmpeg -y -v error -framerate 30 -i "$F/%04d.jpg" -i "$VO" -i "$DIR/audio/bed-upbeat-120bpm.mp3" \
 -f lavfi -t 0.35 -i "aevalsrc=0.9*sin(2*PI*85*t)*exp(-t*14)+0.3*sin(2*PI*170*t)*exp(-t*25):s=48000" \
 -filter_complex "[1:a]aresample=48000,apad,atrim=0:$D[v];[2:a]aresample=48000,atrim=0:$D,volume=-11dB,afade=t=out:st=$fo:d=0.35[m];[3:a]asplit[t1][t2];[t1]adelay=$k1|$k1[a1];[t2]adelay=$k2|$k2[a2];[v][m][a1][a2]amix=inputs=4:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11,volume=2dB,alimiter=limit=0.89,aresample=48000[a]" \
 -map 0:v -map "[a]" -c:v libx264 -pix_fmt yuv420p -crf 18 -preset medium -c:a aac -b:a 192k -t "$D" -movflags +faststart "$OUT"
