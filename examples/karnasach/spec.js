function kunti(x, y, h, t, o = {}) { devi({ x, y, h, t, pose: o.pose || 'stand', sari: '#F2EEE2', border: '#C8922E', eyes: o.eyes ?? 0, dir: o.dir || 1, sad: o.sad }); }
function pRow(t, x0, y, h, gap, hl = -1, a = 1) { const R = ['#F2EEE2', '#8A3A2A', '#2A4A8A', '#3A6A2A', '#E8E0CC']; for (let i = 0; i < 5; i++) { ctx.save(); ctx.globalAlpha *= a; raja({ x: x0 + i * gap, y, h, t, pose: 'stand', robe: R[i], sash: '#C8922E', eyes: 1, dir: 1, crown: true }); ctx.restore(); if (i === hl) wRing(x0 + i * gap, y - h * 0.5, h * 0.32, h * 0.62, t, 1); } }
function riverBank(t) { vgrad('#F2C890', '#9AB0C0'); sunDisc(820, 460, 90, t); godRays(820, 460, 0, TAU, 12, 1200, '#FFE6A0', 0.12, t); river(t, 1350, {}); cut(P_rr(-100, 1600, W + 200, 400, 0), '#B89A6A', { shadow: 0, edge: 0 }); }
%%%
  const sub = (id, at, note, draw, o = {}) => add({ id, at, cam: o.cam || [540, 900], zoom: o.zoom ?? 0.06, capY: 1500, trans: o.trans, note, draw });
  const KECU = (t, o = {}) => { vgrad(o.b1 || '#3A2A0A', o.b2 || '#120A02'); glow(540, 700, 700, '#FFB84A', 0.35); karnaF(540, 5030, 5400, t, { kavach: true }); };
  const DUSK = (t) => { dusk(t); };
  // line 0
  sub('A', 0, 'ECU Karn in golden armour, the sun behind him; pill KARN', (lt, d, t) => { KECU(t); pill('KARN', 1); }, { zoom: 0.07 });
  sub('B', 1.25, 'Karn stands alone against a huge setting sun', (lt, d, t) => { vgrad('#F2A060', '#5A2A3A'); sunDisc(540, 900, 260, t); cut(P_rr(-100, 1500, W + 200, 600, 0), '#3A1A14', { shadow: 0, edge: 0 }); karnaF(540, 1750, 1150, t, { kavach: true }); vignette(0.5); }, { zoom: 0.06 });
  sub('C', 1.98, 'five Pandavas in a row and Karn apart from them; gold "?"', (lt, d, t) => { DUSK(t); pRow(t, 120, 1750, 700, 150, -1, 0.9); karnaF(930, 1750, 760, t, { kavach: true, dir: -1 }); goldWord('?', 930, 700, 150, eo(clamp(lt / 0.3))); vignette(0.5); }, { zoom: 0.05 });
  // line 1
  sub('D', 2.80, 'a crowd of silhouettes; gold "सब सोचते हैं"', (lt, d, t) => { vgrad('#2A1A14', '#0A0604'); glow(540, 1100, 600, '#C88A4A', 0.3); crowd(t * 0.2, 1500, 14, 8, 4, '#0A0604', 1.4); goldWord('सब सोचते हैं', 540, 520, 110, 1); vignette(0.55); }, { zoom: 0.06 });
  sub('E', 4.15, 'Karn alone on the battlefield at dusk; gold "?"', (lt, d, t) => { DUSK(t); karnaF(540, 1750, 1150, t, { kavach: true }); goldWord('?', 540, 420, 160, clamp((lt - 0.4) / 0.3)); vignette(0.55); }, { zoom: 0.06 });
  // line 2
  sub('F', 6.28, 'an old book opens; gold "महाभारत"', (lt, d, t) => { bookOpen(lt, t); goldWord('महाभारत', 540, 520, 140, 1); vignette(0.55); }, { zoom: 0.06 });
  sub('G', 7.48, 'two armies gather at dawn under banners; pill UDYOG PARVA', (lt, d, t) => { kshetra(t); pill('UDYOG PARVA', 1); vignette(0.5); }, { zoom: 0.05 });
  sub('H', 8.47, 'Krishna and Karn ride together on a chariot, talking', (lt, d, t) => { kshetra(t); chariot(540, 1600, 1.1, t, 0); krishna(420, 1380, { s: 0.55, t, aura: 0.8 }); karnaF(660, 1400, 640, t, { kavach: true, dir: -1 }); vignette(0.5); }, { zoom: 0.06, cam: [540, 1200] });
  // line 3
  sub('I', 10.44, 'Krishna speaks; a glowing vision of queen Kunti appears; gold "कुंती"', (lt, d, t) => { vgrad('#14203A', '#060A14'); krishna(300, 1800, { s: 1.0, t, aura: 1 }); const r = 260 * eo(clamp(lt / 0.5)); if (r > 5) vision(740, 900, r, () => { vgrad('#3A2A2A', '#1A0E0E'); kunti(740, 1950, 1300, t); }); goldWord('कुंती', 740, 1300, 100, clamp((lt - 0.4) / 0.3)); vignette(0.55); }, { zoom: 0.06 });
  sub('J', 11.82, 'the five Pandavas, welcoming, in warm light', (lt, d, t) => { vgrad('#F2C890', '#C88A5A'); glow(540, 1000, 600, '#FFE6A0', 0.4); pRow(t, 160, 1750, 800, 190); vignette(0.45); }, { zoom: 0.05 });
  sub('K', 12.98, 'a golden crown floats and shines; gold "राजा"', (lt, d, t) => { vgrad('#2A1A06', '#0A0602'); glow(540, 950, 400, '#FFD27A', 0.5); const cy = 1000 + Math.sin(t * 2) * 12; cut(() => { ctx.beginPath(); ctx.moveTo(300, cy + 120); ctx.lineTo(300, cy - 60); ctx.lineTo(380, cy + 10); ctx.lineTo(460, cy - 120); ctx.lineTo(540, cy - 10); ctx.lineTo(620, cy - 120); ctx.lineTo(700, cy + 10); ctx.lineTo(780, cy - 60); ctx.lineTo(780, cy + 120); ctx.closePath(); }, '#F2C14E', { shadow: 0.3, edge: 5 }); for (const gx of [380, 540, 700]) cut(P_circ(gx, cy + 60, 22), '#C8102A', { shadow: 0, edge: 2 }); goldWord('राजा', 540, 1700, 140, 1); vignette(0.5); }, { zoom: 0.07 });
  // line 4
  sub('L', 14.16, 'ECU Karn, firm; the crown is crossed out', (lt, d, t) => { KECU(t, { b1: '#2A1A14' }); darkWord('ना', 540, 1720, 160, clamp((lt - 0.4) / 0.3)); }, { zoom: 0.08 });
  // line 5
  sub('M', 15.48, 'ECU Duryodhan; pill DURYODHAN', (lt, d, t) => { vgrad('#2A0E1A', '#0E0408'); glow(540, 760, 650, '#FFB84A', 0.25); dury(540, 5030, 5400, t); pill('DURYODHAN', 1); }, { zoom: 0.07 });
  sub('N', 16.56, 'Duryodhan crowns Karn king of Anga; gold "सम्मान"', (lt, d, t) => { hallBg(t); dury(330, 1720, 1100, t, 'decree', 1); karnaF(760, 1720, 1100, t, { kavach: true, dir: -1 }); glow(760, 760, 200, '#FFD27A', 0.6 * eo(clamp(lt / 0.6))); goldWord('सम्मान', 540, 400, 130, clamp((lt - 0.3) / 0.3)); vignette(0.55); }, { zoom: 0.06 });
  sub('O', 17.78, 'Karn alone, a dark jeering crowd around him; gold "ठुकराया"', (lt, d, t) => { vgrad('#1A0A0A', '#050202'); crowd(t * 0.2, 1700, 14, 8, 4, '#000', 1.6); karnaF(540, 1750, 1000, t, { kavach: true }); darkWord('ठुकराया', 540, 420, 130, eo(clamp(lt / 0.3))); vignette(0.6); }, { zoom: 0.06 });
  // line 6
  sub('P', 19.35, 'Queen Kunti in white walks toward the river; pill KUNTI', (lt, d, t) => { riverBank(t); kunti(lerp(250, 400, clamp(lt / 1.2)), 1750, 1100, t); pill('KUNTI', 1); vignette(0.45); }, { zoom: 0.06 });
  sub('Q', 20.50, 'on the Ganga bank, Karn prays to the sun; Kunti approaches', (lt, d, t) => { riverBank(t); karnaF(720, 1750, 1100, t, { kavach: true, pose: 'tapas', dir: -1 }); kunti(280, 1750, 1050, t); pill('GANGA KINAARE', 1); vignette(0.45); }, { zoom: 0.06 });
  // line 7
  sub('R', 21.32, 'a red seal stamps the promise between them; gold "वचन"', (lt, d, t) => { riverBank(t); karnaF(720, 1750, 1100, t, { kavach: true, dir: -1 }); kunti(280, 1750, 1050, t, { sad: true }); seal(540, 1000, 110, clamp(lt / 0.35)); goldWord('वचन', 540, 380, 140, 1); vignette(0.5); }, { zoom: 0.06 });
  sub('S', 22.31, 'five brothers in a row; a red ring marks Arjun alone', (lt, d, t) => { DUSK(t); pRow(t, 160, 1750, 760, 190, lt > 0.2 ? 0 : -1); goldWord('अर्जुन', 160, 600, 90, clamp((lt - 0.2) / 0.3)); vignette(0.5); }, { zoom: 0.05 });
  // line 8
  sub('T', 24.78, 'five lamps; gold "5 बेटे"', (lt, d, t) => { vgrad('#1A0E06', '#080402'); for (let i = 0; i < 5; i++) diya(140 + i * 200, 1450, 1.2, t); goldWord('5 बेटे', 540, 640, 170, eo(clamp(lt / 0.3))); vignette(0.5); }, { zoom: 0.06 });
  sub('U', 26.12, 'split: Karn on one side, Arjun on the other, a gold "5" between', (lt, d, t) => { vgrad('#1A0E06', '#080402'); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 538, H); ctx.clip(); glow(270, 900, 500, '#FFB84A', 0.3); karnaF(280, 1800, 1150, t, { kavach: true }); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(542, 0, 540, H); ctx.clip(); glow(810, 900, 500, '#9FC4FF', 0.25); raja({ x: 800, y: 1800, h: 1150, t, pose: 'stand', robe: '#F2EEE2', sash: '#C8922E', eyes: 1, dir: -1, crown: true }); ctx.restore(); ctx.fillStyle = '#C8922E'; ctx.fillRect(537, 0, 6, H); goldWord(lt < 0.8 ? 'कर्ण' : 'अर्जुन', lt < 0.8 ? 270 : 810, 400, 110, 1); vignette(0.5); }, { zoom: 0.05 });
  // line 9
  sub('V', 28.16, 'ECU Karn – he knew everything', (lt, d, t) => { KECU(t); }, { zoom: 0.09 });
  sub('W', 29.59, 'Karn and Duryodhan stand side by side at dusk; gold "दोस्ती"', (lt, d, t) => { DUSK(t); dury(380, 1750, 1100, t, 'stand', 1); karnaF(700, 1750, 1100, t, { kavach: true, dir: -1 }); goldWord('दोस्ती', 540, 400, 150, eo(clamp((lt - 0.6) / 0.3))); vignette(0.5); }, { zoom: 0.06 });
  // line 10
  sub('X', 31.72, 'scales tilt between "सही" and "गलत"', (lt, d, t) => { vgrad('#0E0A14', '#040208'); mandala(t, 0.15); scalesTilt(540, 1150, 1.6, Math.sin(t * 2) * 0.25); goldWord('सही', 250, 1500, 100, 1); goldWord('गलत', 830, 1500, 100, 1); darkWord('कर्ण?', 540, 420, 140, 1); vignette(0.5); }, { zoom: 0.06 });
