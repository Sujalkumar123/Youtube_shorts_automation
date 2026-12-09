// श्रीकृष्ण को भी एक श्राप मिला था — Gandhari's curse. Pattachitra-inspired cut paper.
// Mahabharata, Stri Parva 25; Mausala Parva.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, circle } from './core/lib.js';
import { L, Le, Wd } from './core/timing.js';
import * as K from './core/kit.js';
import { A, gradSky, paperGrain, stars, glow, rgba, godRays, mist, motes, vignette } from './atmos.js';
import { raja, devi, lightning, krishna, shivling, rain, rishi, vishnu, warrior, hanuman, shiva, cow, vessel, cuppedHands } from './cast.js';
import { elephant } from './animals.js';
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

function hiranya(x, y, h, t, o = {}) { if (o.aura) glow(x, y - h * 0.6, h * 0.5, '#FF3A1A', 0.3 * o.aura); raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#3A1438', sash: '#C8102A', eyes: 1, dir: o.dir || 1 });
  const hx = x, hy = y - h * 0.86, u = h / 760; ctx.save(); ctx.translate(hx, hy); ctx.scale(u, u);
  cut(() => { ctx.beginPath(); ctx.moveTo(0, 30); ctx.quadraticCurveTo(-40, 22, -62, 44); ctx.quadraticCurveTo(-74, 58, -60, 64); ctx.quadraticCurveTo(-40, 40, 0, 44); ctx.quadraticCurveTo(40, 40, 60, 64); ctx.quadraticCurveTo(74, 58, 62, 44); ctx.quadraticCurveTo(40, 22, 0, 30); ctx.closePath(); }, '#1A0A0A', { shadow: 0, edge: 1 });
  ctx.restore(); }
function prahlad(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'tapas', robe: '#F2C14E', sash: '#E8732A', crown: false, wrap: '#F6EED0', eyes: 1, dir: o.dir || 1 }); glow(x, y - h * 0.7, h * 0.4, '#9FC4FF', 0.25 + 0.1 * Math.sin(t * 3)); }
function lionHead(x, y, r, t, rage = 1) { ctx.save(); ctx.translate(x, y); for (let i = 0; i < 22; i++) { const a = i * TAU / 22 + Math.sin(t * 6 + i) * 0.04 * rage, rr = r * (1.55 + 0.12 * Math.sin(i * 1.7)); cut(P_poly([[Math.cos(a - 0.16) * r * 0.9, Math.sin(a - 0.16) * r * 0.9], [Math.cos(a) * rr, Math.sin(a) * rr], [Math.cos(a + 0.16) * r * 0.9, Math.sin(a + 0.16) * r * 0.9]]), i % 2 ? '#B8642A' : '#A8461E', { shadow: 0.2, edge: 3 }); }
  cut(P_circ(0, 0, r), '#E3A43A', { shadow: 0.3, edge: 4 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, r * 0.35, r * 0.55, r * 0.45, 0, 0, TAU); }, '#F2C46A', { shadow: 0, edge: 3 });
  for (const k of [-1, 1]) { cut(() => { ctx.beginPath(); ctx.ellipse(k * r * 0.38, -r * 0.18, r * 0.2, r * 0.13, k * -0.3, 0, TAU); }, '#FFF2B0', { shadow: 0, edge: 2 }); circle(k * r * 0.38, -r * 0.18, r * 0.08, '#C8102A'); circle(k * r * 0.38, -r * 0.18, r * 0.035, '#000'); glow(k * r * 0.38, -r * 0.18, r * 0.3, '#FF6A2A', 0.4 * rage);
    ctx.strokeStyle = PT.ink; ctx.lineWidth = r * 0.07; ctx.beginPath(); ctx.moveTo(k * r * 0.62, -r * 0.42); ctx.lineTo(k * r * 0.16, -r * 0.3); ctx.stroke(); }
  cut(P_poly([[-r * 0.16, r * 0.1], [r * 0.16, r * 0.1], [0, r * 0.28]]), '#3A1A10', { shadow: 0, edge: 2 }); const m = r * (0.22 + 0.12 * rage * (0.5 + 0.5 * Math.sin(t * 9)));
  cut(() => { ctx.beginPath(); ctx.ellipse(0, r * 0.52, r * 0.34, m, 0, 0, TAU); }, '#5A0A0A', { shadow: 0, edge: 3 }); for (const k of [-1, 1]) cut(P_poly([[k * r * 0.22, r * 0.52 - m * 0.8], [k * r * 0.14, r * 0.52 - m * 0.8], [k * r * 0.18, r * 0.52 - m * 0.2]]), '#FFFFFF', { shadow: 0, edge: 1 }); ctx.restore(); }
function narasimha(x, y, h, t, o = {}) { glow(x, y - h * 0.55, h * 0.75, '#FFB040', 0.45); raja({ x, y, h, t, pose: o.pose || 'decree', robe: '#E8A020', sash: '#C8102A', crown: false, wrap: '#E8A020', eyes: 0, dir: o.dir || 1 }); lionHead(x + (o.dir || 1) * h * 0.005, y - h * 0.86, h * 0.13, t, o.rage ?? 1); }
function pillarBreak(x, y, k, t) { if (k <= 0) { pillar(x, y, 900, 1.4, '#C8B48A'); return; } for (let i = 0; i < 2; i++) { ctx.save(); ctx.translate(x + (i ? 1 : -1) * 220 * k, y - 300 * k * (i + 0.5)); ctx.rotate((i ? 1 : -1) * 0.8 * k); cut(P_rr(-64, -620 + i * 300, 128, 300, 6), '#C8B48A', { shadow: 0.4, edge: 4 }); ctx.restore(); }
  for (let i = 0; i < 26; i++) { const a = rnd(i) * TAU, d = (200 + rnd(i + 5) * 600) * k; cut(P_rr(x + Math.cos(a) * d - 14, y - 500 + Math.sin(a) * d - 14, 28, 28, 4), '#B8A47A', { shadow: 0.2, edge: 2 }); } }
function checklist(items, lt, words, mode) { // mode 'x' (red cross) or 'v' (green tick); items appear at their word times
  ctx.save(); ctx.font = '800 56px Martel'; ctx.textBaseline = 'middle'; items.forEach((it, j) => { const a = clamp((lt - words[j]) / 0.25); if (a <= 0) return; const x = 36, y = 250 + j * 104;
    ctx.globalAlpha = a; cut(P_rr(x, y - 44, 470, 88, 44), rgba('#0A0608', 0.72), { shadow: 0.2, edge: 3 }); ctx.fillStyle = mode === 'x' ? '#FF4A3A' : '#5AE07A'; ctx.fillText(mode === 'x' ? '✗' : '✓', x + 30, y + 4); ctx.fillStyle = '#FFF4D0'; ctx.fillText(it, x + 110, y + 4); }); ctx.restore(); }
function gate(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-260, -620, 520, 620, 6), DES.stone, { shadow: 0.4, edge: 5 }); for (let i = 0; i < 8; i++) cut(P_rr(-250 + i * 64, -660, 40, 44, 3), DES.stone, { shadow: 0, edge: 2 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-130, 0); ctx.lineTo(-130, -330); ctx.quadraticCurveTo(0, -470, 130, -330); ctx.lineTo(130, 0); ctx.closePath(); }, '#05030A', { shadow: 0, edge: 3 }); ctx.restore(); }
function shake(lt, w, amp = 14, len = 0.6) { if (lt > w && lt < w + len) { const k = 1 - (lt - w) / len; ctx.translate(Math.sin(lt * 70) * amp * k, Math.cos(lt * 53) * amp * k); } }

