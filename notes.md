
## 2026-12-04 — Ekadashi seasonal short
- 'एकादशी को चावल क्यों नहीं खाते? 😱' (52.7 s), Utpanna Ekadashi day. Sent on Telegram; user uploads manually (RULES 0p).
- Series pill 'त्योहार का रहस्य'. Next seasonal: विवाह पंचमी (~12 Dec), खरमास (~15 Dec), गीता जयंती (20 Dec).
- 2026-12-04 night: 'भगवान को भी ठंड लगती है? 🥶' (39 s), winter bhaav-seva short, series त्योहार का रहस्य. Sent on Telegram for manual 7:30 PM schedule.
- 2026-12-04 8 PM: '3 बाण में महाभारत खत्म कर देता ये योद्धा! 😱' (50 s) Barbarik/Khatu Shyam, series महाभारत रहस्य. Sent on Telegram for manual schedule.
- 2026-12-05: 'हनुमान जी ने अपनी रामायण समुद्र में क्यों फेंकी? 😱' (40 s), series रामायण रहस्य. Sent on Telegram (commit-hash URLs; branch raw URL lagged).
- 2026-12-06: 'शिवलिंग की पूरी परिक्रमा क्यों नहीं करते? 😱' 25 s LOOP short (RULES 0q test).
- 2026-12-06 BATCH of 10 loop shorts (25-31 s, RULES 0q): kohinoor, jaswant (modern jawan figure), lepakshi, shanitel, akshay, khichdi, kuldhara, abhimanyu, ekdant (new ganesh figure), karna. Mix: 5 mythology, 2 history/real hero, 2 mystery, 1 Akbar-Birbal. Sent on Telegram 1/10..10/10 with PIN COMMENT lines. Pipeline helpers in tools/batch (new/voice/sheet/ship/host.sh).
- 2026-12-07 BATCH 2 (10 loop shorts, 24-35 s), topics from YouTube trend scan (research/trend_dec7.json, last 2 weeks, IN/hi): ramsetu, yogendra (PVC alive twist), dhrit, tirupati, janjira, shabri, bhimpoonch, nishi (bhoot), rezangla, gajasur. Trends seen: army emotional real stories, Ramayan/Mahabharat secrets, temple rahasya, unconquered forts, bhoot kahani. Sent on Telegram B2 1/10..10/10.

## Batch 3 (2026-12-08) — 10 loop shorts, sent to Telegram B3 1-10
ravangyan, somnath, jagannath, ghatotkach, bhishma, bajiprabhu (Pavankhind), ellora (Kailash), shingnapur, urmila, hanumansurya.
Mix chosen from what performed best: famous character + twist, warrior/army stories, temple mysteries. All 23-37 s, RULES 0q loop endings, binary/chant comment CTA.
Pipeline: new.sh → script.py → voice.sh → put.py (spec helpers auto-saved to extra.js) → sheet.sh → ship.sh → host.sh.

## Batch 4 (2026-12-08) — 10 loop shorts, Telegram B4 1-10
makardhwaj, harbhajan (Baba Harbhajan Singh), ravansita (Nalakubar curse), eklavya, batra (Kargil), ganeshsir (Patal Bhuvaneshwar), karnimata, brihannala, lohstambh (Delhi iron pillar), hampi (musical pillars).
Steered by channel data on 12-08: top performers = Kumbhakarna 2.2K, Barbarik 1.4K, thand/Hanuman shakti/Krishna yoddha ~1.3K, army 72 ghante 1.2K → famous character + twist, army heroes, temple/science mysteries.
put.py now pulls extra.js helpers recursively (garden → gopuram etc.).
Note: Whisper word timing sometimes fails on ElevenLabs Hindi ("heard 6"); line timing still exact, captions fall back to even spread.

