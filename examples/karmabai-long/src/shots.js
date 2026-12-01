// श्रीकृष्ण को भी एक श्राप मिला था — Gandhari's curse. Pattachitra-inspired cut paper.
// Mahabharata, Stri Parva 25; Mausala Parva.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, circle } from './core/lib.js';
import { L, Le, Wd } from './core/timing.js';
import * as K from './core/kit.js';
import { A, gradSky, paperGrain, stars, glow, rgba, godRays, mist, motes, vignette, ridge, diya, water, birds } from './atmos.js';
import { raja, devi, lightning, krishna, shivling, rain, rishi } from './cast.js';
const { cut, P_rr, P_poly, P_circ } = K;
const RAV = { robe: '#4A0E1E', sash: '#D9A83C' };
// Pattachitra palette
const PT = { ver: '#B5321F', verD: '#8E2414', cream: '#EFE0BC', ochre: '#D9A12E', ind: '#26346B', indD: '#18214A', grn: '#3F6B3A', grnD: '#2A4A28', ink: '#1C120B', sky: '#E8C98A' };
function head(x, y, sc, o = {}) {
  const eyes = o.eyes ?? 1, skin = o.skin || '#D49A68', glowEye = o.glowEye || 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(sc, sc);
  cut(() => { ctx.beginPath(); ctx.moveTo(-60, -10); ctx.quadraticCurveTo(-80, 80, -40, 120); ctx.lineTo(40, 120); ctx.quadraticCurveTo(80, 80, 60, -10); ctx.closePath(); }, '#1A0C10', { shadow: 0.3, edge: 2 });
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 64, 76, 0, 0, TAU); }, skin);
  ctx.strokeStyle = '#1A0C10'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 10, -24); ctx.lineTo(k * 44, -34); ctx.stroke(); }
  for (const k of [-1, 1]) { if (eyes > 0.5) { cut(() => { ctx.beginPath(); ctx.ellipse(k * 24, -10, 13, 8, 0, 0, TAU); }, '#F7EFDC', { shadow: 0, edge: 0 }); circle(k * 24, -10, 5, '#2A0A0A'); if (glowEye) glow(k * 24, -10, 26, '#FF3A1A', glowEye); } else { ctx.strokeStyle = '#1A0C10'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(k * 24, -14, 11, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); } }
  cut(() => { ctx.beginPath(); ctx.moveTo(-44, 26); ctx.quadraticCurveTo(-20, 8, 0, 22); ctx.quadraticCurveTo(20, 8, 44, 26); ctx.quadraticCurveTo(20, 20, 0, 32); ctx.quadraticCurveTo(-20, 20, -44, 26); ctx.closePath(); }, '#1A0C10', { shadow: 0, edge: 0 });
  if (o.laugh) cut(() => { ctx.beginPath(); ctx.ellipse(0, 46, 20, 8 + 10 * o.laugh, 0, 0, TAU); }, '#5A0A10', { shadow: 0, edge: 0 });
  circle(0, -46, 6, '#C0392B');
  cut(() => { ctx.beginPath(); ctx.moveTo(-62, -52); ctx.lineTo(-72, -120); ctx.lineTo(-38, -98); ctx.lineTo(-20, -150); ctx.lineTo(0, -110); ctx.lineTo(20, -150); ctx.lineTo(38, -98); ctx.lineTo(72, -120); ctx.lineTo(62, -52); ctx.closePath(); }, '#E2B24A', { shadow: 0.4, edge: 3 });
  cut(P_rr(-64, -66, 128, 18, 6), '#B8862A', { shadow: 0.2, edge: 2 }); circle(0, -86, 8, '#C0392B');
  ctx.restore();
}
// Ravana: ten crowned heads (4 left + centre + 5 right), dark robe; poses stand | lift (twenty arms raised) | pray | strain
export function ravana(x, y, o = {}) {
  const h = o.h || 900, s = h / 1150, t = o.t || 0, pose = o.pose || 'stand', laugh = o.laugh || 0, n = o.heads ?? 10, dir = o.dir || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  if (o.aura) glow(0, -900, 700, '#FF3A1A', 0.3 * o.aura);
  if (pose === 'lift' || pose === 'strain') {
    ctx.lineCap = 'round';
    for (let i = 0; i < 9; i++) for (const k of [-1, 1]) {
      const a = k * (0.12 + i * 0.11), sx = k * 96, sy = -720, L1 = pose === 'lift' ? 270 : 230, L2 = pose === 'lift' ? 270 : 160 + Math.sin(t * 3 + i) * 6;
      const ex = sx + Math.sin(a) * L1, ey = sy - Math.cos(a) * L1, hx = ex + Math.sin(a * 0.6) * L2, hy = ey - Math.cos(a * 0.6) * L2;
      ctx.strokeStyle = i % 2 ? '#A8744A' : '#C08658'; ctx.lineWidth = 46; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
      ctx.strokeStyle = '#E2B24A'; ctx.lineWidth = 50; ctx.beginPath(); ctx.moveTo(lerp(ex, hx, 0.2), lerp(ey, hy, 0.2)); ctx.lineTo(lerp(ex, hx, 0.26), lerp(ey, hy, 0.26)); ctx.stroke();
      circle(hx, hy, 28, '#C08658');
    }
  }
  const order = [-4, 5, -3, 4, -2, 3, -1, 2, 1].slice(0, Math.max(0, n - 1));
  for (const k of order) { const bob = laugh ? Math.sin(t * 14 + k) * 8 * laugh : 0; head(k * 112, -896 + Math.abs(k) * 14 + bob, 0.86, { eyes: o.eyes ?? 1, laugh, glowEye: o.glowEye || 0, rot: k * 0.03 }); }
  raja({ x: 0, y: 0, h: 1150, t, pose: pose === 'pray' ? 'tapas' : 'stand', robe: o.robe || RAV.robe, sash: o.sash || RAV.sash, eyes: o.eyes ?? 1 });
  head(0, -900, 1.08, { eyes: o.eyes ?? 1, laugh, glowEye: o.glowEye || 0 });
  ctx.restore();
}
// Pushpaka vimana: golden flying temple-chariot on a cloud
function brahma(x, y, s, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  glow(0, -560, 520, A.paleGold, 0.35);
  ctx.strokeStyle = rgba(A.gold, 0.8); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, -590, 230, 0, TAU); ctx.stroke();
  // lotus
  for (let i = 0; i < 9; i++) { const a = Math.PI + (i + 0.5) / 9 * Math.PI; cut(() => { ctx.beginPath(); ctx.ellipse(Math.cos(a) * 170, -10 + Math.sin(a) * 40, 70, 30, a + Math.PI / 2, 0, TAU); }, i % 2 ? '#E99AAE' : '#F2B8C6', { shadow: 0.4, edge: 3 }); }
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 230, 46, 0, 0, TAU); }, '#D97A94', { shadow: 0.6, edge: 4 });
  // body
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -60, 190, 60, 0, 0, TAU); }, '#C0392B');
  cut(() => { ctx.beginPath(); ctx.moveTo(-110, -380); ctx.quadraticCurveTo(-160, -220, -130, -80); ctx.lineTo(130, -80); ctx.quadraticCurveTo(160, -220, 110, -380); ctx.closePath(); }, '#D2552E');
  cut(P_poly([[-110, -380], [-50, -390], [100, -100], [40, -90]]), '#E8B13E', { shadow: 0.3, edge: 3 });
  // four arms: book, kamandalu, rosary, lotus (two raised behind)
  const arm = (sx, a1, a2, item) => { const ex = sx + Math.sin(a1) * 120, ey = -350 + Math.cos(a1) * 120, hx = ex + Math.sin(a2) * 110, hy = ey + Math.cos(a2) * 110; ctx.strokeStyle = '#E3A574'; ctx.lineCap = 'round'; ctx.lineWidth = 44; ctx.beginPath(); ctx.moveTo(sx, -350); ctx.lineTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke(); ctx.strokeStyle = '#E8B13E'; ctx.lineWidth = 46; ctx.beginPath(); ctx.moveTo(lerp(sx, ex, 0.35) - 0.1, lerp(-350, ey, 0.35)); ctx.lineTo(lerp(sx, ex, 0.38), lerp(-350, ey, 0.38)); ctx.stroke(); item(hx, hy); };
  arm(-110, -2.4, -3.0, (hx, hy) => cut(P_rr(hx - 34, hy - 50, 68, 44, 6), '#F7EFDC', { shadow: 0.3, edge: 3 }));
  arm(110, 2.4, 3.0, (hx, hy) => { for (let i = 0; i < 6; i++) cut(() => { ctx.beginPath(); ctx.ellipse(hx + Math.cos(i) * 24, hy - 30 + Math.sin(i) * 24, 22, 10, i, 0, TAU); }, '#F2B8C6', { shadow: 0.2, edge: 2 }); });
  arm(-110, -0.5, 0.6, (hx, hy) => cut(() => { ctx.beginPath(); ctx.ellipse(hx, hy + 10, 30, 34, 0, 0, TAU); }, '#B07A22', { shadow: 0.3, edge: 3 }));
  arm(110, 0.5, -0.6, (hx, hy) => { for (let i = 0; i < 8; i++) circle(hx + Math.cos(i / 8 * TAU) * 22, hy + 10 + Math.sin(i / 8 * TAU) * 22, 6, '#7A3E22'); });
  // three faces
  for (const [fx, fs, side] of [[-120, 0.82, -1], [120, 0.82, 1], [0, 1, 0]]) {
    ctx.save(); ctx.translate(fx, -470 + (side ? 30 : 0)); ctx.scale(fs, fs);
    cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 62, 74, 0, 0, TAU); }, '#E3A574');
    cut(() => { ctx.beginPath(); ctx.moveTo(-54, 10); ctx.quadraticCurveTo(-60, 110, 0, 150); ctx.quadraticCurveTo(60, 110, 54, 10); ctx.quadraticCurveTo(0, 40, -54, 10); ctx.closePath(); }, '#F2EEE6', { shadow: 0.3, edge: 3 });
    ctx.strokeStyle = '#2A1C14'; ctx.lineWidth = 5; for (const k of [-1, 1]) { ctx.beginPath(); ctx.arc(k * 22, -10, 11, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }
    ctx.fillStyle = '#C0392B'; ctx.fillRect(-3, -48, 6, 22);
    cut(() => { ctx.beginPath(); ctx.moveTo(-60, -50); ctx.lineTo(-70, -120); ctx.lineTo(-30, -100); ctx.lineTo(0, -160); ctx.lineTo(30, -100); ctx.lineTo(70, -120); ctx.lineTo(60, -50); ctx.closePath(); }, '#E8B13E', { shadow: 0.4, edge: 3 });
    ctx.restore();
  }
  ctx.restore();
}