function soldier(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#5A3A2A', sash: '#2A1A10', eyes: 1, dir: o.dir || 1, crown: false, wrap: '#B5321F' }); const s = h / 1150; cut(P_rr(x + (o.dir || 1) * 130 * s - 5, y - 1250 * s, 10, 1250 * s, 3), '#4A3020', { shadow: 0.2, edge: 2 }); cut(P_poly([[x + (o.dir || 1) * 130 * s - 18, y - 1250 * s], [x + (o.dir || 1) * 130 * s + 18, y - 1250 * s], [x + (o.dir || 1) * 130 * s, y - 1330 * s]]), '#B8B8C0', { shadow: 0, edge: 2 }); }
const DES = { sand: '#D8A65A', sandD: '#B8843E', stone: '#C8924E', stoneD: '#9A6A36', night: '#141B3A' };
function nara2(x, y, h, t, o = {}) { // Narasimha: lion head with crown, flowing mane, muscular golden body, claws
  const s = h / 1000, rage = o.rage ?? 1, pose = o.pose || 'roar', br = Math.sin(t * 2.2) * 6;
  const SK = '#E2A645', SKD = '#B87A2A', SKL = '#F4C56A', MN = ['#7A2A10', '#A8461E', '#D0662A', '#E8873A'];
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.dir || 1), s);
  glow(0, -560, 620, '#FFB040', 0.35 + 0.2 * rage);
  // mane (behind): 3 rings of flame tufts
  for (let ring = 0; ring < 3; ring++) { const n = 18 - ring * 3, R = 250 - ring * 55; for (let i = 0; i < n; i++) { const a = -Math.PI * 1.05 + (i / (n - 1)) * Math.PI * 1.1 + Math.sin(t * 3 + i) * 0.03 * rage; const len = (170 - ring * 30) * (1 + 0.15 * Math.sin(i * 2.3)) * (i > n * 0.15 && i < n * 0.85 ? 1 : 1.4);
    const bx = Math.cos(a) * R * 0.7, by = -760 + Math.sin(a) * R * 0.75, tx = Math.cos(a) * (R + len), ty = -760 + Math.sin(a) * (R + len) * 0.95 + (a > -0.3 || a < -2.8 ? 120 : 0);
    cut(() => { ctx.beginPath(); ctx.moveTo(bx - Math.sin(a) * 60, by + Math.cos(a) * 60); ctx.quadraticCurveTo((bx + tx) / 2 + Math.cos(a + 1.2) * 40, (by + ty) / 2 + Math.sin(a + 1.2) * 40, tx, ty); ctx.quadraticCurveTo((bx + tx) / 2 + Math.cos(a - 1.2) * 30, (by + ty) / 2 + Math.sin(a - 1.2) * 30, bx + Math.sin(a) * 60, by - Math.cos(a) * 60); ctx.closePath(); }, MN[ring], { shadow: 0.15, edge: 3 }); } }
  // shoulder mane falling down
  for (const k of [-1, 1]) for (let i = 0; i < 5; i++) cut(() => { const x0 = k * (90 + i * 34), y0 = -640; ctx.beginPath(); ctx.moveTo(x0 - 30 * k, y0); ctx.quadraticCurveTo(x0 + k * 70, y0 + 150 + i * 20, x0 + k * (40 + i * 10), y0 + 260 + i * 30 + Math.sin(t * 3 + i) * 8); ctx.quadraticCurveTo(x0 + k * 10, y0 + 140, x0 + 30 * k, y0); ctx.closePath(); }, MN[(i + 1) % 4], { shadow: 0.15, edge: 3 });
  // legs + dhoti
  for (const k of [-1, 1]) { cut(P_poly([[k * 40, -330], [k * 150, -330], [k * 140, -30], [k * 60, -30]]), SK, { shadow: 0.35, edge: 4 }); cut(P_rr(k * 100 - 60, -40, 120, 40, 18), SK, { shadow: 0.3, edge: 3 }); cut(P_rr(k * 100 - 50, -70, 100, 22, 8), '#D9A12E', { shadow: 0.1, edge: 2 }); }
  cut(() => { ctx.beginPath(); ctx.moveTo(-170, -430); ctx.lineTo(170, -430); ctx.quadraticCurveTo(200, -260, 165, -170); ctx.lineTo(20, -230); ctx.lineTo(-165, -170); ctx.quadraticCurveTo(-200, -260, -170, -430); ctx.closePath(); }, '#F2B826', { shadow: 0.35, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-170, -190); ctx.lineTo(20, -250); ctx.lineTo(165, -190); ctx.lineTo(160, -168); ctx.lineTo(20, -228); ctx.lineTo(-165, -168); ctx.closePath(); }, '#C8102A', { shadow: 0, edge: 2 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-30, -420); ctx.quadraticCurveTo(-60 + Math.sin(t * 2) * 15, -220, -20, -110); ctx.lineTo(20, -110); ctx.quadraticCurveTo(10, -240, 30, -420); ctx.closePath(); }, '#C8102A', { shadow: 0.2, edge: 2 });
  // torso (muscular V)
  cut(() => { ctx.beginPath(); ctx.moveTo(-210, -700 + br); ctx.quadraticCurveTo(-240, -600, -150, -440); ctx.lineTo(150, -440); ctx.quadraticCurveTo(240, -600, 210, -700 + br); ctx.quadraticCurveTo(0, -740 + br, -210, -700 + br); ctx.closePath(); }, SK, { shadow: 0.35, edge: 5 });
  ctx.strokeStyle = rgba(SKD, 0.8); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-150, -600 + br); ctx.quadraticCurveTo(-60, -560 + br, 0, -600 + br); ctx.quadraticCurveTo(60, -560 + br, 150, -600 + br); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -590 + br); ctx.lineTo(0, -460); ctx.moveTo(-60, -520); ctx.lineTo(60, -520); ctx.moveTo(-50, -480); ctx.lineTo(50, -480); ctx.stroke();
  cut(P_rr(-160, -450, 320, 34, 10), '#D9A12E', { shadow: 0.2, edge: 3 }); for (let i = 0; i < 7; i++) circle(-120 + i * 40, -433, 8, i % 2 ? '#C8102A' : '#2E8A5A');
  // garland (vaijayanti mala)
  for (let i = 0; i < 22; i++) { const q = i / 21, gx = lerp(-170, 170, q), gy = -690 + Math.sin(q * Math.PI) * 300 + br; circle(gx, gy, 16, i % 3 === 0 ? '#F6F2EA' : i % 3 === 1 ? '#C8102A' : '#F2B826'); }
  ctx.strokeStyle = '#F6F2EA'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-130, -700 + br); ctx.quadraticCurveTo(-20, -560, 110, -450); ctx.stroke();
  // arms
  const armUp = pose === 'roar' ? 1 : pose === 'bless' ? 0.4 : 0;
  for (const k of [-1, 1]) { const raise = k > 0 ? armUp : armUp * 0.8; const ex = k * 300, ey = lerp(-480, -760, raise), hx = k * lerp(320, 330, raise), hy = lerp(-330, -980, raise) + Math.sin(t * 4 + k) * 8 * rage;
    cut(() => { ctx.beginPath(); ctx.moveTo(k * 190, -700 + br); ctx.quadraticCurveTo(k * 290, -720, ex, ey); ctx.lineTo(ex + k * -70, ey + 40); ctx.quadraticCurveTo(k * 200, -620, k * 170, -620 + br); ctx.closePath(); }, SK, { shadow: 0.35, edge: 4 });
    cut(() => { ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(hx + k * 30, hy); ctx.lineTo(hx - k * 40, hy + 20); ctx.lineTo(ex - k * 70, ey + 40); ctx.closePath(); }, SK, { shadow: 0.35, edge: 4 });
    cut(P_rr(lerp(ex, hx, 0.75) - 40, lerp(ey, hy, 0.75) - 14, 80, 28, 10), '#D9A12E', { shadow: 0.1, edge: 2 }); cut(P_circ(hx, hy, 54), SKL, { shadow: 0.3, edge: 3 });
    for (let c = 0; c < 4; c++) { const ca = (raise > 0.5 ? -Math.PI / 2 : Math.PI / 2) + (c - 1.5) * 0.35; cut(P_poly([[hx + Math.cos(ca - 0.12) * 45, hy + Math.sin(ca - 0.12) * 45], [hx + Math.cos(ca) * 120, hy + Math.sin(ca) * 120], [hx + Math.cos(ca + 0.12) * 45, hy + Math.sin(ca + 0.12) * 45]]), '#FFF6E0', { shadow: 0.1, edge: 2 }); }
    if (o.clawGlow) glow(hx, hy, 160, '#FFE6A0', 0.5 * o.clawGlow); }
  // head
  ctx.save(); ctx.translate(0, -800 + br * 0.5); const hr = 150;
  cut(() => { ctx.beginPath(); ctx.moveTo(-hr, -40); ctx.quadraticCurveTo(-hr * 1.05, -hr * 0.9, 0, -hr * 1.05); ctx.quadraticCurveTo(hr * 1.05, -hr * 0.9, hr, -40); ctx.quadraticCurveTo(hr * 1.1, hr * 0.7, 0, hr * 1.05); ctx.quadraticCurveTo(-hr * 1.1, hr * 0.7, -hr, -40); ctx.closePath(); }, SK, { shadow: 0.35, edge: 5 });
  for (const k of [-1, 1]) cut(() => { ctx.beginPath(); ctx.ellipse(k * hr * 0.92, -hr * 0.75, 36, 50, k * 0.4, 0, TAU); }, SKD, { shadow: 0.2, edge: 3 });
  const m = 46 + 52 * rage * (0.6 + 0.4 * Math.sin(t * 8));
  cut(() => { ctx.beginPath(); ctx.ellipse(0, hr * 0.6, 88, m, 0, 0, TAU); }, '#2A0404', { shadow: 0, edge: 4 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, hr * 0.6 + m * 0.55, 46, m * 0.32, 0, 0, TAU); }, '#A8202A', { shadow: 0, edge: 0 });
  for (const k of [-1, 1]) { cut(P_poly([[k * 66, hr * 0.6 - m * 0.8], [k * 40, hr * 0.6 - m * 0.85], [k * 54, hr * 0.6 - m * 0.85 + 58]]), '#FFFFFF', { shadow: 0, edge: 2 }); cut(P_poly([[k * 62, hr * 0.6 + m * 0.85], [k * 40, hr * 0.6 + m * 0.85], [k * 52, hr * 0.6 + m * 0.85 - 44]]), '#FFFFFF', { shadow: 0, edge: 2 }); for (let z = -2; z <= 2; z++) cut(P_poly([[z * 14 - 6, hr * 0.6 - m * 0.9], [z * 14 + 6, hr * 0.6 - m * 0.9], [z * 14, hr * 0.6 - m * 0.9 + 14]]), '#F6F2EA', { shadow: 0, edge: 1 }); }
  for (const k of [-1, 1]) cut(() => { ctx.beginPath(); ctx.ellipse(k * 46, hr * 0.32, 58, 40, 0, 0, TAU); }, SKL, { shadow: 0.1, edge: 3 });
  for (const k of [-1, 1]) for (let w = 0; w < 3; w++) circle(k * (30 + w * 22), hr * 0.3 + (w % 2) * 14, 4, SKD);
  cut(() => { ctx.beginPath(); ctx.moveTo(-34, hr * 0.12); ctx.quadraticCurveTo(0, hr * 0.02, 34, hr * 0.12); ctx.quadraticCurveTo(10, hr * 0.32, 0, hr * 0.34); ctx.quadraticCurveTo(-10, hr * 0.32, -34, hr * 0.12); ctx.closePath(); }, '#3A1A10', { shadow: 0, edge: 2 });
  ctx.strokeStyle = rgba(SKD, 0.9); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-28, -hr * 0.2); ctx.quadraticCurveTo(-20, hr * 0.02, -30, hr * 0.12); ctx.moveTo(28, -hr * 0.2); ctx.quadraticCurveTo(20, hr * 0.02, 30, hr * 0.12); ctx.stroke();
  for (const k of [-1, 1]) { cut(() => { ctx.beginPath(); ctx.ellipse(k * 62, -hr * 0.22, 34, 22, k * 0.25, 0, TAU); }, '#FFF2B0', { shadow: 0, edge: 2 }); circle(k * 62, -hr * 0.22, 15, rage > 0.5 ? '#D81A1A' : '#C88A2A'); circle(k * 62, -hr * 0.22, 7, '#000'); circle(k * 58, -hr * 0.26, 4, '#FFF'); if (rage > 0.5) glow(k * 62, -hr * 0.22, 60, '#FF4A1A', 0.35 * rage);
    ctx.strokeStyle = '#3A1A10'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(k * 105, -hr * 0.45); ctx.quadraticCurveTo(k * 70, -hr * (0.5 - 0.15 * rage), k * 22, -hr * (0.32 + 0.1 * rage)); ctx.stroke(); }
  cut(P_poly([[0, -hr * 0.62], [-12, -hr * 0.5], [0, -hr * 0.38], [12, -hr * 0.5]]), '#C8102A', { shadow: 0, edge: 1 });
  for (const k of [-1, 1]) { ctx.strokeStyle = '#D9A12E'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(k * hr * 1.02, hr * 0.15, 34, 0, TAU); ctx.stroke(); circle(k * hr * 1.02, hr * 0.15 + 34, 10, '#C8102A'); }
  // crown (kirita)
  cut(() => { ctx.beginPath(); ctx.moveTo(-hr * 0.85, -hr * 0.85); ctx.lineTo(-hr * 0.7, -hr * 1.6); ctx.quadraticCurveTo(0, -hr * 2.55, hr * 0.7, -hr * 1.6); ctx.lineTo(hr * 0.85, -hr * 0.85); ctx.quadraticCurveTo(0, -hr * 1.05, -hr * 0.85, -hr * 0.85); ctx.closePath(); }, '#E8B83A', { shadow: 0.35, edge: 4 });
  cut(P_rr(-hr * 0.9, -hr * 1.02, hr * 1.8, 40, 12), '#D9A12E', { shadow: 0.2, edge: 3 }); for (let i = 0; i < 7; i++) circle(-hr * 0.75 + i * hr * 0.25, -hr * 0.98 + 4, 10, i % 2 ? '#C8102A' : '#2E8A5A');
  for (let i = 0; i < 3; i++) cut(P_poly([[(i - 1) * 60, -hr * 1.15], [(i - 1) * 60 - 30, -hr * 1.45], [(i - 1) * 60, -hr * (i === 1 ? 1.95 : 1.65)], [(i - 1) * 60 + 30, -hr * 1.45]]), i === 1 ? '#F6D06A' : '#F2C14E', { shadow: 0.1, edge: 2 });
  circle(0, -hr * 1.5, 20, '#C8102A'); circle(0, -hr * 2.45, 16, '#F6F2EA'); glow(0, -hr * 1.5, 70, '#FFE6A0', 0.4);
  ctx.restore(); ctx.restore(); }
function mura(x, y, h, t, o = {}) { glow(x, y - h * 0.6, h * 0.55, '#3AFF6A', 0.18 * (o.aura ?? 1)); raja({ x, y, h, t, pose: o.pose || 'decree', robe: '#1E3A2A', sash: '#8A1A1A', eyes: 1, dir: o.dir || 1 });
  const u = h / 760; ctx.save(); ctx.translate(x, y - h * 0.86); ctx.scale(u, u); for (const k of [-1, 1]) cut(P_poly([[k * 40, -70], [k * 70, -150], [k * 20, -80]]), '#E8E0C8', { shadow: 0.2, edge: 2 });
  cut(() => { ctx.beginPath(); ctx.moveTo(0, 30); ctx.quadraticCurveTo(-40, 22, -62, 44); ctx.quadraticCurveTo(-74, 58, -60, 64); ctx.quadraticCurveTo(-40, 40, 0, 44); ctx.quadraticCurveTo(40, 40, 60, 64); ctx.quadraticCurveTo(74, 58, 62, 44); ctx.quadraticCurveTo(40, 22, 0, 30); ctx.closePath(); }, '#0A140A', { shadow: 0, edge: 1 }); ctx.restore();
  if (o.sword) { const sx = x + (o.dir || 1) * h * 0.26, sy = y - h * 0.88; ctx.save(); ctx.translate(sx, sy); ctx.rotate((o.dir || 1) * (0.3 - 0.5 * o.sword)); cut(P_rr(-12, -h * 0.42, 24, h * 0.42, 8), '#D8DCE8', { shadow: 0.3, edge: 3 }); cut(P_rr(-40, -10, 80, 20, 6), '#D9A12E', { shadow: 0.2, edge: 2 }); ctx.restore(); } }
function ekDevi(x, y, h, t, a = 1) { glow(x, y - h * 0.55, h * 0.7, '#FFE6A0', 0.5 * a); ctx.save(); ctx.globalAlpha *= a; devi({ x, y, h, t, pose: 'boon', sari: '#C8102A', border: '#F2C14E', glowA: 1 }); ctx.restore(); }
function riceThali(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 260, 76, 0, 0, TAU); }, '#D9A12E', { shadow: 0.4, edge: 5 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, -8, 215, 56, 0, 0, TAU); }, '#E8BE5A', { shadow: 0, edge: 2 });
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -30, 170, 70, 0, Math.PI, TAU); ctx.ellipse(0, -30, 170, 30, 0, 0, Math.PI); }, '#F6F2EA', { shadow: 0.2, edge: 3 }); for (let i = 0; i < 70; i++) { const a = rnd(i) * Math.PI, r = rnd(i + 3) * 160; cut(() => { ctx.beginPath(); ctx.ellipse(Math.cos(a) * r, -30 - Math.sin(a) * r * 0.42, 9, 4, rnd(i + 7) * 3, 0, TAU); }, '#FFFFFF', { shadow: 0, edge: 1 }); }
  for (let i = 0; i < 3; i++) { const k = (t * 0.5 + i / 3) % 1; ctx.strokeStyle = rgba('#FFFFFF', 0.35 * (1 - k)); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-60 + i * 60, -100 - k * 200); ctx.quadraticCurveTo(-30 + i * 60 + Math.sin(t * 2 + i) * 30, -160 - k * 200, -60 + i * 60, -220 - k * 200); ctx.stroke(); } ctx.restore(); }
function bigX(x, y, r, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(lerp(1.6, 1, eo(k)), lerp(1.6, 1, eo(k))); ctx.globalAlpha = clamp(k * 2); ctx.strokeStyle = '#E81A1A'; ctx.lineWidth = r * 0.22; ctx.lineCap = 'round'; ctx.shadowColor = '#FF2A1A'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.moveTo(-r, -r); ctx.lineTo(r, r); ctx.moveTo(r, -r); ctx.lineTo(-r, r); ctx.stroke(); ctx.restore(); }
function cave(t, o = {}) { ctx.fillStyle = '#1A1420'; ctx.fillRect(-400, -400, W + 800, H + 800); cut(() => { ctx.beginPath(); ctx.moveTo(-100, H + 100); ctx.lineTo(-100, 300); ctx.quadraticCurveTo(540, -150, 1180, 300); ctx.lineTo(1180, H + 100); ctx.lineTo(960, H + 100); ctx.lineTo(960, 520); ctx.quadraticCurveTo(540, 120, 120, 520); ctx.lineTo(120, H + 100); ctx.closePath(); }, '#3A2E2A', { shadow: 0.4, edge: 6 });
  for (let i = 0; i < 9; i++) cut(P_poly([[100 + i * 110, 200 + (i % 3) * 30], [130 + i * 110, 320 + (i % 2) * 60], [160 + i * 110, 210 + (i % 3) * 20]]), '#2A221E', { shadow: 0.2, edge: 2 }); cut(P_rr(-100, 1450, 1300, 600, 0), '#2A221E', { shadow: 0, edge: 3 }); if (o.glow) glow(540, 1300, 700, '#FFE6A0', 0.5 * o.glow); }
