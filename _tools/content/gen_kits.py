#!/usr/bin/env python3
"""Builds the assessment kits for every unit (Dec 17, 2026):

  pretest   – one per unit, 12 questions across the unit's lessons (a fresh set, not the lesson-page questions in math)
  quiz      – one per lesson, 5 questions (math: newly generated; science: the lesson's own + its topic bank)
  targeted  – one per lesson, 8 practice problems for that lesson's learning target (math: newly generated, leveled)

  python3 _tools/content/gen_kits.py            # writes kits/data/<unit>.js
  python3 _tools/content/gen_kits.py --check    # only checks

Every math problem is made by the same generators as the lesson practice (gen_math.py) with new seeds, so the
answers are computed exactly and checked again here. Answer keys are NOT published on the site; the PDF builder
makes them for the teacher only.
"""
import importlib.util, json, os, random, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))
CHECK = '--check' in sys.argv
_argv = sys.argv; sys.argv = ['x', '--check']
def _load(n):
    s = importlib.util.spec_from_file_location(n, os.path.join(HERE, n + '.py')); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
GM = _load('gen_math'); GS = _load('gen_science')
sys.argv = _argv

DATA = json.load(open('/home/claude/kits/all.json')) if os.path.exists('/home/claude/kits/all.json') else None

def qsig(p):
    return re.sub(r'<[^>]+>', '', p.get('q', '')) + '|' + json.dumps(p.get('answer')) + '|' + json.dumps(p.get('choices'))

def usable(p):
    """questions that work in every format (screen, paper, Google Form): tap-one, tap-many or typed number/word"""
    if 'bins' in p: return False
    if p.get('type') == 'multi': return True
    return True

def lesson_qs(uid, n):
    """the questions a student already sees on the lesson page"""
    if not DATA: return []
    u = DATA[uid]; L = [x for x in u['unit']['lessons'] if x['n'] == n][0]
    x = (u['ext'][0] if u['ext'] else {}).get(str(n), {})
    return (L.get('practice') or []) + (L.get('exit') or []) + (x.get('practice') or []) + (x.get('exit') or [])

def math_fresh(uid, n, tag, count, seen, kit=None):
    """new problems first; if a generator has run out of new ones, reuse lesson-page problems (never twice in one kit)"""
    gens = GM.MAP[uid][n]; r = random.Random(uid + ':' + str(n) + ':' + tag); out = []
    kit = KITSEEN if kit is None else kit
    for strict in (True, False):
        i = 0; guard = 0
        while len(out) < count and guard < count * 60:
            g = gens[i % len(gens)]; i += 1; guard += 1
            p = GM.clean(GM.G[g](r)); s = qsig(p)
            if s in kit or (strict and s in seen): continue
            kit.add(s); seen.add(s); out.append(p)
        if len(out) >= count: break
    return out

KITSEEN = set()

def sci_pool(uid, n, sorts=False):
    pool = [p for p in lesson_qs(uid, n) if sorts or usable(p)]
    for k in GS.MAP[uid].get(n, []):
        pool += [json.loads(json.dumps(q)) for q in GS.B[k] if sorts or usable(q)]
    uniq, seen = [], set()
    for p in pool:
        s = qsig(p)
        if s not in seen: seen.add(s); uniq.append(p)
    return uniq

def lessons_of(uid):
    if uid.startswith('math'): return sorted(GM.MAP[uid].keys())
    return sorted(GS.MAP[uid].keys())

def strip_for_test(p):
    p = json.loads(json.dumps(p)); p.pop('hint', None)
    return p

