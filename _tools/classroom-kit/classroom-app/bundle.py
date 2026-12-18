import os,gzip,base64,json,time,sys
REPO=sys.argv[1] if len(sys.argv)>1 else '.'
skip=('./.git','./_tools','./class-hub','./food-fight','./squeaky-cheeks-class-cup','./kits/img','./fonts')
files={}
os.chdir(REPO)
for root,ds,fs in os.walk('.'):
    if root.startswith(skip): continue
    for f in sorted(fs):
        if not f.endswith(('.html','.js','.css')): continue
        p=os.path.join(root,f)[2:]
        files[p]=base64.b64encode(gzip.compress(open(p,'rb').read(),9,mtime=0)).decode()
out={'version':time.strftime('%Y-%m-%d %H:%M'),'count':len(files),'files':dict(sorted(files.items()))}
os.makedirs('_tools/classroom-kit/classroom-app',exist_ok=True)
json.dump(out,open('_tools/classroom-kit/classroom-app/site-files.json','w'),separators=(',',':'))
print(len(files),'files',os.path.getsize('_tools/classroom-kit/classroom-app/site-files.json'))
