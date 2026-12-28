#!/usr/bin/env python3
"""Builds the generated practice for every math lesson (Dec 16, 2026).

  python3 _tools/content/gen_math.py            # writes between the BUILT markers at the end of lessons/data/math-uN.js
  python3 _tools/content/gen_math.py --check    # only recomputes every answer and prints counts

Every problem is made from numbers (seeded, so a rerun gives the same problems), its answer is computed with
exact arithmetic (fractions.Fraction), and it carries:
  hint   – the strategy in plain words (about 4th grade reading level)
  why    – shown after the answer: how to get it
  miss   – {wrong value: what that slip is} for typed answers, or wrong[k] notes for tap choices
  fig    – a picture drawn by lessons/lesson.js from numbers (area, strip, iso, numline, dgrid, rect, pp, groups, shape, coord, bar …)
The hand-written problems in each data file stay first; these come after them (LessonKit.extend).
"""
import json, random, re, sys, os
from fractions import Fraction as Fr

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), '..', '..'))
CHECK = '--check' in sys.argv

# ───────────────────────── helpers ─────────────────────────
def fx(n, d=None):
    """stacked fraction HTML"""
    if d is None:
        f = Fr(n)
        if f.denominator == 1: return str(f.numerator)
        w, r = divmod(abs(f.numerator), f.denominator)
        sign = '−' if f < 0 else ''
        if w: return sign + str(w) + ' <span class="fx"><span>' + str(r) + '</span><span>' + str(f.denominator) + '</span></span>'
        return sign + '<span class="fx"><span>' + str(r) + '</span><span>' + str(f.denominator) + '</span></span>'
    return '<span class="fx"><span>' + str(n) + '</span><span>' + str(d) + '</span></span>'

def tx(f):
    """typed form of a fraction: 3/4, 2 1/3, 5"""
    f = Fr(f)
    if f.denominator == 1: return str(f.numerator)
    w, r = divmod(abs(f.numerator), f.denominator)
    s = '-' if f < 0 else ''
    return s + (str(w) + ' ' if w else '') + str(r) + '/' + str(f.denominator)

def dec(x, places=None):
    """decimal text without float noise, computed exactly (Dec 17, 2026: 0.00005 used to print as 5e-05)"""
    f = Fr(x)
    if places is None:
        places = 0
        while (f * 10 ** places).denominator != 1 and places < 12: places += 1
    n = f * 10 ** places
    q = round(n) if n.denominator != 1 else n.numerator      # only rounds when places was given and is too few
    neg = q < 0; q = abs(int(q))
    s = str(q).rjust(places + 1, '0')
    s = s[:-places] + '.' + s[-places:] if places else s
    return ('-' if neg else '') + s

def plural(n, w, ws=None): return w if n == 1 else (ws or w + 's')
def pick(r, a): return r.choice(a)
def nz(r, lo, hi, not_=()):
    for _ in range(50):
        v = r.randint(lo, hi)
        if v not in not_: return v
    return lo

NAMES = ['Mia', 'Noah', 'Ava', 'Liam', 'Zoe', 'Eli', 'Luna', 'Max', 'Ivy', 'Leo', 'Nora', 'Kai', 'Ruby', 'Jax', 'Isla', 'Theo', 'Sofia', 'Mateo', 'Priya', 'Diego']
FOODS = ['pizza', 'sandwich', 'cake', 'pie', 'watermelon', 'granola bar', 'pancake', 'orange']
ITEMS = ['stickers', 'marbles', 'pencils', 'cards', 'beads', 'crayons', 'books', 'apples']

def Q(q, answer=None, d=False, **k):
    o = {'q': q}
    if answer is not None: o['answer'] = (dec(answer) if d else tx(answer)) if isinstance(answer, Fr) else answer
    o.update(k); return o

def choice(q, choices, right, wrong, **k):
    """choices: list of HTML; right: index; wrong: {index: note} or list by index"""
    w = {i: n for i, n in (wrong.items() if isinstance(wrong, dict) else enumerate(wrong)) if n and i != right}
    o = {'q': q, 'choices': choices, 'answer': right, 'wrong': {str(i): n for i, n in w.items()}}
    o.update(k); return o

# NC limits (NCDPI 5th grade unpacking, revised June 2025)
NF3_D = [2, 3, 4, 5, 6, 8, 10, 12]                 # NC.5.NF.3 and whole number × fraction
MODEL_D = [2, 3, 4]                                # NC.5.NF.4 area and length models
FAMILIES = [[2, 4, 8], [3, 6, 12], [5, 10]]        # NC.5.NF.1 related fractions
def related(r):
    b, d = r.sample(pick(r, FAMILIES), 2); return b, d
def commas(n): return '{:,}'.format(n)

# ───────────────────────── generators ─────────────────────────
G = {}
def gen(name):
    def d(f): G[name] = f; return f
    return d

# ---- Unit 0: data ----
@gen('data_kind')
def _(r):
    cat = [('the colors of cars in the parking lot', 'categorical'), ('favorite pizza toppings', 'categorical'), ('the kinds of pets students have', 'categorical'), ('which month students were born', 'categorical')]
    num = [('the heights of 5th graders in inches', 'numerical'), ('how many pages each student read', 'numerical'), ('the number of pets each student has', 'numerical')]
    time = [('the temperature every hour today', 'changes over time'), ('a plant’s height each week', 'changes over time'), ('your pulse every minute while running', 'changes over time')]
    k, (desc, kind) = r.choice([(0, pick(r, cat)), (1, pick(r, num)), (2, pick(r, time))])
    return choice('A class collects data about <b>' + desc + '</b>. What kind of data is it?', ['Categorical (groups or names)', 'Numerical (counts or measurements)', 'Data that changes over time'], k,
                  {0: 'Categorical data sorts things into groups with names, like colors. This data is not names of groups.', 1: 'Numerical data is numbers you count or measure at one time. Look again at what is being collected.', 2: 'Changes-over-time data is the same thing measured again and again as time passes. This data is not measured over time.'},
                  hint='Ask: Are the answers names of groups (categorical), numbers measured once (numerical), or the same thing measured again and again (changes over time)?',
                  why=['Colors, kinds and favorites are names of groups: categorical.', 'Heights, pages and counts are numbers: numerical.', 'Measuring the same thing hour after hour or week after week is data that changes over time.'][k])

@gen('bar_read')
def _(r):
    cats = pick(r, [['Dogs', 'Cats', 'Fish', 'Birds'], ['Red', 'Blue', 'Green', 'Gold'], ['Soccer', 'Art', 'Chess', 'Music']])
    vals = [r.randint(2, 12) for _ in cats]
    i = r.randrange(4); j = (i + r.randint(1, 3)) % 4
    kind = r.randint(0, 2)
    fig = {'bar': {'title': 'Our Class Votes', 'cats': cats, 'vals': vals, 'yLabel': 'Votes', 'step': 2, 'max': max(vals) + 2}}
    if kind == 0: return Q('Use the bar graph. How many votes did <b>' + cats[i] + '</b> get?', Fr(vals[i]), fig=fig, hint='Find the bar for ' + cats[i] + '. Follow the top of the bar across to the number line on the left.', why='The top of the ' + cats[i] + ' bar lines up with ' + str(vals[i]) + '.', miss={str(vals[j]): 'That is the ' + cats[j] + ' bar. Find the ' + cats[i] + ' bar.'})
    if kind == 1: return Q('Use the bar graph. How many <b>more</b> votes did ' + cats[i] + ' get than ' + cats[j] + '?', Fr(abs(vals[i] - vals[j])), fig=fig, hint='Read both bars. Then subtract the smaller number from the bigger number.', why=str(max(vals[i], vals[j])) + ' − ' + str(min(vals[i], vals[j])) + ' = ' + str(abs(vals[i] - vals[j])) + '.', miss={str(vals[i] + vals[j]): 'You added. "How many more" means subtract.'})
    return Q('Use the bar graph. How many votes are there <b>in all</b>?', Fr(sum(vals)), fig=fig, hint='Read every bar. Add all four numbers.', why=' + '.join(map(str, vals)) + ' = ' + str(sum(vals)) + '.')

@gen('lineplot_read')
def _(r):
    lo, hi = r.randint(1, 4), r.randint(6, 9)
    vals = [r.randint(0, 4) for _ in range(lo, hi + 1)]
    if sum(vals) < 5: vals[0] += 3
    fig = {'lineplot': {'title': 'Pages Read Last Night', 'min': lo, 'max': hi, 'vals': vals, 'xLabel': 'Pages'}}
    k = r.randint(0, 2)
    if k == 0:
        i = max(range(len(vals)), key=lambda z: vals[z]); return Q('Use the line plot. Which number of pages did the <b>most</b> students read?', Fr(lo + i), fig=fig, hint='Find the tallest stack of X marks. Read the number under it.', why='The tallest stack is over ' + str(lo + i) + '.', miss={str(max(vals)): 'That is how many X marks are in the stack. The question asks for the number UNDER the tallest stack.'})
    if k == 1: return Q('Use the line plot. How many students are in the data set?', Fr(sum(vals)), fig=fig, hint='Each X is one student. Count every X.', why='Count all the X marks: ' + str(sum(vals)) + '.')
    v = r.randint(lo, hi); return Q('Use the line plot. How many students read exactly <b>' + str(v) + '</b> pages?', Fr(vals[v - lo]), fig=fig, hint='Find ' + str(v) + ' on the number line. Count the X marks above it.', why='There are ' + str(vals[v - lo]) + ' X marks above ' + str(v) + '.')

@gen('linegraph_read')
def _(r):
    xs = ['8 am', '10 am', '12 pm', '2 pm', '4 pm']
    base = r.randint(40, 60); vals = [base]
    for _ in range(4): vals.append(vals[-1] + r.choice([-4, -2, 2, 4, 6, 8]))
    fig = {'linegraph': {'title': 'Temperature Today', 'xs': xs, 'vals': vals, 'yLabel': '°F', 'step': 5, 'min': min(vals) - 5, 'max': max(vals) + 5}}
    k = r.randint(0, 2)
    if k == 0:
        i = r.randrange(5); return Q('Use the line graph. What was the temperature at <b>' + xs[i] + '</b>?', Fr(vals[i]), unit='°F', fig=fig, hint='Find ' + xs[i] + ' along the bottom. Go up to the dot. Read across to the left.', why='The dot above ' + xs[i] + ' is at ' + str(vals[i]) + '°F.')
    if k == 1:
        i = r.randrange(4); d = vals[i + 1] - vals[i]
        return Q('Use the line graph. From ' + xs[i] + ' to ' + xs[i + 1] + ', did the temperature go up or down? By how many degrees?', Fr(abs(d)), unit='degrees ' + ('up' if d > 0 else 'down'), fig=fig, hint='Read both dots. Subtract the smaller from the bigger. Does the line go up or down?', why=str(vals[i]) + ' → ' + str(vals[i + 1]) + ' is ' + str(abs(d)) + ' degrees ' + ('up' if d > 0 else 'down') + '.')
    i = max(range(5), key=lambda z: vals[z]); return choice('Use the line graph. When was it <b>warmest</b>?', xs, i, {j: 'The dot at ' + xs[j] + ' is lower than the highest dot. Look for the highest point on the line.' for j in range(5) if j != i}, fig=fig, hint='The warmest time is where the line is highest.', why='The highest dot is at ' + xs[i] + '.')

# ---- Unit 1: volume ----
def prism_fig(l, w, h, cubes=True, labels=None, layers=None):
    o = {'boxes': [{'l': l, 'w': w, 'h': h, 'labels': labels}], 'cubes': cubes, 'size': 22 if max(l, w, h) <= 6 else 16, 'label': 'A rectangular prism ' + str(l) + ' by ' + str(w) + ' by ' + str(h)}
    if layers is not None: o['layers'] = layers
    return {'iso': o}

@gen('vol_count')
def _(r):
    l, w, h = r.randint(2, 5), r.randint(2, 4), r.randint(2, 4)
    return Q('This prism is built from unit cubes. What is its <b>volume</b>?', Fr(l * w * h), unit='cubic units', fig=prism_fig(l, w, h), hint='Count the cubes in the bottom layer. Then multiply by the number of layers.', why='One layer has ' + str(l) + ' × ' + str(w) + ' = ' + str(l * w) + ' cubes. ' + str(h) + ' layers: ' + str(l * w) + ' × ' + str(h) + ' = ' + str(l * w * h) + '.',
             miss={str(l * w): 'That is just one layer. Multiply by the number of layers, ' + str(h) + '.', str(l + w + h): 'You added the three sides. Volume is length × width × height.', str(2 * (l * w + w * h + l * h)): 'That is the area of all the faces. Volume counts the cubes inside.'})

@gen('vol_layers')
def _(r):
    l, w, h = r.randint(3, 6), r.randint(2, 5), r.randint(2, 5)
    k = r.randint(0, 1)
    if k == 0: return Q('The bottom layer of this prism has ' + str(l * w) + ' cubes. The prism is ' + str(h) + ' layers tall. What is the volume?', Fr(l * w * h), unit='cubic units', fig=prism_fig(l, w, h, layers=1), hint='Volume = cubes in one layer × number of layers.', why=str(l * w) + ' × ' + str(h) + ' = ' + str(l * w * h) + '.', miss={str(l * w + h): 'You added. Multiply the cubes in one layer by the number of layers.'})
    return Q('A prism is ' + str(l) + ' cubes long, ' + str(w) + ' cubes wide and ' + str(h) + ' cubes tall. How many cubes are in <b>one layer</b>?', Fr(l * w), unit='cubes', fig=prism_fig(l, w, h, layers=1), hint='One layer is a rectangle: length × width.', why=str(l) + ' × ' + str(w) + ' = ' + str(l * w) + '.', miss={str(l * w * h): 'That is the whole prism. One layer is just length × width.'})

@gen('vol_formula')
def _(r):
    l, w, h = r.randint(2, 9), r.randint(2, 8), r.randint(2, 8)
    u = pick(r, ['cm', 'in', 'ft', 'm'])
    return Q('A box is ' + str(l) + ' ' + u + ' long, ' + str(w) + ' ' + u + ' wide and ' + str(h) + ' ' + u + ' tall. What is its volume?', Fr(l * w * h), unit='cubic ' + u, fig=prism_fig(l, w, h, cubes=False, labels=[str(l) + ' ' + u, str(w) + ' ' + u, str(h) + ' ' + u]),
             hint='Volume = length × width × height. Multiply two numbers first, then multiply by the third.', why=str(l) + ' × ' + str(w) + ' = ' + str(l * w) + ', then ' + str(l * w) + ' × ' + str(h) + ' = ' + str(l * w * h) + '.',
             miss={str(l + w + h): 'You added the sides. Multiply them: length × width × height.', str(l * w): 'That is the area of the base. Multiply by the height too.', str(2 * (l * w + w * h + l * h)): 'That is surface area (all the faces). Volume is length × width × height.'})

@gen('vol_base_height')
def _(r):
    l, w, h = r.randint(2, 9), r.randint(2, 8), r.randint(2, 9)
    B = l * w
    k = r.randint(0, 1)
    if k == 0: return Q('The <b>base</b> of a prism has an area of ' + str(B) + ' square cm. The prism is ' + str(h) + ' cm tall. What is the volume?', Fr(B * h), unit='cubic cm', hint='Volume = area of the base × height.', why=str(B) + ' × ' + str(h) + ' = ' + str(B * h) + '.', miss={str(B + h): 'You added. Multiply the base area by the height.'})
    return Q('A prism is ' + str(l) + ' by ' + str(w) + ' by ' + str(h) + '. What is the <b>area of its base</b> (the ' + str(l) + ' by ' + str(w) + ' face)?', Fr(B), unit='square units', fig=prism_fig(l, w, h, cubes=False, labels=[str(l), str(w), str(h)]), hint='The base is a rectangle. Area = length × width.', why=str(l) + ' × ' + str(w) + ' = ' + str(B) + '.', miss={str(l * w * h): 'That is the volume. The base area is only length × width.'})

