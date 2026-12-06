#!/bin/bash
# ship.sh <name> <thumbT> <series> <ep> <line1> <line2> [cy]
set -e; N=$1; cd /root/work/$N
timeout 200 node tools/capture.mjs cues >/dev/null 2>&1; python3 tools/mix.py . >/dev/null 2>&1
timeout 1500 node tools/capture.mjs video renders/$N-raw.mp4 >/dev/null 2>&1
ffmpeg -y -loglevel error -i renders/$N-raw.mp4 -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 160k -movflags +faststart renders/$N-yt.mp4
echo "dur/size: $(ffprobe -v error -show_entries format=duration,size -of csv=p=0 renders/$N-yt.mp4)"
rm -rf review/thumb; QS='&nocap=1' timeout 200 node tools/capture.mjs frames review/thumb "$2" >/dev/null 2>&1
IMG=$(ls review/thumb/*.jpg | head -1)
python3 - "$IMG" "$3" "$4" "$5" "$6" "${7:-1080}" <<'PY'
import re,json,sys
img,ser,ep,l1,l2,cy=sys.argv[1:]
s=open('thumb2.html').read()
cfg={"img":img,"series":ser,"ep":ep,"zoom":1.0,"cy":int(cy),"y":1470,"lines":[[l1,108,"#FFFFFF"],["",45,"#FFFFFF"],[l2,165,"#FFE14D"]]}
s=re.sub(r'const CFG=\{.*?\};','const CFG='+json.dumps(cfg,ensure_ascii=False)+';',s,count=1); open('thumb2.html','w').write(s)
PY
NODE_PATH=$(npm root -g) node tools/thumb_shot.cjs $PWD/thumb2.html $PWD/renders/$N-thumb.jpg >/dev/null
python3 -c "from PIL import Image;Image.open('renders/$N-thumb.jpg').resize((360,640)).save('review/tc.jpg')"
echo THUMB_OK