## Batch 5 (2026-12-09) — 10 "doc style" shorts (Deva Loka format), Telegram B5 1-10
shakuni, draupadi5 (5 husbands), krishna16k, brahma (why no puja), bheembal (8,000 vs 10,000 elephants), hanumanzinda (chiranjeevi), vishnunidra (Chaturmas), sitadharti (Valmiki vs Adbhut Ramayan), duryodhan (vajra body: folk vs Vyasa), sonelanka (Vishwakarma/Kuber/Shiv folk tale).
Format (RULES 0r): calm "क्या … सच में …?" hook → popular belief → "लेकिन" + scripture → मान्यता/लोककथा → open question CTA. 40-48 s, one shot per caption chunk, fades only, small Caladea captions mid-screen, plain-frame thumbnails (frame 0.6 s, &nocap=1).
Lessons:
- extra.js had OLD diya(x,y,s,t)/smoke(x,y,k): doc specs calling smoke(x,y,t,a) drew a giant pale dome. diya now takes a flame param; doc smoke is smokeCurl().
- Whisper clumps words on ElevenLabs Hindi → captions with 0 s duration. Run tools/batch/fixwords.py <proj> after voice.sh (re-spreads bad lines by word length), then capcheck.py <proj> (lists captions shown < 0.4 s).
- Gold words never in the caption band (y 950-1150) or over a body/sun: use darkWord (dark radial backing) or move to y≈330/1720.
- Helper name collisions with base shots.js (leaf, ring, hall, gandhari) → SyntaxError at boot; check with grep before put.
- Metallic/silhouette tint without ctx.filter: tinted() in examples/duryodhan/spec.js (offscreen canvas + source-atop, needs setCtx import).
- Boy characters: raja({boy:true}) skips the moustache (patched cast.js in examples/vishnunidra).
- render2.sh = two halves in parallel (~5 min for 45 s); fix one shot by rendering a segment and splicing with ffmpeg trim/concat over mix.wav.

## Batch 6 (2026-12-10) — 10 doc-style shorts, Telegram B6 1-10
gitasuni (Gita Jayanti 20 Dec tie-in), kalki, shaninazar (Brahmavaivarta: wife's curse), dwarka (ASI underwater finds), ramsetu2 (Nal + ISRO 2024 map), yudhswarg (dog = Dharmaraj), karnasach (Udyoga Parva), kumbhkaran (Indrasan→Nidrasan folk vs Valmiki 6 months/1 day), gangajata (Valmiki Bala Kanda + glacier view), shanta (Romapada's daughter in Valmiki).
Posting schedule from the 28-day viewer heatmap: peak 7-9 PM every day → post the strongest short at 6:00 PM (Sun 5:30 PM); second slot 12:30 PM weekdays / 1:30 PM Sat / 12:00 PM Sun; drop 4:30 PM.
Workflow: chunks.py <proj> prints caption chunk times → write one sub() per chunk → put2.sh <proj> <spec> (puts, extends cast imports, flags DUPLICATE helper names) → sheet → fix → render2.sh.
Lessons:
- Check topic overlap with existing projects first (ls /root/work + titles): bhishma/ashwatthama were already done, swapped for gangajata/shanta.
- sleeper() lies the figure LEFT of x (head at x-1040s): use x ≈ 540+575s to centre it.
- Rider on horse: raja h=540s at (x-30s, y-150s), then horse() on top.
- Shiva has lockWater (water swirling in jata) and stream (released Ganga) options; ECU eyes at y-1024s.
- dateCard() hardcodes "4" – use calCard() from gitasuni spec.
- `let OC = null;` must be in the spec helpers for tinted().