def check(p, where):
    a = p.get('answer')
    assert p.get('q'), where + ' no question'
    if 'bins' in p:
        assert 'targeted' in where, where + ' sorting question outside targeted practice'
        assert all(0 <= it[1] < len(p['bins']) for it in p['items']), where + ' sort bins'
    elif 'choices' in p:
        aa = a if isinstance(a, list) else [a]
        assert all(isinstance(x, int) and 0 <= x < len(p['choices']) for x in aa), where + ' answer index'
        assert len(set(p['choices'])) == len(p['choices']), where + ' duplicate choices'
    elif p.get('type') == 'text': assert p.get('accept'), where + ' no accept'
    else:
        assert isinstance(a, (str, int, float)), where + ' answer'
        assert re.match(r'^-?\d+( \d+/\d+)?$|^-?\d+/\d+$|^-?\d*\.?\d+$', str(a)), where + ' bad answer ' + repr(a)
    assert p.get('why'), where + ' no why'

def build(uid):
    L = lessons_of(uid); out = {'pretest': [], 'quiz': {}, 'targeted': {}}
    KITSEEN.clear()
    math = uid.startswith('math')
    seen = set(qsig(p) for n in L for p in lesson_qs(uid, n))
    # pre-test: 12 questions spread evenly across the unit's lessons
    picks = [L[round(i * (len(L) - 1) / 11)] for i in range(12)] if len(L) > 1 else L * 12
    r = random.Random(uid + ':pretest')
    for i, n in enumerate(picks):
        if math:
            q = math_fresh(uid, n, 'pretest' + str(i), 1, seen)
        else:
            used = set(qsig(x) for x in out['pretest'])
            pool = [p for p in sci_pool(uid, n) if qsig(p) not in used]
            q = [pool[r.randrange(len(pool))]] if pool else []
        if q: out['pretest'].append(dict(strip_for_test(q[0]), lesson=n))
    for n in L:
        if math:
            kit = set(qsig(p) for p in out['pretest'])
            out['quiz'][n] = [strip_for_test(p) for p in math_fresh(uid, n, 'quiz', 5, seen, kit)]
            out['targeted'][n] = math_fresh(uid, n, 'targeted', 8, seen, kit)
        else:
            pool = sci_pool(uid, n); rr = random.Random(uid + ':' + str(n) + ':kit'); rr.shuffle(pool)
            out['quiz'][n] = [strip_for_test(p) for p in pool[:5]]
            qz = set(qsig(p) for p in pool[:5])
            tp = sci_pool(uid, n, sorts=True); rr.shuffle(tp)
            rest = [p for p in tp if qsig(p) not in qz]
            out['targeted'][n] = (rest + [p for p in tp if qsig(p) in qz])[:8]
    return out

def main():
    units = list(GM.MAP.keys()) + list(GS.MAP.keys()); total = 0
    os.makedirs(os.path.join(ROOT, 'kits', 'data'), exist_ok=True)
    for uid in units:
        d = build(uid)
        for i, p in enumerate(d['pretest']): check(p, uid + ' pretest ' + str(i + 1))
        for n, qs in d['quiz'].items():
            assert len(qs) >= 3, uid + ' L' + str(n) + ' quiz too short'
            for i, p in enumerate(qs): check(p, uid + ' L' + str(n) + ' quiz ' + str(i + 1))
        for n, qs in d['targeted'].items():
            for i, p in enumerate(qs): check(p, uid + ' L' + str(n) + ' targeted ' + str(i + 1))
        total += len(d['pretest']) + sum(len(v) for v in d['quiz'].values()) + sum(len(v) for v in d['targeted'].values())
        if CHECK: continue
        js = json.dumps({'pretest': d['pretest'], 'quiz': {str(k): v for k, v in d['quiz'].items()}, 'targeted': {str(k): v for k, v in d['targeted'].items()}}, ensure_ascii=False, separators=(',', ':'))
        name = uid.replace('sci-', 'science-')
        open(os.path.join(ROOT, 'kits', 'data', name + '.js'), 'w', encoding='utf-8').write(
            '/* Pre-test, lesson quizzes and targeted practice for ' + uid + ' (python3 _tools/content/gen_kits.py). Do not edit by hand. */\n'
            'window.KitData = window.KitData || {}; window.KitData[' + json.dumps(uid) + '] = ' + js + ';\n')
    print(total, 'kit questions', '(checked only)' if CHECK else 'written')

if __name__ == '__main__': main()
