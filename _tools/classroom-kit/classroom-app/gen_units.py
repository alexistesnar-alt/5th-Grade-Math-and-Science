"""Builds app-units.json: everything the teacher dashboard shows (unit names, dates, every link, the file guide).
Run from the repo root by bundle.py. Lesson titles and dates come from the website itself, so the dashboard always matches it."""
import json, re, os, datetime
HERE = '_tools/classroom-kit/classroom-app/'
YEAR0 = json.load(open('_tools/calendar/calendar.json'))['start']   # next year: change calendar.json
MON = dict(Jan=1, Feb=2, Mar=3, Apr=4, May=5, Jun=6, Jul=7, Aug=8, Sep=9, Oct=10, Nov=11, Dec=12)

def iso(mon, day):
    m = MON[mon]
    return '%d-%02d-%02d' % (YEAR0 + (m < 8), m, int(day))

def lessons(uid):
    f = 'lessons/data/%s.js' % uid.replace('sci-', 'science-')
    s = open(f).read(); out = {}
    for m in re.finditer(r"\{\s*n: (\d+),(.{0,700}?)when: '([^']*)'", s, re.S):
        t = re.search(r"title: (?:'((?:[^'\\]|\\.)*)'|\"([^\"]*)\")", m.group(2))
        out[int(m.group(1))] = ((t.group(1) or t.group(2)).replace("\\'", "'") if t else '', m.group(3))
    return out

TITLES = {
 'science/interactive/u4-day1-water.html': 'Day 1: Why Are the Smokies Smoky? (30 minutes)',
 'science/interactive/u4-day2-weather-climate.html': 'Day 2: Weather vs. Climate (30 minutes)',
 'science/interactive/u4-day3-air-pressure.html': 'Day 3: Air Pressure (30 minutes)',
 'science/interactive/u4-day4-fronts.html': 'Day 4: Air Masses, Fronts and Clouds (30 minutes)'}
# day lessons shown together with a lesson on the Today page
WITH = {'science/interactive/u4-day1-water.html': 1, 'science/interactive/u4-day2-weather-climate.html': 6, 'science/interactive/u4-day3-air-pressure.html': 8, 'science/interactive/u4-day4-fronts.html': 10}
ADD = {'sci-u4': [('Air Pressure Lab', 'lab/air-pressure.html')], 'sci-u7': [('Mass, Weight and Gravity Lab', 'lab/weight-gravity.html')]}
PAGES = [['Escape Room: The Midnight Museum', 'escape/midnight-museum.html'], ['Escape Room: Station 13', 'escape/station-13.html'], ['Escape Room: The Last Train', 'escape/last-train.html'], ['Scavenger Hunt: Nightmare Carnival', 'escape/nightmare-carnival.html'], ['Scavenger Hunt: The House on Hollow Hill', 'escape/hollow-hill.html'], ['Home page', 'index.html'], ['All math units', 'math/index.html'], ['All science units', 'science/index.html'],
 ['Science slideshows', 'science/bcs/slides.html'], ['Science notebooks', 'notes/index.html'], ['Skill Builders', 'skill-builders/index.html'],
 ['Virtual Labs', 'lab/index.html'], ['PhET list with our versions', 'lab/phet.html'], ['Arcade', 'arcade/index.html'], ['Extra Practice', 'practice/index.html'],
 ['Fluency Lab', 'fluency-lab/index.html'], ['Learning Lab', 'learning-lab/index.html'], ['Projects', 'projects/index.html'], ['Vocabulary', 'vocabulary.html'],
 ['Formulas', 'formulas.html'], ['Resources', 'resources.html'], ['Class Information', 'class-information.html'], ['Reset Room', 'reset/index.html']]

# games that hold every math unit; the link opens the game on that unit
EVERY = [('Nightfall Golf (monster smash)', 'nightfall-golf'), ('Order of the Fox (weapons and battles)', 'order-of-the-fox'), ('Squeaky Cheeks: Cartoon', 'squeaky-cartoon'), ('First-Person Pooter', 'first-person-pooter'), ('Squeaky Cheeks (classic)', 'squeaky-cheeks'), ('First-Person Pooter: Retro', 'squeaky-mansion'), ('Nitro Numbers (monster trucks)', 'nitro-numbers'),
 ('Laser Vault (bouncing laser)', 'laser-vault'), ('Math Blaster (alien fight)', 'math-blaster'), ('Math Dash (run and smash)', 'math-dash'), ('Knockout (monster boxing)', 'knockout')]
