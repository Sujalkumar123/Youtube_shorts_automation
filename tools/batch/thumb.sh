#!/bin/bash
N=$1; cd /root/work/$N
TT=$(python3 - <<PY
import re,subprocess
out=subprocess.run(['python3','/root/work/bin/chunks.py','$N'],capture_output=True,text=True).stdout
ts=[float(m.group(1)) for m in re.finditer(r'(\d+\.\d+) (\d+) ',out)]
print('%.2f'%max(0.25,min(0.6,ts[1]-0.3)))
PY
)
rm -rf review/thumb && QS='&nocap=1' timeout 300 node tools/capture.mjs frames review/thumb $TT >/dev/null 2>&1; cp review/thumb/*.jpg renders/$N-thumb.jpg && echo "$N thumb@$TT"
