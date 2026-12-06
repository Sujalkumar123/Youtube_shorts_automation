// टीपू सुल्तान का बाघ — Tipu's Tiger (V&A). Kit from examples/nizam-heera + new: tiger, lyingSoldier, organ, crank, glassCase.
// Sources: V&A museum no. 2545(IS); siege of Seringapatam 1799.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, circle } from './core/lib.js';
import { L, Le, Wd } from './core/timing.js';
import * as K from './core/kit.js';
import { A, gradSky, paperGrain, stars, glow, rgba, godRays, mist, motes, vignette, skyline, water } from './atmos.js';
import { raja, devi, lightning, krishna, shivling, rain, rishi, warrior } from './cast.js';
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

// ---------- Bhangarh kit ----------
function fortRuin(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const col = o.col || '#6E4A36', dk = o.dk || '#4A3022';
  cut(() => { ctx.beginPath(); ctx.moveTo(-620, 0); ctx.lineTo(-520, -180); ctx.lineTo(-300, -260); ctx.lineTo(0, -300); ctx.lineTo(320, -250); ctx.lineTo(560, -170); ctx.lineTo(640, 0); ctx.closePath(); }, '#3A2A22', { shadow: 0.3, edge: 4 });
  const blocks = [[-430, -250, 160, 140], [-250, -330, 220, 200], [10, -400, 180, 260], [220, -330, 170, 170], [400, -250, 130, 110]];
  for (const [bx, by, bw, bh] of blocks) { cut(P_rr(bx, by, bw, bh, 4), col, { shadow: 0.4, edge: 4 }); for (let i = 0; i < Math.floor(bw / 30); i++) cut(P_rr(bx + 6 + i * 30, by - 22, 18, 24, 2), col, { shadow: 0, edge: 2 }); cut(P_rr(bx + bw / 2 - 18, by + bh - 70, 36, 70, 14), dk, { shadow: 0, edge: 2 }); }
  cut(() => { ctx.beginPath(); ctx.moveTo(70, -400); ctx.quadraticCurveTo(100, -520, 130, -400); ctx.closePath(); }, col, { shadow: 0.2, edge: 3 });
  ctx.restore(); }
function bats(t, n = 9, a = 1) { ctx.save(); ctx.fillStyle = rgba('#05070F', a); for (let i = 0; i < n; i++) { const k = (t * 0.12 + i / n) % 1, x = 120 + ((i * 197) % 840) + Math.sin(t * 2 + i) * 40, y = 260 + ((i * 131) % 380) - k * 120, w = 26 + (i % 3) * 8, f = Math.sin(t * 14 + i) * 0.6;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - w * 0.5, y - w * f, x - w, y + 4); ctx.quadraticCurveTo(x - w * 0.5, y + 2, x, y + 8); ctx.quadraticCurveTo(x + w * 0.5, y + 2, x + w, y + 4); ctx.quadraticCurveTo(x + w * 0.5, y - w * f, x, y); ctx.fill(); } ctx.restore(); }
function dusk(t, o = {}) { patta(o.bg || '#7A2E22', t, { ground: o.ground || '#2A1410', leaf: '#3A1E18', hill: rgba('#000000', 0.3), trees: o.trees ?? false, hills: o.hills, px: o.px }); }
function board(x, y, s, t, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-12, -40, 24, 380, 4), '#3A2A1E', { shadow: 0.3, edge: 3 }); cut(P_rr(-230, -300, 460, 290, 10), '#E8DCC2', { shadow: 0.4, edge: 6 }); cut(P_rr(-230, -300, 460, 60, 10), PT.ver, { shadow: 0, edge: 3 });
  for (let i = 0; i < 5; i++) cut(P_rr(-190, -210 + i * 36, 280 - (i % 2) * 60, 12, 6), '#5A4A3A', { shadow: 0, edge: 0 });
  circle(150, -130, 52, PT.ver); circle(150, -130, 40, '#E8DCC2'); ctx.strokeStyle = PT.ver; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(122, -158); ctx.lineTo(178, -102); ctx.stroke(); ctx.restore(); }
function house(x, y, s, roof = 1, lit = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-90, -150, 180, 150, 3), '#8A6248', { shadow: 0.35, edge: 3 });
  if (roof > 0.01) { ctx.save(); ctx.globalAlpha = roof; cut(P_poly([[-110, -150], [110, -150], [0, -230]]), '#6A3A28', { shadow: 0.2, edge: 3 }); ctx.restore(); }
  cut(P_rr(-26, -80, 52, 80, 20), lit ? rgba('#FFB050', lit) : '#2A1A12', { shadow: 0, edge: 2 }); ctx.restore(); }
function bottle(x, y, s, t, glowA = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(0, -40, 220, '#B05AFF', 0.5 * glowA);
  cut(() => { ctx.beginPath(); ctx.moveTo(-20, -150); ctx.lineTo(20, -150); ctx.lineTo(22, -110); ctx.quadraticCurveTo(70, -90, 70, -30); ctx.quadraticCurveTo(70, 20, 0, 20); ctx.quadraticCurveTo(-70, 20, -70, -30); ctx.quadraticCurveTo(-70, -90, -22, -110); ctx.closePath(); }, '#7A3FB0', { shadow: 0.3, edge: 4 });
  cut(P_rr(-26, -180, 52, 34, 8), PT.ochre, { shadow: 0, edge: 3 });
  for (let i = 0; i < 6; i++) { const a = t * 1.5 + i * 1.05, r = 110 + 20 * Math.sin(t * 2 + i); circle(Math.cos(a) * r, -40 + Math.sin(a) * r * 0.6, 7, rgba('#E9C8FF', 0.8 * glowA)); } ctx.restore(); }
function rock(x, y, r, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); cut(() => { ctx.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, rr = r * (0.82 + 0.18 * Math.sin(i * 2.3)); i ? ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); }, '#5E5248', { shadow: 0.4, edge: 5 });
  for (let i = 0; i < 4; i++) circle(Math.cos(i * 1.7) * r * 0.45, Math.sin(i * 1.7) * r * 0.45, r * 0.08, '#4A4038'); ctx.restore(); }
function tantrik(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#151018', sash: '#5A0A0A', eyes: o.eyes ?? 1, dir: o.dir || 1, crown: false, bun: true, wrap: '#120A08' }); const s = h / 1150; glow(x, y - 900 * s, 90 * s * 3, '#FF2A10', 0.25 * (o.glowE ?? 1)); }

// ---------- Kuldhara kit ----------
const DES = { sand: '#D8A65A', sandD: '#B8843E', stone: '#C8924E', stoneD: '#9A6A36', night: '#141B3A' };
function desert(t, o = {}) { patta(o.bg || '#E8B870', t, { ground: o.ground || DES.sandD, trees: false, hill: rgba('#8A5A2A', 0.25), gy: o.gy, px: o.px }); }
function sHouse(x, y, s, o = {}) { const roof = o.roof ?? 1, lit = o.lit || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-110, -170, 220, 170, 3), o.col || DES.stone, { shadow: 0.35, edge: 3 }); cut(P_rr(-118, -184, 236, 18, 3), o.dk || DES.stoneD, { shadow: 0, edge: 2 });
  if (roof > 0.01) { ctx.save(); ctx.globalAlpha = roof; cut(P_rr(-118, -214, 236, 32, 6), '#8A5A2E', { shadow: 0.2, edge: 3 }); ctx.restore(); }
  cut(P_rr(-30, -96, 60, 96, 26), o.door === 'open' ? '#120A06' : (lit ? rgba('#FFB050', lit) : '#3A2414'), { shadow: 0, edge: 2 });
  cut(P_rr(56, -136, 34, 34, 6), lit ? rgba('#FFC060', lit) : '#2A1A10', { shadow: 0, edge: 2 }); if (lit) glow(73, -119, 60, '#FFB050', 0.5 * lit);
  ctx.restore(); }