# Zombie School: one 15-minute game for each math lesson (arcade/zombie-school.js). unit: [(title, file, lesson it goes with)]
NIGHTS = {'u4': [('Zombie School Night 1 (Tue, Jan 5): What does the remainder mean?', 'zombie-jan-05', 13), ('Zombie School Night 2 (Wed, Jan 6): Remainders in real life', 'zombie-jan-06', 14), ('Zombie School Night 3 (Thu, Jan 7): Multiply or divide?', 'zombie-jan-07', 15), ('Zombie School Night 4 (Fri, Jan 8): Bigger stories, and estimate to check', 'zombie-jan-08', 15), ('Zombie School Night 5 (Mon, Jan 11): Multi-step problems', 'zombie-jan-11', 16), ('Zombie School Night 6 (Tue, Jan 12): A remainder inside a longer problem', 'zombie-jan-12', 16), ('Zombie School Night 7 (Wed, Jan 13): Unit 4 test review', 'zombie-jan-13', 17), ('Zombie School Night 8 (Fri, Jan 15): Unit 4: fix the mistakes', 'zombie-jan-15', 17)]}
# games made for one unit
ONE = {'u1': [('Volume Builder', 'volume-builder')], 'u1a': [('Order of Ops Race', 'order-of-ops-race')], 'u2': [('Fraction Quest', 'fraction-quest'), ('Fraction Pop', 'fraction-pop')], 'u3': [('Fraction Quest', 'fraction-quest'), ('Fraction Pop (second place)', 'fraction-pop')],
 'u4': [('Fact Blaster (warm-up)', 'fact-blaster'), ('Box Builder', 'box-builder'), ('Remainder Rescue', 'remainder-rescue')], 'u5': [('Decimal Dash', 'decimal-dash')], 'u6': [('Fraction Quest', 'fraction-quest'), ('Fraction Pop (third place)', 'fraction-pop')], 'u7': [('Coordinate Quest', 'coordinate-quest')]}

def build(site='.'):
    U = json.load(open(HERE + 'units_base.json')); drift = []
    for u in U:
        L = lessons(u['uid']); subj = 'math' if u['subj'] == 'math' else 'science'
        page = open('%s/unit%s.html' % (subj, re.sub(r'^(math|sci)-u', '', u['uid']))).read()
        m = re.search(r'class="stds">([^<]*)<', page); d = ''
        if m and '|' in m.group(1): d = m.group(1).split('|')[-1].replace('&nbsp;', ' ').strip()
        p = re.search(r'Pacing: [^<]*', page)
        u['dates'] = d if re.search(r'[A-Z][a-z]{2} \d', d) else (p.group(0).strip() if p else '')
        ds = re.findall(r'([A-Z][a-z]{2}) (\d+)(?:\s*[\u2013-]\s*(\d+)(?!\d))?', u['dates'].split('\u00b7 EOG')[0]) if u['subj'] == 'math' else []
        if ds:
            u['start'] = iso(ds[0][0], ds[0][1]); u['end'] = iso(ds[-1][0], ds[-1][2] or ds[-1][1])
        for it in u['items']:
            g = re.match(r'(Lesson|Task|Day) (\d+): (.*)', it['group'])
            if g and int(g.group(2)) in L:
                t, w = L[int(g.group(2))]; new = '%s %s: %s' % (g.group(1), g.group(2), t)
                if t and new != it['group']: drift.append((it['group'], new)); it['group'] = new
                if it['type'] == 'Lesson':
                    it['title'] = it['group']
                    ds = re.findall(r'([A-Z][a-z]{2}) ([^A-Z]*)', w.split('(')[0])
                    if ds:
                        num = lambda t: re.findall(r'\d+', t)
                        it['when'] = w; it['d1'] = iso(ds[0][0], num(ds[0][1])[0]); it['d2'] = iso(ds[-1][0], num(ds[-1][1])[-1])
                        assert it['d1'] <= it['d2'], w
            if it['path'] in TITLES: it['title'] = TITLES[it['path']]
            if it['path'] in WITH: it['with'] = WITH[it['path']]
        if subj == 'math':
            k = u['uid'][5:]; old = [i for i, x in enumerate(u['items']) if x['path'].startswith('arcade/')]
            at = old[0] if old else len(u['items'])
            u['items'] = [x for x in u['items'] if not x['path'].startswith('arcade/')]
            u['items'][at:at] = [{'group': 'Games', 'type': 'Game', 'title': t, 'path': 'arcade/%s.html' % f, 'with': n} for t, f, n in NIGHTS.get(k, [])] + [{'group': 'Games', 'type': 'Game', 'title': t, 'path': 'arcade/%s.html' % f} for t, f in ONE.get(k, [])] + [{'group': 'Games', 'type': 'Game', 'title': t, 'path': 'arcade/%s.html?unit=%s' % (f, k)} for t, f in EVERY]
        have = set(i['path'] for i in u['items'])
        for t, p in ADD.get(u['uid'], []):
            if p not in have:
                at = max(i for i, x in enumerate(u['items']) if x['group'] == 'Labs and activities') + 1
                u['items'].insert(at, {'group': 'Labs and activities', 'type': 'Lab', 'title': t, 'path': p})
        for it in u['items']:
            f = it['path'].split('?')[0]
            assert os.path.exists(f), 'missing page ' + f
    for t, p in PAGES: assert os.path.exists(p), p
    if drift: print('titles updated from the website:', len(set(drift)))
    G = json.load(open(HERE + 'file_guide.json'))
    return {'units': U, 'pages': PAGES, 'guide': G['guide'], 'now': G['now']}