@gen('vol_expression')
def _(r):
    l, w, h = r.randint(2, 9), r.randint(2, 8), r.randint(2, 9)
    ch = [str(l) + ' × ' + str(w) + ' × ' + str(h), str(l) + ' + ' + str(w) + ' + ' + str(h), '(' + str(l) + ' × ' + str(w) + ') + ' + str(h), str(l) + ' × ' + str(w)]
    return choice('A prism is ' + str(l) + ' units long, ' + str(w) + ' units wide and ' + str(h) + ' units tall. Which expression shows its <b>volume</b>?', ch, 0,
                  {1: 'Adding the sides does not count the cubes inside. Volume multiplies.', 2: 'The base is ' + str(l) + ' × ' + str(w) + ', but then you MULTIPLY by the height, not add.', 3: 'That is only the area of the base. Multiply by the height, ' + str(h) + '.'},
                  fig=prism_fig(l, w, h, cubes=False, labels=[str(l), str(w), str(h)]), hint='Volume = length × width × height.', why='Length × width × height: ' + ch[0] + ' = ' + str(l * w * h) + '.')

@gen('vol_missing')
def _(r):
    l, w, h = r.randint(2, 9), r.randint(2, 8), r.randint(2, 9)
    V = l * w * h; which = r.randint(0, 2); dims = [l, w, h]; names = ['length', 'width', 'height']
    others = [d for i, d in enumerate(dims) if i != which]
    lab = [str(d) + ' cm' if i != which else '?' for i, d in enumerate(dims)]
    return Q('A box has a volume of ' + str(V) + ' cubic cm. Its ' + names[(which + 1) % 3] + ' is ' + str(dims[(which + 1) % 3]) + ' cm and its ' + names[(which + 2) % 3] + ' is ' + str(dims[(which + 2) % 3]) + ' cm. What is its <b>' + names[which] + '</b>?', Fr(dims[which]), unit='cm', fig=prism_fig(l, w, h, cubes=False, labels=lab),
             hint='Multiply the two sides you know. Then divide the volume by that number.', why=str(others[0]) + ' × ' + str(others[1]) + ' = ' + str(others[0] * others[1]) + '. ' + str(V) + ' ÷ ' + str(others[0] * others[1]) + ' = ' + str(dims[which]) + '.',
             miss={str(V - others[0] * others[1]): 'You subtracted. Divide the volume by the product of the two known sides.', str(others[0] * others[1]): 'That is the product of the two known sides. Now divide the volume by it.'})

@gen('vol_two_prisms')
def _(r):
    l1, w1, h1 = r.randint(3, 6), r.randint(2, 4), r.randint(2, 4)
    l2, w2, h2 = r.randint(2, 4), w1, r.randint(1, 3)
    V = l1 * w1 * h1 + l2 * w2 * h2
    fig = {'iso': {'boxes': [{'l': l1, 'w': w1, 'h': h1, 'color': '#F2A93B', 'labels': [str(l1), str(w1), str(h1)]}, {'l': l2, 'w': w2, 'h': h2, 'x': l1, 'color': '#6FA8DC', 'labels': [str(l2), '', str(h2)]}], 'cubes': False, 'size': 20, 'label': 'Two boxes side by side'}}
    return Q('This figure is made of two rectangular prisms. The orange one is ' + str(l1) + ' × ' + str(w1) + ' × ' + str(h1) + '. The blue one is ' + str(l2) + ' × ' + str(w2) + ' × ' + str(h2) + '. What is the <b>total volume</b>?', Fr(V), unit='cubic units', fig=fig,
             hint='Find each prism’s volume. Then add the two volumes.', why=str(l1) + ' × ' + str(w1) + ' × ' + str(h1) + ' = ' + str(l1 * w1 * h1) + ' and ' + str(l2) + ' × ' + str(w2) + ' × ' + str(h2) + ' = ' + str(l2 * w2 * h2) + '. ' + str(l1 * w1 * h1) + ' + ' + str(l2 * w2 * h2) + ' = ' + str(V) + '.',
             miss={str(l1 * w1 * h1): 'That is only the orange prism. Add the blue one too.', str(l2 * w2 * h2): 'That is only the blue prism. Add the orange one too.', str((l1 + l2) * w1 * max(h1, h2)): 'You treated it as one big box. The two parts have different heights, so find each volume and add.'})

@gen('vol_real')
def _(r):
    n = pick(r, NAMES); thing, u = pick(r, [('fish tank', 'inches'), ('toy chest', 'inches'), ('storage box', 'cm'), ('sandbox', 'feet'), ('planter box', 'inches')])
    l, w, h = r.randint(8, 30), r.randint(6, 20), r.randint(4, 15)
    return Q(n + '’s ' + thing + ' is ' + str(l) + ' ' + u + ' long, ' + str(w) + ' ' + u + ' wide and ' + str(h) + ' ' + u + ' tall. How much space is inside?', Fr(l * w * h), unit='cubic ' + u, fig=prism_fig(l, w, h, cubes=False, labels=[str(l), str(w), str(h)]),
             hint='Space inside = volume = length × width × height.', why=str(l) + ' × ' + str(w) + ' = ' + str(l * w) + '. ' + str(l * w) + ' × ' + str(h) + ' = ' + str(l * w * h) + '.', miss={str(l + w + h): 'You added. Volume multiplies the three sides.', str(l * w): 'That is the bottom only. Multiply by the height.'})

@gen('vol_compare')
def _(r):
    a = (r.randint(2, 6), r.randint(2, 6), r.randint(2, 6)); b = (r.randint(2, 6), r.randint(2, 6), r.randint(2, 6))
    while a[0] * a[1] * a[2] == b[0] * b[1] * b[2]: b = (r.randint(2, 6), r.randint(2, 6), r.randint(2, 6))
    va, vb = a[0] * a[1] * a[2], b[0] * b[1] * b[2]
    fig = {'iso': {'boxes': [{'l': a[0], 'w': a[1], 'h': a[2], 'color': '#F2A93B', 'labels': list(map(str, a))}, {'l': b[0], 'w': b[1], 'h': b[2], 'x': a[0] + 3, 'color': '#6FA8DC', 'labels': list(map(str, b))}], 'cubes': False, 'size': 18, 'label': 'Two prisms'}}
    return choice('Prism A (orange) is ' + '×'.join(map(str, a)) + '. Prism B (blue) is ' + '×'.join(map(str, b)) + '. Which has the <b>greater volume</b>?', ['Prism A, ' + str(va) + ' cubic units', 'Prism B, ' + str(vb) + ' cubic units', 'They are the same'], 0 if va > vb else 1,
                  {0: 'Prism A is ' + str(va) + ', Prism B is ' + str(vb) + '. Compare the two volumes again.', 1: 'Prism A is ' + str(va) + ', Prism B is ' + str(vb) + '. Compare the two volumes again.', 2: 'Multiply each prism’s three sides. The volumes are different.'}, fig=fig,
                  hint='Find both volumes (length × width × height). A taller or longer prism is not always bigger!', why='A: ' + str(va) + '. B: ' + str(vb) + '. ' + ('A' if va > vb else 'B') + ' is bigger.')