// ---------- Pattachitra kit ----------
function bigText(text, x, y, size, col) { ctx.font = `700 ${size}px Martel`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(text, x, y); }
function flash(lt, w, col = '#FFFBEA', a = 0.8, len = 0.8) { if (lt > w) { ctx.fillStyle = rgba(col, a * (1 - seg(lt, w, w + len))); ctx.fillRect(-300, -300, W + 600, H + 600); } }
function ring(lt, w, x, y, col = '#FFE6A0', len = 0.9, R = 900) { if (lt > w && lt < w + len) { const k = seg(lt, w, w + len); ctx.save(); ctx.strokeStyle = rgba(col, 0.8 * (1 - k)); ctx.lineWidth = 30 * (1 - k) + 4; ctx.beginPath(); ctx.ellipse(x, y, R * eo(k), R * 0.4 * eo(k), 0, 0, TAU); ctx.stroke(); ctx.restore(); } }
// flat patta background: a coloured field, a far band of stylised hills, a ground band with a dotted flower rule
function patta(bg, t, o = {}) {
  ctx.fillStyle = bg; ctx.fillRect(-300, -300, W + 600, H + 600); paperGrain(0.05, o.seed || 1);
  const px = o.px || 0, gy = o.gy ?? 1280;
  if (o.hills !== false) { const hc = o.hill || rgba('#000000', 0.12); ctx.save(); ctx.translate(-px * 0.3, 0); for (let i = -2; i < 9; i++) cut(() => { ctx.beginPath(); ctx.moveTo(i * 180 - 40, gy); ctx.quadraticCurveTo(i * 180 + 90, gy - 220 - 60 * rnd(i + 3), i * 180 + 220, gy); ctx.closePath(); }, hc, { shadow: 0, edge: 2 }); ctx.restore(); }
  if (o.trees !== false) { ctx.save(); ctx.translate(-px * 0.6, 0); for (const [x, s] of [[60, 0.9], [1010, 1], [-260, 0.8], [1330, 0.85]]) tree(x, gy, s, t, o.leaf || PT.grn); ctx.restore(); }
  cut(P_rr(-400, gy, W + 800, H, 0), o.ground || PT.ochre, { shadow: 0, edge: 4 });
  for (let x = -20 - (px % 60); x < W + 60; x += 60) { circle(x, gy + 26, 7, PT.ver); circle(x + 30, gy + 26, 4, PT.ink); }
  cut(P_rr(-400, gy + 48, W + 800, 6, 0), PT.ink, { shadow: 0, edge: 0 });
}
// stylised Pattachitra tree: trunk + stacked leaf lobes, outlined
function tree(x, y, s, t, col = PT.grn) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 0.8 + x) * 0.015);
  cut(P_poly([[-22, 0], [22, 0], [12, -300], [-12, -300]]), '#6A3A1E', { shadow: 0.2, edge: 3 });
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, r = 120; cut(() => { ctx.beginPath(); ctx.ellipse(Math.cos(a) * r * 0.9, -420 + Math.sin(a) * r * 0.8, 70, 46, a, 0, TAU); }, i % 2 ? col : PT.grnD, { shadow: 0.2, edge: 3 }); }
  cut(P_circ(0, -420, 90), col, { shadow: 0.2, edge: 3 });
  for (let i = 0; i < 6; i++) circle(Math.cos(i) * 50, -420 + Math.sin(i * 1.7) * 50, 9, PT.ver);
  ctx.restore();
}
function sunDisc(x, y, r, t, col = '#E8732A') { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.2); for (let i = 0; i < 16; i++) { ctx.rotate(TAU / 16); cut(P_poly([[-14, -r - 4], [14, -r - 4], [0, -r - 48]]), PT.ochre, { shadow: 0, edge: 2 }); } ctx.restore(); cut(P_circ(x, y, r), col, { shadow: 0.3, edge: 4 }); cut(P_circ(x, y, r * 0.55), PT.ochre, { shadow: 0, edge: 2 }); }
function moonDisc(x, y, r) { glow(x, y, r * 3, '#F6EED0', 0.35); cut(() => { ctx.beginPath(); ctx.arc(x, y, r, 0.3, TAU - 0.3); ctx.arc(x + r * 0.45, y - r * 0.1, r * 0.8, TAU - 0.5, 0.5, true); ctx.closePath(); }, '#F6EED0', { shadow: 0.2, edge: 3 }); }
function flames(x, y, s, t, n = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(0, -80, 200, '#FF8A3A', 0.5); for (let i = 0; i < 3; i++) { const h = (160 - i * 45) * (1 + 0.12 * Math.sin(t * 9 + i + x)); cut(() => { ctx.beginPath(); ctx.moveTo(-60 + i * 18, 0); ctx.quadraticCurveTo(-70 + i * 20, -h * 0.6, Math.sin(t * 6 + i) * 10, -h); ctx.quadraticCurveTo(70 - i * 20, -h * 0.6, 60 - i * 18, 0); ctx.closePath(); }, ['#C8321A', '#E8732A', '#F2C14E'][i], { shadow: 0, edge: 3 }); } ctx.restore(); }
function waves(y, t, col = '#2F5A9A', a = 1) { ctx.save(); ctx.globalAlpha = a; for (let k = 0; k < 4; k++) { const yy = y + k * 60; cut(() => { ctx.beginPath(); ctx.moveTo(-200, H + 300); ctx.lineTo(-200, yy); for (let x = -200; x <= W + 200; x += 60) ctx.quadraticCurveTo(x + 30, yy - 34 + 8 * Math.sin(t * 2 + k), x + 60, yy); ctx.lineTo(W + 200, H + 300); ctx.closePath(); }, k % 2 ? col : '#3D6FB0', { shadow: 0, edge: 3 }); } ctx.restore(); }
// Kumbhakarna: a giant in green-black with ochre sash (one crowned head)
function kumbha(x, y, o = {}) { ravana(x, y, { heads: 1, robe: '#24402E', sash: PT.ochre, ...o }); }
// lying asleep: feet at (x, y), head to the left; s = length / 1150
function sleeper(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-Math.PI / 2 + (o.rise || 0) * Math.PI / 2);
  const br = 1 + 0.015 * Math.sin(t * 1.6); ctx.scale(br, 1);
  kumbha(0, 0, { h: 1150 * s, t, eyes: o.eyes ?? 0, aura: o.aura || 0, glowEye: o.glowEye || 0 });
  ctx.restore();
  if (!o.rise) for (let i = 0; i < 3; i++) { const k = ((t * 0.5 + i / 3) % 1); ctx.strokeStyle = rgba('#F6EED0', 0.7 * (1 - k)); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x - 1040 * s - 20 + k * 30, y - 120 * s - k * 220, 16 + k * 40, 0, TAU); ctx.stroke(); }
}
// golden simhasana (Indra's throne) with a chhatra; a 0..1 visibility, crack 0..1
function throne(x, y, s, t, a = 1, crack = 0) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
  glow(0, -300, 520, '#FFE08A', 0.5); godRays(0, -300, 0, TAU, 18, 600, '#FFE6A0', 0.12, t);
  cut(P_rr(-6, -900, 12, 500, 4), PT.ink, { shadow: 0, edge: 2 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-220, -820); ctx.quadraticCurveTo(0, -1000, 220, -820); ctx.closePath(); }, PT.ver, { shadow: 0.3, edge: 4 }); for (let i = -4; i <= 4; i++) cut(P_poly([[i * 50 - 12, -820], [i * 50 + 12, -820], [i * 50, -780]]), PT.ochre, { shadow: 0, edge: 2 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-200, -120); ctx.lineTo(-200, -520); ctx.quadraticCurveTo(0, -720, 200, -520); ctx.lineTo(200, -120); ctx.closePath(); }, '#E2B24A', { shadow: 0.5, edge: 5 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-140, -160); ctx.lineTo(-140, -480); ctx.quadraticCurveTo(0, -620, 140, -480); ctx.lineTo(140, -160); ctx.closePath(); }, PT.ver, { shadow: 0, edge: 3 });
  cut(P_rr(-260, -180, 520, 70, 12), '#E2B24A', { shadow: 0.4, edge: 4 }); for (const k of [-1, 1]) { cut(P_rr(k * 210 - 30, -110, 60, 110, 10), '#B8862A', { shadow: 0.3, edge: 4 }); cut(P_circ(k * 240, -230, 46), '#E2B24A', { shadow: 0.3, edge: 4 }); circle(k * 250, -240, 7, PT.ink); }
  for (let i = -3; i <= 3; i++) circle(i * 70, -145, 10, i % 2 ? PT.ver : '#FFF6E6');
  if (crack > 0) { ctx.strokeStyle = PT.ink; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, -620); ctx.lineTo(-30, -480); ctx.lineTo(40, -360); ctx.lineTo(-20, -240); ctx.lineTo(30, -120); ctx.stroke(); }
  ctx.restore();
}
// a deva (small crowned god in gold), worried look = eyes open
function deva(x, y, h, t, i = 0) { raja({ x, y: y + Math.sin(t * 2 + i) * 8, h, t, pose: 'stand', robe: ['#E2B24A', '#F2EEE6', '#C8662E'][i % 3], sash: PT.ver, eyes: 1 }); }
function cloudBand(y, t, col = '#F6EED0') { for (let i = -1; i < 8; i++) { const x = ((i * 170 + t * 20) % 1400) - 150; cut(() => { ctx.beginPath(); ctx.arc(x, y, 70, Math.PI, 0); ctx.arc(x + 90, y, 50, Math.PI, 0); ctx.closePath(); }, col, { shadow: 0.2, edge: 3 }); } }
// Saraswati: white sari, ochre border, held veena suggested by a gourd + staff
function saraswati(x, y, h, t, o = {}) {
  glow(x, y - h * 0.6, h * 0.7, '#FFFFFF', 0.35 * (o.aura ?? 1));
  devi({ x, y, h, t, sari: '#F7F3EA', border: PT.ochre, pallu: '#F2E6C8', pose: o.pose || 'namaste', eyes: 0, glowA: 1, dir: o.dir || 1 });
  const s = h / 1150; ctx.save(); ctx.translate(x + (o.dir || 1) * 190 * s, y); ctx.scale(s, s);
  cut(P_rr(-8, -1000, 16, 820, 6), '#6A3A1E', { shadow: 0.3, edge: 3 }); cut(P_circ(0, -200, 70), '#B8862A', { shadow: 0.3, edge: 4 }); cut(P_circ(0, -960, 40), '#B8862A', { shadow: 0.3, edge: 3 });
  ctx.restore();
}
// glowing stream of light (speech / Saraswati entering), p 0..1 drawn amount
function stream(x0, y0, x1, y1, t, p = 1, col = '#FFF2C0') { const n = 40; for (let i = 0; i < n * p; i++) { const k = i / n, x = lerp(x0, x1, k) + Math.sin(k * 9 + t * 4) * 40 * (1 - k), y = lerp(y0, y1, k) - Math.sin(k * Math.PI) * 160; glow(x, y, 30, col, 0.5); circle(x, y, 6 + 4 * Math.sin(t * 6 + i), col); } }
function bigHead(x, y, sc, t, o = {}) { glow(x, y, 300 * sc, o.glowCol || '#FFE6A0', o.aura || 0); head(x, y, sc, { eyes: o.eyes ?? 1, laugh: o.mouth || 0, glowEye: o.glowEye || 0, skin: '#B97A4E' }); }
function petals(t, a = 1) { for (let i = 0; i < 26; i++) { const x = (rnd(i) * W + t * 30 * (rnd(i + 2) - 0.3)) % W, y = (rnd(i + 5) * H + t * (60 + 40 * rnd(i))) % H; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(t + i); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 14, 7, 0, 0, TAU); }, i % 3 ? PT.ver : PT.ochre, { shadow: 0, edge: 2 }); ctx.restore(); } }


// ---------- Ashwatthama kit ----------
const NIGHT = { bg: '#141B3A', bg2: '#0C1128', ground: '#0A0E20', leaf: '#16233A', red: '#C8321E' };
// Ashwatthama: tall warrior, indigo-black robe, vermilion sash; gem (0..1) or wound (0..1) on the forehead
function ashw(x, y, o = {}) {
  const h = o.h || 900, t = o.t || 0;
  raja({ x, y, h, t, pose: o.pose || 'stand', robe: o.robe || '#1E2448', sash: o.sash || PT.ver, eyes: o.eyes ?? 1, dir: o.dir || 1 });
  const s = h / 1150, fx = x, fy = y - 948 * s;
  if (o.gem) { glow(fx, fy, 120 * s * 3, '#7FE0FF', 0.5 * o.gem); circle(fx, fy, 11 * s * 2, "#BFF3FF"); }
  if (o.wound) { glow(fx, fy, 90 * s * 3, '#FF2A10', 0.45 * o.wound * (0.8 + 0.2 * Math.sin(t * 5))); circle(fx, fy, 10 * s * 2, "#7A0A06"); }
}
// close-up head with gem / wound on the forehead
function aHead(x, y, sc, t, o = {}) {
  head(x, y, sc, { eyes: o.eyes ?? 1, skin: '#9C6A48', glowEye: o.glowEye || 0 });
  const gx = x, gy = y - 46 * sc;
  if (o.gem) { glow(gx, gy, 140 * sc, '#7FE0FF', 0.7 * o.gem); circle(gx, gy, 14 * sc, '#DFFBFF'); circle(gx, gy, 8 * sc, '#7FE0FF'); }
  if (o.wound) { glow(gx, gy, 110 * sc, '#FF2A10', 0.55 * o.wound * (0.75 + 0.25 * Math.sin(t * 5))); circle(gx, gy, 12 * sc, '#6A0804'); ctx.strokeStyle = rgba('#8A0A06', 0.9 * o.wound); ctx.lineWidth = 4 * sc; ctx.beginPath(); ctx.moveTo(gx, gy + 10 * sc); ctx.quadraticCurveTo(gx + 6 * sc, gy + 40 * sc, gx + 2 * sc, gy + 70 * sc * o.wound); ctx.stroke(); }
}
function nightField(t, o = {}) { patta(o.bg || NIGHT.bg, t, { ground: o.ground || NIGHT.ground, leaf: NIGHT.leaf, hill: rgba('#000000', 0.3), trees: o.trees, hills: o.hills, gy: o.gy, px: o.px }); if (o.stars !== false) stars(t, 90, -200, 1050, o.seed || 3, 0.7); }
function bareTree(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#05070F'; ctx.lineCap = 'round';
  const br = (x0, y0, a, len, w, d) => { if (d > 5) return; const x1 = x0 + Math.sin(a) * len, y1 = y0 - Math.cos(a) * len; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); br(x1, y1, a - 0.45 + Math.sin(t * 0.7 + d) * 0.02, len * 0.72, w * 0.68, d + 1); br(x1, y1, a + 0.4, len * 0.68, w * 0.66, d + 1); };
  br(0, 0, -0.05, 360, 46, 0); ctx.restore(); }
function owl(x, y, s, t, eye = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 60, 84, 0, 0, TAU); }, '#3A2C22', { shadow: 0.4, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-50, -60); ctx.lineTo(-62, -110); ctx.lineTo(-20, -74); ctx.lineTo(20, -74); ctx.lineTo(62, -110); ctx.lineTo(50, -60); ctx.closePath(); }, '#3A2C22', { shadow: 0, edge: 3 });
  for (const k of [-1, 1]) { circle(k * 24, -44, 22, '#E9D9A8'); circle(k * 24, -44, 11, '#120A06'); glow(k * 24, -44, 60, '#FFB020', 0.55 * eye); circle(k * 24, -44, 5, rgba('#FFD060', eye)); }
  cut(P_poly([[-8, -24], [8, -24], [0, -6]]), PT.ochre, { shadow: 0, edge: 2 }); for (let i = 0; i < 5; i++) circle(-30 + i * 15, 20 + (i % 2) * 14, 5, '#1C140E'); ctx.restore(); }
function crow(x, y, s, sleep = 1, fallen = 0) { ctx.save(); ctx.translate(x, y + fallen * 30); ctx.rotate(fallen * 1.4); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 40, 26, -0.15, 0, TAU); }, '#0B0B10', { shadow: 0.2, edge: 2 }); cut(P_circ(30, -18, 17), '#0B0B10', { shadow: 0, edge: 2 }); cut(P_poly([[44, -20], [66, -14], [44, -10]]), '#2A2A30', { shadow: 0, edge: 1 });
  if (!sleep) circle(34, -22, 3, '#EEE'); else { ctx.strokeStyle = '#444'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(34, -22, 4, 0.2, Math.PI - 0.2); ctx.stroke(); } ctx.restore(); }
function tent(x, y, s, col, lit = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_poly([[-170, 0], [170, 0], [0, -260]]), col, { shadow: 0.4, edge: 4 }); cut(P_poly([[-40, 0], [40, 0], [0, -150]]), lit ? rgba('#FFB060', lit) : '#05070F', { shadow: 0, edge: 2 });
  cut(P_rr(-3, -320, 6, 70, 2), PT.ink, { shadow: 0, edge: 0 }); cut(P_poly([[3, -320], [60, -305], [3, -290]]), PT.ver, { shadow: 0, edge: 1 }); ctx.restore(); }
function diyaOut(x, y, s, t, flame = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 44, 16, 0, 0, Math.PI); ctx.closePath(); }, '#9C5A32', { shadow: 0.2, edge: 3 });
  if (flame > 0.02) { glow(0, -30, 90, '#FFB040', 0.6 * flame); cut(() => { ctx.beginPath(); ctx.moveTo(-10, -4); ctx.quadraticCurveTo(0, -60 * flame, 10, -4); ctx.closePath(); }, '#FFC24A', { shadow: 0, edge: 0 }); }
  else for (let i = 0; i < 3; i++) { const k = (t * 0.6 + i / 3) % 1; ctx.strokeStyle = rgba('#AAB0C0', 0.5 * (1 - k)); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -6 - k * 120); ctx.quadraticCurveTo(14, -30 - k * 120, 0, -54 - k * 120); ctx.stroke(); }
  ctx.restore(); }
function sleeperFig(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 160, 34, 0, 0, TAU); }, col, { shadow: 0.3, edge: 3 }); cut(P_circ(-170, -10, 34), '#B98258', { shadow: 0.2, edge: 3 }); ctx.restore(); }
function astraBeam(x0, y0, x1, y1, p, t, col = '#FFD27A') { if (p <= 0) return; const x = lerp(x0, x1, p), y = lerp(y0, y1, p);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [w, a] of [[60, 0.15], [24, 0.4], [8, 0.95]]) { ctx.strokeStyle = rgba(col, a); ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke(); } ctx.restore();
  glow(x, y, 220, '#FFE6A0', 0.8); flames(x, y + 60, 0.7, t); }
