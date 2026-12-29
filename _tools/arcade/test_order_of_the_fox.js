/* A robot plays every room of Order of the Fox and checks the math that shows on the screen.
   Start a server in the site folder (python3 -m http.server 8765 --bind 127.0.0.1), then:
   NODE_PATH=$(npm root -g) node _tools/arcade/test_order_of_the_fox.js [times through]
   For each question: solve it again with the separate solver, make sure the game accepts only that choice, and record the spot. */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), PASS = +process.argv[2] || 1;
const src = fs.readFileSync(path.join(__dirname, 'test_unit_math.js'), 'utf8').split('let total = 0')[0].replace("'../../arcade/unit-math.js'", JSON.stringify(path.join(__dirname, '../../arcade/unit-math.js')));
const { key, U } = new Function('require', 'process', src + ';return { key, U };')(require, process);
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1366, height: 660 } }), er = [];
  p.on('pageerror', e => er.push(e.stack.slice(0, 400)));
  const spots = [0, 0, 0, 0], two = {}; let n = 0, bad = 0, checked = 0, longest = 0, run = 0, prev = -1, dup = 0;
  for (let k = 0; k < PASS; k++) for (const u of U.UNITS) {
    await p.goto('http://127.0.0.1:8765/arcade/order-of-the-fox.html?test=1'); await p.waitForTimeout(300);
    const res = await p.evaluate(async ([uid, k]) => {
      const T = __OF, W = T.WEAP.map(w => w.k), out = [], log = [], sl = ms => new Promise(r => setTimeout(r, ms)); T.manual(true); T.sv.rolls = 9; W.forEach(w => { T.sv.own[w] = 1; }); ['fire', 'ice', 'storm'].forEach(s => { T.sv.sp[s] = 1; });
      const R = T.rooms(uid); let wi = UnitMath.UNITS.findIndex(x => x.id === uid) + k * 3; window.__ups = window.__ups || 0;
      for (let i = 0; i < R.length; i++) {
        const wk = W[wi++ % 8]; T.sv.eq = wk; T.sv.spell = ['fire', 'ice', 'storm'][wi % 3]; T.start(uid, i); document.querySelector('#oMsg').hidden = true; T.enter();
        const G = T.G; let t = 0, guard = 0, wrong = 0, qs = 0;
        while (G.phase !== 'left' && guard++ < 260000) {
          if (G.phase === 'ask') {
            qs++; const bs = [...document.querySelectorAll('#pC button')], vals = bs.map(x => x.dataset.v), right = bs.findIndex(x => x.dataset.v === G.q.a);
            log.push({ q: G.q, vals, shown: document.querySelector('#pQ').textContent, right });
            if (!wrong && Math.random() < .2) { wrong = 1; const w = bs.find((x, j) => j !== right); w.click(); if (G.phase !== 'ask' || !document.querySelector('#pF').className.includes('no')) throw new Error('wrong answer was accepted'); const g = document.querySelector('#bGo'); if (!g.disabled) throw new Error('no wait after a wrong answer'); for (let z = 0; z < 80 && g.disabled; z++) await sl(20); g.click(); if (G.phase !== 'ask') throw new Error('wrong answer let the student go on'); continue; }
            wrong = 0; bs[right].click(); if (!document.querySelector('#pF').className.includes('ok')) throw new Error('right answer was not accepted: ' + JSON.stringify(G.q)); document.querySelector('#bGo').click(); continue;
          }
          const p = G.p, K = T.keys, f = G.foes.filter(f => f.st !== 'dead' && f.st !== 'spawn').sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))[0];
          K.ArrowLeft = K.ArrowRight = K.ArrowUp = K.ArrowDown = 0; const to = (x, y, s) => { const dx = (x - p.x) * (s || 1), dy = (y - p.y) * (s || 1); if (Math.abs(dx) > 8) K[dx > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1; if (Math.abs(dy) > 8) K[dy > 0 ? 'ArrowDown' : 'ArrowUp'] = 1; };
          if (G.phase === 'fight' && f) { const d = Math.hypot(f.x - p.x, f.y - p.y), w = T.WEAP.find(x => x.k === wk), want = w.shot ? 330 : w.reach * .8 + f.r * .7, danger = G.zones.find(z => z.k !== 'web' && Math.hypot(z.x - p.x, z.y - p.y) < z.R + 14) || (f.st === 'wind' && f.mt > f.dur * .5 && d < 230 ? f : null);
            if (danger && Math.random() < .5) { to(danger.x, danger.y, -1); if (p.rollCd <= 0) T.roll(); } else if (d > want) to(f.x, f.y); if (d < want + 25 && Math.random() < .8) T.hit(); if (G.spell > 1 && Math.random() < .02) T.spell(); }
          else if (G.open) { to(p.x > 900 && Math.abs(p.y - 360) > 30 ? p.x : 1300, 360); }
          else if (G.cage && !G.cage.free) { G.cage.z = 0; const d = Math.hypot(G.cage.x - p.x, G.cage.y - p.y); if (d > 60) to(G.cage.x, G.cage.y); else T.hit(); }
          if (G.det > 0) { G.det--; if (G.vert) { K.ArrowLeft = G.dir; K.ArrowRight = 1 - G.dir; } else { K.ArrowUp = G.dir; K.ArrowDown = 1 - G.dir; } } else if (Math.hypot(p.x - (G.lx || 0), p.y - (G.ly || 0)) < 2.6 && (K.ArrowLeft || K.ArrowRight || K.ArrowUp || K.ArrowDown) && !p.atk) { if (++G.sit > 12) { G.det = 80; G.sit = 0; G.vert = !(K.ArrowLeft || K.ArrowRight); G.dir = G.vert ? (guard >> 2) % 2 : p.y > 400 ? 1 : p.y < 220 ? 0 : guard % 2; } } else G.sit = 0; G.lx = p.x; G.ly = p.y; T.update(1 / 60); t += 1 / 60; if (guard % 3000 === 0) { T.draw(); await sl(0); }
        }
        if (G.phase !== 'left') throw new Error('stuck in ' + uid + ' room ' + (i + 1) + ' phase ' + G.phase + ' foes ' + JSON.stringify(G.foes.map(f => [f.k, f.st, f.x | 0, f.y | 0, f.hp])) + ' p ' + JSON.stringify([G.p.x | 0, G.p.y | 0, G.open, G.battle, G.chamber, G.todo.length, G.cage, G.stop, G.p, qs]));
        const rel = document.querySelector('#rel button'); if (rel) { rel.click(); T.sv.rel[uid].push(T.RELIC[wi % T.RELIC.length].k); }
        out.push((G.boss ? 'boss' : 'r' + (i + 1)) + ' ' + wk + ' q' + qs + ' ' + Math.round(t) + 's' + (G.downs ? ' fell' + G.downs : ''));
      }
      return { out, log, gold: T.sv.gold };
    }, [u.id, k]);
    console.log(u.id + ': ' + res.out.join(' | ') + '  gold ' + res.gold);
    run = 0; prev = -1; /* new visit */
    for (const { q, vals, right, shown } of res.log) {
      n++; spots[right]++; if (vals.length === 2) two[right] = (two[right] || 0) + 1; run = right === prev ? run + 1 : 1; prev = right; longest = Math.max(longest, run); if (new Set(vals).size !== vals.length) dup++;
      if (/[¿¡]/.test(shown)) { bad++; console.log('Spanish on screen', shown); }
      const tests = q.from ? U.unit(q.from).skills.map(s => s.id) : [q.skill]; let ok = false;
      for (const s of tests) { try { const f = key({ ...q, skill: s }); if (vals.every((v, i) => f(v) === (i === right))) { ok = true; break; } } catch (e) {} }
      if (ok) checked++; else { bad++; if (bad < 8) console.log('CHECK', JSON.stringify({ q: q.q, a: q.a, vals, skill: q.skill, from: q.from })); }
    }
  }
  console.log('questions on screen', n, '| solved again and matched', checked, '| problems', bad, '| repeated choices', dup);
  console.log('right answer spots', spots.join(' '), '| same spot in a row, at most', longest); console.log(er.join('\n') || 'no page errors'); await b.close(); process.exit(bad || er.length ? 1 : 0);
})();
