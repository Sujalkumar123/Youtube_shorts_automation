READ THIS FIRST - OVERRIDES THE SCHEDULED-TASK PROMPT
This file is the channel rulebook. Where the daily producer prompt and this file disagree, THIS FILE WINS.
As of 28 Nov 2026 the prompt still says "45-55 s, crisp". That is SUPERSEDED by section 0l (GROWTH PLAN TO 100K):
length is on a 3-day crossover test (29 Nov - 1 Dec) - each lane gets both lengths on different days - because the
channel's best short ever (Kumbhakarna, 2,076 views) is 100 s long with 58 s of average watch time.
Also read 0j (viral sticker style is CANCELLED) and 0k (lane overrides) before planning anything.

Untold Stories: changes to apply to the Shorts automation
Paste this whole file into the chatbot that writes and posts Untold Stories Shorts. It replaces the old rules wherever they conflict.

Context (why these changes)
Untold Stories (@Untold_Stories844) posts Hindi-narrated Indian mythology Shorts. On 25 Nov 2026 every Short on the channel was compared with every Short on Maya Effects (@maya_effects.official, 300K subscribers, same niche, Hindi narration). Key evidence:

Maya Shorts that open with a contradiction stated as a fact had a median of 784K views (17 Shorts). Slow openers (scene-setting, a shloka, a disclaimer, music) had 84K (7 Shorts). All 7 of their 1M+ Shorts open with a contradiction.
12 of Untold Stories' first 13 titles were "क्यों / कैसे / किसने" questions; only 6 of Maya's 32 titles are questions. Maya's title is the spoken first line.
Ramayana is Maya's best topic (13 Shorts, median 588K). Little-known figures did worst on Untold Stories (Aruna 40 views, Matsya 19, Kaliya 9); famous ones did best (Govardhan/Krishna 747, Shiva's trident 366, Nandi 217).
Maya posts 1 Short a day, mostly 15:00 to 17:15 IST. Untold Stories was posting 3 a day.
Maya's 1M+ Shorts are 80 to 105 seconds long. Untold Stories' were 64 to 74.
YouTube's captions detected music in the first 9 seconds of 5 of 13 Untold Stories Shorts, and in only 1 of Maya's 32 (their worst Short).
Maya's multi-part "Episode" Shorts had a median of 73K versus 181K for standalone Shorts in the same period.
These are patterns from public data, not guarantees.

