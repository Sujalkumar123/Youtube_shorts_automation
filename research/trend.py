from ytq import g
import json,re,urllib.parse
qs=['रहस्य','mahabharat facts','ramayan facts','shiv ji katha','hanuman ji','itihas facts hindi','mystery hindi','real story hindi','indian army story','unknown facts hindi','krishna katha','raja maharaja history','bhoot kahani','temple mystery india','akbar birbal','purana katha']
seen={};out=[]
for q in qs:
  try:
    r=g('search?part=snippet&type=video&maxResults=25&order=viewCount&regionCode=IN&relevanceLanguage=hi&videoDuration=short&publishedAfter=2026-11-20T00:00:00Z&q='+urllib.parse.quote(q))
  except Exception as e: print('err',q,e); continue
  ids=[i['id']['videoId'] for i in r.get('items',[]) if i['id']['videoId'] not in seen]
  if not ids: continue
  vs=g('videos?part=snippet,statistics,contentDetails&id='+','.join(ids))['items']
  for v in vs:
    seen[v['id']]=1
    out.append(dict(q=q,id=v['id'],views=int(v['statistics'].get('viewCount',0)),likes=int(v['statistics'].get('likeCount',0)),ch=v['snippet']['channelTitle'],title=v['snippet']['title'],pub=v['snippet']['publishedAt'][:10],dur=v['contentDetails']['duration']))
json.dump(out,open('trend_dec7.json','w'),ensure_ascii=False)
out.sort(key=lambda x:-x['views'])
for x in out[:70]: print(f"{x['views']:>9} {x['pub']} {x['dur']:>8} {x['ch'][:18]:18} | {x['title'][:85]}")
