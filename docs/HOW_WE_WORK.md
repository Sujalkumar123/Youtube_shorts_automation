# Untold Stories: how we make the videos

Repo: https://github.com/Sujalkumar123/youtube_shorts_automation (public; it contains no secrets)

## 1. All data and files (GitHub links)

| What | Link |
|---|---|
| Whole repo | https://github.com/Sujalkumar123/youtube_shorts_automation |
| Sign-off report (start a new chat here) | https://github.com/Sujalkumar123/youtube_shorts_automation/blob/main/docs/HANDOFF_2026-12-01.md |
| Channel rules (title length, hook, lanes) | https://github.com/Sujalkumar123/youtube_shorts_automation/blob/main/docs/RULES.md |
| Step-by-step process (runbook) | https://github.com/Sujalkumar123/youtube_shorts_automation/blob/main/RUNBOOK.md |
| YouTube API setup | https://github.com/Sujalkumar123/youtube_shorts_automation/blob/main/docs/youtube-api-setup.md |
| Video engine (code) | https://github.com/Sujalkumar123/youtube_shorts_automation/tree/main/engine |
| Every short we made (script + scenes) | https://github.com/Sujalkumar123/youtube_shorts_automation/tree/main/examples |
| Long video, Karma Bai (16:9 engine) | https://github.com/Sujalkumar123/youtube_shorts_automation/tree/main/examples/karmabai-long |
| Schedule, slots and settings | https://github.com/Sujalkumar123/youtube_shorts_automation/blob/main/logs/settings.json |
| Topics used (no repeats) | https://github.com/Sujalkumar123/youtube_shorts_automation/blob/main/logs/topics.json |
| Daily notes (what we did and learned) | https://github.com/Sujalkumar123/youtube_shorts_automation/blob/main/logs/notes.md |
| Analytics and competitor data | https://github.com/Sujalkumar123/youtube_shorts_automation/tree/main/logs |
| Finished videos and thumbnails (media branch) | https://github.com/Sujalkumar123/youtube_shorts_automation/tree/media/media |
| Jungle Ki Kahani (2nd channel) | https://github.com/Sujalkumar123/youtube_shorts_automation/tree/main/jungle |

Secrets (ElevenLabs key, YouTube client ID/secret/refresh token) are NOT in the repo. They live only in `~/.untold/secrets.json`, and a new chat must be given them again.

## 2. What we do (strategy)
- **2 shorts every day**:

  | Time (IST) | Series | Content |
  |---|---|---|
  | 4:30 PM | "अनकहा रामायण" | Mythology |
  | 8:00 PM | "श्रापित जगहें" | Horror / mystery |

- **Formula**:
  - a very famous name plus an unexpected fact;
  - line 1 is the hook, and frame 1 shows the character big;
  - the name is revealed around 70% of the way in;
  - the short ends on a question.
- **Target metric**: "Stayed to watch" at 60% or more. Below that, YouTube stops showing the video.
- **Long videos**: 16:9, 8+ minutes (so mid-roll ads can run), devotional katha format such as Karma Bai.
- **Goal**: 1,000 subs + 10M Shorts views (90 days) for monetization. The first step is 500 subs + 3M views.

## 3. How we do it (pipeline)

1. **Topic research**: YouTube Data API plus web search. Check which titles and hooks work, then avoid topics already in `topics.json`.
2. **Script**: written in Hindi, one line = one scene, 40-100 s. Legends are marked "कहा जाता है". Sources go in `script.json`.
3. **Voice**: ElevenLabs (`engine/tools/voice_eleven.py`).
   - Shorts: Sahir.
   - Long video: Raghav narrator plus a separate voice per character (`cast` + `sp`).
4. **Word timing**: Whisper (`words.py`), so scenes and captions land on the right word.
5. **Animation**: coded in JavaScript, Pattachitra style (`src/shots.js`, `src/cast.js`). No AI images. Characters (Ram, Ravana, Krishna, Hanuman, Jagannath and others) are drawn with canvas code.
6. **Render**: headless Chrome → frames → MP4 (`capture.mjs`). Music and sound effects (`mix.py`). Encode with ffmpeg. Then `quality_gate.py` checks length, size and loudness.
7. **QA**: contact sheet plus key frames, checked by eye. Fixes are re-rendered.
8. **Thumbnail**: a caption-free frame plus a series badge plus at most 3 big words (`thumb2.template.html`).
9. **Upload**: files go on the GitHub `media` branch, then Zapier YouTube uploads them as private.
10. **Schedule**: our own YouTube OAuth sets `publishAt` (16:30 = 11:00Z, 20:00 = 14:30Z), then the setting is checked again.
11. **Notification**: a Telegram message via Zapier with the title, link and checklist.
12. **Log**: update `settings.json`, `topics.json` and `notes.md`, then git push.

**After each upload, the user does three things**: set Related video → Kumbhakarna, pin a comment, and add the short to its playlist (plus a community poll).

## 4. Skills (tools Claude uses)
| Skill | What it does | How we use it |
|---|---|---|
| **faceless-shorts** | Engine to make faceless shorts in code | Our whole engine started from this (voice, timing, capture, mix) |
| **yt-package** | Title and thumbnail linting (truncation, no repeated words, max 3 words) | Thumbnail rule: the thumbnail does not repeat the title |
| **yt-viral** | Rank niche videos against each channel's own median | Maya Effects and long-video competitor research |
| **yt-retention** | Read a retention or "stayed to watch" screenshot and give one fix | Roopkund vs Kumbhakarna analysis |
| **yt-script** | 5 hooks scored, best 2 kept, full script | Hook writing for shorts and the long video |
| **yt-seo** | Description, tags, query test | Long video description and tags |
| **yt-chapters** | Chapters per YouTube rules | Long video chapters (0:00, 0:40 …) |
| **yt-audit** | Full channel audit, one fix first | Weekly check |
| **yt-plan** | Week/month upload plan | Series planning |
| **yt-comment** | Comment replies and which one to pin | Pinned comments |
| **yt-shorts / yt-edit** | Cut shorts out of a long video / edit list | For later: clip shorts from long videos |

The 11 yt-* skills come from github.com/Jakeschincariol/youtube-agent-skill (MIT license).

## 5. What has worked so far

| Short | Views | Note |
|---|---|---|
| Kumbhakarna | 2,178 | 65.6% stayed |
| Kuldhara | 1,243 | |
| Hanuman | 1,131 | |
| Bhangarh | 1,016 | |
| Roopkund | 20 | 40.9% stayed, flop |

Lesson: the hook decides everything, not the length.
