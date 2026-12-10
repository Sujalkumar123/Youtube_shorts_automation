function calCard(lt, top, big, bot) { const a = eo(clamp(lt / 0.4)); ctx.save(); ctx.globalAlpha = a; cut(P_rr(240, 360, 600, 520, 40), '#F6EED0', { shadow: 0.5, edge: 6 }); cut(P_rr(240, 360, 600, 130, 40), '#C8102A', { shadow: 0, edge: 4 }); bigText(top, 540, 428, 56, '#FFF4D0'); bigText(big, 540, 650, 230, '#C8102A'); bigText(bot, 540, 820, 60, '#3A1A10'); ctx.restore(); }
function sanjay(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#E8E0CC', sash: '#8A5A2A', eyes: o.eyes ?? 1, dir: o.dir || 1, crown: false, wrap: '#F2EEE2' }); if (o.glow > 0) { const s = h / 1150; for (const k of [-1, 1]) glow(x + k * 25 * s, y - 905 * s, 20 * s, '#FFF2C0', 0.75 * o.glow); } }
function arj(x, y, h, t, pose = 'stand', dir = 1) { raja({ x, y, h, t, pose, robe: '#F2EEE2', sash: '#C8922E', eyes: 1, dir, crown: true }); }
function vision(x, y, r, fn) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); fn(); ctx.restore(); glow(x, y, r * 1.2, '#FFE6A0', 0.35); ctx.strokeStyle = '#F2C14E'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); }
function kshetra(t, o = {}) { vgrad(o.s1 || '#F2B880', o.s2 || '#B8784A'); sunDisc(o.sx ?? 860, 520, 90, t); cut(P_rr(-100, 1350, W + 200, 800, 0), '#8A6A3A', { shadow: 0, edge: 0 }); crowd(t * 0.2, 1380, 14, 6, 4, 'rgba(60,30,20,0.55)', 0.7); }
function rathScene(t, o = {}) { kshetra(t, o); chariot(540, 1560, o.s || 1.1, t, 1); krishna(430, 1330, { s: 0.55 * (o.s || 1.1) / 1.1, t, aura: 0.6 }); arj(640, 1350, 620 * (o.s || 1.1) / 1.1, t); }
function flagHanuman(x, y, s, t) { ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 14 * s; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 900 * s); ctx.stroke(); cut(() => { ctx.beginPath(); ctx.moveTo(x, y - 900 * s); ctx.lineTo(x + 260 * s, y - 840 * s + Math.sin(t * 3) * 14 * s); ctx.lineTo(x, y - 760 * s); ctx.closePath(); }, '#E8702A', { shadow: 0.2, edge: 3 }); hanuman(x + 120 * s, y - 760 * s, { s: 0.42 * s, t, age: 1, aura: 0.8 }); }
%%%
  const sub = (id, at, note, draw, o = {}) => add({ id, at, cam: o.cam || [540, 900], zoom: o.zoom ?? 0.06, capY: 1500, trans: o.trans, note, draw });
  const KECU = (t) => { vgrad('#14203A', '#060A14'); glow(540, 760, 650, '#FFE6A0', 0.3); krishna(540, 5030, { s: 4.7, t, aura: 0.8 }); };
  const AECU = (t) => { vgrad('#2A1A0A', '#0E0804'); glow(540, 760, 650, '#FFD27A', 0.3); arj(540, 5030, 5400, t); };
  const HALL = (t) => { hallBg(t); diya(220, 1640, 0.9, t); diya(860, 1640, 0.9, t); };
  // line 0
  sub('A', 0, 'ECU Krishna in golden light; pill GEETA', (lt, d, t) => { KECU(t); pill('GEETA', 1); }, { zoom: 0.08 });
  sub('B', 1.08, 'ECU Arjun; pill ARJUN', (lt, d, t) => { AECU(t); pill('ARJUN', 1); }, { zoom: 0.07 });
  sub('C', 1.92, 'Krishna and Arjun on the chariot at Kurukshetra; gold "?"', (lt, d, t) => { rathScene(t); goldWord('?', 540, 400, 170, eo(clamp(lt / 0.3))); vignette(0.45); }, { zoom: 0.06 });
  // line 1
  sub('D', 2.64, 'a calendar card "20 दिसंबर" with lamps; gold "गीता जयंती"', (lt, d, t) => { vgrad('#2A1408', '#0E0602'); calCard(lt, '2026', '20', 'दिसंबर'); diya(200, 1600, 1.0, t); diya(880, 1600, 1.0, t); goldWord('गीता जयंती', 540, 1750, 110, clamp((lt - 0.9) / 0.3)); vignette(0.5); }, { zoom: 0.06 });
  sub('E', 4.59, 'Kurukshetra at dawn, two armies, one chariot between them; pill KURUKSHETRA', (lt, d, t) => { rathScene(t, { s: 0.8 }); pill('KURUKSHETRA', 1); vignette(0.45); }, { zoom: 0.05, cam: [540, 1200] });
  sub('F', 5.64, 'closer: Krishna speaks, Arjun listens with bowed head', (lt, d, t) => { kshetra(t); glow(380, 900, 500, '#9FC4FF', 0.3); krishna(380, 1750, { s: 1.0, t, aura: 1 }); arj(760, 1750, 1100, t, 'tapas', -1); vignette(0.5); }, { zoom: 0.06 });
  sub('G', 6.98, 'the Gita opens, glowing; gold "भगवद्गीता"', (lt, d, t) => { bookOpen(lt, t); goldWord('भगवद्गीता', 540, 520, 130, 1); vignette(0.55); }, { zoom: 0.06 });
  // line 2
  sub('H', 7.92, 'darkness, one flame; gold "लेकिन"', (lt, d, t) => { vgrad('#060406', '#000'); diya(540, 1500, 1.2, t); darkWord('लेकिन', 540, 640, 150, eo(clamp(lt / 0.3))); vignette(0.7); }, { zoom: 0.06 });
  sub('I', 8.93, 'the chariot at night; four hidden glows appear around it', (lt, d, t) => { rathScene(t, { s1: '#2A2A4A', s2: '#0E0E1E', sx: 1300, s: 0.9 }); ctx.fillStyle = 'rgba(6,6,20,0.45)'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 4; i++) { const a = clamp(lt * 2 - i * 0.4); glow([160, 380, 700, 920][i], [700, 420, 420, 700][i], 90, '#FFE6A0', 0.8 * a); } vignette(0.6); }, { zoom: 0.06, cam: [540, 1100] });
  sub('J', 9.83, 'four dim silhouettes light up one by one; gold "4"', (lt, d, t) => { vgrad('#0E0A14', '#040208'); for (let i = 0; i < 4; i++) { const a = clamp(lt * 2.4 - i * 0.5), x = 165 + i * 250; glow(x, 1250, 160, '#FFD27A', 0.5 * a); cut(() => { ctx.beginPath(); ctx.ellipse(x, 1060, 60, 70, 0, 0, TAU); }, '#1A1410', { shadow: 0, edge: 0 }); cut(P_rr(x - 90, 1130, 180, 420, 70), '#1A1410', { shadow: 0, edge: 0 }); } goldWord('4', 540, 520, 220, eo(clamp(lt / 0.3))); vignette(0.5); }, { zoom: 0.05 });
  // line 3
  sub('K', 11.48, 'Sanjay, the king\'s minister, in the palace; pill SANJAY', (lt, d, t) => { HALL(t); sanjay(540, 1720, 1250, t); pill('SANJAY', 1); vignette(0.55); }, { zoom: 0.06 });
  sub('L', 12.10, 'sage Ved Vyas blesses Sanjay with light', (lt, d, t) => { HALL(t); rishi(300, 1720, { s: 1.0, t, pose: 'stand' }); beam(330, 1000, 740, 1000, 10, 120, eo(clamp(lt / 0.6))); sanjay(760, 1720, 1150, t, { dir: -1 }); pill('VED VYAS', 1); vignette(0.55); }, { zoom: 0.06 });
  sub('M', 13.18, 'ECU Sanjay, his eyes glowing with divine sight; gold "दिव्य दृष्टि"', (lt, d, t) => { vgrad('#1A1430', '#06040C'); glow(540, 760, 650, '#C8A0FF', 0.25); sanjay(540, 5030, 5400, t, { glow: 0.9 * eo(clamp(lt / 0.6)) }); darkWord('दिव्य दृष्टि', 540, 1720, 110, clamp((lt - 0.3) / 0.3)); }, { zoom: 0.08 });
  // line 4
  sub('N', 14.61, 'the palace: Sanjay sits beside blind king Dhritarashtra', (lt, d, t) => { HALL(t); cut(P_rr(560, 1150, 420, 480, 30), '#6A2A14', { shadow: 0.35, edge: 4 }); dhritF(770, 1680, 1000, t); sanjay(330, 1700, 1000, t, { dir: 1 }); vignette(0.55); }, { zoom: 0.06 });
  sub('O', 16.41, 'a glowing circle of vision opens before Sanjay: the chariot and the Gita', (lt, d, t) => { HALL(t); sanjay(280, 1750, 1050, t, { glow: 0.8 }); const r = 300 * eo(clamp(lt / 0.5)); if (r > 5) vision(700, 900, r, () => { ctx.save(); ctx.translate(700 - 540 * 0.5, 900 - 1300 * 0.5); ctx.scale(0.5, 0.5); rathScene(t); ctx.restore(); }); vignette(0.55); }, { zoom: 0.06 });
  // line 5
  sub('P', 17.92, 'ECU blind king Dhritarashtra; pill DHRITARASHTRA', (lt, d, t) => { vgrad('#2A1430', '#0A0410'); glow(540, 760, 650, '#C8922E', 0.2); dhritF(540, 5030, 5400, t); pill('DHRITARASHTRA', 1); }, { zoom: 0.07 });
  sub('Q', 19.25, 'Sanjay speaks; Dhritarashtra listens', (lt, d, t) => { HALL(t); sanjay(330, 1720, 1100, t, { pose: 'decree' }); dhritF(780, 1720, 1100, t, { dir: -1 }); vignette(0.55); }, { zoom: 0.06 });
  sub('R', 20.30, 'golden lines of shlokas float from Sanjay to the king', (lt, d, t) => { HALL(t); sanjay(250, 1720, 1100, t, { pose: 'decree' }); dhritF(830, 1720, 1100, t, { dir: -1 }); for (let i = 0; i < 6; i++) { const ph = (lt * 0.7 + i / 6) % 1, x = lerp(360, 740, ph), y = 820 + Math.sin(ph * Math.PI) * -120 + i * 18; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI); cut(P_rr(x - 70, y - 8, 140, 16, 8), '#F2C14E', { shadow: 0, edge: 0 }); ctx.restore(); } goldWord('श्लोक', 540, 420, 130, 1); vignette(0.55); }, { zoom: 0.06 });
  // line 6
  sub('S', 22.26, 'ECU Hanuman ji; pill HANUMAN', (lt, d, t) => { vgrad('#3A1A0A', '#120602'); glow(540, 760, 650, '#FFB84A', 0.35); hanuman(540, 3654, { s: 4.6, t, age: 1, aura: 0.6 }); pill('HANUMAN', 1); }, { zoom: 0.07 });
  sub('T', 23.45, 'the chariot with its tall flag; camera rises up the flagpole', (lt, d, t) => { kshetra(t); chariot(540, 1650, 1.1, t, 0); flagHanuman(700, 1450, 1.0, t); vignette(0.45); }, { zoom: 0.06, cam: [600, 1100] });
  sub('U', 25.47, 'close: Hanuman sits on the flag of Arjun\'s chariot; gold "कपि ध्वज"', (lt, d, t) => { vgrad('#F2B880', '#C88A5A'); flagHanuman(420, 2300, 2.2, t); goldWord('कपि ध्वज', 540, 1750, 110, clamp((lt - 0.3) / 0.3)); vignette(0.45); }, { zoom: 0.07 });
  // line 7
  sub('V', 26.70, 'Barbareek, a warrior with three arrows; pill BARBAREEK', (lt, d, t) => { vgrad('#2A1A2A', '#0A060A'); glow(540, 900, 600, '#C8A0FF', 0.25); barb(540, 1750, 1250, t); pill('BARBAREEK', 1); vignette(0.5); }, { zoom: 0.06 });
  sub('W', 27.95, 'candlelit scroll; gold "लोककथा"', (lt, d, t) => { vgrad('#0E0806', '#24140A'); diya(200, 1500, 0.9, t); scroll(540, 1300, 820, eo(clamp(lt / 0.4))); goldWord('लोककथा', 540, 560, 140, 1); vignette(0.6); }, { zoom: 0.06 });
  sub('X', 29.00, 'a hilltop at dusk with a glowing crowned head watching over the land', (lt, d, t) => { sheeshHill(540, 1150, 900, t); vignette(0.5); }, { zoom: 0.06, cam: [540, 1000] });
  sub('Y', 30.30, 'view from the hill: the whole battlefield spread below', (lt, d, t) => { battlefield(t, 1); vignette(0.5); }, { zoom: 0.05 });
  // line 8
  sub('Z', 31.94, 'five golden lamps light up in a row – the five who heard', (lt, d, t) => { vgrad('#1A0E06', '#080402'); for (let i = 0; i < 5; i++) { const a = clamp(lt * 2.2 - i * 0.35); if (a > 0) { ctx.save(); ctx.globalAlpha = a; diya(140 + i * 200, 1450, 1.2, t); ctx.restore(); } } goldWord(['अर्जुन', 'संजय', 'धृतराष्ट्र', 'हनुमान', 'बर्बरीक'][Math.min(4, Math.floor(lt * 2.2 / 0.9))], 540, 560, 120, 1); vignette(0.5); }, { zoom: 0.05 });
  sub('AA', 34.10, 'gold "5"', (lt, d, t) => { vgrad('#1A0E06', '#080402'); for (let i = 0; i < 5; i++) diya(140 + i * 200, 1450, 1.2, t); goldWord('5', 540, 640, 260, eo(clamp(lt / 0.3))); vignette(0.5); }, { zoom: 0.07 });
  // line 9
  sub('AB', 34.88, 'Arjun kneels in despair, bow lowered; Krishna glows beside him', (lt, d, t) => { kshetra(t, { s1: '#C88A6A', s2: '#5A3A3A' }); krishna(360, 1750, { s: 1.0, t, aura: 1 }); ledge(1520); arj(760, 1950, 1150, t, 'tapas', -1); vignette(0.5); }, { zoom: 0.06 });
  sub('AC', 35.77, 'ECU Arjun, golden question marks drifting around him', (lt, d, t) => { AECU(t); for (let i = 0; i < 5; i++) { const ph = (lt * 0.35 + i / 5) % 1; goldWord('?', 160 + i * 190, 1500 - ph * 900, 90, Math.sin(ph * Math.PI)); } }, { zoom: 0.07 });
  // line 10
  sub('AD', 37.44, 'the Gita glows open; gold "कौन सा श्लोक?"', (lt, d, t) => { bookOpen(lt + 2, t); goldWord('कौन सा श्लोक?', 540, 520, 110, 1); vignette(0.55); }, { zoom: 0.06 });
  sub('AE', 38.78, 'final: Krishna, calm, golden sparks', (lt, d, t) => { KECU(t); sparks(540, 800, t, 30, 420); }, { zoom: 0.06 });
