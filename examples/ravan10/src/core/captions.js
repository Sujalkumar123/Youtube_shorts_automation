// Captions: 1-3 words, Inter Black, white with a thick ink outline, ONE yellow word, centre lower third.
// Each script line has "caps": "WHAT IF *YOU | SWALLOW *GUM?"  ("|" = next caption, "*" = the yellow word).
// Without "caps", the line is chunked automatically (2-3 words, the longest word goes yellow).
// A chunk appears 0.05 s before its first word and stays until the next chunk (or shortly after the line ends).
import { ctx, C, clamp, lerp, seg, eob } from './lib.js';
import { T, lineWords } from './timing.js';
import { captionStrip, CAPLOOK } from './kit.js';

export const CAP = { y: 1400, size: 150, maxW: 900 };
let caps = [];

function autoChunks(text) {
  const ws = text.toUpperCase().split(/\s+/).filter(Boolean), out = [];
  for (let i = 0; i < ws.length;) { const n = ws.length - i === 4 ? 2 : Math.min(3, ws.length - i); out.push(ws.slice(i, i + n)); i += n; }
  return out.map((c) => { const k = c.reduce((b, w, j) => (w.replace(/[^A-Z]/g, '').length > c[b].replace(/[^A-Z]/g, '').length ? j : b), 0); return c.map((w, j) => (j === k ? '*' + w : w)).join(' '); });
}

export function buildCaptions(script) {
  caps = [];
  script.lines.forEach((ln, i) => {
    const chunks = (ln.caps ? ln.caps.split('|') : autoChunks(ln.text)).map((s) => s.trim()).filter(Boolean);
    const ws = lineWords(i); if (!ws.length) return;
    const counts = chunks.map((c) => c.split(/\s+/).length), N = counts.reduce((a, b) => a + b, 0);
    const nm = (w) => String(w).toLowerCase().replace(/[^\p{L}\p{M}\p{N}']+/gu, '');
    let acc = 0, from = 0;
    chunks.forEach((c, j) => {
      // find the chunk's first word in the spoken line (from where the last chunk started); else place it by word count
      const first = nm(c.split(/\s+/)[0]);
      let idx = j === 0 ? 0 : ws.findIndex((w, k) => k > from && first && (nm(w.w) === first || (first.length > 2 && nm(w.w).startsWith(first))));
      if (idx < 0) idx = Math.max(from + (j ? 1 : 0), Math.min(ws.length - 1, Math.round(acc * ws.length / N)));
      acc += counts[j]; from = idx;
      caps.push({ line: i, s: ws[idx].s - 0.05, words: c.split(/\s+/).map((w) => ({ txt: w.replace('*', ''), hi: w.startsWith('*') })) });
    });
  });
  caps.forEach((c, k) => {
    const next = caps[k + 1], lineEnd = T.lines[c.line].end;
    c.e = next ? (next.s - lineEnd > 0.7 && next.line !== c.line ? lineEnd + 0.35 : next.s) : T.dur;
  });
  return caps;
}
export const captionList = () => caps;

function docCaption(c, t) {
  const lt = t - c.s, a = clamp(lt / 0.25) * clamp((c.e - t) / 0.2), y = CAP.docY ?? 1060;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  const parts = c.words.map((w, j) => { const s = w.txt; return { w, big: s[0] || '', rest: s.slice(1) }; });
  const B = 50, Sm = 38, sp = 22; ctx.letterSpacing = '3px';
  let tot = 0; parts.forEach((p, j) => { ctx.font = `700 ${B}px Caladea`; p.wb = ctx.measureText(p.big).width; ctx.font = `700 ${Sm}px Caladea`; p.wr = ctx.measureText(p.rest.toUpperCase()).width; tot += p.wb + p.wr + (j ? sp : 0); });
  const g = ctx.createRadialGradient(540, y, 10, 540, y, tot * 0.75 + 80); g.addColorStop(0, 'rgba(10,8,20,0.55)'); g.addColorStop(1, 'rgba(10,8,20,0)');
  ctx.globalAlpha = a; ctx.fillStyle = g; ctx.fillRect(540 - tot - 160, y - 110, tot * 2 + 320, 220);
  let x = 540 - tot / 2; ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 14;
  parts.forEach((p, j) => { if (j) x += sp; const col = p.w.hi ? '#F6C64A' : 'rgba(240,232,214,0.9)'; ctx.fillStyle = col; if (p.w.hi) { ctx.shadowColor = 'rgba(255,214,140,0.9)'; ctx.shadowBlur = 22; } else { ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 14; }
    ctx.font = `700 ${B}px Caladea`; ctx.fillText(p.big.toUpperCase(), x, y); x += p.wb; ctx.font = `700 ${Sm}px Caladea`; ctx.fillText(p.rest.toUpperCase(), x, y + 3); x += p.wr; });
  ctx.restore();
}
export function drawCaption(t) {
  const c = caps.find((c) => t >= c.s && t < c.e); if (!c) return;
  if (CAP.doc) return docCaption(c, t);
  const lt = t - c.s, sc = lt < 0.18 ? lerp(0.7, 1, eob(seg(lt, 0, 0.18))) : 1;
  captionStrip(c.words, 540, CAPLOOK.y, sc);
}