function village(t, o = {}) { const off = o.off || 0, roof = o.roof ?? 1, y0 = o.y ?? 1180;
  for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { const idx = r * 4 + i; sHouse(140 + i * 270 + r * 120 - (r ? 60 : 0), y0 - 170 + r * 190, 1.25 + r * 0.3, { roof, lit: clamp(1 - off * 1.6 + (o.wave ? -idx * 0.08 : 0)), door: o.door, col: o.col }); } }
function villager(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: o.robe || '#F2EEE6', sash: o.sash || PT.ver, eyes: o.eyes ?? 1, dir: o.dir || 1, crown: false, wrap: o.wrap || '#E8B13E' }); }
function diwan(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#3A0A16', sash: PT.ochre, eyes: 1, dir: o.dir || 1, crown: false, wrap: '#5A0A12' }); const s = h / 1150; glow(x, y - 910 * s, 200 * s, '#FF2A10', 0.35 * (o.evil ?? 1)); }
function soldier(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#5A3A2A', sash: '#2A1A10', eyes: 1, dir: o.dir || 1, crown: false, wrap: '#B5321F' }); const s = h / 1150; cut(P_rr(x + (o.dir || 1) * 130 * s - 5, y - 1250 * s, 10, 1250 * s, 3), '#4A3020', { shadow: 0.2, edge: 2 }); cut(P_poly([[x + (o.dir || 1) * 130 * s - 18, y - 1250 * s], [x + (o.dir || 1) * 130 * s + 18, y - 1250 * s], [x + (o.dir || 1) * 130 * s, y - 1330 * s]]), '#B8B8C0', { shadow: 0, edge: 2 }); }
function chulha(x, y, s, t, smoke = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(-70, -80); ctx.lineTo(70, -80); ctx.lineTo(90, 0); ctx.closePath(); }, '#7A4A2A', { shadow: 0.3, edge: 3 }); cut(P_rr(-30, -60, 60, 60, 20), '#1A0E08', { shadow: 0, edge: 2 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, -100, 80, 26, 0, 0, TAU); }, '#3A3A40', { shadow: 0.2, edge: 3 }); ctx.restore(); }
function gate(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-260, -620, 520, 620, 6), DES.stone, { shadow: 0.4, edge: 5 }); for (let i = 0; i < 8; i++) cut(P_rr(-250 + i * 64, -660, 40, 44, 3), DES.stone, { shadow: 0, edge: 2 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-130, 0); ctx.lineTo(-130, -330); ctx.quadraticCurveTo(0, -470, 130, -330); ctx.lineTo(130, 0); ctx.closePath(); }, '#05030A', { shadow: 0, edge: 3 }); ctx.restore(); }
function shake(lt, w, amp = 14, len = 0.6) { if (lt > w && lt < w + len) { const k = 1 - (lt - w) / len; ctx.translate(Math.sin(lt * 70) * amp * k, Math.cos(lt * 53) * amp * k); } }

function river(t, y, o = {}) { cut(P_rr(-40, y, 1160, 1920 - y, 0), o.col || '#1E3A5A', { shadow: 0, edge: 0 });
  ctx.strokeStyle = rgba(o.line || '#8FC4E8', 0.5); ctx.lineWidth = 5;
  for (let i = 0; i < 9; i++) { const yy = y + 40 + i * 62; ctx.beginPath(); ctx.moveTo(-40, yy); for (let x = -40; x <= 1120; x += 90) ctx.quadraticCurveTo(x + 45, yy + 16 * Math.sin(t * 1.1 + i + x / 160), x + 90, yy); ctx.stroke(); } }

function queen(x, y, h, t, o = {}) { devi({ x, y, h, t, pose: o.pose || 'stand', sari: o.sari || '#2E6A4A', border: '#E2B24A', dir: o.dir || 1, glowA: o.glowA || 0 }); if (o.ghost) glow(x, y - h * 0.6, h * 0.6, '#9FE0C0', 0.35 * o.ghost); }
function wodeyar(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#3A1A4A', sash: '#E2B24A', eyes: 1, dir: o.dir || 1 }); }
function tirumala(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#F2EEE6', sash: '#2E6A4A', eyes: o.eyes ?? 1, dir: o.dir || 1 }); }
function palace(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const c = o.col || '#C89A6A', d = o.dk || '#8A6A4A';
  cut(P_rr(-460, -300, 920, 300, 6), c, { shadow: 0.4, edge: 5 }); for (let i = 0; i < 9; i++) cut(P_rr(-430 + i * 100, -230, 50, 110, 25), d, { shadow: 0, edge: 2 });
  cut(P_rr(-120, -520, 240, 220, 6), c, { shadow: 0.4, edge: 4 }); for (const [dx, r, dy] of [[0, 120, -520], [-380, 70, -300], [380, 70, -300], [-200, 60, -300], [200, 60, -300]]) { cut(() => { ctx.beginPath(); ctx.arc(dx, dy, r, Math.PI, 0); ctx.closePath(); }, o.dome || '#B5321F', { shadow: 0.3, edge: 4 }); cut(P_rr(dx - 6, dy - r - 60, 12, 60, 3), '#E2B24A', { shadow: 0, edge: 1 }); }
  if (o.lit) for (let i = 0; i < 9; i++) glow(-405 + i * 100, -175, 50, '#FFC060', 0.5 * o.lit); ctx.restore(); }
function cradle(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#3A2010'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-200, 0); ctx.lineTo(-160, -420); ctx.lineTo(160, -420); ctx.lineTo(200, 0); ctx.stroke();
  ctx.translate(0, -420); ctx.rotate(Math.sin(t * 1.6) * 0.12 * (o.rock ?? 1)); ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(-120, 200); ctx.moveTo(60, 0); ctx.lineTo(120, 200); ctx.stroke();
  cut(() => { ctx.beginPath(); ctx.moveTo(-170, 200); ctx.quadraticCurveTo(0, 330, 170, 200); ctx.closePath(); }, o.col || '#8A3A2A', { shadow: 0.4, edge: 4 }); ctx.restore(); }
function jewels(x, y, s, t, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); glow(0, 0, 260, '#FFE6A0', 0.5);
  ctx.strokeStyle = '#E2B24A'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, -40, 150, 0.2, Math.PI - 0.2); ctx.stroke();
  for (let i = 0; i < 9; i++) { const a2 = 0.25 + i * (Math.PI - 0.5) / 8; const gx = Math.cos(a2) * 150, gy = -40 + Math.sin(a2) * 150; circle(gx, gy, 20, i % 2 ? '#C8102A' : '#2E8A5A'); circle(gx - 6, gy - 6, 6, rgba('#FFFFFF', 0.7 + 0.3 * Math.sin(t * 6 + i))); }
  cut(() => { ctx.beginPath(); ctx.moveTo(0, 110); ctx.lineTo(-40, 160); ctx.lineTo(0, 220); ctx.lineTo(40, 160); ctx.closePath(); }, '#C8102A', { shadow: 0.3, edge: 3 }); ctx.restore(); }