function womb(x, y, r, t, a = 1, safe = 0) { ctx.save(); ctx.globalAlpha = a; glow(x, y, r * 2.4, safe ? '#9FC4FF' : '#FFD9C0', 0.5); cut(P_circ(x, y, r), safe ? '#2E4A8A' : '#5A2A3A', { shadow: 0.3, edge: 5 });
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t) * 0.05); cut(() => { ctx.beginPath(); ctx.ellipse(-10, 10, r * 0.42, r * 0.32, 0.6, 0, TAU); }, '#E8A88A', { shadow: 0, edge: 3 }); cut(P_circ(r * 0.22, -r * 0.18, r * 0.26), '#E8A88A', { shadow: 0, edge: 3 }); ctx.restore(); ctx.restore(); }
function temple(x, y, s, t, door = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(-260, 0); ctx.lineTo(-260, -360); ctx.quadraticCurveTo(-200, -820, 0, -900); ctx.quadraticCurveTo(200, -820, 260, -360); ctx.lineTo(260, 0); ctx.closePath(); }, '#8E6A4A', { shadow: 0.5, edge: 5 });
  for (let i = 1; i < 8; i++) cut(P_rr(-250 + i * 6, -360 - i * 70, 500 - i * 12, 10, 3), '#6A4A32', { shadow: 0, edge: 0 });
  cut(P_rr(-20, -980, 40, 90, 8), PT.ochre, { shadow: 0.2, edge: 3 }); cut(P_poly([[20, -980], [110, -955], [20, -930]]), PT.ver, { shadow: 0, edge: 2 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-110, 0); ctx.lineTo(-110, -230); ctx.quadraticCurveTo(0, -330, 110, -230); ctx.lineTo(110, 0); ctx.closePath(); }, '#2A1A10', { shadow: 0, edge: 4 });
  if (door < 1) { const w = 110 * (1 - door); cut(P_rr(-110, -240, w, 240, 2), '#5A3A22', { shadow: 0, edge: 3 }); cut(P_rr(110 - w, -240, w, 240, 2), '#5A3A22', { shadow: 0, edge: 3 }); circle(-14, -120, 8, PT.ochre); circle(14, -120, 8, PT.ochre); }
  ctx.restore(); }
function fog(t, y = 1150, a = 0.5) { mist(y, 380, '#9AA6C8', a, t, 4, 18); mist(y + 120, 300, '#7E89AE', a * 0.8, t, 9, 10); }

// ---------- Gandhari kit ----------
function gandhari(x, y, h, t, o = {}) { devi({ x, y, h, t, sari: o.sari || '#F2EEE6', border: o.border || '#9A8A6A', pose: o.pose || 'stand', eyes: 0, dir: o.dir || 1 });
  const s = h / 1150, ey = y - (o.eyeY ?? 905) * s; cut(P_rr(x - 78 * s, ey - 16 * s, 156 * s, 34 * s, 10 * s), '#E8E2D2', { shadow: 0.2, edge: 2 }); ctx.strokeStyle = '#9A8A6A'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(x - 78 * s, ey); ctx.lineTo(x + 78 * s, ey); ctx.stroke();
  if (o.tears) for (const k of [-1, 1]) { const p = (t * 0.7 + (k > 0 ? 0.5 : 0)) % 1; circle(x + k * 42 * s, ey + 30 * s + p * 120 * s, 7 * s, rgba('#BFE4FF', 0.9 * (1 - p))); } }
function battlefield(t, k = 1) { patta('#7A3A2A', t, { ground: '#3A2018', trees: false, hill: rgba('#000000', 0.3) }); sunDisc(160, 330, 80, t);
  for (let i = 0; i < 9; i++) { ctx.save(); ctx.translate(80 + i * 120, 1330 + (i % 3) * 20); ctx.rotate(-0.6 + (i % 4) * 0.35); cut(P_rr(-5, -140, 10, 180, 3), '#4A3A30', { shadow: 0.2, edge: 2 }); cut(P_poly([[-40, -140], [40, -140], [0, -200]]), '#5A2A20', { shadow: 0, edge: 2 }); ctx.restore(); }
  mist(1250, 400, '#8A6A5A', 0.45, t, 5, 20); }
function club(x, y, s, rot, iron = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cut(P_rr(-8, -160, 16, 170, 4), iron > 0.5 ? '#6A6E78' : '#7A9A4A', { shadow: 0.2, edge: 2 }); cut(P_circ(0, -170, 38 * iron + 6), iron > 0.5 ? '#5A5E68' : '#7A9A4A', { shadow: 0.2, edge: 3 }); ctx.restore(); }
function dwarka(x, y, s, t, sink = 0) { ctx.save(); ctx.translate(x, y + sink * 600); ctx.scale(s, s);
  for (let i = -3; i <= 3; i++) { const hh = 260 + (3 - Math.abs(i)) * 90; cut(P_rr(i * 150 - 60, -hh, 120, hh, 6), i % 2 ? '#E8C890' : '#F2D8A0', { shadow: 0.3, edge: 3 }); cut(() => { ctx.beginPath(); ctx.moveTo(i * 150 - 66, -hh); ctx.quadraticCurveTo(i * 150, -hh - 120, i * 150 + 66, -hh); ctx.closePath(); }, PT.ochre, { shadow: 0, edge: 3 }); cut(P_rr(i * 150 - 3, -hh - 170, 6, 60, 2), PT.ink, { shadow: 0, edge: 0 }); cut(P_poly([[i * 150 + 3, -hh - 170], [i * 150 + 40, -hh - 160], [i * 150 + 3, -hh - 150]]), PT.ver, { shadow: 0, edge: 1 }); }
  ctx.restore(); }

// ---------- Ayodhya kit ----------
const AY = { stone: '#D9C49A', stoneD: '#B59A6E', gold: '#E2B24A', night: '#141B3A' };
function pillar(x, y, h, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-46, -h, 92, h, 6), col || AY.stone, { shadow: 0.35, edge: 4 }); cut(P_rr(-62, -h - 34, 124, 34, 6), AY.stoneD, { shadow: 0.2, edge: 3 }); cut(P_rr(-62, -24, 124, 24, 6), AY.stoneD, { shadow: 0.2, edge: 3 }); ctx.restore(); }
function hall(t, o = {}) { patta(o.bg || '#4A2A2E', t, { ground: o.ground || '#2A1812', trees: false, hills: false, gy: o.gy ?? 1260 });
  for (const x of [60, 1020]) pillar(x, 1270, 760, 1, o.col); if (o.mid !== false) { pillar(260, 1240, 640, 0.8, o.col); pillar(820, 1240, 640, 0.8, o.col); }
  cut(P_rr(-20, 380, 1120, 40, 8), AY.stoneD, { shadow: 0.2, edge: 3 }); vignette(o.vig ?? 0.55); }
// a tall arched doorway, closed or open; base at (x,y)
function doorway(x, y, s, open = 0, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(-200, 0); ctx.lineTo(-200, -420); ctx.quadraticCurveTo(0, -620, 200, -420); ctx.lineTo(200, 0); ctx.closePath(); }, AY.stoneD, { shadow: 0.4, edge: 5 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-160, 0); ctx.lineTo(-160, -400); ctx.quadraticCurveTo(0, -570, 160, -400); ctx.lineTo(160, 0); ctx.closePath(); }, o.inner || '#140A08', { shadow: 0, edge: 3 });
  if (open < 0.99) for (const k of [-1, 1]) { ctx.save(); ctx.translate(k * 160, 0); ctx.scale(1 - open, 1); ctx.translate(-k * 160, 0); cut(() => { ctx.beginPath(); ctx.moveTo(k * 2, 0); ctx.lineTo(k * 2, -400); ctx.quadraticCurveTo(k * 90, -500, k * 160, -400); ctx.lineTo(k * 160, 0); ctx.closePath(); }, '#6A3A1E', { shadow: 0.2, edge: 3 }); circle(k * 90, -210, 16, AY.gold); ctx.restore(); }
  if (open > 0.05) glow(0, -260, 320 * open, o.light || '#FF8A3A', 0.5 * open);
  ctx.restore(); }
function ram(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#EDE6D6', sash: '#2E5AA8', eyes: o.eyes ?? 1, dir: o.dir || 1 }); if (o.aura) glow(x, y - h * 0.58, h * 0.62, '#FFF2C0', 0.28 * o.aura); }
function lakshman(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#F2EEE6', sash: '#C8963E', eyes: o.eyes ?? 1, dir: o.dir || 1, crown: false, wrap: '#E2B24A' }); if (o.aura) glow(x, y - h * 0.58, h * 0.55, '#FFE6A0', 0.26 * o.aura); }
// Kaal: a hooded ascetic, face in shadow, two red eye points
function kaal(x, y, h, t, o = {}) { const s = h / 1150; ctx.save();
  cut(() => { ctx.beginPath(); ctx.moveTo(x - 300 * s, y); ctx.quadraticCurveTo(x - 250 * s, y - 900 * s, x, y - 1080 * s); ctx.quadraticCurveTo(x + 250 * s, y - 900 * s, x + 300 * s, y); ctx.closePath(); }, o.col || '#120A14', { shadow: 0.45, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.ellipse(x, y - 980 * s, 150 * s, 175 * s, 0, 0, TAU); }, '#1C1020', { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.ellipse(x, y - 960 * s, 110 * s, 140 * s, 0, 0, TAU); }, '#05030A', { shadow: 0, edge: 0 });
  const f = 0.75 + 0.25 * Math.sin(t * 3); for (const k of [-1, 1]) { circle(x + k * 46 * s, y - 980 * s, 13 * s, rgba('#FF2A10', f)); glow(x + k * 46 * s, y - 980 * s, 70 * s, '#FF2A10', 0.55 * f); }
  ctx.restore(); }
function durvasa(x, y, h, t, o = {}) { rishi(x, y, { s: h / 1150, t, pose: o.pose || 'curse', mood: 'angry', dir: o.dir || 1, aura: 0.8 }); glow(x, y - h * 0.6, h * 0.55, '#FF6A20', 0.4); }
function river(t, y, o = {}) { cut(P_rr(-40, y, 1160, 1920 - y, 0), o.col || '#1E3A5A', { shadow: 0, edge: 0 });
  ctx.strokeStyle = rgba(o.line || '#8FC4E8', 0.5); ctx.lineWidth = 5;
  for (let i = 0; i < 9; i++) { const yy = y + 40 + i * 62; ctx.beginPath(); ctx.moveTo(-40, yy); for (let x = -40; x <= 1120; x += 90) ctx.quadraticCurveTo(x + 45, yy + 16 * Math.sin(t * 1.1 + i + x / 160), x + 90, yy); ctx.stroke(); } }
function skylineAy(t, y, col) { for (let i = 0; i < 7; i++) { const x = 20 + i * 165, h = 150 + ((i * 53) % 110); cut(P_rr(x, y - h, 120, h, 4), col || '#3A2A28', { shadow: 0.2, edge: 3 });
    cut(() => { ctx.beginPath(); ctx.moveTo(x - 10, y - h); ctx.lineTo(x + 60, y - h - 90); ctx.lineTo(x + 130, y - h); ctx.closePath(); }, col || '#3A2A28', { shadow: 0.2, edge: 3 }); } }
function scalesTilt(x, y, s, tilt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-12, -600, 24, 600, 6), AY.gold, { shadow: 0.3, edge: 3 }); cut(P_rr(-120, -20, 240, 30, 8), '#B8862A', { shadow: 0.2, edge: 3 });
  ctx.save(); ctx.translate(0, -580); ctx.rotate(tilt); cut(P_rr(-320, -10, 640, 20, 6), AY.gold, { shadow: 0.2, edge: 3 });
  for (const k of [-1, 1]) { ctx.save(); ctx.translate(k * 300, 0); ctx.rotate(-tilt); ctx.strokeStyle = AY.gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-70, 240); ctx.moveTo(0, 0); ctx.lineTo(70, 240); ctx.stroke();
    cut(() => { ctx.beginPath(); ctx.ellipse(0, 250, 100, 28, 0, 0, Math.PI); ctx.closePath(); }, '#E2B24A', { shadow: 0.3, edge: 3 }); if (k < 0) glow(0, 215, 85, '#FFF2C0', 0.7); else circle(0, 225, 30, '#1A0C10'); ctx.restore(); }
  ctx.restore(); ctx.restore(); }


function pushpak(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y + Math.sin(t * 2) * 10); ctx.scale(s * (o.dir || 1), s);
  glow(0, -120, 420, '#FFE6A0', 0.45);
  for (let i = -3; i <= 3; i++) cut(P_circ(i * 70, 40 + Math.abs(i) * 6, 70 - Math.abs(i) * 6), '#F6EED0', { shadow: 0.2, edge: 3 });
  cut(P_rr(-240, -60, 480, 90, 14), '#E2B24A', { shadow: 0.4, edge: 5 }); for (let i = 0; i < 7; i++) circle(-200 + i * 66, -15, 11, PT.ver);
  cut(P_poly([[-150, -60], [-110, -260], [110, -260], [150, -60]]), '#D9A12E', { shadow: 0.3, edge: 4 });
  cut(P_poly([[-90, -260], [0, -420], [90, -260]]), '#E2B24A', { shadow: 0.3, edge: 4 }); circle(0, -430, 16, PT.ver);
  for (const k of [-1, 1]) cut(P_poly([[k * 240, -40], [k * 380, -120 + Math.sin(t * 5) * 20], [k * 250, 10]]), '#F2D27A', { shadow: 0.2, edge: 3 });
  if (o.sita) { ctx.save(); ctx.beginPath(); ctx.rect(-110, -250, 220, 200); ctx.clip(); devi({ x: 0, y: 240, h: 560, t, pose: 'namaste', sari: '#E8B13E', border: PT.ver }); ctx.restore(); }
  ctx.restore(); }
function lanka(x, y, s, t, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); glow(0, -150, 500, '#FFD27A', 0.35);
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 420, 60, 0, Math.PI, 0); ctx.closePath(); }, '#3A4A2A', { shadow: 0.3, edge: 3 });
  for (let i = 0; i < 7; i++) { const xx = -300 + i * 100, h = 140 + ((i * 61) % 120); cut(P_rr(xx - 34, -h, 68, h, 4), i % 2 ? '#E2B24A' : '#D9A12E', { shadow: 0.2, edge: 3 }); cut(P_poly([[xx - 40, -h], [xx, -h - 70], [xx + 40, -h]]), '#F2C14E', { shadow: 0.2, edge: 3 }); }
  ctx.restore(); }