# ---- Order of operations ----
@gen('oo_eval')
def _(r):
    k = r.randint(0, 3); a, b, c = r.randint(2, 9), r.randint(2, 9), r.randint(2, 9)
    if k == 0: e, v, wrong = str(a) + ' + ' + str(b) + ' × ' + str(c), a + b * c, {str((a + b) * c): 'You added first. Multiply before you add: ' + str(b) + ' × ' + str(c) + ' first.'}
    elif k == 1: e, v, wrong = '(' + str(a) + ' + ' + str(b) + ') × ' + str(c), (a + b) * c, {str(a + b * c): 'The parentheses come first! Add ' + str(a) + ' + ' + str(b) + ' before you multiply.'}
    elif k == 2: e, v, wrong = str(a * b) + ' ÷ ' + str(b) + ' + ' + str(c), a + c, {str(a * b // (b + c)) if (b + c) and a * b % (b + c) == 0 else '-1': 'Divide before you add.'}
    else: e, v, wrong = str(a) + ' × ' + str(b) + ' − ' + str(c), a * b - c, {str(a * (b - c)) if b > c else '-1': 'Multiply first. Then subtract.'}
    return Q('Find the value: <b>' + e + '</b>', Fr(v), hint='Parentheses first. Then × and ÷ from left to right. Then + and − from left to right.', why=e + ' = ' + str(v) + '.', miss={kk: vv for kk, vv in wrong.items() if kk != '-1'})

@gen('oo_words')
def _(r):
    a, b, c = r.randint(2, 9), r.randint(2, 9), r.randint(2, 9)
    k = r.randint(0, 2)
    if k == 0: q, ch, right = 'Which expression means “add ' + str(a) + ' and ' + str(b) + ', then multiply by ' + str(c) + '”?', ['(' + str(a) + ' + ' + str(b) + ') × ' + str(c), str(a) + ' + ' + str(b) + ' × ' + str(c), str(a) + ' + (' + str(b) + ' × ' + str(c) + ')'], 0
    elif k == 1: q, ch, right = 'Which expression means “' + str(c) + ' times the difference of ' + str(a + b) + ' and ' + str(b) + '”?', [str(c) + ' × ' + str(a + b) + ' − ' + str(b), str(c) + ' × (' + str(a + b) + ' − ' + str(b) + ')', '(' + str(c) + ' × ' + str(a + b) + ') − ' + str(b)], 1
    else: q, ch, right = 'Which expression means “subtract ' + str(b) + ' from the product of ' + str(a) + ' and ' + str(c) + '”?', [str(a) + ' × (' + str(c) + ' − ' + str(b) + ')', str(a) + ' × ' + str(c) + ' − ' + str(b), str(b) + ' − ' + str(a) + ' × ' + str(c)], 1
    notes = {i: 'Read the words in order. The part that happens FIRST goes inside parentheses.' for i in range(3) if i != right}
    return choice(q, ch, right, notes, hint='“Then” tells you what comes second. Put the first step in parentheses.', why=ch[right] + ' does the first step inside the parentheses.')

@gen('oo_parens')
def _(r):
    a, b, c = r.randint(2, 9), r.randint(2, 9), r.randint(2, 9)
    target = (a + b) * c
    return choice('Where do the parentheses go to make this true?<br><b>' + str(a) + ' + ' + str(b) + ' × ' + str(c) + ' = ' + str(target) + '</b>', ['(' + str(a) + ' + ' + str(b) + ') × ' + str(c), str(a) + ' + (' + str(b) + ' × ' + str(c) + ')', 'No parentheses are needed'], 0,
                  {1: 'That equals ' + str(a + b * c) + ', the same as no parentheses. Try adding first.', 2: 'Without parentheses it equals ' + str(a + b * c) + ', not ' + str(target) + '.'}, hint='Try each way. Which one gives ' + str(target) + '?', why='(' + str(a) + ' + ' + str(b) + ') = ' + str(a + b) + ', and ' + str(a + b) + ' × ' + str(c) + ' = ' + str(target) + '.')

@gen('oo_compare')
def _(r):
    a, b = r.randint(2, 9), r.randint(2, 9); c = r.randint(2, 5)
    e1 = str(c) + ' × (' + str(a) + ' + ' + str(b) + ')'; e2 = str(a) + ' + ' + str(b)
    return choice('Without finding the values, how does <b>' + e1 + '</b> compare to <b>' + e2 + '</b>?', [e1 + ' is ' + str(c) + ' times as big', e1 + ' is ' + str(c) + ' more', 'They are equal'], 0,
                  {1: 'Multiplying by ' + str(c) + ' makes it ' + str(c) + ' TIMES as big, not ' + str(c) + ' more.', 2: 'One of them is multiplied by ' + str(c) + ', so they are not equal.'}, hint='The parentheses hold ' + e2 + '. Then the whole thing is multiplied by ' + str(c) + '.', why=e1 + ' is ' + str(c) + ' groups of (' + e2 + '), so it is ' + str(c) + ' times as big.')

# ---- fractions basics ----
@gen('frac_equiv')
def _(r):
    n, d = r.randint(1, 5), r.randint(2, 8)
    while n >= d: n, d = r.randint(1, 5), r.randint(2, 8)
    k = r.randint(2, 4)
    return Q('Which fraction with a denominator of <b>' + str(d * k) + '</b> is equal to ' + fx(n, d) + '?', str(n * k) + '/' + str(d * k), ph='like 6/8', fig={'strip': {'parts': d, 'shaded': n, 'label': str(n) + ' of ' + str(d) + ' parts shaded'}},
             hint='Multiply the top AND the bottom by the same number. ' + str(d) + ' × ? = ' + str(d * k) + '.', why=str(d) + ' × ' + str(k) + ' = ' + str(d * k) + ', so multiply the top by ' + str(k) + ' too: ' + str(n * k) + '/' + str(d * k) + '.', miss={str(n) + '/' + str(d * k): 'You changed only the bottom. Multiply the top by ' + str(k) + ' too.'})

@gen('frac_simplest')
def _(r):
    n, d = r.randint(1, 5), r.randint(2, 6); k = r.randint(2, 5)
    while n >= d: n, d = r.randint(1, 5), r.randint(2, 6)
    f = Fr(n, d)
    return Q('Write ' + fx(f.numerator * k, f.denominator * k) + ' in <b>simplest form</b>.', f, hint='Find a number that divides both the top and the bottom. Keep going until only 1 divides both.', why='Divide the top and bottom by ' + str(k) + ': ' + tx(f) + '.', miss={str(f.numerator) + '/' + str(f.denominator * k): 'You divided only the top. Divide the bottom by the same number.'})

@gen('frac_mixed')
def _(r):
    w, n, d = r.randint(1, 4), r.randint(1, 5), r.randint(2, 6)
    while n >= d: n, d = r.randint(1, 5), r.randint(2, 6)
    N = w * d + n; f = Fr(N, d)   # N stays unsimplified so the question, key and steps match
    if r.random() < 0.5:
        return Q('Write ' + fx(N, d) + ' as a <b>mixed number</b>.', f, ph='like 2 1/3', fig={'strip': {'parts': d, 'shaded': N, 'wholes': w + 1, 'label': str(N) + ' pieces, each ' + str(d) + ' to a whole'}}, hint='How many whole groups of ' + str(d) + ' fit in ' + str(N) + '? The leftover is the fraction part.', why=str(N) + ' ÷ ' + str(d) + ' = ' + str(w) + ' with ' + str(n) + ' left: ' + tx(f) + '.', miss={str(w): 'That is only the whole number part. Include the leftover ' + str(n) + '/' + str(d) + '.'})
    return Q('Write ' + str(w) + ' ' + fx(n, d) + ' as a fraction greater than 1 (an improper fraction).', str(N) + '/' + str(d), ph='like 7/3', hint='Each whole is ' + str(d) + ' pieces. Multiply ' + str(w) + ' × ' + str(d) + ', then add the ' + str(n) + ' extra pieces.', why=str(w) + ' × ' + str(d) + ' = ' + str(w * d) + '. ' + str(w * d) + ' + ' + str(n) + ' = ' + str(N) + ', so ' + str(N) + '/' + str(d) + '.', miss={str(w + n) + '/' + str(d): 'You added the whole number to the top. Multiply the whole number by the denominator first.'})

# ---- fractions as division ----
@gen('share')
def _(r):
    a, b = r.randint(1, 7), pick(r, NF3_D)
    while a % b == 0: a, b = r.randint(1, 7), pick(r, NF3_D)
    food = pick(r, FOODS)
    return Q(str(b) + ' friends share ' + str(a) + ' ' + plural(a, food) + ' equally. How much does each friend get?', Fr(a, b), unit=plural(2, food) if Fr(a, b) > 1 else food, ph='a fraction', fig={'groups': {'groups': a, 'each': b, 'label': str(a) + ' wholes, each cut into ' + str(b) + ' parts'}},
             hint='Cut each ' + food + ' into ' + str(b) + ' equal parts. Each friend gets one part from every ' + food + '.', why='Each friend gets 1/' + str(b) + ' of each of the ' + str(a) + ' ' + plural(a, food) + ': ' + str(a) + ' × 1/' + str(b) + ' = ' + tx(Fr(a, b)) + '. Sharing is division: ' + str(a) + ' ÷ ' + str(b) + ' = ' + str(a) + '/' + str(b) + '.',
             miss={str(b) + '/' + str(a): 'That is upside down. The number of things shared (' + str(a) + ') goes on top. The number of people (' + str(b) + ') goes on the bottom.'})

@gen('div_is_frac')
def _(r):
    a, b = r.randint(1, 9), pick(r, NF3_D)
    while a == b: a = r.randint(1, 9)
    k = r.randint(0, 1)
    if k == 0: return Q('Write <b>' + str(a) + ' ÷ ' + str(b) + '</b> as a fraction.', Fr(a, b), ph='a fraction', hint='The first number goes on top. The number you divide by goes on the bottom.', why=str(a) + ' ÷ ' + str(b) + ' = ' + str(a) + '/' + str(b) + ' = ' + tx(Fr(a, b)) + '.', miss={str(b) + '/' + str(a): 'Upside down! ' + str(a) + ' ÷ ' + str(b) + ' puts ' + str(a) + ' on top.'})
    return choice('Which division expression equals ' + fx(a, b) + '?', [str(a) + ' ÷ ' + str(b), str(b) + ' ÷ ' + str(a), str(a) + ' × ' + str(b)], 0, {1: 'That is ' + str(b) + '/' + str(a) + ', upside down.', 2: 'A fraction is a division, not a multiplication.'}, hint='A fraction is the top divided by the bottom.', why=fx(a, b) + ' means ' + str(a) + ' ÷ ' + str(b) + '.')

@gen('share_story')
def _(r):
    a, b = r.randint(2, 9), pick(r, NF3_D[:6])
    while a % b == 0 or a < b: a, b = r.randint(2, 9), pick(r, NF3_D[:6])
    item, u = pick(r, [('ribbon', 'feet'), ('rope', 'meters'), ('juice', 'liters'), ('clay', 'pounds'), ('wire', 'yards')])
    f = Fr(a, b)
    return Q(pick(r, NAMES) + ' cuts ' + str(a) + ' ' + u + ' of ' + item + ' into ' + str(b) + ' equal pieces. How long is each piece?', f, unit=u, ph='a fraction or mixed number', fig={'strip': {'parts': b, 'shaded': b, 'wholes': 1, 'label': 'A strip cut into ' + str(b) + ' equal pieces'}},
             hint='Equal pieces means divide: ' + str(a) + ' ÷ ' + str(b) + '. A division can be written as a fraction.', why=str(a) + ' ÷ ' + str(b) + ' = ' + str(a) + '/' + str(b) + ' = ' + tx(f) + ' ' + u + '.', miss={str(b) + '/' + str(a): 'Upside down. The ' + str(a) + ' ' + u + ' is being split, so ' + str(a) + ' goes on top.', str(a * b): 'You multiplied. Cutting into equal pieces is division.'})

@gen('frac_of_whole')
def _(r):
    d = pick(r, NF3_D[:7]); n = r.randint(1, d - 1); W = d * r.randint(2, 6)
    item = pick(r, ITEMS)
    return Q('What is ' + fx(n, d) + ' of ' + str(W) + '?', Fr(n * W, d), fig={'groups': {'groups': d, 'each': W // d, 'label': str(W) + ' split into ' + str(d) + ' equal groups'}}, hint='Split ' + str(W) + ' into ' + str(d) + ' equal groups. Then take ' + str(n) + ' of the groups.', why=str(W) + ' ÷ ' + str(d) + ' = ' + str(W // d) + ' in each group. ' + str(n) + ' ' + plural(n, 'group') + ': ' + str(n) + ' × ' + str(W // d) + ' = ' + str(n * W // d) + '.',
             miss={str(W // d): 'That is only ONE group (1/' + str(d) + '). You need ' + str(n) + ' groups.', str(W * d // n) if (W * d) % n == 0 else '-1': 'You divided by the top. Divide by the bottom (' + str(d) + ') and multiply by the top (' + str(n) + ').'})

@gen('whole_times_frac')
def _(r):
    W = r.randint(2, 9); d = pick(r, NF3_D); n = r.randint(1, d - 1)
    f = Fr(W * n, d)
    return Q('Find <b>' + str(W) + ' × ' + fx(n, d) + '</b>.', f, ph='a fraction or mixed number', fig={'strip': {'parts': d, 'shaded': n, 'wholes': 1, 'label': str(n) + '/' + str(d) + ' shaded'}}, hint=str(W) + ' × ' + str(n) + '/' + str(d) + ' means ' + str(W) + ' groups of ' + str(n) + '/' + str(d) + '. Multiply the top by ' + str(W) + '. The bottom stays the same.', why=str(W) + ' × ' + str(n) + ' = ' + str(W * n) + ', so ' + str(W * n) + '/' + str(d) + ' = ' + tx(f) + '.',
             miss={str(W * n) + '/' + str(W * d): 'You multiplied the bottom too. Only the top changes when you multiply by a whole number.', str(n) + '/' + str(W * d): 'You multiplied the bottom. Multiply the TOP by ' + str(W) + '.'})

@gen('frac_story')
def _(r):
    n = pick(r, NAMES); d = r.randint(2, 6); a = r.randint(1, d - 1); k = r.randint(2, 8)
    thing, u = pick(r, [('water', 'liter'), ('flour', 'cup'), ('ribbon', 'yard'), ('paint', 'gallon')])
    f = Fr(a * k, d)
    return Q(n + ' uses ' + fx(a, d) + ' ' + u + ' of ' + thing + ' for each batch. How much ' + thing + ' is needed for ' + str(k) + ' batches?', f, unit=plural(2, u), ph='a fraction or mixed number', hint=str(k) + ' batches means ' + str(k) + ' groups of ' + str(a) + '/' + str(d) + '. Multiply.', why=str(k) + ' × ' + str(a) + '/' + str(d) + ' = ' + str(a * k) + '/' + str(d) + ' = ' + tx(f) + '.', miss={str(a) + '/' + str(d * k): 'You multiplied the bottom. Multiply the top by ' + str(k) + '.', tx(Fr(a, d) + k): 'You added ' + str(k) + '. Groups of the same amount means multiply.'})

@gen('frac_of_set')
def _(r):
    d = r.randint(2, 6); n = r.randint(1, d - 1); W = d * r.randint(2, 5); item = pick(r, ITEMS)
    return Q('There are ' + str(W) + ' ' + item + '. ' + fx(n, d) + ' of them are red. How many ' + item + ' are red?', Fr(n * W, d), fig={'groups': {'groups': d, 'each': W // d, 'label': str(W) + ' ' + item + ' in ' + str(d) + ' equal groups'}}, hint='Make ' + str(d) + ' equal groups. Count ' + str(n) + ' of the groups.', why=str(W) + ' ÷ ' + str(d) + ' = ' + str(W // d) + '. ' + str(n) + ' × ' + str(W // d) + ' = ' + str(n * W // d) + '.', miss={str(W // d): 'That is one group. Take ' + str(n) + ' groups.', str(W - n): 'You subtracted ' + str(n) + '. Find ' + str(n) + ' out of every ' + str(d) + ' instead.'})

# ---- fraction × fraction ----
@gen('frac_x_frac_area')
def _(r):
    b, d = pick(r, MODEL_D), pick(r, MODEL_D); a, c = r.randint(1, b - 1), r.randint(1, d - 1)   # NC.5.NF.4 models: denominators 2, 3, 4
    f = Fr(a * c, b * d)
    return Q('Use the area model. What is ' + fx(a, b) + ' of ' + fx(c, d) + '?', f, ph='a fraction', fig={'area': {'a': a, 'b': b, 'c': c, 'd': d, 'label': 'Area model: ' + str(a) + '/' + str(b) + ' of the width and ' + str(c) + '/' + str(d) + ' of the height; the green part is the answer'}},
             hint='Count the green parts (top). Count ALL the small parts in the square (bottom).', why='Green = ' + str(a) + ' × ' + str(c) + ' = ' + str(a * c) + ' parts. Whole = ' + str(b) + ' × ' + str(d) + ' = ' + str(b * d) + ' parts. ' + str(a * c) + '/' + str(b * d) + (' = ' + tx(f) if tx(f) != str(a * c) + '/' + str(b * d) else '') + '.',
             miss={str(a * c) + '/' + str(b + d): 'You added the bottoms. Multiply them: ' + str(b) + ' × ' + str(d) + '.', str(a + c) + '/' + str(b * d): 'You added the tops. Multiply them: ' + str(a) + ' × ' + str(c) + '.', str(a + c) + '/' + str(b + d): 'You added tops and bottoms. Multiply top × top and bottom × bottom.'})

@gen('unit_x_unit')
def _(r):
    b, d = pick(r, [2, 3, 4, 5, 6, 8, 10]), pick(r, [2, 3, 4, 5, 6, 8, 10])
    return Q('Find <b>' + fx(1, b) + ' × ' + fx(1, d) + '</b>.', Fr(1, b * d), ph='a fraction', hint='One piece of one piece. Multiply the bottoms: ' + str(b) + ' × ' + str(d) + '.', why='1 × 1 = 1 on top. ' + str(b) + ' × ' + str(d) + ' = ' + str(b * d) + ' on the bottom: 1/' + str(b * d) + '.', miss={'1/' + str(b + d): 'You added the bottoms. Multiply them.', '2/' + str(b * d): 'The tops are 1 × 1 = 1, not 1 + 1.'})

@gen('frac_x_frac')
def _(r):
    b, d = pick(r, [2, 3, 4, 5, 6, 8]), pick(r, [2, 3, 4, 5, 6, 8]); a, c = r.randint(1, b - 1), r.randint(1, d - 1)
    f = Fr(a * c, b * d)
    return Q('Find <b>' + fx(a, b) + ' × ' + fx(c, d) + '</b>.', f, ph='a fraction', hint='Multiply the tops. Multiply the bottoms.', why=str(a) + ' × ' + str(c) + ' = ' + str(a * c) + '. ' + str(b) + ' × ' + str(d) + ' = ' + str(b * d) + '. The answer is ' + str(a * c) + '/' + str(b * d) + (' = ' + tx(f) if f != Fr(a * c, b * d) or f.numerator != a * c else '') + '.',
             miss={str(a * c) + '/' + str(b + d): 'You added the bottoms. Multiply them.', str(a + c) + '/' + str(b * d): 'You added the tops. Multiply them.', str(a + c) + '/' + str(b + d): 'You added. Multiply top × top and bottom × bottom.', str(a * d) + '/' + str(b * c): 'You multiplied crosswise. Keep tops with tops and bottoms with bottoms.'})

@gen('area_frac_sides')
def _(r):
    b, d = pick(r, MODEL_D), pick(r, MODEL_D); a, c = r.randint(1, b - 1), r.randint(1, d - 1)
    u = pick(r, ['foot', 'meter', 'yard', 'inch']); f = Fr(a * c, b * d)
    return Q('A rectangle is ' + fx(a, b) + ' ' + u + ' wide and ' + fx(c, d) + ' ' + u + ' tall. What is its <b>area</b>?', f, unit='square ' + {'foot': 'feet', 'inch': 'inches'}.get(u, u + 's'), ph='a fraction', fig={'rect': {'w': tx(Fr(a, b)) + ' ' + u, 'h': tx(Fr(c, d)) + ' ' + u, 'ratio': 1.6, 'label': 'A rectangle'}}, hint='Area = width × height. Multiply the two fractions.', why=str(a) + '/' + str(b) + ' × ' + str(c) + '/' + str(d) + ' = ' + str(a * c) + '/' + str(b * d) + (' = ' + tx(f) if tx(f) != str(a * c) + '/' + str(b * d) else '') + '.', miss={tx(Fr(a, b) + Fr(c, d)): 'You added the sides. Area multiplies width × height.', str(a * c) + '/' + str(b + d): 'You added the bottoms. Multiply them.'})

@gen('mixed_x')
def _(r):
    w = r.randint(1, 3); d = pick(r, MODEL_D); n = r.randint(1, d - 1); W = r.randint(2, 6)
    m = Fr(w * d + n, d); N = w * d + n; k = r.randint(0, 1)   # N: unsimplified top for the steps
    if k == 0:
        return Q('Find <b>' + str(W) + ' × ' + str(w) + ' ' + fx(n, d) + '</b>.', m * W, ph='a mixed number', hint='Change ' + str(w) + ' ' + str(n) + '/' + str(d) + ' to a fraction greater than 1 first (' + str(w) + ' × ' + str(d) + ' + ' + str(n) + ' on top). Then multiply the top by ' + str(W) + '.', why=str(w) + ' ' + str(n) + '/' + str(d) + ' = ' + str(N) + '/' + str(d) + '. ' + str(W) + ' × ' + str(N) + '/' + str(d) + ' = ' + str(W * N) + '/' + str(d) + ' = ' + tx(m * W) + '.', miss={tx(Fr(W * w) + Fr(n, d)): 'You multiplied only the whole number. The fraction part gets multiplied by ' + str(W) + ' too.', tx(Fr(W * n, d) + w): 'You multiplied only the fraction part. The whole number ' + str(w) + ' gets multiplied by ' + str(W) + ' too.'})
    e = r.randint(2, 4); g = r.randint(1, e - 1)
    return Q('Find <b>' + str(w) + ' ' + fx(n, d) + ' × ' + fx(g, e) + '</b>.', m * Fr(g, e), ph='a fraction or mixed number', hint='Change the mixed number to a fraction greater than 1 first. Then multiply tops and bottoms.', why=str(w) + ' ' + str(n) + '/' + str(d) + ' = ' + str(N) + '/' + str(d) + '. ' + str(N) + '/' + str(d) + ' × ' + str(g) + '/' + str(e) + ' = ' + str(N * g) + '/' + str(d * e) + ' = ' + tx(m * Fr(g, e)) + '.', miss={tx(Fr(w * g, e) + Fr(n * g, d * e)) if False else tx(w * Fr(g, e)): 'You only multiplied the whole number ' + str(w) + '. Change the mixed number to a fraction first.'})

@gen('scaling')
def _(r):
    a = r.randint(2, 12); d = r.randint(2, 6); n = r.randint(1, d - 1); k = r.randint(0, 1)
    if k == 0:
        return choice('Without multiplying: is <b>' + str(a) + ' × ' + fx(n, d) + '</b> greater than, less than, or equal to ' + str(a) + '?', ['Less than ' + str(a), 'Greater than ' + str(a), 'Equal to ' + str(a)], 0, {1: str(n) + '/' + str(d) + ' is less than 1. Multiplying by a number less than 1 makes the answer SMALLER.', 2: 'Only multiplying by 1 keeps a number the same. ' + str(n) + '/' + str(d) + ' is not 1.'}, hint='Is ' + str(n) + '/' + str(d) + ' less than 1, equal to 1, or more than 1?', why='Taking ' + str(n) + '/' + str(d) + ' of ' + str(a) + ' is less than all of ' + str(a) + '.')
    m = Fr(d + n, d); mn = d + n
    return choice('Without multiplying: is <b>' + str(a) + ' × ' + fx(mn, d) + '</b> greater than, less than, or equal to ' + str(a) + '?', ['Greater than ' + str(a), 'Less than ' + str(a), 'Equal to ' + str(a)], 0, {1: str(mn) + '/' + str(d) + ' is MORE than 1 (it is ' + tx(m) + '). Multiplying by more than 1 makes the answer bigger.', 2: 'Only multiplying by 1 keeps a number the same.'}, hint='Is ' + str(mn) + '/' + str(d) + ' more than 1 whole?', why=str(mn) + '/' + str(d) + ' = ' + tx(m) + ', more than 1 whole. So the product is bigger than ' + str(a) + '.')

# ---- fraction division ----
@gen('whole_div_unit')
def _(r):
    W = r.randint(2, 6); d = pick(r, NF3_D[:6])
    thing, u, u1, part = pick(r, [('ribbon', 'yards', 'yard', 'pieces'), ('rope', 'feet', 'foot', 'pieces'), ('clay', 'pounds', 'pound', 'balls'), ('juice', 'liters', 'liter', 'servings'), ('fabric', 'meters', 'meter', 'strips')])
    return Q(pick(r, NAMES) + ' has ' + str(W) + ' ' + u + ' of ' + thing + '. How many ' + fx(1, d) + '-' + u1 + ' ' + part + ' can be made?', Fr(W * d), unit=part, fig={'strip': {'parts': d, 'shaded': 0, 'wholes': W, 'label': str(W) + ' wholes, each cut into ' + str(d) + ' pieces'}},
             hint='Each whole has ' + str(d) + ' pieces of size 1/' + str(d) + '. How many pieces in ' + str(W) + ' wholes?', why=str(W) + ' ÷ 1/' + str(d) + ' = ' + str(W) + ' × ' + str(d) + ' = ' + str(W * d) + '. Dividing by a unit fraction makes a bigger number because the pieces are small.',
             miss={tx(Fr(W, d)): 'You divided ' + str(W) + ' by ' + str(d) + '. Dividing by 1/' + str(d) + ' asks how many SMALL pieces fit, so the answer is bigger than ' + str(W) + '.', str(W + d): 'You added. Count the pieces: ' + str(d) + ' in every whole.'})

@gen('unit_div_whole')
def _(r):
    d = r.randint(2, 6); W = r.randint(2, 5); food = pick(r, FOODS)
    return Q(fx(1, d) + ' of a ' + food + ' is left. ' + str(W) + ' friends share it equally. How much of the whole ' + food + ' does each friend get?', Fr(1, d * W), ph='a fraction', fig={'area': {'a': 1, 'b': d, 'c': 1, 'd': W, 'label': '1/' + str(d) + ' of the whole, split into ' + str(W) + ' equal parts'}},
             hint='Cut the 1/' + str(d) + ' piece into ' + str(W) + ' equal parts. How many of those parts make the whole ' + food + '?', why='1/' + str(d) + ' ÷ ' + str(W) + ' = 1/' + str(d * W) + '. The piece gets cut into ' + str(W) + ' parts, so ' + str(d) + ' × ' + str(W) + ' = ' + str(d * W) + ' parts fill the whole.',
             miss={str(W) + '/' + str(d): 'You multiplied the top. Sharing makes each part SMALLER: multiply the bottom.', '1/' + str(d + W): 'You added. Multiply the bottom: ' + str(d) + ' × ' + str(W) + '.'})

@gen('div_story_pick')
def _(r):
    d = r.randint(2, 6); W = r.randint(2, 6)
    k = r.randint(0, 1)
    if k == 0: q, right = 'Which story matches <b>' + str(W) + ' ÷ ' + fx(1, d) + '</b>?', 0
    else: q, right = 'Which story matches <b>' + fx(1, d) + ' ÷ ' + str(W) + '</b>?', 1
    ch = [str(W) + ' pounds of clay are cut into ' + fx(1, d) + '-pound balls. How many balls?', fx(1, d) + ' pound of clay is shared by ' + str(W) + ' people. How much does each get?', str(W) + ' people each get ' + fx(1, d) + ' pound of clay. How much clay in all?']
    return choice(q, ch, right, {0: 'This story starts with ' + str(W) + ' wholes and asks how many ' + str(1) + '/' + str(d) + '-size pieces fit: that is ' + str(W) + ' ÷ 1/' + str(d) + '.', 1: 'This story starts with 1/' + str(d) + ' and splits it into ' + str(W) + ' shares: that is 1/' + str(d) + ' ÷ ' + str(W) + '.', 2: 'This story puts ' + str(W) + ' groups of 1/' + str(d) + ' together: that is multiplication, ' + str(W) + ' × 1/' + str(d) + '.'}, hint='The first number in a division is the amount you START with.', why=ch[right])

@gen('mult_div_related')
def _(r):
    d = pick(r, NF3_D[:6]); W = r.randint(2, 6); k = r.randint(0, 1)
    if k == 0: return Q(str(W) + ' ÷ ' + fx(1, d) + ' = ?  Think: ? × ' + fx(1, d) + ' = ' + str(W) + '.', Fr(W * d), hint='How many 1/' + str(d) + ' pieces make ' + str(W) + ' wholes? Each whole has ' + str(d) + '.', why=str(W * d) + ' × 1/' + str(d) + ' = ' + str(W) + ', so ' + str(W) + ' ÷ 1/' + str(d) + ' = ' + str(W * d) + '.', miss={tx(Fr(W, d)): 'Check: ' + tx(Fr(W, d)) + ' × 1/' + str(d) + ' is not ' + str(W) + '. The answer must be bigger than ' + str(W) + '.'})
    return Q(fx(1, d) + ' ÷ ' + str(W) + ' = ?  Think: ? × ' + str(W) + ' = ' + fx(1, d) + '.', Fr(1, d * W), ph='a fraction', hint='What fraction, taken ' + str(W) + ' times, makes 1/' + str(d) + '?', why='1/' + str(d * W) + ' × ' + str(W) + ' = ' + str(W) + '/' + str(d * W) + ' = 1/' + str(d) + '.', miss={str(W) + '/' + str(d): 'Check: ' + str(W) + '/' + str(d) + ' × ' + str(W) + ' is bigger than 1/' + str(d) + '. Sharing makes a smaller piece.'})

@gen('frac_div_context')
def _(r):
    k = r.randint(0, 1); d = pick(r, NF3_D[:6]); W = r.randint(2, 6); n = pick(r, NAMES)
    if k == 0:
        thing, u = pick(r, [('lemonade', 'liters', 'cups'), ('trail mix', 'pounds', 'bags'), ('ribbon', 'yards', 'bows')])[0:2], None
        t, uu, part = pick(r, [('lemonade', 'liters', 'cup'), ('trail mix', 'pounds', 'bag'), ('ribbon', 'yards', 'bow')])
        return Q(n + ' has ' + str(W) + ' ' + uu + ' of ' + t + '. Each ' + part + ' uses ' + fx(1, d) + ' ' + uu[:-1] + '. How many ' + part + 's can ' + n + ' make?', Fr(W * d), unit=part + 's', hint='Start with ' + str(W) + '. How many 1/' + str(d) + '-size pieces fit? Multiply ' + str(W) + ' × ' + str(d) + '.', why=str(W) + ' ÷ 1/' + str(d) + ' = ' + str(W * d) + '.', miss={tx(Fr(W, d)): 'You divided by ' + str(d) + '. Each whole holds ' + str(d) + ' pieces of size 1/' + str(d) + ', so the answer is bigger than ' + str(W) + '.'})
    t = pick(r, ['pizza', 'pan of brownies', 'bag of beads', 'jug of paint'])
    return Q(fx(1, d) + ' of a ' + t + ' is shared equally by ' + str(W) + ' people. How much of the whole ' + t + ' does each person get?', Fr(1, d * W), ph='a fraction', hint='Sharing 1/' + str(d) + ' among ' + str(W) + ' people: each part is 1/' + str(W) + ' of 1/' + str(d) + '.', why='1/' + str(d) + ' ÷ ' + str(W) + ' = 1/' + str(d * W) + '.', miss={str(W) + '/' + str(d): 'Sharing makes SMALLER pieces. Multiply the bottom by ' + str(W) + '.'})

@gen('mult_or_div')
def _(r):
    d = r.randint(2, 6); W = r.randint(2, 8); k = r.randint(0, 2)
    if k == 0: q, ch, right = str(W) + ' bags each hold ' + fx(1, d) + ' pound of nuts. How many pounds in all?', [str(W) + ' × ' + fx(1, d), str(W) + ' ÷ ' + fx(1, d), fx(1, d) + ' ÷ ' + str(W)], 0
    elif k == 1: q, ch, right = str(W) + ' pounds of nuts are put in ' + fx(1, d) + '-pound bags. How many bags?', [str(W) + ' × ' + fx(1, d), str(W) + ' ÷ ' + fx(1, d), fx(1, d) + ' ÷ ' + str(W)], 1
    else: q, ch, right = fx(1, d) + ' pound of nuts is split into ' + str(W) + ' equal bags. How much in each bag?', [str(W) + ' × ' + fx(1, d), str(W) + ' ÷ ' + fx(1, d), fx(1, d) + ' ÷ ' + str(W)], 2
    return choice('Which expression solves this? ' + q, ch, right, {0: 'Multiplying puts equal groups TOGETHER. Does this story put groups together?', 1: str(W) + ' ÷ 1/' + str(d) + ' starts with ' + str(W) + ' wholes and cuts them into 1/' + str(d) + '-size pieces.', 2: '1/' + str(d) + ' ÷ ' + str(W) + ' starts with 1/' + str(d) + ' and shares it ' + str(W) + ' ways.'}, hint='What do you START with? Are you putting groups together (×) or splitting (÷)?', why=ch[right] + ' matches the story.')

@gen('recipe')
def _(r):
    d = r.randint(2, 4); n = r.randint(1, d - 1); k = r.choice([2, 3, 4]); half = r.random() < 0.4
    ing = pick(r, ['flour', 'sugar', 'milk', 'oats', 'rice'])
    if half: return Q('A recipe uses ' + fx(n, d) + ' cup of ' + ing + '. ' + pick(r, NAMES) + ' makes <b>half</b> the recipe. How much ' + ing + ' is needed?', Fr(n, 2 * d), unit='cup', ph='a fraction', hint='Half of a fraction: multiply by 1/2 (double the bottom).', why='1/2 × ' + str(n) + '/' + str(d) + ' = ' + str(n) + '/' + str(2 * d) + ' = ' + tx(Fr(n, 2 * d)) + '.', miss={str(2 * n) + '/' + str(d): 'That is double. Half means multiply by 1/2.'})
    return Q('A recipe uses ' + fx(n, d) + ' cup of ' + ing + '. ' + pick(r, NAMES) + ' makes the recipe <b>' + str(k) + ' times</b>. How much ' + ing + ' is needed?', Fr(n * k, d), unit='cups', ph='a fraction or mixed number', hint=str(k) + ' times means ' + str(k) + ' × ' + str(n) + '/' + str(d) + '. Multiply the top.', why=str(k) + ' × ' + str(n) + '/' + str(d) + ' = ' + str(n * k) + '/' + str(d) + ' = ' + tx(Fr(n * k, d)) + '.', miss={str(n) + '/' + str(d * k): 'You multiplied the bottom. Multiply the top by ' + str(k) + '.'})

# ---- Unit 4: multi-digit ----
@gen('mult_estimate')
def _(r):
    a, b = r.randint(21, 99), r.randint(3, 9)
    ra = round(a, -1); est = ra * b
    return choice('About how much is <b>' + str(a) + ' × ' + str(b) + '</b>? Pick the best estimate.', [str(est), str(est * 10), str(est // 10 if est % 10 == 0 else est // 10 * 1)], 0, {1: 'That is 10 times too big. ' + str(a) + ' is about ' + str(ra) + ', and ' + str(ra) + ' × ' + str(b) + ' = ' + str(est) + '.', 2: 'That is too small. ' + str(a) + ' is about ' + str(ra) + ', so think ' + str(ra) + ' × ' + str(b) + '.'}, hint='Round ' + str(a) + ' to the nearest ten. Then multiply.', why=str(a) + ' ≈ ' + str(ra) + '. ' + str(ra) + ' × ' + str(b) + ' = ' + str(est) + '. (The exact answer is ' + str(a * b) + '.)')

@gen('pp_area')
def _(r):
    a, b = r.randint(12, 49), r.randint(3, 9)
    while a % 10 == 0: a = r.randint(12, 49)   # no empty ones part in the picture
    t, o = a // 10 * 10, a % 10
    return Q('Use the area model. What is <b>' + str(a) + ' × ' + str(b) + '</b>?', Fr(a * b), fig={'pp': {'a': [t, o], 'b': [b], 'show': True, 'label': 'Area model: ' + str(t) + ' + ' + str(o) + ' across, ' + str(b) + ' down'}}, hint='Add the two parts: ' + str(t) + ' × ' + str(b) + ' and ' + str(o) + ' × ' + str(b) + '.', why=str(t * b) + ' + ' + str(o * b) + ' = ' + str(a * b) + '.', miss={str(t * b): 'That is only the big part. Add ' + str(o) + ' × ' + str(b) + ' = ' + str(o * b) + '.', str(t * b + o): 'You added ' + str(o) + ' instead of ' + str(o) + ' × ' + str(b) + '.'})

@gen('pp_2x2')
def _(r):
    a, b = r.randint(12, 59), r.randint(12, 49)
    while a % 10 == 0 or b % 10 == 0: a, b = r.randint(12, 59), r.randint(12, 49)   # four real parts, no 0 row
    at, ao, bt, bo = a // 10 * 10, a % 10, b // 10 * 10, b % 10
    show = r.random() < 0.5
    return Q('Use partial products. What is <b>' + str(a) + ' × ' + str(b) + '</b>?', Fr(a * b), fig={'pp': {'a': [at, ao], 'b': [bt, bo], 'show': show, 'label': 'Area model with four parts'}}, hint='Four parts: ' + str(at) + '×' + str(bt) + ', ' + str(at) + '×' + str(bo) + ', ' + str(ao) + '×' + str(bt) + ', ' + str(ao) + '×' + str(bo) + '. Add all four.', why=str(at * bt) + ' + ' + str(at * bo) + ' + ' + str(ao * bt) + ' + ' + str(ao * bo) + ' = ' + str(a * b) + '.', miss={str(at * bt + ao * bo): 'You only used two parts (tens×tens and ones×ones). There are FOUR parts.', str(at * bt): 'That is only the tens × tens part. Add the other three parts.'})

@gen('mult_alg')
def _(r):
    k = r.randint(0, 2)
    if k == 0: a, b = r.randint(123, 987), r.randint(3, 9)
    elif k == 1: a, b = r.randint(23, 98), r.randint(12, 59)
    else: a, b = r.randint(123, 699), r.randint(12, 39)
    return Q('Multiply: <b>' + str(a) + ' × ' + str(b) + '</b>', Fr(a * b), hint='Line up the digits. Multiply by the ones digit first. ' + ('Then multiply by the tens digit (remember the 0). Add the two rows.' if b >= 10 else 'Carry when a product is 10 or more.'), why=str(a) + ' × ' + str(b) + ' = ' + str(a * b) + '.', miss={str(a * (b % 10) + a * (b // 10)) if b >= 10 else '-1': 'When you multiply by the tens digit, the row shifts: write a 0 first.', str(a * b // 10) if a * b % 10 == 0 else '-1': 'Check the number of digits: your answer is 10 times too small.'})

@gen('div_strategy')
def _(r):
    b = r.randint(3, 9); q = r.randint(12, 99); a = b * q
    return Q('Divide: <b>' + str(a) + ' ÷ ' + str(b) + '</b>', Fr(q), hint='Think: ' + str(b) + ' × ? = ' + str(a) + '. Try a friendly number first, like ' + str(b) + ' × ' + str(q // 10 * 10) + ' = ' + str(b * (q // 10 * 10)) + '.', why=str(b) + ' × ' + str(q) + ' = ' + str(a) + ', so ' + str(a) + ' ÷ ' + str(b) + ' = ' + str(q) + '.', miss={str(q + 1): 'Check: ' + str(b) + ' × ' + str(q + 1) + ' = ' + str(b * (q + 1)) + ', too big.', str(q - 1): 'Check: ' + str(b) + ' × ' + str(q - 1) + ' = ' + str(b * (q - 1)) + ', too small.'})

@gen('div_2digit')
def _(r):
    b = r.randint(11, 29); q = r.randint(12, 48); a = b * q
    return Q('Divide: <b>' + str(a) + ' ÷ ' + str(b) + '</b>', Fr(q), hint='Estimate first: ' + str(b) + ' is about ' + str(round(b, -1)) + '. How many ' + str(round(b, -1)) + 's are in ' + str(a) + '? Then check with multiplication.', why=str(b) + ' × ' + str(q) + ' = ' + str(a) + '.', miss={str(q * 10): 'Your answer is 10 times too big. Check: ' + str(b) + ' × ' + str(q * 10) + ' is way more than ' + str(a) + '.'})

@gen('div_4digit')
def _(r):
    b = r.randint(3, 12); q = r.randint(120, 480); a = b * q
    return Q('Divide: <b>' + str(a) + ' ÷ ' + str(b) + '</b>', Fr(q), hint='Break it into pieces: how many ' + str(b) + 's in ' + str(q // 100 * 100 * b) + '? Then keep going with what is left.', why=str(b) + ' × ' + str(q) + ' = ' + str(a) + '.', miss={str(q // 10): 'A digit is missing. Check: ' + str(b) + ' × ' + str(q // 10) + ' = ' + str(b * (q // 10)) + ', too small.'})

@gen('div_remainder')
def _(r):
    b = r.randint(3, 12); q = r.randint(11, 60); rm = r.randint(1, b - 1); a = b * q + rm
    return Q('Divide: <b>' + str(a) + ' ÷ ' + str(b) + '</b>. Write the quotient and the remainder like <b>7 R 2</b>.', None, type='text', accept=[str(q) + ' R ' + str(rm), str(q) + ' r ' + str(rm), str(q) + 'R' + str(rm), str(q) + ' remainder ' + str(rm), str(q) + ' r' + str(rm)], ph='like 7 R 2', hint='Find how many ' + str(b) + 's fit: ' + str(b) + ' × ' + str(q) + ' = ' + str(b * q) + '. What is left over?', why=str(b) + ' × ' + str(q) + ' = ' + str(b * q) + '. ' + str(a) + ' − ' + str(b * q) + ' = ' + str(rm) + ' left over: ' + str(q) + ' R ' + str(rm) + '.')

@gen('remainder_meaning')
def _(r):
    b = r.randint(3, 9); q = r.randint(5, 30); rm = r.randint(1, b - 1); a = b * q + rm
    k = r.randint(0, 2)
    if k == 0: return Q(str(a) + ' students go on a trip. Each van holds ' + str(b) + ' students. How many vans are needed?', Fr(q + 1), unit='vans', hint=str(a) + ' ÷ ' + str(b) + ' = ' + str(q) + ' R ' + str(rm) + '. The ' + str(rm) + ' extra students still need a van!', why=str(q) + ' full vans plus 1 more for the ' + str(rm) + ' left over: ' + str(q + 1) + '.', miss={str(q): 'The remainder is ' + str(rm) + ' students. They still need a van, so round UP.'})
    if k == 1: return Q(str(a) + ' ' + pick(r, ITEMS) + ' are packed ' + str(b) + ' to a box. How many <b>full</b> boxes are there?', Fr(q), unit='boxes', hint=str(a) + ' ÷ ' + str(b) + ' = ' + str(q) + ' R ' + str(rm) + '. The leftover does not fill a box.', why=str(q) + ' full boxes. The ' + str(rm) + ' left over are not a full box.', miss={str(q + 1): 'The last box is not full. The question asks for FULL boxes.'})
    return Q(str(a) + ' ' + pick(r, ITEMS) + ' are shared equally by ' + str(b) + ' kids. How many are <b>left over</b>?', Fr(rm), hint='Divide. The remainder is what is left over.', why=str(a) + ' ÷ ' + str(b) + ' = ' + str(q) + ' R ' + str(rm) + '. ' + str(rm) + (' is' if rm == 1 else ' are') + ' left over.', miss={str(q): 'That is how many each kid gets. The question asks what is LEFT OVER (the remainder).'})

@gen('multistep')
def _(r):
    k = r.randint(0, 1); n = pick(r, NAMES)
    if k == 0:
        boxes, each, give = r.randint(4, 9), r.randint(12, 36), r.randint(10, 60)
        tot = boxes * each
        return Q(n + ' buys ' + str(boxes) + ' boxes of ' + pick(r, ITEMS) + '. Each box has ' + str(each) + '. ' + n + ' gives away ' + str(give) + '. How many are left?', Fr(tot - give), hint='First find the total: ' + str(boxes) + ' × ' + str(each) + '. Then subtract ' + str(give) + '.', why=str(boxes) + ' × ' + str(each) + ' = ' + str(tot) + '. ' + str(tot) + ' − ' + str(give) + ' = ' + str(tot - give) + '.', miss={str(tot): 'That is the total before giving any away. Subtract ' + str(give) + '.', str(boxes * (each - give)) if each > give else '-1': 'Subtract from the total, not from each box.'})
    kids, each, extra = r.randint(3, 8), r.randint(4, 12), r.randint(2, 9)
    tot = kids * each + extra
    return Q('A teacher has ' + str(tot) + ' ' + pick(r, ITEMS) + '. She gives ' + str(each) + ' to each of ' + str(kids) + ' students. How many does she have left?', Fr(extra), hint='First find how many she gave: ' + str(kids) + ' × ' + str(each) + '. Then subtract from ' + str(tot) + '.', why=str(kids) + ' × ' + str(each) + ' = ' + str(kids * each) + '. ' + str(tot) + ' − ' + str(kids * each) + ' = ' + str(extra) + '.', miss={str(kids * each): 'That is how many she gave away. Subtract it from ' + str(tot) + '.'})

# ---- Unit 5: decimals ----
@gen('powers_ten')
def _(r):
    # NC.5.NBT.1: place value patterns. No exponents in NC 5th grade.
    k = r.randint(0, 3); a = r.randint(2, 9)
    if k == 0:
        e = r.randint(1, 3); P = 10 ** e
        return Q('What is <b>' + str(a) + ' × ' + commas(P) + '</b>?', Fr(a * P), hint='Multiplying by ' + commas(P) + ' moves every digit ' + str(e) + ' ' + plural(e, 'place') + ' to the left.', why=str(a) + ' × ' + commas(P) + ' = ' + commas(a * P) + '.',
                 miss={str(a * P // 10): 'One zero short. ' + commas(P) + ' has ' + str(e) + ' ' + plural(e, 'zero', 'zeros') + '.', str(a * P * 10): 'One zero too many. ' + commas(P) + ' has ' + str(e) + ' ' + plural(e, 'zero', 'zeros') + '.', str(a + P): 'You added. Multiply ' + str(a) + ' by ' + commas(P) + '.'})
    if k == 1:
        e = r.randint(2, 4)
        return Q('What is <b>' + ' × '.join(['10'] * e) + '</b>?', Fr(10 ** e), hint='Each time you multiply by 10, the number gets one more zero.', why=' × '.join(['10'] * e) + ' = ' + commas(10 ** e) + '. That is a 1 with ' + str(e) + ' zeros.',
                 miss={str(10 * e): 'That is 10 × ' + str(e) + '. Here 10 is multiplied by itself: ' + str(e) + ' tens multiplied together.', str(10 ** (e - 1)): 'One zero short. Count the 10s: there are ' + str(e) + '.', str(10 ** (e + 1)): 'One zero too many. Count the 10s: there are ' + str(e) + '.'})
    if k == 2:
        places = ['ones', 'tens', 'hundreds', 'thousands']; i = r.randint(0, 2)
        num = a * 10 ** (i + 1) + a * 10 ** i
        return Q('In <b>' + commas(num) + '</b>, the ' + str(a) + ' in the ' + places[i + 1] + ' place is how many times the value of the ' + str(a) + ' in the ' + places[i] + ' place?', Fr(10), unit='times', hint='Find the value of each ' + str(a) + '. Then ask: what times the smaller value makes the bigger value?', why=commas(a * 10 ** (i + 1)) + ' = 10 × ' + commas(a * 10 ** i) + '. One place to the left is 10 times as much.',
                 miss={'100': 'The two places are next to each other. One place to the left is 10 times as much.', str(a): 'That is the digit. Compare the VALUES: ' + commas(a * 10 ** (i + 1)) + ' and ' + commas(a * 10 ** i) + '.'})
    e = r.randint(2, 4); n = 10 ** e
    return choice('Which is the same as <b>' + commas(n) + '</b>?', [' × '.join(['10'] * e), ' × '.join(['10'] * (e + 1)), '10 × ' + str(e)], 0, {1: 'Count the zeros in ' + commas(n) + ': there are ' + str(e) + '. That choice has ' + str(e + 1) + ' tens.', 2: '10 × ' + str(e) + ' = ' + str(10 * e) + '. You need ' + str(e) + ' tens multiplied together.'},
                  hint='Count the zeros in ' + commas(n) + '. You need that many 10s multiplied together.', why=commas(n) + ' has ' + str(e) + ' zeros, so it is ' + ' × '.join(['10'] * e) + '.')

def rdec(r, places): return Fr(r.randint(1, 10 ** places - 1), 10 ** places) + r.randint(0, 9)

@gen('dec_place')
def _(r):
    v = rdec(r, 3); s = dec(v, 3); digs = s.split('.')[1]
    names = ['tenths', 'hundredths', 'thousandths']; i = r.randrange(3)
    while digs[i] == '0': i = r.randrange(3)
    return Q('In <b>' + s + '</b>, what digit is in the <b>' + names[i] + '</b> place?', Fr(int(digs[i])), hint='After the decimal point: tenths, hundredths, thousandths.', why='The digits after the point are ' + digs[0] + ' (tenths), ' + digs[1] + ' (hundredths), ' + digs[2] + ' (thousandths).', miss={**{str(int(digs[j])): 'That is the ' + names[j] + ' digit. Count the places after the point again.' for j in range(3) if j != i and digs[j] != digs[i]}})

@gen('dec_grid')
def _(r):
    n = r.randint(3, 97)
    return Q('This hundredths grid has ' + str(n) + ' squares shaded. Write the shaded part as a <b>decimal</b>.', Fr(n, 100), d=True, ph='like 0.35', fig={'dgrid': {'shaded': n, 'label': str(n) + ' of 100 squares shaded'}}, hint='Each small square is one hundredth (0.01). ' + str(n) + ' squares = ' + str(n) + ' hundredths.', why=str(n) + ' hundredths = ' + dec(Fr(n, 100), 2) + '.', miss={dec(Fr(n, 10), 1) if n < 10 else dec(Fr(n, 1000), 3): 'Count the places. ' + str(n) + ' hundredths is written with two decimal places: ' + dec(Fr(n, 100), 2) + '.'})

@gen('dec_forms')
def _(r):
    v = rdec(r, 2) + r.randint(0, 30); s = dec(v, 2); w, f = s.split('.')
    k = r.randint(0, 1)
    parts = [(int(w), '1' if int(w) else None), (int(f[0]), '0.1'), (int(f[1]), '0.01')]
    exp = ' + '.join((str(d) + ' × ' + p) for d, p in parts if d and p)
    if k == 0:
        wrong = ' + '.join((str(d) + ' × ' + p) for d, p in [(int(w), '1'), (int(f[0]), '1'), (int(f[1]), '1')] if d)
        return choice('Which is the <b>expanded form</b> of ' + s + '?', [exp, wrong, exp.replace('0.01', '0.1', 1) if '0.01' in exp else wrong + ' + 0'], 0, {1: 'Every digit is multiplied by its PLACE: tenths are × 0.1, hundredths are × 0.01.', 2: 'Check each place: the second digit after the point is hundredths (× 0.01).'}, hint='Each digit × its place value: ones × 1, tenths × 0.1, hundredths × 0.01.', why=s + ' = ' + exp + '.')
    return Q('Write this number as a decimal: <b>' + exp + '</b>', v, d=True, ph='like 4.37', hint='Put each digit in its place: ones, then tenths, then hundredths.', why=exp + ' = ' + s + '.', miss={dec(v * 10, 1): 'The decimal point is in the wrong spot. Tenths come right after the point.'})

@gen('dec_compare')
def _(r):
    a = rdec(r, r.randint(1, 3)); b = rdec(r, r.randint(1, 3))
    while a == b: b = rdec(r, r.randint(1, 3))
    sa, sb = dec(a), dec(b)
    k = r.randint(0, 1)
    if k == 0: return choice('Which is <b>greater</b>: ' + sa + ' or ' + sb + '?', [sa, sb], 0 if a > b else 1, {0: 'Line up the decimal points. Compare tenths first, then hundredths. ' + sa + ' is less.', 1: 'Line up the decimal points. Compare tenths first, then hundredths. ' + sb + ' is less.'}, hint='Line up the decimal points. Compare the tenths first. More digits does NOT mean bigger!', why=sa + ' vs ' + sb + ': ' + (sa if a > b else sb) + ' is greater.')
    c = rdec(r, 2)
    while c in (a, b): c = rdec(r, 2)
    vals = sorted([a, b, c]); return Q('Order from <b>least to greatest</b>: ' + ', '.join(dec(x) for x in [a, b, c]) + '. Which is the <b>smallest</b>?', vals[0], d=True, hint='Compare the whole numbers first. Then tenths, then hundredths.', why='Least to greatest: ' + ', '.join(dec(x) for x in vals) + '.', miss={dec(vals[2]): 'That is the greatest. The question asks for the smallest.'})

@gen('dec_round')
def _(r):
    v = rdec(r, 3) + r.randint(0, 40); s = dec(v, 3)
    k = r.randint(0, 2); names = ['whole number', 'tenth', 'hundredth']
    ans = Fr(round(v, k) if k else round(v)) if False else Fr(int(round(v * 10 ** k)), 10 ** k) if (v * 10 ** k) % 1 != Fr(1, 2) else Fr(int(v * 10 ** k) + 1, 10 ** k)
    return Q('Round <b>' + s + '</b> to the nearest <b>' + names[k] + '</b>.', ans, d=True, ph=dec(ans, k) if k else 'a whole number', hint='Look at the digit right AFTER the ' + names[k] + ' place. 5 or more: round up. 4 or less: keep it.', why=s + ' rounded to the nearest ' + names[k] + ' is ' + dec(ans, k) + '.', miss={dec(Fr(int(v * 10 ** k), 10 ** k), k): 'The next digit is 5 or more, so round UP.', dec(Fr(int(v * 10 ** k) + 1, 10 ** k), k): 'The next digit is 4 or less, so keep the digit the same.'})

@gen('dec_x_pow10')
def _(r):
    v = rdec(r, 2); e = r.randint(1, 3); mult = r.random() < 0.5
    ans = v * 10 ** e if mult else v / 10 ** e
    return Q('Find <b>' + dec(v) + (' × ' if mult else ' ÷ ') + str(10 ** e) + '</b>.', ans, d=True, ph='a decimal', hint=('Multiplying' if mult else 'Dividing') + ' by ' + str(10 ** e) + ' moves the decimal point ' + str(e) + ' ' + plural(e, 'place') + ' to the ' + ('right' if mult else 'left') + '.', why=dec(v) + (' × ' if mult else ' ÷ ') + str(10 ** e) + ' = ' + dec(ans) + '.', miss={dec(v / 10 ** e if mult else v * 10 ** e): 'The point moved the wrong way. ' + ('Multiplying' if mult else 'Dividing') + ' by ' + str(10 ** e) + ' makes the number ' + ('bigger' if mult else 'smaller') + '.', (dec(v * 10 ** (e - 1) if mult else v / 10 ** (e - 1)) if e > 1 else '-1'): 'The point moved ' + str(e - 1) + ', not ' + str(e) + ' places. Count the zeros in ' + str(10 ** e) + '.'})

@gen('dec_add')
def _(r):
    a, b = rdec(r, r.randint(1, 2)) + r.randint(0, 20), rdec(r, r.randint(1, 2)) + r.randint(0, 20)
    return Q('Add: <b>' + dec(a) + ' + ' + dec(b) + '</b>', a + b, d=True, ph='a decimal', hint='Line up the decimal points. Add zeros to fill empty places. Then add like whole numbers.', why=dec(a) + ' + ' + dec(b) + ' = ' + dec(a + b) + '.', miss={dec(Fr(int(str(dec(a)).replace('.', '')) + int(str(dec(b)).replace('.', '')), 100)): 'Line up the decimal POINTS, not the last digits.'})

@gen('dec_sub')
def _(r):
    a, b = rdec(r, r.randint(1, 2)) + r.randint(5, 30), rdec(r, r.randint(1, 2)) + r.randint(0, 4)
    return Q('Subtract: <b>' + dec(a) + ' − ' + dec(b) + '</b>', a - b, d=True, ph='a decimal', hint='Line up the decimal points. Add zeros so both have the same number of places. Then subtract.', why=dec(a) + ' − ' + dec(b) + ' = ' + dec(a - b) + '.', miss={dec(a + b): 'You added. Subtract.'})

@gen('dec_money')
def _(r):
    n = pick(r, NAMES); a, b = Fr(r.randint(150, 999), 100), Fr(r.randint(100, 899), 100); k = r.randint(0, 1)
    if k == 0: return Q(n + ' buys a snack for $' + dec(a, 2) + ' and a drink for $' + dec(b, 2) + '. How much is that in all?', a + b, d=True, unit='dollars', ph='like 5.25', hint='Line up the decimal points and add.', why=dec(a, 2) + ' + ' + dec(b, 2) + ' = ' + dec(a + b, 2) + '.', miss={dec(abs(a - b), 2): 'You subtracted. "In all" means add.'})
    pay = Fr(20); tot = a + b
    return Q(n + ' pays $20 for a snack ($' + dec(a, 2) + ') and a drink ($' + dec(b, 2) + '). How much change does ' + n + ' get?', pay - tot, d=True, unit='dollars', ph='like 5.25', hint='First add the two prices. Then subtract the total from 20.', why=dec(a, 2) + ' + ' + dec(b, 2) + ' = ' + dec(tot, 2) + '. 20 − ' + dec(tot, 2) + ' = ' + dec(pay - tot, 2) + '.', miss={dec(tot, 2): 'That is the total cost. Subtract it from $20 to find the change.'})

@gen('dec_x_whole')
def _(r):
    a = rdec(r, r.randint(1, 2)); b = r.randint(2, 9)
    return Q('Multiply: <b>' + dec(a) + ' × ' + str(b) + '</b>', a * b, d=True, ph='a decimal', hint='Multiply like whole numbers. Then put the decimal point back: the answer has the same number of decimal places as ' + dec(a) + '.', why=dec(a) + ' × ' + str(b) + ' = ' + dec(a * b) + '.', miss={dec(a * b * 10): 'The decimal point is one place off. ' + dec(a) + ' has ' + str(len(dec(a).split('.')[1])) + ' decimal place(s), so does the answer.'})

@gen('dec_x_dec')
def _(r):
    an, bn = r.randint(2, 9), r.randint(2, 9); a, b = Fr(an, 10), Fr(bn, 10)
    return Q('Multiply: <b>' + dec(a) + ' × ' + dec(b) + '</b>', a * b, d=True, ph='a decimal', fig={'area': {'a': an, 'b': 10, 'c': bn, 'd': 10, 'label': 'Area model: ' + dec(a) + ' of the width and ' + dec(b) + ' of the height on a hundredths grid'}}, hint='Think ' + str(an) + ' × ' + str(bn) + ' = ' + str(an * bn) + '. Tenths × tenths = hundredths, so two decimal places.', why=str(an) + ' × ' + str(bn) + ' = ' + str(an * bn) + ' hundredths = ' + dec(a * b, 2) + '. The green squares show it.', miss={dec(a * b * 10): 'Tenths × tenths = hundredths. Your answer needs TWO decimal places.', dec(a + b): 'You added. Multiply.'})

@gen('dec_div_whole')
def _(r):
    b = r.randint(2, 9); q = rdec(r, r.randint(1, 2)); a = q * b
    return Q('Divide: <b>' + dec(a) + ' ÷ ' + str(b) + '</b>', q, d=True, ph='a decimal', hint='Divide like whole numbers. Keep the decimal point straight above where it is in ' + dec(a) + '.', why=str(b) + ' × ' + dec(q) + ' = ' + dec(a) + ', so ' + dec(a) + ' ÷ ' + str(b) + ' = ' + dec(q) + '.', miss={dec(q * 10): 'The decimal point moved. Keep it right above the point in ' + dec(a) + '.'})

@gen('dec_div_dec')
def _(r):
    # NC.5.NBT.7: a whole number divided by a decimal (not a decimal divided by a decimal)
    b, per = pick(r, [(Fr(1, 10), 10), (Fr(2, 10), 5), (Fr(5, 10), 2), (Fr(25, 100), 4), (Fr(1, 100), 100)]); W = r.randint(2, 9)
    return Q('Divide: <b>' + str(W) + ' ÷ ' + dec(b) + '</b>', Fr(W * per), hint='Think: how many ' + dec(b) + 's make 1? There are ' + str(per) + '. Now how many make ' + str(W) + '?', why='There are ' + str(per) + ' groups of ' + dec(b) + ' in 1. ' + str(W) + ' × ' + str(per) + ' = ' + str(W * per) + '.',
             miss={dec(W * b): 'You multiplied. Dividing by ' + dec(b) + ' asks how many ' + dec(b) + 's fit in ' + str(W) + ', so the answer is bigger than ' + str(W) + '.', dec(Fr(W) / per) if Fr(W) / per != W * per else '-1': 'You divided by ' + str(per) + '. Ask how many ' + dec(b) + 's fit in ' + str(W) + '. The answer is bigger than ' + str(W) + '.'})

@gen('dec_context')
def _(r):
    n = pick(r, NAMES); k = r.randint(0, 1)
    if k == 0:
        each = Fr(r.randint(125, 499), 100); m = r.randint(2, 6)
        return Q(n + ' buys ' + str(m) + ' notebooks. Each costs $' + dec(each, 2) + '. What is the total?', each * m, d=True, unit='dollars', ph='like 7.50', hint=str(m) + ' notebooks at the same price: multiply ' + dec(each, 2) + ' × ' + str(m) + '.', why=dec(each, 2) + ' × ' + str(m) + ' = ' + dec(each * m, 2) + '.', miss={dec(each + m, 2): 'You added ' + str(m) + '. Equal groups means multiply.'})
    m = r.randint(2, 8); each = Fr(r.randint(105, 450), 100); tot = each * m
    return Q(str(m) + ' friends split a $' + dec(tot, 2) + ' bill equally. How much does each pay?', each, d=True, unit='dollars', ph='like 2.75', hint='Splitting equally is division: ' + dec(tot, 2) + ' ÷ ' + str(m) + '.', why=dec(tot, 2) + ' ÷ ' + str(m) + ' = ' + dec(each, 2) + '.', miss={dec(tot * m, 2): 'You multiplied. Splitting means divide.'})

@gen('what_op')
def _(r):
    k = r.randint(0, 3); a, b = dec(rdec(r, 1) + r.randint(2, 9)), str(r.randint(2, 6))
    stories = [('A ribbon is ' + a + ' m long. It is cut into ' + b + ' equal pieces. How long is each piece?', 'Divide'), ('Each of ' + b + ' boxes weighs ' + a + ' kg. What is the total weight?', 'Multiply'), (pick(r, NAMES) + ' ran ' + a + ' km on Monday and ' + b + ' km on Tuesday. How far in all?', 'Add'), ('A jug holds ' + a + ' liters. ' + b + ' liters are poured out. How much is left?', 'Subtract')]
    q, right = stories[k]; ch = ['Add', 'Subtract', 'Multiply', 'Divide']
    return choice('Which operation solves this? ' + q, ch, ch.index(right), {i: 'Read the story again. ' + {'Add': 'Adding puts amounts together.', 'Subtract': 'Subtracting takes some away or finds a difference.', 'Multiply': 'Multiplying puts EQUAL groups together.', 'Divide': 'Dividing splits into equal parts or groups.'}[ch[i]] + ' Is that what happens here?' for i in range(4) if ch[i] != right}, hint='Equal pieces → divide. Equal groups together → multiply. All together → add. Taken away → subtract.', why=right + '. ' + q)

# ---- Unit 6: add/subtract fractions ----
@gen('frac_add_unlike')
def _(r):
    b, d = related(r)   # NC.5.NF.1: related fractions only
    a, c = r.randint(1, b - 1), r.randint(1, d - 1)
    s = Fr(a, b) + Fr(c, d); L = b * d // __import__('math').gcd(b, d)
    return Q('Add: <b>' + fx(a, b) + ' + ' + fx(c, d) + '</b>', s, ph='a fraction or mixed number', hint='The bottoms are different. Find a common denominator (' + str(L) + ' works). Change both fractions, then add the tops.', why=str(a) + '/' + str(b) + ' = ' + str(a * L // b) + '/' + str(L) + ' and ' + str(c) + '/' + str(d) + ' = ' + str(c * L // d) + '/' + str(L) + '. ' + str(a * L // b) + ' + ' + str(c * L // d) + ' = ' + str(a * L // b + c * L // d) + ', so ' + str(a * L // b + c * L // d) + '/' + str(L) + (' = ' + tx(s) if tx(s) != str(a * L // b + c * L // d) + '/' + str(L) else '') + '.', miss={str(a + c) + '/' + str(b + d): 'You added the bottoms. First make the bottoms the SAME, then add only the tops.', str(a + c) + '/' + str(L): 'You changed the bottoms but not the tops. Multiply each top by the same number as its bottom.'})

@gen('frac_sub_unlike')
def _(r):
    b, d = related(r)
    a, c = r.randint(1, b - 1), r.randint(1, d - 1)
    x, y = Fr(a, b), Fr(c, d)
    if x < y: x, y = y, x
    if x == y: x = Fr(1)
    s = x - y; L = x.denominator * y.denominator // __import__('math').gcd(x.denominator, y.denominator)
    return Q('Subtract: <b>' + fx(x) + ' − ' + fx(y) + '</b>', s, ph='a fraction', hint='Make the bottoms the same first (' + str(L) + ' works). Then subtract the tops.', why=tx(x) + ' = ' + str(x.numerator * L // x.denominator) + '/' + str(L) + ' and ' + tx(y) + ' = ' + str(y.numerator * L // y.denominator) + '/' + str(L) + '. ' + str(x.numerator * L // x.denominator) + ' − ' + str(y.numerator * L // y.denominator) + ' = ' + str(s.numerator * L // s.denominator) + ', so ' + tx(s) + '.', miss={str(abs(x.numerator - y.numerator)) + '/' + str(abs(x.denominator - y.denominator)) if x.denominator != y.denominator else '-1': 'You subtracted the bottoms. First make the bottoms the same.'})

@gen('frac_sum_to')
def _(r):
    d = pick(r, [4, 6, 8, 10, 12]); a = r.randint(1, d - 1); target = pick(r, [1, 2])
    need = Fr(target) - Fr(a, d)
    return Q(fx(a, d) + ' + ? = ' + str(target) + '. What fraction is missing?', need, ph='a fraction', fig={'strip': {'parts': d, 'shaded': a, 'wholes': target, 'label': str(a) + ' of ' + str(d) + ' parts shaded on ' + str(target) + ' strips'}}, hint=str(target) + ' whole' + ('s' if target > 1 else '') + ' = ' + str(target * d) + '/' + str(d) + '. How many more ' + str(d) + 'ths are needed?', why=str(target * d) + '/' + str(d) + ' − ' + str(a) + '/' + str(d) + ' = ' + str(target * d - a) + '/' + str(d) + ' = ' + tx(need) + '.', miss={str(d - a) + '/' + str(d) if target == 2 else '-1': 'That gets you to 1. The target is 2, so you need a whole more.'})

@gen('mixed_add_sub')
def _(r):
    w1, w2 = r.randint(1, 4), r.randint(1, 3); b, d = related(r); a, c = r.randint(1, b - 1), r.randint(1, d - 1)
    x, y = w1 + Fr(a, b), w2 + Fr(c, d); add = r.random() < 0.5
    if not add and x < y: x, y = y, x
    s = x + y if add else x - y
    return Q(('Add' if add else 'Subtract') + ': <b>' + fx(x) + (' + ' if add else ' − ') + fx(y) + '</b>', s, ph='a mixed number', hint='Make the fraction parts have the same bottom. ' + ('Add the whole numbers, then the fractions. Regroup if the fraction is more than 1.' if add else 'If the first fraction part is too small, borrow 1 from the whole number.'), why=tx(x) + (' + ' if add else ' − ') + tx(y) + ' = ' + tx(s) + '.', miss={(tx(Fr(w1 + w2) + Fr(a + c, b + d)) if add else '-1'): 'You added the bottoms of the fraction parts. Make the bottoms the same first.'})

@gen('frac_word')
def _(r):
    n = pick(r, NAMES); b, d = related(r); a, c = r.randint(1, b - 1), r.randint(1, d - 1); k = r.randint(0, 1)
    u = 'mile'
    if k == 0:
        s = Fr(a, b) + Fr(c, d); return Q(n + ' walked ' + fx(a, b) + ' ' + u + ' before lunch and ' + fx(c, d) + ' ' + u + ' after lunch. How far did ' + n + ' walk in all?', s, unit=plural(2, u), ph='a fraction or mixed number', hint='"In all" means add. The bottoms are different, so find a common denominator first.', why=tx(Fr(a, b)) + ' + ' + tx(Fr(c, d)) + ' = ' + tx(s) + '.', miss={str(a + c) + '/' + str(b + d): 'You added the bottoms. Make the bottoms the same, then add the tops.'})
    x, y = Fr(a, b), Fr(c, d)
    if x < y: x, y = y, x
    if x == y: x = Fr(1)
    s = x - y; u, thing = pick(r, [('cup', 'flour'), ('pound', 'clay'), ('yard', 'ribbon'), ('liter', 'juice')]); return Q(n + ' had ' + fx(x) + ' ' + u + ' of ' + thing + ' and used ' + fx(y) + ' ' + u + '. How much is left?', s, unit=u, ph='a fraction', hint='"Left" means subtract. Make the bottoms the same first.', why=tx(x) + ' − ' + tx(y) + ' = ' + tx(s) + '.', miss={tx(x + y): 'You added. "How much is left" means subtract.'})

# ---- Unit 7: coordinate plane and shapes ----
@gen('coord_read')
def _(r):
    N = 10; pts = []
    while len(pts) < 3:   # no point like (7, 7): its flipped choice would match the answer
        p = (r.randint(1, 9), r.randint(1, 9))
        if p[0] != p[1] and p not in pts: pts.append(p)
    labels = ['A', 'B', 'C']; i = r.randrange(3); x, y = pts[i]
    fig = {'coord': {'max': N, 'points': [[p[0], p[1], labels[j]] for j, p in enumerate(pts)], 'label': 'Points ' + ', '.join(labels[j] + ' at (' + str(p[0]) + ', ' + str(p[1]) + ')' for j, p in enumerate(pts))}}
    k = r.randint(0, 1)
    if k == 0: return choice('What are the coordinates of point <b>' + labels[i] + '</b>?', ['(' + str(x) + ', ' + str(y) + ')', '(' + str(y) + ', ' + str(x) + ')', '(' + str(x) + ', ' + str(y + 1 if y < 9 else y - 1) + ')'], 0, {1: 'Those are flipped. The first number is how far RIGHT (x), the second is how far UP (y).', 2: 'Count up more carefully. Start at the bottom and count the lines to the point.'}, fig=fig, hint='Start at 0. Count RIGHT first (x). Then count UP (y). Write (x, y).', why='Point ' + labels[i] + ' is ' + str(x) + ' right and ' + str(y) + ' up: (' + str(x) + ', ' + str(y) + ').')
    return Q('How far <b>up</b> (the y-coordinate) is point <b>' + labels[i] + '</b>?', Fr(y), fig=fig, hint='The y-coordinate is the second number. Count the lines from the bottom.', why='Point ' + labels[i] + ' is (' + str(x) + ', ' + str(y) + '). The y-coordinate is ' + str(y) + '.', miss={str(x): 'That is the x-coordinate (how far right). The y-coordinate is how far UP.'})

@gen('coord_shape')
def _(r):
    x, y, w, h = r.randint(1, 4), r.randint(1, 4), r.randint(2, 5), r.randint(2, 5)
    pts = [(x, y), (x + w, y), (x + w, y + h), (x, y + h)]; miss = r.randrange(4)
    shown = [p for j, p in enumerate(pts) if j != miss]
    fig = {'coord': {'max': 10, 'points': [[p[0], p[1], ''] for p in shown], 'label': 'Three corners of a rectangle'}}
    m = pts[miss]
    if m[0] == m[1]:   # (5, 5) would make the flipped choice the same as the answer: slide the rectangle one unit right
        pts = [(p[0] + 1, p[1]) for p in pts]; shown = [p for j, p in enumerate(pts) if j != miss]; m = pts[miss]
        fig = {'coord': {'max': 10, 'points': [[p[0], p[1], ''] for p in shown], 'label': 'Three corners of a rectangle'}}
    return choice('Three corners of a rectangle are shown: ' + ', '.join('(' + str(p[0]) + ', ' + str(p[1]) + ')' for p in shown) + '. Where is the <b>fourth corner</b>?', ['(' + str(m[0]) + ', ' + str(m[1]) + ')', '(' + str(m[1]) + ', ' + str(m[0]) + ')', '(' + str(m[0] + 1) + ', ' + str(m[1]) + ')'], 0, {1: 'The x and y are flipped. The missing corner lines up with the others: same x as one corner, same y as another.', 2: 'Rectangle sides are straight, so the missing corner shares an x with one corner and a y with another.'}, fig=fig, hint='The missing corner is straight across from one corner and straight up or down from another.', why='Same x as (' + str(m[0]) + ', ' + str(pts[(miss + 1) % 4][1] if pts[(miss + 1) % 4][0] == m[0] else pts[(miss + 3) % 4][1]) + ') and same y as another corner: (' + str(m[0]) + ', ' + str(m[1]) + ').')

@gen('quad_props')
def _(r):
    kinds = [('square', 'All 4 sides equal and 4 right angles'), ('rectangle', '4 right angles; opposite sides equal'), ('rhombus', 'All 4 sides equal; no right angles needed'), ('parallelogram', 'Two pairs of parallel sides'), ('trapezoid', 'Exactly one pair of parallel sides')]
    i = r.randrange(5); k = r.randint(0, 1)
    if k == 0:
        ch = [kinds[j][0] for j in range(5)]; return choice('Which shape is this? It has: <b>' + kinds[i][1].lower() + '</b>.', ch, i, {j: 'A ' + kinds[j][0] + ' has: ' + kinds[j][1].lower() + '. Does that match?' for j in range(5) if j != i}, fig={'shape': {'kind': kinds[i][0], 'marks': True, 'label': 'A ' + kinds[i][0]}}, hint='Check sides (equal? parallel?) and angles (right angles?).', why='A ' + kinds[i][0] + ': ' + kinds[i][1] + '.')
    truths = [('Every square is a rectangle.', True, 'A square has 4 right angles, so it IS a rectangle (a special one).'), ('Every rectangle is a square.', False, 'A rectangle needs 4 right angles but not 4 equal sides. Only some rectangles are squares.'), ('Every square is a rhombus.', True, 'A square has 4 equal sides, so it is a rhombus too.'), ('Every parallelogram is a rectangle.', False, 'A parallelogram does not need right angles. Only some are rectangles.'), ('A trapezoid has two pairs of parallel sides.', False, 'A trapezoid has exactly ONE pair of parallel sides.'), ('Every rectangle is a parallelogram.', True, 'Opposite sides of a rectangle are parallel, so it is a parallelogram.')]
    t = pick(r, truths); return choice('True or false? <b>' + t[0] + '</b>', ['True', 'False'], 0 if t[1] else 1, {0: t[2], 1: t[2]}, hint='Think about what each shape MUST have. A shape can belong to more than one family.', why=t[2])

@gen('two_rules')
def _(r):
    a, b = r.sample([1, 2, 3, 4, 5, 6], 2); n = r.randint(3, 6); k = r.randint(0, 1)
    A = [a * i for i in range(n)]; B = [b * i for i in range(n)]
    tbl = {'table': {'head': ['Step', 'Rule A: add ' + str(a), 'Rule B: add ' + str(b)], 'rows': [[str(i), str(A[i]), str(B[i])] for i in range(n)]}}
    if k == 0: return Q('Rule A starts at 0 and adds ' + str(a) + '. Rule B starts at 0 and adds ' + str(b) + '. What is the Rule B number at step <b>' + str(n) + '</b>?', Fr(b * n), fig=tbl, hint='Keep adding ' + str(b) + ' one more time. Or multiply: ' + str(b) + ' × ' + str(n) + '.', why=str(B[-1]) + ' + ' + str(b) + ' = ' + str(b * n) + '.', miss={str(a * n): 'That is Rule A. The question asks about Rule B.'})
    return choice('Rule A adds ' + str(a) + ' each step. Rule B adds ' + str(b) + ' each step. Both start at 0. How do the Rule B numbers compare to the Rule A numbers?', ['Rule B is always ' + tx(Fr(b, a)) + ' times Rule A', 'Rule B is always ' + str(b - a) + ' more than Rule A', 'They are the same'], 0, {1: 'Look at step 2: A is ' + str(2 * a) + ' and B is ' + str(2 * b) + '. The difference changes, so it is not "always ' + str(b - a) + ' more".', 2: 'The rules add different numbers, so the lists are different.'}, fig=tbl, hint='Compare the two numbers in each row. What do you multiply A by to get B?', why='Each B is ' + str(b) + ' × step and each A is ' + str(a) + ' × step, so B is ' + tx(Fr(b, a)) + ' times A.')

@gen('pattern_graph')
def _(r):
    a, b = r.sample([1, 2, 3, 4], 2); n = 4
    pts = [[a * i, b * i] for i in range(1, n + 1)]
    fig = {'coord': {'max': max(a, b) * n + 1, 'points': [p + [''] for p in pts], 'label': 'Points for the two rules'}}
    k = r.randint(0, 1); i = r.randint(1, n)
    if k == 0: return choice('Rule A adds ' + str(a) + ' (x). Rule B adds ' + str(b) + ' (y). Which point is on the graph at step ' + str(i) + '?', ['(' + str(a * i) + ', ' + str(b * i) + ')', '(' + str(b * i) + ', ' + str(a * i) + ')', '(' + str(a * i) + ', ' + str(b * i + b) + ')'], 0, {1: 'Flipped: Rule A is the x (first), Rule B is the y (second).', 2: 'That y is one step too far. At step ' + str(i) + ', Rule B is ' + str(b * i) + '.'}, fig=fig, hint='Step ' + str(i) + ': Rule A gives ' + str(a * i) + ', Rule B gives ' + str(b * i) + '. Write (A, B).', why='(' + str(a * i) + ', ' + str(b * i) + ').')
    return Q('The points ' + ', '.join('(' + str(p[0]) + ', ' + str(p[1]) + ')' for p in pts[:3]) + ' follow the two rules. What is the <b>y</b> value when x is ' + str(a * n) + '?', Fr(b * n), fig=fig, hint='Each x goes up by ' + str(a) + ' and each y goes up by ' + str(b) + '.', why='The next point is (' + str(a * n) + ', ' + str(b * n) + ').', miss={str(a * n): 'That is the x value. Find the y that goes with it.'})

@gen('convert_customary')
def _(r):
    units = [(12, 'inches', 'foot', 'feet'), (3, 'feet', 'yard', 'yards'), (16, 'ounces', 'pound', 'pounds'), (4, 'quarts', 'gallon', 'gallons'), (2, 'cups', 'pint', 'pints'), (4, 'cups', 'quart', 'quarts'), (60, 'minutes', 'hour', 'hours'), (5280, 'feet', 'mile', 'miles')]
    f, small, big, bigs = pick(r, units); k = r.randint(0, 1)
    fact = '1 ' + big + ' = ' + commas(f) + ' ' + small + '. '   # NC.5.MD.1: the conversion fact is given
    if k == 0:
        n = r.randint(2, 9); return Q(fact + 'How many <b>' + small + '</b> are in ' + str(n) + ' ' + bigs + '?', Fr(n * f), unit=small, hint='1 ' + big + ' = ' + str(f) + ' ' + small + '. Big unit to small unit: multiply.', why=str(n) + ' × ' + str(f) + ' = ' + str(n * f) + '.', miss={tx(Fr(n, f)): 'You divided. Going from a BIG unit to a SMALL unit, you multiply (more small pieces).'})
    n = r.randint(2, 9); return Q(fact + 'How many <b>' + bigs + '</b> are in ' + str(n * f) + ' ' + small + '?', Fr(n), unit=bigs, hint='1 ' + big + ' = ' + str(f) + ' ' + small + '. Small unit to big unit: divide.', why=str(n * f) + ' ÷ ' + str(f) + ' = ' + str(n) + '.', miss={str(n * f * f): 'You multiplied. Going from a SMALL unit to a BIG unit, you divide.'})

@gen('convert_metric')
def _(r):
    units = [(100, 'centimeters', 'meter', 'meters'), (1000, 'meters', 'kilometer', 'kilometers'), (1000, 'grams', 'kilogram', 'kilograms'), (1000, 'milliliters', 'liter', 'liters'), (10, 'millimeters', 'centimeter', 'centimeters')]
    f, small, big, bigs = pick(r, units); k = r.randint(0, 2)
    fact = '1 ' + big + ' = ' + commas(f) + ' ' + small + '. '
    if k == 0:
        n = rdec(r, 1) + r.randint(1, 5); return Q(d=True, q=fact + 'How many <b>' + small + '</b> are in ' + dec(n) + ' ' + bigs + '?', answer=n * f, unit=small, hint='1 ' + big + ' = ' + str(f) + ' ' + small + '. Multiply by ' + str(f) + ' (move the decimal point).', why=dec(n) + ' × ' + str(f) + ' = ' + dec(n * f) + '.', miss={dec(n / f): 'You divided. Big unit → small unit: multiply.'})
    if k == 1:
        n = r.randint(2, 9) * f // 2; ans = Fr(n, f); return Q(d=True, q=fact + 'How many <b>' + bigs + '</b> are in ' + str(n) + ' ' + small + '?', answer=ans, unit=bigs, ph='a decimal', hint='Divide by ' + str(f) + ' (move the decimal point ' + str(len(str(f)) - 1) + ' places left).', why=str(n) + ' ÷ ' + str(f) + ' = ' + dec(ans) + '.', miss={dec(ans * f * f): 'You multiplied. Small unit → big unit: divide.'})
    a = r.randint(2, 6); b = r.randint(100, 900); tot = a * f + b
    return Q(fact + pick(r, NAMES) + ' walks ' + str(a) + ' ' + bigs + ' and then ' + str(b) + ' more ' + small + '. How many ' + small + ' in all?', Fr(tot), unit=small, hint='Change ' + str(a) + ' ' + bigs + ' to ' + small + ' first. Then add ' + str(b) + '.', why=str(a) + ' × ' + str(f) + ' = ' + str(a * f) + '. ' + str(a * f) + ' + ' + str(b) + ' = ' + str(tot) + '.', miss={str(a + b): 'You added without converting. ' + str(a) + ' ' + bigs + ' = ' + str(a * f) + ' ' + small + '.'})

# ───────────────────────── lesson map: unit → lesson n → [generators] ─────────────────────────
MAP = {
    'math-u0': {1: ['data_kind', 'data_kind', 'bar_read', 'bar_read'], 2: ['lineplot_read', 'lineplot_read', 'lineplot_read', 'bar_read'], 3: ['linegraph_read', 'linegraph_read', 'linegraph_read', 'data_kind']},
    'math-u1': {1: ['vol_count', 'vol_count', 'vol_count', 'vol_layers'], 2: ['vol_layers', 'vol_layers', 'vol_count', 'vol_count'], 3: ['vol_compare', 'vol_compare', 'vol_count', 'vol_formula'], 4: ['vol_count', 'vol_layers', 'vol_formula', 'vol_compare'],
                5: ['vol_base_height', 'vol_base_height', 'vol_formula', 'vol_formula'], 6: ['vol_expression', 'vol_expression', 'vol_formula', 'vol_base_height'], 7: ['vol_missing', 'vol_missing', 'vol_missing', 'vol_formula'],
                8: ['vol_two_prisms', 'vol_two_prisms', 'vol_two_prisms', 'vol_formula'], 9: ['vol_real', 'vol_real', 'vol_real', 'vol_missing'], 10: ['vol_formula', 'vol_compare', 'vol_real', 'vol_missing'], 11: ['vol_count', 'vol_formula', 'vol_missing', 'vol_two_prisms', 'vol_real']},
    'math-u1a': {1: ['oo_eval', 'oo_eval', 'oo_eval', 'oo_parens'], 2: ['oo_words', 'oo_words', 'oo_eval', 'oo_compare'], 3: ['oo_eval', 'oo_words', 'oo_parens', 'oo_compare', 'oo_eval']},
    'math-u2': {1: ['frac_equiv', 'frac_mixed', 'frac_simplest'], 2: ['frac_equiv', 'frac_equiv', 'frac_simplest', 'frac_simplest'], 3: ['frac_mixed', 'frac_mixed', 'frac_mixed', 'frac_simplest'], 4: ['share', 'share', 'share', 'div_is_frac'], 5: ['div_is_frac', 'div_is_frac', 'share', 'share'],
                6: ['share_story', 'share_story', 'div_is_frac', 'share'], 7: ['div_is_frac', 'share_story', 'share', 'frac_mixed'], 8: ['share_story', 'share_story', 'share_story', 'share'], 9: ['frac_of_whole', 'frac_of_whole', 'frac_of_whole', 'frac_of_set'], 10: ['whole_times_frac', 'whole_times_frac', 'whole_times_frac', 'frac_of_whole'],
                11: ['frac_story', 'frac_story', 'frac_story', 'whole_times_frac'], 12: ['frac_of_set', 'frac_of_set', 'frac_of_set', 'frac_of_whole'], 13: ['share_story', 'share_story', 'share', 'div_is_frac'], 14: ['frac_x_frac_area', 'frac_x_frac_area', 'unit_x_unit', 'unit_x_unit'], 15: ['frac_x_frac_area', 'frac_x_frac_area', 'frac_x_frac_area', 'frac_x_frac'],
                16: ['frac_x_frac', 'frac_x_frac', 'frac_x_frac', 'unit_x_unit'], 17: ['area_frac_sides', 'area_frac_sides', 'area_frac_sides', 'frac_x_frac'], 18: ['mixed_x', 'mixed_x', 'area_frac_sides', 'mixed_x'], 19: ['frac_story', 'share_story', 'recipe', 'area_frac_sides'], 20: ['share', 'div_is_frac', 'frac_of_whole', 'whole_times_frac', 'frac_x_frac', 'area_frac_sides']},
    'math-u3': {1: ['frac_x_frac_area', 'frac_x_frac_area', 'frac_x_frac_area', 'unit_x_unit'], 2: ['unit_x_unit', 'unit_x_unit', 'unit_x_unit', 'frac_x_frac_area'], 3: ['frac_x_frac_area', 'frac_x_frac', 'frac_x_frac', 'frac_x_frac'], 4: ['area_frac_sides', 'area_frac_sides', 'frac_x_frac_area', 'area_frac_sides'],
                5: ['frac_x_frac', 'frac_x_frac', 'frac_x_frac', 'unit_x_unit', 'frac_x_frac'], 6: ['mixed_x', 'mixed_x', 'mixed_x', 'frac_x_frac'], 7: ['frac_x_frac', 'mixed_x', 'area_frac_sides', 'whole_times_frac', 'frac_x_frac'], 8: ['scaling', 'scaling', 'scaling', 'scaling'],
                9: ['whole_div_unit', 'whole_div_unit', 'whole_div_unit', 'mult_div_related'], 10: ['unit_div_whole', 'unit_div_whole', 'unit_div_whole', 'mult_div_related'], 11: ['div_story_pick', 'div_story_pick', 'whole_div_unit', 'unit_div_whole'], 12: ['mult_div_related', 'mult_div_related', 'mult_div_related', 'whole_div_unit'],
                13: ['frac_div_context', 'frac_div_context', 'frac_div_context', 'div_story_pick'], 14: ['whole_div_unit', 'unit_div_whole', 'frac_div_context', 'mult_div_related'], 15: ['mult_or_div', 'mult_or_div', 'mult_or_div', 'mult_or_div'], 16: ['recipe', 'recipe', 'recipe', 'mixed_x'],
                17: ['frac_x_frac', 'mixed_x', 'whole_div_unit', 'unit_div_whole', 'mult_or_div'], 18: ['frac_x_frac', 'area_frac_sides', 'mixed_x', 'scaling', 'whole_div_unit', 'unit_div_whole'], 19: ['frac_x_frac', 'mixed_x', 'whole_div_unit', 'unit_div_whole', 'mult_or_div', 'frac_div_context']},
    'math-u4': {1: ['mult_estimate', 'mult_estimate', 'pp_area', 'pp_area'], 2: ['pp_area', 'pp_area', 'pp_area', 'pp_2x2'], 3: ['pp_2x2', 'pp_2x2', 'pp_area', 'pp_2x2'], 4: ['pp_2x2', 'mult_alg', 'mult_alg', 'mult_estimate'], 5: ['mult_alg', 'mult_alg', 'mult_alg', 'mult_estimate'], 6: ['mult_alg', 'mult_alg', 'mult_alg', 'pp_2x2'],
                7: ['mult_alg', 'mult_alg', 'mult_alg', 'mult_estimate', 'pp_2x2'], 8: ['div_strategy', 'div_strategy', 'div_strategy', 'div_strategy'], 9: ['div_2digit', 'div_2digit', 'div_2digit', 'div_strategy'], 10: ['div_4digit', 'div_4digit', 'div_4digit', 'div_2digit'], 11: ['div_remainder', 'div_remainder', 'div_remainder', 'div_4digit'],
                12: ['remainder_meaning', 'remainder_meaning', 'div_remainder', 'div_2digit'], 13: ['remainder_meaning', 'remainder_meaning', 'remainder_meaning', 'div_remainder'], 14: ['remainder_meaning', 'remainder_meaning', 'remainder_meaning', 'multistep'], 15: ['mult_alg', 'div_2digit', 'mult_alg', 'div_4digit', 'div_remainder'],
                16: ['multistep', 'multistep', 'multistep', 'remainder_meaning'], 17: ['mult_alg', 'pp_2x2', 'div_2digit', 'div_remainder', 'remainder_meaning', 'multistep']},
    'math-u5': {1: ['powers_ten', 'powers_ten', 'powers_ten', 'powers_ten'], 2: ['dec_forms', 'dec_forms', 'dec_place', 'dec_forms'], 3: ['dec_grid', 'dec_grid', 'dec_place', 'dec_place', 'dec_grid'], 4: ['dec_forms', 'dec_forms', 'dec_place', 'dec_grid'], 5: ['dec_compare', 'dec_compare', 'dec_compare', 'dec_compare'], 6: ['dec_round', 'dec_round', 'dec_round', 'dec_round'],
                7: ['dec_x_pow10', 'dec_x_pow10', 'dec_x_pow10', 'powers_ten'], 8: ['powers_ten', 'dec_place', 'dec_compare', 'dec_round', 'dec_x_pow10', 'dec_forms'], 9: ['dec_add', 'dec_add', 'dec_add', 'dec_money'], 10: ['dec_sub', 'dec_sub', 'dec_sub', 'dec_money'], 11: ['dec_money', 'dec_money', 'dec_money', 'dec_add', 'dec_sub'],
                12: ['dec_x_whole', 'dec_x_whole', 'dec_x_whole', 'dec_context'], 13: ['dec_x_dec', 'dec_x_dec', 'dec_x_dec', 'dec_x_whole'], 14: ['dec_x_pow10', 'dec_x_dec', 'dec_x_whole', 'dec_x_pow10'], 15: ['dec_div_whole', 'dec_div_whole', 'dec_div_whole', 'dec_context'], 16: ['dec_div_dec', 'dec_div_dec', 'dec_div_dec', 'dec_div_whole'],
                17: ['dec_context', 'dec_context', 'dec_context', 'dec_div_whole'], 18: ['what_op', 'what_op', 'what_op', 'what_op'], 19: ['dec_compare', 'dec_round', 'dec_add', 'dec_sub', 'dec_x_whole', 'dec_div_whole', 'what_op']},
    'math-u6': {1: ['frac_add_unlike', 'frac_add_unlike', 'frac_add_unlike', 'frac_add_unlike'], 2: ['frac_add_unlike', 'frac_add_unlike', 'frac_sum_to', 'frac_add_unlike'], 3: ['frac_sub_unlike', 'frac_sub_unlike', 'frac_sub_unlike', 'frac_add_unlike'], 4: ['frac_sum_to', 'frac_sum_to', 'frac_sum_to', 'frac_add_unlike'],
                5: ['mixed_add_sub', 'mixed_add_sub', 'mixed_add_sub', 'frac_sub_unlike'], 6: ['frac_word', 'frac_word', 'frac_word', 'mixed_add_sub'], 7: ['whole_times_frac', 'whole_times_frac', 'frac_of_whole', 'frac_story'], 8: ['area_frac_sides', 'area_frac_sides', 'area_frac_sides', 'frac_x_frac_area'],
                9: ['frac_x_frac', 'frac_x_frac', 'frac_x_frac', 'scaling'], 10: ['mixed_x', 'mixed_x', 'mixed_x', 'frac_x_frac'], 11: ['frac_x_frac', 'mixed_x', 'area_frac_sides', 'recipe', 'scaling'], 12: ['frac_add_unlike', 'frac_sub_unlike', 'mixed_add_sub', 'frac_x_frac', 'mixed_x', 'frac_word']},
    'math-u7': {1: ['coord_read', 'coord_read', 'coord_read', 'coord_read'], 2: ['coord_read', 'coord_read', 'coord_shape', 'coord_read'], 3: ['quad_props', 'quad_props', 'quad_props', 'quad_props'], 4: ['quad_props', 'quad_props', 'quad_props', 'quad_props'], 5: ['coord_shape', 'coord_shape', 'coord_shape', 'quad_props'],
                6: ['two_rules', 'two_rules', 'two_rules', 'two_rules'], 7: ['pattern_graph', 'pattern_graph', 'pattern_graph', 'two_rules'], 8: ['linegraph_read', 'linegraph_read', 'linegraph_read', 'coord_read'], 9: ['coord_read', 'coord_shape', 'quad_props', 'two_rules', 'pattern_graph', 'linegraph_read']},
    'math-u7a': {1: ['convert_customary', 'convert_customary', 'convert_customary', 'convert_customary', 'convert_customary'], 2: ['convert_metric', 'convert_metric', 'convert_metric', 'convert_metric', 'convert_customary']},
    'math-u8': {1: ['frac_add_unlike', 'share_story', 'frac_x_frac', 'mixed_x', 'whole_div_unit', 'unit_div_whole'], 2: ['mult_alg', 'mult_alg', 'div_2digit', 'div_remainder', 'remainder_meaning', 'multistep'], 3: ['dec_place', 'dec_compare', 'dec_round', 'dec_add', 'dec_x_dec', 'dec_div_whole'],
                4: ['vol_formula', 'vol_missing', 'vol_two_prisms', 'convert_customary', 'convert_metric', 'vol_real'], 5: ['oo_eval', 'oo_words', 'two_rules', 'coord_read', 'quad_props', 'linegraph_read'], 6: ['multistep', 'multistep', 'dec_money', 'frac_word', 'remainder_meaning', 'convert_metric'],
                7: ['vol_formula', 'oo_eval', 'share_story', 'frac_x_frac', 'mult_alg', 'div_remainder', 'dec_compare', 'dec_x_whole', 'frac_add_unlike', 'coord_read', 'quad_props', 'convert_customary']},
}
EXIT = 2   # generated exit-ticket questions per lesson (the first two generators of the lesson, with fresh numbers)

# ───────────────────────── build ─────────────────────────
def clean(p):
    a = p.get('answer')
    def val(t):
        t = str(t).strip(); m = re.match(r'^(-?)(\d+) (\d+)/(\d+)$', t)
        if m: v = Fr(int(m.group(2))) + Fr(int(m.group(3)), int(m.group(4))); return -v if m.group(1) else v
        return Fr(t)
    if 'miss' in p:
        try: af = val(a) if isinstance(a, str) else None
        except Exception: af = None
        def same(k):
            try: return af is not None and val(k) == af
            except Exception: return False
        p['miss'] = {k: v for k, v in p['miss'].items() if k != '-1' and not same(k)}
        if not p['miss']: del p['miss']
    return p

def build_unit(uid):
    out = {}
    for n, gens in MAP[uid].items():
        r = random.Random(uid + ':' + str(n))
        probs = []
        for g in gens:
            for _ in range(20):
                p = clean(G[g](r))
                sig = p['q'] + str(p.get('answer'))
                if sig not in [x['q'] + str(x.get('answer')) for x in probs]: break
            probs.append(p)
        ex = []
        r2 = random.Random(uid + ':' + str(n) + ':exit')
        for g in gens[:EXIT]:
            p = clean(G[g](r2)); p.pop('hint', None); ex.append(p)
        out[n] = {'practice': probs, 'exit': ex}
    return out

def check(p, where):
    a = p.get('answer')
    if 'choices' in p:
        assert isinstance(a, int) and 0 <= a < len(p['choices']), where + ' answer index'
        assert len(set(p['choices'])) == len(p['choices']), where + ' duplicate choices'
        for k in p.get('wrong', {}): assert int(k) != a, where + ' note on the right choice'
    elif p.get('type') == 'text': assert p.get('accept'), where + ' no accept'
    else:
        assert isinstance(a, str) and re.match(r'^-?\d+( \d+/\d+)?$|^-?\d+/\d+$|^-?\d*\.\d+$', a), where + ' bad answer ' + repr(a)
        for k in p.get('miss', {}): assert k != a, where + ' miss equals the answer'
    assert p.get('hint') or 'exit' in where, where + ' no hint'
    assert p.get('why'), where + ' no why'

def main():
    total = 0
    for uid in MAP:
        data = build_unit(uid)
        for n, d in data.items():
            for i, p in enumerate(d['practice']): check(p, uid + ' L' + str(n) + ' P' + str(i + 1))
            for i, p in enumerate(d['exit']): check(p, uid + ' L' + str(n) + ' exit' + str(i + 1))
            total += len(d['practice']) + len(d['exit'])
        if CHECK: continue
        path = os.path.join(ROOT, 'lessons', 'data', uid + '.js')
        src = open(path, encoding='utf-8').read()
        src = re.sub(r'\n/\* BUILT:extra \*/.*?/\* /BUILT \*/\n?', '\n', src, flags=re.S).rstrip('\n') + '\n'
        js = json.dumps({str(k): v for k, v in data.items()}, ensure_ascii=False, separators=(',', ':'))
        block = '/* BUILT:extra */\n/* Generated practice + exit questions (python3 _tools/content/gen_math.py). Do not edit by hand: rerun the script. */\nLessonKit.extend(' + json.dumps(uid) + ', ' + js + ');\n/* /BUILT */\n'
        open(path, 'w', encoding='utf-8').write(src + block)
    print(total, 'generated problems', '(checked only)' if CHECK else 'written')

if __name__ == '__main__': main()
