// हनुमान जी की जान एक मगरमच्छ ने बचाई थी — Kalanemi (अनकहा रामायण EP2). Ramcharitmanas Lanka Kand 55-58.
// Mahabharata, Stri Parva 25; Mausala Parva.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rnd, circle } from './core/lib.js';
import { L, Le, Wd } from './core/timing.js';
import * as K from './core/kit.js';
import { A, gradSky, paperGrain, stars, glow, rgba, godRays, mist, motes, vignette } from './atmos.js';
import { raja, devi, lightning, krishna, shivling, rain, rishi, hanuman, giri } from './cast.js';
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

// ---------- Kalanemi kit ----------
const LK = { night: '#101A3A', night2: '#0A1028', lake: '#13324A', lakeHi: '#2E6A8A', reed: '#1E3A2A', croc: '#3E5A2A', crocD: '#25381A', belly: '#C9B67A' };
// crocodile in profile, head to the right; open 0..1 jaw; s scale; body length ~1100*s
function croc(x, y, s, t, o = {}) {
  const open = o.open ?? 0.3, sw = Math.sin(t * 5) * 0.06;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s * (o.dir || 1), s * (o.fat ?? 1.5));
  if (o.eyeGlow) glow(250, -70, 120, '#FF3A1A', 0.5 * o.eyeGlow);
  // tail
  cut(() => { ctx.beginPath(); ctx.moveTo(-200, -40); ctx.quadraticCurveTo(-500, -20 + 80 * sw * 10, -760, 40 + 120 * Math.sin(t * 3)); ctx.quadraticCurveTo(-480, 30, -200, 50); ctx.closePath(); }, LK.croc, { shadow: 0.3, edge: 4 });
  // legs
  for (const lx of [-140, 120]) cut(P_poly([[lx - 30, 30], [lx + 30, 30], [lx + 50, 110], [lx - 10, 110]]), LK.crocD, { shadow: 0.2, edge: 3 });
  // body
  cut(() => { ctx.beginPath(); ctx.ellipse(-20, 0, 260, 80, 0, 0, TAU); }, LK.croc, { shadow: 0.4, edge: 5 });
  cut(() => { ctx.beginPath(); ctx.ellipse(-20, 34, 220, 36, 0, 0, Math.PI); }, LK.belly, { shadow: 0, edge: 2 });
  for (let i = 0; i < 11; i++) cut(P_poly([[-300 + i * 50, -66], [-280 + i * 50, -104], [-260 + i * 50, -66]]), LK.crocD, { shadow: 0, edge: 2 });
  // jaws (hinge at 220,-20)
  ctx.save(); ctx.translate(220, -20);
  ctx.save(); ctx.rotate(-0.55 * open); cut(P_poly([[0, -40], [330, -20], [340, 8], [0, 10]]), LK.croc, { shadow: 0.3, edge: 4 }); for (let i = 0; i < 9; i++) cut(P_poly([[30 + i * 34, 8], [44 + i * 34, 8], [37 + i * 34, 34]]), '#F4EED8', { shadow: 0, edge: 1 }); circle(60, -46, 20, '#F4EED8'); circle(64, -46, 9, o.eyeGlow ? '#FF3A1A' : '#120A06'); ctx.restore();
  ctx.save(); ctx.rotate(0.35 * open); cut(P_poly([[0, 10], [320, 14], [300, 44], [0, 50]]), LK.crocD, { shadow: 0.3, edge: 4 }); for (let i = 0; i < 8; i++) cut(P_poly([[40 + i * 34, 14], [54 + i * 34, 14], [47 + i * 34, -10]]), '#F4EED8', { shadow: 0, edge: 1 }); ctx.restore();
  if (open > 0.6) glow(200, 0, 120, '#5A0A06', 0.5);
  ctx.restore(); ctx.restore();
}
// dark lake with reeds; y = water line
function lake(t, y = 1100, o = {}) {
  patta(o.bg || LK.night, t, { trees: false, hills: o.hills ?? true, ground: LK.reed, gy: y - 30, hill: rgba('#000000', 0.35) });
  if (o.stars !== false) stars(t, 90, -200, y - 200, o.seed || 5, 0.7);
  if (o.moon !== false) moonDisc(o.mx ?? 820, o.my ?? 360, 70);
  cut(P_rr(-300, y, W + 600, H, 0), LK.lake, { shadow: 0, edge: 3 });
  ctx.strokeStyle = rgba(LK.lakeHi, 0.6); ctx.lineWidth = 5;
  for (let i = 0; i < 10; i++) { const yy = y + 50 + i * 70; ctx.beginPath(); ctx.moveTo(-60, yy); for (let x = -60; x <= W + 60; x += 90) ctx.quadraticCurveTo(x + 45, yy + 14 * Math.sin(t * 1.3 + i + x / 150), x + 90, yy); ctx.stroke(); }
  for (const [rx, rs] of [[40, 1], [990, 1.1], [160, 0.7]]) reeds(rx, y + 40, rs, t);
}
function reeds(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#0E2014'; ctx.lineCap = 'round'; for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.12 + Math.sin(t * 1.2 + i) * 0.05; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(i * 12 - 36, 0); ctx.quadraticCurveTo(i * 12 - 36 + a * 200, -200, i * 12 - 36 + a * 420, -380 - i * 14); ctx.stroke(); cut(() => { ctx.beginPath(); ctx.ellipse(i * 12 - 36 + a * 400, -360 - i * 14, 10, 34, a, 0, TAU); }, '#4A2E1A', { shadow: 0, edge: 1 }); } ctx.restore(); }
function ripples(x, y, t, n = 3, col = '#9FD0F0') { for (let i = 0; i < n; i++) { const k = (t * 0.7 + i / n) % 1; ctx.strokeStyle = rgba(col, 0.7 * (1 - k)); ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(x, y, 60 + k * 340, 16 + k * 70, 0, 0, TAU); ctx.stroke(); } }
function splash(x, y, k, t) { if (k <= 0 || k >= 1) return; for (let i = 0; i < 18; i++) { const a = -Math.PI * (0.1 + 0.8 * rnd(i)), v = 300 + 400 * rnd(i + 3); const px = x + Math.cos(a) * v * k, py = y + Math.sin(a) * v * k + 900 * k * k; circle(px, py, 14 * (1 - k) + 4, rgba('#BFE6FF', 0.9 * (1 - k))); } }
// thatched hut + dhuni fire; the ashram
function hut(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-200, -260, 400, 260, 6), '#7A5232', { shadow: 0.4, edge: 4 }); cut(P_rr(-60, -170, 120, 170, 40), '#1A0E08', { shadow: 0, edge: 3 });
  cut(P_poly([[-270, -240], [0, -470], [270, -240]]), '#C8A050', { shadow: 0.4, edge: 4 }); for (let i = -5; i <= 5; i++) { ctx.strokeStyle = '#8E6A2A'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(i * 45, -250); ctx.lineTo(i * 8, -440); ctx.stroke(); }
  if (o.evil) { glow(0, -100, 260, '#FF2A10', 0.4 * o.evil); for (const k of [-1, 1]) circle(k * 26, -120, 10, rgba('#FF3A1A', o.evil)); }
  ctx.restore(); }
