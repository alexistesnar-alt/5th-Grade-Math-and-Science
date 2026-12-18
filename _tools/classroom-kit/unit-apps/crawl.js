const { chromium } = require('playwright'); const fs = require('fs');
const plan = JSON.parse(fs.readFileSync('plan.json')); const B = 'http://127.0.0.1:8765/';
const HUB = p => /(^|\/)index\.html$/.test(p) || /^(math|science)\/unit[0-9a]+\.html$/.test(p) || ['formulas.html','resources.html','vocabulary.html','class-information.html'].includes(p);
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const out = {};
  for (const u of plan) {
    const files = new Set(), pages = new Set(), anchors = new Set(), errs = [];
    const urls = [...u.lessons, ...u.extra.filter(x => x !== 'kits/kit.html'), ...u.games, ...u.sb,
      `kits/kit.html?k=pretest&u=${u.uid}`, `kits/kit.html?k=quiz&u=${u.uid}&n=1`, `kits/kit.html?k=targeted&u=${u.uid}&n=1`, `kits/kit.html?k=packet&u=${u.uid}&n=1&paper=1`];
    for (const url of urls) {
      const p = await b.newPage(); p.on('pageerror', e => errs.push(url + ': ' + e.message));
      p.on('request', r => { const x = r.url(); if (x.startsWith(B)) files.add(decodeURI(x.slice(B.length).split('?')[0].split('#')[0])); });
      try { await p.goto(B + url, { waitUntil: 'networkidle', timeout: 20000 }); } catch (e) { errs.push(url + ' load ' + e.message.slice(0, 60)); }
      await p.waitForTimeout(300);
      pages.add(url.split('?')[0]);
      const as = await p.evaluate(() => [...document.querySelectorAll('a[href]')].map(a => a.href)).catch(() => []);
      as.forEach(h => { if (h.startsWith(B)) { const q = decodeURI(h.slice(B.length).split('?')[0].split('#')[0]); if (/\.html$/.test(q)) anchors.add(q); } });
      await p.close();
    }
    const mine = new Set([...pages]);
    const newPages = [...anchors].filter(a => !mine.has(a) && !HUB(a) && !/^(math|science)\/unit/.test(a));
    out[u.uid] = { files: [...files].sort(), newPages: newPages.sort(), errs };
    console.log(u.uid, 'files', files.size, 'new', JSON.stringify(newPages), 'errs', errs.length);
  }
  fs.writeFileSync('crawl.json', JSON.stringify(out, null, 1));
  await b.close();
})();
