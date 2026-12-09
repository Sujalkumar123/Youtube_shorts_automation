#!/usr/bin/env python3
"""capcheck.py <proj>: simulate caption placement; list chunks shown < 0.4 s (flashes)."""
import json, sys
p = sys.argv[1]; S = json.load(open(f'/root/work/{p}/script.json')); W = json.load(open(f'/root/work/{p}/data/words.json'))
caps = []
for i, ln in enumerate(S['lines']):
    ch = [c.strip() for c in ln['caps'].split('|') if c.strip()]; ws = [w for w in W if w['line'] == i]
    cnt = [len(c.split()) for c in ch]; N = sum(cnt); acc = 0; frm = 0
    for j, c in enumerate(ch):
        idx = 0 if j == 0 else max(frm + 1, min(len(ws) - 1, round(acc * len(ws) / N)))
        idx = min(idx, len(ws) - 1); acc += cnt[j]; frm = idx; caps.append((ws[idx]['s'] - 0.05, c, i))
bad = [(round(caps[k + 1][0] - s, 2), round(s, 2), c) for k, (s, c, i) in enumerate(caps[:-1]) if caps[k + 1][0] - s < 0.4]
print(f'{p}: {len(bad)} flashes', bad[:8])
