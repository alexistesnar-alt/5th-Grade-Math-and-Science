"""Packs the website for the Classroom App. Run from the repo root:  python3 _tools/classroom-kit/classroom-app/bundle.py .
Writes site-files.json (pages + app-units.json for the dashboard) and app-version.json (small file the dashboard checks)."""
import os, gzip, base64, json, time, sys
os.environ['TZ'] = 'America/New_York'; time.tzset()
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); sys.dont_write_bytecode = True
REPO = sys.argv[1] if len(sys.argv) > 1 else '.'
skip = ('./.git', './_tools', './class-hub', './food-fight', './squeaky-cheeks-class-cup', './kits/img', './fonts')
files = {}
os.chdir(REPO)
pack = lambda b: base64.b64encode(gzip.compress(b, 9, mtime=0)).decode()
for root, ds, fs in os.walk('.'):
    if root.startswith(skip): continue
    for f in sorted(fs):
        if not f.endswith(('.html', '.js', '.css')): continue
        p = os.path.join(root, f)[2:]
        files[p] = pack(open(p, 'rb').read())
import gen_units
files['app-units.json'] = pack(json.dumps(gen_units.build(), ensure_ascii=False).encode())
v = time.strftime('%Y-%m-%d %H:%M')
out = {'version': v, 'count': len(files), 'files': dict(sorted(files.items()))}
D = '_tools/classroom-kit/classroom-app/'
json.dump(out, open(D + 'site-files.json', 'w'), separators=(',', ':'))
json.dump({'version': v, 'count': len(files), 'changes': json.load(open(D + 'file_guide.json'))['changes']}, open(D + 'app-version.json', 'w'), indent=1, ensure_ascii=False)
print(len(files), 'files', os.path.getsize(D + 'site-files.json'), 'version', v)