## Batch 7 (2026-12-11) — 10 retention-first shorts with relatable thumbnails, Telegram B7 1-10
kharmas (16 Dec), annapurna (23 Dec Jayanti), shivjal (why jal on shivling → halahal), sindoor (Hanuman chola), bhog (Gita 3.13 + 9.26), tulsi (Vrinda/Shaligram), namdev (dog + ghee), dhanna (stone ate roti), tulsidas (pret told where Hanuman sits), narsi (Shamalsha seth hundi).
R&D: docs/RESEARCH_RETENTION_2026-12-11.md (our APV/swipe data + related-channel outliers + hook/thumbnail system).
Build: `SPEED=1.1 GAP=0.08 OUTRO=0.25 python3 docscript.py <N> <json>` (~30-35 s). Prepend tools/batch/thumb_common.js to every spec; shot A at 0 = thumbnail composition with thumbText(), fades via thumbFade(lt); thumbnail jpg = `QS='&nocap=1' capture.mjs frames review/thumb 0.6`. tools/batch/renderq.sh renders a queue file one project at a time (2 cores).
Lessons:
- Pose names are per-figure: raja = stand/tapas/walk/decree; devi = stand/boon/hold/namaste/bow/serve; hanuman = stand/sit/fly/leap/reach/limp; rishi = stand/walk/carry/curse/namaste/pull/strain; vishnu = bless/dhyana/namaste/offer/raise. A wrong pose → "Cannot read properties of undefined (reading '0')".
- raja draws a crown by default: pass crown:false for villagers. Turban = pagdi() (extra.js).
- Hanuman ECU that frames the face: s=4.6, y=2980 (not 3654). Krishna ECU: s=4.7, y=5280.
- dog() is pale on sand: dogRun() tints it dark brown; dir=-1 faces right; roti in mouth at x-dir*245s, y-150s.
- tinted(fn, col, a, y0, y1) with a y-range = darken only head/torso (Vitthal = raja tinted between y-0.775h and y-0.42h).
- Prostrate figure: translate to the feet, rotate 1.42, s≈0.6.
- extra.js wheel() is the broken time-wheel; chariots use rathWheel().

## Batch 8 (2026-12-14) — 10 more retention-first shorts, Telegram B8 1-10
dattatreya (Datt Jayanti 23 Dec), shankh (no conch on shivling), ganeshtulsi (no tulsi for Ganesh), pipal (Pippalad/Shani, Saturday peepal), vidur (banana peels), sudama (2 handfuls = 2 worlds), gajendra (Gajendra moksha), dhruv (pole star), kailash (Ravan lifts Kailash → Shiv Tandav), sankranti (til: Surya-Shani, 15 Jan 2027).
Faster spec workflow: write specs BEFORE voicing finishes using T(line,chunk) placeholders; `python3 tools/batch/tsub.py <proj> spec.t.js spec.js` swaps in real chunk times. Thumbnail: tools/batch/thumb.sh <proj> (captures nocap frame at min(0.6, 2nd chunk-0.3) so it never lands in a crossfade).
ElevenLabs: after B8 only ~1.2k chars left until reset on 21 Dec 2026 — next batch must wait or use another voice route.
Lessons:
- trio() is the Jagannath trio, makar() is Makardhwaj (monkey-fish) — wrote croc(); banana() is a green stick — wrote bananaY()/peel().
- ravana(x,y,{h,pose:'lift'|'strain'|'pray',heads,laugh}): draw a lifted object AFTER ravana with its base at the heads' top (h=1000,y=2000 → base ≈ 880).
- Krishna eyes ≈ y-930s (for tears); Krishna ECU s=4.7 y=5280.
- gaja(x,y,s): feet at y, body x-200s..x+320s, trunk on the right.

## Series: धर्म संकट (2026-12-15) — Part 1-3 (Yaksha Prashna, Kaushik rishi, Yudhishthir & the dog)
Why: competitor @kathakosh09 (3 videos → 3 lakh views, 4.9k subs in 10 days) wins with 2.5-min story Shorts, a SERIES (Part 1/2 badge), and a riddle ending ("who is guilty?") → watch time + comments + subs. Our 30-s fact shorts stall at 1-2k.
Format: 70-75 s, hook = the dilemma in line 0; QUESTION CARD (qCard in tools/batch/series_common.js: A/B buttons at y 580/830, comment countdown ring; captions sit at ~1060 so keep buttons above) during a 1.3 s pause (set script.json lines[q].gap=1.3); then the answer + twist; last line = next-episode teaser with seriesBadge(n+1). Thumbnail = first frame with seriesBadge(n) + thumbText at y0=330.
Titles in Roman Hinglish "Dharm Sankat Part N | <question>"; description = story summary + source citation; pin comment repeats the A/B question.
Mistakes fixed: max 2 uploads/day at 12:30 & 18:00 (never late night — Kailash posted 01:29 IST got 0 views); timely shorts only near their date.

