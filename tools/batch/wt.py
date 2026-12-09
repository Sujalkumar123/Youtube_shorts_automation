#!/usr/bin/env python3
import json, sys
from itertools import groupby
w = json.load(open(f'/root/work/{sys.argv[1]}/data/words.json'))
for k, g in groupby(w, key=lambda x: x['line']): print(k, ' '.join(f"{x['w']}@{x['s']:.2f}" for x in g))
print('DUR', json.load(open(f'/root/work/{sys.argv[1]}/data/lines.json'))['duration'])