function whirl(x, y, r, t, a = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.38); for (let k = 0; k < 7; k++) { ctx.strokeStyle = rgba(k % 2 ? '#8FC4E8' : '#E8F4FF', a * (0.75 - k * 0.07)); ctx.lineWidth = 10 - k; ctx.beginPath(); const rr = r * (1 - k / 8); ctx.arc(0, 0, rr, t * (2 + k * 0.5) + k, t * (2 + k * 0.5) + k + 4.2); ctx.stroke(); } circle(0, 0, r * 0.12, rgba('#05101A', a)); ctx.restore(); }
function sandRise(t, y, a = 1) { cut(() => { ctx.beginPath(); ctx.moveTo(-60, H + 200); ctx.lineTo(-60, y); for (let x = -60; x <= W + 60; x += 120) ctx.quadraticCurveTo(x + 60, y - 50 - 30 * Math.sin(x * 0.01 + t), x + 120, y); ctx.lineTo(W + 60, H + 200); ctx.closePath(); }, rgba('#D8A65A', a), { shadow: 0.2, edge: 4 }); }
function sandWind(t, a = 1) { ctx.strokeStyle = rgba('#F2D29A', 0.5 * a); ctx.lineWidth = 4; for (let i = 0; i < 26; i++) { const k = (t * 0.6 + rnd(i)) % 1, x = -200 + k * 1500, y = 500 + rnd(i + 3) * 1000; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 120, y - 10); ctx.stroke(); } for (let i = 0; i < 60; i++) { const k = (t * 0.8 + rnd(i + 9)) % 1; circle(-100 + k * 1300, 600 + rnd(i + 11) * 900, 3, rgba('#F2D29A', 0.7 * a)); } }
function badge(text, a = 1) { if (/nocap/.test(location.search)) return; ctx.save(); ctx.globalAlpha = a; cut(P_rr(40, 120, 330, 84, 40), PT.ver, { shadow: 0.3, edge: 4 }); ctx.font = '800 46px Martel'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#FFF4D0'; ctx.fillText(text, 205, 166); ctx.restore(); }
function cliff(t, o = {}) { patta(o.bg || '#2A0A14', t, { ground: '#14080C', trees: false, hills: false, gy: 1900 }); river(t, o.ry || 1350, { col: o.rc || '#14263A', line: '#5A86A8' });
  cut(() => { ctx.beginPath(); ctx.moveTo(-60, 1100); ctx.lineTo(560, 1100); ctx.lineTo(640, 1250); ctx.lineTo(600, 2000); ctx.lineTo(-60, 2000); ctx.closePath(); }, '#2A1A14', { shadow: 0.4, edge: 5 }); }
const AY = { stone: '#D9C49A', stoneD: '#B59A6E', gold: '#E2B24A', night: '#141B3A' };
function hall(t, o = {}) { patta(o.bg || '#4A2A2E', t, { ground: o.ground || '#2A1812', trees: false, hills: false, gy: o.gy ?? 1260 });
  for (const x of [60, 1020]) pillar(x, 1270, 760, 1, o.col); if (o.mid !== false) { pillar(260, 1240, 640, 0.8, o.col); pillar(820, 1240, 640, 0.8, o.col); }
  cut(P_rr(-20, 380, 1120, 40, 8), AY.stoneD, { shadow: 0.2, edge: 3 }); vignette(o.vig ?? 0.55); }
function pillar(x, y, h, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-46, -h, 92, h, 6), col || AY.stone, { shadow: 0.35, edge: 4 }); cut(P_rr(-62, -h - 34, 124, 34, 6), AY.stoneD, { shadow: 0.2, edge: 3 }); cut(P_rr(-62, -24, 124, 24, 6), AY.stoneD, { shadow: 0.2, edge: 3 }); ctx.restore(); }

// ---------- Koh-i-Noor kit ----------
const KN = { vault: '#120E1A', gold: '#E2B24A', red: '#C8221E', stone: '#7A7A82', stoneD: '#4A4A54' };
// the diamond: oval cut, facets, glow; r = half width; o.red tints it blood red
function gem(x, y, r, t, o = {}) { const red = o.red || 0, pulse = 0.85 + 0.15 * Math.sin(t * 3);
  const col = red ? '#FF5A4A' : '#DFF6FF';
  glow(x, y, r * 4, red ? '#FF2A10' : '#BFE8FF', 0.55 * pulse * (o.a ?? 1)); if (o.rays) godRays(x, y, 0, TAU, 14, r * 7, red ? '#FF8A70' : '#F2FBFF', 0.14 * o.rays, t);
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0);
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.78, 0, 0, TAU); }, red ? '#B8221A' : '#BFE4F2', { shadow: 0.3, edge: 4 });
  const pts = 10; for (let i = 0; i < pts; i++) { const a0 = i / pts * TAU, a1 = (i + 1) / pts * TAU; cut(P_poly([[0, 0], [Math.cos(a0) * r * 0.92, Math.sin(a0) * r * 0.72], [Math.cos(a1) * r * 0.92, Math.sin(a1) * r * 0.72]]), i % 2 ? col : (red ? '#E03A2A' : '#9ED2EA'), { shadow: 0, edge: 1 }); }
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, r * 0.4, r * 0.3, 0, 0, TAU); }, red ? '#FF8A70' : '#FFFFFF', { shadow: 0, edge: 2 });
  const sp = (t * 1.3) % 3; if (sp < 0.4) { const k = sp / 0.4; ctx.strokeStyle = rgba('#FFFFFF', 1 - k); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-r * 0.3 - 30 * k, -r * 0.2); ctx.lineTo(r * 0.3 + 30 * k, -r * 0.2); ctx.moveTo(0, -r * 0.5 - 30 * k); ctx.lineTo(0, r * 0.1 + 30 * k); ctx.stroke(); }
  if (o.veins) { ctx.strokeStyle = rgba('#FF2A10', o.veins); ctx.lineWidth = 5; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(0, 0); let px = 0, py = 0; for (let j = 0; j < 4; j++) { px += Math.cos(i * 1.3 + j) * r * 0.25; py += Math.sin(i * 1.3 + j * 0.7) * r * 0.2; ctx.lineTo(px, py); } ctx.stroke(); } }
  ctx.restore(); }
