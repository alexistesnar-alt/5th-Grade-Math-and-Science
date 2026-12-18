import json,os,re,gzip,base64,html
S='./'
plan=json.load(open('plan.json')); crawl=json.load(open('crawl.json')); TT=json.load(open('titles.json')); T=TT['T']; KITS=TT['KITS']
core=open('core.gs').read()
OUT='../build/unitapps/out'; os.makedirs(OUT,exist_ok=True)
def subjname(u): return ('Math ' if u['subj']=='math' else 'Science ')
def t(p): return (T.get(p) or {}).get('t') or p
def clean(s): return re.sub(r'^[^\w(]+','',s).strip()
def items_for(u):
    it=[]; G=lambda g,ty,ti,p: it.append({'group':g,'type':ty,'title':ti,'path':p})
    home=u['lessons'][0]; g='Unit'
    G(g,'Unit page',u['name'],home)
    kit=[k.replace('../','') for k in KITS[u['uid']]]
    kit=[html.unescape(k) for k in kit]
    for k in kit:
        if 'k=pretest' in k: G(g,'Pre-test','Unit pre-test'+(' (printable)' if 'paper=1' in k else ' (online)'),k)
    for p in sorted(u['lessons'][1:],key=lambda x:int(re.search(r'lesson-(\d+)\.html$',x).group(1))):
        n=re.search(r'lesson-(\d+)\.html$',p).group(1); lg=f'Lesson {n}: {t(p)}'
        G(lg,'Lesson',f'Lesson {n}: {t(p)}',p)
        for k in kit:
            if re.search(r'[?&]n='+n+r'(&|$)',k):
                if 'k=quiz' in k: G(lg,'Quiz',f'Lesson {n} quiz',k)
                elif 'k=targeted' in k: G(lg,'Practice',f'Lesson {n} targeted practice',k)
                elif 'k=packet' in k: G(lg,'Printable',f'Lesson {n} printable packet',k)
    for p in u['sb']: G('Skill Builders','Skill Builder','Skill Builders: '+('Practice set' if p.endswith('-practice.html') else 'Mini-lessons'),p)
    for p in u['extra']:
        if p.startswith('practice/'): G('Practice, notebook and project','Practice','Extra practice: '+re.sub(r'^Unit \S+ Practice: ','',t(p)),p)
    for p in u['extra']:
        if p.startswith('notes/'): G('Practice, notebook and project','Notebook',re.sub(r' Notebook:','Notebook:',t(p)),p)
    for p in u['extra']:
        if p.startswith('projects/'): G('Practice, notebook and project','Project','Project: '+t(p).split(' — ')[0],p)
    for p in u['extra']:
        if p.startswith('science/interactive/'): G('Labs and activities','Activity',clean(t(p)),p)
    for p in u['extra']:
        if p.startswith('lab/'): G('Labs and activities','Lab',clean(t(p)),p)
    for p in u['extra']:
        if p.startswith('fluency-lab/'): G('Labs and activities','Fluency Lab','Fluency Lab: '+clean(t(p)),p)
    for p in u['games']: G('Games','Game',clean(t(p)),p)
    return it
def pack(p):
    b=base64.b64encode(gzip.compress(open(S+p,'rb').read(),9,mtime=0)).decode()
    return [b[i:i+4000] for i in range(0,len(b),4000)]
summary=[]
for u in plan:
    files=[f for f in crawl[u['uid']]['files'] if os.path.isfile(S+f) and not f.endswith('.woff2') and not f.endswith('fonts.css')]
    for p in u['lessons']+u['extra']+u['games']+u['sb']:
        if p not in files: files.append(p)
    items=items_for(u)
    for it in items:
        assert it['path'].split('?')[0] in files, (u['uid'],it)
    name=u['name']; title=f"{subjname(u)}{name}"
    short={'math-u1a':'Mini-Unit Order of Operations','math-u7a':'Mini-Unit Measurement'}.get(u['uid'],u['name'].split(':')[0])
    fname=f"{subjname(u).strip()} {short} - Unit App (Apps Script).txt"
    head=f'''/* {title}: unit app for Google Classroom.
   (c) 2026 Alexis Tesnar. All rights reserved.

   This one file holds every page of this unit: the unit page, each lesson, the quizzes, targeted
   practice and printable packets, Skill Builders, labs, activities and the games for this unit.
   It does not need the class website or GitHub. Students open it with the link you post in Classroom.

   HOW TO SET IT UP (about 5 minutes):
   1) Go to script.google.com and click New project. Name it "{title}".
   2) Delete what is in Code.gs, paste this whole file, and click Save.
   3) Optional: paste your links between the quote marks on the two lines below, then Save.
   4) Click Deploy, then New deployment. Click the gear and choose Web app.
      Execute as: Me. Who has access: Anyone. Click Deploy, then Authorize access, and Allow.
   5) Copy the Web app URL. Open it with ?links=1 at the end to see a link for every page in this unit.

   Settings you may change (only these two lines): */

var TRACKER_URL = '';
var FULL_SITE_URL = '';

/* TRACKER_URL: your Class Tracker web app link, so "Send my work" saves to your Sheet.
   FULL_SITE_URL: your Class Website app link, so links to pages in other units open there.
   Nothing below this line needs to change. */

var HOME = {json.dumps(u['lessons'][0])};
var UNIT = {json.dumps({'uid':u['uid'],'name':title,'items':items},ensure_ascii=False)};
var SL = '/';
var SITE = '';
var FONTS = 'https:' + SL + SL + 'fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900' +
  '&family=Source+Serif+4:ital,opsz,wght@0,8..60,200..900;1,8..60,200..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800' +
  '&family=Nunito:ital,wght@0,200..1000;1,200..1000&family=Lexend:wght@100..900&display=swap';
var CACHE_HOURS = 6;

'''
    F='var FILES = {\n'+',\n'.join(json.dumps(p)+': [\n'+',\n'.join(json.dumps(c) for c in pack(p))+']' for p in sorted(files))+'\n};\n\n'
    body=head+core+'\n/* ---------- the pages of this unit (packed) ---------- */\n'+F
    open(f'{OUT}/{fname}','w').write(body)
    summary.append((fname,len(files),len(items),round(len(body)/1e3)))
for s in summary: print(s)
json.dump({u['uid']:{'name':subjname(u)+u['name'],'file':f,'items':items_for(u)} for u,(f,_,_,_) in zip(plan,summary)},open('units_items.json','w'),ensure_ascii=False,indent=0)
