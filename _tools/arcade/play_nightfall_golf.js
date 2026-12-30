/* A robot plays Nightfall Golf in a real browser: every course, right and wrong answers, two players, the shop, the units, a phone screen.
   Start a server in the top folder (python3 -m http.server 8765), then: node _tools/arcade/play_nightfall_golf.js [folder for pictures] */
const { chromium } = require('playwright'), out = process.argv[2]; let bad = 0; const ck = (ok, m) => { if (!ok) { bad++; console.log('FAIL', m); } };
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1366, height: 768 }, hasTouch: true }); p.on('pageerror', e => ck(false, e.stack)); p.on('console', m => { if (m.type() === 'error') ck(false, m.text()); });
  const U = 'http://localhost:8765/arcade/nightfall-golf.html?test=1', st = () => p.evaluate(() => { const G = __GOLF.G; return G ? { st: G.st, h: G.h, who: G.who, shots: G.shots, used: G.used } : { st: 'done' }; });
  const tap = right => p.evaluate(right => { const q = __GOLF.G.q, l = [...document.querySelectorAll('#ask .ch button')], i = l.findIndex(x => UnitMath.same(x.dataset.v, q.a)); if (l.length !== 4 || i < 0) return -9; l[right ? i : (i + 1) % 4].click(); return i; }, right);
  const spots = [];
  await p.goto(U + '&unit=u4'); await p.waitForSelector('.tile'); ck(await p.locator('.tile').count() === 3, 'three courses');
  for (const two of [false, true]) for (let c = 0; c < 3; c++) {
    await p.evaluate(([c, two]) => __GOLF.start(c, two), [c, two]); let n = 0, wrong = 0, seen = -1;
    while (n++ < 700) { const s = await st(); if (s.st === 'done') break;
      if (s.h !== seen) { seen = s.h; if (out && !two) { await p.evaluate(() => { document.querySelector('#ask').hidden = true; document.querySelector('#shout').hidden = true; }); await p.waitForTimeout(120); await p.screenshot({ path: out + '/hole' + c + s.h + '.png' }); await p.evaluate(() => { document.querySelector('#ask').hidden = false; }); } }
      if (s.st === 'ask') { const again = p.locator('#again:not([disabled])'), pw = p.locator('.pw button');
        if (await p.locator('.pw').count()) { await pw.first().click({ timeout: 900 }).catch(() => {}); }
        else if (await p.locator('#again').count()) { ck((await p.locator('#fb').innerText()).length > 20, 'a miss says why'); await again.click({ timeout: 2000 }).catch(() => {}); }
        else if (await p.locator('#ask .ch button:not([disabled])').count() === 4) { const miss = Math.random() < .3; const i = await tap(!miss); ck(i !== -9, 'four choices with one right'); if (i >= 0) spots.push(i); if (miss) { wrong++; const y = await st(); ck(y.st === 'ask' && y.shots === 0, 'a miss gives no shots'); } }
        await p.waitForTimeout(15); }
      else if (s.st === 'aim') { ck(s.shots > 0, 'aiming needs shots'); await p.evaluate(() => { const G = __GOLF.G, H = __GOLF.H(); let B = null; const o = { magnet: G.pow === 'magnet', ghost: G.pow === 'ghost' };
          for (let a = 0; a < 72; a++) for (const w of [.3, .5, .75, 1]) { const r = GolfCourse.shoot(H, G.b.x, G.b.y, a / 72 * 6.2832, w, G.t, o); let d = r.end === 'cup' ? -1 : r.end === 'stop' ? Math.hypot(r.x - H.cup[0], r.y - H.cup[1]) + Math.random() * 60 : 9999; if (r.end === 'stop' && !H.gates) for (let k = 0; k < 6; k++) { const z = GolfCourse.shoot(H, r.x, r.y, Math.atan2(H.cup[1] - r.y, H.cup[0] - r.x) + (k - 3) * .02, .6, 0, {}); if (z.end === 'cup') { d *= .3; break; } } if (!B || d < B[0]) B = [d, a / 72 * 6.2832, w]; } __GOLF.hit(B[1], B[2]); for (let k = 0; k < 900 && __GOLF.G && __GOLF.G.st === 'roll'; k++) __GOLF.tick(1 / 60); }); }
      else await p.waitForTimeout(15); }
    ck((await st()).st === 'done', 'course ' + c + ' can be finished'); const T = await p.locator('#card').innerText(); if (out) await p.screenshot({ path: out + '/end' + c + (two ? '2' : '') + '.png' }); console.log(two ? '2 players' : '1 player ', 'course', c + 1, 'turns', n, 'misses', wrong, T.split('\n').slice(0, 1)[0], (await p.locator('td:last-child').allInnerTexts()).join('/'));
  }
  for (let i = 2; i < spots.length; i++) ck(!(spots[i] === spots[i - 1] && spots[i] === spots[i - 2]), 'right answer in the same spot 3 times'); console.log('right answer spots', [0, 1, 2, 3].map(k => spots.filter(x => x === k).length).join(' '));
  await p.evaluate(() => { __GOLF.sv.gems = 40; }); await p.click('#mn'); await p.locator('.ball').nth(1).click(); ck(await p.evaluate(() => __GOLF.sv.ball === 'pumpkin' && __GOLF.sv.gems === 31), 'buying a ball'); if (out) { await p.locator('.ball').nth(9).scrollIntoViewIfNeeded(); await p.screenshot({ path: out + '/shop.png' }); }
  for (const u of await p.locator('#un option').evaluateAll(l => l.map(o => o.value))) { await p.selectOption('#un', u); await p.evaluate(() => __GOLF.start(0)); ck(await tap(true) >= 0, 'unit ' + u); await p.waitForTimeout(60); await p.click('#bMenu'); }
  await p.setViewportSize({ width: 390, height: 780 }); await p.evaluate(() => __GOLF.start(1)); await p.waitForTimeout(250); ck(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'fits a phone'); if (out) await p.screenshot({ path: out + '/phone.png' });
  console.log(bad ? bad + ' problems' : 'all ok'); await b.close(); process.exitCode = bad ? 1 : 0;
})();
