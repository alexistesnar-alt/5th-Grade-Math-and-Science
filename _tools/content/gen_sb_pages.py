"""Builds the Skill Builders pages: skill-builders/<uid>.html (mini-lessons), <uid>-practice.html, and index.html.
Content lives in skill-builders/skills/<uid>.js. Run: python3 _tools/content/gen_sb_pages.py
(c) 2026 Alexis Tesnar. All rights reserved."""
import os, json

ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
SB = os.path.join(ROOT, 'skill-builders')
V = '20261217s'

UNITS = [
    ('math-u0', 'Math · Launch', 'Data and Graphs', 'Datos y gráficas', '../math/unit-0.html'),
    ('math-u1', 'Math Unit 1', 'Volume', 'Volumen', ''),
    ('math-u1a', 'Math Mini-Unit', 'Order of Operations', 'Orden de las operaciones', ''),
    ('math-u2', 'Math Unit 2', 'Fractions as Division and Multiplying Fractions', 'Fracciones como división y multiplicar fracciones', ''),
    ('math-u3', 'Math Unit 3', 'Multiplying and Dividing Fractions', 'Multiplicar y dividir fracciones', ''),
    ('math-u4', 'Math Unit 4', 'Multiplication and Division', 'Multiplicación y división', ''),
    ('math-u5', 'Math Unit 5', 'Place Value and Decimals', 'Valor posicional y decimales', ''),
    ('math-u6', 'Math Unit 6', 'Adding, Subtracting and Multiplying Fractions', 'Sumar, restar y multiplicar fracciones', ''),
    ('math-u7', 'Math Unit 7', 'The Coordinate Plane and Shapes', 'El plano de coordenadas y las figuras', ''),
    ('math-u7a', 'Math Mini-Unit', 'Measurement Conversions', 'Conversiones de medidas', ''),
    ('math-u8', 'Math Unit 8', 'EOG Review', 'Repaso EOG', ''),
    ('sci-u0', 'Science · Launch', 'Thinking Like a Scientist', 'Pensar como científico', ''),
    ('sci-u1', 'Science Unit 1', 'The Human Body', 'El cuerpo humano', ''),
    ('sci-u2', 'Science Unit 2', 'Traits and Heredity', 'Rasgos y herencia', ''),
    ('sci-u3', 'Science Unit 3', 'Ecosystems', 'Ecosistemas', ''),
    ('sci-u4', 'Science Unit 4', 'Water, Weather and Climate', 'Agua, tiempo y clima', ''),
    ('sci-u5', 'Science Unit 5', 'Changes in Matter', 'Cambios en la materia', ''),
    ('sci-u6', 'Science Unit 6', 'Heat and Materials', 'Calor y materiales', ''),
    ('sci-u7', 'Science Unit 7', 'Forces and Motion', 'Fuerzas y movimiento', ''),
    ('sci-u8', 'Science Unit 8', 'End-of-Year Review', 'Repaso de fin de año', ''),
]

def lesson_dir(uid):
    sub, u = uid.split('-')
    return ('math/' if sub == 'math' else 'science/') + u.replace('u', 'unit') + '.html'

HEAD = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title} · Skill Builders — Ms. Tesnar's Class</title>
<link href="../fonts/fonts.css" rel="stylesheet">
<link rel="stylesheet" href="skills/sb.css?v={v}">
<script src="../tracker-config.js"></script>
<script src="../score-send.js?v=20261217a"></script>
'''

def scripts(uid, path):
    return (('<script>window.SB_PATH = 1;</script>\n' if path else '') +
            ''.join('<script src="skills/%s?v=%s"></script>\n' % (f, V) for f in ['sb.js', 'sbfig.js', 'sb5.js', uid + '.js', 'sbcalc.js', 'sbvideo.js']) +
            '<script src="../brand.js"></script>\n')

def page(uid, label, en, es, mode):
    lessons = mode == 'lessons'
    other = ('%s-practice.html' % uid) if lessons else ('%s.html' % uid)
    t = '%s: %s' % (label, 'Mini-Lessons' if lessons else 'Practice Set')
    intro = ('Each lesson is one short path: watch, walk through an example, check, then practice. About 10 minutes.<span class="es">Cada lección es un camino corto: mira, sigue un ejemplo, comprueba y practica. Unos 10 minutos.</span>'
             if lessons else 'One problem at a time. Use a hint if you get stuck, then send your work below.<span class="es">Un problema a la vez. Usa una pista si te atoras y luego envía tu trabajo abajo.</span>')
    return (HEAD.format(title=t, v=V) + scripts(uid, lessons) + '''</head>