function cushion(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 220, 60, 0, 0, TAU); }, '#7A0E1E', { shadow: 0.4, edge: 4 }); for (const k of [-1, 1]) cut(P_circ(k * 210, 10, 18), KN.gold, { shadow: 0.2, edge: 2 }); ctx.restore(); }
function beard(x, y, h, col = '#1A120C') { const s = h / 1150; cut(() => { ctx.beginPath(); ctx.moveTo(x - 62 * s, y - 900 * s); ctx.quadraticCurveTo(x - 70 * s, y - 760 * s, x, y - 700 * s); ctx.quadraticCurveTo(x + 70 * s, y - 760 * s, x + 62 * s, y - 900 * s); ctx.quadraticCurveTo(x, y - 840 * s, x - 62 * s, y - 900 * s); ctx.closePath(); }, col, { shadow: 0.2, edge: 2 }); }
function nadir(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#2A1E4A', sash: KN.red, eyes: o.eyes ?? 1, dir: o.dir || 1, crown: false, wrap: '#3A2A6A' }); beard(x, y, h); const s = h / 1150; cut(P_circ(x, y - 1010 * s, 22 * s), KN.red, { shadow: 0.2, edge: 2 }); cut(P_poly([[x - 8 * s, y - 1020 * s], [x + 30 * s, y - 1150 * s], [x + 12 * s, y - 1020 * s]]), '#F2EEE6', { shadow: 0.2, edge: 2 }); }
function sikhKing(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: o.robe || '#F2EEE6', sash: '#E8732A', eyes: o.eyes ?? 1, dir: o.dir || 1, crown: false, wrap: o.wrap || '#E8732A' }); beard(x, y, h, o.beard || '#2A2420'); }
function boyKing(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: 'stand', robe: '#F2EEE6', sash: '#E8732A', eyes: 1, dir: o.dir || 1, crown: false, wrap: '#E8B13E' }); }
function redcoat(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#A81E1E', sash: '#F2EEE6', eyes: 1, dir: o.dir || 1, crown: false, wrap: '#141414' }); }
function brKing(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#5A0E2A', sash: '#E2B24A', eyes: o.eyes ?? 1, dir: o.dir || 1 }); const s = h / 1150; cut(P_rr(x - 150 * s, y - 760 * s, 300 * s, 40 * s, 10 * s), '#F2EEE6', { shadow: 0.2, edge: 2 }); }
function qCrown(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(0, -160, 360, '#FFE6A0', 0.3);
  cut(P_rr(-200, -60, 400, 70, 16), '#E2B24A', { shadow: 0.4, edge: 4 }); for (let i = 0; i < 7; i++) circle(-170 + i * 57, -25, 10, i % 2 ? '#C8221E' : '#2E6AB8');
  for (const a of [-1, -0.4, 0.4, 1]) { ctx.strokeStyle = '#E2B24A'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(a * 190, -60); ctx.quadraticCurveTo(a * 150, -330, 0, -330); ctx.stroke(); }
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -150, 170, 120, 0, Math.PI, TAU); ctx.closePath(); }, '#6A0E2A', { shadow: 0, edge: 2 }); cut(P_circ(0, -350, 28), '#E2B24A', { shadow: 0.2, edge: 3 }); cut(P_rr(-6, -420, 12, 70, 4), '#E2B24A', { shadow: 0, edge: 2 }); cut(P_rr(-30, -395, 60, 12, 4), '#E2B24A', { shadow: 0, edge: 2 });
  cut(P_poly([[-50, -70], [0, -170], [50, -70]]), '#E2B24A', { shadow: 0.2, edge: 3 });
  if (o.gem !== false) gem(0, -115, 34, t, { a: 1 }); else { cut(() => { ctx.beginPath(); ctx.ellipse(0, -115, 34, 26, 0, 0, TAU); }, '#1A0A0A', { shadow: 0, edge: 3 }); }
  ctx.restore(); }
function tower(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-300, -620, 600, 620, 4), KN.stone, { shadow: 0.4, edge: 5 }); for (let i = 0; i < 9; i++) cut(P_rr(-290 + i * 68, -660, 40, 44, 2), KN.stone, { shadow: 0, edge: 2 });
  for (const k of [-1, 1]) { cut(P_rr(k * 300 - 60, -820, 120, 820, 4), KN.stoneD, { shadow: 0.3, edge: 4 }); cut(() => { ctx.beginPath(); ctx.moveTo(k * 300 - 70, -820); ctx.quadraticCurveTo(k * 300, -930, k * 300 + 70, -820); ctx.closePath(); }, '#3A3A44', { shadow: 0.2, edge: 3 }); }
  for (const [wx, wy] of [[-150, -460], [0, -460], [150, -460], [-150, -260], [150, -260]]) cut(P_rr(wx - 22, wy - 40, 44, 80, 20), '#141018', { shadow: 0, edge: 2 });
  cut(P_rr(-70, -200, 140, 200, 60), '#141018', { shadow: 0, edge: 3 });
  ctx.restore(); }
function bars(x, y, w, h, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#2A2A30'; ctx.lineWidth = 18; for (let i = 0; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(x - w / 2 + i * w / 6, y - h / 2); ctx.lineTo(x - w / 2 + i * w / 6, y + h / 2); ctx.stroke(); } ctx.lineWidth = 22; for (const yy of [y - h / 2, y + h / 2]) { ctx.beginPath(); ctx.moveTo(x - w / 2 - 10, yy); ctx.lineTo(x + w / 2 + 10, yy); ctx.stroke(); } ctx.restore(); }
function vault(t, o = {}) { patta(o.bg || KN.vault, t, { trees: false, hills: false, ground: o.ground || '#0A0810', gy: o.gy ?? 1450 }); for (const x of [90, 990]) pillar(x, 1460, 1100, 1, '#3A3442'); motes(t, 30, [0, 200, 1080, 1500], '#BFE8FF', 0.5); }
function domes(t, y, col = '#3A1A1A') { for (let i = 0; i < 5; i++) { const x = 80 + i * 230, r = 80 + (i % 2) * 40; cut(P_rr(x - r, y - 160, r * 2, 160, 4), col, { shadow: 0.2, edge: 3 }); cut(() => { ctx.beginPath(); ctx.arc(x, y - 160, r, Math.PI, 0); ctx.closePath(); }, col, { shadow: 0.2, edge: 3 }); cut(P_rr(x - 4, y - 160 - r - 50, 8, 50, 2), col, { shadow: 0, edge: 1 }); } }
function chest(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(0, -80, 200, '#FFD27A', 0.4); cut(P_rr(-120, -100, 240, 100, 10), '#6A3A1E', { shadow: 0.4, edge: 4 }); for (let i = 0; i < 9; i++) circle(-90 + i * 22, -104 - (i % 3) * 10, 14, '#E8B13E'); cut(P_rr(-124, -110, 248, 18, 6), '#B8862A', { shadow: 0.2, edge: 3 }); ctx.restore(); }
function cup(x, y, s, t, tip = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(tip * 1.2); ctx.scale(s, s); cut(P_poly([[-70, -160], [70, -160], [40, -40], [-40, -40]]), '#B8862A', { shadow: 0.3, edge: 4 }); cut(P_rr(-10, -40, 20, 40, 4), '#B8862A', { shadow: 0.2, edge: 2 }); cut(P_rr(-60, -4, 120, 14, 6), '#B8862A', { shadow: 0.2, edge: 2 }); ctx.restore();
  if (tip > 0.3) for (let i = 0; i < 12; i++) { const k = ((t * 0.6 + i / 12) % 1); circle(x + 120 * s + Math.sin(i + t * 3) * 30, y - 120 * s + k * 300, 10 * (1 - k) + 3, rgba('#6AE04A', 0.8 * (1 - k))); } }
function muzzle(x, y, lt, w) { if (lt > w && lt < w + 0.25) { const k = (lt - w) / 0.25; glow(x, y, 300 * (1 - k) + 60, '#FFE08A', 0.9 * (1 - k)); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; ctx.strokeStyle = rgba('#FFF2C0', 1 - k); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 160 * (1 - k * 0.5), y + Math.sin(a) * 160 * (1 - k * 0.5)); ctx.stroke(); } } }
function stoneArch(x, y, s, fall = 0, t = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const k of [-1, 1]) cut(P_rr(k * 260 - 60, -700, 120, 700, 4), '#9A6A4A', { shadow: 0.4, edge: 4 });
  for (let i = 0; i < 9; i++) { const a = Math.PI + i / 8 * Math.PI, bx = Math.cos(a) * 260, by = -700 + Math.sin(a) * 200; const f = clamp(fall * 1.6 - i * 0.06), dy = 900 * f * f, rot = f * (i - 4) * 0.4; ctx.save(); ctx.translate(bx, by + dy); ctx.rotate(a + Math.PI / 2 + rot); cut(P_rr(-60, -40, 120, 80, 6), '#B8825A', { shadow: 0.3, edge: 3 }); ctx.restore(); }
  ctx.restore(); }
