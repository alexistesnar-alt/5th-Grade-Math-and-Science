import json,re,subprocess
T=json.load(open('work/pagetext.json'))
D={d[0]:d for d in json.load(open('_tools/bcs-science/decks.json'))}
R='./lessons/data/'
def lessons(u):
    s=open(R+f'science-u{u}.js').read()
    return [(int(n),t) for n,t in re.findall(r"\{\s*n: (\d+),[^\n]*?title: '((?:[^'\\]|\\.)*)'",s)]
def starts(deck):
    v=T[D[deck][3]][:-1]; out=[]
    for i,p in enumerate(v,1):
        s=' '.join(p.split())
        m=re.match(r'^(?:Task\s*)?(\d{1,2})\s+(.{3,60}?)\s+Let.?s',s) or re.match(r'^Task\s*(\d{1,2})\b\s*:?\s*(.{0,60})',s)
        if m: out.append((i,int(m.group(1)),m.group(2)))
    return out,len(v)
res={}
for u,decks in [(0,['u0-main']),(1,['u1-main']),(2,['u2-main']),(3,['u3-main']),(4,['u4-main']),(5,['u5a-main','u5b-main']),(6,['u6-main']),(7,['u7-main']),(8,['u8-main'])]:
    print('=== unit',u, lessons(u))
    for dk in decks:
        st,n=starts(dk); print(' ',dk,n,st)
