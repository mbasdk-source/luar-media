#!/bin/sh
# Version B (19 Dec): builds reel_b.mp4 (about 14.7 s) from f_b/ (picture 0-10.2 s, hook screen first), the brand end card and the bed.
# vo_b.mp3 = ElevenLabs take (Maeve, eleven_v4, generation uzgzDexMj1ufsJbe9oko) with the pauses between lines tightened
# to 0.2 s and sped to 1.12x (see README). "Join the waitlist." (from 10.24 s in vo_b.mp3) is moved to 12.9 s so it lands
# on the card's "Join the waitlist · luarapp.com" line (2.7 s into the card). Bed about 16 dB under.
set -e
T=../../templates; [ -d ../endcard ] && T=..
ffmpeg -v error -y -framerate 30 -i f_b/%04d.png -i $T/endcard/luar-endcard-1080x1920.mp4 \
  -filter_complex "[0:v]format=yuv420p,setsar=1[a];[1:v]fps=30,trim=0:4.5,setpts=PTS-STARTPTS,format=yuv420p,setsar=1[b];[a][b]concat=n=2:v=1[v]" \
  -map "[v]" -c:v libx264 -crf 18 -preset medium -r 30 picture_b.mp4
BED=$T/audio/bed-warm-piano-96bpm.mp3
ffmpeg -v error -y -i vo_b.mp3 -i $BED -filter_complex \
 "[0:a]atrim=0:10.2,asetpts=N/SR/TB,afade=t=out:st=10.15:d=0.05[v1];[0:a]atrim=10.24,asetpts=N/SR/TB,adelay=12900|12900[v2];[v1][v2]amix=inputs=2:normalize=0,apad=whole_dur=14.7[vo];\
  [1:a]atrim=0:14.7,volume=-16dB,afade=t=out:st=13.45:d=1.25[bed];[vo][bed]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5,volume=2.4dB,alimiter=limit=0.84:level=false:attack=5:release=50[a]" \
 -map "[a]" -ar 48000 -c:a aac -b:a 192k audio_b.m4a
ffmpeg -v error -y -i picture_b.mp4 -i audio_b.m4a -map 0:v -map 1:a -c:v copy -c:a copy -shortest -movflags +faststart reel_b.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 reel_b.mp4