function scroll(x, y, s, t, k = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const w = 340 * k; cut(P_rr(-w, -420, w * 2, 840, 8), '#E8D4A4', { shadow: 0.4, edge: 4 }); for (const xx of [-w - 20, w - 20]) cut(P_rr(xx, -450, 40, 900, 16), '#8A5A2A', { shadow: 0.3, edge: 3 });
  ctx.strokeStyle = rgba('#5A2A10', 0.7 * k); ctx.lineWidth = 6; for (let i = 0; i < 10; i++) { const ww = w * (0.6 + 0.3 * rnd(i)); ctx.beginPath(); ctx.moveTo(-ww, -340 + i * 70); for (let xx = -ww; xx < ww; xx += 40) ctx.lineTo(xx + 20, -340 + i * 70 + 8 * Math.sin(xx + i)); ctx.stroke(); }
  ctx.restore(); }
function globe(x, y, r, t, red = 0) { glow(x, y, r * 1.6, red ? '#FF3A1A' : '#9FD0FF', 0.4); cut(P_circ(x, y, r), red ? '#5A1A1A' : '#2E5A8A', { shadow: 0.3, edge: 4 }); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); for (let i = 0; i < 5; i++) cut(() => { ctx.beginPath(); ctx.ellipse(x - r + ((i * 170 + t * 40) % (2 * r + 200)) - 100, y - r * 0.5 + i * r * 0.25, r * 0.3, r * 0.18, i, 0, TAU); }, red ? '#8A2A1A' : '#4A8A4A', { shadow: 0, edge: 2 }); ctx.restore(); }
function bigNum(txt, a, y = 420, size = 200, col = '#FFD0C0') { ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = '#FF3A2A'; ctx.shadowBlur = 40; bigText(txt, 540, y, size, col); ctx.restore(); }

// ---- Jacob Diamond kit (new) ----
const NZ = { sherwani: '#2A1A12', gold: '#E2B24A', night: '#0E0C18', wall: '#2A1E24', wood: '#5A3418', woodD: '#3A200E', paper: '#E8D9B0' };
// curled-toe Hyderabadi jutti, side view; toe to the right; o.open lifts the heel flap
function shoe(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.dir || 1), s); ctx.rotate(o.rot || 0);
  cut(() => { ctx.beginPath(); ctx.moveTo(-170, 0); ctx.lineTo(-170, -70); ctx.quadraticCurveTo(-120, -110, -40, -90); ctx.quadraticCurveTo(80, -70, 150, -40); ctx.quadraticCurveTo(230, -30, 230, -110); ctx.quadraticCurveTo(260, -30, 190, 0); ctx.closePath(); }, '#7A1E1E', { shadow: 0.4, edge: 4 });
  ctx.strokeStyle = NZ.gold; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-150, -60); ctx.quadraticCurveTo(0, -40, 160, -30); ctx.stroke();
  for (let i = 0; i < 6; i++) circle(-120 + i * 45, -50 + Math.sin(i) * 6, 6, NZ.gold);
  cut(() => { ctx.beginPath(); ctx.ellipse(-90, -82, 70, 16, -0.1, 0, TAU); }, '#14080A', { shadow: 0, edge: 2 });
  cut(P_rr(-180, -6, 380, 14, 6), '#3A1A0E', { shadow: 0.2, edge: 2 });
  ctx.restore(); }
function nizamOld(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#1E1A14', sash: NZ.gold, eyes: o.eyes ?? 1, dir: o.dir || 1, crown: false, wrap: '#E2B24A' }); beard(x, y, h, '#E8E2D6'); }
function osman(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#2A2A2E', sash: '#5A0E1E', eyes: o.eyes ?? 1, dir: o.dir || 1, crown: false, wrap: '#3A0E14' }); const s = h / 1150; cut(() => { ctx.beginPath(); ctx.ellipse(x, y - 875 * s, 44 * s, 10 * s, 0, 0, TAU); }, '#1A120C', { shadow: 0, edge: 1 }); }
function jauhari(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#101014', sash: '#3A3A44', eyes: o.eyes ?? 1, dir: o.dir || 1, crown: false, wrap: '#101014' }); beard(x, y, h, '#3A2A20'); }
function desk(y, t) { cut(P_rr(-60, y, 1200, 60, 6), NZ.wood, { shadow: 0.4, edge: 4 }); cut(P_rr(-60, y + 60, 1200, 700, 0), NZ.woodD, { shadow: 0, edge: 3 }); }
function papers(x, y, s, t, flut = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < 5; i++) { ctx.save(); ctx.rotate((i - 2) * 0.06 + flut * Math.sin(t * 9 + i) * 0.05); cut(P_rr(-220, -10 - i * 7, 440, 300, 4), i % 2 ? NZ.paper : '#F2E6C4', { shadow: 0.25, edge: 2 }); ctx.restore(); }
  ctx.strokeStyle = rgba('#5A2A10', 0.6); ctx.lineWidth = 4; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-180, 30 + i * 36 - 35); ctx.lineTo(120 - (i % 3) * 40, 30 + i * 36 - 35); ctx.stroke(); } ctx.restore(); }
function egg2(x, y, r) { cut(() => { ctx.beginPath(); ctx.ellipse(x, y, r * 0.78, r, 0, 0, TAU); }, '#F2E6CE', { shadow: 0.35, edge: 4 }); }
function room(t, o = {}) { patta(o.bg || NZ.wall, t, { trees: false, hills: false, ground: o.ground || '#140C0A', gy: o.gy ?? 1450 }); for (const x of [120, 960]) pillar(x, o.gy ?? 1450, 1150, 1, '#3A2A30');
  ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 3; i++) { const ax = 300 + i * 240; cut(() => { ctx.beginPath(); ctx.moveTo(ax - 90, 760); ctx.lineTo(ax - 90, 520); ctx.quadraticCurveTo(ax, 400, ax + 90, 520); ctx.lineTo(ax + 90, 760); ctx.closePath(); }, '#1A1014', { shadow: 0, edge: 2 }); } ctx.restore(); }