// Kalanemi as the old sadhu; evil 0..1 reveals red eyes and a demon shadow behind him
function kalanemi(x, y, s, t, o = {}) {
  const ev = o.evil || 0;
  if (ev > 0) { ctx.save(); ctx.globalAlpha = ev; kaal(x + 30 * s, y + 20, 1500 * s, t); ctx.restore(); }
  rishi(x, y, { s, t, pose: o.pose || 'stand', mood: ev > 0.5 ? 'angry' : 'calm', dir: o.dir || 1, aura: 0 });
  if (o.glint) { const k = clamp(o.glint); glow(x + (o.dir || 1) * 26 * s, y - 960 * s, 50 * s * 2, '#FF2A10', 0.8 * k); }
}
function apsara(x, y, h, t, a = 1) { ctx.save(); ctx.globalAlpha = a; glow(x, y - h * 0.55, h * 0.7, '#BFE8FF', 0.45); godRays(x, y - h * 0.55, 0, TAU, 14, h * 0.8, '#E8F6FF', 0.12, t); devi({ x, y: y + Math.sin(t * 2) * 10, h, t, pose: 'stand', sari: '#5ABBD8', border: '#F2E6C8', pallu: '#8AD4EA', glowA: 1 }); ctx.restore(); }
function sunClock(lt, x, y, r, k, t) { // k 0..1 night used up; a sun creeping up behind a horizon arc
  ctx.strokeStyle = rgba('#FFE6A0', 0.35); ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(x, y, r, Math.PI, TAU); ctx.stroke();
  ctx.strokeStyle = rgba('#FF6A2A', 0.95); ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(x, y, r, Math.PI, Math.PI + Math.PI * k); ctx.stroke();
  const a = Math.PI + Math.PI * k; glow(x + Math.cos(a) * r, y + Math.sin(a) * r, 80, '#FFB040', 0.8); circle(x + Math.cos(a) * r, y + Math.sin(a) * r, 22, '#FFD27A'); }
