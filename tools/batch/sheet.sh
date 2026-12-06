#!/bin/bash
cd /root/work/$1 && sed "s#from './#from '/root/work/$1/src/#" src/shots.js > /tmp/t_$1.mjs && node --check /tmp/t_$1.mjs && timeout 200 node tools/capture.mjs check 2>&1 | grep -E "ERROR|CHECK|Error" | head -5 && timeout 500 node tools/capture.mjs sheet review/all.jpg ${2:-1} 6 2>&1 | tail -1