// ---------- Tipu's Tiger kit (new) ----------
const TG = { body: '#E8892A', bodyD: '#B8601A', cream: '#F6E2B8', stripe: '#1C120B', night: '#1A0A0E', wood: '#8A5A2E', woodD: '#5A361A' };
// tiger facing right, origin at its feet; o.jaw 0..1 (open), o.eye glow 0..1, o.wood 0..1 (turns to carved wood), o.open 0..1 (flank panel opens: organ pipes)
export function tiger(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.dir || 1), s);
  const wd = o.wood || 0, breathe = 1 + 0.02 * Math.sin(t * 3.2) * (1 - wd), jaw = o.jaw ?? 0.6;
  const fur = wd > 0.5 ? '#B27A42' : TG.body, furD = wd > 0.5 ? TG.woodD : TG.bodyD;
  ctx.lineCap = 'round';
  // tail
  ctx.strokeStyle = TG.stripe; ctx.lineWidth = 52; ctx.beginPath(); ctx.moveTo(-280, -300); ctx.quadraticCurveTo(-470, -330 + 30 * Math.sin(t * 2), -430, -560); ctx.stroke();
  ctx.strokeStyle = fur; ctx.lineWidth = 38; ctx.beginPath(); ctx.moveTo(-280, -300); ctx.quadraticCurveTo(-470, -330 + 30 * Math.sin(t * 2), -430, -560); ctx.stroke();
  // legs
  for (const [lx, d] of [[-220, 1], [-130, 0], [150, 1], [240, 0]]) cut(P_rr(lx - 42, -260, 84, 260, 34), d ? furD : fur, { shadow: 0.3, edge: 5 });
  for (const lx of [-220, -130, 150, 240]) cut(() => { ctx.beginPath(); ctx.ellipse(lx + 14, -14, 62, 30, 0, 0, TAU); }, fur, { shadow: 0.2, edge: 4 });
  // body
  ctx.save(); ctx.scale(1, breathe);
  const bodyP = () => { ctx.beginPath(); ctx.ellipse(0, -330, 330, 150, 0, 0, TAU); };
  cut(bodyP, fur, { shadow: 0.5, edge: 6 });
  cut(() => { ctx.beginPath(); ctx.ellipse(20, -250, 250, 60, 0, 0, TAU); }, wd > 0.5 ? '#D8B07A' : TG.cream, { shadow: 0, edge: 0 });
  ctx.save(); bodyP(); ctx.clip(); ctx.strokeStyle = TG.stripe; ctx.lineWidth = 26;
  for (let i = -5; i <= 5; i++) { ctx.beginPath(); ctx.moveTo(i * 56, -485); ctx.quadraticCurveTo(i * 56 + 30, -390, i * 56 - 10, -300); ctx.stroke(); }
  if (wd > 0) { ctx.strokeStyle = rgba('#3A200E', 0.6 * wd); ctx.lineWidth = 4; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(-340, -460 + i * 22); ctx.bezierCurveTo(-100, -470 + i * 22 + 20 * Math.sin(i), 100, -450 + i * 22, 340, -460 + i * 22); ctx.stroke(); }
    ctx.strokeStyle = rgba('#1C120B', wd); ctx.lineWidth = 7; ctx.setLineDash([18, 10]); ctx.strokeRect(-150, -420, 260, 150); ctx.setLineDash([]); }
  ctx.restore();
  // open panel: organ pipes inside the belly
  const op = o.open || 0;
  if (op > 0) { cut(P_rr(-150, -420, 260, 150, 6), '#2A1408', { shadow: 0, edge: 4 });
    for (let i = 0; i < 9; i++) { const ph = 60 + (i % 4) * 22; cut(P_rr(-135 + i * 27, -290 - ph * op, 18, ph * op, 8), '#E2B24A', { shadow: 0, edge: 2 }); }
    glow(-20, -340, 200, '#FFD27A', 0.5 * op);
    ctx.save(); ctx.translate(110, -420); ctx.rotate(-1.9 * op); cut(P_rr(0, 0, 260, 150, 6), furD, { shadow: 0.4, edge: 4 }); ctx.restore(); }
  ctx.restore();
  // crank handle on the flank
  if (o.crank != null) { const a = o.crank; ctx.save(); ctx.translate(-60, -360); cut(P_circ(0, 0, 30), '#6A6E78', { shadow: 0.2, edge: 4 }); ctx.rotate(a); cut(P_rr(-12, -12, 120, 24, 10), '#8A8E98', { shadow: 0.2, edge: 3 }); cut(P_circ(112, 0, 22), '#3A200E', { shadow: 0.2, edge: 3 }); ctx.restore(); }
  // head
  ctx.save(); ctx.translate(330, -420); ctx.rotate(0.25 + 0.04 * Math.sin(t * 5) * (o.shake || 0));
  for (const k of [-1, 1]) { cut(P_circ(k * 82, -100, 44), fur, { shadow: 0.3, edge: 5 }); cut(P_circ(k * 82, -100, 22), '#E06A6A', { shadow: 0, edge: 0 }); }
  cut(P_circ(0, 0, 135), fur, { shadow: 0.4, edge: 6 });
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 135, 0, TAU); ctx.clip(); ctx.strokeStyle = TG.stripe; ctx.lineWidth = 16;
  for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(k * 135, -40 + i * 34); ctx.lineTo(k * 80, -30 + i * 30); ctx.stroke(); }
  for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * 26, -135); ctx.lineTo(i * 18, -84); ctx.stroke(); } ctx.restore();
  cut(() => { ctx.beginPath(); ctx.ellipse(10, 60, 86, 58, 0, 0, TAU); }, TG.cream, { shadow: 0, edge: 4 });
  // jaw open: red mouth + teeth
  const jh = 20 + 70 * jaw;
  cut(() => { ctx.beginPath(); ctx.ellipse(14, 92, 62, jh * 0.7, 0, 0, TAU); }, '#7A0A10', { shadow: 0, edge: 5 });
  for (const k of [-1, 1]) { cut(P_poly([[14 + k * 40, 92 - jh * 0.6], [14 + k * 28, 92 - jh * 0.6], [14 + k * 34, 92 - jh * 0.6 + 34]]), '#FFF6E6', { shadow: 0, edge: 2 }); cut(P_poly([[14 + k * 40, 92 + jh * 0.6], [14 + k * 28, 92 + jh * 0.6], [14 + k * 34, 92 + jh * 0.6 - 30]]), '#FFF6E6', { shadow: 0, edge: 2 }); }
  cut(P_poly([[-14, 26], [40, 26], [13, 54]]), '#3A1A12', { shadow: 0, edge: 2 });
  // almond Pattachitra eyes
  for (const k of [-1, 1]) { cut(() => { ctx.beginPath(); ctx.ellipse(k * 52, -26, 30, 16, k * 0.25, 0, TAU); }, '#FFE14D', { shadow: 0, edge: 4 }); circle(k * 52 + 6, -26, 9, TG.stripe); if (o.eye) glow(k * 52, -26, 70, '#FF3A1A', o.eye); }
  ctx.restore();
  ctx.restore();
}
// red-coated British soldier lying on his back, head to the left; o.arm 0..1 raises his arm; o.scream opens his mouth
function lyingSoldier(x, y, s, t, o = {}) {
  // feet at (x,y), head to the right
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 2);
  raja({ x: 0, y: 0, h: 760 * s, t, pose: 'stand', robe: '#A81E1E', sash: '#F2EEE6', eyes: 1, crown: false, wrap: '#141414' });
  ctx.restore();
  const hx = x + 760 * s * 0.79, hy = y;
  const a = o.arm || 0, ax = hx - 230 * s, ex = ax - 30 * s, ey = hy - 60 * s - 130 * s * (0.3 + 0.7 * a);
  ctx.strokeStyle = '#A81E1E'; ctx.lineCap = 'round'; ctx.lineWidth = 46 * s; ctx.beginPath(); ctx.moveTo(ax, hy - 40 * s); ctx.lineTo(ex, ey); ctx.stroke(); circle(ex, ey, 26 * s, '#E3B08A');
  if (o.scream) cut(() => { ctx.beginPath(); ctx.ellipse(hx - 30 * s, hy + 10 * s, 14 * s, 22 * s * o.scream, 0, 0, TAU); }, '#3A0A0A', { shadow: 0, edge: 2 });
}
function crankArm(x, y, s, a) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_circ(0, 0, 40), '#6A6E78', { shadow: 0.2, edge: 4 }); ctx.rotate(a); cut(P_rr(-14, -14, 220, 28, 12), '#8A8E98', { shadow: 0.3, edge: 4 }); cut(P_rr(196, -60, 34, 120, 14), '#5A361A', { shadow: 0.3, edge: 4 }); ctx.restore(); }
function glassCase(x, y, w, h, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = rgba('#CFE8FF', 0.7); ctx.lineWidth = 10; ctx.strokeRect(x - w / 2, y - h, w, h); ctx.fillStyle = rgba('#CFE8FF', 0.06); ctx.fillRect(x - w / 2, y - h, w, h);
  ctx.strokeStyle = rgba('#FFFFFF', 0.35); ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(x - w / 2 + 60, y - h + 40); ctx.lineTo(x - w / 2 + 200, y - h + 400); ctx.stroke(); cut(P_rr(x - w / 2 - 20, y, w + 40, 60, 4), '#2A2A30', { shadow: 0.3, edge: 4 }); ctx.restore(); }
