# Retention + thumbnail R&D — 2026-12-11

The user asked for better hooks and thumbnails, with 80–90 % retention as the goal. Data comes from the channel's own YouTube Analytics (read-only OAuth, lagging to about 8 Dec) and from public search and listing data for related Hindi mythology and bhakti Shorts channels.

## Our channel (46 public videos, ~26k views, 28 subs)
- **Best average view % (APV):** Kumbhakarna 78 % (100 s), Krishna curse 78 % (56 s), Shivling parikrama 74 % (26 s), Shani oil 70 % (27 s), Pillar 67 % (25 s), 3 arrows 66 % (51 s).
- **Worst APV:** horror places (Kuldhara 40 %, Roopkund 37 %) and niche, minor characters (36–45 %).
- **Swipe-away:** engaged views ÷ views ≈ 0.40–0.58, so about half of the people shown a Short swipe it away in the first second or two. **The first frame and the first line are the biggest problem.**
- **Retention curves:** the big drop comes between 10 % and 50 % of runtime, during the setup or background part. The story-with-a-twist Shorts (Kumbhakarna) hold about 0.9 relative retention at the midpoint; most others hold 0.16–0.40.
- **Most views so far:** Draupadi 2.9k, Ravan 10 heads 1.6k, Dwarka 1.4k in half a day, Shakuni 1.3k, Ram Setu 1.25k.

## Related channels: outliers measured against each channel's own median
1. **Emotional bhakti or devotee stories** (a poor bhakt or child, and God shows up, "फिर जो हुआ"): 50x to 3000x the channel median.
2. **A famous figure in fear or conflict** ("रावण किससे कांपता था", "रावण vs हनुमान").
3. **Numbered lists** (8 चिरंजीवी, 7 अस्त्र).
4. **Mysteries of famous places** (Kedarnath, Dwarka).
5. **The "why" behind an everyday ritual** (एकादशी पर चावल: 2.6M).

The Dec 3 research found the same pattern: rituals and festivals that viewers are doing right now win most often.

**What the outlier thumbnails share:** one huge emotional close-up (tears, wide eyes) in warm golden light, 2–3 heavy-outlined Hindi words, and one relatable everyday object (रोटी, थाली, लोटा, सिंदूर, a mother, a child).

## What Batch 7 changes
- **Topics:** every Short is either a ritual "why" the viewer does at home (जल, भोग, सिंदूर, तुलसी), timely (खरमास 16 Dec, अन्नपूर्णा जयंती 23 Dec, गीता जयंती 20 Dec), or a devotee story with a twist (नामदेव, धन्ना, तुलसीदास, नरसी).
- **Hook formula:** the first line addresses the viewer (आप / आपकी माँ / आपके आँगन) or states a shocking fact, and ends on a twist noun such as "…एक ज़हर है" or "…जो था ही नहीं". Then a 1-word "क्यों?" beat opens the loop.
- **Pace:** speed 1.1 with 0.08 s gaps, giving 30–35 s Shorts. Dialogue lines use a separate voice. Each Short ends on a comment question that loops back to the hook ("आपके घर में…?").
- **Thumbnail = first frame:** shot A at t=0 is the thumbnail composition. It has a big emotional close-up plus the relatable object, with `thumbText()` (Martel 700, yellow with a dark stroke, then a white line with a red stroke) at y≈250–520. The text fades by 1.65 s. Because the frame that YouTube shows in the feed is the same frame the video opens on, the curiosity carries into the first second. The thumbnail JPG is captured clean (`QS='&nocap=1'`, t=0.6).
- **Thumbnail rules:** no more than 3 words per line, different words from the title, and a name, number or date wherever possible.

## Honest expectation
An APV of 80–90 % cannot be promised. Our best so far is 78 %. Short (30–35 s) Shorts with a loop ending give the best chance of getting there. Watch swipe-away (engaged views ÷ views) first: if it rises above 0.6, the new first frames are working.
