# usage: put.py <proj> <specfile>; spec = HELPERS \n%%%\n SHOTS (body lines using shot/cue/W_/cut_/GY/hook)
import sys
proj,spec=sys.argv[1],open(sys.argv[2]).read()
helpers,body=spec.split('\n%%%\n')
p=f'/root/work/{proj}/src/shots.js'; s=open(p).read()
if '// ==SPEC==' in s: s=s[:s.index('// ==SPEC==')]+s[s.index('export function buildShots()'):]
i=s.index('export function buildShots()')
head='''export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.05);
  const W_ = (w, i) => { try { const v = Wd(w, i) - cut_(i); return isFinite(v) ? v : 0.5; } catch (e) { return 0.5; } };
  const shot = (i, note, draw, o = {}) => add({ id: 'S' + String(i + 1).padStart(2, '0'), at: cut_(i), cam: o.cam || [540, 900], zoom: o.zoom ?? 0.05, capY: o.capY ?? 1500, trans: o.trans, note, draw });
  const GY = 1320;
'''
open(p,'w').write(s[:i]+'// ==SPEC==\n'+helpers+'\n'+head+body+'\n  return { shots: S, cues: CUES };\n}\n')
