/* ==========================================================================
   5th Grade Math & Science — side menu (Dec 16, 2026; same design as the 8th grade site)
   A slim rail of icons on the left; each one opens a drawer that says what the section is for and lists its pages.
   site-bar.js loads this file on every page (?nav=top on a page brings the old top bar back on that browser only).
   Edit the menu in the S list below. "This unit" comes from site-config.js.
   Styles live in a shadow root, so pages never change the menu and the menu never changes pages.
   ========================================================================== */
(function () {
  if (document.getElementById('side-nav')) return;
  var me = document.currentScript, root = (me && me.src || '').replace(/side-nav\.js(\?.*)?$/, '');
  var here = location.href.split('#')[0].split('?')[0], rel = here.indexOf(root) === 0 ? here.slice(root.length) : '';
  if (rel === '' || /\/$/.test(rel)) rel += 'index.html';

  // icon paths (simple line icons, 24×24)
  var I = {
    home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',
    book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7',
    m1: 'M4 19V5h4l4 8 4-8h4v14',
    star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
    game: 'M6 9h12a4 4 0 0 1 4 4v1a3 3 0 0 1-5.4 1.8L15 14H9l-1.6 1.8A3 3 0 0 1 2 14v-1a4 4 0 0 1 4-4zM7 11v3M5.5 12.5h3M16 12h.01M18 13.5h.01',
    wave: 'M2 12c2.5-3 5-3 7.5 0s5 3 7.5 0 4-2 5-1M2 17c2.5-3 5-3 7.5 0s5 3 7.5 0 4-2 5-1M9 4v4M15 6v2',
    calc: 'M6 2h12a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM8 6h8v4H8zM8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01',
    flag: 'M5 21V4M5 4h11l-2 4 2 4H5',
    info: 'M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zM12 11v6M12 7h.01',
    note: 'M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
    puzzle: 'M10 3h4v3a2 2 0 1 0 4 0V3h3v7h-3a2 2 0 1 0 0 4h3v7h-7v-3a2 2 0 1 0-4 0v3H3v-7h3a2 2 0 1 0 0-4H3V3z',
    search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5',
    gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
    flask: 'M9 3h6M10 3v6L4 19a2 2 0 0 0 1.8 3h12.4a2 2 0 0 0 1.8-3L14 9V3M7 15h10',
    menu: 'M4 6h16M4 12h16M4 18h16', close: 'M6 6l12 12M18 6L6 18', chev: 'M9 6l6 6-6 6'
  };
  var MU = [['unit0.html', 'Launch', 'Launching the Year'], ['unit1.html', 'Unit 1', 'Finding Volume'], ['unit1a.html', 'Mini-Unit', 'Order of Operations'],
    ['unit2.html', 'Unit 2', 'Fractions as Quotients & Fraction Multiplication'], ['unit3.html', 'Unit 3', 'Multiplying & Dividing Fractions'],
    ['unit4.html', 'Unit 4', 'Multi-Digit Multiplication & Division'], ['unit5.html', 'Unit 5', 'Place Value & Decimals'],
    ['unit6.html', 'Unit 6', 'More Decimal & Fraction Operations'], ['unit7.html', 'Unit 7', 'Shapes on the Coordinate Plane'], ['unit7a.html', 'Mini-Unit', 'Measurement'], ['unit8.html', 'Unit 8', 'Putting It All Together & EOG Review']];
  var SU = [['unit0.html', 'Unit 0', 'Building a Community of Scientists'], ['unit1.html', 'Unit 1', 'Fueling Athletes (body systems)'], ['unit2.html', 'Unit 2', 'Paws, Patterns & Pedigrees (traits)'],
    ['unit3.html', 'Unit 3', 'The Gray Ghosts (ecosystems)'], ['unit4.html', 'Unit 4', 'The Great Smoky Mountains (weather & climate)'], ['unit5.html', 'Unit 5', 'The Green Lady (matter)'],
    ['unit6.html', 'Unit 6', 'An EGGcellent Material (heat & energy)'], ['unit7.html', 'Unit 7', 'Skateology (force & motion)'], ['unit8.html', 'Unit 8', 'End of the Year Review']];
  var X = function (t, h, n) { return { t: t, h: h, n: n }; };
  var S = [
    { id: 'ma', icon: 'book', label: 'Math', title: 'Math', desc: 'Your math units. Each lesson page has the goals, notes, practice, a lab and an exit ticket, in order.',
      links: [{ t: 'This unit', h: 'math/index.html', tu: 'math' }, X('Math home', 'math/index.html', 'the year at a glance')].concat(MU.map(function (u) { return X(u[1], 'math/' + u[0], u[2]); }))
        .concat([X('Extra Practice', 'practice/index.html', 'more problems for each unit'), X('Unit Projects', 'projects/index.html', 'one big project per unit'), X('Formula Sheet', 'formulas.html'), X('Vocabulary', 'vocabulary.html', 'key words for every unit')]),
      sec: ['math/', 'practice/', 'projects/', 'formulas', 'vocabulary'] },
    { id: 'sc', icon: 'flask', label: 'Science', title: 'Science', desc: 'Your science units. Each unit starts with a puzzle (a phenomenon) and has lessons, notebooks and virtual labs.',
      links: [{ t: 'This unit', h: 'science/index.html', tu: 'science' }, X('Science home', 'science/index.html', 'the year at a glance')].concat(SU.map(function (u) { return X(u[1], 'science/' + u[0], u[2]); }))
        .concat([X('Science Notebooks', 'notes/index.html', 'interactive notes for each unit'), X('Virtual Science Lab', 'lab/index.html', 'experiments you can run on a laptop'), X('PhET Simulations', 'lab/phet.html', 'free science and math sims'), X('Unit Projects', 'projects/index.html', 'one big project per unit')]),
      sec: ['science/', 'notes/', 'lab/'] },
    { id: 'pr', icon: 'puzzle', label: 'Practice', title: 'Practice & Review', desc: 'Stuck on a skill, or getting ready for a test? Fast facts, leveled practice and review.',
      links: [X('Fluency Lab', 'fluency-lab/index.html', 'math facts to automatic'), X('Learning Lab', 'learning-lab/index.html', 'practice one skill at a time'), X('Extra Practice', 'practice/index.html', 'more problems for each math unit'), X('Skill Builders', 'skill-builders/index.html', 'short mini-lessons for every unit, English and Spanish'),
        X('EOG Review', 'math/unit8.html', 'getting ready for the end-of-grade test')],
      sec: ['fluency-lab/', 'learning-lab/', 'skill-builders/'] },
    { id: 'ar', icon: 'game', label: 'Arcade', title: 'Arcade, Music & Reset Room', desc: 'Finished your work? Math games, focus music and the Reset Room (a calm-down space).',
      links: [X('Math Arcade', 'arcade/index.html', 'every math game'), X('Reset Room', 'reset/index.html', 'calm-down activities'), { t: 'Chill Math Music', n: 'small player that keeps playing', music: true }], sec: ['arcade/', 'reset/'] },
    { id: 'ci', icon: 'info', label: 'Class Info', title: 'Class Info', desc: 'Class information, Google Classroom links and family resources.',
      links: [X('Class Information', 'class-information.html'), X('Resources', 'resources.html', 'links for students and families'), X('Home page', 'index.html')], sec: ['class-information', 'resources'] }
  ];
  var cur = null, best = 0;
  S.forEach(function (s) { (s.links || []).forEach(function (l) { if (l.h === rel) { cur = s.id; best = 999; } }); });
  if (!cur) S.forEach(function (s) { (s.sec || []).forEach(function (p) { if (rel.indexOf(p) === 0 && p.length > best) { best = p.length; cur = s.id; } }); });

  function svg(p, sz) { return '<svg viewBox="0 0 24 24" width="' + (sz || 22) + '" height="' + (sz || 22) + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + p + '"/></svg>'; }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function url(h) { return /^https?:/.test(h) ? h : root + h; }

  var host = document.createElement('div'); host.id = 'side-nav'; host.setAttribute('role', 'navigation'); host.setAttribute('aria-label', 'Site');
  var sr = host.attachShadow({ mode: 'open' });
  var W = 76;
  var css =
    ':host{all:initial}*{box-sizing:border-box}' +
    '.rail{position:fixed;left:0;top:0;bottom:0;width:' + W + 'px;background:#1E2D4F;color:#fff;font-family:Inter,system-ui,sans-serif;display:flex;flex-direction:column;align-items:stretch;z-index:2147483000;padding:8px 0;box-shadow:1px 0 0 rgba(0,0,0,.08)}' +
    '.rail button{background:none;border:0;color:#D9DEE8;font:600 11px Inter,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;gap:4px;padding:9px 2px;cursor:pointer;position:relative;width:100%}' +
    '.rail button span{text-align:center;line-height:1.15;max-width:72px}.rail button:hover{color:#fff;background:rgba(255,255,255,.06)}.rail button.cur{color:#fff}.rail button.cur::before{content:"";position:absolute;left:0;top:8px;bottom:8px;width:3px;border-radius:0 3px 3px 0;background:#FFC107}' +
    /* Dec 11, 2026 (the "MA MENU" button was confusing; the top left should take the visitor back to the home page):
       a Home link (house icon) at the very top, then a Menu button that opens the drawer. */
    '.rail a.home{color:#FFC107;text-decoration:none;font:600 11px Inter,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 2px 9px;width:100%}' +
    '.rail a.home:hover,.rail a.home:focus-visible{color:#fff;background:rgba(255,255,255,.06)}.rail a.home svg{width:26px;height:26px}' +
    '.rail button.menu{border-bottom:1px solid rgba(255,255,255,.12);margin-bottom:4px;padding-bottom:11px}' +
    '.rail .sp{flex:1}.rail .mus.on{color:#FFC107}' +
    '.scrim{position:fixed;inset:0;background:rgba(15,23,42,.35);z-index:2147483001}.scrim[hidden],.drawer[hidden]{display:none}' +
    '.drawer{position:fixed;left:0;top:0;bottom:0;width:min(380px,92vw);background:#fff;color:#1E2D4F;font-family:Inter,system-ui,sans-serif;z-index:2147483002;box-shadow:8px 0 30px rgba(15,23,42,.25);display:flex;flex-direction:column}' +
    '.dh{display:flex;align-items:center;justify-content:space-between;background:#1E2D4F;color:#fff;padding:14px 16px}.dh b{font:600 19px "Source Serif 4",Georgia,serif}.dh span{font-size:12px;color:#AEB7C8;display:block}' +
    '.dh a.dhome{color:#fff;text-decoration:none}.dh a.dhome:hover b,.dh a.dhome:focus-visible b{color:#FFC107}' +
    '.dh button{background:none;border:1px solid rgba(255,255,255,.3);color:#fff;border-radius:8px;width:36px;height:36px;cursor:pointer;display:flex;align-items:center;justify-content:center}' +
    '.list{overflow:auto;padding:8px 10px 20px;flex:1}' +
    '.sec{border-radius:12px;margin:4px 0}.sec.open{background:#F7F7F4}' +
    '.sh{width:100%;display:flex;align-items:center;gap:12px;background:none;border:0;text-align:left;padding:12px 10px;border-radius:12px;cursor:pointer;color:#1E2D4F;font:600 16px Inter,system-ui,sans-serif}' +
    '.sh:hover{background:#FFF6D6}.sh .ic{width:38px;height:38px;border-radius:10px;background:#EEF1F6;display:flex;align-items:center;justify-content:center;flex:none}' +
    '.sec.cur .sh .ic{background:#FFC107;color:#1E2D4F}.sh .tx{flex:1}.sh .chev{transition:transform .15s;color:#8A93A3}.sec.open .sh .chev{transform:rotate(90deg)}' +
    '.sb{padding:0 12px 12px 60px}.sb[hidden]{display:none}.sb p{margin:0 0 8px;font:400 14px/1.45 Inter,sans-serif;color:#46506A}' +
    '.sb a,.sb .lk{display:block;width:100%;text-align:left;background:#fff;border:1px solid #E3E5EA;border-radius:10px;padding:9px 12px;margin:6px 0;color:#1E2D4F;text-decoration:none;font:600 14.5px Inter,sans-serif;cursor:pointer}' +
    '.sb a:hover,.sb .lk:hover{border-color:#E0A800;background:#FFFBEB}.sb a[aria-current]{border-color:#FFC107;box-shadow:inset 3px 0 0 #FFC107}.sb small{display:block;font-weight:500;color:#6B7280;font-size:12.5px;margin-top:1px}' +
    '.mob{display:none;position:fixed;left:10px;top:10px;z-index:2147483000;background:#1E2D4F;color:#fff;border:0;border-radius:10px;height:42px;padding:0 14px;font:600 14px Inter,sans-serif;align-items:center;gap:8px;box-shadow:0 4px 14px rgba(15,23,42,.25);cursor:pointer}' +
    'button:focus-visible,a:focus-visible{outline:2px solid #FFC107;outline-offset:2px}' +
    '.srch{padding:10px 12px 4px;border-bottom:1px solid #EEF0F4}.srch input{width:100%;font:500 15px Inter,sans-serif;padding:10px 12px;border:1.5px solid #C9D1E3;border-radius:10px;color:#1E2D4F;outline:none}' +
    '.srch input:focus{border-color:#E0A800;box-shadow:0 0 0 3px rgba(255,193,7,.25)}.res{max-height:52vh;overflow:auto}.res:empty{display:none}' +
    '.res a{display:block;text-decoration:none;color:#1E2D4F;padding:9px 10px;border-radius:10px;margin:4px 0;font:600 14.5px Inter,sans-serif;border:1px solid #E3E5EA}.res a:hover,.res a:focus{border-color:#E0A800;background:#FFFBEB}' +
    '.res a small{display:block;font:500 12.5px Inter,sans-serif;color:#6B7280;margin-top:2px}.res a em{font-style:normal;font:700 10.5px Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#8A6100;margin-left:6px}.res p{margin:8px 4px;font:500 14px Inter,sans-serif;color:#6B7280}' +
    '.sb a.tu{border-color:#FFC107;background:#FFF6D6}' + '.sb a.dg[hidden]{display:none}' +
    '@media (max-width:760px){.rail{display:none}.mob{display:inline-flex}}' +
    '@media print{.rail,.mob,.drawer,.scrim{display:none!important}}';
  var rail = '<div class="rail"><a class="home" href="' + root + 'index.html" aria-label="Home page: Ms. Tesnar\'s 5th Grade">' + svg(I.home, 26) + '<span>Home</span></a>' +
    '<button type="button" class="menu" data-open="" aria-label="Open the menu">' + svg(I.menu) + '<span>Menu</span></button><button type="button" class="sbtn" aria-label="Search the site">' + svg(I.search) + '<span>Search</span></button>' +
    S.map(function (s) { return '<button type="button" data-open="' + s.id + '" class="' + (s.id === cur ? 'cur' : '') + '" aria-label="' + esc(s.title) + '">' + svg(I[s.icon]) + '<span>' + esc(s.label) + '</span></button>'; }).join('') +
    '<span class="sp"></span><button type="button" class="set" aria-label="Settings: language, reading help, Digit">' + svg(I.gear) + '<span>Settings</span></button><button type="button" class="mus" aria-label="Music player">' + svg(I.note) + '<span>Music</span></button></div>';
  var drawer = '<div class="scrim" hidden></div><div class="drawer" hidden role="dialog" aria-label="Menu"><div class="dh"><a class="dhome" href="' + root + 'index.html" aria-label="Home page: Ms. Tesnar\'s 5th Grade"><b>Ms. Tesnar</b><span>5th Grade Math &amp; Science · Home page</span></a><button type="button" class="x" aria-label="Close the menu">' + svg(I.close, 18) + '</button></div><div class="srch"><input type="search" placeholder="Search: volume, fractions, food web, games…" aria-label="Search the site"><div class="res" role="list"></div></div><div class="list">' +
    S.map(function (s) {
      return '<div class="sec' + (s.id === cur ? ' cur' : '') + '" data-id="' + s.id + '"><button type="button" class="sh" aria-expanded="false">' + '<span class="ic">' + svg(I[s.icon]) + '</span><span class="tx">' + esc(s.title) + '</span><span class="chev">' + svg(I.chev, 16) + '</span></button>' +
        '<div class="sb" hidden><p>' + esc(s.desc) + '</p>' + s.links.map(function (l) {
          if (l.music) return '<button type="button" class="lk mus2">' + esc(l.t) + (l.n ? '<small>' + esc(l.n) + '</small>' : '') + '</button>';
          if (l.tu) return '<a class="tu" data-subj="' + l.tu + '" href="' + url(l.h) + '">★ This unit<small>the unit we are working on now</small></a>';
          return '<a href="' + url(l.h) + '"' + (l.nt ? ' target="_blank" rel="noopener"' : '') + (l.h === rel ? ' aria-current="page"' : '') + '>' + esc(l.t) + (l.n ? '<small>' + esc(l.n) + '</small>' : '') + '</a>';
        }).join('') + '</div></div>';
    }).join('') + '<button type="button" class="sh set2"><span class="ic">' + svg(I.gear) + '</span><span class="tx">Settings<small style="display:block;font:500 12.5px Inter,sans-serif;color:#6B7280">Español · help me read · Digit</small></span></button></div></div>';
  sr.innerHTML = '<style>' + css + '</style>' + rail + '<button type="button" class="mob" data-open="">' + svg(I.menu, 18) + 'Menu</button>' + drawer;
  document.body.insertBefore(host, document.body.firstChild);

  // make room for the rail on wide screens
  var pad = document.createElement('style'); pad.id = 'side-nav-pad';
  pad.textContent = '@media screen and (min-width:761px){html{padding-left:' + W + 'px}}@media screen and (max-width:760px){html{padding-top:58px}}@media print{html{padding:0}}';
  document.head.appendChild(pad);

  var $ = function (s) { return sr.querySelector(s); }, dr = $('.drawer'), sc = $('.scrim');
  function openSec(id) {
    [].forEach.call(sr.querySelectorAll('.sec'), function (x) { var on = x.getAttribute('data-id') === id; x.classList.toggle('open', on); x.querySelector('.sb').hidden = !on; x.querySelector('.sh').setAttribute('aria-expanded', String(on)); });
  }
  function open(id) { dr.hidden = false; sc.hidden = false; openSec(id || cur); var f = sr.querySelector('.sec.open .sh') || $('.x'); f.focus(); }
  function close() { dr.hidden = true; sc.hidden = true; }
  [].forEach.call(sr.querySelectorAll('[data-open]'), function (b) { b.addEventListener('click', function () { open(b.getAttribute('data-open')); }); });
  [].forEach.call(sr.querySelectorAll('.sh'), function (b) { b.addEventListener('click', function () { var s = b.parentNode, on = !s.classList.contains('open'); openSec(on ? s.getAttribute('data-id') : ''); }); });
  $('.x').addEventListener('click', close); sc.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !dr.hidden) close(); });

  // "This unit" (site-config.js): load it if the page did not, then point the gold links at the current math and science units
  function setTU() {
    var C = window.SITE_CONFIG || {};
    [].forEach.call(sr.querySelectorAll('a.tu'), function (a) {
      var subj = a.getAttribute('data-subj'), list = subj === 'math' ? MU : SU, f = String(C[subj === 'math' ? 'thisMathUnit' : 'thisScienceUnit'] || '');
      var u = list.filter(function (x) { return x[0] === 'unit' + f + '.html'; })[0];
      if (u) { a.href = root + subj + '/' + u[0]; a.firstChild.textContent = '★ This unit: ' + u[1] + ' — ' + u[2]; }
    });
  }
  if (window.SITE_CONFIG) setTU(); else { var cs = document.createElement('script'); cs.src = root + 'site-config.js'; cs.onload = setTU; document.head.appendChild(cs); }

  // Search (search-index.js, loaded the first time the box is used)
  var sIn = sr.querySelector('.srch input'), sRes = sr.querySelector('.res'), IDX = null, waiting = false;
  function loadIdx(cb) {
    if (IDX) return cb(); if (window.SITE_SEARCH) { IDX = window.SITE_SEARCH; return cb(); }
    if (waiting) return; waiting = true; var sc2 = document.createElement('script'); sc2.src = root + 'search-index.js?v=' + (window.__SNV || '20261216a');
    sc2.onload = function () { IDX = window.SITE_SEARCH || []; waiting = false; cb(); }; document.head.appendChild(sc2);
  }
  function norm(t) { return String(t).toLowerCase().replace(/[^a-z0-9√π ]+/g, ' '); }
  function find() {
    var q = norm(sIn.value).trim(); if (!q) { sRes.innerHTML = ''; return; }
    var words = q.split(/\s+/).filter(Boolean);
    var hits = IDX.map(function (r) {
      var T = norm(r[0]), D = norm(r[1] + ' ' + (r[3] || '')), sc = 0;
      for (var i = 0; i < words.length; i++) { var w = words[i], st = w.replace(/s$/, ''); if (T.indexOf(st) >= 0) sc += T.indexOf(st) === 0 ? 4 : 3; else if (D.indexOf(st) >= 0) sc += 1; else return null; }
      if (r[4] === 'PDF' || r[4] === 'Answer key') sc -= 1.5;
      return { r: r, sc: sc };
    }).filter(Boolean).sort(function (a, b) { return b.sc - a.sc || a.r[0].length - b.r[0].length; }).slice(0, 12);
    sRes.innerHTML = hits.length ? hits.map(function (h) { var r = h.r; return '<a role="listitem" href="' + url(r[2]) + '">' + esc(r[0]) + (r[4] ? '<em>' + esc(r[4]) + '</em>' : '') + '<small>' + esc(r[1]) + '</small></a>'; }).join('')
      : '<p>No matches. Try a shorter word, like “volume” or “fraction”.</p>';
  }
  sIn.addEventListener('input', function () { loadIdx(find); });
  sIn.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var a = sRes.querySelector('a'); if (a) location.href = a.href; } });
  sr.querySelector('.sbtn').addEventListener('click', function () { open(cur); setTimeout(function () { sIn.focus(); }, 30); });

  // Dec 15, 2026: Settings (site-settings.js: Español, help me read, Digit helper)
  function settings() { close(); if (window.SiteSettings) return SiteSettings.open(); var s = document.createElement('script'); s.src = root + 'site-settings.js?v=' + (window.__SSV || '20261216a'); s.onload = function () { if (window.SiteSettings) SiteSettings.open(); }; document.head.appendChild(s); }
  $('.rail .set').addEventListener('click', settings); $('.set2').addEventListener('click', settings);
  // ♪ Music: the small pop-out player (reset/drift.html?mini=1); it keeps playing from page to page
  function music() {
    var w = null; try { w = window.open('', 'mathmusic', 'popup,width=420,height=700'); } catch (e) { }
    if (!w) { location.href = root + 'reset/drift.html'; return; }
    var fresh = true; try { fresh = !w.location.href || w.location.href === 'about:blank'; } catch (e) { fresh = false; }
    if (fresh) w.location.href = root + 'reset/drift.html?mini=1'; w.focus();
  }
  $('.rail .mus').addEventListener('click', music); $('.mus2').addEventListener('click', function () { close(); music(); });
  setInterval(function () { var on = false; try { on = Date.now() - Number(localStorage.getItem('mm-beat') || 0) < 4000; } catch (e) { } $('.rail .mus').classList.toggle('on', on); $('.rail .mus span').textContent = on ? 'Playing' : 'Music'; }, 2500);
})();
