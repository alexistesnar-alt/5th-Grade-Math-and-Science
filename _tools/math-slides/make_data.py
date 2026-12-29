"""Writes math/slides/im-data.js from map.json: which IM lesson slides show on which math lesson page.
Run from the repo root:  python3 _tools/math-slides/make_data.py
The pictures and PowerPoints are in the math-slides branch of this repo (folder math-slides)."""
import json
M = json.load(open('_tools/math-slides/map.json'))
key = lambda k: 'im-u%s-l%s' % tuple(k.split('.'))
owner = {k: u for u, L in M['map'].items() for d in L.values() for k in d}
decks = {}
for k in sorted(M['count'], key=lambda k: tuple(map(int, k.split('.')))):
    u, l = k.split('.')
    decks[key(k)] = {'t': 'IM Unit %s Lesson %s: %s' % (u, l, M['names'][k]), 's': 'IM Lesson %s' % l if owner[k].rstrip('a') == 'math-u' + u else 'IM Unit %s Lesson %s' % (u, l),
                     'u': owner[k], 'n': M['count'][k], 'im': 1, 'dl': [['PowerPoint', '#pptx/unit-%s-lesson-%s-slides.pptx' % (u, l)]]}
lessons = {u: {n: [[key(k), 1, M['count'][k]] for k in d] for n, d in L.items()} for u, L in M['map'].items()}
open('math/slides/im-data.js', 'w').write(
 '/* Math lesson slides: IM K-5 Math (Illustrative Mathematics, CC BY 4.0), slide decks by Kendall Hunt (CC BY-NC 4.0).\n'
 '   Made by _tools/math-slides/make_data.py. Do not edit by hand. */\n'
 '(function () {\n  var D = window.BCS_DATA = window.BCS_DATA || { decks: {}, lessons: {}, files: {}, links: {} };\n'
 '  var K = ' + json.dumps(decks, separators=(',', ':')) + ';\n  var L = ' + json.dumps(lessons, separators=(',', ':')) + ';\n'
 '  Object.keys(K).forEach(function (k) { D.decks[k] = K[k]; });\n  Object.keys(L).forEach(function (u) { D.lessons[u] = L[u]; });\n})();\n')
print(len(decks), 'decks,', sum(len(L) for L in lessons.values()), 'lesson pages')