function sleepingVishnu(x, y, s, t, aura = 0.5) { ctx.save(); ctx.translate(x, y); ctx.rotate(-Math.PI / 2 + 0.04); vishnu(0, 0, { s, t: 0, aura, pose: 'dhyana' }); ctx.restore(); zzzS(x + 340 * s, y - 330 * s, t); }
function zzzS(x, y, t) { ctx.save(); ctx.font = '700 60px Martel'; for (let i = 0; i < 3; i++) { const k = (t * 0.5 + i / 3) % 1; ctx.globalAlpha = 1 - k; ctx.fillStyle = '#F6EED0'; ctx.fillText('z', x + k * 80 + i * 14, y - k * 160); } ctx.restore(); }
function stalks(x0, x1, y, k, t) { for (let i = 0; i < 16; i++) { const x = lerp(x0, x1, i / 15) + rnd(i) * 20, h = (220 + rnd(i + 2) * 160) * eo(clamp(k * 1.3 - rnd(i + 5) * 0.3)); if (h <= 2) continue; const sw = Math.sin(t * 2 + i) * 12; ctx.strokeStyle = '#6A8A2A'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + sw, y - h * 0.6, x + sw * 1.6, y - h); ctx.stroke();
  for (let g = 0; g < 7; g++) cut(() => { ctx.beginPath(); ctx.ellipse(x + sw * 1.6 + (g % 2 ? 12 : -12), y - h + g * 18, 10, 6, (g % 2 ? 0.6 : -0.6), 0, TAU); }, i % 2 ? '#E8D080' : '#F2E6B0', { shadow: 0, edge: 1 }); } }
function dateCard(lt, l1, l2) { const a = eo(clamp(lt / 0.4)); ctx.save(); ctx.globalAlpha = a; cut(P_rr(240, 360, 600, 520, 40), '#F6EED0', { shadow: 0.5, edge: 6 }); cut(P_rr(240, 360, 600, 130, 40), '#C8102A', { shadow: 0, edge: 4 }); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '800 64px Martel'; ctx.fillStyle = '#FFF4D0'; ctx.fillText(l1, 540, 428); ctx.font = '800 220px Martel'; ctx.fillStyle = '#C8102A'; ctx.fillText('4', 540, 640); ctx.font = '800 56px Martel'; ctx.fillStyle = '#3A1A10'; ctx.fillText(l2, 540, 820); ctx.restore(); }

function sanctum(t, o = {}) { patta(o.bg || '#5A2418', t, { ground: o.ground || '#2A120C', trees: false, hills: false, gy: 1300 }); glow(540, 820, 700, o.warm || '#FFB060', 0.28);
  pillar(150, 1300, 1100, 1, '#B8863A'); pillar(930, 1300, 1100, 1, '#B8863A');
  ctx.save(); ctx.strokeStyle = '#D9A12E'; ctx.lineWidth = 34; ctx.beginPath(); ctx.arc(540, 520, 390, Math.PI, 0); ctx.stroke(); ctx.strokeStyle = '#7A1A10'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(540, 520, 360, Math.PI, 0); ctx.stroke(); ctx.restore();
  for (let i = 0; i < 9; i++) { const a = Math.PI + i * Math.PI / 8; cut(P_circ(540 + Math.cos(a) * 390, 520 + Math.sin(a) * 390, 22), '#F2C14E', { shadow: 0.2, edge: 2 }); } }
function pedestal(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-230, 0, 460, 70, 10), '#C8922E', { shadow: 0.4, edge: 4 }); cut(P_rr(-190, 70, 380, 60, 8), '#8A4A1E', { shadow: 0.3, edge: 3 }); cut(P_rr(-260, 130, 520, 50, 8), '#C8922E', { shadow: 0.4, edge: 4 }); ctx.restore(); }
function murti(x, y, s, t, o = {}) { pedestal(x, y, s * 1.1); krishna(x, y, { s, t: 0, pose: o.pose || 'flute', aura: o.aura ?? 0.4 }); }
function quilt(x, y, w, h, k, col = '#B5162A') { if (k <= 0) return; const yy = y - (1 - eo(k)) * 500; ctx.save(); ctx.globalAlpha = clamp(k * 3);
  const P = () => { ctx.beginPath(); ctx.moveTo(x - w / 2, yy); ctx.quadraticCurveTo(x, yy - 40, x + w / 2, yy); ctx.lineTo(x + w / 2 + 30, yy + h); ctx.quadraticCurveTo(x, yy + h + 30, x - w / 2 - 30, yy + h); ctx.closePath(); };
  cut(P, col, { shadow: 0.4, edge: 5 }); ctx.save(); P(); ctx.clip(); ctx.strokeStyle = 'rgba(255,220,140,0.55)'; ctx.lineWidth = 4; for (let i = -6; i < 12; i++) { ctx.beginPath(); ctx.moveTo(x - w + i * 70, yy); ctx.lineTo(x - w + i * 70 + h, yy + h); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + w - i * 70, yy); ctx.lineTo(x + w - i * 70 - h, yy + h); ctx.stroke(); }
  ctx.restore(); cut(P_rr(x - w / 2 - 10, yy - 14, w + 20, 34, 14), '#F2C14E', { shadow: 0.2, edge: 3 }); ctx.restore(); }
function angithi(x, y, s, t, k = 1) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(x, y); ctx.scale(s, s); glow(0, -60, 260, '#FF7A2A', 0.55);
  cut(() => { ctx.beginPath(); ctx.moveTo(-150, -70); ctx.lineTo(150, -70); ctx.quadraticCurveTo(140, 60, 0, 70); ctx.quadraticCurveTo(-140, 60, -150, -70); ctx.closePath(); }, '#3A3438', { shadow: 0.4, edge: 4 });
  for (let i = 0; i < 7; i++) cut(P_circ(-110 + i * 37, -78 + Math.sin(i * 2) * 6, 26), i % 2 ? '#FF5A1A' : '#C8301A', { shadow: 0, edge: 2 });
  cut(P_rr(-12, 60, 24, 90, 4), '#3A3438', { shadow: 0, edge: 2 }); cut(P_rr(-90, 140, 180, 22, 8), '#3A3438', { shadow: 0, edge: 2 }); ctx.restore(); if (k > 0.3) flames(x, y - 80 * s, 0.55 * s, t); }
function steam(x, y, t, n = 3, a = 0.6) { ctx.save(); ctx.strokeStyle = `rgba(255,255,255,${a})`; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const ox = x + (i - (n - 1) / 2) * 40; ctx.beginPath(); for (let j = 0; j < 12; j++) { const yy = y - j * 14, xx = ox + Math.sin(t * 3 + j * 0.6 + i) * 12; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } ctx.restore(); }
function bhog(x, y, s, t, k = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 300, 80, 0, 0, TAU); }, '#D9A12E', { shadow: 0.4, edge: 5 });
  const pos = [[-150, -40], [-70, -50], [10, -45], [-110, -95], [-30, -100]]; pos.forEach(([a, b], i) => { if (k * 6 > i) { cut(P_circ(a, b, 46), '#E0A640', { shadow: 0.3, edge: 3 }); for (let j = 0; j < 5; j++) cut(P_circ(a - 20 + rnd(i * 7 + j) * 40, b - 20 + rnd(i * 9 + j) * 40, 5), '#9A5A1A', { shadow: 0, edge: 0 }); } });
  if (k > 0.5) { cut(P_rr(110, -230, 120, 210, 14), '#F6EEE0', { shadow: 0.3, edge: 4 }); cut(P_rr(116, -224, 108, 40, 10), '#F2A23A', { shadow: 0, edge: 0 }); } ctx.restore(); if (k > 0.5) steam(x + 170 * s, y - 250 * s, t, 2); steam(x - 70 * s, y - 160 * s, t, 3, 0.35); }
function snowfall(t, a = 1) { ctx.save(); ctx.fillStyle = '#FFFFFF'; for (let i = 0; i < 70; i++) { const x = (rnd(i) * W + Math.sin(t + i) * 30) % W, y = (rnd(i + 3) * H + t * (80 + rnd(i + 1) * 90)) % H; ctx.globalAlpha = a * (0.5 + rnd(i + 7) * 0.5); ctx.beginPath(); ctx.arc(x, y, 4 + rnd(i + 9) * 6, 0, TAU); ctx.fill(); } ctx.restore(); }
function qmark(x, y, k, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y + Math.sin(t * 3) * 10); ctx.scale(lerp(1.5, 1, eo(k)), lerp(1.5, 1, eo(k))); ctx.globalAlpha = clamp(k * 2); ctx.font = '800 300px Martel'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 18; ctx.strokeStyle = '#000'; ctx.strokeText('?', 0, 0); ctx.fillStyle = '#FFE14D'; ctx.fillText('?', 0, 0); ctx.restore(); }
function heart(x, y, r, k, t) { if (k <= 0) return; const sc = r * (1 + 0.05 * Math.sin(t * 5)) * eo(k); glow(x, y, r * 2.2, '#FF6A8A', 0.45 * k); ctx.save(); ctx.translate(x, y); ctx.scale(sc / 100, sc / 100); cut(() => { ctx.beginPath(); ctx.moveTo(0, 40); ctx.bezierCurveTo(-140, -50, -60, -150, 0, -80); ctx.bezierCurveTo(60, -150, 140, -50, 0, 40); ctx.closePath(); }, '#E8264A', { shadow: 0.3, edge: 4 }); ctx.restore(); }
function palna(x, y, s, t) { const sw = Math.sin(t * 1.6) * 0.06; ctx.save(); ctx.translate(x, y - 600 * s); ctx.rotate(sw); ctx.strokeStyle = '#D9A12E'; ctx.lineWidth = 8 * s; ctx.beginPath(); ctx.moveTo(-240 * s, 520 * s); ctx.lineTo(0, 0); ctx.lineTo(240 * s, 520 * s); ctx.stroke();
  ctx.translate(0, 600 * s); ctx.save(); ctx.rotate(-Math.PI / 2); krishna(0, 30 * s, { s: 0.3 * s, t: 0, pose: 'flute', aura: 0.3 }); ctx.restore();
  quilt(30 * s, -50 * s, 280 * s, 120 * s, 1, '#B5162A'); cut(() => { ctx.beginPath(); ctx.moveTo(-300 * s, -60 * s); ctx.quadraticCurveTo(0, 160 * s, 300 * s, -60 * s); ctx.lineTo(320 * s, -80 * s); ctx.quadraticCurveTo(0, 210 * s, -320 * s, -80 * s); ctx.closePath(); }, '#C8922E', { shadow: 0.4, edge: 4 }); ctx.restore(); }
function bangla(x, y, r, k, t) { for (let i = 0; i < 30; i++) { if (i / 30 > k * 1.2) continue; const a = Math.PI + i * Math.PI / 29, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * 1.25; cut(P_circ(px, py, 30), ['#F2A23A', '#FFE14D', '#FFFFFF', '#E8732A'][i % 4], { shadow: 0.2, edge: 2 }); }
  for (let side = -1; side <= 1; side += 2) for (let j = 0; j < 10; j++) if (j / 10 < k * 1.2) cut(P_circ(x + side * r, y + j * 62, 28), ['#FFE14D', '#F2A23A'][j % 2], { shadow: 0.2, edge: 2 }); }

function arrowG(x, y, ang, len, g = 1, col = '#F2C14E') { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); if (g > 0) glow(0, 0, len * 0.7, '#FFD27A', 0.45 * g); ctx.strokeStyle = '#5A3A1A'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.lineTo(len / 2, 0); ctx.stroke();
  cut(() => { ctx.beginPath(); ctx.moveTo(len / 2 + 46, 0); ctx.lineTo(len / 2 - 6, -20); ctx.lineTo(len / 2 - 6, 20); ctx.closePath(); }, col, { shadow: 0.2, edge: 3 });
  for (const k of [-1, 1]) cut(() => { ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.lineTo(-len / 2 - 30, k * 22); ctx.lineTo(-len / 2 + 30, k * 22); ctx.lineTo(-len / 2 + 50, 0); ctx.closePath(); }, '#C8102A', { shadow: 0, edge: 2 }); ctx.restore(); }
function barb(x, y, h, t, o = {}) { const dir = o.dir || 1, s = h / 1150;
  ctx.save(); ctx.translate(x - dir * 120 * s, y - 900 * s); ctx.rotate(dir * 0.35); cut(P_rr(-40 * s, -40 * s, 80 * s, 300 * s, 16 * s), '#6A3A1A', { shadow: 0.3, edge: 3 }); for (let k = 0; k < 3; k++) { glow((-20 + k * 20) * s, -60 * s, 40 * s, '#FFD27A', 0.6 * (o.glow ?? 1)); cut(P_circ((-20 + k * 20) * s, -60 * s, 12 * s), '#F2C14E', { shadow: 0, edge: 2 }); } ctx.restore();
  raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#2A5A8A', sash: '#F2C14E', eyes: o.eyes ?? 1, dir, aura: o.aura });
  const bx = x + dir * 260 * s, by = y - 560 * s; ctx.save(); ctx.strokeStyle = '#7A4A1A'; ctx.lineWidth = 22 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(bx - dir * 160 * s, by, 300 * s, -0.95, 0.95, dir < 0); if (dir < 0) { ctx.beginPath(); ctx.arc(bx + 160 * s, by, 300 * s, Math.PI - 0.95, Math.PI + 0.95); } ctx.stroke();
  const ex = bx - dir * 160 * s + dir * Math.cos(0.95) * 300 * s; ctx.strokeStyle = '#EDE2C8'; ctx.lineWidth = 4 * s; ctx.beginPath(); ctx.moveTo(ex, by - Math.sin(0.95) * 300 * s); ctx.lineTo(ex, by + Math.sin(0.95) * 300 * s); ctx.stroke(); ctx.restore(); }