function herb(x, y, s, t, g = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(0, -80, 220, '#9CFFB0', 0.55 * g * (0.8 + 0.2 * Math.sin(t * 4)));
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.32; cut(() => { ctx.beginPath(); ctx.ellipse(Math.cos(a) * 70, -40 + Math.sin(a) * 90, 18, 60, a + Math.PI / 2, 0, TAU); }, i % 2 ? '#7AE08A' : '#4FBF6A', { shadow: 0.2, edge: 2 }); }
  ctx.restore(); }
function lakshmanDown(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.rotate(-Math.PI / 2); lakshman(0, 0, 1150 * s, t, { eyes: 0 }); ctx.restore(); }
function tailWrap(x, y, r, k, t) { ctx.save(); ctx.lineCap = 'round'; for (const [w, c] of [[44, '#B04A1C'], [32, '#D9622B']]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); for (let i = 0; i <= 60 * k; i++) { const a = i / 60 * TAU * 2.2, rr = r * (1 - i / 60 * 0.3); const px = x + Math.cos(a + t * 2) * rr, py = y + Math.sin(a + t * 2) * rr * 1.6; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); } ctx.restore(); }
function epPill(a = 1) { badge('EP 2', a); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut_ = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const W_ = (w, i) => { try { const v = Wd(w, i) - cut_(i); return isFinite(v) ? v : 0.6; } catch (e) { return 0.6; } };
  const shot = (i, note, draw, o = {}) => add({ id: 'S' + String(i + 1).padStart(2, '0'), at: o.at ?? cut_(i), cam: o.cam || [540, 900], zoom: o.zoom ?? 0.08, capY: o.capY ?? 1470, trans: o.trans, note, draw });
  const GY = 1280;
  // 0 HOOK
  shot(0, 'HOOK: night lake, Hanuman huge and waist-deep, a crocodile clamps his leg; jaws snap at t=0.15, water splashes, his eyes wide', (lt, d, t) => {
    if (lt < 0.5) ctx.translate(Math.sin(lt * 80) * 12 * (1 - lt * 2), 0);
    lake(t, 1150, { mx: 860, my: 300 }); hanuman(600, 1720, { s: 1.6, t, pose: 'reach', age: 1, eyes: 1, aura: 0.3 });
    ctx.save(); ctx.globalAlpha = 0.82; cut(P_rr(-300, 1330, W + 600, H, 0), LK.lake, { shadow: 0, edge: 3 }); ctx.restore();
    croc(250, 1470, 1.25, t, { open: lt < 0.15 ? 0.95 : 0.35 + 0.1 * Math.sin(t * 9), eyeGlow: 1, rot: -0.28 }); splash(560, 1220, clamp(lt / 0.9), t); ripples(560, 1260, t, 3);
    flash(lt, 0.12, '#FFFFFF', 0.45, 0.4); epPill(clamp(lt / 0.3)); vignette(0.62);
  }, { zoom: 0.16, cam: [540, 1020] });
  cue(0.12, 'slam', { gain: 0.9 }); cue(0.2, 'swell', { dur: 2.4, gain: 0.5 });
  // 1 stakes
  shot(1, 'battle camp at night: Lakshmana lies unconscious, Rama kneels at his head; a dim lamp flickers', (lt, d, t) => {
    nightField(t, { trees: false }); diyaOut(840, 1330, 1.3, t, 0.7 + 0.3 * Math.sin(t * 9)); lakshmanDown(980, 1260, 0.7, t); ram(250, GY + 60, 760, t, { aura: 0.2 }); fog(t, 1250, 0.35); vignette(0.6);
  }, { zoom: 0.12, cam: [540, 1080], trans: 'whip' });
  cue(cut_(1) + 0.2, 'heartbeat', { gain: 0.7 });
  // 2 baan + herb + sun clock
  { const bw = W_('बाण', 2), sw = W_('सूरज', 2);
    shot(2, 'a blazing shakti arrow streaks across a red sky and strikes; then a glowing Sanjeevani herb, and a sun-clock arc starts filling on "सूरज"', (lt, d, t) => {
      battlefield(t); const k = clamp((lt) / Math.max(bw + 0.3, 0.5)); astraBeam(-80, 300, lerp(-80, 760, k), lerp(300, 1150, k), 1, t, '#FF8A3A');
      if (lt > bw + 0.6) { ctx.fillStyle = rgba('#0A1028', clamp((lt - bw - 0.6) / 0.4) * 0.85); ctx.fillRect(-300, -300, W + 600, H + 600); herb(540, 1000, 1.6, t, clamp((lt - bw - 0.6) / 0.5)); }
      if (lt > sw - 0.1) sunClock(lt, 540, 640, 300, eo(clamp((lt - sw) / 1.4)) * 0.25, t); flash(lt, bw, '#FFD0A0', 0.4); vignette(0.55);
    }, { zoom: 0.1 });
    cue(cut_(2) + bw, 'slam', { gain: 0.9 }); cue(cut_(2) + sw, 'tock', { gain: 0.6 }); }
  // 3 fly + Ravana knows
  { const rw = W_('रावण', 3);
    shot(3, 'Hanuman streaks across the moonlit sky toward snowy peaks; then smash to Ravana grinning in red light on "रावण"', (lt, d, t) => {
      if (lt < rw) { patta('#1A2450', t, { trees: false, ground: '#0E1430', gy: 1500, hill: rgba('#DDE6FF', 0.25) }); stars(t, 120, -200, 1300, 6, 0.8); moonDisc(200, 360, 60);
        giri(850, 1500, { s: 1.1, t, col: ['#C8D4EA', '#E2EAF6', '#FFFFFF'] }); const k = eio(clamp(lt / Math.max(rw, 0.5))); hanuman(lerp(120, 760, k), lerp(1100, 700, k), { s: 0.75, t, pose: 'fly', age: 1, aura: 0.9, eyes: 1, rot: -0.3 }); cloudBand(1450, t); }
      else { patta('#6A0A14', t, { ground: '#1A0408', trees: false }); ravana(540, GY + 40, { h: 1250, t, aura: 1, laugh: 0.5, glowEye: 0.8 }); flash(lt, rw, '#FFD0C0', 0.35); }
      vignette(0.6);
    }, { zoom: 0.1 });
    cue(cut_(3) + 0.1, 'whoosh', { gain: 0.6 }); cue(cut_(3) + rw, 'slam', { gain: 1 }); }
  // 4 ashram
  shot(4, 'a quiet ashram by a lake under the moon: thatched hut, smoking dhuni fire, an old saffron sadhu chants with a rosary; Hanuman lands in the background', (lt, d, t) => {
    lake(t, 1250, { mx: 860, my: 330, hills: true }); hut(820, 1250, 0.9, t); flames(560, 1330, 0.5, t); kalanemi(330, 1420, 0.75, t, {});
    const k = eo(clamp(lt / 1.2)); hanuman(900, lerp(600, 1400, k), { s: 0.45, t, pose: k < 1 ? 'fly' : 'stand', age: 1, eyes: 1 }); motes(t, 24, [0, 300, 1080, 1500], '#FFD9A0', 0.6); vignette(0.55);
  }, { zoom: 0.1, cam: [540, 1000] });
  cue(cut_(4) + 0.3, 'bell', { gain: 0.35 });
  // 5 KAL speaks (dialogue close-up) with a single red glint
  shot(5, 'close on the sadhu: kind smile, white beard, hand pointing to the lake; on "मंत्र" one eye flickers red for a split second', (lt, d, t) => {
    patta('#2A1A2A', t, { trees: false, hills: false, ground: '#140A10', gy: 1650 }); flames(880, 1650, 0.9, t); kalanemi(500, 2350, 2.0, t, { glint: lt > d - 1.0 && lt < d - 0.7 ? 1 : 0, pose: 'stand' }); vignette(0.62);
  }, { zoom: 0.06, cam: [540, 820], capY: 1560 });
  cue(cut_(6) - 0.85, 'tock', { gain: 0.5 });
  // 6 Hanuman stops; clock ticking
  shot(6, 'Hanuman folds his hands before the sadhu at the hut; the moon visibly slides down and a sun-clock arc fills at the top', (lt, d, t) => {
    lake(t, 1250, { mx: lerp(860, 980, lt / d), my: lerp(330, 520, lt / d) }); hut(880, 1250, 0.8, t); kalanemi(300, 1420, 0.8, t, {}); hanuman(700, 1450, { s: 0.85, t, pose: 'stand', age: 1, eyes: 1, dir: -1 });
    sunClock(lt, 540, 560, 260, 0.25 + 0.25 * eo(clamp(lt / d)), t); vignette(0.55);
  }, { zoom: 0.1 });
  for (let i = 0; i < 4; i++) cue(cut_(6) + 1.2 + i * 0.5, 'tock', { gain: 0.45 });
  // 7 into water, grabbed
  { const jw = W_('जकड़', 7);
    shot(7, 'Hanuman wades into the black lake, ripples spreading; on "जकड़" the water explodes and jaws clamp his leg, camera shakes', (lt, d, t) => {
      if (lt > jw && lt < jw + 0.5) ctx.translate(Math.sin(lt * 90) * 14, Math.cos(lt * 70) * 8);
      lake(t, 1100, { mx: 980, my: 520 }); const k = eo(clamp(lt / Math.max(jw, 0.5))); hanuman(560, lerp(1350, 1600, k), { s: 1.05, t, pose: lt > jw ? 'reach' : 'stand', age: 1, eyes: 1 }); ripples(560, 1180, t, 3);
      if (lt > jw - 0.15) { croc(420, 1460, 0.9, t, { open: 0.9 - 0.6 * clamp((lt - jw) / 0.2), eyeGlow: 1, rot: -0.1 }); splash(560, 1150, clamp((lt - jw) / 0.9), t); } flash(lt, jw, '#BFE6FF', 0.4); vignette(0.6);
    }, { zoom: 0.14, cam: [540, 1050] });
    cue(cut_(7) + 0.3, 'whoosh', { gain: 0.3 }); cue(cut_(7) + jw, 'slam', { gain: 1 }); }
  // 8 fight: tear apart
  { const cw = W_('चीर', 8);
    shot(8, 'WOW: Hanuman rises out of the water lifting the giant crocodile above his head by its jaws; on "चीर" a white flash and a shockwave ring, water fountains', (lt, d, t) => {
      lake(t, 1250, { mx: 980, my: 560, stars: true }); const k = eo(clamp(lt / Math.max(cw, 0.6)));
      hanuman(540, 1700, { s: 1.25, t, pose: 'leap', age: 1, eyes: 1, aura: lt > cw ? 1 : 0.3 }); croc(560, lerp(1300, 620, k), lerp(0.7, 0.9, k), t, { open: 0.9, rot: lerp(-0.2, -0.9, k) + (lt > cw ? Math.sin(t * 30) * 0.05 : 0) });
      splash(540, 1250, clamp((lt) / 1.2), t); ring(lt, cw, 540, 700, '#FFFFFF', 0.9); flash(lt, cw, '#FFFFFF', 0.6); vignette(0.55);
    }, { zoom: 0.12, cam: [540, 1000] });
    cue(cut_(8) + 0.2, 'drum', { gain: 0.8 }); cue(cut_(8) + cw, 'slam', { gain: 1 }); }
  // 9 light rises, apsara
  { const aw = W_('अप्सरा', 9);
    shot(9, 'silence; a column of pale-blue light rises from the still water; on "अप्सरा" a glowing apsara stands on the lake surface, Hanuman steps back amazed', (lt, d, t) => {
      lake(t, 1250, { bg: '#0E1A3A', mx: 980, my: 600 }); const k = eo(clamp(lt / 1.2)); glow(540, 1100, 500 * k, '#BFE8FF', 0.6); godRays(540, 1150, -Math.PI, 0, 12, 1100 * k, '#E8F6FF', 0.2, t);
      if (lt > aw - 0.3) apsara(540, 1300, 900, t, clamp((lt - aw + 0.3) / 0.6)); hanuman(900, 1500, { s: 0.7, t, pose: 'stand', age: 1, eyes: 1, dir: -1 }); petals(t, 0.4 * k); flash(lt, aw, '#E8F6FF', 0.4); vignette(0.5);
    }, { zoom: 0.1, cam: [540, 980] });
    cue(cut_(9) + 0.3, 'swell', { dur: 2, gain: 0.5 }); cue(cut_(9) + aw, 'bell', { gain: 0.9 }); }
  // 10 APS warns; cut-in of the sadhu turning demon on "कालनेमि"
  { const kw = W_('कालनेमि', 10);
    shot(10, 'the apsara, close, urgent, pointing back toward the ashram; on "कालनेमि" smash-cut: the sadhu by the fire, his shadow becomes a hooded demon with red eyes', (lt, d, t) => {
      if (lt < kw - 0.1) { patta('#0E2040', t, { trees: false, hills: false, ground: '#0A1428', gy: 1650 }); apsara(540, 2300, 1900, t, 1); }
      else { patta('#3A0A10', t, { trees: false, ground: '#140406' }); flames(760, 1330, 0.8, t); kalanemi(420, 1420, 0.95, t, { evil: eo(clamp((lt - kw) / 0.6)) }); flash(lt, kw, '#FF6A40', 0.4); }
      vignette(0.62);
    }, { zoom: 0.07, cam: [540, 860], capY: 1560 });
    cue(cut_(10) + kw, 'slam', { gain: 1 }); }
  // 11 the trap
  { const sw = W_('सुबह', 11);
    shot(11, 'top view: the ashram, the lake and the hut drawn as a giant pair of jaws closing; the sun-clock races to dawn on "सुबह"', (lt, d, t) => {
      patta('#1A1020', t, { trees: false, hills: false, ground: '#0A0610', gy: 1700 }); const k = eo(clamp(lt / d));
      ctx.save(); ctx.translate(540, 1050); for (const s2 of [-1, 1]) { ctx.save(); ctx.rotate(s2 * (0.7 - 0.6 * k)); cut(P_poly([[0, 0], [s2 * 20, -560], [s2 * 120, -520], [s2 * 60, 0]]), '#2A1418', { shadow: 0.3, edge: 4 }); for (let i = 0; i < 6; i++) cut(P_poly([[s2 * (40 + i * 2), -80 - i * 80], [s2 * (90 + i * 4), -110 - i * 80], [s2 * (40 + i * 2), -140 - i * 80]]), '#F4EED8', { shadow: 0, edge: 1 }); ctx.restore(); } ctx.restore();
      hut(540, 1050, 0.5, t, { evil: 1 }); hanuman(540, 1500, { s: 0.45, t, pose: 'stand', age: 1, eyes: 1 }); if (lt > sw - 0.2) sunClock(lt, 540, 420, 280, 0.5 + 0.45 * eo(clamp((lt - sw) / 0.8)), t); vignette(0.6);
    }, { zoom: 0.08 });
    cue(cut_(11) + 0.2, 'heartbeat', { gain: 0.8 }); cue(cut_(11) + sw, 'tock', { gain: 0.8 }); }
  // 12 KAL asks dakshina
  shot(12, 'the sadhu, smiling too wide, holds out his palm for guru-dakshina; Hanuman, dripping, walks back toward him', (lt, d, t) => {
    lake(t, 1250, { bg: '#1A1438', mx: 1000, my: 600 }); hut(880, 1250, 0.8, t); flames(620, 1330, 0.5, t); kalanemi(330, 1440, 0.9, t, { glint: 0.4 + 0.3 * Math.sin(t * 4) });
    const k = eo(clamp(lt / d)); hanuman(lerp(1000, 780, k), 1460, { s: 0.85, t, pose: 'stand', age: 1, eyes: 1, dir: -1 }); vignette(0.55);
  }, { zoom: 0.1 });
  cue(cut_(12) + 0.3, 'tock', { gain: 0.4 });
  // 13 HAN: "ये लीजिए"
  shot(13, 'close on Hanuman: a slow confident grin, his tail rising and curling behind him like a whip', (lt, d, t) => {
    patta('#3A1A10', t, { trees: false, hills: false, ground: '#1A0A06', gy: 1700 }); hanuman(540, 2350, { s: 2.3, t, pose: 'stand', age: 1, eyes: 1, aura: 0.5 });
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#D9622B'; ctx.lineWidth = 40; const k = eo(clamp(lt / d)); ctx.beginPath(); ctx.moveTo(140, 1700); ctx.bezierCurveTo(-60, 1300, 60, 900 - 200 * k, 260 + 60 * Math.sin(t * 4), 760 - 200 * k); ctx.stroke(); ctx.restore(); vignette(0.6);
  }, { zoom: 0.06, cam: [540, 860], capY: 1560 });
  // 14 the slam
  { const pw = W_('पटक', 14);
    shot(14, 'WOW: the tail coils around the sadhu-demon, lifts him high in the moonlight, and on "पटक" slams him down: ground cracks, shockwave, dust', (lt, d, t) => {
      if (lt > pw && lt < pw + 0.5) ctx.translate(Math.sin(lt * 90) * 18, Math.cos(lt * 80) * 10);
      nightField(t, { trees: false }); const up = lt < pw ? eo(clamp(lt / Math.max(pw, 0.4))) : 1 - eo(clamp((lt - pw) / 0.15)); const ky = lerp(1400, 600, up);
      hanuman(780, 1450, { s: 1.0, t, pose: 'reach', age: 1, eyes: 1, dir: -1, aura: 0.6 }); kalanemi(400, ky, 0.7, t, { evil: 1 }); tailWrap(400, ky - 450, 150, clamp(lt / 0.6), t);
      if (lt > pw) { ring(lt, pw, 400, 1440, '#FFE6A0', 0.8); ctx.strokeStyle = PT.ink; ctx.lineWidth = 10; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(400, 1440); ctx.lineTo(400 + Math.cos(i) * 300, 1440 + Math.abs(Math.sin(i)) * 120); ctx.stroke(); } mist(1400, 300, '#C8B090', 0.5 * (1 - clamp((lt - pw) / 1.2)), t, 3, 30); }
      flash(lt, pw, '#FFFFFF', 0.55); vignette(0.55);
    }, { zoom: 0.12 });
    cue(cut_(14) + 0.1, 'whoosh', { gain: 0.6 }); cue(cut_(14) + pw, 'slam', { gain: 1 }); cue(cut_(14) + pw + 0.05, 'drum', { gain: 0.8 }); }
  // 15 the irony: dawn, Lakshmana rises, apsara rises to the sky
  shot(15, 'dawn breaks gold: Hanuman flies back with the glowing herb, Lakshmana opens his eyes; the apsara rises into the sky as a blue light', (lt, d, t) => {
    patta('#E8945A', t, { trees: false, ground: '#5A3A2A' }); sunDisc(860, 380, 120, t); const k = eo(clamp(lt / d));
    hanuman(lerp(200, 700, k), lerp(600, 420, k), { s: 0.55, t, pose: 'fly', age: 1, aura: 1, eyes: 1, rot: -0.2 }); herb(lerp(330, 830, k), lerp(380, 200, k), 0.6, t);
    lakshman(380, GY + 80, 760, t, { eyes: 1, aura: 0.6 }); ram(760, GY + 80, 760, t, { dir: -1, aura: 0.4 }); glow(900, lerp(900, 200, k), 120, '#BFE8FF', 0.7); vignette(0.45);
  }, { zoom: 0.1, trans: 'zoom' });
  cue(cut_(15) + 0.2, 'swell', { dur: 2, gain: 0.5 }); cue(cut_(15) + 0.8, 'bell', { gain: 0.6 });
  // 16 LOOP
  shot(16, 'LOOP: split frame: left the smiling sadhu, right the crocodile jaws; a big glowing "?" between them', (lt, d, t) => {
    patta('#1A1430', t, { trees: false, hills: false, ground: '#0A0818', gy: 1600 }); ctx.save(); ctx.beginPath(); ctx.rect(-100, -100, 540, H + 200); ctx.clip(); kalanemi(270, 1600, 1.0, t, { glint: 0.6 + 0.4 * Math.sin(t * 3) }); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(540, -100, 700, H + 200); ctx.clip(); croc(1000, 1250, 1.2, t, { open: 0.6 + 0.25 * Math.sin(t * 4), dir: -1, rot: 0.5, eyeGlow: 1 }); ctx.restore();
    cut(P_rr(534, 0, 12, H, 0), '#F2E6C8', { shadow: 0, edge: 0 }); ctx.save(); ctx.globalAlpha = eo(clamp(lt / 0.6)); ctx.shadowColor = '#FFD27A'; ctx.shadowBlur = 40; bigText('?', 540, 560 - 30 * Math.sin(t * 2), 320, '#FFE6A0'); ctx.restore(); vignette(0.6);
  }, { zoom: 0.08 });
  cue(cut_(16) + 0.3, 'swell', { dur: 1.4, gain: 0.4 });
  shot(17, 'end card', (lt, d, t) => {
    patta(PT.ind, t, { ground: PT.indD, leaf: PT.grnD }); stars(t, 100, -200, 1000, 33, 0.6);
    ctx.save(); ctx.globalAlpha = eo(seg(lt, 0.1, 0.5)); ctx.shadowColor = rgba(A.gold, 0.8); ctx.shadowBlur = 30; bigText('Untold Stories', 540, 620, 120, '#F6D98A'); bigText('अनकहा रामायण', 540, 800, 80, '#FFFFFF'); ctx.restore();
  }, { zoom: 0.05 });
  cue(cut_(17), 'bell', { gain: 0.5 });
  return { shots: S, cues: CUES };
}
