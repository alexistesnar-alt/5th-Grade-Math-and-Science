import json,os,re
SITE='.'
links=json.load(open('/tmp/unitlinks.json')); games=json.load(open('games.json'))
td=json.load(open('../build/trk/tracker_data.json'))
std={u['uid']:[x['code'] for x in u['stds']] for s in ('math','science') for u in td[s]['units']}
fix={'NC.5.NBT.2':'NC.5.NBT.1'}
NAMES={'math-u8':'Unit 8: Putting It All Together and EOG Review','sci-u0':'Unit 0: Building a Community of Scientists','sci-u8':'Unit 8: End of the Year Review'}
for s in ('math','science'):
    for u in td[s]['units']: NAMES.setdefault(u['uid'],u['name'])
units=[]
for key,v in links.items():
    subj,u=key.split('/'); n=u[4:]
    uid=('math-u' if subj=='math' else 'sci-u')+n
    pages=[f'{key}.html']+sorted(f'{key}/'+f for f in os.listdir(f'{SITE}/{key}') if f.endswith('.html')) if os.path.isdir(f'{SITE}/{key}') else [f'{key}.html']
    extra=[x for x in v['extra'] if not x.startswith('arcade/')]
    g=set(x for x in v['extra'] if x.startswith('arcade/'))
    if subj=='math':
        mine=set(std.get(uid,[]))
        for f,st in games.items():
            st=set(fix.get(x,x) for x in st)
            if mine & st: g.add(f)
            if n in ('4','5','7a') and any(x in ('NC.5.NBT','NC.5.MD') for x in st) and any(m.startswith(x) for x in st for m in mine): g.add(f)
        if n in ('1','1a','2','3','4','5','6','7','8'): g.update(['arcade/math-dash.html','arcade/math-solitaire.html','arcade/knockout.html'])
        if n=='8': g.update(games.keys())
    sb=[f'skill-builders/{uid}.html',f'skill-builders/{uid}-practice.html']
    sb=[x for x in sb if os.path.exists(f'{SITE}/{x}')]
    if not NAMES.get(uid):
        import html as H
        t=re.search(r'<title>(.*?)</title>',open(f'{SITE}/{key}.html').read(),re.S).group(1)
        NAMES[uid]=H.unescape(t).split('·')[0].split('|')[0].replace("Ms. Tesnar's",'').strip(' -–—')
    units.append({'key':key,'uid':uid,'subj':subj,'n':n,'name':NAMES.get(uid,''),'lessons':pages,'extra':extra,'games':sorted(g),'sb':sb})
json.dump(units,open('plan.json','w'),indent=1)
for u in units: print(u['uid'],u['name'][:28],len(u['lessons']),u['extra'],u['games'],u['sb'])
