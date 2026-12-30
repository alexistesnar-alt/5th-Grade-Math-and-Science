#!/usr/bin/env python3
"""© 2026 Alexis Tesnar. All rights reserved.
Builds the 6 page files of Ms. Tesnar's Class Arcade (class-hub/): Home, FoodFight, Squeaky, Mansion, Ripples, Music.
Run from the repository root:  python3 class-hub/source/build.py
Inputs: class-hub/source/home.html + tc.js, food-fight/index.html (built), squeaky-cheeks-class-cup/index.html (built),
        class-hub/source/ripples-original.html + music-original.html (from the 8th grade site)."""
import os, re
HERE = os.path.dirname(os.path.abspath(__file__)); HUB = os.path.dirname(HERE); ROOT = os.path.dirname(HUB)
rd = lambda p: open(p, encoding='utf-8').read()
tc = rd(os.path.join(HERE, 'tc.js'))
META = ('<meta name="author" content="Alexis Tesnar">\n<meta name="copyright" content="© 2026 Alexis Tesnar. All rights reserved.">\n'
        '<meta name="robots" content="noai, noimageai">\n<!-- © 2026 Alexis Tesnar. All rights reserved. No part of this page may be copied, reused, changed, '
        'or given to any AI tool (for training, copying, or building on it) without written permission from Alexis Tesnar. -->')
def rep(s, a, b, n=1):
    assert s.count(a) == n, (a[:70], s.count(a)); return s.replace(a, b)
def out(name, s):
    assert '<?' not in s, name
    open(os.path.join(HUB, name + '.html'), 'w', encoding='utf-8').write(s); print('wrote class-hub/%s.html' % name, len(s.encode('utf-8')), 'bytes')

# Home
out('Home', rd(os.path.join(HERE, 'home.html')))

# Food Fight + tracker (time, rounds = lunch periods cleared)
s = rd(os.path.join(ROOT, 'food-fight', 'index.html'))
s = rep(s, '<body>\n', '<body>\n<script>\n' + tc + '\n</script>\n')
s = rep(s, 'function right(given){G.right++;', 'function right(given){TC.answer(1);G.right++;')
s = rep(s, 'function wrong(given){G.wrong++;', 'function wrong(given){TC.answer(0);G.wrong++;')
s = rep(s, 'function winPeriod(){', 'function winPeriod(){TC.round();')
s = rep(s, 'showMenu();fit();requestAnimationFrame(step);', "showMenu();fit();requestAnimationFrame(step);TC.start('Cafeteria Food Fight');")
out('FoodFight', s)

# Squeaky Cheeks WITHOUT the Class Cup contest + tracker (rounds = rooms cleared)
s = rd(os.path.join(ROOT, 'squeaky-cheeks-class-cup', 'index.html'))
a, b = s.index('/* ================= class cup ================= */'), s.index('/* ================= boot ================= */')
stub = ("/* ================= no contest (Class Arcade) ================= */\n"
        "/* Ms. Tesnar, Nov 28, 2026: no homeroom contest. Right answers and cleared rooms go to the Class Arcade tracker (TC). */\n"
        "const Cup={on:()=>false,home:()=>'',need:()=>false,add(k){if(k>=10)TC.round();else TC.answer(1)},flush(){},ask(f){if(f)f()},"
        "start(){TC.start('Squeaky Cheeks')},render(){},reviewUnit:()=>3};\n")
s = s[:a] + stub + s[b:]
s = rep(s, 'function wrong(){\n  G.wrong++;', 'function wrong(){\n  TC.answer(0);G.wrong++;')
s = rep(s, '<body>', '<body>\n<script>\n' + tc + '\n</script>')
out('Squeaky', s)

# Squeaky Cheeks: The Mansion (new version) + tracker (rounds = rooms cleared)
s = rd(os.path.join(ROOT, 'arcade', 'squeaky-mansion.html'))
s = rep(s, '<link href="../fonts/fonts.css" rel="stylesheet">', '<link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Fredoka:wght@400;500;600;700&display=swap" rel="stylesheet">')
s = rep(s, '<script src="../tracker-config.js"></script>\n<script src="../arcade-send.js" data-game="Squeaky Cheeks: The Mansion" data-unit="mix"></script>\n<script src="../site-bar.js"></script>\n',
        '<script>\n' + tc + '\n</script>\n')
s = rep(s, '<a class="back" href="index.html">← The Arcade</a>', '<a class="back" href="%%APP_URL%%" target="_top">← Math Review Arcade</a>')
s = rep(s, '  try{if(window.ArcadeSend)ArcadeSend.answer(ok)}catch(e){}\n', '  TC.answer(ok?1:0);\n')
s = rep(s, 'function showWin(){', 'function showWin(){TC.round();')
s = rep(s, "$('#bStart').focus();\n})();", "$('#bStart').focus();\nTC.start('Squeaky Cheeks: The Mansion');\n})();")
s = rep(s, '<script src="../site-config.js"></script>\n', '')
um = rd(os.path.join(ROOT, 'arcade', 'unit-math.js')); assert '</script' not in um
s, k = re.subn(r'<script src="unit-math\.js[^"]*"></script>', lambda m: '<script>\n' + um + '\n</script>', s); assert k == 1
assert '../' not in s, 'relative link left'
out('Mansion', s)

# Ripples (calm pond): no data is ever sent
s = rd(os.path.join(HERE, 'ripples-original.html'))
s = rep(s, '<meta charset="UTF-8">', '<meta charset="UTF-8">\n' + META)
s = rep(s, "<title>Ripples — Reset Room — Math Class</title>", "<title>Ripples — Reset Room</title>")
s = rep(s, '<script src="../site-bar.js"></script>', '')
s = rep(s, '<a class="back" href="reset-room.html">← Reset Room</a>', '<a class="back" href="%%APP_URL%%" target="_top">← Math Review Arcade</a>')
s = rep(s, '<a class="go" href="reset-room.html">Back to the Reset Room</a>', '<a class="go" href="%%APP_URL%%" target="_top">Back to the Math Review Arcade</a>')
s = rep(s, "let your teacher know.", "let Ms. Tesnar know.")
s = rep(s, "Let your teacher know how you are doing. They can help.", "Let Ms. Tesnar know how you are doing. She can help.")
s = rep(s, '</main>', '<p style="text-align:center;font-size:12px;opacity:.6;margin-top:18px">© 2026 Alexis Tesnar. All rights reserved.</p>\n</main>')
assert 'Math Class</title>' not in s
out('Ripples', s)

# Chill Music: no data is ever sent; the "Generation Alpha hits" joke style is left out
s = rd(os.path.join(HERE, 'music-original.html'))
s = rep(s, '<meta charset="UTF-8">', '<meta charset="UTF-8">\n' + META)
s = rep(s, "<title>Chill Math Music — Math Class</title>", "<title>Chill Music</title>")
s = rep(s, '<script src="../site-bar.js"></script>', '')
s = rep(s, '<a class="back" href="reset-room.html">← Reset Room</a>', '<a class="back" href="%%APP_URL%%" target="_top">← Math Review Arcade</a>')
s = rep(s, '<button type="button" data-v="genalpha">Generation Alpha hits</button>', '')
s = rep(s, "  Object.assign(S, saved);\n", "  Object.assign(S, saved);\n  if (S.style === 'genalpha') S.style = 'lofi';   // Class Arcade: that joke style is not offered\n")
s = rep(s, '</main>', '<p style="text-align:center;font-size:12px;opacity:.6;margin-top:18px">© 2026 Alexis Tesnar. All rights reserved.</p>\n</main>')
out('Music', s)
