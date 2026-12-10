#!/bin/sh
# Builds reel.mp4 from f/ (picture 0-15.3 s), the brand end card and the music bed.
# With vo.mp3 present (ElevenLabs, Maeve, eleven_v4; words in cues.json), the voice is laid on:
# lines up to "reach." from 0 s, "Your friends live everywhere. Meet somewhere." moved to 17.2 s so the
# slogan lands with the end card's slogan (1.9 s into the card). Bed about 16 dB under the voice.
# Single-pass loudnorm stops near -16 LUFS on this short clip, so a +2.4 dB gain and a limiter bring it to about -14.5 LUFS.
set -e
T=../../templates; [ -d ../endcard ] && T=..
ffmpeg -v error -y -framerate 30 -i f/%04d.png -i $T/endcard/luar-endcard-1080x1920.mp4 \
  -filter_complex "[0:v]format=yuv420p,setsar=1[a];[1:v]fps=30,format=yuv420p,setsar=1[b];[a][b]concat=n=2:v=1[v]" \
  -map "[v]" -c:v libx264 -crf 18 -preset medium -r 30 picture.mp4
BED=$T/audio/bed-warm-piano-96bpm.mp3
if [ -f vo.mp3 ]; then
  ffmpeg -v error -y -i vo.mp3 -i $BED -filter_complex \
   "[0:a]atrim=0:15.3,asetpts=N/SR/TB[v1];[0:a]atrim=15.32,asetpts=N/SR/TB,adelay=17400|17400[v2];[v1][v2]amix=inputs=2:normalize=0,apad=whole_dur=21.7[vo];\
    [1:a][1:a]concat=n=2:v=0:a=1,atrim=0:21.7,volume=-16dB,afade=t=out:st=20.2:d=1.5[bed];[vo][bed]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5,volume=2.4dB,alimiter=limit=0.84:level=false:attack=5:release=50[a]" \
   -map "[a]" -ar 48000 -c:a aac -b:a 192k audio.m4a
else
  ffmpeg -v error -y -i $BED -filter_complex "[0:a][0:a]concat=n=2:v=0:a=1,atrim=0:21.5,afade=t=out:st=20:d=1.5,loudnorm=I=-16:TP=-1.5[a]" \
   -map "[a]" -ar 48000 -c:a aac -b:a 192k audio.m4a
fi
ffmpeg -v error -y -i picture.mp4 -i audio.m4a -map 0:v -map 1:a -c:v copy -c:a copy -shortest -movflags +faststart reel.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 reel.mp4
