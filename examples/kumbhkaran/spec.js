function kCave(t) { vgrad('#1A1410', '#080604'); cut(() => { ctx.beginPath(); ctx.moveTo(-100, 0); ctx.lineTo(1180, 0); ctx.lineTo(1180, 2000); ctx.lineTo(-100, 2000); ctx.closePath(); ctx.moveTo(100, 1700); ctx.quadraticCurveTo(540, 300, 980, 1700); ctx.closePath(); }, '#2A2018', { shadow: 0.3, edge: 4 }); for (let i = 0; i < 2; i++) { glow(180 + i * 720, 1500, 160, '#FF9A3A', 0.35 + 0.1 * Math.sin(t * 5 + i)); } }
function snore(x, y, t) { for (let i = 0; i < 3; i++) { const ph = (t * 0.5 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 0.7 * Math.sin(ph * Math.PI); bigText('z', x + ph * 120, y - ph * 260, 50 + ph * 50, '#F2E6C8'); ctx.restore(); } }
function dholD(x, y, s, t, hit) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_rr(-110, -90, 220, 180, 30), '#8A3A1A', { shadow: 0.3, edge: 4 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, -90, 110, 30, 0, 0, TAU); }, '#E8D8B0', { shadow: 0, edge: 3 }); const a = Math.sin(t * 12 + hit) * 0.5; ctx.strokeStyle = '#5A3A1A'; ctx.lineWidth = 12; ctx.lineCap = 'round'; for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 60, -100 - 40 * Math.max(0, a * k)); ctx.lineTo(k * 140, -220 - 40 * Math.max(0, a * k)); ctx.stroke(); } ctx.restore(); for (let i = 0; i < 2; i++) { const ph = (t * 1.5 + i / 2 + hit) % 1; ctx.strokeStyle = `rgba(255,220,160,${0.6 * (1 - ph)})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y - 90 * s, 120 * s + ph * 200 * s, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); } }
function moonRow6(k, y = 1400) { for (let i = 0; i < 6; i++) { const a = clamp(k * 6 - i); const x = 140 + i * 160; cut(P_circ(x, y, 60), '#2A2440', { shadow: 0.2, edge: 3 }); if (a > 0) bigMoon(x, y, 60, a); } }
%%%
  const sub = (id, at, note, draw, o = {}) => add({ id, at, cam: o.cam || [540, 900], zoom: o.zoom ?? 0.06, capY: 1500, trans: o.trans, note, draw });
  const KECU = (t, o = {}) => { vgrad(o.b1 || '#1A2A1A', o.b2 || '#060A06'); glow(540, 760, 650, o.g || '#C8A060', 0.25); kumbha(540, 5050, { h: 5400, t, eyes: o.eyes ?? 0, glowEye: o.glowEye || 0 }); };
  const SLEEP = (t) => { kCave(t); sleeper(1030, 1450, 0.85, t, {}); snore(230, 1150, t); };
  // line 0
  sub('A', 0, 'the giant Kumbhkaran asleep in a torch-lit cave, snoring; pill KUMBHKARAN', (lt, d, t) => { SLEEP(t); pill('KUMBHKARAN', 1); vignette(0.55); }, { zoom: 0.06 });
  sub('B', 1.42, 'six moons light up one by one; gold "6 महीने"', (lt, d, t) => { nightSky(t, '#070818', '#18183A'); moonRow6(clamp(lt / 0.7)); goldWord('6 महीने', 540, 560, 150, 1); vignette(0.5); }, { zoom: 0.06 });
  sub('C', 2.15, 'ECU the sleeping giant; gold "?"', (lt, d, t) => { KECU(t); snore(800, 700, t); goldWord('?', 540, 1700, 150, eo(clamp(lt / 0.3))); }, { zoom: 0.07 });
  // line 1
  sub('D', 2.84, 'Raavan and his younger brother Kumbhkaran side by side; pill RAAVAN KA BHAI', (lt, d, t) => { hallBg(t); ravana(330, 1750, { h: 1000, t }); kumbha(760, 1750, { h: 1300, t, eyes: 1 }); pill('RAAVAN KA BHAI', 1); vignette(0.55); }, { zoom: 0.05 });
  sub('E', 4.65, 'Kumbhkaran towers over a tiny Raavan; gold "विशाल"', (lt, d, t) => { vgrad('#2A1A1A', '#0A0606'); kumbha(600, 2300, { h: 2400, t, eyes: 1 }); ravana(200, 1800, { h: 500, t }); darkWord('विशाल', 540, 1720, 140, 1); vignette(0.5); }, { zoom: 0.05, cam: [540, 1100] });
  sub('F', 5.68, 'his eyes glow with power; dust and sparks', (lt, d, t) => { KECU(t, { eyes: 1, glowEye: eo(clamp(lt / 0.6)), g: '#FF8A4A' }); sparks(540, 900, t, 26, 460, '#FFB24A'); }, { zoom: 0.08 });
  // line 2
  sub('G', 6.78, 'three brothers in tapasya before a fire: Raavan, Kumbhkaran, Vibhishan', (lt, d, t) => { vgrad('#2A1006', '#0A0402'); yagnaKund(540, 1700, 1.2, t); ravana(220, 1650, { h: 900, t, pose: 'pray' }); kumbha(540, 1600, { h: 1100, t, pose: 'pray' }); vibh(860, 1650, 900, t, { pose: 'tapas' }); vignette(0.55); }, { zoom: 0.05 });
  sub('H', 7.79, 'Brahma appears above on a lotus in golden light; pill BRAHMA', (lt, d, t) => { vgrad('#2A1A3A', '#0A0614'); godRays(540, 600, 0, TAU, 12, 1300, '#FFE6A0', 0.15, t); brahma(540, 1100 + (1 - eo(clamp(lt / 0.8))) * 200, 1.2, t); pill('BRAHMA', 1); vignette(0.5); }, { zoom: 0.06 });
  // line 3
  sub('I', 9.68, 'the gods gather, worried', (lt, d, t) => { heaven(t); for (let i = 0; i < 4; i++) deva(180 + i * 240, 1650, 900, t, i); indraF(540, 1700, 1000, t); vignette(0.45); }, { zoom: 0.05 });
  sub('J', 10.50, 'ECU Kumbhkaran, eyes burning red; gold "भयानक"', (lt, d, t) => { KECU(t, { eyes: 1, glowEye: 1, b1: '#3A0A0A', g: '#FF3A2A' }); darkWord('भयानक', 540, 1720, 130, clamp((lt - 0.5) / 0.3)); }, { zoom: 0.09 });
  // line 4
  sub('K', 12.26, 'goddess Saraswati with her veena, glowing; pill SARASWATI', (lt, d, t) => { vgrad('#F2EEE2', '#B8C8D8'); glow(540, 900, 600, '#FFFFFF', 0.4); saraswati(540, 1750, 1200, t, {}); pill('SARASWATI', 1); vignette(0.35); }, { zoom: 0.06 });
  sub('L', 13.30, 'a small white light flies into Kumbhkaran\'s mouth', (lt, d, t) => { KECU(t, { eyes: 1 }); const k = eo(clamp(lt / 0.9)); glow(lerp(900, 540, k), lerp(200, 980, k), 120 - 60 * k, '#FFFFFF', 0.9); glow(lerp(900, 540, k), lerp(200, 980, k), 40, '#FFFFFF', 1); }, { zoom: 0.08 });
  // line 5
  sub('M', 15.06, 'candlelit scroll; gold "लोककथा"', (lt, d, t) => { vgrad('#0E0806', '#24140A'); diya(200, 1500, 0.9, t); scroll(540, 1300, 820, eo(clamp(lt / 0.4))); goldWord('लोककथा', 540, 560, 140, 1); vignette(0.6); }, { zoom: 0.06 });
  sub('N', 16.12, 'Indra\'s golden throne in heaven; gold "इंद्रासन"', (lt, d, t) => { heaven(t); throne(540, 1600, 1.3, t, 1); goldWord('इंद्रासन', 540, 420, 150, 1); vignette(0.4); }, { zoom: 0.06 });
  sub('O', 17.90, 'ECU Kumbhkaran speaking, a glow at his lips', (lt, d, t) => { KECU(t, { eyes: 1 }); glow(540, 990, 90, '#FFFFFF', 0.6 + 0.3 * Math.sin(t * 8)); }, { zoom: 0.09 });
  sub('P', 19.09, 'the word "इंद्रासन" melts into "निद्रासन"', (lt, d, t) => { vgrad('#0E0A14', '#040208'); mandala(t, 0.12); const k = clamp(lt / 0.5); goldWord('इंद्रासन', 540, 800, 150, 1 - k); goldWord('निद्रासन', 540, 800, 170, k); snore(700, 1300, t); vignette(0.5); }, { zoom: 0.07 });
  // line 6
  sub('Q', 19.90, 'an old book opens; gold "वाल्मीकि रामायण"', (lt, d, t) => { bookOpen(lt, t); goldWord('वाल्मीकि रामायण', 540, 520, 110, 1); vignette(0.55); }, { zoom: 0.06 });
  sub('R', 21.11, 'Brahma speaks his decree', (lt, d, t) => { vgrad('#2A1A3A', '#0A0614'); godRays(540, 600, 0, TAU, 12, 1300, '#FFE6A0', 0.15, t); brahma(540, 1100, 1.3, t); vignette(0.5); }, { zoom: 0.07 });
  // line 7
  sub('S', 22.26, 'six moons pass over the sleeping giant; gold "6 महीने नींद"', (lt, d, t) => { nightSky(t, '#070818', '#18183A'); moonRow6(clamp(lt / 0.9), 600); sleeper(1000, 1600, 0.8, t, {}); snore(230, 1330, t); goldWord('6 महीने नींद', 540, 1800, 110, 1); vignette(0.5); }, { zoom: 0.05 });
  sub('T', 23.55, 'one sun rises; gold "1 दिन"', (lt, d, t) => { vgrad('#F2B070', '#6A7AA0'); sunDisc(540, lerp(1300, 900, eo(clamp(lt / 0.9))), 150, t); godRays(540, 900, 0, TAU, 14, 1200, '#FFE6A0', 0.15, t); cut(P_rr(-100, 1400, W + 200, 600, 0), '#4A3A2A', { shadow: 0, edge: 0 }); darkWord('1 दिन', 540, 420, 160, clamp((lt - 0.5) / 0.3)); vignette(0.45); }, { zoom: 0.06 });
  // line 8
  sub('U', 25.36, 'Raavan at war, fire behind him; pill RAAVAN', (lt, d, t) => { vgrad('#3A0A06', '#0E0202'); glow(540, 900, 700, '#FF6A2A', 0.35); ravana(540, 5050, { h: 5400, t, glowEye: 0.3 }); pill('RAAVAN', 1); }, { zoom: 0.07 });
  sub('V', 26.49, 'soldiers crowd around the sleeping giant to wake him early', (lt, d, t) => { kCave(t); sleeper(1030, 1450, 0.85, t, {}); for (let i = 0; i < 5; i++) soldier(120 + i * 210, 1980, 480, t, {}); vignette(0.55); }, { zoom: 0.06 });
  // line 9
  sub('W', 28.18, 'huge drums are beaten, sound rings rising', (lt, d, t) => { kCave(t); for (let i = 0; i < 3; i++) dholD(220 + i * 320, 1600, 1.3, t, i * 0.7); vignette(0.55); }, { zoom: 0.07 });
  sub('X', 29.19, 'elephants march beside the sleeper', (lt, d, t) => { kCave(t); sleeper(1000, 1350, 0.8, t, {}); for (let i = 0; i < 2; i++) gaja(lerp(-100, 300, clamp(lt / 1.4)) + i * 420, 1800, 0.9, t, {}); vignette(0.55); }, { zoom: 0.06 });
  sub('Y', 31.10, 'the giant rises, eyes opening', (lt, d, t) => { kCave(t); kumbha(540, lerp(2600, 1950, eo(clamp(lt / 0.7))), { h: 1500, t, eyes: 1, glowEye: 0.5 }); vignette(0.55); }, { zoom: 0.06 });
  // line 10
  sub('Z', 31.86, 'Kumbhkaran faces Raavan in the court, pointing', (lt, d, t) => { hallBg(t); ravana(300, 1750, { h: 1050, t }); kumbha(760, 1800, { h: 1350, t, eyes: 1, pose: 'decree', dir: -1 }); vignette(0.55); }, { zoom: 0.06 });
  sub('AA', 34.13, 'Sita in the Ashok garden at dusk; gold "सीता को लौटा दो"', (lt, d, t) => { ashok(t); devi({ x: 540, y: 1750, h: 1000, t, pose: 'stand', sari: '#E8B048', border: '#C8102A', sad: true }); darkWord('सीता को लौटा दो', 540, 400, 100, eo(clamp(lt / 0.3))); vignette(0.5); }, { zoom: 0.06 });
  // line 11
  sub('AB', 35.34, 'the sleeper between gold and red light; gold "वरदान?" and "श्राप?"', (lt, d, t) => { kCave(t); glow(300, 1100, 500, '#FFD27A', 0.35); glow(780, 1100, 500, '#FF3A2A', 0.3); sleeper(1030, 1450, 0.85, t, {}); snore(230, 1150, t); goldWord('वरदान?', 280, 520, 110, 1); darkWord('श्राप?', 800, 520, 110, clamp((lt - 0.8) / 0.3)); vignette(0.5); }, { zoom: 0.06 });
