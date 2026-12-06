#!/bin/bash
N=$1; cp /root/work/$N/renders/$N-yt.mp4 /root/work/$N/renders/$N-thumb.jpg /tmp/mediaclone/media/ && cd /tmp/mediaclone
git add media/$N-* && git commit -qm "$N short

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01WQmmTwiZS66HMMi3dnNPUt" 2>/dev/null
for i in 1 2 3 4; do git pull -q --rebase origin media >/dev/null 2>&1; git push -q origin media >/dev/null 2>&1 && break; sleep 3; done
H=$(git rev-parse --short HEAD); git status -sb | head -1; sleep 10
for f in $N-yt.mp4 $N-thumb.jpg; do echo "$(curl -sSI https://raw.githubusercontent.com/Sujalkumar123/Youtube_shorts_automation/$H/media/$f | grep -E '^HTTP/2' | tr -d '\r') https://raw.githubusercontent.com/Sujalkumar123/Youtube_shorts_automation/$H/media/$f"; done
