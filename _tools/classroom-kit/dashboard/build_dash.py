import json,re
S='./'
UI=json.load(open('../build/unitapps/units_items.json')); plan=json.load(open('../build/unitapps/plan.json'))
q=open('../build/quizall/All Quizzes.gs').read()
qunits=[u['name'] for u in json.loads(re.search(r'^var UNITS = (\[.*\]);$',q,re.M).group(1))]
order=['math-u0','math-u1','math-u1a','math-u2','math-u3','math-u4','math-u5','math-u6','math-u7','math-u7a','math-u8']+[f'sci-u{i}' for i in range(9)]
qmap=dict(zip(order,qunits))
def gname(p):
    h=open(S+p).read(); x=re.search(r'data-game="([^"]+)"',h)
    if x: return x.group(1)
    t=re.search(r'<title>(.*?)</title>',h,re.S).group(1).strip()
    return re.split(r' [—|-] ',t)[0].strip()
units=[]
for u in plan:
    uid=u['uid']; d=UI[uid]; n=u['n']
    tab=('Math ' if u['subj']=='math' else 'Sci ')+{'0':'Launch' if u['subj']=='math' else 'U0','1a':'Mini OoO','7a':'Mini Meas'}.get(n,'U'+n)
    units.append({'uid':uid,'name':d['name'],'subj':'math' if u['subj']=='math' else 'science','tab':tab,'quizUnit':qmap[uid],'file':d['file'],
                  'games':sorted(set(gname(p) for p in u['games'])),'items':d['items']})
head=open('head.txt').read()
out=head+'var UNITS = '+json.dumps(units,ensure_ascii=False)+';\n'+open('dash_code.gs').read()+'\nvar PAGE_HTML = '+json.dumps(open('page.html').read(),ensure_ascii=False)+';\n'
open('Teacher Dashboard.gs','w').write(out); print(len(out))