function altar(x, y, s, t, fire = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-170, -90, 340, 90, 8), '#8A4A2A', { shadow: 0.3, edge: 4 }); cut(P_rr(-130, -130, 260, 44, 6), '#A85A32', { shadow: 0.2, edge: 3 }); ctx.restore(); if (fire > 0) flames(x, y - 130 * s, 0.9 * s * fire, t); }
function shore(t, o = {}) { patta(o.bg || '#E8945A', t, { ground: '#D8B878', trees: false, hills: false, gy: o.gy ?? 1300 }); if (o.sun !== false) sunDisc(o.sx || 820, o.sy || 520, 110, t); waves(o.wy || 1000, t, '#2F5A9A', 1); cut(P_rr(-40, o.gy ?? 1300, 1160, 700, 0), '#D8B878', { shadow: 0, edge: 3 }); }
function sandLinga(x, y, s, t, g = 1) { shivling(x, y, { s, t, glowA: g }); }
function blessBeam(x0, y0, x1, y1, k, t) { if (k <= 0) return; const x = lerp(x0, x1, k), y = lerp(y0, y1, k); ctx.strokeStyle = rgba('#FFE6A0', 0.7); ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke(); glow(x, y, 200, '#FFE6A0', 0.6); for (let i = 0; i < 10; i++) { const q = (t * 0.8 + i / 10) % 1; circle(lerp(x0, x, q) + Math.sin(i + t * 4) * 20, lerp(y0, y, q), 7, rgba('#FFF4D0', 0.8)); } }
function badge(text, a = 1) { if (/nocap/.test(location.search)) return; ctx.save(); ctx.globalAlpha = a; cut(P_rr(40, 120, 330, 84, 40), PT.ver, { shadow: 0.3, edge: 4 }); ctx.font = '800 46px Martel'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#FFF4D0'; ctx.fillText(text, 205, 166); ctx.restore(); }
function arrowRain(t, n = 14, col = '#2A1A10') { ctx.strokeStyle = col; ctx.lineWidth = 6; for (let i = 0; i < n; i++) { const k = (t * 0.9 + rnd(i) ) % 1, x = rnd(i + 7) * 1300 - 100 + k * 300, y = -100 + k * 1300; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 70, y - 90); ctx.stroke(); } }

// ════════ KARMA BAI (16:9) kit ════════
const GY = 860;
function sky(stops) { const g = ctx.createLinearGradient(0, -200, 0, H); stops.forEach(([k, c]) => g.addColorStop(k, c)); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800); }
const SKY = { dawn: [[0, '#2A2A5A'], [0.45, '#C8607A'], [0.75, '#F2A65A'], [1, '#F6D08A']], day: [[0, '#6FA8D8'], [0.7, '#CFE3EE'], [1, '#F2E2C0']], dusk: [[0, '#3A2050'], [0.5, '#B8485A'], [1, '#F29A4A']], night: [[0, '#070B1E'], [0.6, '#141B3A'], [1, '#26305A']], noon: [[0, '#5A9AD8'], [1, '#F6E6C0']] };
function dunes(t, mood = 'day', px = 0) { const c = { day: ['#E8B870', '#D8A05A', '#C88A48'], dawn: ['#C88A6A', '#B87050', '#9A5A40'], dusk: ['#B86A50', '#9A5040', '#7A3A30'], night: ['#2A2E4A', '#20243C', '#181A2E'] }[mood] || ['#E8B870', '#D8A05A', '#C88A48'];
  ctx.save(); ctx.translate(-px * 0.2, 0); cut(P_poly(ridge(GY - 120, 160, 1.3, 0.6)), c[0], { shadow: 0, edge: 2 }); ctx.restore();
  ctx.save(); ctx.translate(-px * 0.5, 0); cut(P_poly(ridge(GY - 30, 120, 4.1, 0.5)), c[1], { shadow: 0.1, edge: 2 }); ctx.restore();
  cut(P_rr(-400, GY, W + 800, H, 0), c[2], { shadow: 0, edge: 3 }); }
function khejri(x, y, s, t, col = '#3F6B3A') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_poly([[-14, 0], [-8, -220], [8, -220], [14, 0]]), '#5A3A22', { shadow: 0.2, edge: 3 });
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.42; cut(() => { ctx.beginPath(); ctx.ellipse(Math.cos(a) * 110, -230 + Math.sin(a) * 70 + Math.sin(t + i) * 3, 90, 46, a, 0, TAU); }, col, { shadow: 0.2, edge: 3 }); } ctx.restore(); }
function hut(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(-170, 0); ctx.lineTo(-160, -220); ctx.lineTo(160, -220); ctx.lineTo(170, 0); ctx.closePath(); }, o.wall || '#C88A58', { shadow: 0.35, edge: 4 });
  for (let i = 0; i < 6; i++) circle(-130 + i * 52, -40, 8, '#F6EED0');
  cut(() => { ctx.beginPath(); ctx.moveTo(-210, -200); ctx.lineTo(0, -400); ctx.lineTo(210, -200); ctx.closePath(); }, o.roof || '#B8945A', { shadow: 0.3, edge: 4 });
  ctx.strokeStyle = rgba('#5A3A22', 0.5); ctx.lineWidth = 3; for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(i * 46, -205); ctx.lineTo(i * 8, -380); ctx.stroke(); }
  cut(() => { ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(-50, -130); ctx.arc(0, -130, 50, Math.PI, 0); ctx.lineTo(50, 0); ctx.closePath(); }, o.lit ? '#FFC46A' : '#3A2416', { shadow: 0.2, edge: 3 });
  if (o.lit) glow(0, -80, 160, '#FFB050', 0.5 * o.lit); ctx.restore(); }
function interior(t, o = {}) { const night = o.night || 0;
  ctx.fillStyle = night ? '#3A2418' : '#C8925E'; ctx.fillRect(-400, -400, W + 800, H + 800); paperGrain(0.06, 3);
  cut(P_rr(-400, 60, W + 800, 34, 0), '#6A3A22', { shadow: 0.4, edge: 3 }); for (let i = 0; i < 8; i++) cut(P_rr(-100 + i * 300, 40, 30, 80, 6), '#5A3020', { shadow: 0.3, edge: 2 });
  ctx.strokeStyle = rgba('#F6EED0', 0.55); ctx.lineWidth = 5; for (let i = 0; i < 26; i++) { const x = -40 + i * 80; ctx.beginPath(); ctx.moveTo(x, 150); ctx.lineTo(x + 40, 190); ctx.lineTo(x + 80, 150); ctx.stroke(); circle(x + 40, 210, 6, rgba('#F6EED0', 0.6)); }
  for (let i = 0; i < 26; i++) { const x = -40 + i * 80; ctx.beginPath(); ctx.moveTo(x, GY - 70); ctx.lineTo(x + 40, GY - 110); ctx.lineTo(x + 80, GY - 70); ctx.stroke(); }
  ctx.save(); ctx.translate(180, 330); ctx.strokeStyle = rgba('#F6EED0', 0.5); ctx.lineWidth = 6; for (let r = 30; r <= 110; r += 40) { ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke(); } for (let i = 0; i < 12; i++) { const a = i * TAU / 12; circle(Math.cos(a) * 130, Math.sin(a) * 130, 9, rgba('#F6EED0', 0.55)); } ctx.restore();
  cut(P_rr(330, 420, 300, 22, 4), '#6A3A22', { shadow: 0.3, edge: 3 }); for (const [x, r, c] of [[380, 46, '#8A4A2A'], [470, 58, '#A85A32'], [575, 42, '#7A3A22']]) cut(P_circ(x, 420 - r, r), c, { shadow: 0.3, edge: 3 });
  cut(P_rr(-400, GY, W + 800, H, 0), night ? '#2A1810' : '#A8703E', { shadow: 0, edge: 4 });
  for (let x = -20; x < W + 60; x += 70) { circle(x, GY + 24, 7, PT.ver); circle(x + 35, GY + 24, 4, '#F6EED0'); }
  if (o.window !== false) { const wx = o.wx ?? 1560; cut(() => { ctx.beginPath(); ctx.moveTo(wx - 120, 520); ctx.lineTo(wx - 120, 300); ctx.quadraticCurveTo(wx, 170, wx + 120, 300); ctx.lineTo(wx + 120, 520); ctx.closePath(); }, '#6A3A22', { shadow: 0.4, edge: 5 });
    cut(() => { ctx.beginPath(); ctx.moveTo(wx - 95, 505); ctx.lineTo(wx - 95, 310); ctx.quadraticCurveTo(wx, 205, wx + 95, 310); ctx.lineTo(wx + 95, 505); ctx.closePath(); }, night ? '#141B3A' : '#FFE6B0', { shadow: 0, edge: 2 });
    if (night) stars(t, 10, 230, 500, 5, 0.8); ctx.strokeStyle = '#5A3020'; ctx.lineWidth = 7; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(wx + k * 38, 230); ctx.lineTo(wx + k * 38, 505); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(wx - 95, 400); ctx.lineTo(wx + 95, 400); ctx.stroke();
    if (!night) godRays(wx, 380, 1.95, 2.55, 6, 1200, '#FFE6B0', 0.2 * (o.rays ?? 1), t); }
  if (o.cot !== false) { ctx.save(); ctx.translate(o.cotX ?? 230, GY + 6); cut(P_rr(-200, -120, 400, 34, 6), '#8A5A32', { shadow: 0.4, edge: 4 }); ctx.strokeStyle = rgba('#E8D8A8', 0.8); ctx.lineWidth = 3; for (let i = -9; i <= 9; i++) { ctx.beginPath(); ctx.moveTo(i * 20, -118); ctx.lineTo(i * 20 + 12, -88); ctx.stroke(); } for (const k of [-1, 1]) cut(P_rr(k * 180 - 12, -90, 24, 96, 6), '#6A3A22', { shadow: 0.3, edge: 3 }); ctx.restore(); }
  if (night) { ctx.fillStyle = rgba('#05030A', 0.35); ctx.fillRect(-400, -400, W + 800, H + 800); } }
function shelf(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.moveTo(-170, 0); ctx.lineTo(-170, -300); ctx.arc(0, -300, 170, Math.PI, 0); ctx.lineTo(170, 0); ctx.closePath(); }, '#7A4A2A', { shadow: 0.4, edge: 4 });
  cut(P_rr(-200, -10, 400, 40, 6), '#5A3A22', { shadow: 0.3, edge: 3 }); for (let i = 0; i < 9; i++) circle(-160 + i * 40, 10, 6, i % 2 ? PT.ver : '#F2C14E'); ctx.restore(); }
function idol(x, y, s, t, alive = 0, o = {}) { // Thakur ji: Krishna as a stone murti (alive 0) that warms into the living child (alive 1)
  ctx.save(); glow(x, y - 260 * s, 300 * s, '#FFE6A0', 0.25 + 0.5 * alive); krishna(x, y, { s, t: alive ? t : 0, pose: 'flute', aura: alive });
  if (alive < 1) { ctx.globalCompositeOperation = 'source-atop'; } ctx.restore();
  if (alive < 1) { ctx.save(); ctx.globalAlpha = 0.55 * (1 - alive); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = '#808080'; ctx.fillRect(x - 220 * s, y - 1000 * s, 440 * s, 1010 * s); ctx.restore(); } }
function thali(x, y, s, full = 1, t = 0, hot = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 150, 42, 0, 0, TAU); }, '#D9A12E', { shadow: 0.4, edge: 4 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, -4, 120, 30, 0, 0, TAU); }, '#E8BE5A', { shadow: 0, edge: 2 });
  if (full > 0) { cut(() => { ctx.beginPath(); ctx.ellipse(0, -10, 90 * full, 24 * full, 0, Math.PI, TAU); ctx.ellipse(0, -10, 90 * full, 14 * full, 0, 0, Math.PI); }, '#E8C870', { shadow: 0.2, edge: 3 }); for (let i = 0; i < 18 * full; i++) circle((rnd(i) - 0.5) * 140 * full, -14 - rnd(i + 4) * 24 * full, 4, '#C8A040'); glow(-20, -30, 50, '#FFF6C0', 0.5 * full);
    if (hot) for (let i = 0; i < 3; i++) { const k = (t * 0.5 + i / 3) % 1; ctx.strokeStyle = rgba('#FFFFFF', 0.35 * (1 - k)); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-30 + i * 30, -40 - k * 160); ctx.quadraticCurveTo(-10 + i * 30 + Math.sin(t * 2 + i) * 20, -80 - k * 160, -30 + i * 30, -120 - k * 160); ctx.stroke(); } }
  ctx.restore(); }
function chulha(x, y, s, t, fire = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.moveTo(-150, 0); ctx.lineTo(-130, -120); ctx.lineTo(130, -120); ctx.lineTo(150, 0); ctx.closePath(); }, '#8A4A2A', { shadow: 0.4, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(-60, -60); ctx.arc(0, -60, 60, Math.PI, 0); ctx.lineTo(60, 0); ctx.closePath(); }, '#1A0A06', { shadow: 0, edge: 2 }); ctx.restore();
  if (fire > 0) { flames(x, y - 20 * s, 0.6 * s * fire, t); glow(x, y - 60 * s, 260 * s, '#FF9A40', 0.5 * fire); }
  ctx.save(); ctx.translate(x, y - 120 * s); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.ellipse(0, -70, 120, 90, 0, 0, TAU); }, '#3A2A22', { shadow: 0.4, edge: 4 }); cut(P_rr(-80, -170, 160, 26, 10), '#2A1A14', { shadow: 0.2, edge: 3 });
  for (let i = 0; i < 3; i++) { const k = (t * 0.4 + i / 3) % 1; ctx.strokeStyle = rgba('#FFFFFF', 0.3 * (1 - k)); ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-30 + i * 30, -180 - k * 200); ctx.quadraticCurveTo(Math.sin(t + i) * 40, -260 - k * 200, -20 + i * 30, -330 - k * 200); ctx.stroke(); } ctx.restore(); }
