#!/bin/bash
# render2.sh <name> : cues+mix, render video in two parallel halves, concat with mix, encode -> renders/<n>-yt.mp4
set -e; N=$1; cd /root/work/$N
timeout 200 node tools/capture.mjs cues >/dev/null 2>&1; python3 tools/mix.py . ; cat data/levels.json; echo
D=$(python3 -c "import json;print(json.load(open('data/lines.json'))['duration'])")
M=$(python3 -c "print(round($D/2,2))")
timeout 3000 node tools/capture.mjs video renders/h1.mp4 0 $M >/dev/null 2>&1 &
P1=$!
timeout 3000 node tools/capture.mjs video renders/h2.mp4 $M 999 >/dev/null 2>&1 &
P2=$!
wait $P1; wait $P2
for f in h1 h2; do ffmpeg -y -v error -i renders/$f.mp4 -an -c:v libx264 -crf 16 -preset fast renders/${f}v.mp4; done
printf "file 'h1v.mp4'\nfile 'h2v.mp4'\n" > renders/l.txt
ffmpeg -y -v error -f concat -safe 0 -i renders/l.txt -i data/mix.wav -map 0:v -map 1:a -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 160k -shortest -movflags +faststart renders/$N-yt.mp4
ffprobe -v error -show_entries format=duration,size -of csv=p=0 renders/$N-yt.mp4
echo RENDER_DONE
