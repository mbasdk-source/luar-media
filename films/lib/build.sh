#!/usr/bin/env bash
# films/lib/build.sh <film> [tt|ig]: frames -> sfx -> mix (~-14 LUFS) -> <film>/<film>-<app>.mp4 + cover.jpg. Run from films/.
set -euo pipefail; F=$1; export APP=${2:-tt}; O=$F/$F-$APP; case $F in
 departures) T=12; EX="volume='if(lt(t,3.2),0.45,if(lt(t,3.9),0.45+0.55*(t-3.2)/0.7,1))':eval=frame,"; MS=0; MV=-3; VO="[3:a]atrim=0:2.5,asetpts=PTS-STARTPTS,highpass=f=280,lowpass=f=5200,aecho=0.8:0.5:60:0.22,adelay=500:all=1[v1];[3:a]atrim=2.6,asetpts=PTS-STARTPTS,aecho=0.8:0.4:60:0.15,adelay=3550:all=1[v2];[v1][v2]amix=2:normalize=0:duration=longest,aresample=48000,volume=3dB,apad[v];";;
 countdown) T=11.5;;
 belt) T=10; MS=0; MV=-7; VO="[3:a]aresample=48000,highpass=f=80,volume=6dB,apad[v];";;
 stickers) T=10.9; MS=0; MV=-8; VO="[3:a]aresample=48000,highpass=f=80,volume=8dB,apad[v];";;
 snowglobe) T=9.6; G=-1.3; MS=0; MV=-10; VO="[3:a]aresample=48000,highpass=f=80,volume=7dB,apad[v];";;
 plates) T=10.8; G=-0.7; MS=0; MV=-9; VO="[3:a]aresample=48000,highpass=f=80,volume=7dB,apad[v];";;
 foosball) T=10.7; MS=0; MV=-8; VO="[3:a]aresample=48000,highpass=f=80,volume=7dB,apad[v];";;
 pizza) T=10.2; G=-0.9; MS=0; MV=-8; VO="[3:a]aresample=48000,highpass=f=80,volume=9dB,apad[v];";;
 fridge) T=9; MS=0; MV=-9; VO="[3:a]aresample=48000,highpass=f=80,volume=7dB,apad[v];";;
 pause) T=10.24; MS=0; MV=-6; VO="";; receipt) T=11.2; EX="atempo=0.88,"; MS=0; MV=-2; VO="";; boss) T=12; MS=0; MV=-5; VO="";; esac
[ -n "${REUSE:-}" ] || { rm -rf /tmp/f/$F-$APP; node lib/render.js $F all /tmp/f/$F-$APP; }; ENC=(-c:v libx264 -profile:v high -pix_fmt yuv420p -crf 17 -preset medium -c:a aac -b:a 256k -t $T -movflags +faststart)
if [ $F = countdown ]; then # no voice and no synth effects: the track plus recorded-style fireworks, one fixed gain so nothing pumps
 ffmpeg -y -v error -framerate 30 -i /tmp/f/$F-$APP/%04d.jpg -i $F/music.mp3 -i $F/fireworks.mp3 -filter_complex "[1:a]aresample=48000,volume='if(lt(t,5.97),2,1)':eval=frame,afade=t=out:st=10.9:d=0.6,apad[m];[2:a]aresample=48000,aformat=channel_layouts=stereo,volume=-7dB,asplit[x][y];[x]adelay=7450:all=1[b1];[y]volume=-4dB,adelay=9000:all=1[b2];[m][b1][b2]amix=3:normalize=0,atrim=0:$T,volume=-1.5dB,alimiter=limit=0.7:level=false:attack=3:release=80,aresample=48000[a]" -map 0:v -map "[a]" "${ENC[@]}" $O.mp4
 cp /tmp/f/$F-$APP/0036.jpg $F/cover.jpg; ffmpeg -hide_banner -i $O.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2; exit; fi
python3 lib/sfx.py $F
IN=(-framerate 30 -i /tmp/f/$F-$APP/%04d.jpg -i $F/music.mp3 -i $F/sfx.wav); FC="${VO}[1:a]atrim=start=$MS,asetpts=PTS-STARTPTS,aresample=48000,volume=${MV}dB,${EX:-}afade=t=out:st=$(python3 -c "print($T-.35)"):d=0.35,apad[m0];[2:a]aformat=channel_layouts=stereo,apad[s];"
if [ -n "$VO" ]; then IN+=(-i $F/vo-raw.mp3); FC+="[v]aformat=channel_layouts=stereo,asplit[va][vb];[m0][va]sidechaincompress=threshold=0.03:ratio=5:attack=20:release=300[m];[m][s][vb]amix=3:normalize=0"; else FC+="[m0][s]amix=2:normalize=0"; fi
ffmpeg -y -v error "${IN[@]}" -filter_complex "$FC,atrim=0:$T,loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.89,volume=${G:-0}dB,aresample=48000[a]" -map 0:v -map "[a]" "${ENC[@]}" $O.mp4
cp /tmp/f/$F-$APP/0036.jpg $F/cover.jpg; ffmpeg -hide_banner -i $O.mp4 -af ebur128 -f null - 2>&1 | grep -E "Duration|I:|Video:" | tail -3
