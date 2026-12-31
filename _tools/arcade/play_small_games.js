/* Opens every smaller game (the ones with the fox knight fight on top), checks a right answer, a miss, the tap-to-hit, the boss, the weapon shop and a phone screen.
   python3 -m http.server 8765 in the top folder, then: node _tools/arcade/play_small_games.js [folder for pictures] */
const { chromium } = require('playwright'), out = process.argv[2]; let bad = 0; const ck = (ok, m) => { if (!ok) { bad++; console.log('FAIL', m); } };
(async () => {
  const b = await chromium.launch();
  for (const g of ['volume-builder', 'fraction-pop', 'remainder-rescue', 'decimal-dash', 'fact-blaster', 'coordinate-quest', 'order-of-ops-race', 'fraction-quest']) {
    const p = await b.newPage({ viewport: { width: 1100, height: 800 } }); p.on('pageerror', e => ck(false, g + ' ' + e.message)); p.on('console', m => { if (m.type() === 'error') ck(false, g + ' ' + m.text()); });
    await p.addInitScript(() => { let m; Object.defineProperty(window, 'ArcadeScene', { configurable: true, get: () => m, set: v => { m = Object.assign({}, v, { mount: (h, t) => (window.__pal = v.mount(h, t)) }); } }); });
    await p.goto('http://localhost:8765/arcade/' + g + '.html?test=1'); await p.waitForTimeout(400); ck(await p.locator('.pal-row button').count() === 7, g + ' has 7 weapons'); if (out) await p.screenshot({ path: out + '/s_' + g + '_start.png' });
    if (g === 'fraction-quest') { await p.evaluate(() => { goMap(); document.querySelector('#lvlList').firstElementChild.nextElementSibling.click(); }); await p.waitForTimeout(300); } else await p.locator('.a-level').first().click();
    await p.waitForTimeout(900); ck(await p.evaluate(() => !!window.__pal && __pal.state.run), g + ' fight runs'); if (g === 'fraction-quest' && !(await p.locator('.pal-scene').isVisible())) { console.log(g, 'fight shows with the questions'); }
    const vis = await p.locator('.pal-scene').isVisible();
    await p.evaluate(() => __pal.right(1)); await p.waitForTimeout(330); if (out && vis) await p.locator('.pal-scene').screenshot({ path: out + '/s_' + g + '_hit.png' });
    if (vis) for (let i = 0; i < 3; i++) { await p.locator('.pal-scene').click(); await p.waitForTimeout(330); }
    for (let i = 2; i < 24; i++) { await p.evaluate(i => __pal.right(i), i); await p.waitForTimeout(150); if (i === 14 && out && vis) await p.locator('.pal-scene').screenshot({ path: out + '/s_' + g + '_fury.png' }); await p.waitForTimeout(420); }
    const n = await p.evaluate(() => __pal.state.n); ck(n >= 6, g + ' monsters smashed ' + n); await p.evaluate(() => __pal.wrong()); await p.waitForTimeout(620); if (out && vis) await p.locator('.pal-scene').screenshot({ path: out + '/s_' + g + '_miss.png' }); await p.waitForTimeout(1300);
    await p.setViewportSize({ width: 390, height: 780 }); await p.waitForTimeout(150); ck(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), g + ' fits a phone'); console.log(g, 'smashed', n); await p.close();
  }
  console.log(bad ? bad + ' problems' : 'all ok'); await b.close(); process.exitCode = bad ? 1 : 0;
})();