function girl(x, y, h, t, o = {}) { h = h < 1200 ? h * 1.3 : h; devi({ x, y, h, t, pose: o.pose || 'stand', sari: o.sari || '#E8732A', border: '#F2C14E', pallu: '#C8402A', dir: o.dir || 1, glowA: o.glow || 0 }); }
function father(x, y, h, t, o = {}) { h = h < 1200 ? h * 1.22 : h; raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#F2EEE6', sash: '#C8402A', crown: false, wrap: '#D8402A', eyes: o.eyes ?? 1, dir: o.dir || 1 }); }
function mother(x, y, h, t, o = {}) { h = h < 1200 ? h * 1.22 : h; devi({ x, y, h, t, pose: o.pose || 'stand', sari: '#2E6A4A', border: '#F2C14E', dir: o.dir || 1 }); }
function oldKarma(x, y, h, t, o = {}) { h = h < 1200 ? h * 1.22 : h; devi({ x, y, h, t, pose: o.pose || 'stand', sari: '#F2EEE6', border: '#E8732A', pallu: '#F2EEE6', hair: '#D8D4CC', dir: o.dir || 1, glowA: o.glow || 0 }); }
function sadhu(x, y, h, t, o = {}) { h = h < 1200 ? h * 1.22 : h; rishi(x, y, { s: h / 1150, t, pose: o.pose || 'stand', dir: o.dir || 1 }); }
function priest(x, y, h, t, o = {}) { h = h < 1200 ? h * 1.15 : h; raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#F2EEE6', sash: '#E8732A', crown: false, wrap: '#F2EEE6', bun: 1, dir: o.dir || 1, eyes: 1 }); }
function bal(x, y, h, t, o = {}) { krishna(x, y, { s: h / 1000, t, pose: o.pose || 'flute', aura: o.aura ?? 0.6 }); }
function jagannath(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(0, -200, 420, '#FFE6A0', 0.35 + 0.3 * (o.glow || 0));
  cut(() => { ctx.beginPath(); ctx.moveTo(-170, 0); ctx.lineTo(-150, -160); ctx.lineTo(150, -160); ctx.lineTo(170, 0); ctx.closePath(); }, '#C8402A', { shadow: 0.3, edge: 4 }); for (let i = 0; i < 7; i++) circle(-120 + i * 40, -80, 9, '#F2C14E');
  for (const k of [-1, 1]) cut(P_rr(k * 150 - 30, -300, 60, 150, 26), '#1A1414', { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-180, -160); ctx.lineTo(-200, -470); ctx.quadraticCurveTo(0, -560, 200, -470); ctx.lineTo(180, -160); ctx.closePath(); }, '#141010', { shadow: 0.4, edge: 5 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-210, -470); ctx.quadraticCurveTo(0, -600, 210, -470); ctx.lineTo(160, -560); ctx.quadraticCurveTo(0, -650, -160, -560); ctx.closePath(); }, '#C8402A', { shadow: 0.3, edge: 4 }); circle(0, -620, 26, '#F2C14E');
  for (const k of [-1, 1]) { circle(k * 85, -370, 72, '#F6F2EA'); ctx.strokeStyle = '#C8102A'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(k * 85, -370, 72, 0, TAU); ctx.stroke(); const bl = o.blink ? Math.max(0.1, Math.abs(Math.sin(t * 0.7))) : 1; ctx.save(); ctx.translate(k * 85, -370); ctx.scale(1, bl); circle(0, 0, 30, '#0A0A0A'); circle(-8, -8, 8, '#FFFFFF'); ctx.restore(); }
  cut(() => { ctx.beginPath(); ctx.moveTo(-110, -250); ctx.quadraticCurveTo(0, -170, 110, -250); ctx.quadraticCurveTo(0, -205, -110, -250); ctx.closePath(); }, '#C8102A', { shadow: 0.2, edge: 2 });
  cut(P_poly([[0, -470], [-22, -500], [0, -540], [22, -500]]), '#F6F2EA', { shadow: 0, edge: 2 });
  if (o.khichdi) { const k = o.khichdi; for (let i = 0; i < 16; i++) { const a = rnd(i) * Math.PI, rr = 90 + rnd(i + 5) * 30; circle(Math.cos(a) * rr * 0.9 - 0, -215 + Math.sin(a) * 18 + rnd(i + 9) * 14, 7 * k, '#F2E2A0'); } glow(0, -220, 130, '#FFF2C0', 0.35 * k); }
  ctx.restore(); }
function shikhara(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const c = o.col || '#E8DCC0', d = o.dk || '#C8B890';
  cut(P_rr(-300, -160, 600, 160, 6), c, { shadow: 0.4, edge: 5 }); for (let i = 0; i < 6; i++) cut(P_rr(-270 + i * 95, -130, 50, 100, 22), d, { shadow: 0, edge: 2 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-200, -160); ctx.bezierCurveTo(-210, -500, -110, -760, -40, -820); ctx.lineTo(40, -820); ctx.bezierCurveTo(110, -760, 210, -500, 200, -160); ctx.closePath(); }, c, { shadow: 0.45, edge: 5 });
  ctx.strokeStyle = rgba('#7A6A4A', 0.6); ctx.lineWidth = 4; for (let i = 1; i < 12; i++) { const yy = -160 - i * 55, ww = 200 - Math.pow(i / 12, 1.6) * 160; ctx.beginPath(); ctx.moveTo(-ww, yy); ctx.lineTo(ww, yy); ctx.stroke(); }
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -830, 70, 26, 0, 0, TAU); }, d, { shadow: 0.3, edge: 3 }); ctx.strokeStyle = '#2A3A6A'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, -900, 44, 0, TAU); ctx.stroke(); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; ctx.beginPath(); ctx.moveTo(0, -900); ctx.lineTo(Math.cos(a) * 44, -900 + Math.sin(a) * 44); ctx.stroke(); }
  ctx.strokeStyle = PT.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, -944); ctx.lineTo(0, -1080); ctx.stroke();
  cut(() => { ctx.beginPath(); ctx.moveTo(0, -1080); for (let i = 0; i <= 10; i++) ctx.lineTo(i * 18, -1080 + 30 * (i / 10) + Math.sin(t * 6 + i * 0.7) * 12); for (let i = 10; i >= 0; i--) ctx.lineTo(i * 18, -1020 + 10 * (i / 10) + Math.sin(t * 6 + i * 0.7) * 12); ctx.closePath(); }, '#C8402A', { shadow: 0.1, edge: 2 });
  if (o.lit) glow(0, -400, 500, '#FFC060', 0.3 * o.lit); ctx.restore(); }
function sea(t, y, col = '#2F5A9A') { cut(P_rr(-400, y, W + 800, H, 0), col, { shadow: 0, edge: 3 }); ctx.strokeStyle = rgba('#E8F4FF', 0.6); ctx.lineWidth = 4; for (let r = 0; r < 5; r++) for (let i = -2; i < 14; i++) { const x = i * 160 + ((t * 30 + r * 70) % 160), yy = y + 30 + r * 50; ctx.beginPath(); ctx.moveTo(x, yy); ctx.quadraticCurveTo(x + 40, yy - 14, x + 80, yy); ctx.stroke(); } }
function puri(t, mood = 'dawn', o = {}) { sky(SKY[mood]); if (mood === 'night') stars(t, 120, -100, 600, 7, 0.8); if (mood === 'dawn' || mood === 'day') sunDisc(o.sx ?? ((o.x ?? 960) > 1200 ? 380 : 1500), o.sy ?? 330, 90, t); sea(t, 880, mood === 'night' ? '#141E3A' : '#3A6AA0');
  cut(P_rr(-400, 820, W + 800, 70, 0), mood === 'night' ? '#2A2A3A' : '#E8D8A8', { shadow: 0, edge: 3 }); shikhara(o.x ?? 960, 840, o.s ?? 0.72, t, { lit: mood === 'night' ? 0.6 : 0 });
  for (const xx of [300, 520, 1400, 1640]) cut(P_rr(xx - 70, 700, 140, 130, 6), mood === 'night' ? '#3A3448' : '#D8C8A8', { shadow: 0.3, edge: 3 }); }
function sanctum(t, o = {}) { ctx.fillStyle = '#2A1410'; ctx.fillRect(-400, -400, W + 800, H + 800); paperGrain(0.05, 8); glow(W / 2, 420, 700, '#FFB050', 0.28);
  for (const x of [260, 1660]) { cut(P_rr(x - 70, 80, 140, GY - 80, 8), '#4A2A1E', { shadow: 0.4, edge: 4 }); for (let i = 0; i < 8; i++) circle(x, 140 + i * 90, 12, '#D9A12E'); }
  cut(P_rr(-400, GY, W + 800, H, 0), '#3A1E14', { shadow: 0, edge: 3 }); cut(P_rr(560, GY - 70, 800, 70, 8), '#6A3A22', { shadow: 0.3, edge: 4 });
  for (let i = 0; i < 2; i++) { diya(330 + i * 1260, GY - 10, 1.1, t, i); } }
function doorsOpen(k, col = '#6A3A1E') { if (k >= 1) return; const w = W / 2 * (1 - eio(k)); cut(P_rr(-20, -20, w + 20, H + 40, 0), col, { shadow: 0.5, edge: 6 }); cut(P_rr(W - w, -20, w + 20, H + 40, 0), col, { shadow: 0.5, edge: 6 });
  for (const x of [w - 60, W - w + 60]) circle(x, H / 2, 22, '#D9A12E'); }
function rath(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(k * (120 + i * 70), -60); ctx.rotate(t * 0.6); ctx.strokeStyle = '#5A3A22'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 60, 0, TAU); ctx.stroke(); for (let j = 0; j < 8; j++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(j * TAU / 8) * 60, Math.sin(j * TAU / 8) * 60); ctx.stroke(); } ctx.restore(); }
  cut(P_rr(-320, -200, 640, 110, 8), '#C8402A', { shadow: 0.4, edge: 5 }); for (let i = 0; i < 9; i++) cut(P_rr(-300 + i * 68, -190, 34, 90, 4), i % 2 ? '#F2C14E' : '#2E6A4A', { shadow: 0, edge: 2 });
  jagannath(0, -200, 0.55, t); cut(() => { ctx.beginPath(); ctx.moveTo(-260, -520); ctx.lineTo(0, -820); ctx.lineTo(260, -520); ctx.closePath(); }, '#C8402A', { shadow: 0.4, edge: 5 }); for (let i = 0; i < 6; i++) cut(() => { ctx.beginPath(); ctx.moveTo(-220 + i * 10, -540 - i * 50); ctx.lineTo(220 - i * 10, -540 - i * 50); ctx.lineTo(210 - i * 10, -560 - i * 50); ctx.lineTo(-210 + i * 10, -560 - i * 50); ctx.closePath(); }, i % 2 ? '#F2C14E' : '#2E6A4A', { shadow: 0, edge: 2 });
  ctx.strokeStyle = PT.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, -820); ctx.lineTo(0, -920); ctx.stroke(); cut(P_poly([[0, -920], [90, -900 + Math.sin(t * 5) * 8], [0, -880]]), '#C8402A', { shadow: 0, edge: 2 }); ctx.restore(); }
function crowd(t, y, n = 26, s = 1, col = '#3A2A3A') { for (let i = 0; i < n; i++) { const x = -60 + i * (W + 120) / n + rnd(i) * 30, h = (150 + rnd(i + 3) * 50) * s, b = Math.sin(t * 3 + i) * 4; cut(P_circ(x, y - h + b, 22 * s), col, { shadow: 0, edge: 2 }); cut(P_rr(x - 26 * s, y - h + 20 * s + b, 52 * s, h - 20 * s, 18 * s), col, { shadow: 0, edge: 2 }); if (i % 3 === 0) { ctx.strokeStyle = col; ctx.lineWidth = 8 * s; ctx.beginPath(); ctx.moveTo(x, y - h + 40 + b); ctx.lineTo(x + 20, y - h - 40 + b); ctx.stroke(); } } }
function chapterCard(title, lt, d) { const a = Math.min(clamp(lt / 0.5), clamp((3.2 - lt) / 0.6)); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = rgba('#0A0608', 0.55); ctx.fillRect(0, H - 250, W, 170);
  ctx.font = '700 72px Martel'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = '#000'; ctx.shadowBlur = 20; ctx.fillStyle = '#F6D98A'; ctx.fillText(title, W / 2, H - 165); ctx.restore(); }
