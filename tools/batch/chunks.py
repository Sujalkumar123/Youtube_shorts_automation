#!/usr/bin/env python3
"""chunks.py <proj>: print every caption chunk with its on-screen start time (same placement as captions.js)."""
import json, sys
p = sys.argv[1]; S = json.load(open(f'/root/work/{p}/script.json')); W = json.load(open(f'/root/work/{p}/data/words.json'))
out = []
for i, ln in enumerate(S['lines']):
    ch = [c.strip() for c in ln['caps'].split('|') if c.strip()]; ws = [w for w in W if w['line'] == i]
    cnt = [len(c.split()) for c in ch]; N = sum(cnt); acc = 0; frm = 0
    for j, c in enumerate(ch):
        idx = 0 if j == 0 else max(frm + 1, min(len(ws) - 1, round(acc * len(ws) / N)))
        idx = min(idx, len(ws) - 1); acc += cnt[j]; frm = idx; out.append(f"{max(0, ws[idx]['s'] - 0.05):.2f} {i} {c}")
print(' | '.join(out))
