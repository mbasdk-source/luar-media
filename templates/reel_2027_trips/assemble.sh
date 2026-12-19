#!/bin/sh
# Builds reel.mp4 (14.75 s, under the 15 s rule) from f/ (picture 0-10.25 s), the brand end card and the music bed.
# The end card plays from its start (1 s blank tile hold and the flip kept) and is cut at 4.5 s, 1.8 s after
# "Join the waitlist · luarapp.com" appears; only its static tail hold is shortened.
# vo.mp3 = ElevenLabs take (Maeve, eleven_v4, generation Slb2EjcaXV7VT4Tj9PJY) sped to 1.1x (atempo).
# Lines up to "Launching early 2027." play from 0 s; "Join the waitlist." (from 10.24 s in vo.mp3) is moved
# to 12.95 s so it lands on the card's "Join the waitlist · luarapp.com" line (2.7 s into the card). Bed about 16 dB under.
set -e
T=../../templates; [ -d ../endcard ] && T=..
ffmpeg -v error -y -framerate 30 -i f/%04d.png -i $T/endcard/luar-endcard-1080x1920.mp4 \
  -filter_complex "[0:v]format=yuv420p,setsar=1[a];[1:v]fps=30,trim=0:4.5,setpts=PTS-STARTPTS,format=yuv420p,setsar=1[b];[a][b]concat=n=2:v=1[v]" \
  -map "[v]" -c:v libx264 -crf 18 -preset medium -r 30 picture.mp4
BED=$T/audio/bed-warm-piano-96bpm.mp3
ffmpeg -v error -y -i vo.mp3 -i $BED -filter_complex \
 "[0:a]atrim=0:10.23,asetpts=N/SR/TB,afade=t=out:st=10.18:d=0.05[v1];[0:a]atrim=10.24,asetpts=N/SR/TB,adelay=12950|12950[v2];[v1][v2]amix=inputs=2:normalize=0,apad=whole_dur=14.75[vo];\
  [1:a]atrim=0:14.75,volume=-16dB,afade=t=out:st=13.5:d=1.25[bed];[vo][bed]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5,volume=2.4dB,alimiter=limit=0.84:level=false:attack=5:release=50[a]" \
 -map "[a]" -ar 48000 -c:a aac -b:a 192k audio.m4a
ffmpeg -v error -y -i picture.mp4 -i audio.m4a -map 0:v -map 1:a -c:v copy -c:a copy -shortest -movflags +faststart reel.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 reel.mp4
