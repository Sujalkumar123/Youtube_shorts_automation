let OC = null;
function shantaF(x, y, h, t, o = {}) { devi({ x, y, h, t, pose: o.pose || 'stand', sari: '#C8406A', border: '#F2C14E', eyes: o.eyes ?? 0, dir: o.dir || 1, sad: o.sad }); }
function dasharath(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#8A2A2A', sash: '#F2C14E', eyes: 1, dir: o.dir || 1, crown: true }); }
function rompaad(x, y, h, t, o = {}) { raja({ x, y, h, t, pose: o.pose || 'stand', robe: '#2A6A4A', sash: '#F2C14E', eyes: o.eyes ?? 1, dir: o.dir || 1, crown: true }); }
function kaushalya(x, y, h, t, o = {}) { devi({ x, y, h, t, pose: o.pose || 'stand', sari: '#E8B048', border: '#8A1A1A', eyes: 0, dir: o.dir || 1 }); }
function rishya(x, y, s, t, o = {}) { rishi(x, y, { s, t, pose: o.pose || 'stand', dir: o.dir || 1 }); const hs = s; cut(() => { ctx.beginPath(); ctx.moveTo(x - 10 * hs, y - 1010 * hs); ctx.quadraticCurveTo(x, y - 1110 * hs, x + 14 * hs, y - 1150 * hs); ctx.lineTo(x + 12 * hs, y - 1010 * hs); ctx.closePath(); }, '#E8DCC0', { shadow: 0.2, edge: 2 }); }
function brothers(t, y = 1750, h = 800) { ram(190, y, h, t, { aura: 0.5 }); lakshman(410, y, h, t); raja({ x: 640, y, h, t, pose: 'stand', robe: '#2A4A8A', sash: '#C8922E', eyes: 1, dir: 1, crown: true }); raja({ x: 870, y, h, t, pose: 'stand', robe: '#3A6A2A', sash: '#C8922E', eyes: 1, dir: -1, crown: true }); }
function palace2(t, c1 = '#3A1A0E', c2 = '#1A0A06') { vgrad(c1, c2); for (const px of [120, 960]) { cut(P_rr(px - 45, 200, 90, 1500, 10), '#6A3A1A', { shadow: 0.3, edge: 3 }); cut(P_rr(px - 65, 180, 130, 40, 8), '#C8922E', { shadow: 0.2, edge: 2 }); } cut(P_rr(-100, 1600, W + 200, 600, 0), '#2A140A', { shadow: 0, edge: 0 }); }
%%%
  const sub = (id, at, note, draw, o = {}) => add({ id, at, cam: o.cam || [540, 900], zoom: o.zoom ?? 0.06, capY: 1500, trans: o.trans, note, draw });
  const SHECU = (t, o = {}) => { vgrad('#3A1A2A', '#0E060A'); glow(540, 760, 650, '#FFB8C8', 0.25); shantaF(540, 3300, 3300, t, { eyes: o.eyes ?? 0 }); };
  // line 0
  sub('A', 0, 'Shri Ram with a soft golden glow; pill SHRI RAM', (lt, d, t) => { vgrad('#2A2A4A', '#0A0A14'); glow(540, 760, 650, '#FFE6A0', 0.3); ram(540, 5030, 5400, t, {}); pill('SHRI RAM', 1); }, { zoom: 0.07 });
  sub('B', 1.57, 'a girl\'s silhouette stands behind Ram; gold "?"', (lt, d, t) => { palace2(t); tinted(() => shantaF(720, 1700, 1100, t), '#0A0608', 0.9); ram(380, 1750, 1150, t, { aura: 0.6 }); goldWord('?', 720, 520, 170, eo(clamp(lt / 0.3))); vignette(0.55); }, { zoom: 0.06 });
  // line 1
  sub('C', 2.68, 'the four brothers – Ram, Lakshman, Bharat, Shatrughna; gold "4 भाई"', (lt, d, t) => { palace2(t); brothers(t); goldWord('4 भाई', 540, 420, 150, eo(clamp((lt - 0.5) / 0.3))); vignette(0.5); }, { zoom: 0.05 });
  // line 2
  sub('D', 5.87, 'candlelit scroll; gold "मान्यता"', (lt, d, t) => { vgrad('#0E0806', '#24140A'); diya(200, 1500, 0.9, t); scroll(540, 1300, 820, eo(clamp(lt / 0.4))); goldWord('मान्यता', 540, 560, 150, 1); vignette(0.6); }, { zoom: 0.06 });
  sub('E', 6.65, 'Shaanta steps into the light; pill SHAANTA', (lt, d, t) => { palace2(t, '#4A2030', '#1A0A10'); glow(540, 900, 600, '#FFD8E0', 0.35 * eo(clamp(lt / 0.6))); shantaF(540, 1750, 1200, t); pill('SHAANTA', 1); vignette(0.5); }, { zoom: 0.06 });
  sub('F', 7.90, 'King Dashrath and Queen Kaushalya with a glowing baby girl', (lt, d, t) => { palace2(t); dasharath(300, 1750, 1100, t); kaushalya(780, 1750, 1050, t, { dir: -1 }); baby(540, 1250, 1.2, t, 1); pill('DASHRATH · KAUSHALYA', 1); vignette(0.5); }, { zoom: 0.06 });
  // line 3
  sub('G', 10.02, 'Dashrath holds the baby close', (lt, d, t) => { palace2(t); dasharath(480, 1800, 1300, t, { pose: 'decree' }); baby(700, 1150, 1.1, t, 1); vignette(0.5); }, { zoom: 0.07 });
  sub('H', 11.63, 'King Rompaad in his palace; pill RAJA ROMPAAD · ANG DESH', (lt, d, t) => { palace2(t, '#1A3A2A', '#06120A'); rompaad(540, 1750, 1200, t); pill('ROMPAAD · ANG DESH', 1); vignette(0.5); }, { zoom: 0.06 });
  sub('I', 13.23, 'the baby passes from Dashrath to Rompaad', (lt, d, t) => { palace2(t); dasharath(260, 1750, 1050, t, { pose: 'decree' }); rompaad(820, 1750, 1050, t, { dir: -1, pose: 'decree' }); const k = eio(clamp(lt / 0.9)); baby(lerp(400, 680, k), 1150 - Math.sin(k * Math.PI) * 60, 1.0, t, 1); goldWord('गोद', 540, 420, 150, 1); vignette(0.5); }, { zoom: 0.06 });
  // line 4
  sub('J', 14.20, 'Rompaad sits sadly beside an empty cradle', (lt, d, t) => { palace2(t, '#1A2A2A', '#060A0A'); rompaad(300, 1750, 1050, t, { eyes: 0 }); palna(760, 1500, 1.1, t); darkWord('संतान नहीं', 540, 420, 120, clamp((lt - 0.8) / 0.3)); vignette(0.55); }, { zoom: 0.06 });
  sub('K', 16.31, 'the two kings stand side by side as friends; gold "मित्र"', (lt, d, t) => { palace2(t); dasharath(380, 1750, 1100, t, { pose: 'decree' }); rompaad(700, 1750, 1100, t, { dir: -1 }); goldWord('मित्र', 540, 420, 160, clamp((lt - 0.5) / 0.3)); vignette(0.5); }, { zoom: 0.06 });
  // line 5
  sub('L', 18.35, 'a wedding mandap with marigold garlands and a sacred fire', (lt, d, t) => { vgrad('#5A1A14', '#2A0A08'); garland(540, 420, 900, t); garland(540, 520, 760, t + 1); yagnaKund(540, 1550, 1.3, t); shantaF(300, 1700, 1000, t); rishya(780, 1700, 0.95, t, { dir: -1 }); vignette(0.5); }, { zoom: 0.06 });
  sub('M', 19.44, 'ECU the sage Rishyashring – a small horn on his brow; pill RISHYASHRING', (lt, d, t) => { vgrad('#2A1A0E', '#0A0604'); glow(540, 760, 650, '#FFD27A', 0.25); rishya(540, 3500, 3.3, t); pill('RISHYASHRING', 1); }, { zoom: 0.07 });
  // line 6
  sub('N', 21.02, 'the sage and King Dashrath in the royal court', (lt, d, t) => { palace2(t); rishya(330, 1750, 1.05, t); dasharath(760, 1750, 1100, t, { dir: -1 }); vignette(0.5); }, { zoom: 0.06 });
  sub('O', 22.42, 'a huge yagna fire, the sage pouring offerings; pill PUTRESHTI YAGYA', (lt, d, t) => { vgrad('#3A1006', '#0E0402'); yagnaKund(540, 1650, 2.0, t); rishya(230, 1750, 0.95, t); sparks(540, 1100, t, 30, 420, '#FFB24A'); pill('PUTRESHTI YAGYA', 1); vignette(0.5); }, { zoom: 0.06 });
  // line 7
  sub('P', 24.66, 'a glowing bowl of payas rises from the fire', (lt, d, t) => { vgrad('#3A1006', '#0E0402'); yagnaKund(540, 1700, 2.0, t); const y = lerp(1500, 1050, eo(clamp(lt / 0.8))); glow(540, y, 300, '#FFE6A0', 0.6); kheerBowl(540, y, 1.4, 0); vignette(0.5); }, { zoom: 0.07 });
  sub('Q', 25.59, 'four glowing babies in golden cradles; gold "राम और भाई"', (lt, d, t) => { palace2(t, '#3A2A1A', '#120A04'); for (let i = 0; i < 4; i++) { palna(180 + i * 240, 1550, 0.6, t + i); baby(180 + i * 240, 1420, 0.7, t + i, clamp(lt * 2 - i * 0.3)); } goldWord('राम और भाई', 540, 420, 130, clamp((lt - 1.0) / 0.3)); vignette(0.5); }, { zoom: 0.05 });
  // line 8
  sub('R', 27.86, 'darkness, one flame; gold "लेकिन"', (lt, d, t) => { vgrad('#060406', '#000'); diya(540, 1500, 1.2, t); darkWord('लेकिन', 540, 640, 150, eo(clamp(lt / 0.3))); vignette(0.7); }, { zoom: 0.06 });
  sub('S', 28.37, 'an old book opens; gold "वाल्मीकि रामायण"', (lt, d, t) => { bookOpen(lt, t); goldWord('वाल्मीकि रामायण', 540, 520, 110, 1); vignette(0.55); }, { zoom: 0.06 });
  sub('T', 29.74, 'Shaanta beside King Rompaad as father and daughter; gold "रोमपाद की बेटी"', (lt, d, t) => { palace2(t, '#1A3A2A', '#06120A'); rompaad(330, 1750, 1150, t); shantaF(720, 1750, 1050, t, { dir: -1 }); goldWord('रोमपाद की बेटी', 540, 420, 110, clamp((lt - 0.7) / 0.3)); vignette(0.5); }, { zoom: 0.06 });
  // line 9
  sub('U', 32.38, 'Dashrath and Shaanta with a dotted line between them; gold "?"', (lt, d, t) => { palace2(t); dasharath(280, 1750, 1100, t); shantaF(800, 1750, 1000, t, { dir: -1 }); ctx.setLineDash([20, 18]); ctx.strokeStyle = 'rgba(246,198,74,0.8)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(380, 1100); ctx.lineTo(700, 1100); ctx.stroke(); ctx.setLineDash([]); goldWord('?', 540, 1000, 130, eo(clamp(lt / 0.3))); vignette(0.5); }, { zoom: 0.06 });
  sub('V', 33.94, 'a shelf of many later retellings; gold "बाद की कथाएँ"', (lt, d, t) => { shelf(t, lt * 30); goldWord('बाद की कथाएँ', 540, 420, 120, 1); vignette(0.5); }, { zoom: 0.06 });
  // line 10
  sub('W', 35.78, 'ECU Shaanta in soft pink light; gold "?"', (lt, d, t) => { SHECU(t); darkWord('?', 540, 1720, 150, clamp((lt - 0.8) / 0.3)); }, { zoom: 0.07 });