function kuru(t, o = {}) { patta(o.bg || '#7A2A14', t, { ground: '#3A1A0A', trees: false, hills: true, gy: 1260 }); sunDisc(880, 520, 90, t, '#E8732A'); mist(1150, 300, '#C8784A', 0.5, t, 3, 20);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) warrior(60 + i * 125 + r * 60, 1300 + r * 90, 300 + r * 80, r ? '#2A1410' : '#4A2418', '#C8102A', t, i + r * 9); }
function leaf(x, y, sz, ang, hole = 0, col = '#3E8A3A') { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); cut(() => { ctx.beginPath(); ctx.moveTo(0, -sz * 1.4); ctx.quadraticCurveTo(sz, -sz * 0.6, sz * 0.8, sz * 0.2); ctx.quadraticCurveTo(sz * 0.5, sz, 0, sz * 1.05); ctx.quadraticCurveTo(-sz * 0.5, sz, -sz * 0.8, sz * 0.2); ctx.quadraticCurveTo(-sz, -sz * 0.6, 0, -sz * 1.4); ctx.closePath(); }, col, { shadow: 0.15, edge: 2 });
  if (hole > 0) { glow(0, 0, sz * 0.6, '#FFD27A', 0.6 * hole); cut(P_circ(0, 0, sz * 0.22 * hole), '#2A1A0A', { shadow: 0, edge: 0 }); } ctx.restore(); }
function peepal(x, y, s, t, k = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.moveTo(-60, 0); ctx.quadraticCurveTo(-30, -300, -70, -560); ctx.lineTo(70, -560); ctx.quadraticCurveTo(30, -300, 60, 0); ctx.closePath(); }, '#6A4A2A', { shadow: 0.3, edge: 4 });
  for (let i = 0; i < 34; i++) { const a = rnd(i) * TAU, r = Math.sqrt(rnd(i + 40)) * 360, lx = Math.cos(a) * r * 1.05, ly = -760 + Math.sin(a) * r * 0.75; leaf(lx, ly + Math.sin(t * 1.5 + i) * 4, 42, rnd(i + 3) - 0.5, clamp(k * 34 - i), i % 3 ? '#3E8A3A' : '#5AA04A'); } ctx.restore(); }
function sheeshHill(x, hy, h, t, o = {}) { const NK = o.nk ?? 0.70; if (o.hill !== false) cut(() => { ctx.beginPath(); ctx.moveTo(x - 430, hy + 430); ctx.quadraticCurveTo(x, hy - 430, x + 430, hy + 430); ctx.closePath(); }, o.hill || '#5A6A3A', { shadow: 0.3, edge: 4 });
  if (o.aura) { glow(x, hy - h * 0.12, h * 0.4, '#FFD27A', 0.5 * o.aura); godRays(x, hy - h * 0.12, 0, TAU, 16, h * 0.7, '#FFE6A0', 0.25 * o.aura, t); }
  ctx.save(); ctx.beginPath(); ctx.rect(x - 500, hy - h * 0.5, 1000, h * 0.5 + 6); ctx.clip(); raja({ x, y: hy + h * NK, h, t, pose: 'stand', robe: '#2A5A8A', sash: '#F2C14E', eyes: o.eyes ?? 1, dir: 1 }); ctx.restore();
  if (o.garland) for (let i = 0; i < 15; i++) { const a = Math.PI * 0.1 + i * Math.PI * 0.8 / 14; cut(P_circ(x + Math.cos(a) * h * 0.13, hy - h * 0.02 + Math.sin(a) * h * 0.05, h * 0.018), i % 2 ? '#F2A23A' : '#FFE14D', { shadow: 0.2, edge: 2 }); } }
function peaks(t, o = {}) { const y0 = o.y ?? 900, col = o.col || '#E8EEF6', dk = o.dk || '#B8C4D4';
  const P = [[-80, 0], [120, -520], [300, -180], [470, -640], [640, -260], [820, -560], [1000, -220], [1160, -480], [1160, 0]];
  cut(() => { ctx.beginPath(); ctx.moveTo(-80, y0); P.forEach(([x, y]) => ctx.lineTo(x, y0 + y)); ctx.closePath(); }, dk, { shadow: 0.3, edge: 4 });
  for (const [x, y, w] of [[120, -520, 110], [470, -640, 130], [820, -560, 120], [1160, -480, 90]]) cut(P_poly([[x, y0 + y], [x - w, y0 + y + w * 1.3], [x + w * 0.9, y0 + y + w * 1.2]]), col, { shadow: 0.1, edge: 3 }); }

function seaShore(t, o = {}) { patta(o.bg || '#E08850', t, { ground: '#C8A070', trees: false, hills: false, gy: 1330 }); if (o.sun !== false) sunDisc(o.sx ?? 820, o.sy ?? 520, o.sr ?? 110, t);
  river(t, o.sea ?? 900, { col: o.seaCol || '#2A4A6E', line: '#9FD0F0' }); cut(P_rr(-40, 1300, 1160, 620, 0), '#C8A070', { shadow: 0, edge: 0 }); }
function slab(x, y, w, h, k, t, o = {}) { if (o.a === 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); cut(() => { ctx.beginPath(); ctx.moveTo(-w / 2 + 10, -h / 2); ctx.lineTo(w / 2, -h / 2 + 14); ctx.lineTo(w / 2 - 8, h / 2); ctx.lineTo(-w / 2, h / 2 - 10); ctx.closePath(); }, o.col || '#8A8A92', { shadow: 0.35, edge: 4 });
  const n = 7, lw = w * 0.78; for (let r = 0; r < n; r++) { const p = clamp(k * n - r); if (p <= 0) continue; const yy = -h / 2 + h * 0.15 + r * (h * 0.72 / n); ctx.strokeStyle = o.glow ? '#FFD27A' : '#3A3A42'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); let px = -lw / 2; ctx.moveTo(px, yy); while (px < -lw / 2 + lw * p) { px += 14; ctx.lineTo(px, yy + (rnd(r * 99 + px) - 0.5) * 10); } ctx.stroke(); }
  if (o.glow) glow(0, 0, w * 0.7, '#FFD27A', 0.25 * o.glow); ctx.restore(); }
function himalaya(t) { patta('#9FC4E8', t, { ground: '#E8EEF6', trees: false, hills: false, gy: 1300 }); sunDisc(820, 300, 80, t, '#FFF2C8'); peaks(t, { y: 1150 }); snowfall(t, 0.5); }
function bigSea(t, o = {}) { patta(o.bg || '#E08850', t, { trees: false, hills: false, ground: '#2A4A6E', gy: 900 }); sunDisc(o.sx ?? 540, o.sy ?? 640, 120, t, '#FFD27A'); cut(P_rr(-40, 860, 1160, 1100, 0), o.sea || '#2A4A6E', { shadow: 0, edge: 0 }); for (let k = 0; k < 6; k++) waves(950 + k * 140, t + k, k % 2 ? '#3A6A9A' : '#24456A', 0.8); }

function ringArrow(x, y, rx, ry, k, col = '#F2C14E', a = 1) { if (k <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.setLineDash([]); const e = -Math.PI / 2 + TAU * 0.92 * k; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, -Math.PI / 2, e); ctx.stroke();
  const hx = x + Math.cos(e) * rx, hy = y + Math.sin(e) * ry, tg = Math.atan2(Math.cos(e) * ry, -Math.sin(e) * rx); ctx.translate(hx, hy); ctx.rotate(tg); cut(() => { ctx.beginPath(); ctx.moveTo(40, 0); ctx.lineTo(-20, -30); ctx.lineTo(-20, 30); ctx.closePath(); }, col, { shadow: 0.2, edge: 3 }); ctx.restore(); }
function jalStream(x0, y0, x1, y1, t, a = 1, gold = 0) { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#6AB8F0'; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 + 60, y0 + 10, x1, y1); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 6; ctx.setLineDash([24, 30]); ctx.lineDashOffset = -t * 120; ctx.stroke(); ctx.setLineDash([]); if (gold) for (let i = 0; i < 10; i++) { const q = ((t * 0.6 + i / 10) % 1); const px = lerp(x0, x1, q), py = lerp(y0, y1, q * q); glow(px, py, 40, '#FFD27A', 0.7 * gold); cut(P_circ(px, py, 8), '#FFF2C8', { shadow: 0, edge: 0 }); } ctx.restore(); }
function templeFloor(t, o = {}) { patta(o.bg || '#2A1E3A', t, { ground: o.ground || '#4A3A3A', trees: false, hills: false, gy: 1250 }); glow(540, 800, 700, o.warm || '#FFB060', 0.22); }
function gandharva(x, y, h, t, o = {}) { const g = o.power ?? 1; if (g > 0) { glow(x, y - h * 0.6, h * 0.5, '#B78AFF', 0.5 * g); } raja({ x, y, h, t, pose: o.pose || 'walk', robe: g > 0.3 ? '#6A3AA0' : '#5A5A62', sash: g > 0.3 ? '#F2C14E' : '#8A8A8A', eyes: 1, dir: o.dir || 1, aura: 0.6 * g }); }
function flowersPile(x, y, w, n, t) { for (let i = 0; i < n; i++) { const px = x + (rnd(i) - 0.5) * w, py = y + (rnd(i + 5) - 0.5) * 40; cut(P_circ(px, py, 16 + rnd(i + 2) * 8), ['#F2A23A', '#FFFFFF', '#E8264A', '#FFE14D'][i % 4], { shadow: 0.2, edge: 2 }); } }
function topView(t, lt, k) { patta('#2A1E3A', t, { trees: false, hills: false, ground: '#2A1E3A', gy: 1900 }); const cx = 480, cy = 820;
  ctx.fillStyle = '#4A3A3A'; ctx.fillRect(0, 0, W, H); cut(() => { ctx.beginPath(); ctx.ellipse(cx, cy, 230, 230, 0, 0, TAU); }, '#5A5F7A', { shadow: 0.5, edge: 5 }); cut(P_circ(cx, cy, 110), '#363A52', { shadow: 0.4, edge: 4 }); cut(P_rr(cx + 220, cy - 36, 400, 72, 20), '#6AB8F0', { shadow: 0.2, edge: 4 });
  ctx.font = '800 54px Martel'; ctx.textAlign = 'center'; ctx.fillStyle = '#BFE6FF'; ctx.fillText('निर्मली', cx + 430, cy - 70);
  const R = 340, a0 = 0.2, span = TAU - 0.4; const ph = clamp(k); const q = ph < 0.6 ? ph / 0.6 : 1 - (ph - 0.6) / 0.4; const ang = a0 + span * q;
  ctx.strokeStyle = 'rgba(242,193,78,0.85)'; ctx.lineWidth = 12; ctx.setLineDash([26, 20]); ctx.beginPath(); ctx.arc(cx, cy, R, a0, a0 + span * (ph < 0.6 ? q : 1)); ctx.stroke(); ctx.setLineDash([]);
  const dx = cx + Math.cos(ang) * R, dy = cy + Math.sin(ang) * R; glow(dx, dy, 90, '#FFD27A', 0.6); cut(P_circ(dx, dy, 34), '#E8732A', { shadow: 0.3, edge: 4 });
  for (const aa of [a0, a0 + span]) { ctx.strokeStyle = '#FF3A2A'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(cx + Math.cos(aa) * (R - 50), cy + Math.sin(aa) * (R - 50)); ctx.lineTo(cx + Math.cos(aa) * (R + 50), cy + Math.sin(aa) * (R + 50)); ctx.stroke(); } }
function hookFrame(t, lt, xk, txt) { templeFloor(t); shivling(540, 1150, { s: 1.15, t, glowA: 0.6 }); ringArrow(540, 1000, 420, 150, 1); if (txt) bigText(txt, 540, 260, 105, '#FFE6A0'); bigX(540, 820, 300, xk); vignette(0.55); }

function jawan(x, y, h, t, o = {}) { const dir = o.dir || 1, s = h / 1150, br = Math.sin(t * 2) * 4 * s; const walk = o.pose === 'walk' ? Math.sin(t * 9) * 0.25 : 0; ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s);
  const OL = '#4E5B2C', OD = '#3A4520', SK = '#B07A4A';
  for (const [lx, ph] of [[-55, 1], [55, -1]]) { ctx.save(); ctx.translate(lx, -470); ctx.rotate(walk * ph); cut(P_rr(-38, 0, 76, 420, 20), OL, { shadow: 0.3, edge: 4 }); cut(P_rr(-46, 390, 100, 70, 18), '#1E1A16', { shadow: 0.3, edge: 3 }); ctx.restore(); }
  cut(P_rr(-130, -900 + br, 260, 460, 50), OL, { shadow: 0.35, edge: 5 }); cut(P_rr(-134, -500 + br, 268, 44, 10), '#3A2A1A', { shadow: 0.2, edge: 3 }); cut(P_rr(-20, -496 + br, 40, 36, 6), '#C8A040', { shadow: 0, edge: 2 });
  for (const px of [-70, 70]) cut(P_rr(px - 34, -800 + br, 68, 70, 10), OD, { shadow: 0, edge: 2 });
  ctx.strokeStyle = '#2A1E14'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(-110, -880 + br); ctx.lineTo(110, -560 + br); ctx.stroke();
  cut(P_rr(-36, -960 + br, 72, 80, 20), SK, { shadow: 0.2, edge: 3 }); cut(P_circ(0, -1030 + br, 105), SK, { shadow: 0.3, edge: 5 });
  ctx.fillStyle = '#1A1210'; for (const ex of [-38, 38]) { ctx.beginPath(); ctx.arc(ex + 18, -1035 + br, 11, 0, TAU); ctx.fill(); } ctx.fillRect(-40 + 18, -1072 + br, 30, 8); ctx.fillRect(18 + 18, -1072 + br, 30, 8);
  cut(() => { ctx.beginPath(); ctx.moveTo(-30, -985 + br); ctx.quadraticCurveTo(20, -1005 + br, 70, -985 + br); ctx.quadraticCurveTo(20, -970 + br, -30, -985 + br); }, '#1A1210', { shadow: 0, edge: 0 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-130, -1040 + br); ctx.quadraticCurveTo(-125, -1170 + br, 0, -1175 + br); ctx.quadraticCurveTo(125, -1170 + br, 130, -1040 + br); ctx.lineTo(150, -1030 + br); ctx.lineTo(-150, -1030 + br); ctx.closePath(); }, OD, { shadow: 0.3, edge: 5 });
  const aim = o.aim ? 1 : 0; ctx.save(); ctx.translate(90, -860 + br); ctx.rotate(aim ? -0.15 : 0.15); cut(P_rr(-34, 0, 68, 330, 26), OL, { shadow: 0.3, edge: 4 }); cut(P_circ(0, 330, 34), SK, { shadow: 0.2, edge: 3 }); ctx.restore();
  ctx.save(); ctx.translate(-90, -860 + br); ctx.rotate(aim ? -1.1 : 0.15); cut(P_rr(-34, 0, 68, 330, 26), OL, { shadow: 0.3, edge: 4 }); cut(P_circ(0, 330, 34), SK, { shadow: 0.2, edge: 3 }); ctx.restore();
  ctx.save(); ctx.translate(aim ? 60 : 150, aim ? -640 + br : -820 + br); ctx.rotate(aim ? -0.05 : -0.2 + Math.PI / 2 - 1.35); cut(P_rr(0, -16, 420, 30, 6), '#2A1E14', { shadow: 0.3, edge: 3 }); cut(P_rr(-120, -26, 150, 52, 12), '#6A3E1E', { shadow: 0.2, edge: 3 }); ctx.restore();
  ctx.restore(); }
