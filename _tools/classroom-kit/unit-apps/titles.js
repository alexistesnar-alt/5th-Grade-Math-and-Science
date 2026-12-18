const { chromium } = require('playwright'); const fs = require('fs');
const plan = JSON.parse(fs.readFileSync('plan.json')); const B = 'http://127.0.0.1:8765/';
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const T = {}, KITS = {};
  const title = async p => p.evaluate(() => { const h = document.querySelector('h1'); const t = (h && h.innerText.trim()) || document.title; return t.replace(/\s+/g, ' ').replace(/ — Ms\. Tesnar.*$/, '').replace(/ — Virtual .*Lab$/, '').trim(); });
  for (const u of plan) {
    const p = await b.newPage();
    await p.goto(B + u.lessons[0], { waitUntil: 'networkidle' });
    KITS[u.uid] = await p.evaluate(() => [...document.querySelectorAll('a[href*="kits/kit.html"]')].map(a => a.getAttribute('href')));
    for (const x of [...u.lessons, ...u.extra.filter(x => x !== 'kits/kit.html'), ...u.games, ...u.sb]) {
      if (T[x]) continue;
      await p.goto(B + x, { waitUntil: 'networkidle' }).catch(() => {}); await p.waitForTimeout(150);
      let t = await title(p);
      if (/lesson-\d+\.html$/.test(x)) { const sub = await p.evaluate(() => { const e = document.querySelector('.lesson-num, .ls-num, .eyebrow, .kicker'); return e ? e.innerText.trim() : ''; }); T[x] = { t, sub }; }
      else T[x] = { t };
    }
    await p.close(); console.log(u.uid, KITS[u.uid].length);
  }
  fs.writeFileSync('titles.json', JSON.stringify({ T, KITS }, null, 1)); await b.close();
})();
