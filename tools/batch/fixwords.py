#!/usr/bin/env python3
"""fixwords.py <proj> [--check]: Whisper sometimes clumps many words on one timestamp.
For every line with a clump (two consecutive words < 0.05 s apart), re-spread ALL its words
across the line's real start..end (from lines.json), weighted by word length + punctuation pauses."""
import json, re, sys
proj = sys.argv[1]; check = '--check' in sys.argv
wp = f'/root/work/{proj}/data/words.json'
W = json.load(open(wp)); L = json.load(open(f'/root/work/{proj}/data/lines.json'))['lines']
fixed = []
for li, ln in enumerate(L):
    ws = [w for w in W if w['line'] == li]
    if len(ws) < 2: continue
    bad = any(ws[k + 1]['s'] - ws[k]['s'] < 0.05 for k in range(len(ws) - 1)) or ws[0]['s'] - ln['start'] > 0.4 or ln['end'] - ws[-1]['s'] < 0.06
    if not bad: continue
    fixed.append(li)
    if check: continue
    t0, t1 = ln['start'], ln['end'] - 0.1
    wt = [len(re.sub(r'[^ऀ-ॿA-Za-z0-9]', '', w['w'])) + 1.5 for w in ws]
    pz = [2.5 if re.search(r'[,.?!]$', w['w']) else 0 for w in ws]
    tot = sum(wt) + sum(pz[:-1]); t = t0
    for w, a, p in zip(ws, wt, pz):
        d = (t1 - t0) * a / tot; w['s'] = round(t, 3); w['e'] = round(t + d, 3); t += d + (t1 - t0) * p / tot
if not check: json.dump(W, open(wp, 'w'), ensure_ascii=False, indent=1)
print(('clumped lines: ' if check else 'respread lines: ') + (str(fixed) if fixed else 'none'))
