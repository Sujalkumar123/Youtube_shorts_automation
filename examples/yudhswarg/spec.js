let OC = null;
function yudh(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#F2EEE2', sash: '#C8922E', eyes: o.eyes ?? 1, dir: o.dir || 1, crown: true }); }
function pandava(i, x, y, h, t, dir = 1) { const R = ['#F2EEE2', '#3A6A2A', '#E8E0CC', '#2A4A8A', '#8A3A2A']; raja({ x, y, h, t, pose: 'walk', robe: R[i % 5], sash: '#C8922E', eyes: 1, dir, crown: true }); }
function snowR2(t, o = {}) { vgrad(o.s1 || '#9AB4D0', o.s2 || '#E8EEF4'); for (const [px, ph, c] of [[180, 700, '#C8D4E2'], [560, 900, '#B8C6D8'], [920, 760, '#C8D4E2']]) cut(() => { ctx.beginPath(); ctx.moveTo(px - 420, 1400); ctx.lineTo(px, 1400 - ph); ctx.lineTo(px + 420, 1400); ctx.closePath(); }, c, { shadow: 0.2, edge: 3 }); cut(() => { ctx.beginPath(); ctx.moveTo(-100, 1500); ctx.quadraticCurveTo(540, o.ry ?? 1380, 1180, 1500); ctx.lineTo(1180, 2000); ctx.lineTo(-100, 2000); ctx.closePath(); }, '#F4F8FC', { shadow: 0.2, edge: 3 }); for (let i = 0; i < 30; i++) { const ph = (t * 0.15 + rnd(i)) % 1; cut(P_circ(rnd(i + 3) * 1080 + Math.sin(t + i) * 20, ph * 1920, 4 + rnd(i) * 4), 'rgba(255,255,255,0.8)', { shadow: 0, edge: 0 }); } }
function walkers(t, n, gone, s = 1, y = 1450, x0 = 140, gap = 120) { for (let i = 0; i < n; i++) { const a = 1 - clamp(gone - i); if (a <= 0) { continue; } ctx.save(); ctx.globalAlpha *= a; const x = x0 + i * gap * s; if (i === 0) devi({ x, y, h: 300 * s, t, pose: 'walk', sari: '#C8102A', border: '#F2C14E' }); else pandava(i, x, y, 320 * s, t); ctx.restore(); if (a < 1) glow(x0 + i * gap * s, y - 200 * s, 90 * s, '#FFFFFF', 0.6 * a); } }
function dharmaraj(x, y, h, t) { glow(x, y - h * 0.6, h * 0.6, '#FFE6A0', 0.5); raja({ x, y, h, t, pose: 'decree', robe: '#2A4A3A', sash: '#F2C14E', eyes: 1, dir: 1, crown: true }); }
%%%
  const sub = (id, at, note, draw, o = {}) => add({ id, at, cam: o.cam || [540, 900], zoom: o.zoom ?? 0.06, capY: 1500, trans: o.trans, note, draw });
  const YECU = (t, o = {}) => { vgrad(o.b1 || '#3A4A6A', o.b2 || '#0E1420'); glow(540, 760, 650, '#FFE6A0', 0.25); yudh(540, 5030, 5400, t); };
  const LONE = (t) => { snowR2(t, { s1: '#C88A9A', s2: '#E8D8E0' }); yudh(500, 1520, 700, t, { pose: 'walk' }); dog(680, 1520, 0.9, t, 1); };
  // line 0
  sub('A', 0, 'ECU Yudhishthir, calm; pill YUDHISHTHIR', (lt, d, t) => { YECU(t); pill('YUDHISHTHIR', 1); }, { zoom: 0.07 });
  sub('B', 1.52, 'a lone figure climbs a glowing stair into the clouds; gold "?"', (lt, d, t) => { heaven(t); for (let i = 0; i < 8; i++) cut(P_rr(300 + i * 40, 1700 - i * 110, 420 - i * 30, 40, 8), 'rgba(255,240,200,0.9)', { shadow: 0.2, edge: 2 }); yudh(lerp(420, 560, clamp(lt / 1.6)), lerp(1700, 1380, clamp(lt / 1.6)), 500, t, { pose: 'walk' }); goldWord('?', 540, 400, 170, clamp((lt - 0.6) / 0.3)); vignette(0.4); }, { zoom: 0.06 });
  // line 1
  sub('C', 3.29, 'the empty battlefield at dusk, a broken chariot', (lt, d, t) => { dusk(t); chariot(540, 1560, 1.0, t, 0); vignette(0.55); }, { zoom: 0.05 });
  sub('D', 4.16, 'the five Pandavas and Draupadi stand together; pill PAANDAV', (lt, d, t) => { dusk(t); devi({ x: 120, y: 1700, h: 700, t, pose: 'stand', sari: '#C8102A', border: '#F2C14E' }); for (let i = 0; i < 5; i++) raja({ x: 290 + i * 180, y: 1720, h: 760, t, pose: 'stand', robe: ['#F2EEE2', '#8A3A2A', '#2A4A8A', '#3A6A2A', '#E8E0CC'][i], sash: '#C8922E', eyes: 1, dir: 1, crown: true }); pill('PAANDAV', 1); vignette(0.5); }, { zoom: 0.05 });
  sub('E', 5.47, 'snowy Himalaya; tiny figures walk in a line along the ridge', (lt, d, t) => { snowR2(t); ctx.save(); ctx.translate(lt * 30, 0); walkers(t, 6, 0, 0.6, 1420, 150, 120); ctx.restore(); pill('HIMAALAY', 1); vignette(0.4); }, { zoom: 0.05 });
  // line 2
  sub('F', 7.06, 'a faithful dog walks beside them in the snow', (lt, d, t) => { snowR2(t, { ry: 1500 }); dog(lerp(400, 560, clamp(lt / 1.6)), 1600, 2.0, t, 1); vignette(0.4); }, { zoom: 0.07 });
  // line 3
  sub('G', 9.02, 'the line of walkers; one by one they fade into light', (lt, d, t) => { snowR2(t); walkers(t, 6, lt * 1.2, 0.8, 1450, 120, 120); dog(900, 1460, 0.5, t, 1); vignette(0.45); }, { zoom: 0.06 });
  // line 4
  sub('H', 11.46, 'Draupadi falls first, light rising from the snow; gold "द्रौपदी"', (lt, d, t) => { snowR2(t, { ry: 1500 }); ctx.save(); ctx.globalAlpha = 1 - 0.8 * clamp(lt / 0.7); devi({ x: 540, y: 1700, h: 1100, t, pose: 'stand', sari: '#C8102A', border: '#F2C14E' }); ctx.restore(); glow(540, 1100, 400, '#FFFFFF', 0.5 * clamp(lt / 0.7)); goldWord('द्रौपदी', 540, 400, 130, 1); vignette(0.45); }, { zoom: 0.06 });
  sub('I', 12.14, 'names appear as each brother falls: सहदेव, नकुल, अर्जुन, भीम', (lt, d, t) => { snowR2(t); walkers(t, 6, 1 + lt * 1.4, 0.9, 1480, 100, 140); const nm = ['सहदेव', 'नकुल', 'अर्जुन', 'भीम']; const i = lt < 0.87 ? 0 : lt < 1.31 ? 1 : lt < 1.89 ? 2 : 3; goldWord(nm[i], 540, 400, 140, 1); vignette(0.45); }, { zoom: 0.06 });
  // line 5
  sub('J', 15.16, 'only Yudhishthir and the dog remain, walking on under a pink sky', (lt, d, t) => { LONE(t); vignette(0.45); }, { zoom: 0.06 });
  // line 6
  sub('K', 17.92, 'Indra descends in a golden chariot through the clouds; pill INDRA', (lt, d, t) => { heaven(t); chariot(560, lerp(900, 1350, eo(clamp(lt / 1.0))), 1.0, t, 0); indraF(560, lerp(700, 1150, eo(clamp(lt / 1.0))), 700, t); pill('INDRA', 1); vignette(0.4); }, { zoom: 0.06 });
  sub('L', 19.02, 'Indra points; the dog sits in the snow; gold "कुत्ता नहीं"', (lt, d, t) => { snowR2(t, { s1: '#C8B0C8', s2: '#F2EEF4' }); indraF(300, 1650, 1050, t, { pose: 'decree' }); dog(760, 1650, 1.4, t, -1); darkWord('कुत्ता नहीं', 540, 420, 120, clamp((lt - 0.7) / 0.3)); vignette(0.45); }, { zoom: 0.06 });
  // line 7
  sub('M', 21.58, 'ECU Yudhishthir, firm; gold "मैं भी नहीं"', (lt, d, t) => { YECU(t, { b1: '#4A3A5A' }); darkWord('मैं भी नहीं', 540, 1720, 120, clamp((lt - 1.1) / 0.3)); }, { zoom: 0.08 });
  // line 8
  sub('N', 23.90, 'the dog begins to glow brighter and brighter', (lt, d, t) => { snowR2(t, { s1: '#C8B0C8', s2: '#F2EEF4' }); const k = clamp(lt / 1.1); dog(540, 1650, 1.8, t, 1); glow(540, 1450, 300 + 400 * k, '#FFF2C0', 0.3 + 0.7 * k); if (k > 0.85) { ctx.fillStyle = `rgba(255,250,230,${(k - 0.85) * 6})`; ctx.fillRect(0, 0, W, H); } vignette(0.4); }, { zoom: 0.07 });
  sub('O', 25.19, 'the dog stands revealed as Dharmaraj, radiant; pill DHARMRAAJ', (lt, d, t) => { heaven(t); dharmaraj(540, 1800, 1300, t); sparks(540, 900, t, 30, 420); pill('DHARMRAAJ', 1); vignette(0.4); }, { zoom: 0.06 });
  // line 9
  sub('P', 26.62, 'Yudhishthir walks onto the clouds of heaven', (lt, d, t) => { heaven(t); yudh(lerp(300, 520, clamp(lt / 2.0)), 1550, 900, t, { pose: 'walk' }); vignette(0.4); }, { zoom: 0.06 });
  sub('Q', 29.21, 'a throne in heaven, someone seated in the glow', (lt, d, t) => { heaven(t); throne(540, 1600, 1.2, t, 1); tinted(() => dury(540, 1550, 1000, t), '#FFF2D8', 0.85 - 0.6 * clamp(lt / 1.2)); vignette(0.45); }, { zoom: 0.06 });
  sub('R', 30.66, 'ECU Duryodhan seated in heaven\'s light; pill DURYODHAN', (lt, d, t) => { vgrad('#F2E6C8', '#C8A878'); glow(540, 760, 650, '#FFFFFF', 0.4); dury(540, 5030, 5400, t); pill('DURYODHAN', 1); }, { zoom: 0.08 });
  // line 10
  sub('S', 31.84, 'Yudhishthir and the dog on the snowy ridge again', (lt, d, t) => { LONE(t); vignette(0.45); }, { zoom: 0.07 });
  sub('T', 33.40, 'close on the dog looking up; gold "?"', (lt, d, t) => { snowR2(t, { s1: '#C88A9A', s2: '#E8D8E0', ry: 1600 }); dog(540, 1750, 2.6, t, -1); goldWord('?', 540, 420, 170, eo(clamp(lt / 0.3))); vignette(0.45); }, { zoom: 0.06 });