function jflash(x, y, r, k) { if (k <= 0) return; glow(x, y, r * 3, '#FFB040', 0.8 * k); cut(() => { ctx.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, rr = i % 2 ? r * 0.4 : r; ctx.lineTo(x + Math.cos(a) * rr * k, y + Math.sin(a) * rr * k); } ctx.closePath(); }, '#FFE14D', { shadow: 0, edge: 0 }); }
function bunker(x, y, s) { for (let r = 0; r < 3; r++) for (let c = 0; c < 4 - r; c++) cut(P_rr(x - (4 - r) * 50 * s + c * 100 * s, y - r * 46 * s, 96 * s, 48 * s, 20 * s), r % 2 ? '#8A7A5A' : '#7A6A4A', { shadow: 0.25, edge: 3 }); }
function snowRidge(t, o = {}) { patta(o.bg || '#7A8AA8', t, { ground: '#E8EEF6', trees: false, hills: false, gy: o.gy || 1300 }); peaks(t, { y: o.py || 1100 }); snowfall(t, 0.6); }
function enemyLine(y, n, h, t, a = 1) { ctx.save(); ctx.globalAlpha *= a; for (let i = 0; i < n; i++) warrior(60 + i * (960 / (n - 1)), y + (i % 2) * 20, h, '#2A2A3A', '#5A5A6A', t, i); ctx.restore(); }

function akbar(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#EDE6DA', sash: '#C8922E', eyes: 1, dir: o.dir || 1, crown: false, wrap: '#D8B860' }); }
function birbal(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#C8732A', sash: '#7A1A10', eyes: 1, dir: o.dir || 1, crown: false, wrap: '#C8102A' }); }
function gareeb(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#7A6A5A', sash: '#5A4A3A', eyes: 1, dir: o.dir || 1, crown: false, wrap: '#E8E0D0' }); }
function handi(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); ctx.moveTo(-70, -60); ctx.quadraticCurveTo(-130, 40, -60, 90); ctx.lineTo(60, 90); ctx.quadraticCurveTo(130, 40, 70, -60); ctx.closePath(); }, '#9A4A22', { shadow: 0.3, edge: 4 }); cut(P_rr(-80, -80, 160, 30, 10), '#7A3A1A', { shadow: 0.2, edge: 3 }); ctx.restore(); }
function poleHandi(x, gy, top, t, o = {}) { cut(P_rr(x - 160, top - 20, 20, gy - top + 20, 4), '#5A3A1E', { shadow: 0.3, edge: 3 }); cut(P_rr(x - 160, top - 20, 200, 18, 4), '#5A3A1E', { shadow: 0.3, edge: 3 }); ctx.strokeStyle = '#C8B89A'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + 20, top - 4); ctx.lineTo(x + 20, top + 60); ctx.stroke(); handi(x + 20, top + 120, 0.9); flames(x + 20, gy - 20, 0.5, t); glow(x + 20, gy - 40, 140, '#FF7A2A', 0.5); if (o.arrow) { ctx.strokeStyle = '#FFE14D'; ctx.lineWidth = 6; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.moveTo(x + 110, top + 200); ctx.lineTo(x + 110, gy - 80); ctx.stroke(); ctx.setLineDash([]); bigText('10 फुट', x + 210, (top + gy) / 2, 60, '#FFE14D'); } }
function palaceFar(x, y, s, t, lamp = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-200, -200, 400, 200, 0), '#2A2440', { shadow: 0.2, edge: 3 }); cut(() => { ctx.beginPath(); ctx.arc(0, -200, 120, Math.PI, 0); ctx.closePath(); }, '#2A2440', { shadow: 0.2, edge: 3 }); for (const mx of [-180, 180]) cut(P_rr(mx - 20, -320, 40, 320, 6), '#2A2440', { shadow: 0.2, edge: 2 }); ctx.restore(); if (lamp) { glow(x, y - 120 * s, 90 * s * (1 + 0.1 * Math.sin(t * 6)), '#FFB040', 0.9 * lamp); cut(P_circ(x, y - 120 * s, 10 * s), '#FFE14D', { shadow: 0, edge: 0 }); } }
function nightPond(t) { patta('#141A36', t, { ground: '#0E1426', trees: false, hills: false, gy: 1000 }); stars(t, 80, -100, 700, 4, 0.7); palaceFar(820, 960, 0.8, t); cut(P_rr(-40, 1000, 1160, 900, 0), '#1E3A5A', { shadow: 0, edge: 0 }); for (let k = 0; k < 6; k++) waves(1040 + k * 90, t + k, k % 2 ? '#2A4A6E' : '#1A3050', 0.7); snowfall(t, 0.4); }

function kHouse(x, y, s, o = {}) { const ru = o.ruin || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const col = ru ? '#8A6A4A' : '#C89A6A';
  cut(() => { ctx.beginPath(); ctx.moveTo(-120, 0); ctx.lineTo(-120, -200 + (ru ? 40 : 0)); ctx.lineTo(-60, -200 + (ru ? 70 : 0)); ctx.lineTo(0, -240 + (ru ? 120 : 0)); ctx.lineTo(60, -210 + (ru ? 30 : 0)); ctx.lineTo(120, -200); ctx.lineTo(120, 0); ctx.closePath(); }, col, { shadow: 0.3, edge: 4 });
  cut(P_rr(-30, -110, 60, 110, 6), '#2A1A10', { shadow: 0, edge: 2 }); if (o.lit) { glow(-75, -140, 60, '#FFB040', 0.8 * o.lit); cut(P_rr(-95, -160, 40, 40, 4), '#FFD27A', { shadow: 0, edge: 2 }); } else cut(P_rr(-95, -160, 40, 40, 4), '#2A1A10', { shadow: 0, edge: 2 }); ctx.restore(); }
function village(t, o = {}) { const night = o.night ?? 0; patta(night ? '#141A36' : '#E8B070', t, { ground: night ? '#2A2018' : '#B8875A', trees: false, hills: true, gy: 1200 }); if (night) { stars(t, 80, -100, 700, 4, 0.7); moonDisc(880, 470, 60); } else sunDisc(880, 470, 80, t);
  for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) kHouse(120 + k * 220 + r * 110, 1200 + r * 140, 0.9 + r * 0.25, { ruin: o.ruin, lit: o.lit ? (rnd(k + r * 5) > 0.3 ? o.lit : 0) : 0 }); }
function diwan(x, y, h, t, o = {}) { glow(x, y - h * 0.6, h * 0.4, '#8A1A1A', 0.3); raja({ x, y, h, t, pose: o.pose || 'decree', robe: '#3A1A1A', sash: '#8A1A1A', eyes: 1, dir: o.dir || 1, crown: false, wrap: '#5A1A2A' }); }
function lantern(x, y, s, t) { glow(x, y, 80 * s, '#FFB040', 0.8); cut(P_rr(x - 14 * s, y - 20 * s, 28 * s, 40 * s, 6 * s), '#FFD27A', { shadow: 0, edge: 2 }); }

function vyuh(x, y, R, t, o = {}) { const rings = 5; for (let r = rings; r >= 1; r--) { const rr = R * r / rings, n = 8 + r * 5; for (let k = 0; k < n; k++) { const a = k / n * TAU + t * 0.25 * (r % 2 ? 1 : -1) + r * 0.4; if (r === rings && Math.abs(((a % TAU) + TAU) % TAU - Math.PI / 2) < 0.25) continue; const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr * 0.85; cut(P_circ(px, py, 18 + r * 2), r % 2 ? '#8A1A1A' : '#5A2A1A', { shadow: 0.25, edge: 2 }); cut(P_circ(px, py, 7), '#F2C14E', { shadow: 0, edge: 0 }); } }
  if (o.path) { ctx.save(); ctx.strokeStyle = '#FFD27A'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.shadowColor = '#FFD27A'; ctx.shadowBlur = 20; ctx.beginPath(); const N = 80; for (let j = 0; j <= N * o.path; j++) { const q = j / N, a = Math.PI / 2 + q * TAU * 1.6, rr = R * (1.1 - q); const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr * 0.85; j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); }
  if (o.x) bigX(x + R * 0.72, y - R * 0.5, 110, o.x); }
function wombDevi(x, y, h, t, o = {}) { devi({ x, y, h, t, pose: o.pose || 'serve', sari: '#2A7A5A', border: '#F2C14E', dir: o.dir || 1 }); const bx = x + (o.dir || 1) * h * 0.02, by = y - h * 0.48; glow(bx, by, h * 0.14, '#FFE6A0', 0.8 * (o.g ?? 1)); ctx.save(); ctx.globalAlpha = 0.9 * (o.g ?? 1); cut(P_circ(bx, by, h * 0.06), '#F6D0A0', { shadow: 0, edge: 2 }); cut(P_circ(bx - h * 0.03, by - h * 0.04, h * 0.03), '#F6D0A0', { shadow: 0, edge: 2 }); ctx.restore(); }
function arjun(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'decree', robe: '#EDE6DA', sash: '#C8922E', eyes: 1, dir: o.dir || 1, crown: true }); }
function wheel(x, y, r, t, spin = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(t * spin); ctx.strokeStyle = '#6A3A1A'; ctx.lineWidth = r * 0.14; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU * 0.8); ctx.stroke(); ctx.lineWidth = r * 0.07; for (let k = 0; k < 8; k++) { if (k === 3) continue; const a = k / 8 * TAU; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.stroke(); } cut(P_circ(0, 0, r * 0.15), '#3A2010', { shadow: 0, edge: 2 }); ctx.restore(); }

function ganesh(x, y, s, t, o = {}) { const SK = '#E89A72', SK2 = '#F2B894', br = Math.sin(t * 2) * 3; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.aura) { glow(0, -420, 520, '#FFD27A', 0.45 * o.aura); }
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 10, 240, 50, 0, 0, TAU); }, '#E8264A', { shadow: 0.3, edge: 4 }); for (let k = 0; k < 9; k++) { const a = Math.PI + k / 8 * Math.PI; cut(() => { ctx.beginPath(); ctx.ellipse(Math.cos(a) * 200, 10 + Math.sin(a) * 30, 50, 22, a, 0, TAU); }, '#F27A9A', { shadow: 0.1, edge: 2 }); }
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -60, 230, 75, 0, 0, TAU); }, '#F2C14E', { shadow: 0.3, edge: 4 });
  cut(P_rr(-140, -430 + br, 280, 230, 60), SK, { shadow: 0.3, edge: 4 }); cut(P_circ(0, -210 + br, 150), SK, { shadow: 0.3, edge: 5 }); cut(() => { ctx.beginPath(); ctx.arc(0, -150 + br, 150, 0.2, Math.PI - 0.2); }, '#F2C14E', { shadow: 0, edge: 0 });
  ctx.strokeStyle = '#E8264A'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, -330 + br, 120, 0.3, Math.PI - 0.3); ctx.stroke();
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 150, -400 + br); ctx.rotate(sd * (sd > 0 && o.writing ? -0.6 + Math.sin(t * 9) * 0.08 : 0.35)); cut(P_rr(-34, 0, 68, 230, 30), SK, { shadow: 0.3, edge: 4 }); cut(P_circ(0, 230, 38), SK, { shadow: 0.2, edge: 3 }); if (sd > 0 && o.pen) { ctx.save(); ctx.translate(0, 230); ctx.rotate(0.5); cut(() => { ctx.beginPath(); ctx.moveTo(-10, -40); ctx.lineTo(10, -40); ctx.lineTo(4, 120); ctx.lineTo(-4, 120); ctx.closePath(); }, o.pen === 'tusk' ? '#FFFFF0' : '#6A3A1A', { shadow: 0.2, edge: 3 }); if (o.pen === 'broken') { ctx.strokeStyle = '#FF3A2A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-14, 40); ctx.lineTo(14, 60); ctx.stroke(); } ctx.restore(); } ctx.restore(); }
  const hy = -580 + br; for (const sd of [-1, 1]) cut(() => { ctx.beginPath(); ctx.ellipse(sd * 150, hy + 10, 95, 130, sd * 0.2, 0, TAU); }, SK2, { shadow: 0.3, edge: 4 });
  cut(P_circ(0, hy, 140), SK, { shadow: 0.35, edge: 5 });
  const left = o.tusks ?? 2; cut(() => { ctx.beginPath(); ctx.moveTo(-50, hy + 70); ctx.quadraticCurveTo(-110, hy + 150, -70, hy + 170); ctx.lineTo(-40, hy + 80); ctx.closePath(); }, '#FFFFF0', { shadow: 0.2, edge: 3 });
  if (left >= 2) cut(() => { ctx.beginPath(); ctx.moveTo(50, hy + 70); ctx.quadraticCurveTo(110, hy + 150, 70, hy + 170); ctx.lineTo(40, hy + 80); ctx.closePath(); }, '#FFFFF0', { shadow: 0.2, edge: 3 }); else cut(() => { ctx.beginPath(); ctx.moveTo(42, hy + 74); ctx.lineTo(62, hy + 100); ctx.lineTo(40, hy + 100); ctx.closePath(); }, '#FFFFF0', { shadow: 0.2, edge: 2 });
  ctx.lineCap = 'round'; const tr = () => { ctx.beginPath(); ctx.moveTo(0, hy + 30); ctx.bezierCurveTo(10, hy + 180, -80, hy + 250, -30, hy + 320); ctx.quadraticCurveTo(10, hy + 350, 20, hy + 310); }; ctx.strokeStyle = '#2A1A12'; ctx.lineWidth = 70; tr(); ctx.stroke(); ctx.strokeStyle = '#DA8A62'; ctx.lineWidth = 60; tr(); ctx.stroke(); ctx.strokeStyle = 'rgba(120,60,30,0.5)'; ctx.lineWidth = 3; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(-22, hy + 90 + k * 40); ctx.lineTo(22, hy + 96 + k * 40); ctx.stroke(); } ctx.lineCap = 'butt';
  for (const sd of [-1, 1]) { cut(() => { ctx.beginPath(); ctx.ellipse(sd * 52, hy - 22, 13, 17, 0, 0, TAU); }, '#1A1210', { shadow: 0, edge: 0 }); cut(P_circ(sd * 52 + 4, hy - 28, 4), '#FFFFFF', { shadow: 0, edge: 0 }); }
  cut(() => { ctx.beginPath(); ctx.moveTo(-16, hy - 90); ctx.lineTo(16, hy - 90); ctx.lineTo(0, hy - 40); ctx.closePath(); }, '#E8264A', { shadow: 0, edge: 0 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-100, hy - 110); ctx.lineTo(-80, hy - 230); ctx.lineTo(-30, hy - 180); ctx.lineTo(0, hy - 290); ctx.lineTo(30, hy - 180); ctx.lineTo(80, hy - 230); ctx.lineTo(100, hy - 110); ctx.closePath(); }, '#F2C14E', { shadow: 0.3, edge: 4 }); cut(P_circ(0, hy - 150, 16), '#C8102A', { shadow: 0, edge: 2 }); ctx.restore(); }
