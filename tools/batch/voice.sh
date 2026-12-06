#!/bin/bash
cd /root/work/$1 && python3 tools/voice_eleven.py . 2>&1 | grep -E "^ *[0-9]+ |narration" && ~/.faceless-shorts/venv/bin/python tools/words.py . 2>&1 | tail -1
