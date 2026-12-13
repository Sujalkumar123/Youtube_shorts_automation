import re,subprocess,sys
p,src,dst=sys.argv[1:4]
out=subprocess.run(['python3','/root/work/bin/chunks.py',p],capture_output=True,text=True).stdout
ts={}
cnt={}
for m in re.finditer(r'(\d+\.\d+) (\d+) ',out):
    t,l=float(m.group(1)),int(m.group(2)); c=cnt.get(l,0); ts[(l,c)]=t; cnt[l]=c+1
s=open(src).read()
def rep(m):
    l,c=int(m.group(1)),int(m.group(2)); k=(l,c)
    if k not in ts:
        c2=max(cc for (ll,cc) in ts if ll==l); k=(l,min(c,c2)); print('WARN',m.group(0),'->',k)
    return '%.2f'%ts[k]
s=re.sub(r'T\((\d+),\s*(\d+)\)',rep,s)
open(dst,'w').write(s); print('lines',len(cnt),'chunks',cnt)