Rules for every Short
0. LOCKED WINNING FORMULA (user 26 Nov 2026 19:02: "It's working bro, do it same as it"). Kumbhakarna (826 views in 4 h) and Ashwatthama (1.2k views in 2.5 h) both used this. EVERY short, every lane, follows it exactly; copy the structure of examples/ashwatthama-shraap and examples/bhangarh-shraap:
   a) Line 1 (= Hindi title + "!!!"): a famous name or place + the one thing everyone believes, flipped or made frightening. 6-12 words. Example: "श्रीकृष्ण ने एक योद्धा को मरने नहीं दिया." / "भानगढ़ में सूरज ढलने के बाद जाना मना है... और ये सरकार ने लिखा है."
   b) Line 2 raises the stakes in under 3 s ("क्योंकि मौत, उसके लिए बहुत छोटी सज़ा थी.").
   c) Every 3-4 s a new image/fact; a "पर असली ... अभी बाकी था" type open loop in the middle.
   d) The key name or answer is held back until ~65-70% of the video (Ashwatthama named at 37 s of 54).
   e) Ending: a creepy present-day hook (आज भी..., अभी पूरे नहीं हुए) or a direct question to the viewer, then "फॉलो करें, Untold Stories."
   f) Length per section 0l (short slot 50-55 s / long slot 80-95 s; 14-16 lines or 22-26 lines), Sahir voice, tension music, scary dark Pattachitra look, red/night palette, one red-glow detail.
   g) Thumbnail: the scariest frame + 2-3 lines of huge Hindi text at the TOP, caption area darkened (examples/*/thumb.html style).
   h) Description: hook line, one English sentence with the search phrase, 2 lines of story, a yes/no or recognition question 👇, Sources, channel line, 10 hashtags max; 3 hashtags in the title; 10-15 tags.
   i) RESULT 26 Nov 22:50: Bhangarh (Lane B) stalled at ~187 public / 358 Studio views in 3 h while Ashwatthama (mythology) did 1,243 and Kumbhakarna 1,556. Lessons, now rules: (1) never pick an over-covered topic (Bhangarh, Kuldhara, "most haunted" lists): the "fact few people know" must really be unknown; check the top 10 Hindi Shorts for that topic first, and if 3+ recent ones already say our hook, drop it. (2) Frame 1 always shows a character's face/figure, not only a place. (3) BACK TEST, FINAL VERSION (user 27 Nov 01:30): the 26 Nov Bhangarh upload was spoiled by an extra music track the user added by mistake in the YouTube app, so he deleted it; its low views do NOT count against the horror lane. On 27 Nov: 16:30 = a NEW mythology short (Lane C, locked formula, made by the 14:45 run). 20:00 = the SAME Bhangarh short re-uploaded clean (prepared slot 'bhangarh-shraap', already on branch media; the 18:45 run must NOT make a new video, only re-send it on Telegram: thumbnail, video button, title, description, with the warning 'YouTube app mein Add sound / music mat lagana'). Decision by the 14:45 run on 28 Nov with 24 h views: if Bhangarh has fewer than half the views of the 27 Nov mythology short (and below ~600), drop the horror lane and run mythology in both slots; otherwise keep 1 horror + 1 mythology a day. Log in logs/notes.md and tell the user on Telegram in Hinglish.
   j) VIRAL STICKER STYLE: CANCELLED (user 28 Nov 2026 00:56: "ye mat krna, jesa abhi chal raha hai vesa krna"). Keep the CURRENT style on every short: NO hook banner, NO emoji in titles, NO search-phrase block, NO extra follow line on the end card. Titles stay like "श्रीकृष्ण को भी एक श्राप मिला था!!! #mahabharat #krishna #shorts". The notes below are kept for reference ONLY; do NOT use them unless the user asks for them again:
      - HOOK BANNER on every short: script.json "banner": {"top": "<short line, 3-6 words>", "big": "<the shock line + !!!>", "until": 2.2, "y": 330, "ax": <x of arrow>, "ay": <y>, "arot": <angle>}. It is a red panel with a yellow strip and a yellow burst, drawn by engine/src/main.js drawHookBanner, shown from frame 1 (no fade-in) for 2.2 s, with a red arrow whose TIP stops just above the main character's head (never covering the face). Frame 1 becomes the Shorts feed thumbnail, so it must read in one glance. This is the ONE allowed exception to "one text layer = captions only".
      - TITLE with 1-2 emojis + the hook + "!!!" + 3 hashtags, e.g. "😱 श्रीकृष्ण ने एक योद्धा को मरने नहीं दिया!!! #mahabharat #krishna #shorts".
      - DESCRIPTION: after the normal template, a "Search:" block of 8-12 real search phrases people type for this topic (Hindi + Hinglish + English), one per line. Never more than 12, never unrelated phrases: long keyword lists and misleading tags break YouTube's spam policy and can get the video limited.
      - COMMENT QUESTION that is easy to answer in one word (हाँ/ना, a number, a name). Never "like/sub for sub" bait or fake giveaways.
      - Do NOT copy the reference's niche ("subscriber kaise badhaye"), its wording or its visuals.
   Do not experiment with this structure unless the 14:45 analytics show two shorts in a row below 300 views in 24 h; then note why in logs/notes.md and change ONE thing only.

   m) TITLE LENGTH IS A HARD RULE (found 28 Nov 2026 from the channel's own data). Characters in the Hindi title BEFORE the hashtags, against views:
      41 Kumbhakarna 2,092 | 43 Ashwatthama 1,289 | 44 Bhangarh 875 | 35 Gandhari 168 | 56 Kaliya 186 | 56 Rukmini 24 | 61 Yudhishthir 4 | 65 Mahadev 52 | 69 Khatu Shyam 46
      Every title over ~50 characters has done badly. Every title in the 41-44 band has done well. The feed truncates a long title, so the hook is cut off exactly where it should land.
      RULE: the Hindi title is 38-48 characters before the hashtags. Count them before publishing; if it is over 48, cut words, do not shrink the font or rely on the thumbnail. The title is still the spoken first line, so when the line is longer than 48 characters, SHORTEN THE SPOKEN LINE TOO - do not keep a long line and a different short title.
      Note: 35 characters (Gandhari) also underperformed, so do not go under ~38 either; it reads as vague.

   n) ALWAYS CHECK THE UPLOAD IS VERTICAL. Bhangarh (pzAP2an7AGI) is recorded by YouTube as 1920x1080, not 1080x1920, so it may not be in the Shorts feed at all and its 875 views cannot be compared with the vertical shorts. Before trusting any comparison, confirm each video's stored resolution (videos.list part=fileDetails) is 1080x1920, and tell the user if one is not.

   l) GROWTH PLAN TO 100K (user 28 Nov 2026 16:51 "jaldi se jaldi 1 lakh views"). Evidence, 28 Nov, YouTube Analytics API + public stats:
      Kumbhakarna PT1M40S (100 s) = 2,076 views, 58.2% average viewed, 58 s average view duration, 2 subs, 39 likes - the channel's best short ever.
      Ashwatthama PT54S = 1,289. Bhangarh PT1M1S = 875. Gandhari PT56S = 168. Older 3-a-day shorts: 24-751 views, 34-61% viewed.
      Benchmarks from research: a Short needs roughly 70%+ "chose to view" (viewed vs swiped away) to move to the next test pool; ~50% average-viewed is the starting point for 30-60 s Shorts; the viewer decides to stay or swipe in about 2 seconds.
      So the single biggest lever is average view DURATION, not shortness: 58 s of watch time from a 100 s short beats a fully-watched 52 s short. The 45-55 s rule (set 26 Nov) is therefore ON TEST, not locked:
      1. LENGTH TEST, 29 Nov - 1 Dec, CROSSOVER so lane and length never change together (otherwise the result means nothing).
         Lanes stay FIXED all three days: 16:30 = mythology, 20:00 = horror. The 29 Nov lane swap is CANCELLED - do not run it.
         Only the length alternates:
           29 Nov: 16:30 LONG (80-95 s) | 20:00 SHORT (50-55 s)
           30 Nov: 16:30 SHORT (50-55 s) | 20:00 LONG (80-95 s)
            1 Dec: 16:30 LONG (80-95 s) | 20:00 SHORT (50-55 s)
         Each lane therefore gets both lengths. Compare LONG vs SHORT *within* each lane on 24 h views and
         averageViewPercentage, not across lanes and not across slots. The 14:45 run on 2 Dec decides, writes it in
         logs/notes.md, and tells the user on Telegram. Change nothing else while this test runs.
         LONG shorts are 80-95 s, 22-26 lines, ~200-240 Hindi words - same crisp lines, MORE beats (one extra
         open loop and one extra escalation), never padding or repetition. The reveal still lands at ~65-70%.
      2. HOOK, every short, both lengths: the first spoken line is 5-10 Hindi words, the payoff visible in FRAME 1 (the scariest/most dramatic image, with a face or figure in it), and something must MOVE or CHANGE inside the first 2 s (a pattern interrupt: a fast push-in, a flash, a figure turning). No slow fade, no empty landscape, no music before the first word.
      3. HOOK TESTING: keep a running list in logs/notes.md of each short's opening line and its "viewed vs swiped away" and averageViewPercentage once the user sends the Studio screenshot. Three different hook shapes a week (flipped belief / forbidden thing / "X ne Y kyun kiya" stated as fact), never three of the same shape in a row.
      4. RELATED VIDEO on every upload: in YouTube Studio, Content -> the short -> Related video -> pick the best-performing short (currently Kumbhakarna, nv-MdlZE2Zc). This is a manual 10-second step for the user; put it in every Telegram upload message as a checklist line.
      5. PINNED COMMENT: the run posts the description's one-word question as the first comment and the user pins it. Links in Shorts comments are not clickable, so no links - just the question.
      6. SERIES NAMING so viewers recognise the channel: mythology shorts about a curse are the "Shraap" series, haunted/forbidden places are the "Jaana Mana Hai" series. Same first-word pattern in the title where it fits naturally; never force it.
      7. TOPIC RULE (unchanged but now the hard filter): a famous name everyone knows + a fact that is genuinely little known. Little-known figures died on this channel (Aruna 40, Matsya 19, Kaliya 89). Over-covered topics also die. Check the top 10 Hindi Shorts for the topic first.
      8. NEVER: buying views (bots have zero retention and actively damage the watch-time signal), re-uploading a short that flopped (make a new one instead), keyword stuffing, unrelated tags.
      9. Consistency stays 2 shorts a day. Do not pause the schedule to chase a single idea.

   k) LANE OVERRIDES: before choosing the lane for a slot, check logs/settings.json "lane_overrides" for today's date; if present it wins over lanes_from_2026_11_28. 29 Nov 2026 = SWAP TEST: 16:30 horror, 20:00 mythology.

1. Opening line (most important)
The first spoken sentence is a contradiction or surprising fact, stated as a fact, about a figure most Indians already know.
It must work in under 3 seconds: one or two short sentences, ideally 8 to 16 Hindi words.
Do not open with a question ("क्यों", "क्या आप जानते हैं"), scene-setting ("लंका का रणक्षेत्र…"), a shloka, a disclaimer, the channel name or music.
Put "कहा जाता है", source notes and any disclaimer after the hook, never before it.
Hook patterns that worked:
X never did Y. So who did? "14 साल के वनवास में लक्ष्मण एक बार भी नहीं सोए।"
X couldn't do A, yet did B. "श्री राम अपने पिता की चिता को अग्नि नहीं दे पाए। पर एक गिद्ध की चिता उन्होंने अपने हाथों से जलाई।"
Even X couldn't, because of Y. "मृत्यु भी राम तक नहीं पहुँच पा रही थी, क्योंकि उनके द्वार पर हनुमान खड़े थे।"
Two from one, opposite fates. "एक ही माँ के दो बेटे। एक बने विष्णु की शय्या, दूसरे शिव के गले का हार।"
What you believe is wrong. "सोने की लंका कभी रावण की थी ही नहीं।"
2. Title
The title is the same sentence as the first spoken line (or its first half if too long).
Hindi, under about 70 characters.
No "#shorts" and no "| English label" in the title.
On 1 Short in 3, use an English version of the same line as the title (a test). Record which Shorts used English titles.
3. Topic choice
Every Short needs a famous figure plus a fact almost nobody knows.
Lean on the Ramayana (Rama, Sita, Lakshmana, Hanuman, Ravana), then Shiva, Krishna, Vishnu's avatars and the big Mahabharata names (Karna, Bhishma, Arjuna, Draupadi).
Avoid little-known figures as the lead unless the hook names a famous one too.
Every Short must stand alone. No "Episode 1, 2, 3" Shorts.
Festival tie-ins are good when a festival is near (check the date on Drik Panchang).
Don't repeat stories Maya Effects has already posted: Lakshmana's sleep/Urmila, Hanuman at Rama's door/the ring, Sheshnag and Vasuki, Rahu and Ketu, Gajendra, Luv-Kush and Rama's bow, Valmiki's first verse, the Pinaka bow and Sita, Kubera's golden Lanka, Makardhwaj, Ravana as priest at Rameshwaram, Narakasura, Dashavatar as evolution, the Yama lamp on Dhanteras, Chhinnamasta, Garuda and Kakbhushundi, Jatayu, the golden egg, Indra and the ants, the Sati/Daksha story, Gandhari's curse, Rudra refusing to create death, Rama's journey map, Ganga drowning her sons, the Param Vir Chakra's vajra, Ravana's last words to Lakshmana, the giant whose spike made Hanuman bleed.
Stories already used by Untold Stories: Dev Deepawali/Tripura, Aruna, Vishnu's eye, Govardhan's curse, Shiva's trident from the Sun, Matsya, Hanuman's name, Ravana's name, Nandi, Kartikeya's six faces, Barbarik/Khatu Shyam, Krishna and Sudama, Kaliya. Week 1 (25 Nov to 1 Dec): Ahalya, Narasimha, Lakshman Rekha, Karna's armour, Shabari, Savitri, Ram Setu/Nala.
Unused ideas to draw on next: Bhishma choosing his death day, Abhimanyu and the chakravyuha, Arjuna as Brihannala, Markandeya, Neelkanth (Shiva holding the poison in his throat), Ganesha writing the Mahabharata with a broken tusk, Vamana and Bali, Hanuman burning Lanka.
3b. CHANNEL SCOPE WIDENED (user, 26 Nov 2026 12:14: "facts jo logo ko pasand aaye, horror, scary, not only mythological, kings bhi... jo video achhe se run kare vo bana do")
Untold Stories now has THREE lanes. Pick by data, not habit. Every lane keeps: scary/suspense style (3a), length per 0l, hook = title, one famous name or place in the hook, reveal in the last 10-15 s, Pattachitra-inspired look.
Data that set this (YouTube search, India, Hindi Shorts, 20 Oct to 26 Nov 2026): kings with a pride/insult/twist moment won big ("महाराजा जय सिंह vs अंग्रेज़" 692k, "जसवंत सिंह की रानी ने पत्तल में भोजन क्यों करवाया" 527k, "भारत के 5 सबसे ताकतवर राजा" 109k); horror stories and horror facts next ("गायब बस का रहस्य" 196k, "डरावनी Movies के डरावने सच" 115k); haunted-place videos that only list facts did weakly (18k). Mythology: our Kumbhakarna was our best start.
- LANE A, RAJA KE ANKAHE KISSE (Indian kings, queens, palaces, treasures): a pride moment, a strange royal habit, a curse on a treasure, a king who humbled the British, a queen's wisdom. Hook example: "एक महाराजा ने अंग्रेज़ों से हाथ मिलाया, पर दस्ताने पहनकर।" Ideas (verify each): Patiala Necklace (Cartier 1928, 2,930 diamonds, vanished 1948, pieces found in London 1998); the Nizam who used the 185-carat Jacob Diamond as a paperweight; Junagadh's Nawab Mahabat Khan III and the royal dog wedding with a state holiday; the Kohinoor "only God or a woman may wear it" curse (label legend); Tipu Sultan's mechanical tiger eating a British soldier (V&A museum); Jam Saheb Digvijaysinhji sheltering ~1,000 Polish orphans in WWII; Raja Ranjit Singh and the Kohinoor; Kapurthala's French palace; Alwar's Jai Singh and the Rolls-Royce garbage story (unverified, label "कहा जाता है"). Hindu/Rajput/Maratha/Sikh/Mughal/Nawab all fair; no community hatred, no "X vs Y religion" angle.
- LANE B, BHARAT KE KHAUFNAK RAHASYA (real places and mysteries, told as a story, not a list): Bhangarh fort (the ASI board really forbids entry after sunset; the tantrik curse is legend); Kuldhara, the village emptied in one night (legend + what historians say); Shaniwar Wada, Narayanrao Peshwa killed in 1773 and the voice "काका, मला वाचवा" (history + belief); Roopkund, the lake of ~500 skeletons (2019 DNA study: different eras; hail theory); Begunkodor station shut for 42 years after a "ghost" report; Jatinga, where birds fall from the sky at night; Lepakshi's hanging pillar; Dumas beach. Facts first, legend labelled, never claim "सच्ची घटना" for a legend, never a private person's tragedy.
- LANE C, MYTHOLOGY (as before, 3 and 3a).
Rotation until analytics decide: 16:00/16:30 slot = Lane A, 20:00 slot = Lane B, and Lane C at least 3 times a week in either slot. After 7 days, the 14:45 analytics step reweights: the lane with the best average views per short gets more slots (log the decision in logs/notes.md).
Facts rule is unchanged and stricter here: history needs a citable source (a book, museum, ASI/government page, a major newspaper); anything not provable is "कहा जाता है". Description "Sources:" lists them. Tags/hashtags per lane: A #indianhistory #raja #maharaja #historyfacts #shorts; B #rahasya #horrorfacts #hauntedplaces #india #shorts; C as before.

3a. Story style: dark, scary, suspense to the end (user, 25 Nov 2026: "stories are getting boring")
Default for every Short from now on. No more calm "why does X have Y" trivia.
The hook is SCARY: an eerie fact stated as a fact (a curse that still walks, a voice at night, a body that would not die, death waiting at a door, a cremation ground). It still names a famous figure.
Hold back the answer. Keep the viewer asking "phir kya hua? / ye kaun hai? / kyon?" the whole way. Do not explain the mystery early.
Build tension in 2-3 steps: each step makes it worse (a sign, then a second sign, then the thing itself appears).
The conclusion comes only in the last 10-15 seconds: the reveal that explains the hook, then one closing line that leaves a chill ("और कहते हैं, वो आज भी…").
Tone: horror atmosphere, not gore. Darkness, silence, footsteps, whispers, shadows, eyes in the dark. Violence stays off-screen or as silhouettes (family audience).
Still real mythology only: Mahabharata, Ramayana, Puranas, Upanishads, Vetala Panchavimshati, or clearly labelled folk belief ("कहा जाता है"). No invented ghosts or fake "true events".
Story ideas that fit (not used yet): Ashwatthama, cursed to wander with a wound that never heals (Mahabharata, Sauptika Parva); Parikshit sealed in a tower and the snake hidden in a fruit (Bhagavata 1.18-19 / 12.6); Jarasandha, born in two halves and joined by a demoness (Sabha Parva); Raktabija, every drop of blood becomes a new demon (Devi Mahatmya); Bhairava and Brahma's skull that would not leave his hand (Shiva Purana); Nachiketa waiting three nights at Yama's door (Katha Upanishad); Vikram and Betaal on the cremation-ground tree (Vetala Panchavimshati); Shiva as Bhootnath with the ghosts of the shamshan; Kumbhakarna woken by force (already used, don't repeat); Ravana's Ahiravan taking Rama and Lakshmana to Patal (folk Ramayana, label it); Andhaka, Shiva's blind son (Shiva Purana).
4. Script structure and length
**45 to 55 seconds (user, 25 Nov 2026 23:00: "short crispy honi chahiye, hooks strong, end tak audience rakhe"), about 120-135 Hindi words in 14-17 lines.** Crisp: every line 5-10 words, no setup sentences, no repetition; cut any line that adds no new fact or tension. (This replaces 85-100 s.)
Beats:
Hook (0 to 3 s): the contradiction, told as something scary (section 3a).
Second line (3 to 8 s): raises the stakes or reveals the "who/why" question.
Setup: who, where, what was at stake.
Turn: the event.
Twist: the part most people don't know. Keep the full answer for the last 10-15 seconds (the conclusion).
Closing line that flips the hook back on the viewer. Example: "सबको याद है वो भाई जो कभी नहीं सोया। पर उस पत्नी को कौन याद करता है जो उसके लिए सोती रही?"
Call to action: "ऐसी ही अनकही कहानियों के लिए फॉलो करें Untold Stories।"
Short, plain Hindi sentences. Numbers in Hindi words.
Facts: use the main text (Valmiki, Mahabharata, Puranas, Ramcharitmanas) and name it. If a detail comes from a later retelling or folk tradition, say so after the hook ("कहा जाता है", "तुलसीदास लिखते हैं"). Don't invent dialogue, numbers or scripture.
Family audience: keep violence as silhouettes and sensitive episodes to one line.
5. Sound
The voice starts at 0.0 to 0.3 seconds. No music, sting or sound effect before the first word.
Voice first: music stays well under the voice for the whole Short (a good guide is at least 15 dB below the voice), and the overall loudness is about −14 LUFS.
6. Visuals and on-screen text
Frame 1 shows the contradiction (the mountain shrinking, the stone statue crumbling, the god with no legs), not a calm establishing shot.
Pick one signature art style and use it on every Short. Don't rotate styles. Don't copy Maya Effects' leather-puppet (Tholu Bommalata) look. Choose a different Indian art form, such as Pattachitra, Madhubani, Kalighat, Phad or Kerala mural.
One text layer at a time: the Hinglish caption only. No top title banner plus caption box plus logo badge stacked together.
Each caption is one short phrase, placed in an empty part of the frame.
Keep the existing end card.
7. Description
Use this template:

<the hook line in Hindi>
<the same line in English>

<one or two lines saying what happens, without giving away the twist>
<a question for comments, e.g. "क्या आपको ये पहले से पता था? 👇">

Sources:
- <text, book/kanda/parva, chapter or sarga>
- <note any later retelling or folk tradition used>

#<Figure> #<Epic> #IndianMythology #shorts
Use 3 to 5 hashtags, not 8 or more.

8. Posting schedule
1 Short a day at 4:15 PM IST, every day, scheduled in YouTube Studio (Visibility → Schedule, time zone GMT+5:30).
A second Short on the same day only if it is just as strong, at 7:30 PM IST. Never 3 a day.
9. Long videos (start in week 3)
Once a week, make one 6 to 10 minute video that joins 4 to 6 related Shorts around one figure (for example "Krishna's 5 untold stories").
Post a teaser Short the same day that holds back the ending and says the full story is in the long video.
In YouTube Studio, set the "Related video" on each of those Shorts to the long video.
Make playlists by figure: Krishna, Shiva, Hanuman, Ramayana, Mahabharata.
10. Other
Cross-post the same Shorts to Instagram Reels.
If YouTube Studio offers auto-dubbing on the channel, turn it on (a bonus, not a priority). Keep Hindi as the narration language.
Before/after examples (the first 13 Shorts, rewritten)
Old title (views by 25 Nov)	New first line = title
गोवर्धन पर्वत को श्राप किसने दिया? (747)	गोवर्धन पर्वत हर दिन तिल भर छोटा हो रहा है। किसी भूकंप से नहीं, एक ऋषि के श्राप से।
शिव का त्रिशूल सूर्य के टुकड़े से क्यों बना? (366)	शिव का त्रिशूल सूरज के एक टुकड़े से बना है। और वो टुकड़ा कटा था एक पत्नी के लिए।
लोग नंदी के कान में क्या कहते हैं? (217)	हर शिव मंदिर में लोग अपनी मन्नत सीधे महादेव से नहीं, नंदी के कान में कहते हैं।
एक बाण, तीन शहर (175)	आसमान में तीन शहर उड़ते थे, और उन्हें सिर्फ़ एक ही बाण गिरा सकता था।
रावण का नाम 'रावण' किसने रखा? (104)	रावण का नाम रावण था ही नहीं। ये नाम उसे शिव ने दिया, उसकी चीख़ सुनकर।
हनुमान जी अपनी शक्ति क्यों भूल गए? (67)	जिसने एक छलांग में समुद्र पार किया, उसे अपनी ही ताकत याद नहीं थी।
सूर्य के सारथी के पैर क्यों नहीं हैं? (40)	सूरज के रथ को चलाने वाले देवता के पैर ही नहीं हैं।
विष्णु ने अपनी आँख क्यों चढ़ा दी? (32)	विष्णु ने शिव को अपनी आँख चढ़ा दी, और बदले में मिला सुदर्शन चक्र।
महादेव के बेटे के छह मुख क्यों हैं? (30)	शिव के बेटे को छह माँओं ने पाला, और माँ पार्वती के एक आलिंगन ने उसे छह मुख दे दिए।
एक छोटी मछली ने पूरी दुनिया कैसे बचाई? (19)	एक राजा ने एक नन्ही मछली की जान बचाई। फिर उसी मछली ने पूरी दुनिया बचाई।
खाटू श्याम को 'हारे का सहारा' क्यों कहते हैं? (15)	महाभारत अठारह दिन चली। बर्बरीक उसे तीन बाणों में ख़त्म कर सकता था।
कालिया नाग यमुना में ही क्यों छिपा था? (9)	गरुड़ तीनों लोकों में कहीं भी जा सकते थे। बस यमुना के एक कुंड को छोड़कर।
रुक्मिणी ने कृष्ण का हाथ क्यों पकड़ा? (5)	एक मुट्ठी चिवड़ा खाकर कृष्ण ने गरीब सुदामा को सब कुछ दे दिया। दूसरी मुट्ठी पर रुक्मिणी ने उनका हाथ पकड़ लिया।
Ready-to-paste block for the script-writing prompt
You write Hindi narration for a YouTube Short on the channel "Untold Stories" (Indian mythology, family audience).
Rules:
1. HOOK: The first sentence states a SCARY, eerie contradiction or surprising fact about a famous figure, as a fact, in 8-16 Hindi words. Never open with a question, "क्या आप जानते हैं", scene-setting, a shloka, a disclaimer or the channel name.
2. TITLE: The title is the same sentence as the hook, in Hindi, under 70 characters, with no hashtags and no "| English" suffix. Also give an English version of the same line.
3. TOPIC: by lane (section 3b): A = a famous Indian king/queen/palace/treasure; B = a famous real haunted place or mystery of India; C = a famous mythology figure. Always plus a fact few people know. The Short must stand alone (no episodes).
4. LENGTH: 120-135 Hindi words (45-55 seconds), 14-17 short crisp lines. Story style: dark suspense/horror atmosphere (no gore); build tension in 2-3 steps and hold the answer back. Structure: scary hook, stakes line, setup, rising dread, twist, the conclusion/reveal in the last 10-15 s, a closing line that leaves a chill, then "ऐसी ही अनकही कहानियों के लिए फॉलो करें Untold Stories।"
5. FACTS: Use only well-established accounts and name the text. Mark later retellings or folk details with "कहा जाता है" or name the source (e.g. "तुलसीदास लिखते हैं"), always after the hook. No invented dialogue, numbers or scripture. Numbers in Hindi words.
6. VISUALS: For each line give a scene description. Scene 1 must show the contradiction itself. One short on-screen phrase per scene.
7. DESCRIPTION: hook in Hindi; hook in English; 1-2 lines without the twist; a question for comments ending in 👇; "Sources:" with exact text and chapter; 3-5 hashtags ending with #shorts.
Before answering, check: Is line 1 a scary statement, not a question? Is the answer held back until the last 10-15 s? Does the title match line 1? Is the figure famous? Is it 160-170 words? Is every folk detail labelled?
Self-check before publishing each Short
 First spoken line is a scary contradiction stated as a fact, under 3 seconds
 Suspense held to the end; the conclusion/reveal is in the last 10-15 seconds
 Title = first line; no #shorts or "| English" in the title
 Famous figure; not a repeat of a story listed above
 45 to 55 seconds, crisp lines
 Voice starts at 0.0 to 0.3 s; no music before the first word; music well under the voice
 Frame 1 shows the contradiction; one text layer at a time; the signature art style
 Description follows the template, with sources and a comment question
 Scheduled for 4:15 PM IST, one per day
## 0o. Hook rule from Maya Effects study (1 Dec 2026)
Maya Effects (@maya_effects.official) went from 5 slow long videos to 312K subs / 27.7M views in ~5 weeks after starting 1 short/day on 25 Oct 2026.
Their hits (2-4M each) are 1:20-3:00 long, so length is NOT the limit. Every hit = famous character + a contradiction the viewer half-knows:
"For fourteen years, Lakshmana never slept. So who carried his sleep?" / "Hanuman was a lifelong celibate. And yet, he had a son." / "Even death could not reach Rama, because Hanuman stood at his door."
Our own data agrees: Kumbhakarna (100 s, paradox) = 65.6% stayed, 2,178 views; Roopkund (85 s, unknown name, calm first frame) = 40.9% stayed, 19 views.
RULE: line 1 = famous name + contradiction, said within 1.5 s; frame 1 shows that character big; target Stayed-to-watch >= 60%.
Also copy: recurring series (Episode 01, 02...) and community-tab polls after each story. Never copy their scripts, art or titles.

## 0p. STOP own-API scheduling (3 Dec 2026 finding)

Every short that our own unaudited OAuth project touched (videos.update with publishAt) got near-zero views:

| Short | Views |
|---|---|
| Ram-Lakshman | 38 |
| Shaniwar | 137 |
| Karna | 24 |
| Jatinga | 4 |
| Ravana EP1 | 1 |
| Talakadu EP1 | 41 |
| Hanuman-croc | 2 |

Shorts the user uploaded himself from the YouTube app did much better:

| Short | Views |
|---|---|
| Hanuman | 1,321 |
| Narasimha | 421 in ~1.5 h |
| Roopkund | 32 (weak content) |

Not proven, but the pattern is strong. Until a test says otherwise:
- Do NOT call videos.update / videos.insert from our own API project.
- Deliver the file + title + description + thumbnail via Telegram.
- The user uploads and schedules from the YouTube app or Studio.

## 0q. Break the "1K wall" (2026-12-06)
Data: Hanuman 1,327 · Narasimha 1,227 · Barbarik 1,335 · Razai 1,155 — all freeze at ~1.2-1.3K, avg view % only 47-58%, likes 11-40, comments ~1, shares ~0.
Reference the user sent: Abhishek Side "Why are your YouTube Shorts views stuck at 1K?" (1.2M views) — YouTube judges a few signals in the first 24 h. Our build rules from now on:
1. HOOK FRAME 0: no fade-in; frame 0 already shows the subject + a question/claim on screen; first strong beat (slam/X) by 0.3 s. Set `"loop": true` in script.json (main.js then skips both fades).
2. 25-35 s, not 50 s: aim for 80-100%+ average view; cut background lines.
3. SEAMLESS LOOP: last line ends mid-thought ("…और याद रखना,") and the last shot reuses the hook composition, so the replay reads as one sentence.
4. Binary comment question in the script ("पूरी या आधी?") + user pins the same question as first comment, replies to every comment in hour 1, shares to 2-3 groups. Never delete/re-upload.
First test: examples/parikrama (25.3 s loop).

## 0r. "doc" style (2026-12-09, from Deva Loka analysis: 1M-view Hindi mythology shorts in flat 2D)
- Title = a question that challenges a common belief ("क्या … सच में …?"). Hook = calm question, no "!!!", no slam, no big title text.
- Script: belief ("ज़्यादातर लोग मानते हैं") → "लेकिन गहराई से समझें" → scripture citation → 1-2 interpretations (मान्यता) → open question, "आप क्या मानते हो?". 40-60 s, speed 1.0, gap 0.18.
- Visuals: one character centred, moon/halo/diya light, deep indigo + gold, mist; slow push-in, 0.6 s crossfades only. Name pill at top.
- Captions: small serif small-caps (Caladea), mid-screen y≈1060, one gold word. script.json "style": "doc" switches camera/transitions/captions (ravan10 engine).
- Thumbnail: the plain hook frame with its small caption — no big text.
- Base project for doc shorts: /root/work/ravan10 (render >25 min: split render with capture start/end if needed).
- v2 (user feedback 12-09: "movement nahi hai, kuch clear nahi"): ONE SHOT PER CAPTION CHUNK (1-2 s), not per line — ~25+ shots in 45 s, placed with absolute word times via add({id, at, ...}).
  Mix shot types: extreme close-up face (ravana h≈5400 so the face fills the frame), heads/elements appearing one by one, wide pans (translate by lt), blurred foreground crowd/leaves sliding past (ctx.filter blur), objects (books, scrolls, pearls), gold Devanagari words that split/combine on a dark mandala.
  Every shot must show exactly the word being spoken. Caption chunks = word-for-word transliteration of the Hindi (same word count) so timing lines up.
  Render with tools/batch/render2.sh (two halves in parallel, ~10 min for 46 s).