function waveRings(x, y, lt, col = '#FFD27A') { for (let i = 0; i < 3; i++) { const k = ((lt * 1.4 + i / 3) % 1); ctx.strokeStyle = rgba(col, 0.6 * (1 - k)); ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(x, y, 60 + k * 320, -0.7, 0.7); ctx.stroke(); } }
function hookScene(lt, t, o = {}) {
  room(t, { bg: o.bg || '#24080E', gy: 1450 }); glow(560, 1100, 640, '#C8221E', 0.45); ctx.save(); ctx.translate(540, 1500); ctx.scale(1.25, 1.25); ctx.translate(-540, -1500);
  tiger(330, 1430, 0.95, t, { jaw: 0.6 + 0.4 * Math.abs(Math.sin(t * 3)), eye: 0.8, shake: 1 });
  lyingSoldier(90, 1540, 1.15, t, { arm: 0.5 + 0.5 * Math.abs(Math.sin(t * 4)), scream: 0.8 + 0.2 * Math.sin(t * 9) }); ctx.restore();
  motes(t, 24, [0, 300, W, 1500], '#FF9A6A', 0.6); vignette(0.7, '#08020A');
}
export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const W_ = (w, i) => { try { const v = Wd(w, i) - cut_(i); return isFinite(v) ? v : 0.6; } catch (e) { return 0.6; } };
  const shot = (i, note, draw, o = {}) => add({ id: 'S' + String(i + 1).padStart(2, '0'), at: cut_(i), cam: o.cam || [540, 900], zoom: o.zoom ?? 0.08, capY: o.capY ?? 1640, trans: o.trans, note, draw });
  shot(0, 'HOOK (frame 0 busy): a Pattachitra tiger with open jaws and red-glowing eyes stands over a red-coated British soldier lying on his back, arm up, screaming; red glow; fast push-in, slam at 0.25 s', (lt, d, t) => {
    hookScene(lt, t); shake(lt, 0.25, 12, 0.4); flash(lt, 0.25, '#FF6A4A', 0.25, 0.4);
  }, { zoom: 0.1, cam: [560, 1200], capY: 430 });
  cue(0.25, 'slam', { gain: 0.9 });
  { const w = W_('चीख', 1);
    shot(1, 'close-up: the soldier\'s face and raised hand under the tiger\'s jaw; on "चीख़ता" a red flash and shake', (lt, d, t) => {
      room(t, { bg: '#2A0A10', gy: 1700 }); glow(540, 1000, 600, '#C8221E', 0.5);
      ctx.save(); ctx.translate(540, 1000); ctx.scale(1.8, 1.8); ctx.translate(-660, -1330); tiger(330, 1430, 0.95, t, { jaw: 1, eye: 1, shake: 1 }); lyingSoldier(150, 1520, 0.95, t, { arm: 1, scream: lt > w ? 1 : 0.5 }); ctx.restore();
      flash(lt, w, '#FF3A2A', 0.35, 0.5); shake(lt, w, 16, 0.5); vignette(0.75, '#08020A');
    }, { zoom: 0.1, cam: [540, 960], trans: 'whip', capY: 1700 });
    cue(cut_(1) + w, 'thud', { gain: 0.9 }); }
  { const w = W_('मारा', 2);
    shot(2, '1799: Srirangapatna fort walls under a blood-red sky and smoke; Tipu\'s tiger-striped turban and sword lie on the ground; big "1799" glows; on "मारा" the sun dims', (lt, d, t) => {
      battlefield(t); fortRuin(540, 1250, 1.3, t, {}); mist(1100, 400, '#5A3A3A', 0.5, t, 3, 14);
      const k = clamp((lt - w) / 0.6); ctx.fillStyle = rgba('#000000', 0.35 * k); ctx.fillRect(-300, -300, W + 600, H + 600);
      cut(() => { ctx.beginPath(); ctx.ellipse(470, 1420, 110, 60, 0, 0, TAU); }, '#E8892A', { shadow: 0.3, edge: 4 }); ctx.save(); ctx.beginPath(); ctx.ellipse(470, 1420, 110, 60, 0, 0, TAU); ctx.clip(); ctx.strokeStyle = TG.stripe; ctx.lineWidth = 14; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(470 + i * 34, 1360); ctx.lineTo(470 + i * 34 + 14, 1480); ctx.stroke(); } ctx.restore();
      ctx.save(); ctx.translate(650, 1450); ctx.rotate(-0.15); cut(P_rr(-200, -10, 400, 22, 10), '#C8CCD4', { shadow: 0.3, edge: 3 }); cut(P_rr(180, -24, 70, 50, 10), '#E2B24A', { shadow: 0.3, edge: 3 }); ctx.restore();
      bigNum('1799', clamp(lt / 0.4), 520, 230); vignette(0.65);
    }, { zoom: 0.1 });
    cue(cut_(2) + 0.1, 'drum', { gain: 0.6 }); cue(cut_(2) + w, 'thud', { gain: 0.8 }); }
  { const w = W_('लूट', 3);
    shot(3, 'night: red-coated soldiers with torches run into a domed palace gate; windows go dark one by one', (lt, d, t) => {
      nightField(t, { trees: false, bg: '#160C1E' }); moonDisc(860, 300, 60); domes(t, 1150, '#2A1E2E'); palace(540, 1300, 1.05, t, { col: '#5A4050', dk: '#2A1E2A', lit: 1 - clamp((lt - w) / 1.0) });
      for (let i = 0; i < 3; i++) { const x = lerp(-150 + i * 180, 300 + i * 180, clamp(lt / d)); redcoat(x, 1560 + i * 20, 520, t + i, { pose: 'walk' }); flames(x + 70, 1270 + i * 20, 0.35, t + i); }
      fog(t, 1400, 0.35); vignette(0.65);
    }, { zoom: 0.08 });
    cue(cut_(3) + 0.1, 'whoosh', { gain: 0.5 }); }
  { const w = W_('बाघ', 4);
    shot(4, 'dark closed room: a door creaks open, a torch beam enters; on "बाघ" two red eyes glow in the dark and a striped shape looms', (lt, d, t) => {
      room(t, { bg: '#0E080C' }); const dk = clamp((lt - 0.2) / 0.8);
      ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * clamp((lt - w) / 0.4); tiger(330, 1430, 0.95, t, { jaw: 0.3, eye: 0 }); ctx.restore();
      ctx.fillStyle = rgba('#000000', 0.7 * (1 - clamp((lt - w) / 0.5))); ctx.fillRect(-300, -300, W + 600, H + 600);
      godRays(1000, 700, Math.PI * 0.75, Math.PI * 1.05, 8, 1100 * dk, '#FFD27A', 0.15, t);
      if (lt > w) for (const k of [-1, 1]) glow(680 + k * 50, 1000, 60, '#FF2A1A', 1);
      vignette(0.75, '#050206');
    }, { zoom: 0.12, cam: [620, 1100], capY: 430 });
    cue(cut_(4) + 0.1, 'tock', { gain: 0.6 }); cue(cut_(4) + w, 'slam', { gain: 0.9 }); }
  { const w = W_('गर्दन', 5);
    shot(5, 'torchlight reveals the full tiger standing on a British soldier, its jaws at his neck; slow push-in to the jaws on "गर्दन"', (lt, d, t) => {
      hookScene(lt, t, { bg: '#2A0E10' }); godRays(1080, 600, Math.PI * 0.75, Math.PI * 1.05, 8, 1200, '#FFD27A', 0.1, t);
      ring(lt, w, 700, 1180, '#FF6A4A', 0.7, 400);
    }, { zoom: 0.18, cam: [660, 1250], capY: 430 });
    cue(cut_(5) + 0.2, 'heartbeat', { gain: 0.7 }); }
  { const w = W_('लकड़', 6);
    shot(6, 'TWIST: white flash on "लकड़ी" — the tiger freezes and turns to carved painted wood: grain lines, a dashed panel seam, eyes go dull', (lt, d, t) => {
      room(t, { bg: '#2A1A14' }); const wd = clamp((lt - w + 0.1) / 0.35); glow(540, 1100, 600, '#FFD27A', 0.25 * wd);
      tiger(330, 1430, 0.95, t * (1 - wd), { jaw: 0.7, eye: 0.8 * (1 - wd), wood: wd }); lyingSoldier(150, 1520, 0.95, t * (1 - wd));
      flash(lt, w, '#FFFBEA', 0.7, 0.6); vignette(0.6);
    }, { zoom: 0.08, cam: [560, 1150], capY: 430 });
    cue(cut_(6) + w, 'bell', { gain: 0.9 }); }
  { const w = W_('बाजा', 7);
    shot(7, 'the wooden tiger\'s belly panel swings open: golden organ pipes rise inside, glowing', (lt, d, t) => {
      room(t, { bg: '#2A1A14' }); ctx.save(); ctx.translate(540, 1150); ctx.scale(1.5, 1.5); ctx.translate(-480, -1150);
      tiger(330, 1430, 0.95, t * 0.2, { jaw: 0.7, wood: 1, open: eo(clamp((lt - 0.2) / 0.8)) }); ctx.restore();
      if (lt > w) motes(t, 30, [200, 700, 700, 1200], '#FFE6A0', 0.8); vignette(0.6);
    }, { zoom: 0.08, cam: [480, 1100], capY: 430 });
    cue(cut_(7) + 0.2, 'tock', { gain: 0.6 }); cue(cut_(7) + w, 'bell', { gain: 0.6 }); }
  { const g = W_('गुर्रा', 8), c = W_('चीख', 8);
    shot(8, 'a hand turns the crank on the tiger\'s flank; sound rings pour out of its mouth (growl), then the wooden soldier\'s arm jerks up and his mouth opens (scream)', (lt, d, t) => {
      room(t, { bg: '#2A1410' }); glow(540, 1100, 600, '#C8221E', 0.25 + 0.25 * clamp((lt - g) / 0.4));
      tiger(330, 1430, 0.95, 0, { jaw: lt > g ? 0.5 + 0.5 * Math.abs(Math.sin(t * 5)) : 0.2, wood: 1, crank: lt * 5 });
      lyingSoldier(150, 1520, 0.95, 0, { arm: lt > c ? 0.5 + 0.5 * Math.abs(Math.sin(t * 6)) : 0.1, scream: lt > c ? 1 : 0 });
      if (lt > g) waveRings(760, 1040, lt, '#FFD27A'); if (lt > c) waveRings(720, 1500, lt + 0.3, '#FF6A4A');
      shake(lt, c, 8, 0.4); vignette(0.6);
    }, { zoom: 0.1, cam: [600, 1150], capY: 430 });
    cue(cut_(8) + g, 'drum', { gain: 0.7 }); cue(cut_(8) + c, 'thud', { gain: 0.8 }); }
  { const w = W_('लंदन', 9);
    shot(9, 'a sailing ship crosses a dark sea; then the London skyline at night; the wooden tiger in its glass case with a "TROPHY" glint', (lt, d, t) => {
      const k = clamp((lt - 1.2) / 0.4);
      gradSky([[0, '#0E1428'], [0.5, '#24304A'], [1, '#3A3A4A']]); stars(t, 60, -200, 800, 7, 0.5); moonDisc(820, 320, 60);
      skyline(1150, '#141A2A', 1.1); water(t, 1250, ['#1E2A44', '#0E1424'], '#CFE8FF', 0.3);
      if (k < 1) { ctx.save(); ctx.globalAlpha = 1 - k; K.ship(lerp(-100, 700, clamp(lt / 1.6)), 1330, 1.2, Math.sin(t * 2) * 0.04); ctx.restore(); }
      if (k > 0) { ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = rgba('#0A0A10', 0.6); ctx.fillRect(-300, -300, W + 600, H + 600); glow(540, 1100, 500, '#CFE8FF', 0.3); tiger(330, 1400, 0.8, 0, { jaw: 0.6, wood: 1 }); lyingSoldier(180, 1470, 0.8, 0); glassCase(560, 1450, 900, 820); ctx.restore(); }
      vignette(0.6);
    }, { zoom: 0.08, trans: 'whip' });
    cue(cut_(9) + 0.1, 'whoosh', { gain: 0.5 }); cue(cut_(9) + w, 'bell', { gain: 0.5 }); }
  { const w = W_('हार', 10);
    shot(10, 'LOOP: a dark museum hall; the tiger in its glass case slowly comes alive - eyes glow red, jaws move - landing back on the hook composition', (lt, d, t) => {
      const k = clamp((lt - (d - 2.6)) / 1.2);
      hookScene(lt, t, { bg: '#1E080E' }); ctx.save(); ctx.globalAlpha = 1 - k; glassCase(560, 1560, 1000, 980); ctx.restore();
      if (lt < 1.4) { ctx.save(); ctx.globalAlpha = 1 - clamp(lt / 1.4); bigText('?', 860, 760, 260, '#FFD0C0'); ctx.restore(); }
    }, { zoom: 0.14, cam: [560, 1150], capY: 430 });
    cue(cut_(10) + 0.2, 'heartbeat', { gain: 0.7 }); }
  return { shots: S, cues: CUES };
}
