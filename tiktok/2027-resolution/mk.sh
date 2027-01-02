set -e
# vertical frame: blurred fill behind a 1000x1080 crop scaled to 1080 wide
V(){ ffmpeg -v error -y -ss $2 -t $3 -i $1.mp4 -filter_complex "[0:v]split[a][b];[a]scale=-2:1920,crop=1080:1920,boxblur=30:2,eq=brightness=-0.12[bg];[b]crop=1000:1080:$4:0,scale=1080:1166[fg];[bg][fg]overlay=0:377,fps=30,format=yuv420p[v]" -map "[v]" -map 0:a -c:v libx264 -crf 18 -preset veryfast -c:a aac -ar 48000 -ac 2 $5.mp4; }
#V nye 0.3 3.4 380 s1
#V trip 0.6 5.4 470 s2
ffmpeg -v error -y -i s1.mp4 -i s2.mp4 -i t1.png -i t2.png -i t3.png -filter_complex "[0:v][0:a][1:v][1:a]concat=n=2:v=1:a=1[v][a];[v][2:v]overlay=0:70:enable='lt(t,3.4)'[v1];[v1][3:v]overlay=0:70:enable='between(t,3.4,7.2)'[v2];[v2][4:v]overlay=0:70:enable='gte(t,7.2)'[v3];[a]loudnorm=I=-14:TP=-1.5,afade=t=out:st=8.4:d=0.4[a2]" -map "[v3]" -map "[a2]" -c:v libx264 -crf 19 -preset medium -c:a aac -b:a 192k -movflags +faststart first.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 first.mp4