function bigQ(txt, lt, x = W / 2, y = 300, col = '#FFE6A0') { ctx.save(); ctx.globalAlpha = eo(clamp(lt / 0.6)); ctx.shadowColor = '#FFB050'; ctx.shadowBlur = 40; bigText(txt, x, y, 220, col); ctx.restore(); }
function tear(x, y, lt, s = 1) { const k = (lt * 0.7) % 1; cut(() => { ctx.beginPath(); ctx.ellipse(x, y + k * 60 * s, 7 * s, 11 * s, 0, 0, TAU); }, rgba('#BFE4FF', 0.9 * (1 - k)), { shadow: 0, edge: 0 }); }
function zzz(x, y, t) { ctx.save(); ctx.font = '700 40px Martel'; for (let i = 0; i < 3; i++) { const k = (t * 0.5 + i / 3) % 1; ctx.globalAlpha = 1 - k; ctx.fillStyle = '#F6EED0'; ctx.fillText('z', x + k * 60 + i * 10, y - k * 120); } ctx.restore(); }
function fiftySix(x, y, s, t) { for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) { const xx = x + (c - 3) * 150 * s + (r % 2) * 40 * s, yy = y + r * 70 * s; cut(() => { ctx.beginPath(); ctx.ellipse(xx, yy, 60 * s, 18 * s, 0, 0, TAU); }, '#D9A12E', { shadow: 0.3, edge: 2 }); cut(() => { ctx.beginPath(); ctx.ellipse(xx, yy - 8 * s, 40 * s, 20 * s, 0, Math.PI, TAU); }, ['#E8732A', '#F6EED0', '#C8402A', '#F2C14E', '#8A4A2A', '#E8C870'][(r * 7 + c) % 6], { shadow: 0.1, edge: 2 }); } }
export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.1);
  const CH = { 10: 'भाग 1: कालवा गाँव की नन्ही करमा', 22: 'भाग 2: पहली खिचड़ी', 42: 'भाग 3: भगवान झुक गए', 56: 'भाग 4: बात दुनिया तक पहुँची', 76: 'भाग 5: साधु की सीख', 95: 'भाग 6: होठों पर खिचड़ी', 110: 'अंत: आज भी' };
  const sh = (i, note, draw, o = {}) => add({ id: 'S' + String(i + 1).padStart(3, '0'), at: cut_(i), cam: o.cam || [W / 2, H / 2], zoom: o.zoom ?? 0.07, trans: o.trans || (CH[i] ? 'dip' : 'fade'), note,
    draw: (lt, d, t) => { draw(lt, d, t); if (CH[i]) chapterCard(CH[i], lt, d); } });
  const dusk = (t) => { sky(SKY.dusk); sunDisc(1500, 640, 120, t); dunes(t, 'dusk'); };
  const home = (t, o = {}) => { interior(t, o); shelf(1180, GY - 40, 0.95, t); idol(1180, GY - 90, 0.32, t, o.alive || 0); diya(1010, GY - 60, 0.9, t); };
  // ── HOOK ──
  sh(0, 'Puri at dawn: the great temple tower against a pink sky, flag fluttering, sea glittering', (lt, d, t) => { puri(t, 'dawn'); birds(t, 400, 260, 6, '#2A2030'); vignette(0.4); }, { zoom: 0.12, cam: [960, 400] });
  cue(0.05, 'swell', { dur: 3, gain: 0.5 }); cue(0.6, 'bell', { gain: 0.6 });
  sh(1, 'rows of the 56-dish bhog on brass plates, then they dim out', (lt, d, t) => { sanctum(t); fiftySix(W / 2, 520, 1, t); ctx.fillStyle = rgba('#0A0608', 0.6 * clamp((lt - 0.6) / 0.6)); ctx.fillRect(0, 0, W, H); }, { zoom: 0.08 });
  sh(2, 'one humble plate of khichdi glowing alone in the dark sanctum', (lt, d, t) => { sanctum(t); ctx.fillStyle = rgba('#0A0608', 0.45); ctx.fillRect(0, 0, W, H); thali(W / 2, GY - 90, 2.1, 1, t); glow(W / 2, GY - 160, 300, '#FFE6A0', 0.4); }, { zoom: 0.18, cam: [960, 700] });
  sh(3, 'a big golden question mark over the temple at night', (lt, d, t) => { puri(t, 'night'); bigQ('?', lt, W / 2, 330); }, { zoom: 0.06 });
  { const w = 0.6; sh(4, 'the great sanctum doors swing open, priests with lamps step in', (lt, d, t) => { sanctum(t); jagannath(W / 2, GY - 60, 0.95, t); priest(380, GY + 30, 560, t); priest(1540, GY + 30, 560, t, { dir: -1 }); doorsOpen(clamp((lt - w) / 2.5)); }, { zoom: 0.06 }); cue(cut_(4) + w, 'thud', { gain: 0.5 }); }
  { const kw = Wd('होठों', 5) - cut_(5); sh(5, 'REVEAL: close on Lord Jagannath\'s face, grains of khichdi on his red lips', (lt, d, t) => { sanctum(t); jagannath(W / 2, 1300, 2.0, t, { khichdi: clamp((lt - kw + 0.2) / 0.5), glow: 0.5 }); flash(lt, kw, '#FFE6A0', 0.25); vignette(0.5); }, { zoom: 0.14, cam: [960, 520] }); cue(cut_(5) + kw, 'bell', { gain: 0.9 }); }
  sh(6, 'the locked temple doors under the moon; a question hangs in the air', (lt, d, t) => { puri(t, 'night'); cut(P_rr(860, 700, 200, 140, 10), '#4A2A1E', { shadow: 0.4, edge: 4 }); cut(P_rr(940, 760, 40, 20, 6), '#D9A12E', { shadow: 0, edge: 2 }); moonDisc(1550, 200, 60); vignette(0.55); }, { zoom: 0.1, cam: [960, 600] });
  sh(7, 'an old woman in white at her hut door holding a steaming plate, morning light', (lt, d, t) => { sky(SKY.dawn); sea(t, 900, '#3A6AA0'); hut(560, GY + 40, 1.3, t, { lit: 0.6 }); oldKarma(900, GY + 40, 640, t, { glow: 0.6 }); thali(960, GY - 300, 0.55, 1, t); }, { zoom: 0.1 });
  sh(8, 'a little dark child with a peacock feather runs through the dawn lanes toward the hut', (lt, d, t) => { sky(SKY.dawn); sunDisc(1600, 420, 90, t); dunes(t, 'dawn', t * 40); const k = clamp(lt / d); bal(lerp(200, 1300, k), GY + 20 + Math.abs(Math.sin(t * 9)) * -14, 520, t); hut(1600, GY + 30, 1.0, t, { lit: 0.6 }); }, { zoom: 0.06 });
  sh(9, 'Jagannath\'s gentle face fades in over the sea at sunrise', (lt, d, t) => { puri(t, 'day'); ctx.save(); ctx.globalAlpha = 0.55 * eo(clamp(lt / 1.5)); jagannath(W / 2, 980, 1.3, t, { glow: 1 }); ctx.restore(); }, { zoom: 0.08 });
  // ── PART 1 ──
  sh(10, 'Rajasthan, 17th century: endless golden dunes under a hot sky', (lt, d, t) => { sky(SKY.day); sunDisc(1500, 240, 100, t); dunes(t, 'day', t * 20); khejri(300, GY + 10, 0.9, t); }, { zoom: 0.1 });
  sh(11, 'a small village of mud huts among the dunes, smoke rising', (lt, d, t) => { sky(SKY.day); dunes(t, 'day'); for (const [x, s] of [[420, 0.8], [760, 1], [1180, 0.85], [1520, 0.7]]) hut(x, GY + 20, s, t); khejri(1750, GY + 10, 0.9, t); mist(GY - 100, 200, '#FFF6E0', 0.2, t, 2); }, { zoom: 0.1 });
  sh(12, 'Jivanram, a farmer in a red turban, walks his field at sunrise', (lt, d, t) => { sky(SKY.dawn); sunDisc(1550, 520, 110, t); dunes(t, 'dawn'); father(lerp(700, 900, clamp(lt / d)), GY + 60, 640, t, { pose: 'walk' }); }, { zoom: 0.08 });
  sh(13, 'Jivanram bows with folded hands; a soft blue Krishna glow rises behind him', (lt, d, t) => { interior(t); glow(1200, 400, 400, '#9FC4FF', 0.3); father(800, GY + 60, 660, t, { pose: 'tapas' }); idol(1200, GY - 60, 0.36, t, 0); }, { zoom: 0.1 });
  sh(14, 'the corner of the hut: a tiny Thakur ji murti in a painted niche, a diya flickering', (lt, d, t) => { home(t); }, { zoom: 0.2, cam: [1180, 600] });
  sh(15, 'father places the first morsel before Thakur ji', (lt, d, t) => { home(t); father(760, GY + 60, 640, t, { pose: 'decree' }); thali(1060, GY - 30, 0.6, 1, t); }, { zoom: 0.08 });
  sh(16, 'little Karma peeks out from behind her father, bright orange lehenga', (lt, d, t) => { home(t); father(700, GY + 60, 640, t); girl(lerp(440, 520, eo(clamp(lt / 1.2))), GY + 60, 400, t); }, { zoom: 0.1, cam: [600, 600] });
  sh(17, 'Karma sits watching every move with big curious eyes', (lt, d, t) => { home(t); girl(560, GY + 60, 420, t); father(880, GY + 60, 640, t, { pose: 'tapas' }); }, { zoom: 0.1 });
  sh(18, 'father bathes at the well, then arranges the thali', (lt, d, t) => { home(t); father(860, GY + 60, 650, t); thali(1060, GY - 30, 0.6, 1, t); glow(860, 300, 300, '#FFE6A0', 0.2); }, { zoom: 0.08 });
  sh(19, 'father, eyes closed, offers the thali: "lo Thakur ji"', (lt, d, t) => { home(t); father(880, GY + 60, 680, t, { pose: 'tapas', eyes: 0 }); thali(1070, GY - 30, 0.6, 1, t); glow(1180, 500, 260, '#FFE6A0', 0.4); }, { zoom: 0.12, cam: [1000, 500] });
  cue(cut_(19) + 0.2, 'bell', { gain: 0.5 });
  sh(20, 'the family eats together on the floor afterwards', (lt, d, t) => { home(t); father(600, GY + 60, 600, t); mother(860, GY + 60, 580, t); girl(1020, GY + 60, 400, t); }, { zoom: 0.06 });
  sh(21, 'Karma alone before the niche, thinking: "first Thakur ji, then us"', (lt, d, t) => { home(t); girl(860, GY + 60, 440, t); glow(860, 400, 200, '#FFE6A0', 0.3 * Math.sin(t * 2) + 0.3); }, { zoom: 0.14, cam: [960, 560] });
  // ── PART 2 ──
  sh(22, 'Kartik month: full moon over the dunes, diyas on every roof', (lt, d, t) => { sky(SKY.night); stars(t, 120, -100, 600, 3, 0.8); moonDisc(1500, 220, 80); dunes(t, 'night'); for (const [x, s] of [[420, 0.8], [800, 1], [1200, 0.85]]) { hut(x, GY + 20, s, t, { lit: 0.6 }); diya(x, GY - 420 * s + 120, 0.8, t, x); } }, { zoom: 0.08 });
  sh(23, 'Pushkar: ghats and a holy lake crowded with pilgrims at dawn', (lt, d, t) => { sky(SKY.dawn); sunDisc(960, 420, 100, t); water(t, 700); for (let i = 0; i < 8; i++) cut(P_rr(-40 + i * 260, 560 - (i % 2) * 40, 200, 160, 6), '#E8DCC0', { shadow: 0.3, edge: 3 }); cut(P_rr(-400, GY, W + 800, H, 0), '#C8B890', { shadow: 0, edge: 3 }); crowd(t, GY + 30, 18, 0.9, '#5A3A3A'); }, { zoom: 0.08 });
  sh(24, 'Jivanram and his wife tie bundles for the journey', (lt, d, t) => { home(t); father(700, GY + 60, 640, t); mother(980, GY + 60, 600, t, { dir: -1 }); cut(P_circ(840, GY + 10, 60), '#B8945A', { shadow: 0.3, edge: 3 }); }, { zoom: 0.08 });
  sh(25, 'little Karma stands alone in the doorway as they get ready to leave', (lt, d, t) => { sky(SKY.dawn); dunes(t, 'dawn'); hut(700, GY + 40, 1.4, t, { lit: 0.4 }); girl(700, GY + 40, 380, t); }, { zoom: 0.12, cam: [700, 600] });
  sh(26, 'father kneels and puts his hand on Karma\'s head', (lt, d, t) => { sky(SKY.dawn); dunes(t, 'dawn'); father(900, GY + 100, 640, t, { pose: 'decree', dir: -1 }); girl(700, GY + 60, 400, t); }, { zoom: 0.12, cam: [800, 520] });
  sh(27, 'close: father\'s kind face as he gives her the instruction', (lt, d, t) => { sky(SKY.dawn); father(W / 2, 1900, 1700, t); }, { zoom: 0.06, cam: [960, 420] });
  sh(28, 'Karma nods solemnly, hand on her heart, a tiny golden knot glows', (lt, d, t) => { sky(SKY.dawn); dunes(t, 'dawn'); girl(W / 2, 1500, 1100, t); glow(W / 2, 760, 90, '#FFE6A0', 0.6 * eo(clamp((lt - 1.5) / 1))); }, { zoom: 0.08, cam: [960, 500] });
  sh(29, 'before sunrise, Karma wakes in the dark hut, stars in the window', (lt, d, t) => { home(t, { night: 1 }); girl(700, GY + 60, 420, t); }, { zoom: 0.1 });
  sh(30, 'a bowl of golden bajra grain, Karma\'s small hands scooping it', (lt, d, t) => { interior(t, { rays: 0.6 }); for (let i = 0; i < 120; i++) circle(W / 2 + (rnd(i) - 0.5) * 500, GY - 80 - rnd(i + 3) * 140, 9, ['#D8B060', '#C8A040', '#E8C870'][i % 3]); cut(() => { ctx.beginPath(); ctx.ellipse(W / 2, GY - 60, 320, 70, 0, 0, Math.PI); ctx.closePath(); }, '#8A4A2A', { shadow: 0.3, edge: 4 }); }, { zoom: 0.14, cam: [960, 700] });
  sh(31, 'Karma lights the chulha, the clay pot starts to steam', (lt, d, t) => { interior(t); chulha(1100, GY + 20, 1.3, t, eo(clamp(lt / 1.2))); girl(700, GY + 60, 420, t); }, { zoom: 0.1 });
  sh(32, 'ghee pours in a golden stream into the khichdi', (lt, d, t) => { interior(t); chulha(W / 2, GY + 100, 1.8, t); const k = clamp(lt / 1.5); ctx.strokeStyle = '#F2D27A'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(W / 2 + 120, 200); ctx.quadraticCurveTo(W / 2 + 80, 300, W / 2 + 20, lerp(200, 520, k)); ctx.stroke(); glow(W / 2, 520, 200, '#FFE6A0', 0.5); }, { zoom: 0.12, cam: [960, 450] });
  sh(33, 'Karma places the full thali before the murti', (lt, d, t) => { home(t); girl(820, GY + 60, 420, t, { pose: 'serve' }); thali(1060, GY - 30, 0.6, 1, t); }, { zoom: 0.1 });
  sh(34, 'Karma, smiling, holds out the plate: "lo Thakur ji"', (lt, d, t) => { home(t); girl(860, GY + 60, 460, t, { pose: 'serve' }); thali(1060, GY - 30, 0.6, 1, t); }, { zoom: 0.14, cam: [1000, 520] });
  sh(35, 'the stone murti does not move; the steam slowly stops', (lt, d, t) => { home(t); thali(1060, GY - 30, 0.6, 1, t, clamp(1 - lt / d)); girl(760, GY + 60, 420, t); }, { zoom: 0.16, cam: [1100, 560] });
  sh(36, 'Karma waits, chin in hands, then gets an idea', (lt, d, t) => { home(t); girl(800, GY + 60, 420, t); thali(1060, GY - 30, 0.6, 1, t, 0); if (lt > d - 1.4) bigText('!', 800, 260, 120, '#F2C14E'); }, { zoom: 0.08 });
  sh(37, 'she runs and drops lumps of jaggery into the plate; still nothing', (lt, d, t) => { home(t); const k = clamp(lt / 1.2); girl(lerp(400, 880, eo(k)), GY + 60, 420, t); thali(1060, GY - 30, 0.6, 1, t, 0); for (let i = 0; i < 4; i++) cut(P_rr(1020 + i * 22, GY - 70 - clamp(lt - 1.2 - i * 0.2) * 0, 18, 14, 3), '#8A4A1A', { shadow: 0, edge: 2 }); }, { zoom: 0.08 });
  sh(38, 'close: tears well up in Karma\'s eyes', (lt, d, t) => { interior(t, { rays: 0.5 }); girl(W / 2, 1650, 1400, t); tear(900, 430, lt, 1.4); tear(1020, 430, lt + 0.4, 1.4); }, { zoom: 0.08, cam: [960, 400] });
  sh(39, 'memory: father\'s words echo, his ghostly face over the room', (lt, d, t) => { home(t); ctx.save(); ctx.globalAlpha = 0.35; father(W / 2, 1900, 1700, t); ctx.restore(); girl(700, GY + 60, 420, t); }, { zoom: 0.06 });
  sh(40, 'Karma folds her arms and sits down firmly in front of the plate', (lt, d, t) => { home(t); girl(860, GY + 80, 400, t); thali(1060, GY - 30, 0.6, 1, t, 0); }, { zoom: 0.12, cam: [960, 560] });
  sh(41, 'Karma: "jab tak tum nahi khaoge..." — determined little face', (lt, d, t) => { interior(t); girl(W / 2, 1600, 1300, t); }, { zoom: 0.1, cam: [960, 420] });
  // ── PART 3 ──
  sh(42, 'noon: hard sunlight through the window, Karma still sitting', (lt, d, t) => { home(t, { rays: 1.4 }); girl(860, GY + 80, 400, t); thali(1060, GY - 30, 0.6, 1, t, 0); }, { zoom: 0.06 });
  sh(43, 'evening: orange light, Karma holds her stomach', (lt, d, t) => { home(t, { rays: 0.6 }); ctx.fillStyle = rgba('#C8402A', 0.18); ctx.fillRect(0, 0, W, H); girl(860, GY + 80, 400, t); thali(1060, GY - 30, 0.6, 1, t, 0); }, { zoom: 0.08 });
  sh(44, 'she does not move from the plate', (lt, d, t) => { home(t, { rays: 0.3 }); ctx.fillStyle = rgba('#5A2A3A', 0.25); ctx.fillRect(0, 0, W, H); girl(860, GY + 80, 400, t); thali(1060, GY - 30, 0.6, 1, t, 0); }, { zoom: 0.12, cam: [960, 600] });
  sh(45, 'night: Karma asleep on the floor before the murti, diya burning low', (lt, d, t) => { home(t, { night: 1 }); cut(() => { ctx.beginPath(); ctx.ellipse(820, GY + 30, 200, 50, 0, 0, TAU); }, '#E8732A', { shadow: 0.3, edge: 3 }); cut(P_circ(640, GY + 10, 46), '#C89A6A', { shadow: 0.3, edge: 3 }); zzz(660, GY - 80, t); }, { zoom: 0.1 });
  sh(46, 'next dawn: a fresh plate of khichdi, Karma serves again', (lt, d, t) => { home(t); girl(820, GY + 60, 420, t, { pose: 'serve' }); thali(1060, GY - 30, 0.6, 1, t); }, { zoom: 0.08 });
  sh(47, 'Karma sits again, stubborn, eyes fixed on the murti', (lt, d, t) => { home(t); girl(860, GY + 80, 400, t); }, { zoom: 0.14, cam: [1000, 560] });
  { const w = Wd('झुकना', 48) - cut_(48); sh(48, 'the murti begins to glow; light gathers around it', (lt, d, t) => { home(t, { night: 0 }); glow(1180, 600, 400 * eo(clamp(lt / d)), '#FFE6A0', 0.6); girl(800, GY + 80, 400, t); }, { zoom: 0.16, cam: [1100, 560] }); cue(cut_(48) + w, 'swell', { dur: 2, gain: 0.5 }); }
  { const w = 0.8; sh(49, 'a burst of light from the niche; a small boy steps out', (lt, d, t) => { interior(t); shelf(1180, GY - 40, 0.95, t); godRays(1180, 500, 0, TAU, 18, 900, '#FFE6A0', 0.35 * eo(clamp(lt / 0.8)), t); const k = eo(clamp((lt - w) / 1.4)); bal(lerp(1180, 1000, k), GY + 60, 560 * Math.max(0.3, k), t, { aura: 1 }); girl(700, GY + 80, 400, t); flash(lt, w, '#FFFBEA', 0.4); }, { zoom: 0.1 }); cue(cut_(49) + w, 'bell', { gain: 0.9 }); }
  sh(50, 'close: dark-skinned child Krishna, peacock feather, mischievous smile', (lt, d, t) => { interior(t); glow(W / 2, 500, 500, '#9FC4FF', 0.35); bal(W / 2, 1900, 1800, t, { aura: 1 }); }, { zoom: 0.08, cam: [960, 400] });
  sh(51, 'Krishna, hand on tummy: "badi bhookh lagi hai"', (lt, d, t) => { home(t, { alive: 1 }); bal(1000, GY + 60, 560, t, { aura: 0.8 }); girl(700, GY + 80, 400, t); }, { zoom: 0.12, cam: [900, 520] });
  sh(52, 'Karma jumps up with joy, flowers and light around her', (lt, d, t) => { interior(t); petals(t, 0.8); girl(W / 2, GY + 60 - Math.abs(Math.sin(lt * 5)) * 40, 480, t); }, { zoom: 0.08 });
  sh(53, 'Karma feeds Krishna with her own hands', (lt, d, t) => { interior(t); glow(960, 500, 400, '#FFE6A0', 0.3); girl(760, GY + 60, 430, t, { pose: 'serve' }); bal(1100, GY + 60, 500, t); thali(940, GY - 60, 0.55, 1, t); }, { zoom: 0.12, cam: [940, 560] });
  sh(54, 'Krishna licks his fingers; the plate is empty', (lt, d, t) => { interior(t); bal(1000, GY + 60, 540, t); thali(860, GY - 30, 0.6, clamp(1 - lt / d), t, 0); girl(620, GY + 80, 400, t); }, { zoom: 0.12, cam: [900, 560] });
  sh(55, 'finally Karma takes her first bite, two days later, smiling', (lt, d, t) => { interior(t); girl(W / 2, 1600, 1300, t); glow(W / 2, 600, 300, '#FFE6A0', 0.3); }, { zoom: 0.08, cam: [960, 420] });
  // ── PART 4 ──
  sh(56, 'montage: day after day, sun rising, Karma cooking, Krishna arriving', (lt, d, t) => { sky(SKY.dawn); sunDisc(lerp(300, 1600, (lt / d)), 600 - Math.sin(lt / d * Math.PI) * 300, 90, t); dunes(t, 'dawn'); hut(960, GY + 30, 1.3, t, { lit: 0.5 }); }, { zoom: 0.06 });
  sh(57, 'Karma stirs the pot at dawn', (lt, d, t) => { interior(t); chulha(1100, GY + 20, 1.3, t); girl(760, GY + 60, 420, t); }, { zoom: 0.08 });
  sh(58, 'Krishna sits cross-legged by the thali like a hungry child, swinging his feet', (lt, d, t) => { home(t, { alive: 1 }); bal(900, GY + 60, 520, t); thali(1060, GY - 30, 0.6, 1, t); }, { zoom: 0.1 });
  sh(59, 'the parents return across the dunes at dusk with bundles', (lt, d, t) => { dusk(t); const k = clamp(lt / d); father(lerp(300, 700, k), GY + 60, 560, t, { pose: 'walk' }); mother(lerp(160, 560, k), GY + 60, 520, t); hut(1500, GY + 30, 1.0, t, { lit: 0.6 }); }, { zoom: 0.06 });
  sh(60, 'mother opens the store-room; the bajra sack is half empty', (lt, d, t) => { interior(t); mother(700, GY + 60, 600, t); cut(() => { ctx.beginPath(); ctx.ellipse(1100, GY - 60, 160, 150, 0, 0, TAU); }, '#B8945A', { shadow: 0.4, edge: 4 }); cut(P_rr(960, GY - 210 + 90, 280, 30, 10), '#8A6A3A', { shadow: 0, edge: 2 }); }, { zoom: 0.1 });
  sh(61, 'the ghee pot tipped over, almost empty', (lt, d, t) => { interior(t); cut(() => { ctx.beginPath(); ctx.ellipse(W / 2, GY - 120, 200, 200, 0, 0, TAU); }, '#8A4A2A', { shadow: 0.4, edge: 5 }); cut(() => { ctx.beginPath(); ctx.ellipse(W / 2, GY - 300, 100, 30, 0, 0, TAU); }, '#3A2010', { shadow: 0, edge: 3 }); }, { zoom: 0.12, cam: [960, 600] });
  sh(62, 'father, puzzled, asks Karma where the grain went', (lt, d, t) => { home(t); father(1000, GY + 60, 660, t, { dir: -1, pose: 'decree' }); girl(700, GY + 60, 420, t); }, { zoom: 0.1 });
  sh(63, 'Karma answers innocently, pointing at the murti', (lt, d, t) => { home(t); girl(760, GY + 60, 430, t); father(500, GY + 60, 640, t); }, { zoom: 0.1, cam: [900, 540] });
  sh(64, 'father frowns, not believing', (lt, d, t) => { sky(SKY.dusk); father(W / 2, 1900, 1700, t); }, { zoom: 0.06, cam: [960, 420] });
  sh(65, 'next dawn, father hides behind the door frame, peeking in', (lt, d, t) => { home(t); cut(P_rr(0, 0, 360, H, 0), '#5A3A22', { shadow: 0.5, edge: 5 }); father(300, GY + 60, 660, t); girl(900, GY + 60, 420, t, { pose: 'serve' }); }, { zoom: 0.08 });
  sh(66, 'father\'s hands join, tears flow down his cheeks', (lt, d, t) => { interior(t); father(W / 2, 1900, 1700, t, { pose: 'tapas' }); tear(900, 470, lt, 1.6); tear(1020, 470, lt + 0.3, 1.6); }, { zoom: 0.08, cam: [960, 420] });
  sh(67, 'through the door: Krishna eating from Karma\'s hand, golden light', (lt, d, t) => { interior(t); glow(960, 500, 600, '#FFE6A0', 0.35); girl(780, GY + 60, 430, t, { pose: 'serve' }); bal(1100, GY + 60, 520, t, { aura: 1 }); thali(940, GY - 60, 0.55, 1, t); doorsOpen(0.6, '#5A3A22'); }, { zoom: 0.1 });
  sh(68, 'news spreads: villagers whisper, travellers carry the story along desert roads', (lt, d, t) => { sky(SKY.day); dunes(t, 'day', t * 30); crowd(t, GY + 40, 14, 1, '#7A4A3A'); }, { zoom: 0.06 });
  sh(69, 'saints in Puri hear the story by the sea', (lt, d, t) => { puri(t, 'day', { x: 1400, s: 0.6 }); priest(500, GY + 60, 560, t); sadhu(760, GY + 60, 600, t, { dir: -1 }); }, { zoom: 0.08 });
  sh(70, 'a messenger hands Karma a scroll invitation', (lt, d, t) => { sky(SKY.day); dunes(t, 'day'); oldKarma(800, GY + 60, 600, t); priest(1150, GY + 60, 600, t, { dir: -1 }); cut(P_rr(940, 520, 90, 30, 14), '#F6EED0', { shadow: 0.3, edge: 3 }); }, { zoom: 0.1 });
  sh(71, 'Karma Bai, now older, at her small hut near the Puri temple', (lt, d, t) => { puri(t, 'day', { x: 1450, s: 0.62 }); hut(560, GY + 30, 1.2, t); oldKarma(880, GY + 60, 600, t); }, { zoom: 0.08 });
  sh(72, 'close: her white hair and kind wrinkled smile', (lt, d, t) => { sky(SKY.day); oldKarma(W / 2, 1900, 1700, t); }, { zoom: 0.06, cam: [960, 420] });
  sh(73, 'before bathing, she cooks khichdi first thing in the morning', (lt, d, t) => { interior(t); chulha(1100, GY + 20, 1.3, t); oldKarma(760, GY + 60, 620, t); }, { zoom: 0.08 });
  sh(74, 'at dawn a little boy slips out of the great temple and walks to her hut', (lt, d, t) => { puri(t, 'dawn', { x: 1500, s: 0.6 }); const k = clamp(lt / d); bal(lerp(1400, 700, k), GY + 60, 440, t); hut(500, GY + 30, 1.1, t, { lit: 0.6 }); }, { zoom: 0.06 });
  sh(75, 'after eating, the boy runs back toward the temple', (lt, d, t) => { puri(t, 'day', { x: 1500, s: 0.6 }); const k = clamp(lt / d); bal(lerp(600, 1350, k), GY + 60, 440, t); }, { zoom: 0.06 });
  // ── PART 5 ──
  sh(76, 'evening: a learned sadhu with a staff arrives at Karma Bai\'s hut', (lt, d, t) => { dusk(t); hut(700, GY + 30, 1.2, t, { lit: 0.6 }); sadhu(lerp(1500, 1050, eo(clamp(lt / d))), GY + 60, 640, t, { pose: 'walk', dir: -1 }); }, { zoom: 0.06 });
  sh(77, 'morning: the sadhu wakes and sees her cooking without bathing', (lt, d, t) => { interior(t); chulha(1100, GY + 20, 1.2, t); oldKarma(820, GY + 60, 620, t); sadhu(400, GY + 60, 640, t); }, { zoom: 0.08 });
  { const w = 0.3; sh(78, 'the sadhu\'s face turns red with anger', (lt, d, t) => { interior(t); ctx.fillStyle = rgba('#C8102A', 0.2 * eo(clamp(lt / 1))); ctx.fillRect(0, 0, W, H); sadhu(W / 2, 1900, 1700, t); }, { zoom: 0.08, cam: [960, 420] }); cue(cut_(78) + w, 'drum', { gain: 0.6 }); }
  sh(79, 'the sadhu points his staff and scolds her', (lt, d, t) => { interior(t); sadhu(600, GY + 60, 700, t, { pose: 'curse' }); oldKarma(1150, GY + 60, 600, t, { dir: -1 }); }, { zoom: 0.1 });
  sh(80, 'he lists the rules: bath, clean kitchen, puja, then bhog', (lt, d, t) => { interior(t); sadhu(700, GY + 60, 700, t, { pose: 'curse' }); const items = ['स्नान', 'शुद्धि', 'पूजा', 'भोग']; items.forEach((s, i) => { if (lt > 0.8 + i * 1.3) bigText(s, 1250 + (i % 2) * 260, 260 + Math.floor(i / 2) * 200, 90, '#F2C14E'); }); }, { zoom: 0.06 });
  sh(81, 'Karma Bai, frightened, joins her hands', (lt, d, t) => { interior(t); oldKarma(W / 2, GY + 60, 660, t, { pose: 'namaste' }); }, { zoom: 0.12, cam: [960, 520] });
  sh(82, 'Karma Bai, humbly: "maharaj, mujhe shastra nahi aate"', (lt, d, t) => { interior(t); oldKarma(W / 2, 1900, 1700, t, { pose: 'namaste' }); }, { zoom: 0.06, cam: [960, 420] });
  sh(83, 'next morning: she follows every rule', (lt, d, t) => { sky(SKY.dawn); sea(t, 880, '#3A6AA0'); oldKarma(W / 2, GY + 60, 600, t); }, { zoom: 0.08 });
  sh(84, 'bath at the sea, washing the kitchen, a long puja with the diya', (lt, d, t) => { interior(t); const ph = Math.floor(lt / (d / 3)); if (ph === 0) { sea(t, 600, '#3A6AA0'); oldKarma(W / 2, GY + 100, 600, t); } else if (ph === 1) { oldKarma(800, GY + 60, 600, t, { pose: 'bow' }); for (let i = 0; i < 20; i++) circle(900 + rnd(i) * 400, GY - rnd(i + 2) * 40, 10, rgba('#BFE4FF', 0.8)); } else { shelf(1180, GY - 40, 0.95, t); idol(1180, GY - 90, 0.32, t, 0); diya(1000, GY - 60, 1.4, t); oldKarma(760, GY + 60, 600, t, { pose: 'namaste' }); } }, { zoom: 0.06 });
  sh(85, 'finally the khichdi goes on the fire, sun already high', (lt, d, t) => { interior(t, { rays: 1.5 }); chulha(1100, GY + 20, 1.3, t); oldKarma(760, GY + 60, 600, t); }, { zoom: 0.08 });
  sh(86, 'meanwhile at dawn, the little boy arrives at the hut door as usual', (lt, d, t) => { sky(SKY.dawn); sea(t, 900, '#3A6AA0'); hut(800, GY + 30, 1.3, t); bal(lerp(1600, 1100, eo(clamp(lt / d))), GY + 60, 480, t); }, { zoom: 0.08 });
  sh(87, 'Krishna at the door: "maa, khichdi do na"', (lt, d, t) => { sky(SKY.dawn); hut(700, GY + 30, 1.3, t); bal(1000, GY + 60, 560, t); }, { zoom: 0.12, cam: [900, 520] });
  sh(88, 'from inside, Karma Bai calls: "ruko beta, nahaa rahi hoon"', (lt, d, t) => { interior(t); oldKarma(W / 2, GY + 60, 640, t); for (let i = 0; i < 16; i++) circle(800 + rnd(i) * 320, 300 + ((rnd(i + 1) * 500 + lt * 300) % 500), 8, rgba('#BFE4FF', 0.7)); }, { zoom: 0.08 });
  sh(89, 'Krishna sits down on the doorstep, hungry, chin on knees', (lt, d, t) => { sky(SKY.dawn); hut(800, GY + 30, 1.3, t); bal(1080, GY + 80, 420, t, { aura: 0.3 }); }, { zoom: 0.12, cam: [1000, 560] });
  sh(90, 'bells of the long puja inside; Krishna waits silently', (lt, d, t) => { sky(SKY.day); hut(800, GY + 30, 1.3, t, { lit: 0.4 }); bal(1080, GY + 80, 420, t, { aura: 0.2 }); }, { zoom: 0.08 });
  cue(cut_(90) + 0.4, 'bell', { gain: 0.4 }); cue(cut_(90) + 1.6, 'bell', { gain: 0.35 });
  sh(91, 'the sun climbs high overhead', (lt, d, t) => { sky(SKY.noon); sunDisc(W / 2, lerp(700, 160, eo(clamp(lt / d))), 120, t); sea(t, 900, '#3A6AA0'); }, { zoom: 0.05 });
  sh(92, 'at the great temple, priests gather at the closed doors for the opening', (lt, d, t) => { puri(t, 'day'); crowd(t, 1040, 22, 0.9, '#3A2A3A'); }, { zoom: 0.06 });
  sh(93, 'Krishna gulps down the khichdi in a hurry, grains on his lips', (lt, d, t) => { interior(t); bal(W / 2, GY + 60, 620, t); thali(W / 2 - 200, GY - 30, 0.7, clamp(1 - lt / d), t, 0); for (let i = 0; i < 6; i++) circle(W / 2 - 20 + i * 8, GY - 470, 6, '#F2E2A0'); }, { zoom: 0.12, cam: [960, 500] });
  sh(94, 'he runs through the lanes back to the temple, feather bouncing', (lt, d, t) => { puri(t, 'day', { x: 1500, s: 0.62 }); const k = clamp(lt / d); bal(lerp(200, 1400, k), GY + 60 - Math.abs(Math.sin(t * 10)) * 16, 460, t); }, { zoom: 0.05 });
  // ── PART 6 ──
  { const w = 0.4; sh(95, 'the sanctum doors swing open; priests with aarti plates enter', (lt, d, t) => { sanctum(t); jagannath(W / 2, GY - 60, 0.95, t); priest(380, GY + 30, 560, t); priest(1540, GY + 30, 560, t, { dir: -1 }); diya(560, GY - 240, 1, t); doorsOpen(clamp((lt - w) / 2.5)); }, { zoom: 0.06 }); cue(cut_(95) + w, 'thud', { gain: 0.5 }); }
  sh(96, 'everyone freezes, aarti plates stop mid-air', (lt, d, t) => { sanctum(t); jagannath(W / 2, GY - 60, 0.95, t); priest(420, GY + 30, 580, t); priest(1500, GY + 30, 580, t, { dir: -1 }); ctx.fillStyle = rgba('#000', 0.2); ctx.fillRect(0, 0, W, H); }, { zoom: 0.14 });
  { const kw = Wd('होठों', 97) - cut_(97); sh(97, 'CLOSE: khichdi grains on Jagannath\'s lips, glowing', (lt, d, t) => { sanctum(t); jagannath(W / 2, 1500, 2.4, t, { khichdi: clamp((lt - kw + 0.3) / 0.5), glow: 0.6 }); vignette(0.5); }, { zoom: 0.16, cam: [960, 440] }); cue(cut_(97) + kw, 'slam', { gain: 0.8 }); }
  sh(98, 'uproar: priests rush around, pointing and arguing', (lt, d, t) => { sanctum(t); jagannath(W / 2, GY - 60, 0.95, t, { khichdi: 1 }); for (let i = 0; i < 4; i++) priest(250 + i * 470 + Math.sin(t * 3 + i) * 40, GY + 40, 540, t, { dir: i < 2 ? 1 : -1 }); }, { zoom: 0.06 });
  sh(99, 'the head priest stares at the deity, baffled', (lt, d, t) => { sanctum(t); priest(W / 2, 1900, 1700, t); }, { zoom: 0.06, cam: [960, 420] });
  sh(100, 'no one has an answer; lamps flicker in the silence', (lt, d, t) => { sanctum(t); jagannath(W / 2, GY - 60, 0.95, t, { khichdi: 1 }); ctx.fillStyle = rgba('#000', 0.35); ctx.fillRect(0, 0, W, H); }, { zoom: 0.1 });
  sh(101, 'that night the head priest sleeps; a dream glow forms above him', (lt, d, t) => { sky(SKY.night); stars(t, 140, -100, 800, 11, 0.8); cut(P_rr(-400, GY, W + 800, H, 0), '#141020', { shadow: 0, edge: 3 }); cut(() => { ctx.beginPath(); ctx.ellipse(W / 2, GY + 20, 300, 50, 0, 0, TAU); }, '#F2EEE6', { shadow: 0.3, edge: 3 }); cut(P_circ(W / 2 - 250, GY, 46), '#C89A6A', { shadow: 0.3, edge: 3 }); glow(W / 2, 400, 400 * eo(clamp(lt / d)), '#FFE6A0', 0.5); zzz(W / 2 - 230, GY - 80, t); }, { zoom: 0.08 });
  sh(102, 'DREAM: Lord Jagannath appears in a golden cloud, speaking gently', (lt, d, t) => { sky(SKY.night); stars(t, 140, -100, 1100, 13, 0.8); godRays(W / 2, 500, 0, TAU, 20, 1100, '#FFE6A0', 0.25, t); jagannath(W / 2, 1000, 1.3, t, { glow: 1, blink: 1 }); }, { zoom: 0.08 });
  sh(103, 'in the dream: the sadhu\'s rules; the little boy sitting hungry at the door', (lt, d, t) => { sky(SKY.night); stars(t, 140, -100, 1100, 15, 0.6); ctx.save(); ctx.globalAlpha = 0.85; hut(700, GY + 30, 1.2, t); bal(1000, GY + 80, 420, t, { aura: 0.4 }); ctx.restore(); ctx.save(); ctx.globalAlpha = 0.4; jagannath(1500, 900, 0.9, t, { glow: 1 }); ctx.restore(); }, { zoom: 0.06 });
  sh(104, 'Jagannath, firm and loving: "let my mother be as she was"', (lt, d, t) => { sky(SKY.night); godRays(W / 2, 500, 0, TAU, 20, 1100, '#FFE6A0', 0.3, t); jagannath(W / 2, 1300, 2.0, t, { glow: 1 }); }, { zoom: 0.1, cam: [960, 460] });
  sh(105, 'at dawn the priests hurry to the sadhu and tell him everything', (lt, d, t) => { puri(t, 'dawn', { x: 1500, s: 0.6 }); sadhu(700, GY + 60, 640, t); priest(1000, GY + 60, 600, t, { dir: -1 }); priest(1200, GY + 60, 580, t, { dir: -1 }); }, { zoom: 0.08 });
  sh(106, 'the sadhu\'s eyes fill with tears', (lt, d, t) => { sky(SKY.dawn); sadhu(W / 2, 1900, 1700, t); tear(900, 470, lt, 1.6); tear(1020, 470, lt + 0.3, 1.6); }, { zoom: 0.08, cam: [960, 420] });
  sh(107, 'he runs to Karma Bai\'s hut and falls at her feet', (lt, d, t) => { sky(SKY.dawn); sea(t, 900, '#3A6AA0'); hut(500, GY + 30, 1.1, t); oldKarma(1000, GY + 60, 620, t, { dir: -1 }); const k = eo(clamp(lt / d)); sadhu(lerp(1600, 1250, k), GY + 60 + 120 * k, 640 - 160 * k, t, { pose: k > 0.8 ? 'namaste' : 'walk', dir: -1 }); }, { zoom: 0.08 });
  sh(108, 'the sadhu, folded hands: "maa, mujhe maaf kar do"', (lt, d, t) => { sky(SKY.dawn); sadhu(W / 2, 1900, 1700, t, { pose: 'namaste' }); }, { zoom: 0.06, cam: [960, 420] });
  sh(109, 'Karma Bai blesses him; golden light fills the frame', (lt, d, t) => { sky(SKY.dawn); godRays(W / 2, 300, 0, TAU, 16, 1100, '#FFE6A0', 0.3, t); oldKarma(900, GY + 60, 640, t, { glow: 1 }); sadhu(1200, GY + 160, 480, t, { pose: 'namaste', dir: -1 }); }, { zoom: 0.1 });
  cue(cut_(109) + 0.3, 'swell', { dur: 2, gain: 0.5 });
  // ── END ──
  sh(110, 'morning again: Karma Bai cooking first thing, Krishna waiting happily', (lt, d, t) => { interior(t); chulha(1150, GY + 20, 1.2, t); oldKarma(780, GY + 60, 620, t); bal(520, GY + 80, 420, t); }, { zoom: 0.08 });
  sh(111, 'Krishna eats from her plate, both laughing', (lt, d, t) => { interior(t); glow(960, 500, 600, '#FFE6A0', 0.3); oldKarma(780, GY + 60, 620, t, { glow: 0.6 }); bal(1100, GY + 60, 520, t); thali(940, GY - 60, 0.55, 1, t); }, { zoom: 0.12, cam: [940, 520] });
  sh(112, 'years pass: seasons over the hut by the sea, Karma Bai grows very old', (lt, d, t) => { const k = lt / d; sky(k < 0.33 ? SKY.dawn : k < 0.66 ? SKY.day : SKY.dusk); sea(t, 900, '#3A6AA0'); hut(700, GY + 30, 1.2, t); oldKarma(1000, GY + 60, 600 - 40 * k, t); }, { zoom: 0.05 });
  sh(113, 'the temple tower at sunrise, bells ringing', (lt, d, t) => { puri(t, 'dawn'); }, { zoom: 0.1, cam: [960, 420] });
  cue(cut_(113) + 0.3, 'bell', { gain: 0.6 });
  sh(114, 'today: a plate of khichdi offered before Jagannath at dawn', (lt, d, t) => { sanctum(t); jagannath(W / 2, GY - 60, 0.95, t); thali(W / 2, GY - 40, 0.8, 1, t); priest(500, GY + 30, 560, t); }, { zoom: 0.1 });
  sh(115, 'devotees whisper "Karma Bai ki khichdi"', (lt, d, t) => { puri(t, 'day'); crowd(t, 1060, 26, 1, '#3A2A3A'); }, { zoom: 0.06 });
  sh(116, 'a small shrine in Puri remembering Karma Bai, flowers and a lamp', (lt, d, t) => { sky(SKY.day); cut(P_rr(-400, GY, W + 800, H, 0), '#D8C8A8', { shadow: 0, edge: 3 }); shikhara(W / 2, GY + 10, 0.42, t); diya(W / 2 - 160, GY - 10, 1.2, t); petals(t, 0.5); }, { zoom: 0.1 });
  sh(117, 'Rath Yatra: the giant chariot rolls through crowds, then pauses', (lt, d, t) => { sky(SKY.day); sunDisc(300, 220, 90, t); cut(P_rr(-400, GY, W + 800, H, 0), '#C8B890', { shadow: 0, edge: 3 }); const k = clamp(lt / (d * 0.6)); rath(lerp(1500, 960, eo(k)), GY + 20, 0.9, t * (1 - k)); crowd(t, H + 40, 30, 1.2, '#3A2A3A'); }, { zoom: 0.06 });
  sh(118, 'the chariot stopped beside a small samadhi; a mother\'s ghostly smile in the sky', (lt, d, t) => { sky(SKY.dusk); cut(P_rr(-400, GY, W + 800, H, 0), '#B89878', { shadow: 0, edge: 3 }); rath(1200, GY + 20, 0.8, 0); cut(P_rr(560, GY - 80, 160, 80, 30), '#F2EEE6', { shadow: 0.3, edge: 3 }); diya(640, GY - 90, 1, t); ctx.save(); ctx.globalAlpha = 0.3; oldKarma(640, 900, 700, t, { glow: 1 }); ctx.restore(); }, { zoom: 0.08 });
  sh(119, 'back to the beginning: little Karma and child Krishna sharing khichdi', (lt, d, t) => { interior(t); glow(960, 500, 700, '#FFE6A0', 0.35); girl(780, GY + 60, 430, t); bal(1100, GY + 60, 500, t, { aura: 1 }); thali(940, GY - 60, 0.55, 1, t); petals(t, 0.5); }, { zoom: 0.1 });
  sh(120, 'Jagannath\'s face with the question "क्या भगवान भाव के भूखे हैं?"', (lt, d, t) => { sanctum(t); jagannath(W / 2, 1150, 1.4, t, { glow: 1 }); ctx.save(); ctx.globalAlpha = eo(clamp((lt - 1) / 0.6)); ctx.shadowColor = '#000'; ctx.shadowBlur = 20; bigText('क्या भगवान भाव के भूखे हैं?', W / 2, 150, 80, '#F6D98A'); ctx.restore(); }, { zoom: 0.06 });
  sh(121, '"जय जगन्नाथ" glowing over the temple', (lt, d, t) => { puri(t, 'dusk'); ctx.save(); ctx.globalAlpha = eo(clamp(lt / 0.6)); ctx.shadowColor = '#FFB050'; ctx.shadowBlur = 40; bigText('जय जगन्नाथ', W / 2, 200, 130, '#FFE6A0'); ctx.restore(); }, { zoom: 0.06 });
  sh(122, 'end card: Untold Stories, subscribe', (lt, d, t) => { sky(SKY.night); stars(t, 160, -100, 1100, 33, 0.7); ctx.save(); ctx.globalAlpha = eo(seg(lt, 0.1, 0.6)); ctx.shadowColor = rgba(A.gold, 0.8); ctx.shadowBlur = 30; bigText('Untold Stories', W / 2, 420, 150, '#F6D98A'); bigText('लाइक • सब्सक्राइब • अगली कथा जल्द', W / 2, 620, 64, '#FFFFFF'); ctx.restore(); }, { zoom: 0.04 });
  sh(123, 'end card hold', (lt, d, t) => { sky(SKY.night); stars(t, 160, -100, 1100, 33, 0.7); bigText('Untold Stories', W / 2, 420, 150, '#F6D98A'); bigText('अगली कथा, और भी अद्भुत', W / 2, 620, 64, '#FFFFFF'); }, { zoom: 0.04, trans: 'cut' });
  for (const i of Object.keys(CH)) cue(cut_(+i) + 0.1, 'swell', { dur: 1.6, gain: 0.35 });
  return { shots: S, cues: CUES };
}
