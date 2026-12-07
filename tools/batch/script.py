# usage: script.py <proj> <json spec: {title,cast,sources,lines:[[text,caps,sp?]...]}>
import sys,json
proj=sys.argv[1]; sp=json.load(open(sys.argv[2]))
p=f'/root/work/{proj}/script.json'; d=json.load(open(p))
d.update(title=sp['title'],cast=sp['cast'],sources=sp['sources'],loop=True,outro=0.15)
d['lines']=[{'text':l[0],'caps':l[1],'sp':(l[2] if len(l)>2 else 'N'),'speed':1.15,'gap':0.03} for l in sp['lines']]
json.dump(d,open(p,'w'),ensure_ascii=False,indent=1)
