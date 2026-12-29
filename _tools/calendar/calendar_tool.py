"""One place for every date on the math pages.
  _tools/calendar/calendar.json = the school year, each unit's dates and each lesson's date.
Next year: change calendar.json (new "year", "start" and dates), then from the repo root run
  python3 _tools/calendar/calendar_tool.py apply
  python3 _tools/classroom-kit/classroom-app/bundle.py .
'check' lists school days with no lesson and dates out of order. 'read' rebuilds calendar.json from the pages."""
import json, re, sys, datetime
F = '_tools/calendar/calendar.json'
IDS = ['u0', 'u1', 'u1a', 'u2', 'u3', 'u4', 'u5', 'u6', 'u7', 'u7a', 'u8']
MON = {m: i + 1 for i, m in enumerate('Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split())}
LES = re.compile(r"(\{\s*n: (\d+),(?:(?!\{\s*n: \d).){0,700}?when: ')([^']*)(')", re.S)
HDR = re.compile(r'(class="stds">[^<]*?\|(?:&nbsp;|\s)*)([^<]*)(<)')
ROW = lambda k: re.compile(r'(href="unit%s\.html">[^<]*</a></td><td>)(.*?)(</td>)' % k[1:])
YEAR = re.compile(r'(5th Grade Math &amp; Science · )([^<]*)(</span>)')
rd = lambda p: open(p, encoding='utf-8').read()
def wr(p, s, old):
    if s != old: open(p, 'w', encoding='utf-8').write(s); return 1
    return 0
def read():
    c = {'year': YEAR.search(rd('index.html')).group(2), 'start': 2026, 'units': {}}
    for k in IDS:
        c['units'][k] = {'unit_page': HDR.search(rd('math/unit%s.html' % k[1:])).group(2).strip(), 'math_page': ROW(k).search(rd('math/index.html')).group(2),
                         'lessons': {m[1]: m[2] for m in LES.findall(rd('lessons/data/math-%s.js' % k)) for m in [m]}}
    json.dump(c, open(F, 'w', encoding='utf-8'), indent=1, ensure_ascii=False); return c
def apply():
    c = json.load(open(F, encoding='utf-8')); n = 0
    s = rd('index.html'); n += wr('index.html', YEAR.sub(lambda m: m[1] + c['year'] + m[3], s), s)
    s0 = s = rd('math/index.html')
    for k, u in c['units'].items(): s = ROW(k).sub(lambda m: m[1] + u['math_page'] + m[3], s)
    n += wr('math/index.html', s, s0)
    for k, u in c['units'].items():
        p = 'math/unit%s.html' % k[1:]; s = rd(p); n += wr(p, HDR.sub(lambda m: m[1] + u['unit_page'] + m[3], s, count=1), s)
        p = 'lessons/data/math-%s.js' % k; s = rd(p); n += wr(p, LES.sub(lambda m: m[1] + u['lessons'].get(m[2], m[3]) + m[4], s), s)
    print(n, 'files changed for', c['year'])
def days(w, start):
    out = []; mon = None
    for t in re.findall(r"[A-Z][a-z]{2} \d+(?:\s*–\s*(?:[A-Z][a-z]{2} )?\d+)?|(?<=, )\d+(?:\s*–\s*\d+)?", w.split('(')[0]):
        m = re.match(r'(?:([A-Z][a-z]{2}) )?(\d+)(?:\s*–\s*(?:([A-Z][a-z]{2}) )?(\d+))?', t); mon = m[1] or mon
        y = lambda x: start + (MON[x] < 8); a = datetime.date(y(mon), MON[mon], int(m[2])); b = datetime.date(y(m[3] or mon), MON[m[3] or mon], int(m[4])) if m[4] else a; mon = m[3] or mon
        while a <= b: out.append(a); a += datetime.timedelta(1)
    return out
def check():
    c = json.load(open(F, encoding='utf-8')); off = set(); seen = {}
    for r in c.get('no_school', []): off |= set(days(r, c['start']))
    for k, u in c['units'].items():
        for n, w in u['lessons'].items():
            D = days(w, c['start']); S = [d for d in D if d.weekday() < 5 and d not in off]
            if D and not S: print('no school day in', k, 'lesson', n, w)
            for d in (D[0], D[-1]) if D else ():
                if d.weekday() > 4 or d in off: print('starts or ends on a day off:', k, 'lesson', n, w, d)
            for d in S: seen.setdefault(d, []).append(k + ' L' + n)
    a, b = min(seen), max(seen); d = a
    while d <= b:
        if d.weekday() < 5 and d not in off and d not in seen: print('no math lesson:', d.strftime('%a %b %d'))
        d += datetime.timedelta(1)
if __name__ == '__main__': {'read': read, 'apply': apply, 'check': check}[sys.argv[1]]()
