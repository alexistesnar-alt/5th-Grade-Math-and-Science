#!/usr/bin/env python3
"""Build food-fight/index.html (ONE self-contained file) from game.html + questions.js.
   Run: python3 food-fight/source/build.py   (then node food-fight/source/test_questions.js)"""
import os
here = os.path.dirname(os.path.abspath(__file__))
game = open(os.path.join(here, 'game.html'), encoding='utf-8').read()
q = open(os.path.join(here, 'questions.js'), encoding='utf-8').read()
q = q.replace("if(typeof module!=='undefined')module.exports=FFQ;\n", '')
assert game.count('/*FFQ*/') == 1
out = game.replace('/*FFQ*/', q.strip())
# Apps Script HtmlService treats "<?" as a scriptlet only in templates; we use createHtmlOutputFromFile, but stay safe.
assert '<?' not in out and 'github' not in out.lower().replace('github pages', '')
open(os.path.join(here, '..', 'index.html'), 'w', encoding='utf-8').write(out)
print('wrote food-fight/index.html', len(out.encode('utf-8')), 'bytes')
