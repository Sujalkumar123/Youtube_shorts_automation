#!/usr/bin/env python3
"""docscript.py <proj> <spec.json>: write script.json in 'doc' style (Deva Loka format) and check caption word counts."""
import json, os, re, subprocess, sys
proj, spec = sys.argv[1], sys.argv[2]
subprocess.run(['python3', '/root/work/bin/script.py', proj, spec], check=True)
p = f'/root/work/{proj}/script.json'; d = json.load(open(p))
d.update(style='doc', loop=False, outro=float(os.environ.get('OUTRO', 0.6)), music='devotional', music_db=-17)
bad = 0
for i, l in enumerate(d['lines']):
    l['speed'] = float(os.environ.get('SPEED', 1.0)); l['gap'] = float(os.environ.get('GAP', 0.18))
    hw = [w for w in l['text'].split() if re.search(r'[ऀ-ॿ0-9A-Za-z]', w)]
    cw = [w for w in l['caps'].replace('|', ' ').split() if w.strip()]
    if len(hw) != len(cw): bad += 1; print(f'  ! line {i}: {len(hw)} hindi words vs {len(cw)} caption words')
json.dump(d, open(p, 'w'), ensure_ascii=False, indent=1)
print('doc script ok' if not bad else f'{bad} caption mismatches')
