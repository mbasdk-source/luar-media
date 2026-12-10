#!/bin/sh
# Builds reel.mp4 from f/ (picture 0-17.9 s), the brand end card and the music bed.
# vo.mp3 = ElevenLabs take (Maeve, eleven_v4, generation YMmtdCow0Zr55ZLyR4qX) sped to 1.1x (atempo).
# Lines up to "we're going." play from 0 s; "Your friends live everywhere. Meet somewhere." (from 18.0 s in vo.mp3)
# is moved to 19.8 s so it lands on the end card's slogan (1.9 s into the card). Bed about 16 dB under.
set -e
T=../../templates; [ -d ../endcard ] && T=..
ffmpeg -v error -y -framerate 30 -i f/%04d.png -i $T/endcard/luar-endcard-1080x1920.mp4 \
  -filter_complex "[0:v]format=yuv420p,setsar=1[a];[1:v]fps=30,format=yuv420p,setsar=1[b];[a][b]concat=n=2:v=1[v]" \
  -map "[v]" -c:v libx264 -crf 18 -preset medium -r 30 picture.mp4
BED=$T/audio/bed-warm-piano-96bpm.mp3
ffmpeg -v error -y -i vo.mp3 -i $BED -filter_complex \
 "[0:a]atrim=0:17.8,asetpts=N/SR/TB[v1];[0:a]atrim=18.0,asetpts=N/SR/TB,adelay=19800|19800[v2];[v1][v2]amix=inputs=2:normalize=0,apad=whole_dur=24.1[vo];\
  [1:a][1:a]concat=n=2:v=0:a=1,atrim=0:24.1,volume=-16dB,afade=t=out:st=22.6:d=1.5[bed];[vo][bed]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5,volume=2.4dB,alimiter=limit=0.84:level=false:attack=5:release=50[a]" \
 -map "[a]" -ar 48000 -c:a aac -b:a 192k audio.m4a
ffmpeg -v error -y -i picture.mp4 -i audio.m4a -map 0:v -map 1:a -c:v copy -c:a copy -shortest -movflags +faststart reel.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 reel.mp4
