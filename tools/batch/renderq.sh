#!/bin/bash
# render queued projects one at a time; queue file lists names, done names go to q.done
touch /tmp/b7/queue /tmp/b7/q.done
while true; do
  while pgrep -f "render2.sh" >/dev/null; do sleep 5; done
  N=$(grep -vxF -f /tmp/b7/q.done /tmp/b7/queue | head -1)
  [ -z "$N" ] && { sleep 10; [ -f /tmp/b7/q.stop ] && exit 0; continue; }
  echo "$N" >> /tmp/b7/q.done
  bash /root/work/bin/render2.sh $N > /tmp/b7/r_$N.log 2>&1
  echo "$(date +%T) done $N $(ls /root/work/$N/renders/*-yt.mp4 2>/dev/null)"
done
