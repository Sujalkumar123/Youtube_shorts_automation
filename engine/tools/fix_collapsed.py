# Re-time any line whose words collapsed to ~0 s (Whisper miss) proportionally by characters over the exact line span.
# Usage: python3 tools/fix_collapsed.py <project>   (run after words.py + fix_words.py)
import json,sys
p=sys.argv[1]
w=json.load(open(p+'/data/words.json')); L=json.load(open(p+'/data/lines.json'))['lines']
for li in L:
  ws=[x for x in w if x['line']==li['i']]
  if not any(x['e']-x['s']<0.05 for x in ws): continue
  tot=sum(len(x['w'])+1 for x in ws); t=li['start']; span=li['end']-li['start']
  for x in ws:
    d=span*(len(x['w'])+1)/tot; x['s']=round(t,3); x['e']=round(t+d-0.03,3); t+=d
  print('retimed line',li['i'])
json.dump(w,open(p+'/data/words.json','w'),ensure_ascii=False)
print('bad left',sum(1 for x in w if x['e']-x['s']<0.05))
