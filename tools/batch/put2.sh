#!/bin/bash
# put2.sh <proj> <spec>: put.py + extend cast import + duplicate-function check + check
set -e; P=$1; S=$2
python3 /root/work/bin/put.py $P $S
cd /root/work/$P
sed -i "s/cow, vessel, cuppedHands, vajra } from '.\/cast.js';/cow, vessel, cuppedHands, vajra, horse, naga, lotus, naav, sudarshan, matsya, garuda } from '.\/cast.js';/" src/shots.js
D=$(grep -o "^function [a-zA-Z0-9_]*" src/shots.js | sort | uniq -d | tr '\n' ' ')
[ -n "$D" ] && echo "DUPLICATE: $D"
timeout 300 node tools/capture.mjs check 2>&1 | grep -v "^ *at " | tail -1