<body>
<!-- SITE-BAR -->
<script src="../site-bar.js"></script>
<div class="sb-wrap">
<div class="noprint"><a class="sb-back" href="index.html#{uid}">← All Skill Builders · Todos</a></div>
<header class="sb-head noprint"><div class="k">Skill Builders · {label}</div><h1>{en}: {kind}<span class="es">{es}: {kes}</span></h1><p>{intro}</p></header>
<div id="sb" data-unit="{uid}" data-mode="{mode}"></div>
<div class="noprint">
<div id="send"></div>
<div class="sb-more"><a href="{other}">{otxt} →<span>{osub}</span></a><a href="../{ld}">Unit page<span>The full lessons, quizzes and printables.</span></a></div>
<p class="pr-row pr-links">Printable copy: <a href="{me}?paper=1">Print or save as PDF</a> · <a href="#" onclick="if(confirm('Clear the saved answers on this laptop? · ¿Borrar las respuestas guardadas?'))SB.startOver();return false">Start over · Empezar de nuevo</a></p>
</div>
</div>
<script src="../student-fx.js"></script>
</body>
</html>
''').format(uid=uid, label=label, en=en, es=es, kind='Mini-Lessons' if lessons else 'Practice Set', kes='Minilecciones' if lessons else 'Práctica',
            intro=intro, mode=mode, other=other, otxt='Practice Set' if lessons else 'Mini-Lessons',
            osub='Practice the skills, one problem at a time.' if lessons else 'Watch, walk through, check.',
            ld=lesson_dir(uid), me=('%s.html' % uid) if lessons else ('%s-practice.html' % uid))

INDEX = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Skill Builders — Ms. Tesnar's Class</title>
<link href="../fonts/fonts.css" rel="stylesheet">
<link rel="stylesheet" href="skills/sb.css?v={v}">
<script src="../brand.js"></script>
<script>window.SB_NOSTART = 1;</script>
<script src="skills/sb.js?v={v}"></script>
<script src="skills/sbfig.js?v={v}"></script>
<script src="skills/sb5.js?v={v}"></script>
{units}<style>
.ix-unit{{background:#fff;border:1px solid #E3E5EA;border-radius:16px;padding:18px 20px;margin:16px 0;box-shadow:0 1px 3px rgba(0,0,0,.05)}}
.ix-unit:target{{outline:3px solid #FFC107}}
.ix-unit h2{{margin:0 0 4px;font-size:1.25rem}}.ix-unit .lab{{font-size:.8rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#B07B00}}
.ix-ls{{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px;margin:12px 0}}
.ix-ls a{{display:block;padding:10px 12px;border:1px solid #D9DEE7;border-radius:10px;text-decoration:none;color:#1E2D4F;font-weight:600}}
.ix-ls a:hover{{border-color:#1E2D4F;background:#F7F9FC}}
.ix-go{{display:flex;gap:10px;flex-wrap:wrap}}.ix-go a{{padding:8px 14px;border-radius:999px;background:#1E2D4F;color:#fff;text-decoration:none;font-weight:700}}
.ix-go a.o{{background:#fff;color:#1E2D4F;border:2px solid #1E2D4F}}
.ix-jump{{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0}}.ix-jump a{{font-size:.85rem;padding:4px 10px;border-radius:999px;background:#EEF1F7;color:#1E2D4F;text-decoration:none;font-weight:600}}
</style>
</head>
<body>
<!-- SITE-BAR -->
<script src="../site-bar.js"></script>
<div class="sb-wrap">
<header class="sb-head"><div class="k">Skill Builders · Math and Science</div><h1>Skill Builders<span class="es">Constructores de habilidades</span></h1>
<p>Short mini-lessons for every unit: watch a short animation, walk through one example, check your understanding, then practice. Every page has English and Spanish, can be printed, and your work can be sent to your teacher.<span class="es">Minilecciones cortas para cada unidad: mira una animación, sigue un ejemplo, comprueba lo que sabes y practica. Cada página está en inglés y español, se puede imprimir, y puedes enviar tu trabajo a tu maestra.</span></p>
<div class="ix-jump" id="jump"></div></header>
<div id="ix"></div>
<p class="pr-row" style="text-align:center;color:#5B6475;font-size:.85rem">© 2026 Alexis Tesnar. All rights reserved.</p>
</div>
<script>
(function () {{
  var U = {meta};
  var box = document.getElementById('ix'), jump = document.getElementById('jump');
  U.forEach(function (m) {{
    var S = SB.units[m.uid]; if (!S) return;
    var d = document.createElement('section'); d.className = 'ix-unit'; d.id = m.uid;
    var ls = S.lessons.map(function (L, i) {{ return '<a href="' + m.uid + '.html#lesson-' + L.id + '">' + (i + 1) + '. ' + L.title + '</a>'; }}).join('');
    d.innerHTML = '<div class="lab">' + m.label + '</div><h2>' + m.en + '<span class="es">' + m.es + '</span></h2>' +
      '<div class="ix-ls">' + ls + '</div><div class="ix-go"><a href="' + m.uid + '.html">Mini-Lessons · Minilecciones</a><a class="o" href="' + m.uid + '-practice.html">Practice Set · Práctica (' + (S.practice || []).length + ')</a></div>';
    box.appendChild(d);
    var j = document.createElement('a'); j.href = '#' + m.uid; j.textContent = m.label.replace('Math Mini-Unit', 'Math Mini') + (m.label.indexOf('Unit') < 0 && m.label.indexOf('Launch') < 0 ? '' : ''); jump.appendChild(j);
  }});
  /* links from the lesson pages: #<unit>-<lesson number> opens the matching mini-lesson */
  function go() {{
    var m = /^#((?:math|sci)-u\\d+a?)-(\\d+)$/.exec(location.hash); if (!m) {{ var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); return; }}
    var S = SB.units[m[1]]; if (!S) return; var n = +m[2], pick = S.lessons[0];
    S.lessons.forEach(function (L) {{ if ((L.from || []).indexOf(n) >= 0) pick = L; }});
    location.replace(m[1] + '.html#lesson-' + pick.id);
  }}
  go(); addEventListener('hashchange', go);
}})();
</script>
<script src="../student-fx.js"></script>
</body>
</html>
'''

def main():
    have = [u for u in UNITS if os.path.exists(os.path.join(SB, 'skills', u[0] + '.js'))]
    for uid, label, en, es, _ in have:
        for mode, name in (('lessons', uid + '.html'), ('practice', uid + '-practice.html')):
            open(os.path.join(SB, name), 'w', encoding='utf-8').write(page(uid, label, en, es, mode))
    meta = [{'uid': u, 'label': l, 'en': en, 'es': es} for u, l, en, es, _ in have]
    units = ''.join('<script src="skills/%s.js?v=%s"></script>\n' % (u[0], V) for u in have)
    open(os.path.join(SB, 'index.html'), 'w', encoding='utf-8').write(INDEX.format(v=V, units=units, meta=json.dumps(meta, ensure_ascii=False)))
    print('units with content:', len(have), [u[0] for u in have])

if __name__ == '__main__':
    main()
