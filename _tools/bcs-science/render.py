import json,subprocess,os,sys,glob
from PIL import Image
D=json.load(open('_tools/bcs-science/decks.json')); A='work/all/'; O='work/slides/'
for d in D:
    out=O+d[0]; os.makedirs(out,exist_ok=True)
    tmp='/tmp/r_'+d[0]; os.makedirs(tmp,exist_ok=True)
    subprocess.run(['pdftoppm','-scale-to-x','1280','-scale-to-y','-1','-jpeg','-jpegopt','quality=95',A+d[3],tmp+'/p'],check=True)
    fs=sorted(glob.glob(tmp+'/p-*.jpg'))
    for i,f in enumerate(fs,1):
        im=Image.open(f).convert('RGB')
        im.save(f'{out}/{i:03d}.webp','WEBP',quality=72,method=4)
        t=im.copy(); t.thumbnail((320,320)); t.save(f'{out}/t{i:03d}.webp','WEBP',quality=60)
    print(d[0],len(fs),flush=True)
