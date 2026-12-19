import json, os, re, shutil, subprocess, glob, sys
sys.path.insert(0, '_tools/bcs-science')
from manifest import *
from PIL import Image
from pypdf import PdfReader, PdfWriter

ALL = 'work/all/'
SRC = 'work/sci_src/'
REPO = './'
B = REPO + 'science/bcs/'
DECKS = json.load(open('_tools/bcs-science/decks.json'))
DK = {d[0]: d for d in DECKS}

def slug(s):
    return re.sub(r'-+', '-', re.sub(r'[^a-z0-9]+', '-', s.lower())).strip('-')

shutil.rmtree(B + 'slides', ignore_errors=True)
shutil.rmtree(B + 'files', ignore_errors=True)
shutil.rmtree(B + 'decks', ignore_errors=True)
os.makedirs(B + 'decks', exist_ok=True)

# ---- slides
decks = {}
for d in DECKS:
    did, uid, title, pdf, _ = d
    src = 'work/slides/' + did
    n = len(glob.glob(src + '/[0-9]*.webp'))
    keep = KEEP.get(did) or n
    os.makedirs(B + 'slides/' + did, exist_ok=True)
    for i in range(1, keep + 1):
        shutil.copy(f'{src}/{i:03d}.webp', f'{B}slides/{did}/{i:03d}.webp')
        shutil.copy(f'{src}/t{i:03d}.webp', f'{B}slides/{did}/t{i:03d}.webp')
    dl = []
    unit = int(uid.split('u')[-1])
    if did in PPTX:
        fn = slug(title) + '.pptx'
        shutil.copy(SRC + [p for p in glob.glob(SRC + '*/*/' + PPTX[did])][0][len(SRC):], B + 'decks/' + fn)
        dl.append(['PowerPoint', 'decks/' + fn])
    fn = slug(title) + '.pdf'
    w = PdfWriter(); r = PdfReader(ALL + pdf)
    for i in range(keep): w.add_page(r.pages[i])
    w.compress_identical_objects(); w.write(B + 'decks/' + fn)
    dl.append(['PDF', 'decks/' + fn])
    decks[did] = {'t': title, 'u': uid, 'n': keep, 'dl': dl}

# ---- lesson -> slides
lessons = {}
for u, dd in STARTS.items():
    L = lessons.setdefault('sci-u%d' % u, {})
    for did, st in dd.items():
        items = sorted(st.items(), key=lambda x: x[1])
        for k, (ln, s) in enumerate(items):
            e = items[k + 1][1] - 1 if k + 1 < len(items) else decks[did]['n']
            L.setdefault(str(ln), []).append([did, s, e])
for u, dd in EXTRA.items():
    L = lessons.setdefault('sci-u%d' % u, {})
    for ln, ds in dd.items():
        for did in ds: L.setdefault(str(ln), []).append([did, 1, decks[did]['n']])

for u, dd in RANGES.items():
    L = lessons.setdefault('sci-u%d' % u, {})
    for ln, rs in dd.items():
        for r in rs: L.setdefault(str(ln), []).insert(0, r)

# ---- student files
files = {}
used = set()
for (u, fn, title, ls, pages) in PUBLIC:
    src = ALL + UF[u] + '/' + fn
    assert os.path.exists(src), src
    used.add((u, fn))
    os.makedirs(B + 'files/u%d' % u, exist_ok=True)
    s = slug(title)
    if fn.endswith('.pdf'):
        out = 'files/u%d/%s.pdf' % (u, s)
        r = PdfReader(src); w = PdfWriter()
        a, b = (pages or [1, len(r.pages)])
        for i in range(a - 1, b): w.add_page(r.pages[i])
        w.compress_identical_objects(); w.write(B + out)
        np_ = b - a + 1
        subprocess.run(['pdftoppm', '-f', '1', '-l', '1', '-scale-to', '360', '-jpeg', B + out, '/tmp/th'], check=True)
        th = sorted(glob.glob('/tmp/th*.jpg'))[-1]
        im = Image.open(th).convert('RGB'); os.remove(th)
        kind = 'pdf'
    else:
        out = 'files/u%d/%s.webp' % (u, s)
        im = Image.open(src).convert('RGB'); big = im.copy(); big.thumbnail((1600, 1600)); big.save(B + out, 'WEBP', quality=78)
        np_ = 1; kind = 'img'
    im.thumbnail((360, 360)); im.save(B + 'files/u%d/%s-t.webp' % (u, s), 'WEBP', quality=65)
    files.setdefault('sci-u%d' % u, []).append({'t': title, 'href': out, 'th': 'files/u%d/%s-t.webp' % (u, s), 'k': kind, 'p': np_, 'l': ls})

links = {}
for u in sorted(set(LINKS) | set(LABS)):
    L = [[t, ('site:lab/' + h) if not h.startswith('http') else h, l] for t, h, l in LABS.get(u, [])] + [[t, h, l] for t, h, l in LINKS.get(u, [])]
    L.sort(key=lambda x: x[2])
    links['sci-u%d' % u] = L

data = {'decks': decks, 'lessons': lessons, 'files': files, 'links': links}
js = ('/* BCS 5th Grade Science materials (Buncombe County Schools): slideshows, student pages and links.\n'
      '   Made by _tools/bcs-science/build.py. Do not edit by hand. */\n'
      'window.BCS_DATA = ' + json.dumps(data, ensure_ascii=True, separators=(',', ':')) + ';\n')
open(B + 'bcs-data.js', 'w').write(js)
print('decks', len(decks), 'slides', sum(d['n'] for d in decks.values()), 'files', sum(len(v) for v in files.values()))

# ---- teacher-only folder (for the download)
T = 'work/out/BCS Science - Teacher Only/'
shutil.rmtree(T, ignore_errors=True)
names = {0: 'Unit 0', 1: 'Unit 1', 2: 'Unit 2', 3: 'Unit 3', 4: 'Unit 4', 5: 'Unit 5', 6: 'Unit 6', 7: 'Unit 7', 8: 'Unit 8'}
pubnames = {fn.rsplit('.', 1)[0] for (u, fn, *_r) in PUBLIC if fn not in TEACHER_EXTRA_FULL}
for f in glob.glob(SRC + '*/*/*'):
    top = f.split('/')[-3]
    base = os.path.basename(f)
    stem = base.rsplit('.', 1)[0]
    if top.startswith('Start'): dst = T + 'Start Here/'
    else:
        u = [k for k, v in UF.items() if v == top][0]; dst = T + names[u] + '/'
        if stem in pubnames: continue
        if 'Slideshow' in base or base in PPTX.values(): continue  # on the site already
    os.makedirs(dst, exist_ok=True); shutil.copy(f, dst + base)
for f in glob.glob(T + '*/*'):
    if len(f) - len('work/out/') > 150: print('LONG', f)
print('teacher files', len(glob.glob(T + '*/*')))