## Viral-attempt pair (2026-12-18) — krishnabali + bhrigu (A/B test, goal 1 lakh)
Why: channel data on 18 Dec (41.9k views, 37 subs) showed engaged-view share 37-62% → about half of viewers swipe in the first 1-2 s, so every short stalls at 1-2k. These two are built only for the first 2 seconds + rewatch.
- krishnabali (48 s): "Krishna died from one arrow — fired a yuga earlier": Bali shot from hiding in Treta → Jara (Bali reborn, मान्यता) shoots Krishna's foot in Dwapar. Karma ending + comment CTA "जय श्री कृष्ण".
- bhrigu (58 s): "A rishi kicked Vishnu's chest — and God is still in debt": Bhrigu tests the Tridev, Vishnu presses his foot, Lakshmi leaves, Srinivas borrows from Kuber, devotees' Tirupati offerings repay the interest. CTA "गोविंदा गोविंदा".
Formula: top-tier character + paradox hook in line 0 (said in the first 2 s) + ACTION already moving in frame 0 (arrow in flight / foot coming down, never a still poster) + popText bounce title + whoosh/slam at 0-1.2 s + yuga title cards as pattern interrupts + twist + one-line comment CTA. Thumbnail = frame 0.44 s with the question text.
Helpers: tools/batch/viral_common.js (popText, arrowFly, hitFlash, yugCard, vanara, hunter, deer, lyingKrishna, footGlow, duskForest) and viral_bhrigu.js (kickLeg, footPress, tridev, hundiBox, coinRain, chest, sevenHills(sun flag), balaji, plateWord). Paste the needed helpers into the spec's HELPERS part (put2 does not include them by itself).
Lessons:
- Reclining Krishna: lyingKrishna rot -0.9, x 880, y 1640, s 0.82 keeps the head on screen; arrow from (1060,960) at scale 1.9 reads at phone size.
- A figure hidden by a tree trunk: move it, then put foreground bushes in front instead.
- Ghost/past-life overlay: s 3.0, alpha 0.75, drawn after the living figure.
- Rishi ECU s 2.9, y 3400: eyes at y≈845 → angryBrows(540, 845, 1.5).
- End card on a light sky: no sun behind the text; use plateWord (dark pill) for gold text.

## Winning-format template (2026-12-18) — hanumanvivah "क्या हनुमान जी की सच में शादी हुई थी?"
Why: channel data (44 shorts with analytics, to 15 Dec): "क्या … सच में?" titles = median 1,648 views vs 336 for the rest; top shorts are 30-45 s (Draupadi 3,792, Dwarka 2,172, Ravan 10 sir 1,648). Every short stalls near ~1,000 (the Shorts test batch); engaged views ≈ 50%, likes ≈ 1-2%, shares ≈ 0, 0 comments on everything posted from 16 Dec (no pinned comment). Subs ≈ 1 per 1,000 views. 12 of the last 50 uploads got < 60 views (often a 2nd upload < 5 h after the previous one).
Template: 31.6 s, 10 lines, 513 chars. Line 0 = "क्या <big name> सच में <belief>?"; line 1 = "हाँ!/नहीं!" + source; 6 lines of story with one dialogue (OLD voice); twist line; "आज भी" real-world proof (temple/place); CTA = "ऐसे ही अनसुने सच के लिए सब्सक्राइब करो… कमेंट में लिखो <jaikara>".
Visual: frame 0 already moving (varmala flies in, lands on the key word "शादी"); thumb text 2 words ("हनुमान जी / शादीशुदा?") ≠ title. CTA shot = SUBSCRIBE button tapped → SUBSCRIBED + bell, then comment bubble with the jaikara (subBtn/bellIcon/tapRipple/fingerTap/commentBubble in the spec).
Captions sit at y≈1060 in doc style: keep eyes/faces out of 1020-1100 (Hanuman s 3.6 → y 2950; devi h 1100 → y 2060; standing pairs at y ≈ 1900). Plate text (plateWord) instead of darkWord on bright backgrounds — darkWord's dark blob looks muddy on light skies.
Backlog in the same format, rendered and hosted but never posted (media branch): hanumanzinda, bheembal, sonelanka, krishna16k, duryodhan, sitadharti, vishnunidra (+ brahma).
