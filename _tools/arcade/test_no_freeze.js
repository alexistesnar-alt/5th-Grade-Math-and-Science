/* Tries to make every fight game get stuck. Throws monsters around, taps everywhere, changes the speed, breaks things on purpose.
   Any error, and any game that stops moving, is a failure.
   python3 -m http.server 8765 in the top folder, then: node _tools/arcade/test_no_freeze.js [page ...] */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), A = path.join(__dirname, '../../arcade');
const pages = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(A).filter(f => /\.html$/.test(f) && /src="kit\.js/.test(fs.readFileSync(path.join(A, f), 'utf8')));
(async () => { const b = await chromium.launch(); let bad = 0;
  for (const pg of pages) { const p = await b.newPage({ viewport: { width: 1255, height: 620 } }), er = []; p.on('pageerror', e => er.push(e.stack.slice(0, 260)));
    await p.goto('http://localhost:8765/arcade/' + pg + '?test=1'); await p.waitForFunction(() => window.__KIT); if (await p.locator('#st').count()) await p.click('#st'); else await p.evaluate(() => __KIT.start(0));
    let fr = 0; const errs = {};
    for (let leg = 0; leg < 9; leg++) { const r = await p.evaluate(({ leg }) => { const o = {}, K = __KIT, R = Math.random, cv = document.querySelector('#cv'); let n = 0; if (!K.G) return { o: { 'no game': 1 }, n }; const bs = leg === 8; K.K.leg = leg; K.G.boss = bs; K.G.st = 'go'; K.K.hot = true; K.G.need = 'leg'; if (K.E.prep) K.E.prep(leg, bs); K.E.start(leg, bs); const t0 = performance.now(), b = cv.getBoundingClientRect(), W = K.K.W, H = K.K.H;
        for (let i = 0; i < 2600 && performance.now() - t0 < 5000; i++) { if (!K.G) break; if (K.G.st !== 'go') { if (K.G.st === 'won' || K.G.st === 'pause' || K.G.st === 'down') { K.G.st = 'go'; K.K.hot = true; K.K.hp = 5; if (K.E.prep) K.E.prep(leg, bs); K.E.start(leg, bs); } else break; } K.K.hp = 5; n++;
          try { const q = R(), x = R() * W, y = H * (.1 + R() * .85); if (q < .12 && K.E.down) K.E.down(x, y); else if (q < .3 && K.E.move) K.E.move(x, y); else if (q < .36 && K.E.up) K.E.up(x, y); else if (q < .42 && K.E.key) K.E.key(['left', 'right', 'up', 'down', 'hit'][R() * 5 | 0], R() < .5); else if (q < .6 && K.E.robot) K.E.robot(R());
            if (K.E.peek) { const P = K.E.peek(); (P && Array.isArray(P.F) ? P.F : []).forEach(f => { if (typeof f.z === 'number') { if (f.st === 'wind' && R() < .2) f.z = R() * .9; else if (f.st === 'move' && R() < .01) f.z = .04; } }); }
            K.tick(.001 + R() * .049); if (K.G && i % 2) K.draw(); } catch (e) { const k = e.message + ' ' + (e.stack.split('\n')[1] || '').trim().slice(0, 90); o[k] = (o[k] || 0) + 1; if (Object.keys(o).length > 4) break; } }
        return { o, n }; }, { leg }); fr += r.n; for (const k in r.o) errs[k] = (errs[k] || 0) + r.o[k]; }
    /* break the picture on purpose: the game must keep going */
    const live = await p.evaluate(async () => { const K = __KIT; if (!K.G) return 'no game'; K.G.boss = false; K.K.leg = 1; K.K.hp = 5; K.G.st = 'go'; K.K.hot = true; if (K.E.prep) K.E.prep(1, false); K.E.start(1, false); const d = K.E.draw; let n = 0; K.E.draw = function () { if (n++ < 4) throw new Error('on purpose'); return d.apply(K.E, arguments); }; const t = K.K.t; await new Promise(r => setTimeout(r, 1500)); return K.K.t > t + .3 && n > 10 ? 'keeps going' : 'STOPPED ' + n; });
    const ok = !er.length && !Object.keys(errs).length && live === 'keeps going'; if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', pg, fr + ' moments', live, JSON.stringify(errs), er.slice(0, 2).join(' | ')); await p.close(); }
  console.log(bad ? bad + ' problems' : 'all ok'); await b.close(); process.exitCode = bad ? 1 : 0; })();