function scrollDesk(x, y, s, t, k = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-200, 0, 400, 40, 8), '#6A3A1A', { shadow: 0.3, edge: 3 }); cut(P_rr(-180, -30, 360, 34, 10), '#EAD8A8', { shadow: 0.2, edge: 3 }); for (let r = 0; r < 2; r++) { ctx.strokeStyle = '#7A4A1A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-160, -20 + r * 14); ctx.lineTo(-160 + 320 * clamp(k * 2 - r), -20 + r * 14); ctx.stroke(); } ctx.restore(); }
function pages(t, n) { for (let k = 0; k < n; k++) { const q = ((t * 0.4 + k / n) % 1); ctx.save(); ctx.globalAlpha = Math.sin(q * Math.PI); ctx.translate(200 + k * 150 + Math.sin(t + k) * 30, 900 - q * 600); ctx.rotate(Math.sin(t * 2 + k) * 0.4); cut(P_rr(-50, -35, 100, 70, 6), '#EAD8A8', { shadow: 0.2, edge: 2 }); ctx.restore(); } }

function karnaF(x, y, h, t, o = {}) { const kv = o.kavach ?? 1; raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#8A1A1A', sash: '#F2C14E', eyes: 1, dir: o.dir || 1, crown: true, aura: o.aura });
  if (kv > 0) { ctx.save(); ctx.globalAlpha *= kv; glow(x, y - h * 0.6, h * 0.25, '#FFD27A', 0.5); cut(P_rr(x - h * 0.1, y - h * 0.69, h * 0.2, h * 0.24, h * 0.05), '#F2C14E', { shadow: 0.3, edge: 4 }); ctx.strokeStyle = 'rgba(160,100,20,0.7)'; ctx.lineWidth = 3; for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { ctx.beginPath(); ctx.arc(x - h * 0.07 + c * h * 0.046 + (r % 2) * h * 0.023, y - h * 0.65 + r * h * 0.045, h * 0.019, 0, Math.PI); ctx.stroke(); }
    for (const sd of [-1, 1]) { glow(x + sd * h * 0.075, y - h * 0.79, h * 0.04, '#FFE14D', 0.9); cut(P_circ(x + sd * h * 0.075, y - h * 0.79, h * 0.018), '#FFE14D', { shadow: 0, edge: 2 }); } ctx.restore(); } }
function indraF(x, y, h, t, o = {}) { glow(x, y - h * 0.6, h * 0.5, '#9FE0FF', 0.4 * (o.aura ?? 1)); raja({ x, y, h, t, pose: o.pose || 'decree', robe: '#EDE6DA', sash: '#3A8ACA', eyes: 1, dir: o.dir || 1, crown: true }); }
function suryaFace(x, y, r, t, o = {}) { sunDisc(x, y, r, t, '#F2A23A'); cut(P_circ(x, y, r * 0.7), '#FFD27A', { shadow: 0, edge: 3 }); for (const sd of [-1, 1]) cut(P_circ(x + sd * r * 0.25, y - r * 0.1, r * 0.07), '#5A2A0A', { shadow: 0, edge: 0 }); ctx.strokeStyle = '#5A2A0A'; ctx.lineWidth = r * 0.05; ctx.beginPath(); ctx.arc(x, y + r * 0.15, r * 0.2, 0.3, Math.PI - 0.3); ctx.stroke(); }
// ==SPEC==
function lock(x, y, s, k) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#8A8A92'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(0, -40, 40, Math.PI, 0); ctx.stroke(); cut(P_rr(-55, -40, 110, 90, 12), '#C8922E', { shadow: 0.3, edge: 3 }); ctx.restore(); if (k > 0) bigX(x, y, 90 * s, k); }
function patalGate(t) { patta('#1A0E24', t, { ground: '#2A1A2A', trees: false, hills: false, gy: 1500 }); cut(P_rr(140, 380, 800, 1120, 30), '#3A2A3A', { shadow: 0.35, edge: 5 }); cut(() => { ctx.beginPath(); ctx.moveTo(300, 1500); ctx.lineTo(300, 750); ctx.quadraticCurveTo(540, 500, 780, 750); ctx.lineTo(780, 1500); ctx.closePath(); }, '#0E0812', { shadow: 0, edge: 4 }); for (const fx of [200, 880]) { flames(fx, 700, 0.6, t); } }
function pill(txt, a = 1) { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.font = '700 30px Caladea'; ctx.letterSpacing = '4px'; const w = ctx.measureText(txt).width + 70; ctx.fillStyle = '#7A1622'; ctx.strokeStyle = '#E8C27A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(540 - w / 2, 150); ctx.lineTo(540 + w / 2, 150); ctx.lineTo(540 + w / 2 + 18, 180); ctx.lineTo(540 + w / 2, 210); ctx.lineTo(540 - w / 2, 210); ctx.lineTo(540 - w / 2 - 18, 180); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#F6EAD0'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 540, 182); ctx.restore(); }
function nightSky(t, top = '#0E0B24', bot = '#3A2456') { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); stars(t, 70, -100, 900, 3, 0.7); }
function bigMoon(x, y, r, a = 1) { ctx.save(); ctx.globalAlpha *= a; glow(x, y, r * 2.2, '#F2E6C8', 0.35); cut(P_circ(x, y, r), '#F2E8CC', { shadow: 0, edge: 0 }); for (let k = 0; k < 6; k++) cut(P_circ(x + Math.cos(k * 2.1) * r * 0.5, y + Math.sin(k * 1.7) * r * 0.45, r * (0.08 + (k % 3) * 0.04)), 'rgba(200,188,160,0.45)', { shadow: 0, edge: 0 }); ctx.restore(); }
function diya(x, y, s, t, flame = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (flame > 0) glow(0, -40, 160 * flame, '#FFB24A', (0.55 + 0.1 * Math.sin(t * 7)) * flame); cut(() => { ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(0, 50, 70, 0); ctx.lineTo(60, -12); ctx.lineTo(-60, -12); ctx.closePath(); }, '#B8642A', { shadow: 0.2, edge: 3 }); const f = Math.sin(t * 9) * 4; if (flame > 0) cut(() => { ctx.beginPath(); ctx.moveTo(-10 * flame, -14); ctx.quadraticCurveTo(-14 * flame + f, -50 * flame, f, -76 * flame); ctx.quadraticCurveTo(14 * flame + f, -50 * flame, 10 * flame, -14); ctx.closePath(); }, '#FFD27A', { shadow: 0, edge: 0 }); ctx.restore(); }
function vgrad(top, bot) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400); }
function goldWord(txt, x, y, size, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; glow(x, y, size * 1.6, '#FFB84A', 0.45); bigText(txt, x, y, size, '#F6C64A'); ctx.restore(); }
function mandala(t, a = 0.18) { ctx.save(); ctx.translate(540, 900); ctx.rotate(t * 0.04); ctx.strokeStyle = `rgba(200,170,255,${a})`; ctx.lineWidth = 2; for (let r = 120; r < 900; r += 90) { ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke(); } for (let i = 0; i < 36; i++) { const an = i / 36 * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(an) * 120, Math.sin(an) * 120); ctx.lineTo(Math.cos(an) * 900, Math.sin(an) * 900); ctx.stroke(); } ctx.restore(); }
function sparks(cx, cy, t, n = 30, r = 400, col = '#FFE6A0') { for (let i = 0; i < n; i++) { const ph = (t * 0.3 + rnd(i)) % 1, an = rnd(i + 50) * TAU, rr = r * (0.2 + ph); glow(cx + Math.cos(an) * rr, cy + Math.sin(an) * rr - ph * 120, 10, col, 0.8 * (1 - ph)); } }
function scroll(x, y, w, k) { if (k <= 0) return; const ww = w * k; cut(P_rr(x - ww / 2, y - 70, ww, 140, 6), '#E8D6A8', { shadow: 0.3, edge: 3 }); for (let i = 0; i < 4; i++) cut(P_rr(x - ww / 2 + 14, y - 46 + i * 28, Math.max(0, ww - 28 - (i % 2) * 30), 8, 4), 'rgba(120,80,40,0.5)', { shadow: 0, edge: 0 }); for (const sd of [-1, 1]) cut(P_rr(x + sd * ww / 2 - 12, y - 84, 24, 168, 10), '#8A4A1A', { shadow: 0.3, edge: 2 }); }
function garland(x, y, w, t) { for (let i = 0; i < 16; i++) { const a = Math.PI * (0.1 + 0.8 * i / 15); cut(P_circ(x + Math.cos(a) * w, y + Math.sin(a) * w * 0.7, 18), i % 2 ? '#FF8A1A' : '#F2C14E', { shadow: 0.2, edge: 2 }); } }
function seal(x, y, r, k) { if (k <= 0) return; const s = lerp(2.2, 1, eo(k)); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = clamp(k * 2); for (let i = 0; i < 14; i++) cut(P_circ(Math.cos(i / 14 * TAU) * r * 0.92, Math.sin(i / 14 * TAU) * r * 0.92, r * 0.18), '#9A1A1A', { shadow: 0, edge: 0 }); cut(P_circ(0, 0, r), '#B0201E', { shadow: 0.35, edge: 4 }); ctx.restore(); }
function bookOpen(lt, t) { vgrad('#120806', '#2A1408'); cut(P_rr(140, 700, 800, 560, 16), '#6A2A1A', { shadow: 0.4, edge: 4 }); cut(P_rr(170, 720, 370, 520, 8), '#EEDDB8', { shadow: 0.2, edge: 2 }); cut(P_rr(540, 720, 370, 520, 8), '#EEDDB8', { shadow: 0.2, edge: 2 }); const f = (lt * 1.6) % 1; ctx.save(); ctx.translate(540, 980); ctx.scale(Math.cos(f * Math.PI), 1); cut(P_rr(0, -260, 370, 520, 8), '#F6EAD0', { shadow: 0.2, edge: 2 }); ctx.restore(); for (let i = 0; i < 9; i++) for (const px of [200, 570]) cut(P_rr(px, 780 + i * 48, 300 - (i % 3) * 40, 10, 4), 'rgba(110,70,30,0.45)', { shadow: 0, edge: 0 }); glow(540, 820, 380, '#FFD27A', 0.28); sparks(540, 800, t, 34, 380); }
function diyaField(t, k, y0 = 900) { for (let r = 0; r < 7; r++) for (let i = 0; i < 9; i++) { const idx = r * 9 + i; const on = clamp(k * 63 - idx); const s = 0.35 + r * 0.08, y = y0 + r * 120, x = 540 + (i - 4) * (110 + r * 22); diya(x, y, s, t + idx, on); } }
function orbs(t, k, tx = 540, ty = 900, n = 60) { for (let i = 0; i < n; i++) { const a = rnd(i) * TAU, r0 = 500 + rnd(i + 7) * 500, ph = clamp(k + rnd(i + 3) * 0.3 - 0.3); const r = r0 * (1 - ph), x = tx + Math.cos(a + t * 0.2) * r, y = ty + Math.sin(a + t * 0.2) * r * 0.9; glow(x, y, 22, '#FFF2C8', 0.8 * (1 - ph * 0.5)); } }
function cosmos(t) { vgrad('#05040E', '#120A24'); stars(t, 120, -100, 1900, 3, 0.8); ctx.save(); ctx.translate(540, 820); ctx.rotate(t * 0.05); for (let i = 0; i < 160; i++) { const a = i * 0.25, r = 20 + i * 3.2; glow(Math.cos(a) * r, Math.sin(a) * r * 0.45, 10, i % 3 ? '#9FB8FF' : '#FFD8A0', 0.5); } ctx.restore(); }
function yagnaKund(x, y, s, t, f = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-200, -40, 400, 80, 8), '#8A5A3A', { shadow: 0.3, edge: 3 }); cut(P_rr(-150, -60, 300, 30, 6), '#6A3A2A', { shadow: 0, edge: 2 }); ctx.restore(); flames(x, y - 60 * s, 1.1 * s * f, t); glow(x, y - 160 * s, 300 * s, '#FF9A3A', 0.5 * f); }
function darkWord(txt, x, y, size, a = 1) { if (a <= 0) return; const g = ctx.createRadialGradient(x, y, 10, x, y, size * 2.6); g.addColorStop(0, `rgba(8,4,12,${0.8 * a})`); g.addColorStop(1, 'rgba(8,4,12,0)'); ctx.fillStyle = g; ctx.fillRect(x - size * 3, y - size * 2, size * 6, size * 4); goldWord(txt, x, y, size, a); }
function hood(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < 5; i++) { const a = -0.9 + i * 0.45; cut(() => { ctx.beginPath(); ctx.ellipse(Math.sin(a) * 260, -Math.cos(a) * 220, 70, 120, a, 0, TAU); }, '#2A5A4A', { shadow: 0.3, edge: 3 }); cut(P_circ(Math.sin(a) * 280, -Math.cos(a) * 250, 8), '#FFE14D', { shadow: 0, edge: 0 }); } ctx.restore(); }
function shesh(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < 3; i++) { const yy = -i * 62, rx = 520 - i * 50; cut(() => { ctx.beginPath(); ctx.ellipse(0, yy, rx, 66, 0, 0, TAU); }, i % 2 ? '#2E6A5A' : '#3E7E6A', { shadow: 0.35, edge: 4 }); for (let k = 0; k < 12; k++) cut(P_circ(-rx + 70 + k * (rx * 2 - 140) / 11, yy - 8, 9), 'rgba(240,220,140,0.4)', { shadow: 0, edge: 0 }); } ctx.restore(); }
function anant(x, y, s, t, o = {}) { shesh(x, y + 80 * s, s, t); hood(x - 330 * s, y - 330 * s, 0.85 * s, t); ctx.save(); ctx.translate(x + 330 * s, y - 70 * s); ctx.rotate(-Math.PI / 2 + 0.16); vishnu(0, 0, { s: s * 0.82, t, aura: o.aura ?? 0.35, pose: 'dhyana', eyeGlow: o.eyeGlow || 0 }); ctx.restore(); }
function milk(t, top = '#CFE0EA', bot = '#7E9AB4') { vgrad(top, bot); for (let k = 0; k < 7; k++) { ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 6; ctx.beginPath(); for (let i = 0; i <= 24; i++) { const xx = -100 + i * 55, yy = 1250 + k * 110 + Math.sin(i * 0.7 + t * 1.6 + k) * 14; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } }
function sea(t, y = 1350, col = '#0A1A2E', line = 'rgba(190,220,255,0.25)') { cut(P_rr(-100, y, W + 200, H - y + 200, 0), col, { shadow: 0, edge: 0 }); for (let k = 0; k < 6; k++) { ctx.strokeStyle = line; ctx.lineWidth = 5; ctx.beginPath(); for (let i = 0; i <= 24; i++) { const xx = -100 + i * 55, yy = y + 40 + k * 90 + Math.sin(i * 0.7 + t * 1.6 + k) * 10; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } }
function foot(x, y, s, a = 1, col = '#F6C64A') { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); glow(0, 0, 220, '#FFB84A', 0.35); cut(() => { ctx.beginPath(); ctx.ellipse(0, 30, 62, 120, 0, 0, TAU); }, col, { shadow: 0.2, edge: 3 }); for (const [fx, fy, r] of [[-44, -112, 22], [-12, -128, 18], [16, -128, 16], [40, -118, 14], [58, -98, 12]]) cut(P_circ(fx, fy, r), col, { shadow: 0.2, edge: 2 }); ctx.restore(); }
function dashFoot(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 30; ctx.strokeStyle = `rgba(246,198,74,${0.6 + 0.3 * Math.sin(t * 5)})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, 30, 62, 120, 0, 0, TAU); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
function moonRow(k, y = 1500) { for (let i = 0; i < 4; i++) { const a = clamp(k * 4 - i); const x = 180 + i * 240; cut(P_circ(x, y, 80), '#2A2440', { shadow: 0.2, edge: 3 }); if (a > 0) bigMoon(x, y, 80, a); } }
function tiles(names, k, y = 1450) { names.forEach((n, i) => { const a = clamp(k * names.length - i); if (a <= 0) return; const x = 165 + i * 250; ctx.save(); ctx.globalAlpha *= a; ctx.translate(0, (1 - eo(a)) * 60); cut(P_rr(x - 112, y - 160, 224, 320, 18), '#2A1A10', { shadow: 0.4, edge: 4 }); cut(P_rr(x - 98, y - 146, 196, 292, 12), '#F2E2C0', { shadow: 0, edge: 0 }); bigMoon(x, y - 60, 44, 1); bigText(n, x, y + 80, 44, '#5A2A10'); ctx.restore(); }); }
function earth(x, y, r) { cut(P_circ(x, y, r), '#2E6AA0', { shadow: 0.3, edge: 4 }); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); for (const [dx, dy, rr] of [[-0.3, -0.2, 0.35], [0.35, 0.2, 0.3], [-0.1, 0.45, 0.22], [0.4, -0.4, 0.18]]) cut(P_circ(x + dx * r, y + dy * r, rr * r), '#4E8A3A', { shadow: 0, edge: 0 }); ctx.restore(); glow(x, y, r * 1.4, '#9FC4FF', 0.25); }
function vamana(x, y, h, t) { const s = h / 1150; ctx.save(); ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 12 * s; ctx.beginPath(); ctx.moveTo(x + 190 * s, y - 420 * s); ctx.lineTo(x + 190 * s, y - 1300 * s); ctx.stroke(); cut(() => { ctx.beginPath(); ctx.moveTo(x - 180 * s, y - 1190 * s); ctx.quadraticCurveTo(x + 190 * s, y - 1500 * s, x + 560 * s, y - 1190 * s); ctx.closePath(); }, '#E8B048', { shadow: 0.3, edge: 3 }); ctx.restore(); vboy(x, y, h, t); }
function vboy(x, y, h, t) { raja({ x, y, h, t, pose: 'stand', robe: '#F2C14E', sash: '#F7EFDC', eyes: 1, crown: false, wrap: '#1A1210', bun: true, boy: true }); const s = h / 1150; ctx.strokeStyle = '#5A2A1A'; ctx.lineWidth = 6 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y - 885 * s, 22 * s, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke(); }
function bali(x, y, h, t, pose = 'stand', dir = 1) { raja({ x, y, h, t, pose, robe: '#7A1A2A', sash: '#F2C14E', eyes: pose === 'tapas' ? 0 : 1, dir, crown: true }); }
function palace(t) { vgrad('#2A0E14', '#4A1A1A'); for (const px of [140, 940]) { cut(P_rr(px - 50, 300, 100, 1300, 10), '#6A2A1A', { shadow: 0.3, edge: 3 }); cut(P_rr(px - 70, 280, 140, 40, 8), '#C8922E', { shadow: 0.2, edge: 2 }); } cut(P_rr(-100, 1500, W + 200, 600, 0), '#3A140E', { shadow: 0, edge: 0 }); }
function ledge(y = 1480) { cut(P_rr(-100, y, W + 200, H - y + 200, 0), '#2A100C', { shadow: 0.3, edge: 4 }); cut(P_rr(-100, y, W + 200, 16, 0), '#C8922E', { shadow: 0, edge: 0 }); }
function panel(x, w, fn, label) { ctx.save(); ctx.beginPath(); ctx.rect(x, 300, w, 1260); ctx.clip(); ctx.translate(x + w / 2 - 540 * 0.36, 300 + 630 - 900 * 0.36); ctx.scale(0.36, 0.36); fn(); ctx.restore(); ctx.strokeStyle = '#C8922E'; ctx.lineWidth = 5; ctx.strokeRect(x, 300, w, 1260); goldWord(label, x + w / 2, 1680, 72, 1); }
export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.05);
  const W_ = (w, i) => { try { const v = Wd(w, i) - cut_(i); return isFinite(v) ? v : 0.5; } catch (e) { return 0.5; } };
  const shot = (i, note, draw, o = {}) => add({ id: 'S' + String(i + 1).padStart(2, '0'), at: cut_(i), cam: o.cam || [540, 900], zoom: o.zoom ?? 0.05, capY: o.capY ?? 1500, trans: o.trans, note, draw });
  const GY = 1320;
  const sub = (id, at, note, draw, o = {}) => add({ id, at, cam: o.cam || [540, 900], zoom: o.zoom ?? 0.06, capY: 1500, trans: o.trans, note, draw });
  const VECU = (t, o = {}) => { vgrad(o.b1 || '#0E1430', o.b2 || '#04060E'); stars(t, 60, -100, 1900, 3, 0.6); vishnu(540, 3450, { s: 3.6, t, aura: o.aura ?? 0.6, pose: 'dhyana', eyeGlow: o.eyeGlow || 0 }); vignette(0.6); };
  const SLEEP = (t, o = {}) => { nightSky(t, '#0A0E24', '#1E2A4A'); bigMoon(820, 360, 80, 1); sea(t, 1330); anant(560, 1350, o.s || 0.6, t, o); };
  const GATE = (t, o = {}) => { patalGate(t); vishnu(860, 1520, { s: 0.62, t, aura: 0.7, pose: 'bless' }); if (o.bali) bali(250, 1560, 700, t, 'tapas', 1); };
  const DHY = (t, k = 1) => { vgrad('#120A24', '#05030C'); mandala(t, 0.22); vishnu(540, 1600, { s: 1.15, t, aura: 1, pose: 'dhyana' }); orbs(t, k, 540, 1000); };
  // line 0
  sub('A', 0, 'ECU Vishnu ji, eyes closed, starlight; pill VISHNU', (lt, d, t) => { VECU(t); pill('VISHNU', 1); }, { zoom: 0.08 });
  sub('B', 1.30, 'wide: Vishnu reclining on Sheshnag over the cosmic ocean at night', (lt, d, t) => { SLEEP(t, { s: 0.62 }); vignette(0.5); }, { zoom: 0.05, cam: [540, 1100] });
  sub('C', 1.76, 'four moons light up one by one; gold "4 महीने"', (lt, d, t) => { nightSky(t, '#070818', '#18183A'); moonRow(clamp(lt / 1.0), 1300); goldWord('4 महीने', 540, 560, 150, eo(clamp(lt / 0.3))); vignette(0.5); }, { zoom: 0.05 });
  // line 1
  sub('D', 2.96, 'night: a gibbous moon over the sea, Vishnu lies down to rest; pill DEVSHAYANI EKADASHI', (lt, d, t) => { SLEEP(t, { s: 0.5, aura: 0.6 - 0.4 * clamp(lt / 1.4) }); pill('DEVSHAYANI EKADASHI', 1); vignette(0.5); }, { zoom: 0.07, cam: [600, 1200] });
  sub('E', 4.47, 'dawn: the sun rises and Vishnu rises up, awake; pill DEVUTHANI EKADASHI', (lt, d, t) => { vgrad('#F2B070', '#6A7AA0'); sunDisc(540, 820 - 160 * eo(clamp(lt / 1.4)), 120, t); godRays(540, 820, 0, TAU, 14, 1200, '#FFE6A0', 0.18, t); sea(t, 1380, '#3A4A6A', 'rgba(255,230,180,0.35)'); vishnu(540, 1900 - 300 * eo(clamp(lt / 1.4)), { s: 0.8, t, aura: 0.9, pose: 'bless' }); pill('DEVUTHANI EKADASHI', 1); vignette(0.4); }, { zoom: 0.05 });
  sub('F', 6.12, 'a wedding mandap: marigold garland and a sacred fire', (lt, d, t) => { vgrad('#5A1A14', '#2A0A08'); garland(540, 420, 900, t); garland(540, 520, 760, t + 1); yagnaKund(540, 1450, 1.5, t); diya(220, 1550, 1.0, t); diya(860, 1550, 1.0, t); vignette(0.5); }, { zoom: 0.06 });
  sub('G', 6.73, 'auspicious things: a kalash among a field of diyas', (lt, d, t) => { vgrad('#2A1408', '#120804'); diyaField(t, eo(clamp(lt / 0.5)), 1100); vessel(540, 1500, 1.6, '#C8922E'); glow(540, 1350, 260, '#FFD27A', 0.3); vignette(0.55); }, { zoom: 0.07 });
  sub('H', 7.33, 'the mandap dims and a heavy lock appears over it', (lt, d, t) => { vgrad('#2A0E0C', '#0E0404'); garland(540, 420, 900, t); yagnaKund(540, 1450, 1.5, t, 1 - eo(clamp(lt / 0.6))); ctx.fillStyle = `rgba(0,0,0,${0.45 * clamp(lt / 0.6)})`; ctx.fillRect(0, 0, W, H); lock(540, 700, 2.6 * lerp(1.3, 1, eo(clamp(lt / 0.35))), 0); vignette(0.6); }, { zoom: 0.07 });
  sub('I', 8.40, 'four month cards appear: श्रावण, भाद्रपद, आश्विन, कार्तिक', (lt, d, t) => { vgrad('#1A1008', '#080402'); tiles(['श्रावण', 'भाद्रपद', 'आश्विन', 'कार्तिक'], clamp(lt / 1.4), 1450); goldWord('शुभ काम बंद', 540, 560, 120, eo(clamp(lt / 0.4))); vignette(0.5); }, { zoom: 0.05 });
  // line 2
  sub('J', 10.46, 'gold "चातुर्मास" with four moons circling below', (lt, d, t) => { nightSky(t, '#05060E', '#141030'); goldWord('चातुर्मास', 540, 620, 170, eo(clamp(lt / 0.4))); for (let i = 0; i < 4; i++) { const a = t * 0.6 + i * TAU / 4; bigMoon(540 + Math.cos(a) * 300, 1450 + Math.sin(a) * 110, 60, 1); } vignette(0.5); }, { zoom: 0.07 });
  sub('K', 11.83, 'candlelit scroll, gold "मान्यता"', (lt, d, t) => { vgrad('#0E0806', '#24140A'); diya(200, 1500, 0.9, t); scroll(540, 1300, 820, eo(clamp(lt / 0.5))); goldWord('मान्यता', 540, 560, 140, 1); vignette(0.6); }, { zoom: 0.06 });
  sub('L', 12.55, 'the milky ocean, camera tilts down to the great serpent bed', (lt, d, t) => { milk(t); anant(540, 1450, 0.7, t, { aura: 0.5 }); vignette(0.35); }, { zoom: 0.05, cam: [540, 1150] });
  sub('M', 13.72, 'closer: Vishnu asleep on Sheshnag; pill KSHEER SAAGAR', (lt, d, t) => { milk(t); anant(600, 1350, 1.0, t, { aura: 0.5 }); pill('KSHEER SAAGAR', 1); vignette(0.4); }, { zoom: 0.07, cam: [460, 1000] });
  sub('N', 14.54, 'very close on the sleeping face under the serpent hood', (lt, d, t) => { milk(t, '#AFC4D4', '#5E7A94'); anant(980, 1700, 2.0, t, { aura: 0.4 }); vignette(0.55); }, { zoom: 0.08, cam: [540, 900] });
  // line 3
  sub('O', 15.32, 'darkness, one small flame; gold "लेकिन"', (lt, d, t) => { vgrad('#060406', '#000'); diya(540, 1500, 1.2, t); darkWord('लेकिन', 540, 640, 150, eo(clamp(lt / 0.3))); vignette(0.7); }, { zoom: 0.06 });
  sub('P', 15.77, 'the whole cosmos turning behind a giant meditating Vishnu', (lt, d, t) => { cosmos(t); vishnu(540, 1900, { s: 1.4, t, aura: 1, pose: 'dhyana' }); vignette(0.5); }, { zoom: 0.05 });
  sub('Q', 16.27, 'night sky, gold "नींद?" – a big question mark grows', (lt, d, t) => { nightSky(t, '#060818', '#1A1A3A'); bigMoon(540, 1450, 150, 1); goldWord('नींद', 540, 560, 160, eo(clamp(lt / 0.3))); goldWord('?', 540, 780, 120 + 80 * eo(clamp((lt - 0.8) / 0.4)), clamp((lt - 0.8) / 0.3)); vignette(0.55); }, { zoom: 0.06 });
  // line 4
  sub('R', 17.98, 'a little brahmin boy with an umbrella walks into golden light; pill VAAMAN AVATAAR', (lt, d, t) => { vgrad('#F2C080', '#C88A5A'); sunDisc(820, 480, 90, t); cut(P_rr(-100, 1500, W + 200, 600, 0), '#8A6A3A', { shadow: 0, edge: 0 }); vamana(lerp(420, 520, clamp(lt / 1.5)), 1560, 760, t); pill('VAAMAN AVATAAR', 1); vignette(0.4); }, { zoom: 0.05 });
  sub('S', 18.66, 'an old book opens; gold "भागवत पुराण"', (lt, d, t) => { bookOpen(lt, t); goldWord('भागवत पुराण', 540, 520, 120, 1); vignette(0.55); }, { zoom: 0.06 });
  sub('T', 19.25, 'close on Vamana, calm smile, sunlit', (lt, d, t) => { vgrad('#F2C080', '#B87A4A'); glow(540, 700, 500, '#FFE6A0', 0.4); vboy(540, 5030, 5400, t); vignette(0.5); }, { zoom: 0.08 });
  // line 5
  sub('U', 20.54, 'King Bali in his palace beside a yagna fire; pill RAJA BALI', (lt, d, t) => { palace(t); yagnaKund(800, 1560, 1.1, t); bali(400, 1620, 1100, t, 'stand', 1); pill('RAJA BALI', 1); vignette(0.5); }, { zoom: 0.05, cam: [480, 900] });
  sub('V', 21.32, 'three golden footprints appear one by one; gold "3 पग"', (lt, d, t) => { vgrad('#1A1008', '#080402'); for (let i = 0; i < 3; i++) foot(270 + i * 270, 1350 - (i % 2) * 80, 1.0, clamp(lt * 3 - i * 0.9)); goldWord('3 पग', 540, 560, 160, 1); vignette(0.5); }, { zoom: 0.05 });
  sub('W', 21.99, 'Bali pours water from a golden pot into Vamana\'s cupped hands – the gift', (lt, d, t) => { palace(t); bali(300, 1700, 1250, t, 'decree', 1); ctx.save(); ctx.translate(560, 760); ctx.rotate(0.7); vessel(0, 0, 1.0, '#C8922E'); ctx.restore(); ctx.strokeStyle = 'rgba(190,230,255,0.8)'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(620, 800); ctx.quadraticCurveTo(680, 900 + Math.sin(t * 9) * 6, 720, 1180); ctx.stroke(); cuppedHands(730, 1240, 0.6, t); vignette(0.5); }, { zoom: 0.07, cam: [600, 1000] });
  sub('X', 22.72, 'Vamana grows into giant Vishnu, rising above the earth into the stars', (lt, d, t) => { cosmos(t); earth(540, 2300, 900); const k = eo(clamp(lt / 1.1)); vishnu(540, 1700, { s: lerp(0.35, 1.25, k), t, aura: 1, pose: 'raise' }); vignette(0.45); }, { zoom: 0.05 });
  sub('Y', 23.95, 'a giant glowing foot strides across the whole universe', (lt, d, t) => { cosmos(t); earth(220, 1600, 200); cut(P_circ(860, 520, 60), '#C86A3A', { shadow: 0.3, edge: 3 }); cut(P_circ(240, 420, 36), '#D8C8A0', { shadow: 0.3, edge: 2 }); const k = eo(clamp(lt / 0.8)); foot(lerp(250, 760, k), lerp(1500, 700, k), 2.4, 1); vignette(0.45); }, { zoom: 0.05 });
  sub('Z', 24.73, 'two footprints glow – one on earth, one among the stars; gold "2 पग"', (lt, d, t) => { cosmos(t); earth(540, 2250, 820); foot(380, 1520, 1.3, 1); foot(700, 780, 1.3, clamp(lt / 0.3)); goldWord('2 पग', 540, 420, 140, 1); vignette(0.45); }, { zoom: 0.06 });
  // line 6
  sub('AA', 25.50, 'two gold footprints and an empty dashed one pulsing – where is the third?', (lt, d, t) => { vgrad('#1A1008', '#080402'); foot(290, 1380, 1.0, 1); foot(540, 1300, 1.0, 1); dashFoot(790, 1380, 1.0, t); goldWord('?', 790, 1380, 140, clamp(lt / 0.3)); goldWord('तीसरा पग', 540, 560, 130, 1); vignette(0.5); }, { zoom: 0.06 });
  sub('AB', 26.56, 'Bali kneels with joined hands before little Vamana', (lt, d, t) => { palace(t); vamana(800, 1560, 800, t); bali(330, 1880, 1200, t, 'tapas', 1); ledge(1500); vignette(0.5); }, { zoom: 0.06, cam: [480, 950] });
  sub('AC', 27.27, 'close: a glowing divine foot comes down gently onto Bali\'s bowed crown', (lt, d, t) => { vgrad('#3A140E', '#120604'); bali(540, 5030 + 300, 5400, t, 'tapas', 1); const k = eo(clamp(lt / 1.0)); glow(540, 300, 500, '#FFE6A0', 0.5 * k); foot(540, lerp(-300, 250, k), 2.6, 1, '#FFF0C8'); vignette(0.55); }, { zoom: 0.07 });
  // line 7
  sub('AD', 28.48, 'Vishnu ji, pleased, raises his hand in blessing; golden sparks', (lt, d, t) => { vgrad('#1A2A4A', '#060A18'); glow(540, 700, 600, '#FFE6A0', 0.3); vishnu(540, 1700, { s: 1.15, t, aura: 1, pose: 'bless' }); sparks(540, 800, t, 34, 420); vignette(0.5); }, { zoom: 0.06 });
  sub('AE', 29.57, 'rays of blessing fall on Bali\'s joined hands; gold "वरदान"', (lt, d, t) => { palace(t); godRays(540, -100, 0.3 * Math.PI, 0.7 * Math.PI, 10, 2000, '#FFE6A0', 0.22, t); bali(540, 1880, 1250, t, 'tapas', 1); ledge(1500); goldWord('वरदान', 540, 1700, 120, eo(clamp(lt / 0.3))); vignette(0.5); }, { zoom: 0.06 });
  sub('AF', 30.32, 'again the four moons light up; gold "4 महीने"', (lt, d, t) => { nightSky(t, '#070818', '#18183A'); moonRow(clamp(lt / 0.8), 1350); goldWord('4 महीने', 540, 560, 150, 1); vignette(0.5); }, { zoom: 0.06 });
  sub('AG', 31.20, 'the glowing gate of Paatal lok underground; pill PAATAAL LOK', (lt, d, t) => { patalGate(t); pill('PAATAAL LOK', 1); vignette(0.5); }, { zoom: 0.06, cam: [540, 1000] });
  sub('AH', 31.77, 'Vishnu ji sits at Bali\'s door as its guard; Bali bows', (lt, d, t) => { GATE(t, { bali: true }); vignette(0.5); }, { zoom: 0.06 });
  sub('AI', 32.98, 'a red seal stamps the promise; gold "वचन"', (lt, d, t) => { vgrad('#1A0E08', '#080402'); scroll(540, 1250, 760, 1); seal(540, 1380, 110, clamp(lt / 0.35)); goldWord('वचन', 540, 560, 170, 1); vignette(0.55); }, { zoom: 0.07 });
  // line 8
  sub('AJ', 33.96, 'ECU Vishnu ji – his closed eyes begin to glow: he is not asleep', (lt, d, t) => { VECU(t, { eyeGlow: 0.4 * eo(clamp(lt / 1.0)), aura: 0.8 }); }, { zoom: 0.09 });
  sub('AK', 35.23, 'devotee Bali offers a lamp; Vishnu blesses him; pill BHAKT BALI', (lt, d, t) => { patalGate(t); bali(330, 1880, 1150, t, 'tapas', 1); diya(470, 1440, 1.1, t); vishnu(800, 1560, { s: 0.7, t, aura: 0.9, pose: 'bless' }); ledge(1500); pill('BHAKT BALI', 1); vignette(0.5); }, { zoom: 0.06 });
  sub('AL', 36.42, 'wide: Paatal gate with Vishnu on guard, slow push; gold "वचन"', (lt, d, t) => { GATE(t); goldWord('वचन', 540, 520, 140, eo(clamp(lt / 0.3))); vignette(0.5); }, { zoom: 0.08, cam: [700, 1100] });
  // line 9
  sub('AM', 37.66, 'three scholars reading scrolls by lamplight', (lt, d, t) => { vgrad('#1A0E06', '#080402'); for (const [x, s, dir] of [[220, 0.95, 1], [540, 1.1, 1], [860, 0.95, -1]]) rishi(x, 1700, { s, t, pose: 'stand', dir }); diya(380, 1560, 1.0, t); diya(700, 1560, 1.0, t); scroll(540, 1650, 600, 1); vignette(0.55); }, { zoom: 0.06 });
  sub('AN', 39.22, 'Vishnu reclining inside a slowly turning mandala of light; pill YOG NIDRA', (lt, d, t) => { vgrad('#120A24', '#05030C'); mandala(t, 0.25); glow(540, 1200, 600, '#9FC4FF', 0.2); anant(560, 1350, 0.62, t, { aura: 0.8 }); pill('YOG NIDRA', 1); vignette(0.5); }, { zoom: 0.07 });
  sub('AO', 40.81, 'deep meditation: lights converge into the seated Vishnu', (lt, d, t) => { DHY(t, clamp(lt / 1.1)); vignette(0.5); }, { zoom: 0.06 });
  sub('AP', 41.99, 'ECU: calm face, eyes glowing softly', (lt, d, t) => { VECU(t, { eyeGlow: 0.3, aura: 1 }); }, { zoom: 0.07 });
  // line 10
  sub('AQ', 42.86, 'sleep: Vishnu on Sheshnag', (lt, d, t) => { SLEEP(t, { s: 0.6 }); goldWord('नींद', 540, 520, 150, 1); vignette(0.5); }, { zoom: 0.06 });
  sub('AR', 43.27, 'promise: Vishnu at Bali\'s gate', (lt, d, t) => { GATE(t, { bali: true }); goldWord('वचन', 540, 300, 150, 1); vignette(0.5); }, { zoom: 0.06 });
  sub('AS', 43.63, 'meditation: the light mandala', (lt, d, t) => { DHY(t, 1); goldWord('ध्यान', 540, 400, 150, 1); vignette(0.5); }, { zoom: 0.06 });
  sub('AT', 44.28, 'three panels side by side – नींद / वचन / ध्यान – which one?', (lt, d, t) => { vgrad('#0E0A14', '#040208'); panel(30, 320, () => SLEEP(t, { s: 0.6 }), 'नींद'); panel(380, 320, () => GATE(t), 'वचन'); panel(730, 320, () => DHY(t, 1), 'ध्यान'); vignette(0.45); }, { zoom: 0.04 });
  sub('AU', 45.39, 'final: Vishnu ji, calm, golden sparks', (lt, d, t) => { VECU(t, { aura: 1 }); sparks(540, 800, t, 30, 420); }, { zoom: 0.06 });

  return { shots: S, cues: CUES };
}
