#!/usr/bin/env bash
# assemble.sh <frames dir> <raw vo.mp3> <out.mp4>  run from this folder.
# Splits the raw take into its three phrases so the gift can open in the pause, adds bed.mp3 at -11 dB, a pop per gift tag and a thud when the lid flies.
set -euo pipefail
F=$1; RAW=$2; OUT=$3; D=9
T=$(mktemp -d)
ffmpeg -v error -y -i "$RAW" -filter_complex "[0:a]aresample=48000,asplit=3[a][b][c];[a]atrim=0.14:2.42,asetpts=PTS-STARTPTS,afade=t=out:st=2.24:d=0.04[a1];[b]atrim=2.58:3.86,asetpts=PTS-STARTPTS,adelay=2790:all=1[b1];[c]atrim=3.92:5.49,asetpts=PTS-STARTPTS,adelay=4490:all=1[c1];[a1][b1][c1]amix=inputs=3:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000" -c:a libmp3lame -b:a 192k vo.mp3
ffmpeg -v error -y -f lavfi -t 0.12 -i "aevalsrc=0.35*sin(2*PI*(700+2500*t)*t)*exp(-t*40):s=48000" "$T/pop.wav"
ffmpeg -v error -y -f lavfi -t 0.35 -i "aevalsrc=0.8*sin(2*PI*85*t)*exp(-t*14)+0.3*sin(2*PI*170*t)*exp(-t*25):s=48000" "$T/thud.wav"
ffmpeg -v error -y -framerate 30 -i "$F/%04d.jpg" -i vo.mp3 -i bed.mp3 -i "$T/pop.wav" -i "$T/thud.wav" -filter_complex "
[1:a]aresample=48000,apad,atrim=0:$D[v];[2:a]aresample=48000,atrim=0:$D,volume=-11dB,afade=t=out:st=8.7:d=0.3[m];
[3:a]asplit=4[p1][p2][p3][p4];[p1]adelay=450:all=1[q1];[p2]adelay=950:all=1[q2];[p3]adelay=1450:all=1[q3];[p4]adelay=1900:all=1[q4];[4:a]adelay=2720:all=1[th];
[v][m][q1][q2][q3][q4][th]amix=inputs=7:normalize=0:duration=first,volume=4.2dB,alimiter=limit=0.82:level=0,aresample=48000[a]" \
 -map 0:v -map "[a]" -c:v libx264 -pix_fmt yuv420p -crf 18 -preset medium -c:a aac -b:a 192k -ar 48000 -t $D -movflags +faststart "$OUT"
rm -r "$T"
