let OC = null;
function shani(x, y, h, t, o = {}) { if (o.aura ?? 1) glow(x, y - h * 0.6, h * 0.55, '#3A4AFF', 0.35 * (o.aura ?? 1)); tinted(() => raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#16163A', sash: '#5A5AAA', eyes: o.eyes ?? 1, dir: o.dir || 1, crown: true }), '#1A1A5A', 0.28); }
function wife(x, y, h, t, o = {}) { devi({ x, y, h, t, pose: o.pose || 'stand', sari: '#2A3A7A', border: '#C8922E', eyes: o.eyes ?? 0, dir: o.dir || 1 }); }
function blueSky(t) { vgrad('#141838', '#05060E'); stars(t, 50, -100, 1900, 3, 0.5); }
function crowFly(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const f = Math.sin(t * 10) * 0.5; cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 70, 30, 0, 0, TAU); }, '#0A0A12', { shadow: 0, edge: 0 }); cut(P_circ(64, -14, 24), '#0A0A12', { shadow: 0, edge: 0 }); cut(() => { ctx.beginPath(); ctx.moveTo(84, -12); ctx.lineTo(120, -6); ctx.lineTo(84, 0); ctx.closePath(); }, '#2A2A2A', { shadow: 0, edge: 0 }); for (const k of [-1, 1]) cut(() => { ctx.beginPath(); ctx.moveTo(-20, -10); ctx.quadraticCurveTo(-10, -120 * f * k - 40 * k, 40, -10); ctx.closePath(); }, '#0A0A12', { shadow: 0, edge: 0 }); ctx.restore(); }
function shaniTemple(t) { vgrad('#120E1A', '#050308'); cut(P_rr(260, 700, 560, 900, 30), '#1E1A26', { shadow: 0.4, edge: 4 }); cut(() => { ctx.beginPath(); ctx.moveTo(240, 720); ctx.lineTo(540, 420); ctx.lineTo(840, 720); ctx.closePath(); }, '#2A2434', { shadow: 0.3, edge: 3 }); for (let i = 0; i < 9; i++) diya(180 + i * 90, 1680, 0.7, t + i); }
%%%
  const sub = (id, at, note, draw, o = {}) => add({ id, at, cam: o.cam || [540, 900], zoom: o.zoom ?? 0.06, capY: 1500, trans: o.trans, note, draw });
  const SECU = (t, o = {}) => { blueSky(t); glow(540, 760, 650, '#3A4AFF', 0.3); shani(540, 5030, 5400, t, { aura: 0, eyes: o.eyes ?? 1 }); };
  const MED = (t) => { blueSky(t); mandala(t, 0.18); shani(700, 1750, 1150, t, { eyes: 0, pose: 'tapas' }); };
  // line 0
  sub('A', 0, 'ECU Shani dev, dark-skinned, crowned, cold blue light; pill SHANI DEV', (lt, d, t) => { SECU(t); pill('SHANI DEV', 1); }, { zoom: 0.07 });
  sub('B', 0.83, 'closer on his eyes; a blue glint sweeps across', (lt, d, t) => { SECU(t); glow(lerp(200, 880, clamp(lt / 0.8)), 860, 120, '#9FB4FF', 0.5); }, { zoom: 0.14, cam: [540, 860] });
  sub('C', 1.69, 'a crow flies across a dark sky; gold "?"', (lt, d, t) => { blueSky(t); glow(540, 700, 420, '#E6ECFF', 0.25); bigMoon(540, 700, 190, 1); crowFly(lerp(-100, 1180, clamp(lt / 1.3)), 720 + Math.sin(lt * 3) * 20, 1.6, t); goldWord('?', 540, 1500, 170, eo(clamp((lt - 0.3) / 0.3))); vignette(0.55); }, { zoom: 0.06 });
  // line 1
  sub('D', 2.64, 'a Shani temple at night, a row of oil lamps, the dark idol inside', (lt, d, t) => { shaniTemple(t); shani(540, 1560, 760, t, { aura: 0.6 }); vignette(0.55); }, { zoom: 0.06 });
  sub('E', 3.76, 'a devotee bows with eyes lowered before the idol; gold "आँखों में नहीं"', (lt, d, t) => { shaniTemple(t); shani(700, 1560, 760, t, { aura: 0.6 }); raja({ x: 300, y: 1800, h: 900, t, pose: 'tapas', robe: '#E8E0CC', sash: '#8A5A2A', eyes: 0, dir: 1, crown: false, wrap: '#F2EEE2' }); darkWord('आँखों में नहीं', 540, 420, 110, eo(clamp((lt - 0.6) / 0.3))); vignette(0.55); }, { zoom: 0.06 });
  // line 2
  sub('F', 5.76, 'darkness, one flame; gold "लेकिन क्यों?"', (lt, d, t) => { vgrad('#060406', '#000'); diya(540, 1500, 1.2, t); darkWord('लेकिन क्यों?', 540, 640, 140, eo(clamp(lt / 0.3))); vignette(0.7); }, { zoom: 0.06 });
  sub('G', 6.58, 'an old book opens; gold "ब्रह्मवैवर्त पुराण"', (lt, d, t) => { bookOpen(lt, t); goldWord('ब्रह्मवैवर्त पुराण', 540, 520, 100, 1); vignette(0.55); }, { zoom: 0.06 });
  // line 3
  sub('H', 9.38, 'Shani dev with joined hands before a glowing Krishna; pill KRISHNA BHAKT', (lt, d, t) => { blueSky(t); glow(320, 900, 500, '#9FC4FF', 0.35); krishna(320, 1750, { s: 1.0, t, aura: 1 }); shani(760, 1750, 1100, t, { pose: 'tapas', dir: -1, eyes: 0 }); pill('KRISHNA BHAKT', 1); vignette(0.5); }, { zoom: 0.06 });
  // line 4
  sub('I', 11.86, 'Shani dev deep in meditation inside a slow mandala', (lt, d, t) => { MED(t); vignette(0.55); }, { zoom: 0.06 });
  sub('J', 13.18, 'his wife walks in from the left; he does not move', (lt, d, t) => { MED(t); wife(lerp(120, 280, clamp(lt / 1.2)), 1750, 1050, t, { eyes: 1 }); vignette(0.55); }, { zoom: 0.06 });
  // line 5
  sub('K', 15.06, 'close: his eyes stay shut while she waits', (lt, d, t) => { blueSky(t); shani(760, 3000, 3000, t, { eyes: 0, aura: 0 }); wife(250, 2400, 2000, t, { eyes: 1 }); vignette(0.55); }, { zoom: 0.07 });
  // line 6
  sub('L', 17.42, 'ECU his wife, angry, a red glow rising; gold "श्राप"', (lt, d, t) => { vgrad('#2A0A14', '#0A0206'); glow(540, 760, 650, '#FF4A3A', 0.2 + 0.2 * clamp(lt / 0.8)); devi({ x: 540, y: 3300, h: 3300, t, pose: 'stand', sari: '#2A3A7A', border: '#C8922E', eyes: 1, sad: true }); darkWord('श्राप', 540, 1720, 140, clamp((lt - 0.8) / 0.3)); }, { zoom: 0.08 });
  sub('M', 19.12, 'red curse smoke swirls around the meditating Shani', (lt, d, t) => { MED(t); curse(700, 1200, t, eo(clamp(lt / 0.6))); vignette(0.6); }, { zoom: 0.06 });
  sub('N', 20.37, 'red embers drift in the dark; gold "अनर्थ"', (lt, d, t) => { vgrad('#1A0406', '#000'); glow(540, 1100, 600, '#FF3A2A', 0.3); orbs(t, clamp(lt / 0.8), 540, 1100); darkWord('अनर्थ', 540, 640, 170, eo(clamp(lt / 0.3))); vignette(0.6); }, { zoom: 0.07 });
  // line 7
  sub('O', 21.58, 'ECU Shani dev, gaze lowered, slow push', (lt, d, t) => { SECU(t, { eyes: 0 }); }, { zoom: 0.1 });
  // line 8
  sub('P', 24.04, 'gold "नज़र" is crossed out', (lt, d, t) => { vgrad('#0E0A14', '#040208'); goldWord('नज़र', 540, 900, 170, 1); bigX(540, 900, 280, clamp((lt - 0.5) / 0.4)); goldWord('दोष', 540, 520, 110, 1); vignette(0.55); }, { zoom: 0.06 });
  sub('Q', 25.71, 'curse smoke and gold "श्राप"', (lt, d, t) => { vgrad('#1A0406', '#000'); curse(540, 1200, t, 1); darkWord('श्राप', 540, 560, 170, eo(clamp(lt / 0.3))); vignette(0.6); }, { zoom: 0.07 });
  // line 9
  sub('R', 27.04, 'palm-leaf scriptures in lamplight', (lt, d, t) => { vgrad('#1A0E06', '#080402'); for (let i = 0; i < 4; i++) palmLeaf(540, 1150 + i * 90, 760, 1); diya(200, 1650, 1.0, t); goldWord('शास्त्र', 540, 560, 150, 1); vignette(0.55); }, { zoom: 0.06 });
  sub('S', 28.42, 'Shani dev holds the scales of karma; pill KARMPHAL DAATA', (lt, d, t) => { blueSky(t); shani(360, 1900, 1150, t, { pose: 'decree' }); scalesTilt(790, 1050, 0.9, Math.sin(t * 1.5) * 0.12); pill('KARMPHAL DAATA', 1); vignette(0.5); }, { zoom: 0.06 });
  sub('T', 30.04, 'a ledger fills with lines, one deed at a time; gold "हिसाब"', (lt, d, t) => { vgrad('#14100A', '#050302'); pages(t, Math.floor(lt * 6)); goldWord('हिसाब', 540, 520, 150, 1); vignette(0.55); }, { zoom: 0.06 });
  // line 10
  sub('U', 32.60, 'ECU Shani dev, blue light', (lt, d, t) => { SECU(t); }, { zoom: 0.07 });
  sub('V', 33.78, 'the scales of karma, gold "कर्म?"', (lt, d, t) => { vgrad('#0E0A14', '#040208'); mandala(t, 0.15); scalesTilt(540, 1100, 1.6, Math.sin(t * 1.2) * 0.2); darkWord('कर्म?', 540, 1720, 150, 1); vignette(0.5); }, { zoom: 0.06 });
