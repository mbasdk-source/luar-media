#!/usr/bin/env bash
# Erasmus Christmas chat TikTok: frames + nostalgic music (from 1.7 s) + notification chime + a pop per message, ~-14 LUFS.
set -euo pipefail
F=$1; OUT=$2; D=14; POPS="2.0 2.75 3.5 4.25 5.0 5.75 6.45 7.15 8.35 9.6"
ffmpeg -v error -y -f lavfi -t 0.12 -i "aevalsrc=0.5*sin(2*PI*(900+2500*t)*t)*exp(-t*40):s=48000" /tmp/pop.wav
ffmpeg -v error -y -f lavfi -t 0.45 -i "aevalsrc=0.35*sin(2*PI*1318*t)*exp(-t*6):s=48000" /tmp/c1.wav
ffmpeg -v error -y -f lavfi -t 0.7 -i "aevalsrc=0.35*sin(2*PI*1760*t)*exp(-t*5):s=48000" /tmp/c2.wav
n=$(echo $POPS | wc -w); sp=""; for i in $(seq 0 $((n-1))); do sp="$sp[s$i]"; done
fc="[1:a]atrim=start=1.7,asetpts=PTS-STARTPTS,aresample=48000,volume=-4dB,afade=t=out:st=13.6:d=0.4,apad,atrim=0:$D[m];[2:a]adelay=40|40,apad,atrim=0:$D[c1];[3:a]adelay=190|190,apad,atrim=0:$D[c2];[4:a]asplit=$n$sp;"
mix="[m][c1][c2]"; i=0
for p in $POPS; do ms=$(python3 -c "print(int($p*1000))"); fc="$fc[s$i]adelay=$ms|$ms,volume=-6dB,apad,atrim=0:$D[p$i];"; mix="$mix[p$i]"; i=$((i+1)); done
fc="$fc${mix}amix=inputs=$((n+3)):normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.89,aresample=48000[a]"
ffmpeg -y -v error -framerate 30 -i "$F/%04d.jpg" -i music.mp3 -i /tmp/c1.wav -i /tmp/c2.wav -i /tmp/pop.wav -filter_complex "$fc" -map 0:v -map "[a]" -c:v libx264 -pix_fmt yuv420p -crf 18 -preset medium -c:a aac -b:a 192k -t $D -movflags +faststart "$OUT"
