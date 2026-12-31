/* A robot plays Nightfall Golf in a real browser: every course and boss, right and wrong answers, every power, the shop, every unit, a phone screen.
   Start a server in the top folder (python3 -m http.server 8765), then: node _tools/arcade/play_nightfall_golf.js [folder for pictures] [skill 0-1] */
const { chromium } = require('playwright'), out = process.argv[2] === '-' ? '' : process.argv[2], SK = +(process.argv[3] || .75); let bad = 0; const ck = (ok, m) => { if (!ok) { bad++; console.log('FAIL', m); } };
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1366, height: 768 }, hasTouch: true }); p.on('pageerror', e => ck(false, e.stack)); p.on('console', m => { if (m.type() === 'error') ck(false, m.text()); });
  const U = 'http://localhost:8765/arcade/nightfall-golf.html?test=1', st = () => p.evaluate(() => { const G = __GOLF.G; return G ? { st: G.st, h: G.h, w: G.wave, hp: G.hp, falls: G.falls } : { st: 'done' }; });
  const tap = right => p.evaluate(right => { if (!__SOLVE.q) return -9; __SOLVE.now(right); return 0; }, right);
  const powers = new Set();
  await p.goto(U + '&unit=u4'); await p.waitForSelector('.tile'); ck(await p.locator('.tile').count() === 3, 'three courses');
  for (let c = 0; c < 3; c++) {
    await p.evaluate(c => __GOLF.start(c), c); let n = 0, wrong = 0, secs = [], shot = {}, fallsMax = 0, stuck = 0;
    while (n++ < 900) { const s = await st(); if (s.st === 'done') break; fallsMax = Math.max(fallsMax, s.falls || 0);
      if (s.st === 'ask') {
        if (await p.locator('.pw').count()) { const l = p.locator('.pw button'); const i = Math.floor(Math.random() * await l.count()); powers.add(await l.nth(i).getAttribute('data-p')); await l.nth(i).click({ timeout: 900 }).catch(() => {}); }
        else if (await p.evaluate(() => !!__SOLVE.q)) { const miss = Math.random() < .2; ck(await tap(!miss) === 0, 'an answer box'); if (miss) { wrong++; ck((await st()).st === 'ask', 'a miss does not start the fight'); } }
        await p.waitForTimeout(12); }
      else if (s.st === 'fight' || s.st === 'sink') { const r = await p.evaluate(([sink, SK]) => { let t = 0, ds = 0; const go = () => { __GOLF.tick(1 / 60); t += 1 / 60; }; const st0 = __GOLF.G.st;
          while (t < (sink ? 14 : 8) && __GOLF.G && __GOLF.G.st === st0) { const G = __GOLF.G, H = __GOLF.H();
            if (sink) { if (Math.hypot(G.b.vx, G.b.vy) < 30) { let B = null; for (let a = 0; a < 90; a++) for (const w of [.3, .5, .8, 1]) { const r = GolfCourse.shoot(H, G.b.x, G.b.y, a / 90 * 6.2832, w, G.t, { dec: 110, drag: .33, max: 1500 }); const d = r.end === 'cup' ? -1 : r.end === 'stop' ? Math.hypot(r.x - H.cup[0], r.y - H.cup[1]) + Math.random() * 80 : 9999; if (!B || d < B[0]) B = [d, a / 90 * 6.2832, w]; } G.cool = 0; __GOLF.hit(B[1], B[2]); } }
            else if (t > ds) { ds = t + 1.1 - SK * .6; const f = __GOLF.near(); if (f) __GOLF.hit(Math.atan2(f.y - 14 - G.b.y, f.x - G.b.x) + (Math.random() - .5) * (1 - SK) * 1.6, .9); }
            go(); } return t; }, [s.st === 'sink', SK]); if (s.st === 'fight') { const k = s.h + '.' + s.w; secs[k] = (secs[k] || 0) + r; if (secs[k] > 150) { console.log(await p.evaluate(() => JSON.stringify({ b: __GOLF.G.b, st: __GOLF.G.st, q: __GOLF.G.queue.length, cool: __GOLF.G.cool, stop: __GOLF.G.stop, f: __GOLF.G.foes.map(f => [f.k, f.st, Math.round(f.x), Math.round(f.y), f.hp, +f.mt.toFixed(1), f.lost, f.shield, Math.round(f.vx), f.inv]) }))); ck(false, 'wave never ends ' + c + ' ' + k); break; } if (out && !shot[k] && r > 5) { shot[k] = 1; await p.waitForTimeout(60); await p.screenshot({ path: out + '/f' + c + k + '.png' }); } } }
      else await p.waitForTimeout(12); }
    ck((await st()).st === 'done', 'course ' + c + ' can be finished'); if (out) await p.screenshot({ path: out + '/end' + c + '.png' }); const v = Object.values(secs); console.log('course', c + 1, 'falls', fallsMax, 'misses', wrong, 'fight seconds:', Object.entries(secs).map(x => x[0] + '=' + Math.round(x[1])).join(' '), '| total', Math.round(v.reduce((a, b) => a + b, 0)), '|', (await p.locator('.nums').innerText()).replace(/\n/g, ' '));
  }
  console.log('powers used', [...powers].join(' '));
  await p.evaluate(() => { __GOLF.sv.gems = 40; }); await p.evaluate(() => document.querySelector('#mn, #bMenu').click()); await p.locator('.ball').nth(1).click(); ck(await p.evaluate(() => __GOLF.sv.ball === 'pumpkin' && __GOLF.sv.gems === 31), 'buying a ball'); if (out) await p.screenshot({ path: out + '/menu.png' });
  for (const u of await p.locator('#un option').evaluateAll(l => l.map(o => o.value))) { await p.selectOption('#un', u); await p.evaluate(() => __GOLF.start(0)); ck(await tap(true) >= 0, 'unit ' + u); await p.waitForTimeout(60); await p.click('#bMenu'); }
  await p.evaluate(() => { localStorage.clear(); }); await p.goto(U); await p.click('.tile[data-c="0"]'); await tap(true); await p.locator('.pw button').first().click(); const bx = await p.locator('#cv').boundingBox(); await p.waitForTimeout(700); await p.mouse.move(bx.x + 400, bx.y + 300); await p.mouse.down(); await p.mouse.move(bx.x + 230, bx.y + 320, { steps: 4 }); await p.waitForTimeout(120); if (out) await p.screenshot({ path: out + '/aim.png' }); await p.mouse.up(); await p.waitForTimeout(120); ck(await p.evaluate(() => Math.hypot(__GOLF.G.b.vx, __GOLF.G.b.vy) > 300), 'pull back and let go hits the ball');
  await p.setViewportSize({ width: 390, height: 780 }); await p.evaluate(() => __GOLF.start(1)); await p.waitForTimeout(250); ck(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'fits a phone');
  console.log(bad ? bad + ' problems' : 'all ok'); await b.close(); process.exitCode = bad ? 1 : 0;
})();
